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
    livros: {
        title: 'Livros', singular: 'livro', endpoint: '/livro', id: 'id',
        columns: [
            { key: 'titulo', label: 'Título', type: 'primary' },
            { key: 'isbn', label: 'ISBN' },
            { key: 'ano_publicacao', label: 'Ano', type: 'year' }
        ],
        fields: [
            { name: 'titulo', label: 'Título', required: true, full: true },
            { name: 'isbn', label: 'ISBN', required: true },
            { name: 'ano_publicacao', label: 'Ano', required: true }
        ]
    },
    emprestimos: {
        title: 'Empréstimos', singular: 'empréstimo', endpoint: '/emprestimos', id: 'id',
        columns: [
            { key: 'id_livro', label: 'Livro', type: 'book' },
            { key: 'id_cliente', label: 'Leitor', type: 'client' },
            { key: 'dt_devolucao', label: 'Devolução', type: 'date' },
            { key: 'multa', label: 'Multa', type: 'currency' },
            { key: 'status', label: 'Status', type: 'status' }
        ],
        fields: [
            { name: 'id_livro', label: 'Livro', type: 'select', source: 'livros', required: true },
            { name: 'id_cliente', label: 'Leitor', type: 'select', source: 'clientes', required: true },
            { name: 'dt_devolucao', label: 'Devolução', type: 'date', required: true },
            { name: 'multa', label: 'Multa', type: 'number', min: 0, step: '0.01' }
        ]
    },
    clientes: {
        title: 'Leitores', singular: 'leitor', endpoint: '/clientes', id: 'ID',
        columns: [
            { key: 'nome', label: 'Nome', type: 'primary' },
            { key: 'codigo', label: 'Matrícula' },
            { key: 'telefone', label: 'Telefone' }
        ],
        fields: [
            { name: 'nome', label: 'Nome', required: true, full: true },
            { name: 'codigo', label: 'Matrícula', required: true },
            { name: 'telefone', label: 'Telefone', type: 'tel', required: true }
        ]
    },
    autores: {
        title: 'Autores', singular: 'autor', endpoint: '/autor', id: 'id',
        columns: [
            { key: 'nome', label: 'Nome', type: 'primary' },
            { key: 'sexo', label: 'Sexo' },
            { key: 'genero_textual', label: 'Gênero' }
        ],
        fields: [
            { name: 'nome', label: 'Nome', required: true, full: true },
            { name: 'sexo', label: 'Sexo', required: true },
            { name: 'genero_textual', label: 'Gênero', required: true }
        ]
    },
    editoras: {
        title: 'Editoras', singular: 'editora', endpoint: '/editoras', id: 'ID',
        columns: [
            { key: 'nome', label: 'Nome', type: 'primary' },
            { key: 'cnpj', label: 'CNPJ' },
            { key: 'localidade', label: 'Localidade' }
        ],
        fields: [
            { name: 'nome', label: 'Nome', required: true, full: true },
            { name: 'cnpj', label: 'CNPJ', required: true },
            { name: 'localidade', label: 'Localidade', required: true }
        ]
    },
    usuarios: {
        title: 'Usuários', singular: 'usuário', endpoint: '/users', id: 'id',
        columns: [
            { key: 'name', label: 'Nome', type: 'primary' },
            { key: 'email', label: 'E-mail' }
        ],
        fields: [
            { name: 'name', label: 'Nome', required: true, full: true },
            { name: 'email', label: 'E-mail', type: 'email', required: true },
            { name: 'password', label: 'Senha', type: 'password', required: true }
        ]
    }
};

const state = {
    view: 'inicio',
    records: {},
    search: '',
    formKey: null,
    token: localStorage.getItem('bibliotech-token'),
    userName: localStorage.getItem('bibliotech-user') || ''
};

const content = document.querySelector('#page-content');
const heading = document.querySelector('#page-heading');
const recordDialog = document.querySelector('#record-dialog');
const authDialog = document.querySelector('#auth-dialog');
const initialLoaderStarted = performance.now();
let editingId = null;
let initialLoaderDismissed = false;

