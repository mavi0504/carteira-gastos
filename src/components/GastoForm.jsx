import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Alert } from 'react-native';

export default function GastoForm({ onSalvar, onCancelar }) {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState('');

  const handleSalvar = () => {
    if (!descricao.trim() || !valor.trim() || !categoria.trim()) {
      Alert.alert('Campos Obrigatórios', 'Por favor, preencha todos os campos.');
      return;
    }

    const valorNumerico = parseFloat(valor.replace(',', '.'));
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      Alert.alert('Valor Inválido', 'Insira um número válido maior que zero.');
      return;
    }

    onSalvar({
      id: Date.now().toString(),
      descricao: descricao.trim(),
      valor: valorNumerico,
      categoria: categoria.trim(),
    });
  };

  return (
    <View style={styles.form}>
      <Text style={styles.label}>Descrição *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Almoço, Mercado"
        value={descricao}
        onChangeText={setDescricao}
      />

      <Text style={styles.label}>Valor (R$) *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 35.00"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      <Text style={styles.label}>Categoria *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Alimentação, Transporte"
        value={categoria}
        onChangeText={setCategoria}
      />

      <Pressable style={styles.botaoSalvar} onPress={handleSalvar}>
        <Text style={styles.textoBotao}>Salvar Gasto</Text>
      </Pressable>

      <Pressable style={styles.botaoCancelar} onPress={onCancelar}>
        <Text style={styles.textoCancelar}>Voltar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    color: '#0F172A',
  },
  botaoSalvar: {
    backgroundColor: '#10B981',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoCancelar: {
    backgroundColor: '#E2E8F0',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  textoCancelar: {
    color: '#475569',
    fontSize: 16,
    fontWeight: '600',
  },
});