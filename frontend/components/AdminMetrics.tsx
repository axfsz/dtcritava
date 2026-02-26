"use client";

import { useEffect, useState } from "react";

type Metrics = {
  mrr: number;
  activeSubscribers: number;
  churnRate: number;
  revenue: number;
  totalOrders: number;
};

export default function AdminMetrics() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";

  useEffect(() => {
    const loadMetrics = async () => {
      const response = await fetch(`${backendUrl}/admin/metrics`);
      if (response.ok) {
        const data = (await response.json()) as Metrics;
        setMetrics(data);
      }
    };
    loadMetrics();
  }, [backendUrl]);

  return (
    <div className="grid">
      <div className="card">
        <h3>MRR</h3>
        <p>{metrics?.mrr ?? 0}</p>
      </div>
      <div className="card">
        <h3>Active Subscribers</h3>
        <p>{metrics?.activeSubscribers ?? 0}</p>
      </div>
      <div className="card">
        <h3>Churn Rate</h3>
        <p>{metrics?.churnRate ?? 0}</p>
      </div>
      <div className="card">
        <h3>Revenue</h3>
        <p>{metrics?.revenue ?? 0}</p>
      </div>
      <div className="card">
        <h3>Total Orders</h3>
        <p>{metrics?.totalOrders ?? 0}</p>
      </div>
    </div>
  );
}
