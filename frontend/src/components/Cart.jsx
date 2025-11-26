import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import api from "../utils/axios";
import { AuthContext } from "../context/AuthContext";
import PaymentModal from "./PaymentModal";
import { useToast } from "./Toast";

export default function Cart() {
  const { cart, updateQuantity, removeItem, clearCart, totalPrice } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  // toast hook provided by ToastProvider

  const checkout = async () => {
    if (!user) return (window.location.href = "/login");
    if (!cart.length) return alert("Keranjang kosong");
    // Group items by sellerId and create one order per seller so buyer -> seller mapping is correct
    const groups = cart.reduce((acc, it) => {
      (acc[it.sellerId] = acc[it.sellerId] || []).push(it);
      return acc;
    }, {});

    const createdOrders = [];
    try {
      for (const sellerId of Object.keys(groups)) {
        const items = groups[sellerId].map((i) => ({ menuId: i.menuId, menuName: i.name, quantity: i.quantity, price: i.price }));
        const price = items.reduce((s, it) => s + it.price * it.quantity, 0);
        const payload = { sellerId, items, totalPrice: price };
        try {
          const res = await api.post("/order", payload);
          // normalize response to include _id and orderNumber if available
          createdOrders.push(res.data);
        } catch (err) {
          console.error("Failed creating order for seller", sellerId, err.response?.status, err.response?.data);
          if (err.response?.status === 403) {
            show(err.response?.data?.message || "Forbidden: insufficient role", "error");
            // stop attempting further orders
            break;
          }
          throw err;
        }
      }
      // keep createdOrders visible for optional mock payment
      setPendingOrders(createdOrders);
      clearCart();
      // notify user and open payment modal for simulation
      if (createdOrders.length === 1) {
        show("Pesanan dibuat: " + (createdOrders[0].orderNumber || createdOrders[0]._id), "success");
      } else {
        show(`Berhasil membuat ${createdOrders.length} pesanan untuk masing-masing seller`, "success");
      }
      setShowPayment(true);
    } catch (err) {
      console.error(err);
      show(err.response?.data?.message || "Gagal membuat pesanan", "error");
    }
  };

  const [showPayment, setShowPayment] = useState(false);
  const [pendingOrders, setPendingOrders] = useState([]);

  const handlePaymentDone = (orderId) => {
    // store paid order id locally so UI can reflect paid state if backend doesn't support pay endpoint
    try {
      const raw = localStorage.getItem("paidOrders");
      const arr = raw ? JSON.parse(raw) : [];
      if (!arr.includes(orderId)) arr.push(orderId);
      localStorage.setItem("paidOrders", JSON.stringify(arr));
    } catch (e) {
      console.error(e);
    }
  };

  const { show } = useToast();

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 max-w-lg mx-auto">
      <h4 className="text-xl font-bold text-gray-800 mb-6 tracking-tight">Keranjang</h4>

      {cart.length === 0 && <div className="text-gray-500 text-center py-10 text-sm">Keranjang masih kosong.</div>}

      <div className="space-y-5">
        {cart.map((item) => (
          <div key={item.menuId} className="flex items-center justify-between pb-5 border-b border-gray-200">
            {/* Info */}
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900 text-base leading-tight">{item.name}</span>
              <span className="text-sm text-gray-500 mt-0.5">
                {item.quantity} × Rp {item.price}
              </span>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4">
              {/* Stepper */}
              <div className="flex items-center bg-gray-100 rounded-xl overflow-hidden shadow-sm ring-1 ring-gray-200">
                <button onClick={() => updateQuantity(item.menuId, Math.max(1, item.quantity - 1))} className="px-3 py-1 text-gray-700 hover:bg-gray-200 transition select-none">
                  –
                </button>

                <div className="px-3 text-gray-800 font-medium select-none">{item.quantity}</div>

                <button onClick={() => updateQuantity(item.menuId, item.quantity + 1)} className="px-3 py-1 text-gray-700 hover:bg-gray-200 transition select-none">
                  +
                </button>
              </div>

              {/* Delete */}
              <button onClick={() => removeItem(item.menuId)} className="text-red-600 font-medium hover:bg-red-50 px-3 py-1 rounded-lg transition-colors">
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-6 pt-5 border-t border-gray-200 flex justify-between items-center">
        <span className="font-semibold text-gray-700">Total</span>
        <span className="font-extrabold text-gray-900 text-lg">Rp {totalPrice}</span>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex gap-4">
        <button onClick={checkout} className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow hover:bg-blue-700 active:scale-[0.97] transition-all">
          Checkout
        </button>

        <button onClick={clearCart} className="flex-1 py-3 bg-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-300 active:scale-[0.97] transition-all">
          Clear
        </button>
      </div>
    </div>
  );
}
