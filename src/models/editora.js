class Editora {
    constructor(nome, cnpj, localidade, ID = null) {
        this.ID = ID;
        this.nome = nome;
        this.cnpj = cnpj;
        this.localidade = localidade;
    }
}

export default Editora;