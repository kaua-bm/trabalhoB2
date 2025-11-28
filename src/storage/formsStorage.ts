// src/storage/formsStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FormItem } from '../types/form';

const STORAGE_KEY = 'formularios';

export async function getForms(): Promise<FormItem[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as FormItem[];
    return parsed;
  } catch (error) {
    console.error('Erro ao carregar formulários', error);
    return [];
  }
}

export async function saveForms(formsArray: FormItem[]): Promise<boolean> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(formsArray));
    return true;
  } catch (error) {
    console.error('Erro ao salvar formulários', error);
    return false;
  }
}

export async function addForm(newForm: FormItem): Promise<boolean> {
  try {
    const current = await getForms();
    const next = [newForm, ...current];
    await saveForms(next);
    return true;
  } catch (error) {
    console.error('Erro ao adicionar formulário', error);
    return false;
  }
}

export async function removeFormById(id: number): Promise<boolean> {
  try {
    const current = await getForms();
    const filtered = current.filter(f => f.id !== id);
    await saveForms(filtered);
    return true;
  } catch (error) {
    console.error('Erro ao remover formulário', error);
    return false;
  }
}
