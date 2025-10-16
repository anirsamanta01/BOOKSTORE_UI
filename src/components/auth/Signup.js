import React from 'react';
import SignupScreen from '../screen/signup/SignupScreen';
import json from '../json/signup.json';

const Signup = () => {
  return (
    <>
      <SignupScreen e={json} />
    </>
  );
};

export default Signup;
