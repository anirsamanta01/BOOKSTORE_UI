import React, { createContext, useEffect, useState } from 'react';
import API from '../api/userApi';

const PostContext = createContext();

const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);

  const getAllPosts = async () => {
    try {
      const { data } = await API.get('/post/get-all-post');
      setPosts(data?.posts || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllPosts();
  }, []);

  return (
    <PostContext.Provider value={[posts, setPosts, getAllPosts]}>
      {children}
    </PostContext.Provider>
  );
};

export { PostProvider, PostContext };
