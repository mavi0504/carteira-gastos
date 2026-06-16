import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { formatarMoeda } from '../utils/formatador';

export default function GastoItem({ item, onExcluir }) {
  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.descricao}>{item.descricao}</Text>
        <Text style={styles.categoria}>{item.categoria}</Text>
      </View>
      <View style={styles.rightContainer}>
        <Text style={styles.valor}>{formatarMoeda(item.valor)}</Text>
        <Pressable 
          style={styles.botaoExcluir} 
          onPress={() => onExcluir(item.id)}
        >
          <Text style={styles.textoExcluir}>Excluir</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoContainer: {
    flex: 1,
  },
  descricao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  categoria: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  rightContainer: {
    alignItems: 'flex-end',
  },
  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 6,
  },
  botaoExcluir: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  textoExcluir: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});