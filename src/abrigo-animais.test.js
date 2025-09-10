import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {
  // -------------------------------
  // Testes já existentes
  // -------------------------------
  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER',
      'Mimi,Fofo,Rex,Bola'
    );
    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - abrigo');
    expect(resultado.lista[2]).toBe('Mimi - pessoa 1');
    expect(resultado.lista[3]).toBe('Rex - pessoa 2');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  // -------------------------------
  // Testes adicionais para cobrir 100%
  // -------------------------------

  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('INVALIDO', 'RATO', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Deve rejeitar brinquedo repetido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,BOLA', 'RATO', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Deve rejeitar animal repetido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,RATO', 'CAIXA', 'Rex,Rex');
    expect(resultado.erro).toBe('Animal inválido');
  });

  test('Gato só pode ser adotado se brinquedos forem exatamente iguais', () => {
    const resultado1 = new AbrigoAnimais().encontraPessoas('BOLA,LASER', 'CAIXA', 'Mimi');
    expect(resultado1.lista[0]).toBe('Mimi - pessoa 1'); // exatos

    const resultado2 = new AbrigoAnimais().encontraPessoas('BOLA,LASER,RATO', 'CAIXA', 'Mimi');
    expect(resultado2.lista[0]).toBe('Mimi - abrigo'); // brinquedo extra -> não adota
  });

  test('Loco não pode ser adotado sem companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('SKATE,RATO', 'SKATE,RATO', 'Loco');
    expect(resultado.lista[0]).toBe('Loco - abrigo');
  });

  test('Loco pode ser adotado com companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,SKATE', 'CAIXA', 'Rex,Loco');
    expect(resultado.lista).toContain('Rex - pessoa 1');
    expect(resultado.lista).toContain('Loco - pessoa 1');
  });

  test('Cada pessoa só pode adotar até 3 animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,CAIXA,NOVELO,SKATE,LASER',
      'CAIXA,NOVELO,RATO,LASER,BOLA',
      'Rex,Bola,Bebe,Mimi,Zero,Fofo,Loco'
    );
    const adotadosPessoa1 = resultado.lista.filter(l => l.endsWith('pessoa 1'));
    const adotadosPessoa2 = resultado.lista.filter(l => l.endsWith('pessoa 2'));
    expect(adotadosPessoa1.length).toBeLessThanOrEqual(3);
    expect(adotadosPessoa2.length).toBeLessThanOrEqual(3);
  });
});
