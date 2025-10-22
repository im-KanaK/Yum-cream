import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, Users, Award } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-[#FFF5E1]" style={{ boxShadow: 'none' }}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#A0E7E5]/30 to-[#FBE7A1]/30 rounded-[3rem] blur-2xl"></div>
            <div className="relative rounded-[3rem] overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1698946718461-2c90f15fef5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBlYXRpbmclMjBpY2UlMjBjcmVhbXxlbnwxfHx8fDE3NjAzNDI5MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Family enjoying ice cream"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-[#A8E6CF] text-[#5C3D2E]">
              About Yum-Cream
            </div>
            
            <h2 className="text-[#5C3D2E]" style={{ fontSize: '40px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
              Crafting happiness one scoop at a time
            </h2>
            
            <p className="text-[#5C3D2E] text-lg leading-relaxed">
              At Yum-Cream, we believe every scoop should bring joy. Our handcrafted ice creams are made fresh daily using premium ingredients and a whole lot of love. From classic flavors to creative concoctions, we serve smiles in every cone, cup, and sundae.
            </p>

            <p className="text-[#5C3D2E] text-lg leading-relaxed">
              Proudly serving the Texas community since day one, we're more than just an ice cream shop — we're your sweet escape, your celebration destination, and your happy place.
            </p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 rounded-2xl bg-white shadow-sm">
                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-[#FFB6B9] flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white animate-rotate-infinite" />
                </div>
                <p className="text-[#5C3D2E]">Made with Love</p>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white shadow-sm">
                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-[#A0E7E5] flex items-center justify-center">
                  <Users className="w-6 h-6 text-white animate-rotate-infinite" style={{ animationDelay: '2.7s' }} />
                </div>
                <p className="text-[#5C3D2E]">Family Friendly</p>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white shadow-sm">
                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-[#FBE7A1] flex items-center justify-center">
                  <Award className="w-6 h-6 text-white animate-rotate-infinite" style={{ animationDelay: '5.3s' }} />
                </div>
                <p className="text-[#5C3D2E]">Award Winning</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}