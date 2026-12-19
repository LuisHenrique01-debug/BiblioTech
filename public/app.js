const icons = {
    book: '<svg viewBox="0 0 24 24"><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H20v16H7.5A2.5 2.5 0 0 0 5 21.5z"/><path d="M5 5.5V21.5"/><path d="M9 7h7M9 11h7"/></svg>',
    loan: '<svg viewBox="0 0 24 24"><path d="M7 7h11l-3-3m3 3-3 3"/><path d="M17 17H6l3 3m-3-3 3-3"/></svg>',
    readers: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M16 19a4.6 4.6 0 0 1 4.5-4"/></svg>',
    alert: '<svg viewBox="0 0 24 24"><path d="M12 4 3.5 19h17z"/><path d="M12 10v4M12 16.5h.01"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V5h4v2M8 7v12h8V7"/></svg>'
};

const modules = {
    livros: { title: 'Livros', singular: 'livro', endpoint: '/livro', id: 'id', columns: [{ key: 'titulo', label: 'Título', type: 'primary' }, { key: 'isbn', label: 'ISBN' }, { key: 'ano_publicacao', label: 'Ano', type: 'year' }], fields: [{ name: 'titulo', label: 'Título', required: true, full: true }, { name: 'isbn', label: 'ISBN', required: true }, { name: 'ano_publicacao', label: 'Ano', required: true }] },
    emprestimos: { title: 'Empréstimos', singular: 'empréstimo', endpoint: '/emprestimos', id: 'id', columns: [{ key: 'id_livro', label: 'Livro', type: 'book' }, { key: 'id_cliente', label: 'Leitor', type: 'client' }, { key: 'dt_devolucao', label: 'Devolução', type: 'date' }, { key: 'multa', label: 'Multa', type: 'currency' }, { key: 'status', label: 'Status', type: 'status' }], fields: [{ name: 'id_livro', label: 'Livro', type: 'select', source: 'livros', required: true }, { name: 'id_cliente', label: 'Leitor', type: 'select', source: 'clientes', required: true }, { name: 'dt_devolucao', label: 'Devolução', type: 'date', required: true }, { name: 'multa', label: 'Multa', type: 'number', min: 0, step: '0.01' }] },
    clientes: { title: 'Leitores', singular: 'leitor', endpoint: '/clientes', id: 'ID', columns: [{ key: 'nome', label: 'Nome', type: 'primary' }, { key: 'codigo', label: 'Matrícula' }, { key: 'telefone', label: 'Telefone' }], fields: [{ name: 'nome', label: 'Nome', required: true, full: true }, { name: 'codigo', label: 'Matrícula', required: true }, { name: 'telefone', label: 'Telefone', type: 'tel', required: true }] },
    autores: { title: 'Autores', singular: 'autor', endpoint: '/autor', id: 'id', columns: [{ key: 'nome', label: 'Nome', type: 'primary' }, { key: 'sexo', label: 'Sexo' }, { key: 'genero_textual', label: 'Gênero' }], fields: [{ name: 'nome', label: 'Nome', required: true, full: true }, { name: 'sexo', label: 'Sexo', required: true }, { name: 'genero_textual', label: 'Gênero', required: true }] },
    editoras: { title: 'Editoras', singular: 'editora', endpoint: '/editoras', id: 'ID', columns: [{ key: 'nome', label: 'Nome', type: 'primary' }, { key: 'cnpj', label: 'CNPJ' }, { key: 'localidade', label: 'Localidade' }], fields: [{ name: 'nome', label: 'Nome', required: true, full: true }, { name: 'cnpj', label: 'CNPJ', required: true }, { name: 'localidade', label: 'Localidade', required: true }] },
    usuarios: { title: 'Usuários', singular: 'usuário', endpoint: '/users', id: 'id', columns: [{ key: 'name', label: 'Nome', type: 'primary' }, { key: 'email', label: 'E-mail' }], fields: [{ name: 'name', label: 'Nome', required: true, full: true }, { name: 'email', label: 'E-mail', type: 'email', required: true }, { name: 'password', label: 'Senha', type: 'password', required: true }] }
};

