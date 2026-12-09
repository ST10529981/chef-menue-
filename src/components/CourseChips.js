import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';

// Reused on the Filter screen (with "All") and in the Manage form (courses only).
export default function CourseChips({ options, selected, onSelect, activeColor = COLORS.navy }) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const active = option === selected;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(option)}
            style={[styles.chip, active && { backgroundColor: activeColor }]}
          >
            <Text style={[styles.text, active && styles.textActive]}>{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.pill, backgroundColor: COLORS.chip },
  text: { color: COLORS.text, fontSize: 14 },
  textActive: { color: COLORS.white, fontWeight: '700' },
});
