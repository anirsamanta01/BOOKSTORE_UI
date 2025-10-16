import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Signup from '../auth/Signup';
import Login from '../auth/Login';

const Stack = createNativeStackNavigator();

const AuthNav = () => {
  return (
    <Stack.Navigator initialRouteName="login">
      <Stack.Screen
        name="signup"
        component={Signup}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="login"
        component={Login}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AuthNav;
