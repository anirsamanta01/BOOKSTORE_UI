import React from 'react';
import MypostsScreen from '../screen/posts/MypostsScreen';
import Footer from '../footer/Footer';
import json from '../json/footer.json';

const MyPosts = () => {
  return (
    <>
      <MypostsScreen />
      <Footer e={json} />
    </>
  );
};

export default MyPosts;
