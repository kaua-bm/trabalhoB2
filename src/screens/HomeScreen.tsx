// src/screens/HomeScreen.tsx
import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getForms, removeFormById } from '../storage/formsStorage';
import FormCard from '../components/FormCard';
import { MaterialIcons } from '@expo/vector-icons';
import { FormItem } from '../types/form';
import { RootStackParamList } from '../navigation/AppNavigator';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeNavProp>();
  const [forms, setForms] = useState<FormItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const loadForms = async () => {
    setLoading(true);
    const data = await getForms();
    setForms(data);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadForms();
    }, [])
  );

  const handleCreate = () => navigation.navigate('CreateForm');

  const handleDelete = (id: number) => {
    Alert.alert('Remover', 'Deseja remover este formulário?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          await removeFormById(id);
          loadForms();
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: FormItem }) => (
    <FormCard
      form={item}
      onPress={() => {
        // Ação ao tocar (ainda simples)
        Alert.alert('Formulário', item.title, [
          { text: 'Fechar', style: 'cancel' },
          { text: 'Remover', style: 'destructive', onPress: () => handleDelete(item.id) },
        ]);
      }}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>Seus formulários</Text>
        <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
          <MaterialIcons name="add" size={20} color="#fff" />
          <Text style={styles.createText}>Criar Formulário</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={forms}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              Nenhum formulário ainda. Toque em "Criar Formulário" para começar.
            </Text>
          </View>
        }
        refreshing={loading}
        onRefresh={loadForms}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#fff',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 16,
  },
  heading: { fontSize: 22, fontWeight: '700', color: '#111' },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563eb',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  createText: { color: '#fff', marginLeft: 8, fontWeight: '600' },
  empty: { alignItems: 'center', marginTop: 40, paddingHorizontal: 24 },
  emptyText: { color: '#666', textAlign: 'center' },
});

