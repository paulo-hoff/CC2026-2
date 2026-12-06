/**
 * components.js — funções que desenham (renderizam) partes da interface.
 * Cada função recebe o elemento (`el`) como parâmetro, o que permite testá-las sem navegador.
 *
 * Regra do laboratório: edite SOMENTE a região da sua funcionalidade
 * (entre // [Fxx] e // [/Fxx]) e remova a linha NOT_IMPLEMENTED:Fxx ao concluir.
 */
// Importações já prontas para as funcionalidades F10, F14, F22 e F26 (evita conflitos no topo do arquivo).
import { THEMES, completedPercentage } from './data.js';
import { escapeHtml, formatDateTime, formatUserName } from './formatters.js';

/* ---------- Já implementado (não alterar nas tarefas) ---------- */

export function renderUserList(users, el, criteria = {}) {
  el.innerHTML = '';
  if (users.length === 0) {
    renderEmptyState(el, criteria);
    return;
  }
  el.innerHTML = users
    .map(
      (user) => `<li class="user-card">
  <button type="button" class="user-card-button" data-user-id="${user.id}">
    <strong>${escapeHtml(formatUserName(user.name))}</strong>
    <span>${escapeHtml(user.address?.city ?? '')}</span>
    <span class="muted">${escapeHtml(user.email ?? '')}</span>
  </button>
</li>`,
    )
    .join('');
}

export function renderTodoList(todos, el) {
  el.innerHTML = todos
    .slice(0, 12)
    .map(
      (todo) =>
        `<li class="todo-item${todo.completed ? ' is-done' : ''}"><span aria-hidden="true">${todo.completed ? '✔' : '○'}</span><span>${escapeHtml(todo.title)}</span></li>`,
    )
    .join('');
}

export function renderCityOptions(cities, el, selected = '') {
  const options = ['<option value="">Todas as cidades</option>']
    .concat(
      cities.map(
        (city) =>
          `<option value="${escapeHtml(city)}"${city === selected ? ' selected' : ''}>${escapeHtml(city)}</option>`,
      ),
    )
    .join('');
  el.innerHTML = options;
}

export function showError(text, el) {
  el.className = 'messages message message-error';
  el.textContent = text;
  el.hidden = false;
}

export function clearMessages(el) {
  el.className = 'messages';
  el.textContent = '';
  el.hidden = true;
}

/* ---------- Rodada 1 ---------- */

// [F01] Contador de usuários

/** Escreve a quantidade de usuários em `el` (padrão: #count-users). */
export function renderUserCount(users, el = document.getElementById('count-users')) {

  el.textContent = String(users.length);

}
// [/F01]

// [F02] Contador de publicações
/** Escreve a quantidade de publicações em `el` (padrão: #count-posts). */
export function renderPostCount(posts, el = document.getElementById('count-posts')) {

  if (!el) return;

  el.textContent = posts.length.toString();
  // TODO(F02)
}
// [/F02]

// [F03] Contador de tarefas
/** Escreve a quantidade de tarefas em `el` (padrão: #count-todos). */
export function renderTodoCount(todos, el = document.getElementById('count-todos')) {
  // TODO(F03)
  if(!el) {return};

  el.textContent = `${todos.length}`;
}
// [/F03]

// [F08] Mensagem de lista vazia
/**
 * Chamada por renderUserList quando não há usuários.
 * Deve escrever em `el.innerHTML` um parágrafo com a classe "empty-state" e o texto
 * "Nenhum usuário encontrado." — se criteria.query não for vazio, inclua o termo (escapado).
 */
export function renderEmptyState(el, criteria = {}) {
  if (!el) return;
  const query = criteria?.query?.trim();
  const text = query
    ? `Nenhum usuário encontrado para "${escapeHtml(criteria.query)}".`
    : 'Nenhum usuário encontrado.';
  el.innerHTML = `<p class="empty-state">${text}</p>`;
}
// [/F08]

// [F09] Indicador de carregamento
/** Mostra (isLoading = true) ou esconde (false) o elemento #loading usando a propriedade `hidden`. */
export function setLoading(isLoading, el = document.getElementById('loading')) {
  if(isLoading) {
    el.hidden = false;
  } else {
    el.hidden = true;
  }
}
// [/F09]

/* ---------- Rodada 2 ---------- */

// [F14] Exibição do percentual de tarefas concluídas
/** Escreve no formato '33%' em `el` (padrão: #percent-completed), usando completedPercentage (data.js). */
export function renderCompletedPercent(todos, el = document.getElementById('percent-completed')) {

  el.textContent = `${completedPercentage(todos)}%`;
}
// [/F14]

