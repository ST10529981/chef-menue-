import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';
import { formatPrice } from '../utils/menuUtils';

export default function MenuItemCard({ item, onEdit, onDelete, highlighted }) {
  return (
    <View style={[styles.card, highlighted && styles.highlighted]}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.course}>{item.course}</Text>
        {item.description ? <Text style={styles.description}>{item.description}</Text> : null}
      </View>
      <View style={styles.right}>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
        {(onEdit || onDelete) && (
          <View style={styles.actions}>
            {onEdit && (
              <Pressable accessibilityLabel={`Edit ${item.name}`} onPress={() => onEdit(item)} style={styles.editBtn}>
                <Text style={styles.editText}>Edit</Text>
              </Pressable>
            )}
            {onDelete && (
              <Pressable accessibilityLabel={`Delete ${item.name}`} onPress={() => onDelete(item)} style={styles.deleteBtn}>
                <Text style={styles.deleteText}>Delete</Text>
              </Pressable>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 12,
    marginBottom: 8,
  },
  highlighted: { borderColor: COLORS.navy, borderWidth: 2 },
  info: { flex: 1, paddingRight: 8 },
  name: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  course: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  description: { fontSize: 13, color: COLORS.muted, marginTop: 4 },
  right: { alignItems: 'flex-end', justifyContent: 'space-between' },
  price: { fontSize: 16, fontWeight: '700', color: COLORS.green },
  actions: { flexDirection: 'row', gap: 6, marginTop: 8 },
  editBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, backgroundColor: COLORS.chip },
  editText: { fontSize: 13, color: COLORS.navy, fontWeight: '600' },
  deleteBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, backgroundColor: COLORS.dangerSoft },
  deleteText: { fontSize: 13, color: COLORS.danger, fontWeight: '600' },
});
