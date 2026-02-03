import { somar, subtrair, multiplicar, dividir } from '../Codigo_Base/operacoes-modulo.js';

describe('Exercício 1: Testes de Operações Matemáticas', () => {
  test('Soma com números e strings', () => {
    expect(somar(10, 5)).toBe(15);
    expect(somar(10, "5")).toBe("105"); 
  });

  test('Subtração com números', () => {
    expect(subtrair(10, 5)).toBe(5);
    expect(subtrair(5, 10)).toBe(-5);
  });

  test('Multiplicação com números', () => {
    expect(multiplicar(2, 3)).toBe(6);
    expect(multiplicar(5, -2)).toBe(-10);
  });

  test('Divisão e tratamento de erro', () => {
    expect(dividir(10, 2)).toBe(5);
    expect(dividir(10, 0)).toBe("Erro: Divisão por zero");
  });
});
