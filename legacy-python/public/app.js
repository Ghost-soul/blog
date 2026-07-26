const state = { posts: [], category: '全部' };

const escapeText = (value) => String(value ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#039;');

const dateLabel = (date) => new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date(`${date}T00:00:00`));

async function api(path, options = {}) {
  const response = await fetch(path, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || '请求失败，请稍后再试');
  return data;
}

function renderProfile(profile) {
  document.querySelector('#profile-bio').textContent = profile.bio;
  document.querySelector('#focus-tags').innerHTML = profile.focus
    .map((item) => `<span>${escapeText(item)}</span>`).join('');
  document.querySelector('#education-list').innerHTML = profile.education.map((item) => `
    <div class="timeline-item"><time>${escapeText(item.period)}</time><div><b>${escapeText(item.school)}</b><p>${escapeText(item.degree)}</p></div></div>
  `).join('');
  document.querySelector('#experience-list').innerHTML = profile.experience.map((item) => `
    <div class="timeline-item"><time>${escapeText(item.year)}</time><div><b>${escapeText(item.company)}</b><p>${escapeText(item.role)}</p></div></div>
  `).join('');
  document.querySelector('#highlight-list').innerHTML = profile.highlights
    .map((item) => `<p>${escapeText(item)}</p>`).join('');
}

function renderFeatured(post) {
  const el = document.querySelector('#featured-post');
  if (!post) { el.hidden = true; return; }
  el.classList.remove('loading-card');
  el.innerHTML = `
    <div class="featured-copy">
      <span class="label">FEATURED · ${escapeText(post.category)}</span>
      <h3>${escapeText(post.title)}</h3>
      <p>${escapeText(post.excerpt)}</p>
      <div class="featured-meta"><span>${dateLabel(post.published_at)}</span><span>${post.read_time} MIN READ</span></div>
    </div>
    <div class="featured-visual"><div class="formula">α = r − βr<sub>m</sub><small>SIGNAL / NOISE</small></div></div>`;
  el.onclick = () => openArticle(post.slug);
}

function renderFilters() {
  const categories = ['全部', ...new Set(state.posts.map((post) => post.category))];
  document.querySelector('#filters').innerHTML = categories.map((category) => `
    <button type="button" class="${category === state.category ? 'active' : ''}" data-category="${escapeText(category)}">${escapeText(category)}</button>
  `).join('');
  document.querySelectorAll('#filters button').forEach((button) => {
    button.addEventListener('click', () => {
      state.category = button.dataset.category;
      renderFilters(); renderPosts();
    });
  });
}

function renderPosts() {
  const items = state.posts.filter((post) => !post.featured && (state.category === '全部' || post.category === state.category));
  document.querySelector('#post-count').textContent = `${items.length} 篇文章`;
  document.querySelector('#post-list').innerHTML = items.length ? items.map((post) => `
    <article class="post-row" tabindex="0" data-slug="${post.slug}">
      <span class="post-category">${escapeText(post.category)}</span>
      <div class="post-title"><h3>${escapeText(post.title)}</h3><p>${escapeText(post.excerpt)}</p></div>
      <time class="post-date">${dateLabel(post.published_at)}</time><span class="post-arrow">↗</span>
    </article>
  `).join('') : '<p class="empty-state">这个分类还没有文章。</p>';
  document.querySelectorAll('.post-row').forEach((row) => {
    const open = () => openArticle(row.dataset.slug);
    row.addEventListener('click', open);
    row.addEventListener('keydown', (event) => { if (event.key === 'Enter') open(); });
  });
}

async function openArticle(slug) {
  const dialog = document.querySelector('#article-dialog');
  const target = document.querySelector('#article-content');
  target.innerHTML = '<p class="empty-state">正在读取文章…</p>';
  if (!dialog.open) dialog.showModal();
  try {
    const post = await api(`/api/posts/${slug}`);
    target.innerHTML = `
      <div class="article-meta"><span>${escapeText(post.category)}</span><span>${dateLabel(post.published_at)}</span><span>${post.read_time} MIN READ</span></div>
      <h1>${escapeText(post.title)}</h1><p class="lead">${escapeText(post.excerpt)}</p>
      <div class="article-body">${post.content}</div>`;
    history.replaceState(null, '', `#post/${slug}`);
  } catch (error) {
    target.innerHTML = `<p class="empty-state">${escapeText(error.message)}</p>`;
  }
}

function initInteractions() {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

  const dialog = document.querySelector('#article-dialog');
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => history.replaceState(null, '', '#writing'));

  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  const form = document.querySelector('#contact-form');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    const status = document.querySelector('#form-status');
    const values = Object.fromEntries(new FormData(form));
    button.disabled = true; status.textContent = '正在发送…';
    try {
      const result = await api('/api/messages', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values)
      });
      status.textContent = result.message; form.reset();
    } catch (error) { status.textContent = error.message; }
    finally { button.disabled = false; }
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
}

async function init() {
  initInteractions();
  try {
    const [profile, posts] = await Promise.all([api('/api/profile'), api('/api/posts')]);
    renderProfile(profile); state.posts = posts.items;
    renderFeatured(state.posts.find((post) => post.featured)); renderFilters(); renderPosts();
    const match = location.hash.match(/^#post\/([a-z0-9-]+)$/);
    if (match) openArticle(match[1]);
  } catch (error) {
    document.querySelector('#post-list').innerHTML = `<p class="empty-state">${escapeText(error.message)}</p>`;
    document.querySelector('#post-count').textContent = '加载失败';
  }
}

init();

