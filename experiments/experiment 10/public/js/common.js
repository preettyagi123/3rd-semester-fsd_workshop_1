const $ = s => document.querySelector(s);
// Escape user text so it cannot run as HTML
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const when = d => new Date(d).toLocaleString();

async function api(path = '', method = 'GET', body) {
  const res = await fetch('/api/complaints' + path, {
    method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

function message(text, isError) {
  $('#msg').textContent = text;
  $('#msg').className = isError ? 'error' : 'success';
}

const badge = (s, extra = '') => `<span class="badge ${s.replace(' ', '')}">${s}${extra}</span>`;

const card = (c, buttons) => `<article class="card">
  <h3>${esc(c.title)} ${badge(c.status)}</h3>
  <p>${esc(c.description)}</p>
  <small>${esc(c.category)}, ${esc(c.location)}<br>${esc(c.studentName)} (${esc(c.rollNo)}), ${when(c.createdAt)}
  ${c.resolvedAt ? '<br>Resolved ' + when(c.resolvedAt) : ''}</small>
  <div>${buttons}</div>
</article>`;
