import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Components
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Lazy Loaded Pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Manufacturer = lazy(() => import('./pages/Manufacturer'));
const Solutions = lazy(() => import('./pages/Solutions'));
const BrandLaunch = lazy(() => import('./pages/BrandLaunch'));
const BrandDevelopment = lazy(() => import('./pages/BrandDevelopment'));
const ProductDevelopment = lazy(() => import('./pages/ProductDevelopment'));
const MarketingSales = lazy(() => import('./pages/MarketingSales'));
const Distribution = lazy(() => import('./pages/Distribution'));
const Products = lazy(() => import('./pages/Products'));
const DrinkingWater = lazy(() => import('./pages/DrinkingWater'));
const AddedMineralWater = lazy(() => import('./pages/AddedMineralWater'));
const Soda = lazy(() => import('./pages/Soda'));
const WaterJars = lazy(() => import('./pages/WaterJars'));
const SparklingWater = lazy(() => import('./pages/SparklingWater'));
const AlkalineWater = lazy(() => import('./pages/AlkalineWater'));
// const BusinessOpportunity = lazy(() => import('./pages/BusinessOpportunity'));
const Dealership = lazy(() => import('./pages/Dealership'));
const Distributor = lazy(() => import('./pages/Distributor'));
const StartYourBrand = lazy(() => import('./pages/StartYourBrand'));
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="site-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <main style={{ flex: '1 0 auto' }}>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/manufacturer" element={<Manufacturer />} />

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
              {/* <Route path="/business-opportunity" element={<BusinessOpportunity />} /> */}
              <Route path="/dealership" element={<Dealership />} />
              <Route path="/distributor" element={<Distributor />} />

              {/* Action & Conversion */}
              <Route path="/start-your-brand" element={<StartYourBrand />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />

              {/* Catch-all 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function Loader () {
  return (
  <div className="loadingScreen">
    <div className="loader" />
  </div>
  )
}
