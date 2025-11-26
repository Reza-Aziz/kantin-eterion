import React, { useEffect, useState } from "react";
import api from "../../utils/axios";
import OrderCard from "../../components/OrderCard";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);

  const fetch = async () => {
    const res = await api.get("/order/incoming");
    setOrders(res.data);
  };

  useEffect(() => {
    fetch();
    const id = setInterval(fetch, 10000);
    return () => clearInterval(id);
  }, []);

  return (
  <div className="container mx-auto px-4 py-10">
    <h2 className="text-3xl font-bold mb-6 text-gray-800 tracking-tight">
      Pesanan Masuk
    </h2>

    {orders.length === 0 ? (
      <div className="w-full py-16 text-center bg-white rounded-xl shadow border">
        <p className="text-gray-500 text-lg">Belum ada pesanan</p>
      </div>
    ) : (
      <div className="space-y-6">
        {orders.map((o) => (
          <div
            key={o._id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition shadow-border p-5 border"
          >
            <OrderCard order={o} onRefresh={fetch} />
          </div>
        ))}
      </div>
    )}
  </div>
);

}
