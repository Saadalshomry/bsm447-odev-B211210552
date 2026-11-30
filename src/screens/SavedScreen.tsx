import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SavedScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>Henüz kaydedilen takım yok.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F5F7' },
  text: { fontSize: 16, color: '#666' },
});