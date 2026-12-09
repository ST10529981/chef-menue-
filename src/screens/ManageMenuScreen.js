import React, { useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, Alert, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useMenu } from '../context/MenuContext';
import FormField from '../components/FormField';
import CourseChips from '../components/CourseChips';
import AppButton from '../components/AppButton';
import MenuItemCard from '../components/MenuItemCard';
import FeedbackBanner from '../components/FeedbackBanner';
import EmptyState from '../components/EmptyState';
import { validateMenuForm, parsePrice } from '../utils/validation';
import { COLORS, COURSES } from '../constants/theme';

const EMPTY_FORM = { name: '', description: '', course: '', price: '' };

export default function ManageMenuScreen() {
  const { items, addItem, updateItem, deleteItem } = useMenu();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [feedback, setFeedback] = useState({ message: '', type: 'success' });
  const listRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const showFeedback = (message, type = 'success') => {
    clearTimeout(timer.current);
    setFeedback({ message, type });
    timer.current = setTimeout(() => setFeedback({ message: '', type }), 3500);
  };

  const setField = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setEditingId(null);
  };

  const handleSave = () => {
    const foundErrors = validateMenuForm(form, items, editingId);
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      showFeedback('Please fix the highlighted fields.', 'error');
      return;
    }
    const data = {
      name: form.name.trim(),
      description: form.description.trim(),
      course: form.course,
      price: parsePrice(form.price),
    };
    if (editingId) {
      updateItem(editingId, data);
      showFeedback(`"${data.name}" was updated.`);
    } else {
      addItem(data);
      showFeedback(`"${data.name}" was added to the menu.`);
    }
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description || '',
      course: item.course,
      price: String(item.price),
    });
    setErrors({});
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const handleDelete = (item) => {
    Alert.alert('Delete dish', `Remove "${item.name}" from the menu?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteItem(item.id);
          if (item.id === editingId) resetForm();
          showFeedback(`"${item.name}" was deleted.`);
        },
      },
    ]);
  };

  const header = (
    <View>
      <Text style={styles.sectionTitle}>{editingId ? 'Edit dish' : 'Add a new dish'}</Text>
      <FeedbackBanner message={feedback.message} type={feedback.type} />

      <FormField label="Dish name" placeholder="e.g. Beef Carpaccio" value={form.name} onChangeText={setField('name')} error={errors.name} />
      <FormField label="Description" placeholder="A short description" multiline value={form.description} onChangeText={setField('description')} error={errors.description} />

      <Text style={styles.label}>Course</Text>
      <CourseChips options={COURSES} selected={form.course} onSelect={setField('course')} />
      {errors.course ? <Text style={styles.error}>{errors.course}</Text> : null}

      <View style={{ height: 12 }} />
      <FormField label="Price (R)" placeholder="e.g. 90" keyboardType="decimal-pad" value={form.price} onChangeText={setField('price')} error={errors.price} />

      <AppButton title={editingId ? 'Save changes' : 'Add to menu'} onPress={handleSave} />
      {editingId ? <AppButton title="Cancel edit" variant="light" onPress={resetForm} style={{ marginTop: 8 }} /> : null}

      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Current menu ({items.length})</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      <FlatList
        ref={listRef}
        style={styles.list}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuItemCard item={item} onEdit={handleEdit} onDelete={handleDelete} highlighted={item.id === editingId} />
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={<EmptyState title="No dishes yet" message="Fill in the form above to add your first dish." />}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: { backgroundColor: COLORS.background },
  content: { padding: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: COLORS.navy, marginBottom: 12 },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.text, marginBottom: 6 },
  error: { color: COLORS.danger, fontSize: 12, marginTop: 4 },
});
