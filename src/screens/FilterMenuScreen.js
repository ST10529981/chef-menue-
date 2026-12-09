import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, StyleSheet } from 'react-native';
import { useMenu } from '../context/MenuContext';
import CourseChips from '../components/CourseChips';
import MenuItemCard from '../components/MenuItemCard';
import EmptyState from '../components/EmptyState';
import AppButton from '../components/AppButton';
import { filterMenuItems } from '../utils/menuUtils';
import { COLORS, COURSES, RADIUS } from '../constants/theme';

export default function FilterMenuScreen() {
  const { items } = useMenu();
  const [query, setQuery] = useState('');
  const [course, setCourse] = useState('All');

  const results = useMemo(() => filterMenuItems(items, course, query), [items, course, query]);
  const isFiltering = query.trim() !== '' || course !== 'All';

  const clearAll = () => {
    setQuery('');
    setCourse('All');
  };

  const header = (
    <View>
      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by dish name"
          placeholderTextColor={COLORS.muted}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          returnKeyType="search"
        />
        {query !== '' && (
          <Pressable accessibilityLabel="Clear search" onPress={() => setQuery('')}>
            <Text style={styles.clearX}>✕</Text>
          </Pressable>
        )}
      </View>

      <Text style={styles.label}>Show me</Text>
      <CourseChips options={['All', ...COURSES]} selected={course} onSelect={setCourse} activeColor={COLORS.green} />

      <View style={styles.summaryRow}>
        <Text style={styles.summary}>
          {results.length} of {items.length} dishes
        </Text>
        {isFiltering && (
          <Pressable onPress={clearAll}>
            <Text style={styles.clearLink}>Clear search and filter</Text>
          </Pressable>
        )}
      </View>
    </View>
  );

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      data={results}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MenuItemCard item={item} />}
      ListHeaderComponent={header}
      ListEmptyComponent={
        <View>
          <EmptyState title="No dishes found" message="Try a different name or course." />
          {isFiltering && <AppButton title="Show all menu items" variant="green" onPress={clearAll} />}
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: COLORS.background },
  content: { padding: 16, paddingBottom: 40 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 15, color: COLORS.text },
  clearX: { fontSize: 16, color: COLORS.muted, padding: 4 },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.text, marginBottom: 8 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 16 },
  summary: { fontSize: 13, color: COLORS.muted },
  clearLink: { fontSize: 13, color: COLORS.green, fontWeight: '700' },
});
