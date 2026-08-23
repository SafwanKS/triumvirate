import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Components
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Solutions from './pages/Solutions';
import BrandLaunch from './pages/BrandLaunch';
import BrandDevelopment from './pages/BrandDevelopment';
import ProductDevelopment from './pages/ProductDevelopment';
import MarketingSales from './pages/MarketingSales';
import Distribution from './pages/Distribution';
import Products from './pages/Products';
import DrinkingWater from './pages/DrinkingWater';
import AddedMineralWater from './pages/AddedMineralWater';
import Soda from './pages/Soda';
import WaterJars from './pages/WaterJars';
import SparklingWater from './pages/SparklingWater';
import AlkalineWater from './pages/AlkalineWater';
import BusinessOpportunity from './pages/BusinessOpportunity';
import Dealership from './pages/Dealership';
import Distributor from './pages/Distributor';
import StartYourBrand from './pages/StartYourBrand';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="site-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <main style={{ flex: '1 0 auto' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            
            {/* Solutions Tracks */}
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/solutions/brand-launch" element={<BrandLaunch />} />
            <Route path="/solutions/brand-development" element={<BrandDevelopment />} />
            <Route path="/solutions/product-development" element={<ProductDevelopment />} />
            <Route path="/solutions/marketing-sales" element={<MarketingSales />} />
            
            {/* Distribution */}
            <Route path="/distribution" element={<Distribution />} />
            
            {/* Products & Dedicated Range */}
            <Route path="/products" element={<Products />} />
            <Route path="/products/drinking-water" element={<DrinkingWater />} />
            <Route path="/products/added-mineral-water" element={<AddedMineralWater />} />
            <Route path="/products/soda" element={<Soda />} />
            <Route path="/products/20l-water-jars" element={<WaterJars />} />
            <Route path="/products/sparkling-water" element={<SparklingWater />} />
            <Route path="/products/alkaline-water" element={<AlkalineWater />} />
            
            {/* Business Opportunity & Partnerships */}
            <Route path="/business-opportunity" element={<BusinessOpportunity />} />
            <Route path="/dealership" element={<Dealership />} />
            <Route path="/distributor" element={<Distributor />} />
            
            {/* Action & Conversion */}
            <Route path="/start-your-brand" element={<StartYourBrand />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            
            {/* Catch-all 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
