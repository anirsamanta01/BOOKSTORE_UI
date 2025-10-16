import {
  Alert,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useContext, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import API from '../../../api/userApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../../../context/authContext';

const LoginScreen = ({ e }) => {
  const [state, setState] = useContext(AuthContext);
  const navigation = useNavigation();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [inputValues, setInputValues] = useState({});

  const Eye = useCallback(() => {
    setPasswordVisible(prev => !prev);
  }, []);

  const handleInputChange = (value, key) => {
    setInputValues(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleLogin = async () => {
    try {
      if (!(inputValues.email || inputValues.password)) {
        Alert.alert('Please fill all fields!');
        return;
      }
      const { data } = await API.post('/auth/login', inputValues);
      setState(data);
      await AsyncStorage.setItem('token', JSON.stringify(data));
      alert(data && data.message);
      navigation.navigate('home');
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  const renderElement = (elm, i) => {
    const { type, label, icon, elements, style, props, name, onClick } = elm;
    const handleEye = onClick === 'Eye' ? Eye : null;

    switch (type) {
      case 'container':
        return (
          <View key={i} style={style}>
            {elements && elements.map(renderElement)}
          </View>
        );
      case 'image':
        return (
          <Image
            source={require('../../../assets/images/book.png')}
            style={style}
            key={i}
          />
        );
      case 'icon':
        const iconName =
          onClick === 'Eye'
            ? passwordVisible
              ? icon.Eye.hideEye
              : icon.Eye.showEye
            : icon.name;
        return (
          <TouchableOpacity key={i} onPress={handleEye}>
            <Icon name={iconName} size={icon.size} color={icon.color} />
          </TouchableOpacity>
        );
      case 'textinput':
        return (
          <TextInput
            style={style}
            key={i}
            placeholder={props.placeholder}
            secureTextEntry={props.secureTextEntry && !passwordVisible}
            onChangeText={text => handleInputChange(text, name)}
            value={inputValues[name]}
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
          <TouchableOpacity key={i} onPress={handleLogin}>
            <Text style={style}>{label}</Text>
          </TouchableOpacity>
        );
      case 'textButton':
        return (
          <TouchableOpacity
            key={i}
            onPress={() => navigation.navigate('signup')}
          >
            <Text style={style}>{label}</Text>
          </TouchableOpacity>
        );
      default:
        return null;
    }
  };
  return (
    <View style={e.style}>{e.elements && e.elements.map(renderElement)}</View>
  );
};

export default LoginScreen;
