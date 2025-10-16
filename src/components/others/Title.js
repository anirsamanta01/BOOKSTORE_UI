import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Title = ({ title, desc }) => {
  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.heading}>{title}</Text>
        <Icon name="bee" size={28} color={'orange'} />
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.desc}>{desc}</Text>
        <Icon name="book-multiple-outline" size={20} color="#2f8632ff" />
      </View>
    </View>
  );
};

export default Title;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E6F3E6',
    paddingTop: 40,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2f8632ff',
  },
  desc: {
    color: '#4CAF50',
    fontSize: 16,
    marginRight: 4,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },
});
