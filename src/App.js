import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import NavbarComponent from "./components/Navbar";
import Product from "./pages/Product";
import Checkout from "./pages/Checkout";
import ThankYou from "./pages/ThankYou";
import Cancel from "./pages/Cancel";
import Shipping from "./pages/Shipping";
import ReturnPolicy from "./pages/ReturnPolicy";
import TermsCondition from "./pages/TermsCondition";
import Privacypolicy from "./pages/Privacypolicy";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import { HelmetProvider } from "react-helmet-async";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Landing from './pages/Landing'
import ScrollToTop from "./components/ScrollToTop"; 

function AppContent() {
  const location = useLocation();
  const pathname = location.pathname;

  const isCheckoutPage = pathname === "/secure-checkout" || pathname === "/checkout";
  const isThankYouPage = pathname === "/thank-you";
  const isLandingPage = pathname === "/beyondslim";

  return (
    <>
      <ScrollToTop /> 

      {!isCheckoutPage && !isThankYouPage && !isLandingPage && <NavbarComponent />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} /> {/* Legacy route */}
        {/* <Route path="/product/:slug" element={<Product />} /> */}
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/checkout" element={<Checkout />} /> {/* Legacy route */}
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/cancel" element={<Cancel />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/return-policy" element={<ReturnPolicy />} />
        <Route path="/terms" element={<TermsCondition />} />
        <Route path="/privacy-policy" element={<Privacypolicy />} />
        <Route path="/transformation-result" element={<Gallery />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/blogs/:slug" element={<BlogPost />} />
        {/* <Route path="/blog/:slug" element={<BlogPost />} /> 
        <Route path="/blog/:id" element={<BlogPost />} />  */}
        {/* <Route path="/beyondslim" element={<Landing />} /> */}
      </Routes>

      {!isLandingPage && !isThankYouPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <div className="App min-h-screen">
        <HelmetProvider>
          <Router>
            <AppContent />
          </Router>
        </HelmetProvider>
      </div>
    </LanguageProvider>
  );
}

export default App;