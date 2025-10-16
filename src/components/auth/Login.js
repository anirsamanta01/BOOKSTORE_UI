import React from 'react';
import LoginScreen from '../screen/login/LoginScreen';
import json from '../json/login.json';

const Login = () => {
  return (
    <>
      <LoginScreen e={json} />
    </>
  );
};

export default Login;
