import Usuario from '../Codigo_Base/Usuario.js';

describe('Exercício 3: Testes da Classe Publicacao', () => {
  let autor;
  let publicacao;

  beforeEach(() => {
    autor = new Usuario('Carlos', '1985-03-20');
    publicacao = autor.criarPublicacao('Conteúdo Original', 'imagem.png');
  });

  test('Deve editar a publicação', () => {
    publicacao.editar('Conteúdo Editado', 'video.mp4');
    expect(publicacao.descricao).toBe('Conteúdo Editado');
    expect(publicacao.midia).toBe('video.mp4');
  });

  test('Deve gerenciar curtidas', () => {
    publicacao.curtir();
    expect(publicacao.curtidas).toBe(1);
    publicacao.descurtir();
    expect(publicacao.curtidas).toBe(0);
    publicacao.descurtir(); 
    expect(publicacao.curtidas).toBe(0);
  });

  test('Deve adicionar comentários', () => {
    publicacao.comentar('Muito bom!');
    expect(publicacao.comentarios.length).toBe(1);
    expect(publicacao.comentarios[0].texto).toBe('Muito bom!');
  });
});
