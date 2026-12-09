import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function EmptyState({ title, message }) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', padding: 24 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  message: { fontSize: 14, color: COLORS.muted, marginTop: 4, textAlign: 'center' },
});
