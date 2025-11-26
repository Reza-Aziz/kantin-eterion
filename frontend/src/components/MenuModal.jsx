import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { useToast } from "./Toast";

export default function MenuModal({ menu, onClose, onAdd }) {
  if (!menu) return null;

  const { show } = useToast();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const priceFormat = (v) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(v);

  // Render two fixed layers at document.body so they sit above any transformed stacking contexts
  const node = (
    <>
      {/* Animated overlay with glassmorphism */}
      <div
        className="
          fixed inset-0 z-[9998] 
          bg-gradient-to-br from-black/60 via-purple-900/40 to-black/60
          backdrop-blur-md
          animate-fadeIn
        "
        onClick={onClose}
      />

      {/* Modal container with center alignment */}
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-6 animate-fadeIn">
        {/* Modal card with Web3 styling */}
        <div
          className="
            relative 
            bg-gradient-to-br from-white via-white to-gray-50/50
            rounded-2xl 
            shadow-2xl shadow-purple-500/20
            max-w-3xl w-full 
            overflow-hidden
            border border-gray-200/50
            animate-scaleIn
            before:absolute before:inset-0 
            before:rounded-2xl before:p-[2px] 
            before:bg-gradient-to-br before:from-purple-500/30 before:via-blue-500/30 before:to-cyan-500/30
            before:-z-10
          "
          onClick={(e) => e.stopPropagation()}
        >
          {/* Floating gradient orbs */}
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-gradient-to-tr from-cyan-400/20 to-blue-400/20 rounded-full blur-3xl"></div>

          {/* Close button - floating top-right */}
          <button
            onClick={onClose}
            className="
              absolute top-4 right-4 z-10
              w-10 h-10 rounded-full
              bg-white/90 backdrop-blur-sm
              border border-gray-200
              shadow-lg shadow-black/10
              hover:bg-gradient-to-br hover:from-red-500 hover:to-pink-500
              hover:text-white hover:border-red-400
              transition-all duration-300
              hover:rotate-90 hover:scale-110
              active:scale-95
              group
            "
          >
            <svg className="w-5 h-5 mx-auto transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Content wrapper */}
          <div className="relative p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Image section with enhanced styling */}
              <div className="md:w-2/5 flex-shrink-0">
                <div
                  className="
                  relative 
                  rounded-2xl 
                  overflow-hidden 
                  shadow-xl shadow-purple-500/20
                  border border-gray-200/50
                  group/img
                "
                >
                  {/* Image */}
                  <img
                    src={menu.imageUrl}
                    alt={menu.name}
                    className="
                      w-full aspect-square object-cover
                      transition-transform duration-500
                      group-hover/img:scale-110
                    "
                  />

                  {/* Gradient overlay on hover */}
                  <div
                    className="
                    absolute inset-0 
                    bg-gradient-to-t from-black/60 via-transparent to-transparent
                    opacity-0 group-hover/img:opacity-100
                    transition-opacity duration-300
                  "
                  ></div>

                  {/* Shimmer effect */}
                  <div
                    className="
                    absolute inset-0 
                    bg-gradient-to-r from-transparent via-white/30 to-transparent
                    -translate-x-full group-hover/img:translate-x-full
                    transition-transform duration-1000
                  "
                  ></div>

                  {/* Floating price badge */}
                  <div
                    className="
                    absolute bottom-4 left-4 right-4
                    px-4 py-3 rounded-xl
                    bg-white/95 backdrop-blur-md
                    border border-white/50
                    shadow-xl
                  "
                  >
                    <div className="text-xs font-medium text-gray-600 mb-1">Harga</div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">{priceFormat(menu.price)}</div>
                  </div>
                </div>

                {/* Availability badge */}
                {!menu.isAvailable && (
                  <div className="mt-4 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-semibold shadow-lg shadow-red-500/30">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Stok Habis
                    </div>
                  </div>
                )}
              </div>

              {/* Content section */}
              <div className="flex-1 flex flex-col">
                {/* Title with gradient */}
                <h3
                  className="
                  text-3xl md:text-4xl font-bold mb-3
                  bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 
                  bg-clip-text text-transparent
                  leading-tight
                "
                >
                  {menu.name}
                </h3>

                {/* Description */}
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">Deskripsi Produk</div>
                  <div
                    className="
                    text-gray-700 leading-relaxed
                    whitespace-pre-line
                    max-h-48 overflow-y-auto
                    pr-2
                    custom-scrollbar
                  "
                  >
                    {menu.description || "Tidak ada deskripsi untuk produk ini."}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={onClose}
                    className="
                      flex-1
                      px-6 py-3 rounded-xl
                      font-semibold text-sm
                      text-gray-700
                      bg-white
                      border-2 border-gray-200
                      hover:border-gray-300 hover:bg-gray-50
                      active:scale-[0.98]
                      transition-all duration-200
                      flex items-center justify-center gap-2
                    "
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Kembali
                  </button>

                  {menu.isAvailable && (
                    <button
                      onClick={() => {
                        onAdd(menu);
                        show("Menu ditambahkan ke keranjang!", "success");
                        onClose();
                      }}
                      className="
                        flex-1
                        group/cta relative px-6 py-3 rounded-xl
                        font-semibold text-sm text-white
                        bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600
                        hover:from-purple-500 hover:via-blue-500 hover:to-cyan-500
                        shadow-lg shadow-purple-500/30
                        hover:shadow-xl hover:shadow-purple-500/40
                        active:scale-[0.98]
                        transition-all duration-300
                        overflow-hidden
                        before:absolute before:inset-0
                        before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent
                        before:-translate-x-full hover:before:translate-x-full
                        before:transition-transform before:duration-700
                      "
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        <svg className="w-4 h-4 group-hover/cta:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                </div>
              </div>
            </div>
          </div>

          {/* Corner decorative elements */}
          <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-purple-500/10 to-transparent rounded-br-full"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-cyan-500/10 to-transparent rounded-tl-full"></div>
        </div>
      </div>

      {/* Add these animations to your global CSS or Tailwind config */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #9333ea, #3b82f6);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #7c3aed, #2563eb);
        }
      `}</style>
    </>
  );

  return createPortal(node, document.body);
}