const icon = (name) => `<span class="icon" aria-hidden="true">${icons[name]}</span>`;
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const idOf = (key, record) => record?.[modules[key].id] ?? record?.id ?? record?.ID;
const todayISO = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};
const dateOnly = (value) => String(value || '').slice(0, 10);

function toast(message, error = false) {
    const item = document.createElement('div');
    item.className = `toast${error ? ' error' : ''}`;
    item.textContent = message;
    document.querySelector('#toasts').append(item);
    window.setTimeout(() => item.remove(), 3200);
}

function dismissInitialLoader() {
    if (initialLoaderDismissed) return;
    initialLoaderDismissed = true;
    const remaining = Math.max(0, 900 - (performance.now() - initialLoaderStarted));
    window.setTimeout(() => document.querySelector('#initial-loader').classList.add('is-hidden'), remaining);
}

async function api(path, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (options.body) headers['Content-Type'] = 'application/json';
    if (state.token) headers.Authorization = `Bearer ${state.token}`;

    let response;
    try {
        response = await fetch(path, { ...options, headers });
    } catch {
        throw new Error('Sem conexão com o servidor.');
    }

    let result;
    try {
        result = await response.json();
    } catch {
        throw new Error('Resposta inválida do servidor.');
    }
    if (!response.ok) {
        if (response.status === 401 && state.token) {
            signOut(false);
            toast('Sessão expirada.', true);
        }
        throw new Error(result.message || 'Não foi possível concluir.');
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

function overdueLoans() {
    return (state.records.emprestimos || []).filter((loan) => loanStatus(loan).tone === 'late' || loanStatus(loan).tone === 'warm');
}

function updateCounts() {
    Object.keys(modules).forEach((key) => {
        const element = document.querySelector(`[data-count="${key}"]`);
        if (element) element.textContent = state.records[key] ? String(state.records[key].length) : '–';
    });
}

function updateUser() {
    const active = Boolean(state.token);
    document.querySelector('#user-name').textContent = state.userName || (active ? 'Equipe' : 'Visitante');
    document.querySelector('#avatar').textContent = (state.userName || 'B').trim().charAt(0).toUpperCase();
    document.querySelector('#login-label').textContent = active ? 'Sair' : 'Entrar';
    document.querySelector('#top-login').classList.toggle('signed-in', active);
    document.querySelector('#user-action').classList.toggle('signed-in', active);
}

function headingHTML(view) {
    if (view === 'inicio') return '';
    const module = modules[view];
    return `<h1>${escapeHTML(module.title)}</h1><button class="btn btn-coffee" id="new-record">${icon('plus')} Novo</button>`;
}

function navigate(view) {
    state.view = view;
    state.search = '';
    document.querySelectorAll('.nav-link').forEach((button) => button.classList.toggle('active', button.dataset.view === view));
    document.querySelector('#sidebar').classList.remove('open');
    render();
}

async function fetchRecords(key) {
    const result = await api(modules[key].endpoint);
    state.records[key] = unwrap(result);
    updateCounts();
    return state.records[key];
}

async function loadView(key) {
    try {
        await fetchRecords(key);
        if (state.view === key) renderTable(key);
        else if (state.view === 'inicio') await renderDashboard();
        return true;
    } catch (error) {
        content.innerHTML = `<div class="error-panel">${escapeHTML(error.message)}</div><button class="btn btn-quiet" id="retry">Tentar de novo</button>`;
        content.querySelector('#retry').addEventListener('click', () => loadView(key));
        return false;
    }
}

async function render() {
    const view = state.view;
    document.querySelector('#page-title').textContent = view === 'inicio' ? 'Painel' : modules[view].title;
    heading.innerHTML = headingHTML(view);
    heading.querySelector('#new-record')?.addEventListener('click', () => openForm(view));

    if (view === 'inicio') {
        await renderDashboard();
        return;
    }
    if (!state.records[view]) {
        content.innerHTML = `<div class="loading">${icon('book')} Carregando</div>`;
        await loadView(view);
        return;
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
    const results = await Promise.all(keys.map(async (key) => {
        try {
            await fetchRecords(key);
            return true;
        } catch {
            return false;
        }
    }));
    if (state.view !== 'inicio') {
        dismissInitialLoader();
        return;
    }
    if (results.every((ok) => !ok)) {
        content.innerHTML = '<div class="error-panel">Não foi possível carregar o painel.</div><button class="btn btn-quiet" id="retry-dashboard">Tentar de novo</button>';
        content.querySelector('#retry-dashboard').addEventListener('click', renderDashboard);
        dismissInitialLoader();
        return;
    }

    const late = overdueLoans();
    const stats = [
        ['livros', 'Livros', state.records.livros?.length ?? '–', 'book', ''],
        ['emprestimos', 'Empréstimos', state.records.emprestimos?.length ?? '–', 'loan', ''],
        ['clientes', 'Leitores', state.records.clientes?.length ?? '–', 'readers', ''],
        ['emprestimos', 'Atrasados', late.length, 'alert', late.length ? 'alert' : '']
    ].map(([view, label, value, iconName, tone]) => `
        <button class="stat${tone ? ` ${tone}` : ''}" data-open="${view}">
            <span class="stat-icon">${icon(iconName)}</span>
            <span class="stat-value">${escapeHTML(value)}</span>
            <span class="stat-label">${label}</span>
        </button>
    `).join('');

    const loans = [...(state.records.emprestimos || [])].sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 6);
    const rows = loans.map((loan) => {
        const status = loanStatus(loan);
        return `<tr>
            <td><span class="main-cell">${escapeHTML(relatedName('book', loan.id_livro))}</span></td>
            <td>${escapeHTML(relatedName('client', loan.id_cliente))}</td>
            <td>${escapeHTML(formatDate(loan.dt_devolucao))}</td>
            <td><span class="badge ${status.tone}">${status.label}</span></td>
        </tr>`;
    }).join('') || '<tr><td class="empty" colspan="4">Nenhum empréstimo.</td></tr>';

    content.innerHTML = `
        <section class="stats">${stats}</section>
        <div class="dashboard-grid">
            <section class="panel">
                <div class="panel-heading"><h2>Empréstimos</h2><button class="panel-link" data-open="emprestimos">Ver todos</button></div>
                <div class="table-wrap"><table><thead><tr><th>Livro</th><th>Leitor</th><th>Devolução</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>
            </section>
            <section class="panel">
                <div class="panel-heading"><h2>Ações</h2></div>
                <div class="quick-list">
                    <button class="quick-link" data-create="emprestimos">${icon('loan')}<strong>Novo empréstimo</strong></button>
                    <button class="quick-link" data-create="livros">${icon('book')}<strong>Novo livro</strong></button>
                    <button class="quick-link" data-create="clientes">${icon('readers')}<strong>Novo leitor</strong></button>
                </div>
            </section>
        </div>
    `;

    const failedKeys = keys.filter((key, index) => !results[index]);
    if (failedKeys.length) {
        const error = document.createElement('div');
        error.className = 'error-panel';
        error.textContent = `Falha ao carregar: ${failedKeys.map((key) => modules[key].title).join(', ')}.`;
        content.prepend(error);
    }
    content.querySelectorAll('[data-open]').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.open)));
    content.querySelectorAll('[data-create]').forEach((button) => button.addEventListener('click', () => openForm(button.dataset.create)));
    dismissInitialLoader();
}

