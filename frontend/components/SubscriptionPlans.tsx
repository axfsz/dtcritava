"use client";

import { useEffect, useState } from "react";
import CheckoutButton from "./CheckoutButton";

type PricingResponse = {
  currency: "MYR" | "SGD";
};

type Product = {
  slug: string;
  name: string;
  priceMYR: number;
  priceSGD: number;
};

type SubscriptionLabels = {
  customizeTitle: string;
  selectProduct: string;
  quantity: string;
  deliveryAddress: string;
  street: string;
  city: string;
  postcode: string;
  state: string;
  country: string;
  summaryTitle: string;
  productLabel: string;
  quantityLabel: string;
  frequencyLabel: string;
  monthlyLabel: string;
  totalLabel: string;
  saveLabel: string;
  perks: string[];
  subscribeCta: string;
  termsNote: string;
  countries: {
    MY: string;
    SG: string;
  };
};

export default function SubscriptionPlans({
  locale,
  products,
  labels
}: {
  locale: string;
  products: Product[];
  labels: SubscriptionLabels;
}) {
  const [pricing, setPricing] = useState<PricingResponse | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string>(products[0]?.slug || "");
  const [quantity, setQuantity] = useState<number>(1);
  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    country: labels.countries.MY
  });

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";

  useEffect(() => {
    const loadPricing = async () => {
      try {
        const response = await fetch(`${backendUrl}/pricing`, {
          headers: { "Content-Type": "application/json" }
        });
        if (response.ok) {
          const data = await response.json();
          setPricing(data);
          setAddress((prev) => ({
            ...prev,
            country: data.currency === "SGD" ? labels.countries.SG : labels.countries.MY
          }));
        }
      } catch (error) {
        console.error("Failed to load pricing", error);
      }
    };
    loadPricing();
  }, [backendUrl]);

  const currency = pricing?.currency || "MYR";
  const currentProduct = products.find((p) => p.slug === selectedProduct) || products[0];
  const unitPrice = currency === "SGD" ? currentProduct.priceSGD : currentProduct.priceMYR;
  const totalPrice = (unitPrice * quantity * 0.85).toFixed(2); // 15% off for subscription

  // In a real app, price IDs would be dynamic based on product selection
  // Here we fallback to a default ID for demonstration
  const priceIdSubscription = currency === "SGD"
    ? process.env.NEXT_PUBLIC_PRICE_ID_SGD_SUBSCRIPTION || ""
    : process.env.NEXT_PUBLIC_PRICE_ID_MYR_SUBSCRIPTION || "";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "start" }}>
      <div className="card stack">
        <h3>{labels.customizeTitle}</h3>
        
        <div className="form-group">
          <label className="label">{labels.selectProduct}</label>
          <select 
            className="input"
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
          >
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>{p.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="label">{labels.quantity}</label>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button 
              className="button secondary" 
              style={{ padding: "5px 15px" }}
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >-</button>
            <span style={{ fontSize: "1.2rem", width: "30px", textAlign: "center" }}>{quantity}</span>
            <button 
              className="button secondary" 
              style={{ padding: "5px 15px" }}
              onClick={() => setQuantity(quantity + 1)}
            >+</button>
          </div>
        </div>

        <div className="form-group">
          <label className="label">{labels.deliveryAddress}</label>
          <input 
            className="input" 
            placeholder={labels.street} 
            value={address.street}
            onChange={(e) => setAddress({...address, street: e.target.value})}
            style={{ marginBottom: "10px" }}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <input 
              className="input" 
              placeholder={labels.city} 
              value={address.city}
              onChange={(e) => setAddress({...address, city: e.target.value})}
            />
            <input 
              className="input" 
              placeholder={labels.postcode} 
              value={address.zip}
              onChange={(e) => setAddress({...address, zip: e.target.value})}
            />
          </div>
          <input 
            className="input" 
            placeholder={labels.state} 
            value={address.state}
            onChange={(e) => setAddress({...address, state: e.target.value})}
            style={{ marginTop: "10px" }}
          />
          <input 
            className="input" 
            value={address.country}
            disabled
            style={{ marginTop: "10px", background: "#333", color: "#888" }}
          />
        </div>
      </div>

      <div className="card stack" style={{ border: "1px solid var(--color-gold)", background: "rgba(255,215,0,0.05)" }}>
        <h3>{labels.summaryTitle}</h3>
        <ul className="list" style={{ marginBottom: "20px" }}>
          <li style={{ display: "flex", justifyContent: "space-between" }}>
            <span>{labels.productLabel}</span>
            <span>{currentProduct.name}</span>
          </li>
          <li style={{ display: "flex", justifyContent: "space-between" }}>
            <span>{labels.quantityLabel}</span>
            <span>{quantity}</span>
          </li>
          <li style={{ display: "flex", justifyContent: "space-between" }}>
            <span>{labels.frequencyLabel}</span>
            <span>{labels.monthlyLabel}</span>
          </li>
          <li style={{ display: "flex", justifyContent: "space-between", marginTop: "10px", fontWeight: "bold", color: "var(--color-gold)" }}>
            <span>{labels.totalLabel} ({labels.saveLabel}):</span>
            <span>{currency} {totalPrice} / {labels.monthlyLabel}</span>
          </li>
        </ul>

        <div className="stack" style={{ gap: "10px", fontSize: "0.9rem", color: "#ccc" }}>
          {labels.perks.map((perk) => (
            <p key={perk}>{perk}</p>
          ))}
        </div>

        <div style={{ marginTop: "20px" }}>
          <CheckoutButton
            label={labels.subscribeCta}
            mode="subscription"
            priceId={priceIdSubscription}
            locale={locale}
          />
          <p style={{ fontSize: "0.8rem", textAlign: "center", marginTop: "10px", color: "#888" }}>
            {labels.termsNote}
          </p>
        </div>
      </div>
    </div>
  );
}
