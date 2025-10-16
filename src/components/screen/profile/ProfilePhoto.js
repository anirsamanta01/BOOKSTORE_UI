import React, { useState } from 'react';
import {
  View,
  Image,
  Modal,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

const ProfilePhoto = ({ visible, setVisible, onPickImage }) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={() => {
        Alert.alert('Modal has been closed.');
        setVisible(!visible);
      }}
    >
      <View style={styles.overlay}>
        <View style={styles.containerPic}>
          <TouchableOpacity
            style={styles.optionBtn}
            onPress={() => {
              onPickImage(), setVisible(!visible);
            }}
          >
            <Text style={styles.btnText}>Choose from Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionBtn}
            onPress={() => setVisible(!visible)}
          >
            <Text style={styles.btnText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ProfilePhoto;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerPic: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    width: 250,
    alignItems: 'center',
  },
  optionBtn: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#E6F3E6',
    margin: 6,
    textAlign: 'center',
    padding: 8,
    borderRadius: 5
  },
  btnText: { color: '#094709ff', fontSize: 16 },
});
