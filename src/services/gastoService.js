const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export const gastoService = {
  async enviarGasto(gasto) {
    try {
      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          descricao: gasto.descricao,
          valor: parseFloat(gasto.valor),
          categoria: gasto.categoria,
        }),
      });

      if (!resposta.ok) {
        throw new Error('Falha na resposta da API');
      }

      const dados = await resposta.json();
      console.log('Dados enviados com sucesso para API:', dados);
      return dados;
    } catch (error) {
      console.error('Erro ao integrar com a API:', error);
      return null;
    }
  }
};