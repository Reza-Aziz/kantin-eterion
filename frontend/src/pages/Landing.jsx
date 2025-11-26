import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/axios";
import MenuCard from "../components/MenuCard";
import { CartContext } from "../context/CartContext";

export default function Landing() {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const [sellerMenus, setSellerMenus] = useState([]);
  const [menus, setMenus] = useState([]);
  const { addItem } = useContext(CartContext);

  useEffect(() => {
    // If auth finished and there's no user, redirect guests to register page
    if (!loading && !user) {
      navigate("/register");
      return;
    }

    if (user && user.role === "seller") {
      // fetch seller's menus to show gallery and sold counts
      (async () => {
        try {
          const res = await api.get("/menu/my-menu");
          setSellerMenus(res.data || []);
        } catch (e) {
          console.error(e);
        }
      })();
    }

    if (user && user.role === "buyer") {
      (async () => {
        try {
          const res = await api.get("/menu");
          setMenus(res.data || []);
        } catch (e) {
          console.error(e);
        }
      })();
    }
  }, [user, loading, navigate]);

  return (
    <div className="w-full min-h-screen bg-slate-50">
      {/* Subtle floating orbs background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      {/* Hero Section - Clean & Minimal */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-blue-700">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>

        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <div className="text-center">
            {user ? (
              <>
                {/* Status badge - minimal */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-white/90 backdrop-blur-sm shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="text-xs text-slate-700 font-medium">Aktif</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
                  Halo, {user.name || user.username}! 👋
                </h1>
                <p className="text-lg text-indigo-100 mb-8 max-w-xl mx-auto">
                  Selamat datang kembali di Kantin Eterion
                </p>

                {user.role === "buyer" && (
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link 
                      to="/my-orders"
                      className="
                        px-6 py-3 rounded-xl
                        font-medium text-indigo-700
                        bg-white
                        hover:bg-indigo-50
                        shadow-sm hover:shadow-md
                        transition-all duration-200
                        flex items-center gap-2
                      "
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Pesanan Saya
                    </Link>

                    <Link 
                      to="/cart"
                      className="
                        px-6 py-3 rounded-xl
                        font-medium text-white
                        bg-indigo-500
                        hover:bg-indigo-600
                        shadow-sm hover:shadow-md
                        transition-all duration-200
                        flex items-center gap-2
                      "
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      Keranjang
                    </Link>
                  </div>
                )}

                {user.role === "seller" && (
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link 
                      to="/seller/menu"
                      className="
                        px-6 py-3 rounded-xl
                        font-medium text-white
                        bg-indigo-500
                        hover:bg-indigo-600
                        shadow-sm hover:shadow-md
                        transition-all duration-200
                        flex items-center gap-2
                      "
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      Kelola Menu
                    </Link>

                    <Link 
                      to="/seller/dashboard"
                      className="
                        px-6 py-3 rounded-xl
                        font-medium text-indigo-700
                        bg-white
                        hover:bg-indigo-50
                        shadow-sm hover:shadow-md
                        transition-all duration-200
                        flex items-center gap-2
                      "
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      Dashboard
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <>
                {/* Guest hero - clean */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-white/90 backdrop-blur-sm shadow-sm">
                  <svg className="w-3.5 h-3.5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-xs text-slate-700 font-medium">Pre-Order System</span>
                </div>

                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                  Kantin Kampus
                </h1>

                <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
                  Pesan makanan lebih cepat, tanpa harus antre.
                  <br />
                  <span className="text-base text-indigo-200">Hemat waktu, nikmati makanan favorit! 🍜</span>
                </p>

                <Link 
                  to="/register"
                  className="
                    inline-flex items-center gap-2 px-8 py-4 rounded-xl
                    font-semibold text-white
                    bg-indigo-500
                    hover:bg-indigo-600
                    shadow-lg hover:shadow-xl
                    transition-all duration-200
                  "
                >
                  Daftar Sekarang
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>

                {/* Feature highlights - minimal */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                  {[
                    { icon: "⚡", title: "Cepat", desc: "Pesan dalam hitungan detik" },
                    { icon: "🎯", title: "Praktis", desc: "Tanpa antre panjang" },
                    { icon: "✨", title: "Mudah", desc: "Interface yang simpel" }
                  ].map((feature, i) => (
                    <div 
                      key={i}
                      className="
                        p-6 rounded-xl
                        bg-white/90 backdrop-blur-sm
                        shadow-sm
                        hover:shadow-md
                        transition-all duration-200
                      "
                    >
                      <div className="text-3xl mb-3">{feature.icon}</div>
                      <h3 className="text-lg font-semibold text-slate-800 mb-1">{feature.title}</h3>
                      <p className="text-sm text-slate-600">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Simple wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full">
            <path d="M0 80L60 73.3C120 66.7 240 53.3 360 46.7C480 40 600 40 720 43.3C840 46.7 960 53.3 1080 56.7C1200 60 1320 60 1380 60L1440 60V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="#f8fafc"/>
          </svg>
        </div>
      </section>

      {/* Content section - clean background */}
      <div className="relative container mx-auto px-4 py-12 md:py-16">
        {/* Seller Menu Gallery */}
        {user && user.role === "seller" && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1">
                  Galeri Menu Anda
                </h2>
                <p className="text-slate-600 text-sm">Kelola dan pantau menu Anda</p>
              </div>
              <Link 
                to="/seller/menu"
                className="
                  px-5 py-2.5 rounded-lg
                  font-medium text-white
                  bg-indigo-600
                  hover:bg-indigo-700
                  shadow-sm
                  transition-all duration-200
                  flex items-center gap-2
                "
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Tambah Menu
              </Link>
            </div>

            {sellerMenus.length === 0 ? (
              <div className="
                p-12 rounded-2xl text-center
                bg-white border border-slate-200
                shadow-sm
              ">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Belum ada menu</h3>
                <p className="text-slate-600 text-sm mb-6">Mulai tambahkan menu untuk menerima pesanan</p>
                <Link 
                  to="/seller/menu"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-all"
                >
                  Tambah Menu Pertama
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sellerMenus.map((m) => (
                  <MenuCard key={m._id} menu={m} showSeller={false} sold={m.sold || m.soldCount || 0} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Buyer Menu Gallery */}
        {user && user.role === "buyer" && (
          <section className="mb-12">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1">
                Menu Tersedia
              </h2>
              <p className="text-slate-600 text-sm">Pilih menu favorit dan pesan sekarang</p>
            </div>

            {menus.length === 0 ? (
              <div className="
                p-12 rounded-2xl text-center
                bg-white border border-slate-200
                shadow-sm
              ">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Belum ada menu tersedia</h3>
                <p className="text-slate-600 text-sm">Cek kembali nanti untuk menu baru</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menus.map((m) => (
                  <MenuCard
                    key={m._id}
                    menu={m}
                    onAdd={(menu) => {
                      addItem({
                        menuId: menu._id,
                        name: menu.name,
                        price: menu.price,
                        quantity: 1,
                        sellerId: menu.sellerId._id || menu.sellerId,
                      });
                      const t = window.__showToast;
                      if (t) t("Ditambahkan ke keranjang", "success");
                    }}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Guest CTA - clean & minimal */}
        {!user && (
          <section className="max-w-xl mx-auto">
            <div className="
              p-8 md:p-10 rounded-2xl text-center
              bg-white border border-slate-200
              shadow-sm
            ">
              <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-indigo-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>

              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                Mulai Pre-Order Sekarang
              </h2>
              <p className="text-slate-600 mb-6">
                Daftar sebagai Buyer untuk melihat menu dan melakukan pemesanan.
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <Link 
                  to="/register"
                  className="
                    px-6 py-3 rounded-lg
                    font-medium text-white
                    bg-indigo-600
                    hover:bg-indigo-700
                    shadow-sm
                    transition-all duration-200
                    flex items-center gap-2
                  "
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                  Daftar Sekarang
                </Link>

                <Link 
                  to="/login"
                  className="
                    px-6 py-3 rounded-lg
                    font-medium text-slate-700
                    bg-slate-100
                    hover:bg-slate-200
                    transition-all duration-200
                  "
                >
                  Login
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Minimal animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(15px); }
        }
        .animate-float { animation: float 10s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 10s ease-in-out infinite; animation-delay: -5s; }
      `}</style>
    </div>
  );
}
