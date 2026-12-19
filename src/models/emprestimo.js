class Emprestimo {
    #id;
    #dt_devolucao;
    #id_livro;
    #id_cliente;
    #multa;

    constructor(dt_devolucao, id_livro, id_cliente, multa = null, id = null) {
        this.#id = id;
        this.#dt_devolucao = dt_devolucao;
        this.#id_livro = id_livro;
        this.#id_cliente = id_cliente;
        this.#multa = multa;
    }

    get id() {
        return this.#id;
    }

    get dt_devolucao() {
        return this.#dt_devolucao;
    }

    get id_livro() {
        return this.#id_livro;
    }

    get id_cliente() {
        return this.#id_cliente;
    }

    get multa() {
        return this.#multa;
    }

    set dt_devolucao(newDtDevolucao) {
        this.#dt_devolucao = newDtDevolucao;
    }

    set id_livro(newIdLivro) {
        this.#id_livro = newIdLivro;
    }

    set id_cliente(newIdCliente) {
        this.#id_cliente = newIdCliente;
    }

    set multa(newMulta) {
        this.#multa = newMulta;
    }
}

export default Emprestimo;
