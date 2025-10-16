import React from 'react';
import ProfileScreen from '../screen/profile/ProfileScreen';
import Footer from '../footer/Footer';
import logoutjson from '../json/footer.json';
import profilejson from '../json/profile.json';

const Profile = () => {
  return (
    <>
      <ProfileScreen e={profilejson} />
      <Footer e={logoutjson} />
    </>
  );
};

export default Profile;