const state = { view: 'inicio', records: {}, search: '', formKey: null, token: localStorage.getItem('bibliotech-token'), userName: localStorage.getItem('bibliotech-user') || '' };
const $ = (selector) => document.querySelector(selector);
const API_BASE_URL = String(window.BIBLIOTECH_CONFIG?.apiUrl || '').replace(/\/+$/, '');
const content = $('#page-content');
const heading = $('#page-heading');
const recordDialog = $('#record-dialog');
const authDialog = $('#auth-dialog');
const errorDialog = $('#error-dialog');
const loaderStarted = performance.now();
let editingId = null;
let loaderDone = false;

const icon = (name) => `<span class="icon" aria-hidden="true">${icons[name]}</span>`;
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const idOf = (key, record) => record?.[modules[key].id] ?? record?.id ?? record?.ID;
const dateOnly = (value) => String(value || '').slice(0, 10);
const todayISO = () => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`; };
const fieldLabels = { isbn: 'ISBN', titulo: 'título', ano_publicacao: 'ano', nome: 'nome', email: 'e-mail', password: 'senha', cnpj: 'CNPJ', telefone: 'telefone', codigo: 'matrícula' };

function toast(message) {
    const item = Object.assign(document.createElement('div'), { className: 'toast', textContent: message });
    $('#toasts').append(item);
    setTimeout(() => item.remove(), 3200);
}

function explainError(raw) {
    const text = String(raw || '').replace(/^Erro ao [^:]+:\s*/i, '').trim();
    const tooLong = text.match(/Data too long for column '([^']+)'/i);
    if (tooLong) return `O campo ${fieldLabels[tooLong[1]] || tooLong[1]} passou do tamanho permitido.`;
    if (/Duplicate entry/i.test(text)) return 'Já existe um registro com esses dados.';
    if (/cannot be null|doesn't have a default value/i.test(text)) return 'Falta preencher um campo obrigatório.';
    if (/foreign key constraint|Cannot add or update a child row/i.test(text)) return 'O livro ou o leitor informado não existe.';
    if (/Cannot delete or update a parent row/i.test(text)) return 'Não é possível excluir: há registros ligados a este item.';
    if (/ECONNREFUSED|ETIMEDOUT|ENOTFOUND/i.test(text)) return 'O servidor não conseguiu conectar no banco de dados.';
    return text;
}

function showError(title, detail = '') {
    $('#error-title').textContent = title || 'Erro';
    $('#error-detail').textContent = detail;
    $('#error-detail').hidden = !detail;
    if (!errorDialog.open) errorDialog.showModal();
}

function fail(error, fallback = 'Não foi possível concluir.') {
    showError(error?.title || fallback, error?.detail && error.detail !== error.title ? error.detail : '');
}

function raise(title, detail = '') {
    const error = new Error(title);
    error.title = title;
    error.detail = detail;
    throw error;
}

function dismissLoader() {
    if (loaderDone) return;
    loaderDone = true;
    setTimeout(() => $('#initial-loader').classList.add('is-hidden'), Math.max(0, 900 - (performance.now() - loaderStarted)));
}

async function api(path, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (options.body) headers['Content-Type'] = 'application/json';
    if (state.token) headers.Authorization = `Bearer ${state.token}`;
    let response;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try { response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers, signal: controller.signal }); }
    catch { raise('Sem conexão', 'O servidor não respondeu. Confira se o sistema e o banco estão no ar.'); }
    finally { clearTimeout(timer); }
    let result;
    try { result = await response.json(); }
    catch { raise('Resposta inválida', 'O servidor devolveu um formato que o sistema não conseguiu ler.'); }
    if (!response.ok) {
        if (response.status === 401 && state.token) {
            signOut(false);
            raise('Sessão expirada', 'Entre novamente para continuar.');
        }
        const title = path === '/auth/login' ? 'Não foi possível entrar' : (result.message || 'Não foi possível concluir.');
        const detail = path === '/auth/login' ? (result.message || 'E-mail ou senha inválidos.') : explainError(result.error || result.errorMessage || '');
        raise(title, detail);
    }
    return result;
}

function unwrap(result) {
    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.data)) return result.data;
    return result?.data && typeof result.data === 'object' ? [result.data] : [];
}

function recordName(key, record) {
    if (!record) return '';
    if (key === 'livros') return record.titulo || `Livro #${idOf(key, record)}`;
    if (key === 'clientes') return record.nome || `Leitor #${idOf(key, record)}`;
    return record.name || record.nome || `#${idOf(key, record)}`;
}

