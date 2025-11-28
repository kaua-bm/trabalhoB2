// src/components/FormCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FormItem } from '../types/form';

type Props = {
  form: FormItem;
  onPress?: () => void;
};

export default function FormCard({ form, onPress }: Props): React.JSX.Element {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.title}>{form.title}</Text>
        <Text style={styles.meta}>{form.createdAt}</Text>
      </View>

      {form.description ? <Text style={styles.description} numberOfLines={2}>{form.description}</Text> : null}

      <Text style={styles.fieldsCount}>
        {form.fields?.length ? `${form.fields.length} campo(s)` : 'Sem campos'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginVertical: 8,
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '600', color: '#111' },
  meta: { fontSize: 12, color: '#666' },
  description: { marginTop: 8, color: '#333' },
  fieldsCount: { marginTop: 10, fontSize: 12, color: '#555' },
});
