import React, { useState } from "react";
import MenuModal from "./MenuModal";

export default function MenuCard({ menu, onAdd, showSeller = true, sold }) {
  const priceFormat = (v) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(v);
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="
        group relative
        border border-gray-200/50 rounded-2xl overflow-hidden 
        bg-gradient-to-br from-white via-white to-gray-50/30
        shadow-lg shadow-gray-200/50
        hover:shadow-2xl hover:shadow-purple-500/20
        transition-all duration-500 ease-out
        hover:-translate-y-2
        backdrop-blur-sm
        before:absolute before:inset-0 
        before:rounded-2xl before:p-[1px] 
        before:bg-gradient-to-br before:from-purple-500/20 before:via-blue-500/20 before:to-cyan-500/20
        before:opacity-0 hover:before:opacity-100
        before:transition-opacity before:duration-500
      "
      >
        {/* Floating gradient orb effect */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-purple-400/30 to-blue-400/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-gradient-to-tr from-cyan-400/30 to-blue-400/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

        {/* Image container with glassmorphism overlay */}
        <div className="relative h-56 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          <img
            src={menu.imageUrl}
            alt={menu.name}
            className="
            w-full h-full object-cover 
            transition-all duration-700 ease-out
            group-hover:scale-110 group-hover:rotate-1
            filter group-hover:brightness-110
          "
          />

          {/* Glassmorphism overlay on hover */}
          <div
            className="
            absolute inset-0 
            bg-gradient-to-t from-black/60 via-transparent to-transparent
            opacity-0 group-hover:opacity-100
            transition-opacity duration-500
          "
          ></div>

          {/* Stok Habis badge with neon effect */}
          {!menu.isAvailable && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-red-500 blur-xl opacity-50 animate-pulse"></div>
                <span
                  className="
                  relative px-6 py-2 
                  bg-gradient-to-r from-red-500 to-pink-500
                  text-white text-sm font-bold rounded-full
                  shadow-lg shadow-red-500/50
                  border border-red-400/30
                "
                >
                  STOK HABIS
                </span>
              </div>
            </div>
          )}

          {/* Floating price tag */}
          <div
            className="
            absolute top-4 right-4
            px-4 py-2 rounded-xl
            bg-white/90 backdrop-blur-md
            border border-white/50
            shadow-xl shadow-black/10
            transform group-hover:scale-110 group-hover:rotate-3
            transition-all duration-300
          "
          >
            <div className="text-xs font-medium text-gray-600 mb-0.5">Harga</div>
            <div className="text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">{priceFormat(menu.price)}</div>
          </div>

          {/* Shimmer effect */}
          <div
            className="
            absolute inset-0 
            bg-gradient-to-r from-transparent via-white/20 to-transparent
            -translate-x-full group-hover:translate-x-full
            transition-transform duration-1000
          "
          ></div>
        </div>

        {/* Content area with glass effect */}
        <div className="relative p-5 bg-white/80 backdrop-blur-sm">
          {/* Title with gradient on hover */}
          <h3
            className="
            font-bold text-lg line-clamp-1
            text-gray-800
            group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600
            group-hover:bg-clip-text group-hover:text-transparent
            transition-all duration-300
          "
          >
            {menu.name}
          </h3>

          {/* Meta info with icons */}
          <div className="mt-3 space-y-2">
            {typeof sold !== "undefined" && showSeller && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-sm">
                  <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="font-medium">{sold} Terjual</span>
              </div>
            )}

            {showSeller && menu.sellerId && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-sm">
                  <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-medium truncate">{menu.sellerId.name || menu.sellerId}</span>
              </div>
            )}
          </div>

          {/* CTA Buttons with Web3 style */}
          <div className="mt-5 space-y-2">
            {onAdd && (
              <button
                onClick={() => onAdd && onAdd(menu)}
                disabled={!menu.isAvailable}
                className="
                group/btn relative w-full px-4 py-3 rounded-xl
                font-semibold text-sm text-white
                bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600
                hover:from-purple-500 hover:via-blue-500 hover:to-cyan-500
                shadow-lg shadow-purple-500/30
                hover:shadow-xl hover:shadow-purple-500/40
                active:scale-[0.98]
                transition-all duration-300
                disabled:opacity-40 disabled:cursor-not-allowed
                disabled:shadow-none
                overflow-hidden
                before:absolute before:inset-0
                before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent
                before:-translate-x-full hover:before:translate-x-full
                before:transition-transform before:duration-700
              "
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Tambah ke Keranjang
                </span>
              </button>
            )}

            <button
              onClick={() => setOpen(true)}
              className="
              group/btn2 relative w-full px-4 py-3 rounded-xl
              font-semibold text-sm
              text-gray-700
              bg-white/80 backdrop-blur-sm
              border-2 border-gray-200
              hover:border-purple-300
              hover:text-purple-600
              hover:bg-purple-50/50
              shadow-sm hover:shadow-md
              active:scale-[0.99]
              transition-all duration-300
              overflow-hidden
            "
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg className="w-4 h-4 group-hover/btn2:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Lihat Detail
              </span>

              {/* Animated border gradient */}
              <div
                className="
                absolute inset-0 rounded-xl
                bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500
                opacity-0 group-hover/btn2:opacity-100
                transition-opacity duration-300
                -z-10
                blur-sm
              "
              ></div>
            </button>
          </div>
        </div>

        {/* Corner accent */}
        <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-purple-500/10 to-transparent rounded-br-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-blue-500/10 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {open && <MenuModal menu={menu} onClose={() => setOpen(false)} onAdd={onAdd} />}
    </>
  );
}
