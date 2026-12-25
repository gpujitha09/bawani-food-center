import About from '../components/About.jsx';
import BulkOrders from '../components/BulkOrders.jsx';
import Cart from '../components/Cart.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';
import Gallery from '../components/Gallery.jsx';
import Hero from '../components/Hero.jsx';
import Menu from '../components/Menu.jsx';
import Navbar from '../components/Navbar.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-lg bg-ink px-4 py-3 font-semibold text-white focus:translate-y-0"
      >
        {t.nav.skip}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Menu />
        <BulkOrders />
        <WhyChooseUs />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Cart />
    </>
  );
}
