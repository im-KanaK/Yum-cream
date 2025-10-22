import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import img1 from 'figma:asset/4a615f0c71cfc2b40e75fd00b70c6d3ca95f9757.png';
import img2 from 'figma:asset/406afaf20b7d3495bcc18405635143bf04a42049.png';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1637695282790-ddfb2d7c90b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMHBhcmxvcnxlbnwxfHx8fDE3NjAzNDI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Ice cream parlor',
    span: 'col-span-2 row-span-2',
    type: 'url' as const
  },
  {
    src: img1,
    alt: 'Delicious ice cream cone with chocolate and toppings',
    span: 'col-span-1 row-span-2',
    type: 'import' as const
  },
  {
    src: 'https://images.unsplash.com/photo-1598619901847-97e8f143b744?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGljZSUyMGNyZWFtJTIwY29uZXN8ZW58MXx8fHwxNjAzNDI5MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Colorful cones',
    span: 'col-span-1 row-span-1',
    type: 'url' as const
  },
  {
    src: 'https://images.unsplash.com/photo-1534706936160-d5ee67737249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMGN1cHxlbnwxfHx8fDE3NjAzNDI5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Ice cream cups',
    span: 'col-span-1 row-span-1',
    type: 'url' as const
  },
  {
    src: img2,
    alt: 'Pink ice cream scoops with refreshing drink',
    span: 'col-span-1 row-span-1',
    type: 'import' as const
  },
  {
    src: 'https://images.unsplash.com/photo-1721173840978-0de5b91eb375?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMHNob3AlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjA1MjE5Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Ice cream shop interior',
    span: 'col-span-1 row-span-1',
    type: 'url' as const
  },
  {
    src: 'https://images.unsplash.com/photo-1586985289071-36f62f55ce44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrc2hha2UlMjBkZXNzZXJ0fGVufDF8fHx8MTc2MDMzODI5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Milkshakes',
    span: 'col-span-1 row-span-1',
    type: 'url' as const
  },
  {
    src: 'https://images.unsplash.com/photo-1578687595177-401624c6af6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMGRlc3NlcnQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjA1MjE4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Colorful ice cream desserts',
    span: 'col-span-1 row-span-1',
    type: 'url' as const
  },
  {
    src: 'https://images.unsplash.com/photo-1657225953401-5f95007fc8e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMHN1bmRhZXxlbnwxfHx8fDE3NjAzMTEzOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Sundaes',
    span: 'col-span-1 row-span-1',
    type: 'url' as const
  },
  {
    src: 'https://images.unsplash.com/photo-1741154854670-5ba2b8696b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMHN1bmRhZSUyMHRvcHBpbmdzfGVufDF8fHx8MTc2MDYyMzgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Ice cream sundae with toppings',
    span: 'col-span-1 row-span-1',
    type: 'url' as const
  },
  {
    src: 'https://images.unsplash.com/photo-1698946718461-2c90f15fef5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBlYXRpbmclMjBpY2UlMjBjcmVhbXxlbnwxfHx8fDE3NjAzNDI5MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Happy moments',
    span: 'col-span-2 row-span-1',
    type: 'url' as const
  }
];

export function Gallery() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <section className="py-20 bg-[#FFF5E1]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#5C3D2E] mb-4" style={{ fontSize: '40px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
            Our gallery
          </h2>
          <p className="text-[#5C3D2E] text-lg max-w-2xl mx-auto">
            Sweet moments captured at Yum-Cream — where every visit is a celebration!
          </p>
        </div>

        {/* Mobile Slider */}
        <div className="md:hidden relative">
          <div className="overflow-hidden rounded-3xl">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {galleryImages.map((image, index) => (
                <div key={index} className="w-full flex-shrink-0 h-[300px]">
                  {image.type === 'import' ? (
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageWithFallback
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Slider Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-[#5C3D2E]" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-[#5C3D2E]" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSlide === index ? 'bg-[#FFB6B9] w-6' : 'bg-[#5C3D2E]/30'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Gallery Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className={`${image.span} rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group`}
            >
              {image.type === 'import' ? (
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              ) : (
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}