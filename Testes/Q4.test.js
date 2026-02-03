import Usuario from '../Codigo_Base/Usuario.js';
import Comentario from '../Codigo_Base/Comentario.js';

describe('Exercício 4: Testes da Classe Comentario', () => {
  let usuario;
  let comentario;

  beforeEach(() => {
    usuario = new Usuario('Ana', '1995-07-15');
    comentario = new Comentario(usuario, 'Comentário inicial');
  });

  test('Deve editar o comentário', () => {
    comentario.editar('Comentário atualizado');
    expect(comentario.texto).toBe('Comentário atualizado');
  });

  test('Deve remover o conteúdo do comentário', () => {
    comentario.remover();
    expect(comentario.texto).toBeNull();
  });
});
