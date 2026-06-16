import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1E3A8A',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ title: 'Carteira de Gastos' }} 
      />
      <Stack.Screen 
        name="cadastrar" 
        options={{ title: 'Cadastrar Novo Gasto' }} 
      />
    </Stack>
  );
}