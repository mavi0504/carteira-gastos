import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@carteira_gastos:itens';

export const gastoStorage = {
  async salvar(gastos) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(gastos));
    } catch (error) {
      console.error("Erro ao salvar dados no AsyncStorage", error);
    }
  },

  async buscar() {
    try {
      const dados = await AsyncStorage.getItem(STORAGE_KEY);
      return dados ? JSON.parse(dados) : [];
    } catch (error) {
      console.error("Erro ao buscar dados do AsyncStorage", error);
      return [];
    }
  },

  async remover() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Erro ao limpar dados do AsyncStorage", error);
    }
  }
};