import React, { useContext } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { AuthContext } from '../../context/authContext';
import AppNav from './AppNav';
import AuthNav from './AuthNav';

const RootNav = () => {
  const isDarkMode = useColorScheme() === 'dark';

  const [state] = useContext(AuthContext);
  const authenticatedUser = state?.user && state?.token;
  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {authenticatedUser ? <AppNav /> : <AuthNav />}
    </>
  );
};

export default RootNav;
