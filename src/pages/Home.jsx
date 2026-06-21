import React from 'react';
import HeroSection from '../components/HeroSection';
import SubHeroBanners from '../components/SubHeroBanners';
import CategoryGrid from '../components/CategoryGrid';
import ProductCarousel from '../components/ProductCarousel';

import DairyBreadAndEggs from '../data/DairyBreadAndEggs';
import RollingPaperAndTobacco from '../data/RollingPaperAndTobacco';
import SnacksAndMunchies from '../data/SnacksAndMunchies';
import Hookah from '../data/Hookah';
import MouthFresheners from '../data/MouthFresheners';
import ColdDrinksAndJucices from '../data/ColdDrinksAndJucices';
import CandiesAndGums from '../data/CandiesAndGums';

const Home = ({ cart, updateCart }) => {
  return (
    <>
      <HeroSection />
      <SubHeroBanners />
      <CategoryGrid />
      <ProductCarousel title="Dairy, Bread & Eggs" productsData={DairyBreadAndEggs} cart={cart} updateCart={updateCart} />
      <ProductCarousel title="Rolling paper & tobacco" productsData={RollingPaperAndTobacco} cart={cart} updateCart={updateCart} />
      <ProductCarousel title="Snacks & Munchies" productsData={SnacksAndMunchies} cart={cart} updateCart={updateCart} />
      <ProductCarousel title="Hookah" productsData={Hookah} cart={cart} updateCart={updateCart} />
      <ProductCarousel title="Mouth fresheners" productsData={MouthFresheners} cart={cart} updateCart={updateCart} />
      <ProductCarousel title="Cold Drinks & Juices" productsData={ColdDrinksAndJucices} cart={cart} updateCart={updateCart} />
      <ProductCarousel title="Candies & Gums" productsData={CandiesAndGums} cart={cart} updateCart={updateCart} />
    </>
  );
};

export default Home;
