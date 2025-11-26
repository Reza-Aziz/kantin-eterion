import React, { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const show = useCallback((message, type = "info", ttl = 3500) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    if (ttl > 0) {
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), ttl);
    }
  }, []);

  const remove = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      
      {/* Toast Container - Only visible when toasts exist */}
      {toasts.length > 0 && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[9999] p-4">
          <div className="flex flex-col gap-4 pointer-events-none">
            {toasts.map((t, index) => (
              <div
                key={t.id}
                className="relative group animate-toast-in pointer-events-auto"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient glow border */}
                <div className={`
                  absolute -inset-1 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300
                  ${t.type === "error" ? "bg-gradient-to-r from-red-500 to-pink-500" : 
                    t.type === "success" ? "bg-gradient-to-r from-green-500 to-emerald-500" : 
                    "bg-gradient-to-r from-blue-500 to-cyan-500"}
                `}></div>

                {/* Main toast card */}
                <div className={`
                  relative min-w-[320px] max-w-md p-5 rounded-2xl
                  backdrop-blur-xl border-2
                  shadow-2xl
                  transform group-hover:scale-105 transition-all duration-300
                  ${t.type === "error" ? "bg-red-600/95 border-red-400/50" : 
                    t.type === "success" ? "bg-green-600/95 border-green-400/50" : 
                    "bg-blue-600/95 border-blue-400/50"}
                `}>
                  {/* Floating orbs inside */}
                  <div className={`
                    absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl opacity-30 pointer-events-none
                    ${t.type === "error" ? "bg-pink-400" : 
                      t.type === "success" ? "bg-emerald-400" : 
                      "bg-cyan-400"}
                  `}></div>
                  <div className={`
                    absolute bottom-0 left-0 w-16 h-16 rounded-full blur-2xl opacity-30 pointer-events-none
                    ${t.type === "error" ? "bg-red-400" : 
                      t.type === "success" ? "bg-green-400" : 
                      "bg-blue-400"}
                  `}></div>

                  <div className="relative flex items-start gap-4">
                    {/* Icon with animated background */}
                    <div className={`
                      flex-shrink-0 w-12 h-12 rounded-xl
                      flex items-center justify-center
                      shadow-lg
                      animate-bounce-slow
                      ${t.type === "error" ? "bg-gradient-to-br from-red-500 to-pink-600 shadow-red-500/50" : 
                        t.type === "success" ? "bg-gradient-to-br from-green-500 to-emerald-600 shadow-green-500/50" : 
                        "bg-gradient-to-br from-blue-500 to-cyan-600 shadow-blue-500/50"}
                    `}>
                      {t.type === "error" && (
                        <svg className="w-6 h-6 text-white animate-shake" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      {t.type === "success" && (
                        <svg className="w-6 h-6 text-white animate-check" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                      {t.type === "info" && (
                        <svg className="w-6 h-6 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                    </div>

                    {/* Message content */}
                    <div className="flex-1 pt-1">
                      <div className="font-bold text-white text-lg mb-1">
                        {t.type === "error" && "Error!"}
                        {t.type === "success" && "Berhasil!"}
                        {t.type === "info" && "Info"}
                      </div>
                      <div className="text-white/90 text-sm leading-relaxed">
                        {t.message}
                      </div>
                    </div>

                    {/* Close button with hover effect */}
                    <button
                      onClick={() => remove(t.id)}
                      className="
                        flex-shrink-0 w-8 h-8 rounded-lg
                        flex items-center justify-center
                        bg-white/10 hover:bg-white/20
                        backdrop-blur-sm
                        text-white
                        transition-all duration-200
                        hover:scale-110 hover:rotate-90
                        active:scale-95
                        cursor-pointer
                      "
                      aria-label="close"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Progress bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 rounded-b-2xl overflow-hidden pointer-events-none">
                    <div className={`
                      h-full bg-gradient-to-r animate-progress
                      ${t.type === "error" ? "from-red-400 to-pink-400" : 
                        t.type === "success" ? "from-green-400 to-emerald-400" : 
                        "from-blue-400 to-cyan-400"}
                    `}></div>
                  </div>

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Animations */}
      <style jsx>{`
        @keyframes toast-in {
          0% {
            opacity: 0;
            transform: scale(0.8) translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes shake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-10deg); }
          75% { transform: rotate(10deg); }
        }

        @keyframes check {
          0% {
            stroke-dasharray: 0, 100;
          }
          100% {
            stroke-dasharray: 100, 0;
          }
        }

        @keyframes progress {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-toast-in {
          animation: toast-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }

        .animate-check {
          animation: check 0.6s ease-in-out;
        }

        .animate-progress {
          animation: progress 3s linear forwards;
        }

        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
