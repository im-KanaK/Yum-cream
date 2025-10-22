import { Sparkles } from 'lucide-react';
import iceCreamImage from 'figma:asset/fd8ff5a20b04b9be27bb158086eea9fd4a8271a3.png';

interface HeroProps {
  onOrderNow?: () => void;
  onViewMenu?: () => void;
}

export function Hero({ onOrderNow, onViewMenu }: HeroProps) {
  return (
    <section id="home" className="relative overflow-visible pb-0" style={{ background: 'linear-gradient(180deg, #FFF5E1 0%, #A8E6CF 100%)' }}>
      <div className="container mx-auto px-4 py-12 md:py-20 relative z-10" style={{ boxShadow: 'none' }}>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 shadow-sm">
              <Sparkles className="w-4 h-4 text-[#FBE7A1]" fill="#FBE7A1" />
              <span className="text-[#5C3D2E]">Fresh & Handcrafted Daily</span>
            </div>
            
            <h1 className="text-[#5C3D2E]" style={{ fontSize: '42px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
              Scoop Up Happiness with Yum-Cream!
            </h1>
            
            <p className="text-[#5C3D2E] text-base opacity-90">
              Freshly made ice creams, sundaes, and desserts — crafted with love every day.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start pt-2">
              <button 
                onClick={onViewMenu}
                className="px-10 py-4 rounded-full text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #FF8FA3 100%)' }}
              >
                View Menu
              </button>
              <button 
                onClick={onOrderNow}
                className="px-10 py-4 rounded-full text-[#5C3D2E] bg-white shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-[#A8E6CF]"
              >
                Order Now
              </button>
            </div>
          </div>

          {/* Right Image - Emerging from wave with animation */}
          <div className="relative flex items-center justify-center md:justify-end h-[400px] md:h-[480px]">
            <div 
              className="relative w-full max-w-md md:max-w-lg mb-[-60px] md:mb-[-80px] animate-float"
            >
              <img
                src={iceCreamImage}
                alt="Colorful ice cream cone"
                className="w-full h-auto object-contain"
                style={{ 
                  transform: 'scale(1.1)'
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none" style={{ filter: 'none' }}>
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" style={{ display: 'block' }}>
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#FFF5E1"/>
        </svg>
      </div>
    </section>
  );
}
