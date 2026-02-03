class Comentario {
  constructor(usuario, texto) {
    this.usuario = usuario;
    this.dataComentario = new Date();
    this.texto = texto;
  }

  editar(novoTexto) {
    this.texto = novoTexto;
  }

  remover() {
    this.texto = null;
  }
}

export default Comentario;
