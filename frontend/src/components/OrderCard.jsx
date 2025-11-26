import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/axios";
import { useToast } from "./Toast";

export default function OrderCard({ order, onRefresh }) {
  const { user } = useContext(AuthContext);
  const { show } = useToast();

  const updateStatus = async (status) => {
    try {
      await api.patch(`/order/${order._id}/status`, { status });
      onRefresh && onRefresh();
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update status";
      show(msg, "error");
    }
  };

  const complete = async () => {
    try {
      await api.patch(`/order/${order._id}/complete`);
      onRefresh && onRefresh();
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to complete order";
      show(msg, "error");
    }
  };

  const statusColor = (s) => {
    if (s === "pending") return "bg-yellow-200 text-yellow-800";
    if (s === "cooking") return "bg-blue-200 text-blue-800";
    if (s === "ready") return "bg-green-200 text-green-800";
    if (s === "completed") return "bg-gray-200 text-gray-800";
    return "bg-gray-100";
  };

  const isPaidLocal = () => {
    try {
      const raw = localStorage.getItem("paidOrders");
      const arr = raw ? JSON.parse(raw) : [];
      return arr.includes(order._id);
    } catch (e) {
      return false;
    }
  };

  return (
    <div className="p-5 rounded-xl border shadow-sm bg-white hover:shadow-md transition mb-4">
      <div className="flex justify-between items-start">
        {/* LEFT */}
        <div>
          <div className="text-lg font-semibold tracking-tight">{order.orderNumber}</div>

          <div className="text-sm text-gray-600 mt-1">
            Total: <span className="font-medium text-gray-800">Rp {order.totalPrice}</span>
          </div>

          {(order.paid || isPaidLocal()) && <div className="mt-1 inline-block px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">Paid</div>}
        </div>

        {/* STATUS BADGE */}
        <div className={`px-3 py-1 rounded-full text-sm font-medium capitalize shadow-sm ${statusColor(order.status)}`}>{order.status}</div>
      </div>

      {/* ITEMS */}
      <div className="mt-4 border-t pt-3 space-y-2">
        {order.items?.map((it) => (
          <div key={it.menuId} className="flex justify-between text-sm text-gray-700">
            <div>
              {it.menuName} x {it.quantity}
            </div>
            <div className="font-medium">Rp {it.price}</div>
          </div>
        ))}
      </div>

      {/* ACTION BUTTONS */}
      <div className="mt-4 flex gap-2">
        {user?.role === "seller" && order.status === "pending" && (
          <button onClick={() => updateStatus("cooking")} className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition text-sm">
            Start Cooking
          </button>
        )}

        {user?.role === "seller" && order.status === "cooking" && (
          <button onClick={() => updateStatus("ready")} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm">
            Mark Ready
          </button>
        )}

        {user?.role === "buyer" && order.status === "ready" && (
          <button onClick={complete} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm">
            Selesai
          </button>
        )}
      </div>
    </div>
  );
}
