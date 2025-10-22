import { ArrowLeft, IceCream, Milk, Cake } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import img1 from 'figma:asset/4a615f0c71cfc2b40e75fd00b70c6d3ca95f9757.png';
import img2 from 'figma:asset/406afaf20b7d3495bcc18405635143bf04a42049.png';

interface SpecialItemsPageProps {
  onBack: () => void;
}

const specialItems = [
  {
    title: '🍧 Epic Sundaes',
    subtitle: '"A Tower of Happiness!"',
    description: 'Dive into layers of rich ice cream, fudgy brownies, whipped cream, and caramel drizzle — topped with our signature cherry! Each spoonful is an explosion of creamy, crunchy, and chocolatey bliss. Perfect for sharing (or not 😉).',
    keywords: 'sundaes, ice cream desserts, whipped cream, caramel drizzle, Texas treat',
    icon: <IceCream className="w-8 h-8" />,
    color: '#FFB6B9',
    image: 'https://images.unsplash.com/photo-1741154854670-5ba2b8696b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMHN1bmRhZSUyMHRvcHBpbmdzfGVufDF8fHx8MTc2MDYyMzgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    title: '🥤 Dreamy Milkshakes',
    subtitle: '"Sip the Magic!"',
    description: 'Thick, creamy, and oh-so-dreamy — our handcrafted milkshakes blend premium ice creams with irresistible flavors like Oreo crush, strawberry swirl, and peanut butter bliss. Finished with whipped cream and fun toppings for that Insta-worthy vibe.',
    keywords: 'milkshakes, creamy drinks, Oreo shake, strawberry milkshake, handcrafted shakes',
    icon: <Milk className="w-8 h-8" />,
    color: '#A0E7E5',
    image: img2
  },
  {
    title: '🍰 Sweet Desserts',
    subtitle: '"Celebrate Every Scoop!"',
    description: 'From gooey brownie sundaes to ice cream cakes that melt hearts, our sweet desserts are made for celebrations big or small. Each bite is pure indulgence — soft, creamy, and sprinkled with joy.',
    keywords: 'ice cream cakes, brownie sundae, dessert shop Texas, celebration treats',
    icon: <Cake className="w-8 h-8" />,
    color: '#FBE7A1',
    image: 'https://images.unsplash.com/photo-1578687595177-401624c6af6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMGRlc3NlcnQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjA1MjE4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function SpecialItemsPage({ onBack }: SpecialItemsPageProps) {
  return (
    <div className="min-h-screen bg-[#FFF5E1]">
      {/* Header */}
      <div className="sticky top-0 bg-white shadow-md z-10">
        <div className="container mx-auto px-4 py-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#A8E6CF] text-[#5C3D2E] hover:bg-[#98D6BF] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="py-16" style={{ background: 'linear-gradient(180deg, #FFF5E1 0%, #A8E6CF 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-[#5C3D2E] mb-4" style={{ fontSize: '48px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
            Our Special Treats
          </h1>
          <p className="text-[#5C3D2E] text-lg max-w-3xl mx-auto">
            Go beyond the scoop with our signature creations! Each special treat is handcrafted with love, premium ingredients, and a whole lot of sweetness.
          </p>
        </div>
      </div>

      {/* Special Items Detail */}
      <div className="container mx-auto px-4 py-12">
        <div className="space-y-16">
          {specialItems.map((item, index) => (
            <div 
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  {typeof item.image === 'string' ? (
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[400px] object-cover"
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[400px] object-cover"
                    />
                  )}
                  <div 
                    className="absolute top-6 left-6 w-16 h-16 rounded-full flex items-center justify-center shadow-lg text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <div className="bg-white rounded-3xl p-8 shadow-xl">
                  <h2 className="text-[#5C3D2E] mb-2" style={{ fontSize: '36px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
                    {item.title}
                  </h2>
                  <p className="text-[#5C3D2E] text-xl mb-6 italic opacity-80">
                    {item.subtitle}
                  </p>
                  <p className="text-[#5C3D2E] text-lg leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <div className="pt-4 border-t border-[#A8E6CF]">
                    <p className="text-[#5C3D2E] opacity-60">
                      <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}>Keywords:</span> {item.keywords}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Gallery Section */}
        <div className="mt-20">
          <h2 className="text-center text-[#5C3D2E] mb-8" style={{ fontSize: '36px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
            See Our Treats in Action
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl overflow-hidden shadow-lg">
              <img
                src={img1}
                alt="Delicious ice cream cone with toppings"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg">
              <img
                src={img2}
                alt="Refreshing ice cream dessert"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-white rounded-3xl p-12 shadow-xl">
          <h3 className="text-[#5C3D2E] mb-4" style={{ fontSize: '32px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
            Ready to Treat Yourself?
          </h3>
          <p className="text-[#5C3D2E] text-lg mb-6 max-w-2xl mx-auto">
            Visit Yum-Cream today and experience these amazing special treats for yourself. Your taste buds will thank you!
          </p>
          <button 
            onClick={onBack}
            className="px-10 py-4 rounded-full text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #FF8FA3 100%)' }}
          >
            Find Our Location
          </button>
        </div>
      </div>
    </div>
  );
}
