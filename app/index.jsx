import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';

import GastoItem from '../src/components/GastoItem';
import { gastoStorage } from '../src/storage/gastoStorage';
import { formatarMoeda } from '../src/utils/formatador';

export default function Home() {
  const router = useRouter();
  const [gastos, setGastos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      carregarGastos();
    }, [])
  );

  const carregarGastos = async () => {
    const dados = await gastoStorage.buscar();
    setGastos(dados);
  };

  const handleExcluirGasto = async (id) => {
    const listaAtualizada = gastos.filter(gasto => gasto.id !== id);
    setGastos(listaAtualizada);
    await gastoStorage.salvar(listaAtualizada);
  };

  const totalRegistros = gastos.length;
  const totalGasto = gastos.reduce((acumulador, item) => acumulador + item.valor, 0);

  return (
    <View style={styles.container}>
      <View style={styles.resumoContainer}>
        <Text style={styles.tituloResumo}>Resumo</Text>
        <View style={styles.linhaResumo}>
          <Text style={styles.textoResumo}>Total de registros:</Text>
          <Text style={styles.valorResumo}>{totalRegistros}</Text>
        </View>
        <View style={styles.linhaResumo}>
          <Text style={styles.textoResumo}>Total gasto:</Text>
          <Text style={styles.valorDestaque}>{formatarMoeda(totalGasto)}</Text>
        </View>
      </View>

      <Text style={styles.subtitulo}>Gastos recentes</Text>

      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GastoItem item={item} onExcluir={handleExcluirGasto} />
        )}
        contentContainerStyle={styles.listaContainer}
        ListEmptyComponent={
          <Text style={styles.listaVazia}>Nenhum gasto cadastrado.</Text>
        }
      />

      <Pressable 
        style={styles.botaoAdicionar} 
        onPress={() => router.push('/cadastrar')}
      >
        <Text style={styles.textoBotaoAdicionar}>+ Novo Gasto</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 16,
  },
  resumoContainer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  tituloResumo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 10,
  },
  linhaResumo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  textoResumo: {
    fontSize: 14,
    color: '#64748B',
  },
  valorResumo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  valorDestaque: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981',
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 12,
  },
  listaContainer: {
    paddingBottom: 80,
  },
  listaVazia: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 40,
    fontSize: 16,
  },
  botaoAdicionar: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: '#1E3A8A',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  textoBotaoAdicionar: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});