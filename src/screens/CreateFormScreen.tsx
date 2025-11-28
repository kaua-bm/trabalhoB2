// src/screens/CreateFormScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';
import { addForm } from '../storage/formsStorage';
import { MaterialIcons } from '@expo/vector-icons';
import { Field, FormItem } from '../types/form';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'CreateForm'>;

export default function CreateFormScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [fields, setFields] = useState<Field[]>([]);

  function addField() {
    setFields(prev => [...prev, { id: Date.now(), label: '' }]);
  }

  function removeField(id: number) {
    setFields(prev => prev.filter(f => f.id !== id));
  }

  function updateFieldLabel(id: number, value: string) {
    setFields(prev => prev.map(f => (f.id === id ? { ...f, label: value } : f)));
  }

  async function handleSave() {
    if (!title.trim()) {
      Alert.alert('Validação', 'O título é obrigatório.');
      return;
    }

    const newForm: FormItem = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      fields: fields.map(f => ({ id: f.id, label: f.label || 'Campo' })),
      createdAt: new Date().toLocaleString(),
    };

    const ok = await addForm(newForm);
    if (ok) {
      navigation.goBack(); // volta e Home recarrega via useFocusEffect
    } else {
      Alert.alert('Erro', 'Não foi possível salvar o formulário. Tente novamente.');
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.label}>Título</Text>
        <TextInput value={title} onChangeText={setTitle} placeholder="Digite o título do formulário" style={styles.input} />

        <Text style={styles.label}>Descrição (opcional)</Text>
        <TextInput value={description} onChangeText={setDescription} placeholder="Descrição curta" multiline style={[styles.input, { height: 80 }]} />

        <View style={styles.fieldsHeader}>
          <Text style={{ fontWeight: '700', fontSize: 16 }}>Campos personalizados</Text>
          <TouchableOpacity style={styles.addFieldBtn} onPress={addField}>
            <MaterialIcons name="add-circle-outline" size={20} color="#2563eb" />
            <Text style={{ marginLeft: 8, color: '#2563eb' }}>Adicionar campo</Text>
          </TouchableOpacity>
        </View>

        {fields.map((f) => (
          <View key={f.id} style={styles.fieldRow}>
            <TextInput
              value={f.label}
              onChangeText={(v) => updateFieldLabel(f.id, v)}
              placeholder="Nome do campo (ex: email, idade)"
              style={[styles.input, { flex: 1 }]}
            />
            <TouchableOpacity onPress={() => removeField(f.id)} style={styles.removeBtn}>
              <MaterialIcons name="delete" size={22} color="#ef4444" />
            </TouchableOpacity>
          </View>
        ))}

        <View style={{ height: 24 }} />

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>Salvar Formulário</Text>
        </TouchableOpacity>

        <View style={{ height: 12 }} />

        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  label: { marginBottom: 6, color: '#333', fontWeight: '600' },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e6e6e6',
    marginBottom: 12,
  },
  fieldsHeader: {
    marginTop: 8,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addFieldBtn: { flexDirection: 'row', alignItems: 'center' },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    // gap not supported on RN, we use margin
    marginBottom: 10,
  },
  removeBtn: {
    padding: 8,
    marginLeft: 8,
  },
  saveBtn: {
    backgroundColor: '#059669',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontWeight: '700' },
  backBtn: {
    borderColor: '#333',
    borderWidth: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  backText: { color: '#333', fontWeight: '600' },
});
