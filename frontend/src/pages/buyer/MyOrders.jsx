import React, { useEffect, useState } from "react";
import api from "../../utils/axios";
import OrderCard from "../../components/OrderCard";

export default function MyOrders() {
  const [active, setActive] = useState([]);
  const [history, setHistory] = useState([]);

  const fetch = async () => {
    // Some backends may not support the ?status= query exactly as expected.
    // Fetch all orders and split client-side to ensure history/active list populates correctly.
    const res = await api.get("/order/my-orders");
    const all = res.data || [];
    setActive(all.filter((o) => o.status !== "completed"));
    setHistory(all.filter((o) => o.status === "completed"));
  };

  useEffect(() => {
    fetch();
    const id = setInterval(fetch, 10000);
    return () => clearInterval(id);
  }, []);

  // refresh handled by child OrderCard via onRefresh callback

  return (
    <div className="container px-4">
      <h2 className="text-xl font-semibold">Pesanan Aktif</h2>
      {active.length === 0 && <div className="text-gray-500">Belum ada pesanan aktif</div>}
      {active.map((o) => (
        <OrderCard key={o._id} order={o} onRefresh={fetch} />
      ))}

      <h2 className="text-xl font-semibold mt-6">History</h2>
      {history.length === 0 && <div className="text-gray-500">Belum ada history</div>}
      {history.map((o) => (
        <OrderCard key={o._id} order={o} />
      ))}
    </div>
  );
}
