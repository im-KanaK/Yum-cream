import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sparkles } from 'lucide-react';

interface FlavorsProps {
  onViewMenu?: () => void;
}

interface Flavor {
  name: string;
  description: string;
  image: string;
  badge?: string;
}

const flavors: Flavor[] = [
  {
    name: 'Classic Vanilla Dream',
    description: 'Smooth, creamy, and timeless. Made with real Madagascar vanilla beans.',
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YW5pbGxhJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzYwMzQyOTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: 'Best Seller'
  },
  {
    name: 'Choco-licious',
    description: 'Rich dark chocolate blended to perfection. For true chocolate lovers.',
    image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBpY2UlMjBjcmVhbXxlbnwxfHx8fDE3NjAzNDI5MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Strawberry Bliss',
    description: 'Fresh strawberries swirled into creamy goodness. Summer in every bite!',
    image: 'https://images.unsplash.com/photo-1633933358116-a27b902fad35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzYwMjY2MjA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: 'New!'
  },
  {
    name: 'Minty Fresh',
    description: 'Cool mint with chocolate chips. Refreshing and indulgent.',
    image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW50JTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzYwMzQyOTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Cookie Craze',
    description: 'Loaded with cookie chunks and cream. A cookies & cream dream!',
    image: 'https://images.unsplash.com/photo-1543717275-5d6b06b83f87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raWUlMjBpY2UlMjBjcmVhbXxlbnwxfHx8fDE3NjAzNDI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Pistachio Paradise',
    description: 'Nutty, creamy, and oh-so-green. Made with real pistachios.',
    image: 'https://images.unsplash.com/photo-1603736029103-dafad0eb0906?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXN0YWNoaW8lMjBpY2UlMjBjcmVhbXxlbnwxfHx8fDE3NjAzNDI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function Flavors({ onViewMenu }: FlavorsProps) {
  return (
    <section id="flavors" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#A8E6CF] text-[#5C3D2E] mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Our top selling flavors</span>
          </div>
          <h2 className="text-[#5C3D2E] mb-4" style={{ fontSize: '40px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
            Our top selling flavors
          </h2>
          <p className="text-[#5C3D2E] text-lg max-w-2xl mx-auto">
            From timeless classics to exciting new creations, explore our handcrafted flavors made fresh daily
          </p>
        </div>

        {/* Flavors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {flavors.map((flavor, index) => (
            <div 
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={flavor.image}
                  alt={flavor.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {flavor.badge && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#FBE7A1] text-[#5C3D2E] shadow-md">
                    {flavor.badge}
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-[#5C3D2E] mb-2" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '22px', fontWeight: '600' }}>
                  {flavor.name}
                </h3>
                <p className="text-[#5C3D2E] opacity-75">
                  {flavor.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button 
            onClick={onViewMenu}
            className="px-10 py-4 rounded-full text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #FF8FA3 100%)' }}
          >
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
