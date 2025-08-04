import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';

const Footer = () => {
  return (
    <View style={styles.footer}>
      <View style={styles.content}>
        <Text style={styles.copyright}>&copy; PED - Denso Indonesia 2025</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    padding: 10,
    backgroundColor: '#f8f8f8',
    borderTopWidth: 1,
    borderColor: '#e7e7e7',
    position: 'absolute',
    bottom: 0,
    width: Dimensions.get('window').width,
  },
  content: {
    alignItems: 'center',
  },
  copyright: {
    fontSize: 12,
    color: '#666',
  },
});

export default Footer;
