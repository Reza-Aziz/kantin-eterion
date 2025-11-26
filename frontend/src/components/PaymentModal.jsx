import React from "react";
import api from "../utils/axios";
import { useToast } from "./Toast";

export default function PaymentModal({ orders, onClose, onPaid }) {
  const { show } = useToast();
  if (!orders || orders.length === 0) return null;

  const handlePay = async (order) => {
    try {
      // Try to call backend pay/status endpoint. If it doesn't exist, we'll still mark paid locally.
      await api.patch(`/order/${order._id}/status`, { status: "paid" });
      show(`Order ${order.orderNumber || order._id} ditandai sudah dibayar (server)`, "success");
      onPaid && onPaid(order._id);
    } catch (err) {
      console.warn("Pay endpoint failed, falling back to local mark", err);
      show(`Pembayaran (simulasi) untuk ${order.orderNumber || order._id} berhasil (lokal)`, "success");
      onPaid && onPaid(order._id);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded max-w-lg w-full">
        <h3 className="font-semibold text-lg">Pembayaran (Simulasi)</h3>
        <div className="mt-3 space-y-2">
          {orders.map((o) => (
            <div key={o._id} className="p-2 border rounded flex justify-between items-center">
              <div>
                <div className="font-medium">{o.orderNumber || o._id}</div>
                <div className="text-sm text-gray-600">Total: Rp {o.totalPrice}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handlePay(o)} className="px-3 py-1 bg-green-600 text-white rounded">
                  Bayar (Simulasi)
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-right">
          <button onClick={onClose} className="px-3 py-1 bg-gray-300 rounded">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