function loanStatus(loan) {
    if (Number(loan.multa) > 0) return { label: 'Multa', tone: 'warm' };
    if (dateOnly(loan.dt_devolucao) && dateOnly(loan.dt_devolucao) < todayISO()) return { label: 'Atrasado', tone: 'late' };
    return { label: 'Ativo', tone: '' };
}

function updateCounts() {
    Object.keys(modules).forEach((key) => {
        const element = document.querySelector(`[data-count="${key}"]`);
        if (element) element.textContent = state.records[key] ? String(state.records[key].length) : '–';
    });
}

function updateUser() {
    const active = Boolean(state.token);
    $('#user-name').textContent = state.userName || (active ? 'Equipe' : 'Visitante');
    $('#avatar').textContent = (state.userName || 'B').trim().charAt(0).toUpperCase();
    $('#login-label').textContent = active ? 'Sair' : 'Entrar';
    $('#top-login').classList.toggle('signed-in', active);
    $('#user-action').classList.toggle('signed-in', active);
}

function navigate(view) {
    state.view = view;
    state.search = '';
    document.querySelectorAll('.nav-link').forEach((button) => button.classList.toggle('active', button.dataset.view === view));
    $('#sidebar').classList.remove('open');
    render();
}

async function fetchRecords(key) {
    state.records[key] = unwrap(await api(modules[key].endpoint));
    updateCounts();
    return state.records[key];
}

async function loadView(key) {
    try {
        await fetchRecords(key);
        if (state.view === key) renderTable(key);
        else if (state.view === 'inicio') await renderDashboard();
    } catch (error) {
        fail(error, `Não foi possível carregar ${modules[key].title.toLowerCase()}.`);
        content.innerHTML = `<div class="error-panel">${escapeHTML(error.detail || error.message)}</div><button class="btn btn-quiet" id="retry">Tentar de novo</button>`;
        $('#retry').onclick = () => loadView(key);
    }
}

async function render() {
    const view = state.view;
    $('#page-title').textContent = view === 'inicio' ? 'Painel' : modules[view].title;
    heading.innerHTML = view === 'inicio' ? '' : `<h1>${escapeHTML(modules[view].title)}</h1><button class="btn btn-coffee" id="new-record">${icon('plus')} Novo</button>`;
    heading.querySelector('#new-record')?.addEventListener('click', () => openForm(view));
    if (view === 'inicio') return renderDashboard();
    if (!state.records[view]) {
        content.innerHTML = `<div class="loading">${icon('book')} Carregando</div>`;
        return loadView(view);
    }
    renderTable(view);
}

function relatedName(type, id) {
    const key = type === 'book' ? 'livros' : 'clientes';
    const related = state.records[key]?.find((item) => Number(idOf(key, item)) === Number(id));
    return related ? recordName(key, related) : `${type === 'book' ? 'Livro' : 'Leitor'} #${id}`;
}

