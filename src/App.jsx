import { useEffect, useRef } from 'react';
import { CartProvider, useCart } from './context/CartContext.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { createSmoothScroll } from './lib/smooth-scroll.js';
import Home from './pages/Home.jsx';

function Site() {
  const { isOpen } = useCart();
  const lenisRef = useRef(null);

  useEffect(() => {
    const { lenis, destroy } = createSmoothScroll();
    lenisRef.current = lenis;
    return destroy;
  }, []);

  useEffect(() => {
    if (isOpen) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [isOpen]);

  return <Home />;
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Site />
      </CartProvider>
    </LanguageProvider>
  );
}
