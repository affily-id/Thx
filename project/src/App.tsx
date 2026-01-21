import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

function App() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-48 h-48 bg-emerald-200 rounded-full opacity-20 -top-20 -left-20 animate-pulse"></div>
        <div className="absolute w-64 h-64 bg-teal-200 rounded-full opacity-20 -bottom-32 -right-32 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="w-full max-w-5xl relative z-10 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="flex flex-col justify-center items-center lg:items-start space-y-6 order-2 lg:order-1">
            <div className="inline-block animate-bounce-slow">
              <CheckCircle2 className="w-14 h-14 text-emerald-500" strokeWidth={2.5} />
            </div>

            <div className="text-center lg:text-left space-y-2">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 animate-slide-down">
                Selamat!
              </h1>
              <p className="text-xl lg:text-2xl text-emerald-600 font-semibold animate-slide-down" style={{ animationDelay: '0.1s' }}>
                Pembayaran Anda Terverifikasi
              </p>
            </div>

            <div className="w-full animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white rounded-2xl p-6 shadow-md space-y-4">
                <p className="text-base lg:text-lg leading-relaxed text-gray-700">
                  Sistem kami sedang <span className="font-semibold text-emerald-700">mengonfigurasi lisensi unik</span> untuk Anda agar file tidak corrupt.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-emerald-600 font-medium">⏱</span>
                    <p className="text-sm lg:text-base text-gray-700">
                      Maksimal <span className="font-semibold text-teal-700">24 jam</span>
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-teal-600 font-medium">📧</span>
                    <p className="text-sm lg:text-base text-gray-700">
                      Notifikasi via <span className="font-semibold text-cyan-700">WhatsApp/Email</span>
                    </p>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                    <div className="w-2.5 h-2.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    <p className="text-sm font-medium text-gray-600">
                      Sedang diproses{dots}
                    </p>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full animate-progress-bar"></div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-gray-500 text-sm lg:text-base text-center lg:text-left animate-slide-up" style={{ animationDelay: '0.3s' }}>
              Terima kasih atas kesabaran Anda! ✨
            </p>
          </div>

          <div className="flex items-center justify-center order-1 lg:order-2">
            <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <img
                src="/gemini_generated_image_khm1z5khm1z5khm1.png"
                alt="Success illustration"
                className="w-full max-w-md lg:max-w-lg drop-shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
