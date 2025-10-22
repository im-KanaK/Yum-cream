import { useState } from 'react';
import { ArrowLeft, IceCream, Plus, Minus, ShoppingCart, Sparkles, Gift, Milk, Cake } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { OrderToast } from './OrderToast';

interface OrderPageProps {
  onBack: () => void;
}

type Category = 'all' | 'ice-creams' | 'sundaes' | 'milkshakes' | 'desserts';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
}

interface CartItem extends Product {
  quantity: number;
  container?: 'cup' | 'cone';
  size?: 'small' | 'medium' | 'large';
  toppings?: string[];
}

const products: Product[] = [
  {
    id: '1',
    name: 'Classic Vanilla Dream',
    description: 'Smooth Madagascar vanilla',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YW5pbGxhJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzYwMzQyOTI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'ice-creams'
  },
  {
    id: '2',
    name: 'Choco-licious',
    description: 'Rich dark chocolate',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBpY2UlMjBjcmVhbXxlbnwxfHx8fDE3NjAzNDI5MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'ice-creams'
  },
  {
    id: '3',
    name: 'Strawberry Bliss',
    description: 'Fresh strawberry swirl',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1633933358116-a27b902fad35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzYwMjY2MjA5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'ice-creams'
  },
  {
    id: '4',
    name: 'Minty Fresh',
    description: 'Cool mint with chocolate chips',
    price: 5.49,
    image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW50JTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzYwMzQyOTI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'ice-creams'
  },
  {
    id: '5',
    name: 'Cookie Craze',
    description: 'Loaded with cookie chunks',
    price: 5.49,
    image: 'https://images.unsplash.com/photo-1543717275-5d6b06b83f87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raWUlMjBpY2UlMjBjcmVhbXxlbnwxfHx8fDE3NjAzNDI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'ice-creams'
  },
  {
    id: '6',
    name: 'Pistachio Paradise',
    description: 'Nutty and creamy',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1603736029103-dafad0eb0906?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXN0YWNoaW8lMjBpY2UlMjBjcmVhbXxlbnwxfHx8fDE3NjAzNDI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'ice-creams'
  },
  {
    id: '7',
    name: 'Epic Sundae',
    description: 'Layers of ice cream, fudge & toppings',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1646318754907-dc7c0d236a97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMHN1bmRhZSUyMGJvd2x8ZW58MXx8fHwxNzYwNjI0ODUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'sundaes'
  },
  {
    id: '8',
    name: 'Brownie Sundae',
    description: 'Warm brownie with ice cream',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1657225953401-5f95007fc8e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMHN1bmRhZXxlbnwxfHx8fDE3NjAzMTEzOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'sundaes'
  },
  {
    id: '9',
    name: 'Oreo Crush Shake',
    description: 'Thick & creamy Oreo milkshake',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1648178628363-c8058d7d3423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrc2hha2UlMjBnbGFzc3xlbnwxfHx8fDE3NjA2MjQ4NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'milkshakes'
  },
  {
    id: '10',
    name: 'Strawberry Swirl Shake',
    description: 'Fresh strawberry milkshake',
    price: 6.49,
    image: 'https://images.unsplash.com/photo-1586985289071-36f62f55ce44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrc2hha2UlMjBkZXNzZXJ0fGVufDF8fHx8MTc2MDMzODI5NHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'milkshakes'
  },
  {
    id: '11',
    name: 'Ice Cream Cake',
    description: 'Perfect for celebrations (8")',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1578687595177-401624c6af6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcmVhbSUyMGRlc3NlcnQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjA1MjE4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'desserts'
  }
];

const toppingsList = [
  'Rainbow Sprinkles',
  'Chocolate Chips',
  'Caramel Drizzle',
  'Hot Fudge',
  'Whipped Cream',
  'Crushed Nuts',
  'Cherry on Top',
  'Cookie Crumbles'
];

