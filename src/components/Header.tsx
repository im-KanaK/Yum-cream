import { IceCream } from 'lucide-react';

interface HeaderProps {
  onOrderNow?: () => void;
}

export function Header({ onOrderNow }: HeaderProps) {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #A0E7E5 100%)' }}>
            <IceCream className="w-6 h-6 text-white" />
          </div>
          <span className="text-[#5C3D2E]" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '24px', fontWeight: '700' }}>
            Yum-Cream
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a 
            href="#home" 
            onClick={(e) => scrollToSection(e, '#home')}
            className="text-[#5C3D2E] hover:text-[#FFB6B9] transition-colors cursor-pointer"
          >
            Home
          </a>
          <a 
            href="#flavors" 
            onClick={(e) => scrollToSection(e, '#flavors')}
            className="text-[#5C3D2E] hover:text-[#FFB6B9] transition-colors cursor-pointer"
          >
            Menu
          </a>
          <a 
            href="#about" 
            onClick={(e) => scrollToSection(e, '#about')}
            className="text-[#5C3D2E] hover:text-[#FFB6B9] transition-colors cursor-pointer"
          >
            About
          </a>
          <a 
            href="#flavors" 
            onClick={(e) => scrollToSection(e, '#flavors')}
            className="text-[#5C3D2E] hover:text-[#FFB6B9] transition-colors cursor-pointer"
          >
            Flavors
          </a>
          <a 
            href="#contact" 
            onClick={(e) => scrollToSection(e, '#contact')}
            className="text-[#5C3D2E] hover:text-[#FFB6B9] transition-colors cursor-pointer"
          >
            Contact
          </a>
        </nav>

        {/* CTA Button */}
        <button 
          className="px-8 py-3.5 rounded-full text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #FF8FA3 100%)' }}
          onClick={onOrderNow}
        >
          Order Now
        </button>
      </div>
    </header>
  );
}
