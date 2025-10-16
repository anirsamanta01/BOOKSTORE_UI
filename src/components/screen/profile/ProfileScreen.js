import {
  Alert,
  Image,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useContext, useState } from 'react';
import { AuthContext } from '../../../context/authContext';
import API from '../../../api/userApi';
import { launchImageLibrary } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ProfilePhoto from './ProfilePhoto';

const ProfileScreen = ({ e }) => {
  const [state, setState] = useContext(AuthContext);
  const { user, token } = state;
  const [image, setImage] = useState('');
  const [inputValues, setInputValues] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    password: user?.password || '',
    role: user?.role || '',
  });
  const [loading, setLoading] = useState(false);
  const [showPicOptions, setShowPicOptions] = useState(false);

  const handleInputChange = (value, key) => {
    setInputValues(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);
      const { data } = await API.put(
        '/auth/update',
        {
          name: inputValues.name,
          phone: inputValues.phone,
          email: inputValues.email,
          password: inputValues.password,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setLoading(false);
      let upd = JSON.stringify(data);
      setState({ ...state, user: upd.updatedUser });
      Alert.alert('Success!', data && data.message);
    } catch (error) {
      alert(error.response.data.message);
      setLoading(false);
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

  const renderElement = (elm, i) => {
    const { type, elements, style, props, name, onClick, icon, label } = elm;
    const handleClick = onClick === 'handleUpdate' ? handleUpdate : null;

    switch (type) {
      case 'container':
        return (
          <View key={i} style={style}>
            {elements && elements.map(renderElement)}
          </View>
        );
      case 'image':
        return (
          <Pressable key={i} onPress={() => setShowPicOptions(true)}>
            {image ? (
              <Image source={{ uri: image }} style={style} />
            ) : (
              <Image
                source={require('../../../assets/images/pk.png')}
                style={style}
              />
            )}
          </Pressable>
        );
      case 'textinput':
        return (
          <TextInput
            style={style}
            key={i}
            placeholder={props.placeholder}
            secureTextEntry={props.secureTextEntry}
            onChangeText={text => handleInputChange(text, name)}
            value={inputValues[name]}
            editable={props.editable}
          />
        );
      case 'text':
        return (
          <Text style={style} key={i}>
            {label}
          </Text>
        );
      case 'button':
        return (
          <TouchableOpacity key={i} onPress={handleClick}>
            <Text style={style}>{loading ? 'Please Wait...' : label}</Text>
          </TouchableOpacity>
        );

      default:
        return null;
    }
  };

  return (
    <View style={e.style}>
      {e.elements && e.elements.map(renderElement)}
      <ProfilePhoto
        visible={showPicOptions}
        setVisible={setShowPicOptions}
        onPickImage={pickImage}
      />
    </View>
  );
};

export default ProfileScreen;