function formatDate(value) {
    if (!value) return '—';
    const parts = dateOnly(value).split('-');
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : String(value);
}

function formatYear(value) {
    if (!value) return '—';
    const year = String(value).slice(0, 4);
    return /^\d{4}$/.test(year) ? year : String(value);
}

function cellHTML(key, record, column) {
    if (column.type === 'status') {
        const status = loanStatus(record);
        return `<span class="badge ${status.tone}">${status.label}</span>`;
    }
    const value = record[column.key];
    if (value === null || value === undefined || value === '') return '—';
    if (column.type === 'primary') return `<span class="main-cell">${escapeHTML(value)}</span>`;
    if (column.type === 'date') return escapeHTML(formatDate(value));
    if (column.type === 'year') return escapeHTML(formatYear(value));
    if (column.type === 'currency') return escapeHTML(Number(value) ? Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '—');
    if (column.type === 'book' || column.type === 'client') {
        return `<span class="main-cell">${escapeHTML(relatedName(column.type, value))}</span>`;
    }
    return escapeHTML(value);
}

function searchableText(key, record) {
    const module = modules[key];
    return module.columns.map((column) => {
        if (column.type === 'book' || column.type === 'client') return relatedName(column.type, record[column.key]);
        if (column.type === 'status') return loanStatus(record).label;
        if (column.type === 'date') return formatDate(record[column.key]);
        return record[column.key];
    }).join(' ').toLowerCase();
}