export function OrderPage({ onBack }: OrderPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCustomization, setShowCustomization] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [showCheckoutToast, setShowCheckoutToast] = useState(false);
  const [showConfirmationToast, setShowConfirmationToast] = useState(false);
  const [customization, setCustomization] = useState({
    container: 'cup' as 'cup' | 'cone',
    size: 'medium' as 'small' | 'medium' | 'large',
    toppings: [] as string[]
  });

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    if (product.category === 'ice-creams') {
      setCurrentProduct(product);
      setShowCustomization(true);
      setCustomization({
        container: 'cup',
        size: 'medium',
        toppings: []
      });
    } else {
      const existingItem = cart.find(item => item.id === product.id);
      if (existingItem) {
        setCart(cart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      } else {
        setCart([...cart, { ...product, quantity: 1 }]);
      }
      setShowCheckoutToast(true);
    }
  };

  const confirmCustomization = () => {
    if (!currentProduct) return;
    
    const existingItem = cart.find(item => 
      item.id === currentProduct.id &&
      item.container === customization.container &&
      item.size === customization.size &&
      JSON.stringify(item.toppings) === JSON.stringify(customization.toppings)
    );

    if (existingItem) {
      setCart(cart.map(item => 
        item === existingItem
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        ...currentProduct,
        quantity: 1,
        ...customization
      }]);
    }

    setShowCustomization(false);
    setCurrentProduct(null);
    setShowCheckoutToast(true);
  };

  const updateQuantity = (itemIndex: number, delta: number) => {
    setCart(cart.map((item, index) => {
      if (index === itemIndex) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return newQuantity === 0 ? null : { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const toggleTopping = (topping: string) => {
    setCustomization(prev => ({
      ...prev,
      toppings: prev.toppings.includes(topping)
        ? prev.toppings.filter(t => t !== topping)
        : [...prev.toppings, topping]
    }));
  };

  const getItemPrice = (item: CartItem): number => {
    let price = item.price;
    if (item.size === 'large') price += 1.5;
    if (item.size === 'small') price -= 0.5;
    if (item.container === 'cone') price += 0.5;
    if (item.toppings) price += item.toppings.length * 0.75;
    return price;
  };

  const subtotal = cart.reduce((sum, item) => sum + (getItemPrice(item) * item.quantity), 0);
  const tax = subtotal * 0.0825; // Texas sales tax
  const total = subtotal + tax;

  const scrollToMenu = () => {
    document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFF5E1]">
      {/* Header */}
      <div className="sticky top-0 bg-white shadow-md z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#A8E6CF] text-[#5C3D2E] hover:bg-[#98D6BF] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFB6B9] text-white">
            <ShoppingCart className="w-5 h-5" />
            <span>{cart.reduce((sum, item) => sum + item.quantity, 0)} items</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="py-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #A8E6CF 0%, #FFB6B9 100%)' }}>
        <div className="container mx-auto px-4 text-center relative">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 shadow-lg mb-6">
              <Sparkles className="w-5 h-5 text-[#FBE7A1]" fill="#FBE7A1" />
              <span className="text-[#5C3D2E]">Order Online & Save Time!</span>
            </div>
            <h1 className="text-[#5C3D2E] mb-4" style={{ fontSize: '56px', lineHeight: '1.2', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
              Order Your Scoop of Happiness!
            </h1>
            <p className="text-[#5C3D2E] text-xl max-w-3xl mx-auto mb-8">
              Freshly churned flavors, dreamy shakes, and delightful sundaes — ready when you are!
            </p>
            <button 
              onClick={scrollToMenu}
              className="px-10 py-4 rounded-full text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #FF8FA3 100%)' }}
            >
              Start Your Order
            </button>
          </div>

          {/* Floating Ice Cream Illustrations */}
          <div
            className="absolute top-10 left-10 text-6xl animate-float-1 pointer-events-none hidden md:block"
          >
            🍦
          </div>
          <div
            className="absolute top-20 right-20 text-5xl animate-float-2 pointer-events-none hidden md:block"
          >
            🍨
          </div>
          <div
            className="absolute bottom-10 left-1/4 text-4xl animate-float-3 pointer-events-none hidden md:block"
          >
            🍧
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div id="menu-section" className="container mx-auto px-4 py-12">
        {/* Category Filters */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {[
            { key: 'all', label: 'All Items', icon: <Sparkles className="w-4 h-4" /> },
            { key: 'ice-creams', label: 'Ice Creams', icon: <IceCream className="w-4 h-4" /> },
            { key: 'sundaes', label: 'Sundaes', icon: <Cake className="w-4 h-4" /> },
            { key: 'milkshakes', label: 'Milkshakes', icon: <Milk className="w-4 h-4" /> },
            { key: 'desserts', label: 'Desserts', icon: <Gift className="w-4 h-4" /> }
          ].map(cat => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key as Category)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
                selectedCategory === cat.key
                  ? 'bg-[#FFB6B9] text-white shadow-lg scale-105'
                  : 'bg-white text-[#5C3D2E] hover:bg-[#FFF5E1]'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredProducts.map(product => (
            <div 
              key={product.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-[#FBE7A1] text-[#5C3D2E] px-3 py-1 rounded-full shadow-md">
                  ${product.price.toFixed(2)}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-[#5C3D2E] mb-2" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '20px', fontWeight: '600' }}>
                  {product.name}
                </h3>
                <p className="text-[#5C3D2E] opacity-75 mb-4">
                  {product.description}
                </p>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full py-3 rounded-full bg-[#A8E6CF] text-[#5C3D2E] hover:bg-[#98D6BF] transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customization Modal */}
      {showCustomization && currentProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-[#5C3D2E] mb-6" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '28px', fontWeight: '700' }}>
              Customize Your {currentProduct.name}
            </h3>

            {/* Container Choice */}
            <div className="mb-6">
              <label className="text-[#5C3D2E] mb-3 block" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}>
                Choose Your Container:
              </label>
              <div className="flex gap-4">
                {['cup', 'cone'].map(option => (
                  <button
                    key={option}
                    onClick={() => setCustomization(prev => ({ ...prev, container: option as 'cup' | 'cone' }))}
                    className={`flex-1 py-4 px-4 rounded-2xl border-2 transition-all ${
                      customization.container === option
                        ? 'border-[#FFB6B9] bg-[#FFB6B9]/10'
                        : 'border-gray-200 hover:border-[#A8E6CF]'
                    }`}
                  >
                    <span className="text-3xl mb-2 block">{option === 'cup' ? '🥤' : '🍦'}</span>
                    <span className="text-[#5C3D2E] capitalize block">{option}</span>
                    {option === 'cone' && <span className="text-xs text-[#5C3D2E] opacity-60 block mt-1">+$0.50</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Choice */}
            <div className="mb-6">
              <label className="text-[#5C3D2E] mb-3 block" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}>
                Select Size:
              </label>
              <div className="flex gap-4">
                {[
                  { key: 'small', label: 'Small', price: '-$0.50' },
                  { key: 'medium', label: 'Medium', price: '' },
                  { key: 'large', label: 'Large', price: '+$1.50' }
                ].map(option => (
                  <button
                    key={option.key}
                    onClick={() => setCustomization(prev => ({ ...prev, size: option.key as 'small' | 'medium' | 'large' }))}
                    className={`flex-1 py-4 px-4 rounded-2xl border-2 transition-all ${
                      customization.size === option.key
                        ? 'border-[#A0E7E5] bg-[#A0E7E5]/10'
                        : 'border-gray-200 hover:border-[#A8E6CF]'
                    }`}
                  >
                    <span className="text-[#5C3D2E] block mb-1">{option.label}</span>
                    {option.price && <span className="text-xs text-[#5C3D2E] opacity-60 block">{option.price}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Toppings */}
            <div className="mb-8">
              <label className="text-[#5C3D2E] mb-3 block" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}>
                Add Toppings: <span className="text-sm opacity-60">($0.75 each)</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {toppingsList.map(topping => (
                  <button
                    key={topping}
                    onClick={() => toggleTopping(topping)}
                    className={`py-3 px-4 rounded-xl border-2 transition-all text-left ${
                      customization.toppings.includes(topping)
                        ? 'border-[#FBE7A1] bg-[#FBE7A1]/20'
                        : 'border-gray-200 hover:border-[#A8E6CF]'
                    }`}
                  >
                    <span className="text-[#5C3D2E]">{topping}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => {
                  setShowCustomization(false);
                  setCurrentProduct(null);
                }}
                className="flex-1 py-4 px-6 rounded-full border-2 border-gray-300 text-[#5C3D2E] hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmCustomization}
                className="flex-1 py-4 px-6 rounded-full text-white shadow-lg hover:shadow-xl transition-all"
                style={{ background: 'linear-gradient(135deg, #A8E6CF 0%, #7DD3CF 100%)' }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Summary & Checkout */}
      {cart.length > 0 && (
        <div className="container mx-auto px-4 pb-12">
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h2 className="text-[#5C3D2E] mb-6" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '32px', fontWeight: '700' }}>
              Your Order
            </h2>

            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {cart.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-[#FFF5E1] rounded-2xl">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#5C3D2E]" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}>
                      {item.name}
                    </h4>
                    {item.size && <p className="text-sm text-[#5C3D2E] opacity-60">Size: {item.size}</p>}
                    {item.container && <p className="text-sm text-[#5C3D2E] opacity-60">Container: {item.container}</p>}
                    {item.toppings && item.toppings.length > 0 && (
                      <p className="text-sm text-[#5C3D2E] opacity-60">Toppings: {item.toppings.join(', ')}</p>
                    )}
                    <p className="text-[#5C3D2E]">${getItemPrice(item).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(index, -1)}
                      className="w-8 h-8 rounded-full bg-[#FFB6B9] text-white flex items-center justify-center hover:bg-[#FF8FA3] transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-[#5C3D2E] min-w-[20px] text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(index, 1)}
                      className="w-8 h-8 rounded-full bg-[#A8E6CF] text-white flex items-center justify-center hover:bg-[#98D6BF] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Totals */}
            <div className="border-t-2 border-[#A8E6CF] pt-6 space-y-3">
              <div className="flex justify-between text-[#5C3D2E]">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#5C3D2E]">
                <span>Tax (8.25%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#5C3D2E]" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '24px', fontWeight: '700' }}>
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Form */}
            <div className="mt-8 space-y-4">
              <h3 className="text-[#5C3D2E]" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '20px', fontWeight: '600' }}>
                Delivery Details
              </h3>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-[#A8E6CF] outline-none transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-[#A8E6CF] outline-none transition-colors"
              />
              <div className="grid grid-cols-2 gap-4">
                <button className="py-4 px-6 rounded-2xl border-2 border-[#A8E6CF] bg-[#A8E6CF]/10 text-[#5C3D2E] hover:bg-[#A8E6CF]/20 transition-all">
                  Pickup
                </button>
                <button className="py-4 px-6 rounded-2xl border-2 border-gray-200 text-[#5C3D2E] hover:border-[#A8E6CF] transition-all">
                  Delivery
                </button>
              </div>
              <button
                onClick={() => setShowConfirmationToast(true)}
                className="w-full py-5 px-6 rounded-full text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #FFB6B9 0%, #FF8FA3 100%)' }}
              >
                Confirm & Scoop! 🍦
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Special Offer Banner */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-[#FBE7A1] via-[#FFB6B9] to-[#A0E7E5] rounded-3xl p-8 text-center shadow-xl">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Gift className="w-8 h-8 text-white" />
              <Sparkles className="w-6 h-6 text-white" fill="white" />
            </div>
            <h3 className="text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '28px', fontWeight: '700' }}>
              ✨ Get 10% off your first online order! ✨
            </h3>
            <p className="text-white opacity-90 text-lg">
              Use code: <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>FIRSTSCOOP</span> at checkout
            </p>
          </div>
        </div>
      </div>

      {/* Checkout Toast */}
      <OrderToast
        show={showCheckoutToast}
        type="checkout"
        onClose={() => setShowCheckoutToast(false)}
        onConfirm={(details) => {
          console.log('Order details:', details);
          setShowCheckoutToast(false);
        }}
      />

      {/* Confirmation Toast */}
      <OrderToast
        show={showConfirmationToast}
        type="confirmation"
        onClose={() => setShowConfirmationToast(false)}
      />
    </div>
  );
}