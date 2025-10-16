import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useContext, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';
import API from '../../../api/userApi';
import { AuthContext } from '../../../context/authContext';
import { useNavigation } from '@react-navigation/native';
import EditModal from '../../modal/EditModal';
import Rating from './Rating';

const PostCard = ({ posts, myPostsScreen, currentUser }) => {
  const navigation = useNavigation();
  const [state] = useContext(AuthContext);
  const { token } = state;
  const [modalVisible, setModalVisible] = useState(false);
  const [post, setPost] = useState({});

  //dlt prompt
  const handleDlt = id => {
    Alert.alert(
      'Attention!',
      'Are you sure you want to delete this post?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: () => deletePost(id),
        },
      ],
      { cancelable: true },
    );
  };

  //dlt-post
  const deletePost = async id => {
    try {
      const { data } = await API.delete(`/post/delete-post/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      Alert.alert('Warning!', data?.message);
      navigation.push('myposts');
    } catch (error) {
      console.log(error);
      alert(error);
    }
  };

  return (
    <View style={styles.container}>
      {myPostsScreen && (
        <EditModal
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          post={post}
        />
      )}
      {posts.map((post, i) => (
        <View style={styles.card} key={i}>
          {post?.postedBy?.name && (
            <View style={styles.authorIcon}>
              <Icon name="account-outline" size={20} color={'#226b25ff'} />
              <Text style={styles.postAuthor}>{post.postedBy.name}</Text>
            </View>
          )}
          <Image
            source={{ uri: post?.image?.url }}
            style={styles.postImg}
            resizeMode="cover"
          />
          <View style={styles.content}>
            <Text style={styles.title}>{post.title}</Text>
            {(myPostsScreen || post.postedBy._id === currentUser) && (
              <TouchableOpacity onPress={() => handleDlt(post?._id)}>
                <Icon name="trash-can-outline" size={20} color="red" />
              </TouchableOpacity>
            )}
          </View>
          <Rating posts={posts} />
          <Text style={styles.caption}>{post.caption}</Text>
          <Text style={styles.date}>
            Shared on {moment(post.createdAt).format('DD:MM:YY')}
          </Text>
          {myPostsScreen && (
            <TouchableOpacity
              style={styles.editContent}
              onPress={() => {
                setPost(post), setModalVisible(true);
              }}
            >
              <Icon name="square-edit-outline" size={20} color="#1bb341ff" />
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </View>
  );
};

export default PostCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    marginBottom: 16,
  },
  ratingWrapper: {
    flexDirection: 'row',
    gap: 3,
    marginBottom: 6,
  },
  postAuthor: {
    fontSize: 16,
    fontWeight: '700',
    color: '#226b25ff',
    left: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#226b25ff',
    marginBottom: 6,
  },
  caption: {
    fontSize: 16,
    fontWeight: '500',
    color: '#226b25ff',
    marginBottom: 6,
  },
  date: {
    fontSize: 14,
    color: '#4CAF50',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  editText: {
    fontSize: 16,
    marginLeft: 5,
    color: '#4CAF50',
  },
  editContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  authorIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  postImg: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 6,
  },
});
