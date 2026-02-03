import Comentario from "./Comentario.js";

class Publicacao {
  constructor(usuario, descricao, midia) {
    this.usuario = usuario;
    this.dataPublicacao = new Date();
    this.descricao = descricao;
    this.midia = midia;
    this.curtidas = 0;
    this.comentarios = [];
  }

  editar(novoTexto, novaMidia) {
    this.descricao = novoTexto;
    this.midia = novaMidia;
  }

  remover() {
    // Lógica para remover
    this.descricao = null;
    this.comentarios = [];
  }

  curtir() {
    this.curtidas++;
  }

  descurtir() {
    if (this.curtidas > 0) {
      this.curtidas--;
    }
  }

  comentar(texto) {
    const novoComentario = new Comentario(this.usuario, texto);
    this.comentarios.push(novoComentario);
    return novoComentario;
  }
}

export default Publicacao;
