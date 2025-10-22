import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function FindUs() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#5C3D2E] mb-4" style={{ fontSize: '40px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
            Locations
          </h2>
          <p className="text-[#5C3D2E] text-lg max-w-2xl mx-auto">
            Visit us at any of our Texas locations and experience the Yum-Cream magic!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Location Info */}
          <div className="space-y-6">
            {/* Dallas Location */}
            <div className="bg-gradient-to-br from-[#A8E6CF]/20 to-[#A0E7E5]/20 rounded-3xl p-8">
              <h3 className="text-[#5C3D2E] mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '24px', fontWeight: '600' }}>
                Dallas
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FFB6B9] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[#5C3D2E]">123 Sweet Street</p>
                    <p className="text-[#5C3D2E]">Dallas, TX 75201</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#A0E7E5] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[#5C3D2E]">Mon-Thu: 11am - 9pm</p>
                    <p className="text-[#5C3D2E]">Fri-Sun: 11am - 11pm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Austin Location */}
            <div className="bg-gradient-to-br from-[#FFB6B9]/20 to-[#FBE7A1]/20 rounded-3xl p-8">
              <h3 className="text-[#5C3D2E] mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '24px', fontWeight: '600' }}>
                Austin
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FFB6B9] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[#5C3D2E]">456 Scoop Avenue</p>
                    <p className="text-[#5C3D2E]">Austin, TX 78701</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#A0E7E5] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[#5C3D2E]">Mon-Thu: 11am - 9pm</p>
                    <p className="text-[#5C3D2E]">Fri-Sun: 11am - 11pm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-[#FFF5E1] rounded-3xl p-8">
              <h3 className="text-[#5C3D2E] mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '24px', fontWeight: '600' }}>
                Get in Touch
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FBE7A1] flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#5C3D2E]" />
                  </div>
                  <p className="text-[#5C3D2E]">(555) 123-4567</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#A8E6CF] flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#5C3D2E]" />
                  </div>
                  <p className="text-[#5C3D2E]">hello@yumcream.com</p>
                </div>
              </div>
            </div>

            <button 
              className="w-full py-4.5 pl-8 rounded-full text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 text-left"
              style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #FF8FA3 100%)' }}
            >
              Visit Us Today
            </button>
          </div>

          {/* Interactive Map */}
          <div className="rounded-3xl overflow-hidden shadow-xl h-full min-h-[500px]">
            <iframe
              title="Yum-Cream Locations Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d429172.3796857131!2d-97.21202014999999!3d32.82048585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c19f77b45974b%3A0xb9ec9ba4f647678f!2sDallas%2C%20TX%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
