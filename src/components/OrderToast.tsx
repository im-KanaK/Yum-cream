import { useEffect, useState } from 'react';

interface OrderToastProps {
  show: boolean;
  onClose: () => void;
  onConfirm?: (details: { name: string; phone: string; deliveryType: 'pickup' | 'delivery' }) => void;
  type?: 'checkout' | 'confirmation';
}

export function OrderToast({ show, onClose, onConfirm, type = 'checkout' }: OrderToastProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'delivery'>('pickup');

  useEffect(() => {
    if (show && type === 'confirmation') {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose, type]);

  if (!show) return null;

  // Confirmation Toast
  if (type === 'confirmation') {
    return (
      <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
        <div 
          className="w-full max-w-sm pointer-events-auto animate-slide-up-fade"
          style={{
            background: 'linear-gradient(135deg, #A8E6CF 0%, #FFF5E1 100%)',
            borderRadius: '24px',
            boxShadow: '0 10px 40px rgba(92, 61, 46, 0.2)'
          }}
        >
          <div className="p-6 text-center">
            {/* Icon */}
            <div className="text-5xl mb-3 animate-spin-pop">🎉</div>
            
            {/* Header */}
            <h3 
              className="text-[#5C3D2E] mb-2" 
              style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontSize: '24px', 
                fontWeight: '700' 
              }}
            >
              Thanks for the details!
            </h3>

            {/* Message */}
            <p 
              className="text-[#5C3D2E]"
              style={{ 
                fontFamily: 'Nunito, sans-serif',
                fontSize: '15px',
                lineHeight: '1.5'
              }}
            >
              Your Yum-Cream order is confirmed! 🍦✨
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Checkout Form Toast
  const handleConfirm = () => {
    if (name.trim() && phone.trim()) {
      onConfirm?.({ name, phone, deliveryType });
      setName('');
      setPhone('');
      setDeliveryType('pickup');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
      <div 
        className="w-full max-w-md pointer-events-auto animate-slide-up-fade"
        style={{
          background: 'linear-gradient(135deg, #A8E6CF 0%, #FFF5E1 100%)',
          borderRadius: '24px',
          boxShadow: '0 10px 40px rgba(92, 61, 46, 0.2)'
        }}
      >
        <div className="p-6">
          {/* Header with Icon */}
          <div className="flex items-center gap-3 mb-4">
            <div className="text-4xl animate-spin-pop">🍦</div>
            <h3 
              className="text-[#5C3D2E]" 
              style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontSize: '22px', 
                fontWeight: '700' 
              }}
            >
              Complete Your Order
            </h3>
          </div>

          {/* Form Fields */}
          <div className="space-y-3 mb-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-white/50 bg-white/70 text-[#5C3D2E] placeholder:text-[#5C3D2E]/50 focus:border-[#FFB6B9] outline-none transition-colors"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-white/50 bg-white/70 text-[#5C3D2E] placeholder:text-[#5C3D2E]/50 focus:border-[#FFB6B9] outline-none transition-colors"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            />
            
            {/* Delivery Options */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDeliveryType('pickup')}
                className={`py-3 px-4 rounded-xl border-2 transition-all ${
                  deliveryType === 'pickup'
                    ? 'border-[#FFB6B9] bg-[#FFB6B9] text-white'
                    : 'border-white/50 bg-white/70 text-[#5C3D2E] hover:border-[#FFB6B9]'
                }`}
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}
              >
                Pickup
              </button>
              <button
                onClick={() => setDeliveryType('delivery')}
                className={`py-3 px-4 rounded-xl border-2 transition-all ${
                  deliveryType === 'delivery'
                    ? 'border-[#FFB6B9] bg-[#FFB6B9] text-white'
                    : 'border-white/50 bg-white/70 text-[#5C3D2E] hover:border-[#FFB6B9]'
                }`}
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}
              >
                Delivery
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-full border-2 border-white/70 bg-white/50 text-[#5C3D2E] hover:bg-white/80 transition-all"
              style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontWeight: '600' 
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={!name.trim() || !phone.trim()}
              className={`flex-1 py-3 px-4 rounded-full shadow-md hover:shadow-lg transition-all ${
                !name.trim() || !phone.trim()
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-[#FFB6B9] text-white hover:bg-[#FF8FA3]'
              }`}
              style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontWeight: '600' 
              }}
            >
              Confirm Order 🍨
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}