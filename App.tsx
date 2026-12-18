import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { OrderSuccessModal } from './components/common/OrderSuccessModal';
import { SearchOverlay } from './components/common/SearchOverlay';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { AboutPage, ContactPage } from './pages/AboutContactPage';
import { AdminPage } from './pages/AdminPage';

const AppRouter: React.FC = () => {
  const { route } = useStore();

  // Separate visual Admin layout from Storefront
  if (route === 'admin') {
    return (
      <>
        <AdminPage />
        <ToastContainer />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#050507] text-white">
      <Header />
      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'catalog' && <CatalogPage />}
        {route === 'product' && <ProductDetailPage />}
        {route === 'favorites' && <FavoritesPage />}
        {route === 'cart' && <CartPage />}
        {route === 'checkout' && <CheckoutPage />}
        {route === 'account' && <AccountPage />}
        {route === 'reviews' && <ReviewsPage />}
        {route === 'about' && <AboutPage />}
        {route === 'contact' && <ContactPage />}
      </main>
      <Footer />
      <SearchOverlay />
      <OrderSuccessModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}

export default App;
