import React from 'react';
import CreatePostsScreen from '../screen/posts/CreatePostsScreen';
import Footer from '../footer/Footer';
import json from '../json/footer.json';

const CreatePosts = () => {
  return (
    <>
      <CreatePostsScreen />
      <Footer e={json} />
    </>
  );
};

export default CreatePosts;
