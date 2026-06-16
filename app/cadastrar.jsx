import React from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native'; 
import { useRouter } from 'expo-router';

import GastoForm from '../src/components/GastoForm';
import { gastoStorage } from '../src/storage/gastoStorage';
import { gastoService } from '../src/services/gastoService';

export default function Cadastrar() {
  const router = useRouter();

  const handleSalvarGasto = async (novoGasto) => {
    // Guarda o estado atual dos dados antes de tentar mudar
    const gastosAtuais = await gastoStorage.buscar();
    
    try {
      const novaLista = [novoGasto, ...gastosAtuais];
      
      // 1. Salva localmente no dispositivo
      await gastoStorage.salvar(novaLista);
      
      // 2. Envia para a API do Back-End
      await gastoService.enviarGasto(novoGasto);

      // Se tudo der certo, volta para a listagem
      router.back();
    } catch (error) {
      // Se houver erro na API, desfaz a gravação local
      await gastoStorage.salvar(gastosAtuais);
      
      Alert.alert(
        'Erro ao Salvar',
        'Não foi possível sintonizar o gasto com o servidor. A operação foi cancelada.'
      );
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <GastoForm 
          onSalvar={handleSalvarGasto} 
          onCancelar={() => router.back()} 
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
  },
});