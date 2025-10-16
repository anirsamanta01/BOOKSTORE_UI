import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import React, { useContext, useState } from 'react';
import API from '../../../api/userApi';
import { AuthContext } from '../../../context/authContext';
import { useNavigation } from '@react-navigation/native';
import { PostContext } from '../../../context/postContext';
import { launchImageLibrary } from 'react-native-image-picker';

const PostsScreen = () => {
  const [posts, setPosts, getAllPosts] = useContext(PostContext);
  const navigation = useNavigation();
  const [state] = useContext(AuthContext);
  const { token } = state;
  const [rating, setRating] = useState(4);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState('');

  const handlePost = async () => {
    try {
      if (!(title || caption || image)) {
        alert('Please fill in the title, image and caption fields.');
        return;
      }
      const formData = new FormData();
      formData.append('title', title);
      formData.append('caption', caption);
      formData.append('file', {
        uri: image,
        type: 'image/jpeg',
        name: 'post.jpg',
      });
      const { data } = await API.post('/post/create', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      setPosts([...posts, data?.post]);
      Alert.alert('Great!', data?.message);
      await getAllPosts();
      navigation.push('home');
    } catch (error) {
      alert(error.response.data.message || error.message);
    }
  };

  // Select image
  const pickImage = async () => {
    const options = {
      mediaType: 'photo',
      includeBase64: true,
      maxWidth: 800,
      maxHeight: 800,
      quality: 1,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        Alert.alert('Error', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        setImage(
          `data:${response.assets[0].type};base64,${response.assets[0].base64}`,
        );
      }
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Add Book Recommendation</Text>
        <Text style={styles.desc}>Share your favourite reads with others</Text>

        {/* book-title */}
        <Text style={styles.label}>Book Title</Text>
        <View style={styles.inputWrapper}>
          <Icon name="book-open-variant" size={20} color="#4CAF50" />
          <TextInput
            placeholder="Enter book title"
            placeholderTextColor="#999"
            style={styles.input}
            value={title}
            onChangeText={text => setTitle(text)}
          />
        </View>
        <Text style={styles.label}>Your Rating</Text>

        {/* Rating */}
        <View style={[styles.inputWrapper, styles.ratingWrapper]}>
          {[1, 2, 3, 4, 5].map(star => (
            <TouchableOpacity key={star} onPress={() => setRating(star)}>
              <Icon
                name={star <= rating ? 'star' : 'star-outline'}
                size={40}
                color={star <= rating ? 'orange' : 'green'}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* book-image */}
        <Text style={styles.label}>Book Image</Text>
        <TouchableOpacity
          style={[styles.inputWrapper, styles.iconTextWrapper]}
          onPress={pickImage}
        >
          {image ? (
            <Image
              source={{ uri: image }}
              style={{ width: 360, height: 250 }}
            />
          ) : (
            <>
              <Icon name="image-outline" size={32} color="#4CAF50" />
              <Text style={styles.imageText}>Tap to select image</Text>
            </>
          )}
        </TouchableOpacity>

        {/* caption */}
        <Text style={styles.label}>Caption</Text>
        <TextInput
          placeholder="
            Write your review or thoughts about this book..."
          placeholderTextColor="#999"
          multiline
          style={styles.captionInput}
          value={caption}
          onChangeText={text => setCaption(text)}
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={handlePost}>
        <Icon name="share" size={32} color="#fff" />
        <Text style={styles.buttonText}>Share</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default PostsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#E6F3E6',
    paddingTop: 60,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 10,
    elevation: 2,
  },
  label: {
    color: '#2f8632ff',
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  ratingWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2f8632ff',
    marginBottom: 4,
  },
  desc: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#4CAF50',
    fontSize: 16,
  },
  input: {
    flex: 1,
    fontSize: 14,
    marginLeft: 5,
  },
  inputWrapper: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#c8e6c9',
    borderRadius: 8,
    marginBottom: 16,
  },
  imageText: {
    color: '#2f8632ff',
    marginTop: 4,
    fontSize: 16,
  },
  iconTextWrapper: {
    height: 250,
    justifyContent: 'center',
  },
  captionInput: {
    height: 120,
    borderWidth: 1,
    borderColor: '#c8e6c9',
    borderRadius: 8,
    padding: 10,
    textAlignVertical: 'top',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
