import React, { useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useMenu } from '../context/MenuContext';
import MenuItemCard from '../components/MenuItemCard';
import StatCard from '../components/StatCard';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import { calculateAverage, getCourseStats, formatPrice } from '../utils/menuUtils';
import { COLORS } from '../constants/theme';

export default function HomeScreen({ navigation }) {
  const { items } = useMenu();

  // Recalculated whenever the shared menu changes, so statistics are always current.
  const overallAverage = useMemo(() => calculateAverage(items), [items]);
  const courseStats = useMemo(() => getCourseStats(items), [items]);

  const header = (
    <View>
      <Text style={styles.sectionTitle}>Menu statistics</Text>
      <View style={styles.row}>
        <StatCard value={items.length} label="Total items" />
        <StatCard value={formatPrice(overallAverage)} label="Average price" />
      </View>

      <Text style={styles.subTitle}>By course</Text>
      <View style={styles.row}>
        {courseStats.map(({ course, count, average }) => (
          <StatCard
            key={course}
            value={count}
            label={`${course}${count === 1 ? '' : 's'}\nAvg ${formatPrice(average)}`}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Full menu</Text>
    </View>
  );

  const footer = (
    <View style={styles.buttons}>
      <AppButton title="Manage menu (add, edit, delete)" onPress={() => navigation.navigate('ManageMenu')} />
      <AppButton title="Search and filter menu" variant="green" onPress={() => navigation.navigate('FilterMenu')} />
    </View>
  );

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MenuItemCard item={item} />}
      ListHeaderComponent={header}
      ListFooterComponent={footer}
      ListEmptyComponent={
        <EmptyState title="The menu is empty" message="Open Manage menu to add your first dish." />
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: COLORS.background },
  content: { padding: 16 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: COLORS.navy, marginTop: 8, marginBottom: 8 },
  subTitle: { fontSize: 13, fontWeight: '600', color: COLORS.muted, marginTop: 4, marginBottom: 6 },
  buttons: { gap: 10, marginTop: 12 },
});
