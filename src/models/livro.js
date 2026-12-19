class Livro {

    #id;
    #titulo;
    #isbn;
    #ano_publicacao;

    constructor(titulo, isbn, ano_publicacao, id = null) {
        this.#id = id;
        this.#titulo = titulo;
        this.#isbn = isbn;
        this.#ano_publicacao = ano_publicacao;
    }

 // Getters
    get id() {
        return this.#id;
    }

    get titulo() {
        return this.#titulo;
    }

    get isbn() {
        return this.#isbn;
    }

    get ano_publicacao() {
        return this.#ano_publicacao;
    }

    // Setters
    set titulo(newTitulo) {
        this.#titulo = newTitulo;
    }

    set isbn(newIsbn) {
        this.#isbn = newIsbn;
    }

    set ano_publicacao(newAno_publicacao) {
        this.#ano_publicacao = newAno_publicacao;
    }

}

export default Livro;