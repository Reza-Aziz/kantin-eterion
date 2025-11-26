import React, { useEffect, useState } from "react";
import api from "../../utils/axios";
import { Link } from "react-router-dom";
import MenuCard from "../../components/MenuCard";
import { useToast } from "../../components/Toast";

export default function SellerMenu() {
  const [menus, setMenus] = useState([]);
  const [soldCounts, setSoldCounts] = useState({});
  const { show } = useToast();
  const fetch = async () => {
    const res = await api.get("/menu/my-menu");
    setMenus(res.data);
  };
  useEffect(() => {
    fetch();
    fetchSoldCounts();
    const id = setInterval(() => {
      fetch();
      fetchSoldCounts();
    }, 10000);
    return () => clearInterval(id);
  }, []);

  const fetchSoldCounts = async () => {
    try {
      // Ensure we have the seller's menus to filter by menuId
      let menuList = menus;
      if (!menuList || menuList.length === 0) {
        try {
          const mres = await api.get("/menu/my-menu");
          menuList = mres.data || [];
          setMenus(menuList);
        } catch (e) {
          // if we can't fetch menus, bail
          console.error("Failed to fetch seller menus for sold-counts", e);
          setSoldCounts({});
          return;
        }
      }

      const menuIds = new Set((menuList || []).map((m) => m._id));

      // Try several endpoints in order and pick the first one that returns relevant completed orders
      const endpoints = ["/order/incoming?status=completed", "/order/incoming", "/order?status=completed", "/order", "/order/my-orders"];

      let orders = [];
      let usedEndpoint = null;
      for (const ep of endpoints) {
        try {
          const res = await api.get(ep);
          const data = res.data || [];
          if (!Array.isArray(data)) continue;

          // Filter orders to ones that include at least one item from this seller's menus
          const filtered = data.filter((o) => (o.items || []).some((it) => menuIds.has(it.menuId)));
          if (filtered.length > 0) {
            // If endpoint returns many statuses, try to narrow to completed when possible
            const completed = filtered.filter((o) => o.status === "completed");
            orders = completed.length > 0 ? completed : filtered;
            usedEndpoint = ep;
            break;
          }
        } catch (e) {
          // ignore and try next endpoint
        }
      }

      const counts = {};
      orders.forEach((o) => {
        (o.items || []).forEach((it) => {
          if (!menuIds.has(it.menuId)) return;
          const id = it.menuId;
          const q = typeof it.quantity === "number" ? it.quantity : parseInt(it.quantity || 0, 10) || 0;
          counts[id] = (counts[id] || 0) + q;
        });
      });

      setSoldCounts(counts);
      console.debug("SellerMenu: fetched sold counts", { usedEndpoint, counts });
    } catch (err) {
      console.error("Failed to fetch sold counts", err);
    }
  };

  const del = async (id) => {
    if (!confirm("Hapus menu?")) return;
    try {
      await api.delete(`/menu/${id}`);
      show("Menu berhasil dihapus!", "success");
      fetch();
    } catch (err) {
      show(err.response?.data?.message || "Gagal menghapus menu", "error");
    }
  };
  const toggle = async (id, val) => {
    try {
      await api.patch(`/menu/${id}/availability`, { isAvailable: !val });
      show(`Menu ${!val ? "tersedia" : "habis"}`, "success");
      fetch();
    } catch (err) {
      show(err.response?.data?.message || "Gagal update status", "error");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">My Menu</h2>

        <a href="/seller/add-menu" className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 active:scale-95 transition-all cursor-pointer inline-block">
          Add Menu
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {menus.map((m) => (
          <div key={m._id} className="p-0">
            <MenuCard menu={m} showSeller={false} sold={soldCounts[m._id] || 0} />
            <div className="flex items-center gap-2 mt-3">
              <Link
                to={`/seller/edit-menu/${m._id}`}
                className="
                  px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm
                  hover:bg-blue-700 active:scale-[0.97]
                  transition-all
                  cursor-pointer
                  inline-block
                "
              >
                Edit
              </Link>

              <button
                onClick={() => toggle(m._id, m.isAvailable)}
                className="
                  px-3 py-1.5 rounded-lg text-sm font-medium
                  bg-yellow-300 hover:bg-yellow-400 active:scale-[0.97]
                  transition-all
                  cursor-pointer
                "
              >
                {m.isAvailable ? "Set Habis" : "Set Available"}
              </button>

              <button
                onClick={() => del(m._id)}
                className="
                  px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm
                  hover:bg-red-700 active:scale-[0.97]
                  transition-all
                  cursor-pointer
                "
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
