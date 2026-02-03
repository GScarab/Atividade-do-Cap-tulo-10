import Publicacao from "./Publicacao.js";

class Usuario {
  constructor(nome, dataNascimento) {
    this.nome = nome;
    this.dataNascimento = dataNascimento;
    this.seguidores = [];
    this.seguindo = [];
    this.publicacoes = [];
  }

  criarPublicacao(texto, midia) {
    const novaPublicacao = new Publicacao(this, texto, midia);
    this.publicacoes.push(novaPublicacao);
    return novaPublicacao;
  }

  seguirUsuario(usuario) {
    this.seguindo.push(usuario);
    usuario.seguidores.push(this);
  }

  deixarDeSeguirUsuario(usuario) {
    this.seguindo = this.seguindo.filter(u => u !== usuario);
    usuario.seguidores = usuario.seguidores.filter(u => u !== this);
  }
}

export default Usuario;
