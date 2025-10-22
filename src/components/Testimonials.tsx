import { useEffect, useRef, useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'Ice Cream Enthusiast',
    text: 'Yum-Cream is our family\'s go-to spot! The flavors are incredible, and the staff is always so friendly. My kids ask to come here every weekend!',
    rating: 5,
    avatar: 'SJ'
  },
  {
    name: 'Mike Rodriguez',
    role: 'Local Food Blogger',
    text: 'Best ice cream in Texas, hands down! The Cookie Craze is my absolute favorite. Creamy, loaded with cookies, and always fresh. 10/10!',
    rating: 5,
    avatar: 'MR'
  },
  {
    name: 'Emily Chen',
    role: 'Happy Customer',
    text: 'The sundaes here are legendary! Perfect for celebrations or just treating yourself. Love the vibrant atmosphere and creative flavors!',
    rating: 5,
    avatar: 'EC'
  },
  {
    name: 'David Martinez',
    role: 'Dad of 3',
    text: 'My kids absolutely love this place! The Epic Sundaes are worth every penny. Great portions, incredible taste, and the staff is super patient with children.',
    rating: 5,
    avatar: 'DM'
  },
  {
    name: 'Jessica Williams',
    role: 'Sweet Tooth',
    text: 'I\'ve tried every flavor and they\'re all amazing! The Pistachio Paradise is my new obsession. Can\'t wait to come back for more!',
    rating: 5,
    avatar: 'JW'
  },
  {
    name: 'Tom Anderson',
    role: 'Ice Cream Lover',
    text: 'The milkshakes are out of this world! Thick, creamy, and perfectly sweet. This is now my favorite dessert spot in all of Texas!',
    rating: 5,
    avatar: 'TA'
  },
  {
    name: 'Rachel Green',
    role: 'Birthday Party Host',
    text: 'We had my daughter\'s birthday party here and it was perfect! The ice cream cakes are beautiful and delicious. Highly recommend for celebrations!',
    rating: 5,
    avatar: 'RG'
  },
  {
    name: 'James Parker',
    role: 'Dessert Connoisseur',
    text: 'The quality here is unmatched. You can taste the freshness in every scoop. The Chocolate-licious is pure heaven!',
    rating: 5,
    avatar: 'JP'
  }
];

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollStep = 2; // Increased from 1 to 2 for faster scrolling
    const scrollInterval = 20; // Decreased from 30 to 20 for smoother animation

    const autoScroll = setInterval(() => {
      if (scrollContainer && !isPaused) {
        scrollAmount += scrollStep;
        scrollContainer.scrollLeft = scrollAmount;

        // Reset scroll when reaching the end
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0;
          scrollContainer.scrollLeft = 0;
        }
      }
    }, scrollInterval);

    return () => clearInterval(autoScroll);
  }, [isPaused]);

  const scroll = (direction: 'left' | 'right') => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollAmount = 370; // Width of one card (350px) + gap (20px)
    const targetScroll = direction === 'left' 
      ? scrollContainer.scrollLeft - scrollAmount
      : scrollContainer.scrollLeft + scrollAmount;

    scrollContainer.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
  };

  // Triple the testimonials for smoother infinite scroll
  const tripledTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#5C3D2E] mb-4" style={{ fontSize: '40px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
            Customer love
          </h2>
          <p className="text-[#5C3D2E] text-lg max-w-2xl mx-auto">
            Don't just take our word for it — hear what our happy customers have to say!
          </p>
        </div>

        {/* Testimonials Slider with Controls */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-[#FFB6B9] hover:bg-[#FFB6B9] hover:text-white transition-all hover:scale-110"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-[#FFB6B9] hover:bg-[#FFB6B9] hover:text-white transition-all hover:scale-110"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Testimonials Container */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-hidden pb-4 px-16"
            style={{ scrollBehavior: 'smooth' }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {tripledTestimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-[350px] bg-gradient-to-br from-[#FFF5E1] to-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow relative"
              >
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#FFB6B9] flex items-center justify-center opacity-20">
                  <Quote className="w-6 h-6 text-[#5C3D2E]" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FBE7A1] text-[#FBE7A1]" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-[#5C3D2E] mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                    style={{ background: `linear-gradient(135deg, ${index % 3 === 0 ? '#FFB6B9' : index % 3 === 1 ? '#A0E7E5' : '#A8E6CF'} 0%, ${index % 3 === 0 ? '#FF8FA3' : index % 3 === 1 ? '#7DD3CF' : '#8FD4B8'} 100%)` }}
                  >
                    <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}>
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-[#5C3D2E]" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}>
                      {testimonial.name}
                    </h4>
                    <p className="text-[#5C3D2E] opacity-60 text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
