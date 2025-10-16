import { View } from 'react-native';
import React from 'react';
import LogoutScreen from '../screen/Logout/LogoutScreen';
import Footer from '../footer/Footer';
import logoutjson from '../json/footer.json';

const Logout = () => {
  return (
    <>
      <LogoutScreen />
      <Footer e={logoutjson} />
    </>
  );
};

export default Logout;
