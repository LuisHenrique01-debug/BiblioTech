class Autor {

    #id;
    #nome;
    #sexo;
    #genero_textual;

    constructor( id, nome, sexo, genero_textual ) {
        this.#id = id;
        this.#nome = nome;
        this.#sexo = sexo;
        this.#genero_textual = genero_textual
    }
    // Getters
    get id() {
        return this.#id;
    }

    get nome() {
        return this.#nome;
    }

    get sexo() {
        return this.#sexo;
    }

    get genero_textual() {
        return this.#genero_textual;
    }

    // Setters
    set nome(newNome) {
        this.#nome = newNome;
    }

    set sexo(newSexo) {
        this.#sexo = newSexo;
    }

    set genero_textual(newGenero_textual) {
        this.#genero_textual = newGenero_textual;
    }

}

export default Autor;
