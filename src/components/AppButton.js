import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';

const BACKGROUNDS = {
  navy: COLORS.navy,
  green: COLORS.green,
  danger: COLORS.danger,
  light: COLORS.chip,
};

export default function AppButton({ title, onPress, variant = 'navy', style }) {
  const isLight = variant === 'light';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: BACKGROUNDS[variant], opacity: pressed ? 0.8 : 1 },
        style,
      ]}
    >
      <Text style={[styles.text, isLight && { color: COLORS.text }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { paddingVertical: 14, borderRadius: RADIUS.sm, alignItems: 'center' },
  text: { color: COLORS.white, fontWeight: '700', fontSize: 15 },
});
