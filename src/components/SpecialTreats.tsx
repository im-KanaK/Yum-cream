import { ImageWithFallback } from './figma/ImageWithFallback';
import { IceCream, Milk, Cake } from 'lucide-react';

interface SpecialTreatsProps {
  onLearnMore?: () => void;
}

interface Treat {
  name: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  color: string;
}

const treats: Treat[] = [
  {
    name: 'Epic Sundaes',
    description: 'Towering sundaes with all the toppings, whipped cream, and a cherry on top!',
    icon: <IceCream className="w-6 h-6 text-white" />,
    image: 'https://images.unsplash.com/photo-1657225953401-5f95007fc8e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMHN1bmRhZXxlbnwxfHx8fDE3NjAzMTEzOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#FFB6B9'
  },
  {
    name: 'Dreamy Milkshakes',
    description: 'Thick, creamy shakes blended with your favorite flavors and topped with magic!',
    icon: <Milk className="w-6 h-6 text-white" />,
    image: 'https://images.unsplash.com/photo-1586985289071-36f62f55ce44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrc2hha2UlMjBkZXNzZXJ0fGVufDF8fHx8MTc2MDMzODI5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#A0E7E5'
  },
  {
    name: 'Sweet Desserts',
    description: 'Ice cream cakes, brownie sundaes, and more — perfect for celebrations!',
    icon: <Cake className="w-6 h-6 text-white" />,
    image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMGN1cHxlbnwxfHx8fDE3NjAzNDI5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#FBE7A1'
  }
];

export function SpecialTreats({ onLearnMore }: SpecialTreatsProps) {
  return (
    <section className="py-20" style={{ background: 'linear-gradient(180deg, #FFF5E1 0%, #A8E6CF 50%, #FFF5E1 100%)' }}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#5C3D2E] mb-4" style={{ fontSize: '40px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
            Special desserts
          </h2>
          <p className="text-[#5C3D2E] text-lg max-w-2xl mx-auto">
            Go beyond the scoop! Try our signature sundaes, shakes, and celebration treats
          </p>
        </div>

        {/* Treats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {treats.map((treat, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={treat.image}
                  alt={treat.name}
                  className="w-full h-full object-cover"
                />
                <div 
                  className="absolute top-4 left-4 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: treat.color }}
                >
                  {treat.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-[#5C3D2E] mb-3" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '24px', fontWeight: '600' }}>
                  {treat.name}
                </h3>
                <p className="text-[#5C3D2E] opacity-75 mb-4">
                  {treat.description}
                </p>
                <button 
                  onClick={onLearnMore}
                  className="w-full py-3.5 pl-8 rounded-full text-white hover:opacity-90 transition-opacity text-left"
                  style={{ backgroundColor: treat.color }}
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