function renderTable(key) {
    const module = modules[key];
    const records = state.records[key] || [];
    const query = state.search.toLowerCase();
    const visible = records.filter((record) => searchableText(key, record).includes(query));
    const columns = module.columns.map((column) => `<th>${escapeHTML(column.label)}</th>`).join('');
    const rows = visible.length ? visible.map((record) => {
        const id = idOf(key, record);
        const actions = `<td><div class="actions">
            <button class="action-button" data-action="edit" data-id="${escapeHTML(id)}" aria-label="Editar"${state.token ? '' : ' disabled'}>${icon('edit')}</button>
            <button class="action-button danger" data-action="delete" data-id="${escapeHTML(id)}" aria-label="Excluir"${state.token ? '' : ' disabled'}>${icon('trash')}</button>
        </div></td>`;
        return `<tr>${module.columns.map((column) => `<td>${cellHTML(key, record, column)}</td>`).join('')}${actions}</tr>`;
    }).join('') : `<tr><td class="empty" colspan="${module.columns.length + 1}">${records.length ? 'Nenhum resultado.' : 'Nenhum registro.'}</td></tr>`;

    content.innerHTML = `
        <div class="table-toolbar">
            <label class="search">${icon('search')}<input id="search-input" type="search" placeholder="Buscar" value="${escapeHTML(state.search)}"></label>
            <span class="result-count">${visible.length}</span>
        </div>
        <section class="panel record-panel"><div class="table-wrap"><table><thead><tr>${columns}<th></th></tr></thead><tbody>${rows}</tbody></table></div></section>
    `;
    content.querySelector('#search-input').addEventListener('input', (event) => {
        state.search = event.target.value;
        const position = event.target.selectionStart;
        renderTable(key);
        const input = content.querySelector('#search-input');
        input.focus();
        input.setSelectionRange(position, position);
    });
    content.querySelectorAll('[data-action="edit"]').forEach((button) => button.addEventListener('click', () => {
        const record = records.find((item) => String(idOf(key, item)) === button.dataset.id);
        if (record) openForm(key, record);
    }));
    content.querySelectorAll('[data-action="delete"]').forEach((button) => button.addEventListener('click', () => removeRecord(key, button.dataset.id)));
}

function fieldHTML(field, record) {
    const value = record?.[field.name] ?? '';
    const base = `name="${escapeHTML(field.name)}" id="input-${escapeHTML(field.name)}" ${field.required ? 'required' : ''} ${field.min !== undefined ? `min="${field.min}"` : ''} ${field.step ? `step="${escapeHTML(field.step)}"` : ''}`;
    let input;
    if (field.type === 'select') {
        const options = state.records[field.source] || [];
        input = `<select ${base}><option value="">Selecionar</option>${options.map((option) => {
            const optionId = idOf(field.source, option);
            return `<option value="${escapeHTML(optionId)}" ${String(optionId) === String(value) ? 'selected' : ''}>${escapeHTML(recordName(field.source, option))}</option>`;
        }).join('')}</select>`;
    } else {
        const displayValue = field.type === 'date' ? dateOnly(value) : value;
        input = `<input ${base} type="${escapeHTML(field.type || 'text')}" value="${escapeHTML(displayValue)}" ${field.type === 'password' ? 'autocomplete="new-password"' : ''}>`;
    }
    return `<label class="field${field.full ? ' full' : ''}" for="input-${escapeHTML(field.name)}"><span>${escapeHTML(field.label)}</span>${input}</label>`;
}

