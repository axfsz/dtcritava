"use client";

import { useState } from "react";

export default function CheckoutButton({
  label,
  priceId,
  mode,
  customerEmail,
  locale
}: {
  label: string;
  priceId: string;
  mode: "payment" | "subscription";
  customerEmail?: string;
  locale: string;
}) {
  const [loading, setLoading] = useState(false);
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${backendUrl}/checkout/session`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          priceId,
          mode,
          customerEmail,
          successUrl: `${window.location.origin}/${locale}/success`,
          cancelUrl: `${window.location.origin}/${locale}/cancel`
        })
      });

      const data = await response.json();
      if (data?.url) {
        window.location.href = data.url;
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button className="button" onClick={handleCheckout} disabled={loading}>
      {loading ? "Loading..." : label}
    </button>
  );
}
