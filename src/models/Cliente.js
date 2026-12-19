class Cliente {
    #id;
    #nome;
    #codigo;
    #telefone;

    constructor(nome, codigo, telefone, id = null) {
        this.#id = id;
        this.#nome = nome;
        this.#codigo = codigo;
        this.#telefone = telefone;
    }

    get id() {
        return this.#id;
    }

    get nome() {
        return this.#nome;
    }

    get codigo() {
        return this.#codigo;
    }

    get telefone() {
        return this.#telefone;
    }
}

export default Cliente;