async function renderDashboard() {
    content.innerHTML = `<div class="loading">${icon('book')} Carregando</div>`;
    const keys = Object.keys(modules);
    const results = await Promise.all(keys.map((key) => fetchRecords(key).then(() => true).catch(() => false)));
    if (state.view !== 'inicio') return dismissLoader();
    if (results.every((ok) => !ok)) {
        showError('Não foi possível carregar o painel', 'Nenhum módulo respondeu. Confira a conexão e tente de novo.');
        content.innerHTML = '<div class="error-panel">Não foi possível carregar o painel.</div><button class="btn btn-quiet" id="retry-dashboard">Tentar de novo</button>';
        $('#retry-dashboard').onclick = renderDashboard;
        return dismissLoader();
    }
    const late = (state.records.emprestimos || []).filter((loan) => ['late', 'warm'].includes(loanStatus(loan).tone));
    const stats = [['livros', 'Livros', state.records.livros?.length ?? '–', 'book', ''], ['emprestimos', 'Empréstimos', state.records.emprestimos?.length ?? '–', 'loan', ''], ['clientes', 'Leitores', state.records.clientes?.length ?? '–', 'readers', ''], ['emprestimos', 'Atrasados', late.length, 'alert', late.length ? 'alert' : '']].map(([view, label, value, iconName, tone]) => `<button class="stat${tone ? ` ${tone}` : ''}" data-open="${view}"><span class="stat-icon">${icon(iconName)}</span><span class="stat-value">${escapeHTML(value)}</span><span class="stat-label">${label}</span></button>`).join('');
    const rows = [...(state.records.emprestimos || [])].sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 6).map((loan) => {
        const status = loanStatus(loan);
        return `<tr><td><span class="main-cell">${escapeHTML(relatedName('book', loan.id_livro))}</span></td><td>${escapeHTML(relatedName('client', loan.id_cliente))}</td><td>${escapeHTML(formatDate(loan.dt_devolucao))}</td><td><span class="badge ${status.tone}">${status.label}</span></td></tr>`;
    }).join('') || '<tr><td class="empty" colspan="4">Nenhum empréstimo.</td></tr>';
    content.innerHTML = `<section class="stats">${stats}</section><div class="dashboard-grid"><section class="panel"><div class="panel-heading"><h2>Empréstimos</h2><button class="panel-link" data-open="emprestimos">Ver todos</button></div><div class="table-wrap"><table><thead><tr><th>Livro</th><th>Leitor</th><th>Devolução</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div></section><section class="panel"><div class="panel-heading"><h2>Ações</h2></div><div class="quick-list"><button class="quick-link" data-create="emprestimos">${icon('loan')}<strong>Novo empréstimo</strong></button><button class="quick-link" data-create="livros">${icon('book')}<strong>Novo livro</strong></button><button class="quick-link" data-create="clientes">${icon('readers')}<strong>Novo leitor</strong></button></div></section></div>`;
    const failed = keys.filter((key, index) => !results[index]);
    if (failed.length) content.insertAdjacentHTML('afterbegin', `<div class="error-panel">Falha ao carregar: ${failed.map((key) => modules[key].title).join(', ')}.</div>`);
    content.querySelectorAll('[data-open]').forEach((button) => button.onclick = () => navigate(button.dataset.open));
    content.querySelectorAll('[data-create]').forEach((button) => button.onclick = () => openForm(button.dataset.create));
    dismissLoader();
}

function formatDate(value) {
    const parts = dateOnly(value).split('-');
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : (value || '—');
}

function formatYear(value) {
    const year = String(value || '').slice(0, 4);
    return /^\d{4}$/.test(year) ? year : (value || '—');
}

function cellHTML(record, column) {
    if (column.type === 'status') {
        const status = loanStatus(record);
        return `<span class="badge ${status.tone}">${status.label}</span>`;
    }
    const value = record[column.key];
    if (value == null || value === '') return '—';
    if (column.type === 'primary') return `<span class="main-cell">${escapeHTML(value)}</span>`;
    if (column.type === 'date') return escapeHTML(formatDate(value));
    if (column.type === 'year') return escapeHTML(formatYear(value));
    if (column.type === 'currency') return escapeHTML(Number(value) ? Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '—');
    if (column.type === 'book' || column.type === 'client') return `<span class="main-cell">${escapeHTML(relatedName(column.type, value))}</span>`;
    return escapeHTML(value);
}

function searchableText(key, record) {
    return modules[key].columns.map((column) => {
        if (column.type === 'book' || column.type === 'client') return relatedName(column.type, record[column.key]);
        if (column.type === 'status') return loanStatus(record).label;
        if (column.type === 'date') return formatDate(record[column.key]);
        return record[column.key];
    }).join(' ').toLowerCase();
}

