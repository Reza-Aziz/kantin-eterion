import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const location = useLocation();

  // hide navbar on auth pages to keep them clean
  if (location.pathname === "/login" || location.pathname === "/register") return null;

  return (
    <nav
      className="
      bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900
      shadow-2xl shadow-purple-500/20
      sticky top-0 z-50
      border-b border-white/10
      backdrop-blur-xl
    "
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 animate-gradient-x pointer-events-none"></div>

      {/* Floating orbs background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float-delayed pointer-events-none"></div>

      <div className="container mx-auto px-4 py-4 relative z-10">
        <div className="flex items-center justify-between">
          {/* Logo/Brand with glow effect */}
          <Link
            to="/"
            className="
              group flex items-center space-x-3 
              text-white 
              hover:scale-105 
              transition-all duration-300
            "
          >
            <div
              className="
              relative p-2 rounded-xl
              bg-gradient-to-br from-purple-500 to-blue-500
              shadow-lg shadow-purple-500/50
              group-hover:shadow-xl group-hover:shadow-purple-500/70
              transition-all duration-300
            "
            >
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-purple-500 rounded-xl blur-md opacity-50 group-hover:opacity-75 transition-opacity -z-10"></div>
            </div>
            <div>
              <span
                className="
                font-bold text-2xl tracking-tight
                bg-gradient-to-r from-white via-blue-100 to-cyan-200
                bg-clip-text text-transparent
              "
              >
                Kantin Eterion
              </span>
              <div className="text-[10px] text-blue-200 font-medium tracking-widest uppercase">KANTIN NYA IT'07</div>
            </div>
          </Link>

          {/* Navigation */}
          <div className="flex items-center space-x-2">
            {!user && (
              <>
                <Link
                  to="/login"
                  className="
                    px-5 py-2.5 
                    text-white font-medium
                    rounded-xl
                    bg-white/5 backdrop-blur-sm
                    border border-white/10
                    hover:bg-white/10 hover:border-white/20
                    transition-all duration-300
                    hover:scale-105
                  "
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="
                    relative px-5 py-2.5 
                    font-semibold text-white
                    rounded-xl
                    bg-gradient-to-r from-purple-600 to-blue-600
                    hover:from-purple-500 hover:to-blue-500
                    shadow-lg shadow-purple-500/30
                    hover:shadow-xl hover:shadow-purple-500/50
                    transition-all duration-300
                    hover:scale-105
                    overflow-hidden
                    group
                  "
                >
                  <span className="relative z-10">Register</span>
                  {/* Shine effect */}
                  <div
                    className="
                    absolute inset-0 
                    bg-gradient-to-r from-transparent via-white/20 to-transparent
                    -translate-x-full group-hover:translate-x-full
                    transition-transform duration-700
                  "
                  ></div>
                </Link>
              </>
            )}

            {user && (
              <>
                {/* Home button with icon */}
                <Link
                  to="/"
                  className="
                    group/home
                    px-4 py-2.5
                    text-white font-medium
                    rounded-xl
                    bg-white/5 backdrop-blur-sm
                    border border-white/10
                    hover:bg-white/10 hover:border-white/20
                    transition-all duration-300
                    flex items-center space-x-2
                  "
                >
                  <svg className="w-5 h-5 group-hover/home:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l9-9 9 9M4 10v10a1 1 0 001 1h5m6 0h5a1 1 0 001-1V10" />
                  </svg>
                  <span>Home</span>
                </Link>
              </>
            )}

            {/* ------ BUYER NAVIGATION ------ */}
            {user && user.role === "buyer" && (
              <>
                <Link
                  to="/my-orders"
                  className="
                    group/orders
                    px-4 py-2.5
                    text-white font-medium
                    rounded-xl
                    bg-white/5 backdrop-blur-sm
                    border border-white/10
                    hover:bg-gradient-to-r hover:from-purple-600/20 hover:to-blue-600/20
                    hover:border-purple-400/30
                    transition-all duration-300
                    flex items-center space-x-2
                  "
                >
                  <svg className="w-5 h-5 group-hover/orders:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Pesanan</span>
                </Link>

                <Link
                  to="/cart"
                  className="
                    group/cart
                    relative px-4 py-2.5
                    text-white font-medium
                    rounded-xl
                    bg-white/5 backdrop-blur-sm
                    border border-white/10
                    hover:bg-gradient-to-r hover:from-green-600/20 hover:to-emerald-600/20
                    hover:border-green-400/30
                    transition-all duration-300
                    flex items-center space-x-2
                  "
                >
                  <svg className="w-5 h-5 group-hover/cart:scale-110 group-hover/cart:rotate-12 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <span>Keranjang</span>

                  {cartCount > 0 && (
                    <span
                      className="
                      absolute -top-1 -right-1 
                      flex items-center justify-center 
                      min-w-[20px] h-5 px-1.5
                      text-xs font-bold text-white 
                      bg-gradient-to-r from-red-500 to-pink-500
                      rounded-full 
                      shadow-lg shadow-red-500/50
                      animate-bounce
                      border border-white/20
                    "
                    >
                      {cartCount}
                    </span>
                  )}
                </Link>

                <div className="h-8 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent mx-2"></div>

                {/* User profile section with glassmorphism */}
                <div
                  className="
                  flex items-center space-x-3 
                  px-4 py-2
                  rounded-xl
                  bg-white/5 backdrop-blur-sm
                  border border-white/10
                "
                >
                  <div className="text-right">
                    <p className="text-[10px] text-blue-200 font-medium uppercase tracking-wide">Welcome</p>
                    <p className="text-sm font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">{user.name}</p>
                  </div>

                  <button
                    onClick={logout}
                    className="
                      group/logout
                      p-2.5 
                      text-white 
                      rounded-lg
                      bg-white/5
                      hover:bg-gradient-to-br hover:from-red-500 hover:to-pink-500
                      border border-white/10
                      hover:border-red-400/50
                      transition-all duration-300
                      hover:scale-110
                      hover:rotate-12
                    "
                    title="Logout"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </div>
              </>
            )}

            {/* ------ SELLER NAVIGATION ------ */}
            {user && user.role === "seller" && (
              <>
                <Link
                  to="/seller/dashboard"
                  className="
                    group/dash
                    px-4 py-2.5
                    text-white font-medium
                    rounded-xl
                    bg-white/5 backdrop-blur-sm
                    border border-white/10
                    hover:bg-gradient-to-r hover:from-purple-600/20 hover:to-blue-600/20
                    hover:border-purple-400/30
                    transition-all duration-300
                    flex items-center space-x-2
                  "
                >
                  <svg className="w-5 h-5 group-hover/dash:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  <span>Dashboard</span>
                </Link>

                <Link
                  to="/seller/menu"
                  className="
                    group/menu
                    px-4 py-2.5
                    text-white font-medium
                    rounded-xl
                    bg-white/5 backdrop-blur-sm
                    border border-white/10
                    hover:bg-gradient-to-r hover:from-orange-600/20 hover:to-amber-600/20
                    hover:border-orange-400/30
                    transition-all duration-300
                    flex items-center space-x-2
                  "
                >
                  <svg className="w-5 h-5 group-hover/menu:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                  <span>Menu Saya</span>
                </Link>

                <div className="h-8 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent mx-2"></div>

                {/* Seller profile with badge */}
                <div
                  className="
                  flex items-center space-x-3 
                  px-4 py-2
                  rounded-xl
                  bg-white/5 backdrop-blur-sm
                  border border-white/10
                "
                >
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 justify-end mb-0.5">
                      <span
                        className="
                        px-2 py-0.5 
                        text-[9px] font-bold uppercase tracking-wider
                        bg-gradient-to-r from-yellow-400 to-orange-400
                        text-gray-900
                        rounded-full
                      "
                      >
                        Seller
                      </span>
                    </div>
                    <p className="text-sm font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">{user.name}</p>
                  </div>

                  <button
                    onClick={logout}
                    className="
                      group/logout
                      p-2.5 
                      text-white 
                      rounded-lg
                      bg-white/5
                      hover:bg-gradient-to-br hover:from-red-500 hover:to-pink-500
                      border border-white/10
                      hover:border-red-400/50
                      transition-all duration-300
                      hover:scale-110
                      hover:rotate-12
                    "
                    title="Logout"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>

      {/* Add animations to your global CSS or tailwind.config.js */}
      <style jsx>{`
        @keyframes gradient-x {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-20px) scale(1.05);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(20px) scale(1.05);
          }
        }

        .animate-gradient-x {
          animation: gradient-x 15s ease infinite;
          background-size: 200% 200%;
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
          animation-delay: -4s;
        }
      `}</style>
    </nav>
  );
}
