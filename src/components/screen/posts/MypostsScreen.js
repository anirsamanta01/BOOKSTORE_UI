import { ScrollView, StyleSheet, View } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import API from '../../../api/userApi';
import { AuthContext } from '../../../context/authContext';
import PostCard from './PostCard';
import Title from '../../others/Title';

const MypostsScreen = () => {
  const [myPosts, setMyPosts] = useState([]);
  const [state] = useContext(AuthContext);
  const { token } = state;
  const getUserPost = async () => {
    try {
      const { data } = await API.get('/post/get-user-post', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setMyPosts(data?.userPosts);
    } catch (error) {
      alert(error);
    }
  };
  useEffect(() => {
    getUserPost();
  }, []);
  return (
    <View style={styles.container}>
      <Title title={'BookWarm'} desc={'My all Posts'} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <PostCard posts={myPosts} myPostsScreen={true} />
        {/* <Text> {JSON.stringify(posts, null, 4)} </Text> */}
      </ScrollView>
    </View>
  );
};

export default MypostsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#E6F3E6',
  },
});
