import repository from '../repositories/editoraRepository.js';

const editoraService = {
    recuperarEditoras: async () => repository.selecionar(),
    recuperarEditoraPorId: async (ID) => repository.selecionarPorId(ID),
    criarEditora: async (editora) => repository.criar(editora.nome, editora.cnpj, editora.localidade),
    atualizarEditora: async (editora) => repository.atualizar(
        editora.ID,
        editora.nome,
        editora.cnpj,
        editora.localidade
    ),
    removerEditora: async (ID) => repository.deletar(ID)
};

export default editoraService;