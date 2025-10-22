import { ArrowLeft, Download } from 'lucide-react';
import menuImage from 'figma:asset/1351452b773c108f2f6e36340845e2a3849aa469.png';

interface MenuPageProps {
  onBack: () => void;
}

export function MenuPage({ onBack }: MenuPageProps) {
  const handleDownload = () => {
    // Create a temporary link to download the image
    const link = document.createElement('a');
    link.href = menuImage;
    link.download = 'Yum-Cream-Menu.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#FFF5E1]">
      {/* Header */}
      <div className="sticky top-0 bg-white shadow-md z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#A8E6CF] text-[#5C3D2E] hover:bg-[#98D6BF] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #FF8FA3 100%)' }}
          >
            <Download className="w-5 h-5" />
            Download Menu
          </button>
        </div>
      </div>

      {/* Menu Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-[#5C3D2E] mb-4" style={{ fontSize: '48px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
            Our Full Menu
          </h1>
          <p className="text-[#5C3D2E] text-lg max-w-2xl mx-auto">
            Happiness in Every Scoop! Browse our complete selection of ice cream, sundaes, milkshakes, and desserts.
          </p>
        </div>

        {/* Menu Image */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden p-8">
          <img 
            src={menuImage} 
            alt="Yum-Cream Menu - Ice Cream Scoops, Sundaes, Milkshakes, Desserts, and Specials" 
            className="w-full h-auto"
          />
        </div>

        {/* Additional Info */}
        <div className="max-w-4xl mx-auto mt-8 text-center">
          <p className="text-[#5C3D2E] opacity-75">
            All prices are subject to change. Visit us in-store for seasonal specials and limited-time flavors!
          </p>
        </div>
      </div>
    </div>
  );
}
