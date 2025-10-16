import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../home/Home';
import CreatePosts from '../posts/CreatePosts';
import MyPosts from '../posts/MyPosts';
import Profile from '../profile/Profile';
import Logout from '../logout/Logout';

const Stack = createNativeStackNavigator();

const AppNav = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="home"
        component={Home}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="create-posts"
        component={CreatePosts}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="myposts"
        component={MyPosts}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="profile"
        component={Profile}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="logout"
        component={Logout}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AppNav;
