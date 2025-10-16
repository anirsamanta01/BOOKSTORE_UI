import { ScrollView, StyleSheet, View, RefreshControl } from 'react-native';
import React, { useCallback, useContext, useState } from 'react';
import { PostContext } from '../../../context/postContext';
import PostCard from '../posts/PostCard';
import Title from '../../others/Title';
import { AuthContext } from '../../../context/authContext';

const HomeScreen = () => {
  const [state] = useContext(AuthContext);
  const [posts, getAllPosts] = useContext(PostContext);
  const [refreshing, setRefreshing] = useState(false);

  //refresh control
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    getAllPosts;
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <Title
        title={'BookWarm'}
        desc={'Discover great reads from the community'}
      />
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        <PostCard posts={posts} currentUser={state.user._id} />
        {/* <Text> {JSON.stringify(posts, null, 4)} </Text> */}
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#E6F3E6',
  },
});