async function openForm(key, record = null) {
    if (!state.token && (record || ['emprestimos', 'clientes', 'editoras'].includes(key))) {
        authDialog.showModal();
        toast('Entre para continuar.', true);
        return;
    }
    if (key === 'emprestimos') {
        for (const source of ['livros', 'clientes']) {
            if (!state.records[source]) {
                try {
                    await fetchRecords(source);
                } catch (error) {
                    toast(error.message, true);
                    return;
                }
            }
        }
        if (!state.records.livros?.length || !state.records.clientes?.length) {
            toast('Cadastre um livro e um leitor.', true);
            return;
        }
    }
    state.formKey = key;
    editingId = record ? idOf(key, record) : null;
    document.querySelector('#form-title').textContent = record ? `Editar ${modules[key].singular}` : `Novo ${modules[key].singular}`;
    document.querySelector('#form-fields').innerHTML = modules[key].fields.map((field) => fieldHTML(field, record)).join('');
    if (key === 'usuarios' && record) document.querySelector('#input-password').placeholder = 'Nova senha';
    document.querySelector('#save-button').textContent = 'Salvar';
    recordDialog.showModal();
}

function formValues(form, key) {
    const values = Object.fromEntries(new FormData(form).entries());
    if (key === 'emprestimos') {
        values.id_livro = Number(values.id_livro);
        values.id_cliente = Number(values.id_cliente);
        values.multa = values.multa === '' ? null : Number(values.multa);
    }
    return values;
}

async function saveRecord(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const key = state.formKey || state.view;
    const module = modules[key];
    if (!module) return;
    const button = document.querySelector('#save-button');
    button.disabled = true;
    button.textContent = 'Salvando';
    try {
        const editing = editingId !== null;
        const path = editing ? `${module.endpoint}/${encodeURIComponent(editingId)}` : module.endpoint;
        const response = await api(path, { method: editing ? 'PUT' : 'POST', body: JSON.stringify(formValues(form, key)) });
        recordDialog.close();
        toast(response.message || 'Salvo.');
        state.records[key] = null;
        if (state.view === 'inicio') await renderDashboard();
        else await loadView(key);
    } catch (error) {
        toast(error.message, true);
    } finally {
        button.disabled = false;
        button.textContent = 'Salvar';
    }
}

async function removeRecord(key, id) {
    if (!state.token) {
        authDialog.showModal();
        toast('Entre para continuar.', true);
        return;
    }
    if (!window.confirm(`Excluir este ${modules[key].singular}?`)) return;
    try {
        const response = await api(`${modules[key].endpoint}/${encodeURIComponent(id)}`, { method: 'DELETE' });
        toast(response.message || 'Removido.');
        state.records[key] = null;
        await loadView(key);
    } catch (error) {
        toast(error.message, true);
    }
}

async function login(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const button = document.querySelector('#auth-submit');
    button.disabled = true;
    button.textContent = 'Entrando';
    try {
        const credentials = Object.fromEntries(new FormData(form).entries());
        const response = await api('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
        if (!response.token) throw new Error(response.message || 'Não foi possível entrar.');
        state.token = response.token;
        try {
            const encoded = response.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
            const bytes = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
            state.userName = JSON.parse(new TextDecoder().decode(bytes)).name || credentials.email;
        } catch {
            state.userName = credentials.email;
        }
        localStorage.setItem('bibliotech-token', state.token);
        localStorage.setItem('bibliotech-user', state.userName);
        form.reset();
        authDialog.close();
        updateUser();
        toast('Bem-vindo.');
        await render();
    } catch (error) {
        toast(error.message, true);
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

document.querySelectorAll('.nav-link, .brand').forEach((button) => button.addEventListener('click', (event) => {
    event.preventDefault();
    navigate(button.dataset.view);
}));
document.querySelector('#menu-toggle').addEventListener('click', () => document.querySelector('#sidebar').classList.toggle('open'));
document.querySelector('#user-action').addEventListener('click', () => state.token ? signOut() : authDialog.showModal());
document.querySelector('#top-login').addEventListener('click', () => state.token ? signOut() : authDialog.showModal());
document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));
document.querySelector('#record-form').addEventListener('submit', saveRecord);
document.querySelector('#auth-form').addEventListener('submit', login);
document.querySelector('#today').textContent = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(new Date());
updateUser();
navigate('inicio');
