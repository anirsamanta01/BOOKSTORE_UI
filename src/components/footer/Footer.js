import { Alert, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute } from '@react-navigation/native';

const Footer = ({ e }) => {
  const navigation = useNavigation();
  const route = useRoute();
  const renderElement = (elm, i) => {
    const { type, value, name, size, color, elements, style, screen } = elm;

    const handleNavigation = () => {
      if (screen) {
        navigation.navigate(screen);
      } else {
        Alert.alert('Screen not found!');
      }
    };

    switch (type) {
      case 'container':
        return (
          <View key={i} style={style}>
            {elements && elements.map(renderElement)}
          </View>
        );
      case 'icon':
        return (
          <TouchableOpacity key={i} onPress={handleNavigation}>
            <Icon name={name} size={size} color={route.name === screen && color } />
          </TouchableOpacity>
        );
      case 'text':
        return (
          <TouchableOpacity key={i} onPress={handleNavigation}>
            <Text style={style}>{value}</Text>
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

export default Footer;
