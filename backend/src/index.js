import "dotenv/config";
import express from "express";
import cors from "cors";
import Stripe from "stripe";
import crypto from "crypto";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
const stripe = stripeSecret ? new Stripe(stripeSecret, { apiVersion: "2024-04-10" }) : null;

app.use(cors());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/pricing", (req, res) => {
  const headerCountry =
    req.headers["x-country"] ||
    req.headers["cf-ipcountry"] ||
    req.headers["x-vercel-ip-country"];
  const country = typeof headerCountry === "string" ? headerCountry.toUpperCase() : "MY";
  const currency = country === "SG" ? "SGD" : "MYR";
  const priceIdOneTime =
    currency === "SGD"
      ? process.env.PRICE_ID_SGD_ONE_TIME || ""
      : process.env.PRICE_ID_MYR_ONE_TIME || "";
  const priceIdSubscription =
    currency === "SGD"
      ? process.env.PRICE_ID_SGD_SUBSCRIPTION || ""
      : process.env.PRICE_ID_MYR_SUBSCRIPTION || "";

  res.json({ currency, priceIdOneTime, priceIdSubscription });
});

app.post("/checkout/session", express.json(), async (req, res) => {
  if (!stripe) {
    res.status(500).json({ error: "Stripe not configured" });
    return;
  }
  const { priceId, mode, successUrl, cancelUrl, customerEmail } = req.body;
  if (!priceId || !mode || !successUrl || !cancelUrl) {
    res.status(400).json({ error: "Missing required checkout fields" });
    return;
  }
  try {
    const session = await stripe.checkout.sessions.create({
      mode,
      line_items: [
        {
          price: priceId,
          quantity: 1
        }
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: customerEmail
    });
    res.json({ url: session.url });
  } catch (error) {
    res.status(500).json({ error: "Failed to create checkout session" });
  }
});

app.post("/webhook/stripe", express.raw({ type: "application/json" }), async (req, res) => {
  if (!stripe || !webhookSecret) {
    res.status(400).send("Webhook not configured");
    return;
  }
  const signature = req.headers["stripe-signature"];
  if (!signature || typeof signature !== "string") {
    res.status(400).send("Missing signature");
    return;
  }
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, signature, webhookSecret);
  } catch (error) {
    res.status(400).send("Webhook signature verification failed");
    return;
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const email = session.customer_details?.email || session.customer_email;
    if (email) {
      const user = await prisma.user.upsert({
        where: { email },
        update: {},
        create: { email }
      });
      if (session.mode === "subscription" || session.subscription) {
        await prisma.subscription.create({
          data: {
            userId: user.id,
            status: "active",
            stripeSubscriptionId: session.subscription?.toString() || null
          }
        });
        await sendEmail({
          to: email,
          subject: "RITAVA Subscription Confirmed",
          content: "Your subscription is active. Thank you for your ritual."
        });
        await sendConversionEvent({
          eventName: "Purchase",
          email,
          value: session.amount_total || 0,
          currency: session.currency || "myr"
        });
      } else {
        await prisma.order.create({
          data: {
            userId: user.id,
            amount: session.amount_total || 0,
            currency: session.currency || "myr",
            status: session.payment_status || "paid",
            stripeSessionId: session.id
          }
        });
        await sendEmail({
          to: email,
          subject: "RITAVA Order Confirmed",
          content: "Your order is confirmed. Thank you for your ritual."
        });
        await sendConversionEvent({
          eventName: "Purchase",
          email,
          value: session.amount_total || 0,
          currency: session.currency || "myr"
        });
      }
    }
  }

  if (event.type === "invoice.paid") {
    const invoice = event.data.object;
    if (invoice.subscription) {
      await prisma.subscription.updateMany({
        where: { stripeSubscriptionId: invoice.subscription.toString() },
        data: { status: "active" }
      });
    }
  }

  if (event.type === "invoice.payment_failed") {
    const invoice = event.data.object;
    if (invoice.subscription) {
      await prisma.subscription.updateMany({
        where: { stripeSubscriptionId: invoice.subscription.toString() },
        data: { status: "past_due" }
      });
      const email = invoice.customer_email;
      if (email) {
        await sendEmail({
          to: email,
          subject: "RITAVA Payment Failed",
          content: "We could not process your subscription payment. Please update your details."
        });
      }
    }
  }

  res.json({ received: true });
});

app.get("/admin/metrics", express.json(), async (_req, res) => {
  const totalOrders = await prisma.order.count();
  const activeSubscribers = await prisma.subscription.count({
    where: { status: "active" }
  });
  const churnedSubscribers = await prisma.subscription.count({
    where: { status: "canceled" }
  });
  const totalRevenue = await prisma.order.aggregate({
    _sum: { amount: true }
  });
  res.json({
    mrr: 0,
    activeSubscribers,
    churnRate: activeSubscribers === 0 ? 0 : churnedSubscribers / activeSubscribers,
    revenue: totalRevenue._sum.amount || 0,
    totalOrders
  });
});

app.post("/tracking/conversion", express.json(), async (req, res) => {
  const { eventName, email, value, currency } = req.body;
  await sendConversionEvent({ eventName, email, value, currency });
  res.json({ received: true });
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Backend running on ${port}`);
});

async function sendEmail({ to, subject, content }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return;
  }
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      html: `<p>${content}</p>`
    })
  });
}

async function sendConversionEvent({ eventName, email, value, currency }) {
  await Promise.all([
    sendMetaConversion({ eventName, email, value, currency }),
    sendTikTokConversion({ eventName, email, value, currency })
  ]);
}

async function sendMetaConversion({ eventName, email, value, currency }) {
  const accessToken = process.env.META_ACCESS_TOKEN;
  const pixelId = process.env.META_PIXEL_ID;
  if (!accessToken || !pixelId) {
    return;
  }
  const hashedEmail = email ? crypto.createHash("sha256").update(email.trim().toLowerCase()).digest("hex") : undefined;
  const payload = {
    data: [
      {
        event_name: eventName || "Purchase",
        event_time: Math.floor(Date.now() / 1000),
        action_source: "website",
        user_data: hashedEmail ? { em: [hashedEmail] } : {},
        custom_data: {
          value: value ? Number(value) / 100 : undefined,
          currency: currency ? currency.toUpperCase() : undefined
        }
      }
    ]
  };

  await fetch(`https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${accessToken}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
}

async function sendTikTokConversion({ eventName, email, value, currency }) {
  const accessToken = process.env.TIKTOK_ACCESS_TOKEN;
  const pixelId = process.env.TIKTOK_PIXEL_ID;
  if (!accessToken || !pixelId) {
    return;
  }
  const hashedEmail = email ? crypto.createHash("sha256").update(email.trim().toLowerCase()).digest("hex") : undefined;
  const payload = {
    pixel_code: pixelId,
    event: eventName || "CompletePayment",
    timestamp: Math.floor(Date.now() / 1000),
    context: {
      user: hashedEmail ? { email: hashedEmail } : {}
    },
    properties: {
      value: value ? Number(value) / 100 : undefined,
      currency: currency ? currency.toUpperCase() : undefined
    }
  };

  await fetch("https://business-api.tiktok.com/open_api/v1.3/pixel/track/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Access-Token": accessToken
    },
    body: JSON.stringify(payload)
  });
}
