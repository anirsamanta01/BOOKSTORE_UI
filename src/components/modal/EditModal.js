import {
  Alert,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/authContext';
import { useNavigation } from '@react-navigation/native';
import API from '../../api/userApi';

const EditModal = ({ modalVisible, setModalVisible, post }) => {
  const navigation = useNavigation();
  const [state] = useContext(AuthContext);
  const { token } = state;
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  //update post
  const updatePostHandler = async id => {
    try {
      if (!title && !caption) {
        Alert.alert(
          'Nothing to update',
          'Change title and/or caption before saving.',
        );
        return;
      }
      const { data } = await API.put(
        `/post/update-post/${id}`,
        { title, caption },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      Alert.alert("Success!", data.message);
      navigation.push('myposts');
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || 'Something went wrong');
      } else {
        alert(error.message);
      }
    }
  };
  useEffect(() => {
    setTitle(post.title);
    setCaption(post.caption);
  }, [post]);
  return (
    <View style={styles.centeredView}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {/* <Text>{JSON.stringify(post, null, 4)}</Text> */}
            <Text style={styles.modalText}>Update Your Post</Text>
            <Text style={styles.label}>Title</Text>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={text => setTitle(text)}
            />
            <Text style={styles.label}>Caption</Text>
            <TextInput
              style={styles.input}
              multiline={true}
              numberOfLines={6}
              value={caption}
              onChangeText={text => setCaption(text)}
            />
            <View style={styles.btnContainer}>
              <Pressable
                style={[styles.button, styles.buttonCancel]}
                onPress={() => setModalVisible(!modalVisible)}
              >
                <Text style={styles.textStyle}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.buttonUpdate]}
                onPress={() => {
                  updatePostHandler(post && post._id),
                    setModalVisible(!modalVisible);
                }}
              >
                <Text style={styles.textStyle}>Update</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default EditModal;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 35,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  input: {
    marginBottom: 10,
    backgroundColor: '#E6F3E6',
    borderRadius: 8,
    marginTop: 10,
    paddingHorizontal: 10,
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    borderRadius: 5,
    padding: 10,
    elevation: 2,
    marginVertical: 10,
    marginLeft: 15,
    width: 100,
  },

  buttonUpdate: {
    backgroundColor: '#4CAF50',
  },
  buttonCancel: {
    backgroundColor: 'red',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    color: '#4CAF50',
    fontSize: 16,
  },
  label: {
    color: '#4CAF50',
    fontSize: 16,
  },
});
