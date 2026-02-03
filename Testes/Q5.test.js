// Exemplo de funções que poderiam vir de capítulos anteriores (Lógica e Arrays)
function calcularMedia(notas) {
  if (notas.length === 0) return 0;
  const soma = notas.reduce((acc, nota) => acc + nota, 0);
  return soma / notas.length;
}

function filtrarMaioresDeIdade(usuarios) {
  return usuarios.filter(u => u.idade >= 18);
}

describe('Exercício 5: Testes de Atividades Anteriores', () => {
  test('Deve calcular a média de notas corretamente', () => {
    const notas = [10, 8, 6];
    expect(calcularMedia(notas)).toBe(8);
    expect(calcularMedia([])).toBe(0);
  });

  test('Deve filtrar apenas usuários maiores de idade', () => {
    const lista = [
      { nome: 'João', idade: 15 },
      { nome: 'Maria', idade: 20 },
      { nome: 'José', idade: 18 }
    ];
    const resultado = filtrarMaioresDeIdade(lista);
    expect(resultado.length).toBe(2);
    expect(resultado[0].nome).toBe('Maria');
    expect(resultado[1].nome).toBe('José');
  });
});
