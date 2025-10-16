import { StyleSheet, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Rating = () => {
  const [rating, setRating] = useState(3);

  return (
    <View style={styles.ratingWrapper}>
      {[1, 2, 3, 4, 5].map(star => (
        <TouchableOpacity key={star} onPress={() => setRating(star)}>
          <Icon
            name={star <= rating ? 'star' : 'star-outline'}
            size={18}
            color={star <= rating ? 'orange' : 'green'}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default Rating;

const styles = StyleSheet.create({
  ratingWrapper: {
    flexDirection: 'row',
    gap: 3,
    marginBottom: 6,
  },
});
