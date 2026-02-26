"use client";

import { useEffect } from "react";

export default function PurchaseTracker() {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";

  useEffect(() => {
    if (window.fbq) {
      window.fbq("track", "Purchase");
    }
    if (window.ttq) {
      window.ttq.track("CompletePayment");
    }
    fetch(`${backendUrl}/tracking/conversion`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        eventName: "Purchase"
      })
    });
  }, []);

  return null;
}
