import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import LoadingPage from "../components/LoadingPage";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("buyer");
  const [isLoading, setIsLoading] = useState(false);
  const { show } = useToast();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register({ name, email, password, role });
      // show loading page then navigate
      setIsLoading(true);
      setTimeout(() => navigate("/"), 5000);
    } catch (err) {
      show(err.response?.data?.message || "Register failed", "error");
    }
  };

  if (isLoading) return <LoadingPage message="Mendaftarkan akun..." seconds={5} />;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-float-slow"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>

      {/* Register card with glassmorphism */}
      <div className="relative z-10 w-full max-w-md group">
        {/* Gradient border effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 animate-pulse-slow transition-all duration-500"></div>

        {/* Main card */}
        <div className="relative p-8 md:p-10 bg-slate-900/80 backdrop-blur-xl border border-indigo-500/20 rounded-3xl shadow-2xl overflow-hidden">
          {/* Inner glow orbs */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>

          {/* Icon with gradient background */}
          <div className="relative z-10 flex justify-center mb-6">
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              <div className="absolute inset-0 rounded-2xl border-2 border-white/20 animate-spin-slow"></div>
            </div>
          </div>

          {/* Title with gradient text */}
          <h2 className="relative z-10 text-3xl md:text-4xl font-bold mb-2 text-center bg-gradient-to-r from-white via-indigo-200 to-blue-200 bg-clip-text text-transparent">
            Create Account
          </h2>
          <p className="relative z-10 text-center text-indigo-300 text-sm mb-8">
            Daftar akun baru Kantin Kampus
          </p>

          <form onSubmit={submit} className="relative z-10 space-y-5">
            {/* Name input with glow effect */}
            <div className="relative group/input">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl blur opacity-0 group-hover/input:opacity-30 transition duration-300"></div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-indigo-400 group-hover/input:text-indigo-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Lengkap"
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-indigo-500/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300 hover:bg-slate-800/70"
                />
              </div>
            </div>

            {/* Email input with glow effect */}
            <div className="relative group/input">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl blur opacity-0 group-hover/input:opacity-30 transition duration-300"></div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-indigo-400 group-hover/input:text-indigo-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-indigo-500/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300 hover:bg-slate-800/70"
                />
              </div>
            </div>

            {/* Password input with glow effect */}
            <div className="relative group/input">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl blur opacity-0 group-hover/input:opacity-30 transition duration-300"></div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-indigo-400 group-hover/input:text-indigo-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-indigo-500/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300 hover:bg-slate-800/70"
                />
              </div>
            </div>

            {/* Role selection with glassmorphism */}
            <div className="p-5 rounded-xl bg-slate-800/30 backdrop-blur-sm border border-indigo-500/20">
              <p className="text-sm text-indigo-300 mb-3 font-medium">Pilih Role:</p>
              <div className="flex gap-4">
                <label className="flex-1 relative cursor-pointer group/role">
                  <input 
                    type="radio" 
                    checked={role === "buyer"} 
                    onChange={() => setRole("buyer")} 
                    className="peer sr-only"
                  />
                  <div className="p-4 rounded-lg border-2 border-indigo-500/30 bg-slate-800/50 peer-checked:border-indigo-500 peer-checked:bg-indigo-500/20 transition-all duration-300 hover:border-indigo-400/50 group-hover/role:scale-105">
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-indigo-400 peer-checked:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span className="font-medium text-white">Buyer</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-lg border-2 border-indigo-500 opacity-0 peer-checked:opacity-100 animate-pulse-slow pointer-events-none"></div>
                </label>

                <label className="flex-1 relative cursor-pointer group/role">
                  <input 
                    type="radio" 
                    checked={role === "seller"} 
                    onChange={() => setRole("seller")} 
                    className="peer sr-only"
                  />
                  <div className="p-4 rounded-lg border-2 border-indigo-500/30 bg-slate-800/50 peer-checked:border-purple-500 peer-checked:bg-purple-500/20 transition-all duration-300 hover:border-purple-400/50 group-hover/role:scale-105">
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-indigo-400 peer-checked:text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      <span className="font-medium text-white">Seller</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-lg border-2 border-purple-500 opacity-0 peer-checked:opacity-100 animate-pulse-slow pointer-events-none"></div>
                </label>
              </div>
            </div>

            {/* Submit button with epic effects */}
            <button
              type="submit"
              className="group/btn relative w-full py-4 px-6 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 hover:from-indigo-500 hover:via-purple-500 hover:to-blue-500 shadow-xl shadow-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/50 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></span>
              <span className="relative flex items-center justify-center gap-2">
                Daftar Sekarang
                <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 rounded-xl border-2 border-white/0 group-hover/btn:border-white/30 transition-all duration-300"></div>
            </button>
          </form>

          {/* Divider with glow */}
          <div className="relative z-10 flex items-center my-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
            <span className="px-4 text-sm text-indigo-300">atau</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
          </div>

          {/* Login link with hover effect */}
          <div className="relative z-10 text-center">
            <p className="text-slate-400 text-sm mb-2">
              Sudah punya akun?
            </p>
            <a 
              href="/login" 
              className="group/link inline-flex items-center gap-2 text-indigo-400 font-semibold hover:text-indigo-300 transition-colors duration-200"
            >
              <span className="relative">
                Login Sekarang
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-400 to-blue-400 group-hover/link:w-full transition-all duration-300"></span>
              </span>
              <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>

          {/* Decorative corner accents */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-indigo-500/30 rounded-tl-3xl"></div>
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-indigo-500/30 rounded-br-3xl"></div>
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-indigo-400/30 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          ></div>
        ))}
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-30px) scale(1.05); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(30px) scale(1.05); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, -20px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float-particle {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          50% { opacity: 0.3; }
          100% { transform: translateY(-100px) translateX(20px); opacity: 0; }
        }

        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 8s ease-in-out infinite; animation-delay: -4s; }
        .animate-float-slow { animation: float-slow 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-float-particle { animation: float-particle linear infinite; }
      `}</style>
    </div>
  );
}