function renderTable(key) {
    const module = modules[key];
    const records = state.records[key] || [];
    const visible = records.filter((record) => searchableText(key, record).includes(state.search.toLowerCase()));
    const rows = visible.length ? visible.map((record) => {
        const id = idOf(key, record);
        return `<tr>${module.columns.map((column) => `<td>${cellHTML(record, column)}</td>`).join('')}<td><div class="actions"><button class="action-button" data-action="edit" data-id="${escapeHTML(id)}" aria-label="Editar"${state.token ? '' : ' disabled'}>${icon('edit')}</button><button class="action-button danger" data-action="delete" data-id="${escapeHTML(id)}" aria-label="Excluir"${state.token ? '' : ' disabled'}>${icon('trash')}</button></div></td></tr>`;
    }).join('') : `<tr><td class="empty" colspan="${module.columns.length + 1}">${records.length ? 'Nenhum resultado.' : 'Nenhum registro.'}</td></tr>`;
    content.innerHTML = `<div class="table-toolbar"><label class="search">${icon('search')}<input id="search-input" type="search" placeholder="Buscar" value="${escapeHTML(state.search)}"></label><span class="result-count">${visible.length}</span></div><section class="panel record-panel"><div class="table-wrap"><table><thead><tr>${module.columns.map((column) => `<th>${escapeHTML(column.label)}</th>`).join('')}<th></th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
    $('#search-input').oninput = (event) => {
        state.search = event.target.value;
        const position = event.target.selectionStart;
        renderTable(key);
        $('#search-input').focus();
        $('#search-input').setSelectionRange(position, position);
    };
    content.querySelectorAll('[data-action="edit"]').forEach((button) => button.onclick = () => {
        const record = records.find((item) => String(idOf(key, item)) === button.dataset.id);
        if (record) openForm(key, record);
    });
    content.querySelectorAll('[data-action="delete"]').forEach((button) => button.onclick = () => removeRecord(key, button.dataset.id));
}

function fieldHTML(field, record) {
    const value = record?.[field.name] ?? '';
    const base = `name="${escapeHTML(field.name)}" id="input-${escapeHTML(field.name)}" ${field.required ? 'required' : ''} ${field.min !== undefined ? `min="${field.min}"` : ''} ${field.step ? `step="${field.step}"` : ''}`;
    const input = field.type === 'select'
        ? `<select ${base}><option value="">Selecionar</option>${(state.records[field.source] || []).map((option) => `<option value="${escapeHTML(idOf(field.source, option))}" ${String(idOf(field.source, option)) === String(value) ? 'selected' : ''}>${escapeHTML(recordName(field.source, option))}</option>`).join('')}</select>`
        : `<input ${base} type="${field.type || 'text'}" value="${escapeHTML(field.type === 'date' ? dateOnly(value) : value)}" ${field.type === 'password' ? 'autocomplete="new-password"' : ''}>`;
    return `<label class="field${field.full ? ' full' : ''}" for="input-${escapeHTML(field.name)}"><span>${escapeHTML(field.label)}</span>${input}</label>`;
}

async function openForm(key, record = null) {
    if (!state.token && (record || ['emprestimos', 'clientes', 'editoras'].includes(key))) {
        authDialog.showModal();
        return showError('Login necessário', 'Entre para continuar.');
    }
    if (key === 'emprestimos') {
        try {
            for (const source of ['livros', 'clientes']) if (!state.records[source]) await fetchRecords(source);
        } catch (error) {
            return fail(error, 'Não foi possível abrir o empréstimo.');
        }
        if (!state.records.livros?.length || !state.records.clientes?.length) return showError('Empréstimo indisponível', 'Cadastre um livro e um leitor antes.');
    }
    state.formKey = key;
    editingId = record ? idOf(key, record) : null;
    $('#form-title').textContent = record ? `Editar ${modules[key].singular}` : `Novo ${modules[key].singular}`;
    $('#form-fields').innerHTML = modules[key].fields.map((field) => fieldHTML(field, record)).join('');
    if (key === 'usuarios' && record) $('#input-password').placeholder = 'Nova senha';
    recordDialog.showModal();
}

function formValues(form, key) {
    const values = Object.fromEntries(new FormData(form));
    if (key === 'emprestimos') {
        values.id_livro = Number(values.id_livro);
        values.id_cliente = Number(values.id_cliente);
        values.multa = values.multa === '' ? null : Number(values.multa);
    }
    if (key === 'livros') {
        const year = String(values.ano_publicacao || '').slice(0, 4);
        if (/^\d{4}$/.test(year)) values.ano_publicacao = `${year}-01-01`;
    }
    return values;
}

async function saveRecord(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const key = state.formKey || state.view;
    const module = modules[key];
    const button = $('#save-button');
    button.disabled = true;
    button.textContent = 'Salvando';
    try {
        const editing = editingId !== null;
        const response = await api(editing ? `${module.endpoint}/${editingId}` : module.endpoint, { method: editing ? 'PUT' : 'POST', body: JSON.stringify(formValues(event.currentTarget, key)) });
        recordDialog.close();
        toast(response.message || 'Salvo.');
        state.records[key] = null;
        if (state.view === 'inicio') await renderDashboard();
        else await loadView(key);
    } catch (error) {
        fail(error, `Não foi possível salvar o ${module.singular}.`);
    } finally {
        button.disabled = false;
        button.textContent = 'Salvar';
    }
}

async function removeRecord(key, id) {
    if (!state.token) {
        authDialog.showModal();
        return showError('Login necessário', 'Entre para continuar.');
    }
    if (!confirm(`Excluir este ${modules[key].singular}?`)) return;
    try {
        const response = await api(`${modules[key].endpoint}/${id}`, { method: 'DELETE' });
        toast(response.message || 'Removido.');
        state.records[key] = null;
        await loadView(key);
    } catch (error) {
        fail(error, `Não foi possível excluir o ${modules[key].singular}.`);
    }
}

async function login(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const button = $('#auth-submit');
    button.disabled = true;
    button.textContent = 'Entrando';
    try {
        const credentials = Object.fromEntries(new FormData(event.currentTarget));
        const response = await api('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
        if (!response.token) raise('Não foi possível entrar', response.message || 'A API não devolveu um token de acesso.');
        state.token = response.token;
        try {
            const payload = response.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
            state.userName = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(payload), (char) => char.charCodeAt(0)))).name || credentials.email;
        } catch {
            state.userName = credentials.email;
        }
        localStorage.setItem('bibliotech-token', state.token);
        localStorage.setItem('bibliotech-user', state.userName);
        event.currentTarget.reset();
        authDialog.close();
        updateUser();
        toast('Bem-vindo.');
        await render();
    } catch (error) {
        fail(error, 'Não foi possível entrar.');
    } finally {
        button.disabled = false;
        button.textContent = 'Entrar';
    }
}

function signOut(announce = true) {
    state.token = null;
    state.userName = '';
    localStorage.removeItem('bibliotech-token');
    localStorage.removeItem('bibliotech-user');
    updateUser();
    if (modules[state.view] && state.records[state.view]) renderTable(state.view);
    if (announce) toast('Sessão encerrada.');
}

document.querySelectorAll('.nav-link, .brand').forEach((button) => button.onclick = (event) => { event.preventDefault(); navigate(button.dataset.view); });
$('#menu-toggle').onclick = () => $('#sidebar').classList.toggle('open');
$('#user-action').onclick = () => state.token ? signOut() : authDialog.showModal();
$('#top-login').onclick = () => state.token ? signOut() : authDialog.showModal();
document.querySelectorAll('[data-close]').forEach((button) => button.onclick = () => button.closest('dialog').close());
$('#error-close').onclick = () => errorDialog.close();
$('#record-form').onsubmit = saveRecord;
$('#auth-form').onsubmit = login;
$('#today').textContent = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(new Date());
updateUser();
navigate('inicio');
