import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Flavors } from './components/Flavors';
import { SpecialTreats } from './components/SpecialTreats';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { FindUs } from './components/FindUs';
import { Footer } from './components/Footer';
import { MenuPage } from './components/MenuPage';
import { SpecialItemsPage } from './components/SpecialItemsPage';
import { OrderPage } from './components/OrderPage';

type PageView = 'home' | 'menu' | 'special-items' | 'order';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');

  // Scroll to top when changing pages
  const handlePageChange = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentPage === 'menu') {
    return <MenuPage onBack={() => handlePageChange('home')} />;
  }

  if (currentPage === 'special-items') {
    return <SpecialItemsPage onBack={() => handlePageChange('home')} />;
  }

  if (currentPage === 'order') {
    return <OrderPage onBack={() => handlePageChange('home')} />;
  }

  return (
    <div className="min-h-screen">
      <Header onOrderNow={() => handlePageChange('order')} />
      <main>
        <Hero 
          onOrderNow={() => handlePageChange('order')} 
          onViewMenu={() => handlePageChange('menu')}
        />
        <About />
        <Flavors onViewMenu={() => handlePageChange('menu')} />
        <SpecialTreats onLearnMore={() => handlePageChange('special-items')} />
        <Testimonials />
        <Gallery />
        <FindUs />
      </main>
      <Footer />
    </div>
  );
}