// [F10] Exibição da data da última atualização
/** Escreve a data formatada em `el` (padrão: #last-update) usando formatDateTime (formatters.js). */
export function renderLastUpdate(date, el = document.getElementById('last-update')) {
  if (!el) return;
  el.textContent = formatDateTime(date);
}
// [/F10]

/* ---------- Rodada 3 ---------- */

// [F21] Botão de atualizar dados
// NOT_IMPLEMENTED:F21
/**
 * Alterna o estado do botão: ocupado → disabled = true e texto 'Atualizando…';
 * livre → disabled = false e texto 'Atualizar dados'.
 */
export function setButtonBusy(button, busy) {
  // TODO(F21)
}
// [/F21]

// [F22] Alternância de tema
/** @returns {'light'|'dark'} o tema oposto ao atual ('dark' → 'light'; qualquer outro → 'dark'). */
export function toggleTheme(current) {
  return current === 'dark' ? 'light' : 'dark';
}

/**
 * Aplica o tema no elemento raiz (root.dataset.theme). Temas fora de THEMES viram 'light'.
 * @returns {'light'|'dark'} o tema aplicado
 */
export function applyTheme(theme, root = document.documentElement) {
  const applied = THEMES.includes(theme) ? theme : 'light';
  root.dataset.theme = applied;
  return applied;
}
// [/F22]

// [F26] Exibição dos detalhes de um usuário
/**
 * Mostra os dados de getUserDetails (data.js) em `el` (padrão: #user-details).
 * details = null → esconde o painel (hidden = true) e limpa o conteúdo.
 * Todo texto vindo dos dados deve passar por escapeHtml.
 */
export function renderUserDetails(details, el = document.getElementById('user-details')) {
  if (!details) {
    el.hidden = true;
    el.innerHTML = '';
    return;
  }

  el.hidden = false;
  el.innerHTML = `
    <h2>${escapeHtml(details.name)}</h2>
    <dl>
      <dt>E-mail</dt><dd>${escapeHtml(details.email)}</dd>
      <dt>Telefone</dt><dd>${escapeHtml(details.phone)}</dd>
      <dt>Site</dt><dd>${escapeHtml(details.website)}</dd>
      <dt>Empresa</dt><dd>${escapeHtml(details.company)}</dd>
      <dt>Cidade</dt><dd>${escapeHtml(details.city)}</dd>
      <dt>Publicações</dt><dd>${escapeHtml(details.postCount)}</dd>
      <dt>Tarefas</dt><dd>${escapeHtml(details.completedTodoCount)} de ${escapeHtml(details.todoCount)} concluídas</dd>
    </dl>
  `;
}
// [/F26]

// [F27] Controles de paginação
/**
 * @param {{page:number, totalPages:number}} info
 * @param {{label: HTMLElement, prev: HTMLButtonElement, next: HTMLButtonElement}} els
 * label.textContent = 'Página X de Y'; prev desabilitado na 1ª página; next na última.
 */
export function renderPagination(info, els) {
  els.label.textContent = `Página ${info.page} de ${info.totalPages}`;

  els.prev.disabled = info.page <= 1;
  els.next.disabled = info.page >= info.totalPages;
}
// [/F27]

// [F28] Aviso de operação bem-sucedida
/**
 * Mostra uma mensagem de sucesso em `el` (veja showError como modelo).
 * Classe obrigatória: message-success. Estilo em css/components.css.
 */
export function showSuccess(text, el) {
  el.className = 'messages message message-success';
  el.textContent = text;
  el.hidden = false;
}
// [/F28]

// [F29] Voltar ao início
/** @returns {boolean} true quando scrollY é maior que o limite (padrão 300 px). */
export function shouldShowBackToTop(scrollY, threshold = 300) {
  if (scrollY > threshold) {
    return true;
  }
  return false; // TODO(F29)
}

/** Rola a janela suavemente até o topo: win.scrollTo({ top: 0, behavior: 'smooth' }). */
export function scrollToTop(win = window) {
  win.scrollTo({ top: 0, behavior: 'smooth' });
  // TODO(F29)
}
// [/F29]

// [F30] Indicador de dados locais ou remotos

/**
 * @param {'local'|'remote'|string} source
 * @returns {string}
 */
export function describeSource(source) {
  if (source === 'local') {
    return 'Dados locais (mock.json)';
  }

  if (source === 'remote') {
    return 'Dados remotos (API)';
  }

  return 'Origem desconhecida';
}

/** Escreve describeSource(source) em `el` e grava el.dataset.source. */
export function renderSourceIndicator(
  source,
  el = document.getElementById('data-source')
) {
  if (!el) return;

  el.textContent = describeSource(source);
  el.dataset.source = source;
}

// [/F30]
