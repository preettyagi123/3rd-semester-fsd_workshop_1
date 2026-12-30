const NEXT = { Pending: 'In Progress', 'In Progress': 'Resolved' };

async function load() {
  try {
    const all = await api();
    $('#counts').innerHTML = ['Pending', 'In Progress', 'Resolved']
      .map(s => badge(s, ': ' + all.filter(c => c.status === s).length)).join(' ');
    const status = $('#status').value, category = $('#category').value;
    $('#list').innerHTML = all
      .filter(c => (!status || c.status === status) && (!category || c.category === category))
      .map(c => card(c, (NEXT[c.status] ? `<button data-id="${c._id}" data-next="${NEXT[c.status]}">Mark ${NEXT[c.status]}</button>` : '')
        + `<button data-del="${c._id}">Delete</button>`)).join('') || '<p>No complaints match these filters.</p>';
  } catch (e) { message(e.message, true); }
}

$('#status').onchange = $('#category').onchange = load;

$('#list').onclick = async e => {
  const { id, next, del } = e.target.dataset;
  try {
    if (next) await api(`/${id}/status`, 'PUT', { status: next });
    else if (del && confirm('Delete this complaint?')) await api('/' + del, 'DELETE');
    else return;
    message('Changes saved.');
    load();
  } catch (err) { message(err.message, true); }
};

$('#list').textContent = 'Loading...';
load();
