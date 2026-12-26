import React from 'react';
import { Home, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#030014] relative overflow-hidden flex items-center justify-center px-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-lg mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl">
        <div className="mb-6">
          <h1 className="text-7xl sm:text-9xl font-bold bg-gradient-to-r from-[#6366f1] via-purple-400 to-[#a855f7] bg-clip-text text-transparent mb-4">
            404
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#6366f1] to-[#a855f7] mx-auto rounded-full" />
        </div>

        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
            Oops! Halaman Tidak Ditemukan
          </h2>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
            Halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau tidak pernah ada.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/15 text-gray-200 rounded-xl transition-all duration-200 hover:scale-[1.02]"
          >
            <ArrowLeft size={18} />
            Kembali
          </button>

          <button
            onClick={() => navigate('/')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white font-medium rounded-xl shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:opacity-95 hover:scale-[1.02]"
          >
            <Home size={18} />
            Beranda
          </button>
        </div>
      </div>
    </div>
  );
}