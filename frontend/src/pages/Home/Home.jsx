import React from 'react';
import './Home.css';
import Header from '../../components/Header/Header';
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import ProductDisplay from '../../components/ProductDisplay/ProductDisplay';
import ClientCarousel from '../../components/ClientCarousel/ClientCarousel';
import ProfileComponent from '../../components/ProfileComponent/ProfileComponent';
import Banner from '../../components/Banner/Banner';

const Home = ({ selectedCategory, setSelectedCategory, refs }) => {
  const { profileRef, productRef, clientRef } = refs;

  return (
    <div>
      <Header />
      <div ref={profileRef}>
        <ProfileComponent />
      </div>
      <div ref={productRef}>
        <ExploreMenu category={selectedCategory} setCategory={setSelectedCategory} />
      </div>
      <ProductDisplay category={selectedCategory} />
      <Banner />
      <div ref={clientRef}>
        <ClientCarousel />
      </div>
    </div>
  );
};

export default Home;
