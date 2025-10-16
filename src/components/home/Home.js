import React from 'react';
import Footer from '../footer/Footer';
import json from '../json/footer.json';
import HomeScreen from '../screen/home/HomeScreen';

const Home = () => {
  return (
    <>
      <HomeScreen />
      <Footer e={json} />
    </>
  );
};

export default Home;
