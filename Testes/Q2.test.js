import Usuario from '../Codigo_Base/Usuario.js';

describe('Exercício 2: Testes da Classe Usuario', () => {
  let usuario1;
  let usuario2;

  beforeEach(() => {
    usuario1 = new Usuario('Manoel', '15-05-1935');
    usuario2 = new Usuario('Francisca', '10-10-1940');
  });

  test('Deve criar uma publicação corretamente', () => {
    usuario1.criarPublicacao('Minha primeira postagem');
    expect(usuario1.publicacoes.length).toBe(1);
    expect(usuario1.publicacoes[0].descricao).toBe('Minha primeira postagem');
  });

  test('Deve seguir e deixar de seguir um usuário', () => {
    usuario1.seguirUsuario(usuario2);
    expect(usuario1.seguindo).toContain(usuario2);
    expect(usuario2.seguidores).toContain(usuario1);

    usuario1.deixarDeSeguirUsuario(usuario2);
    expect(usuario1.seguindo.length).toBe(0);
    expect(usuario2.seguidores.length).toBe(0);
  });
});
