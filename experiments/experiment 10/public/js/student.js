const form = $('#form');
let editId = null, items = [];

async function load() {
  const roll = $('#roll').value.trim();
  if (!roll) return;
  $('#list').textContent = 'Loading...';
  try {
    items = await api('?rollNo=' + encodeURIComponent(roll));
    $('#list').innerHTML = items.map(c => card(c, c.status === 'Pending'
      ? `<button data-edit="${c._id}">Edit</button><button data-del="${c._id}">Cancel complaint</button>` : '')).join('')
      || '<p>No complaints found for this roll number.</p>';
  } catch (e) { $('#list').textContent = ''; message(e.message, true); }
}

form.onsubmit = async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  try {
    await api(editId ? '/' + editId : '', editId ? 'PUT' : 'POST', data);
    message('Complaint saved.');
    $('#roll').value = data.rollNo;
    form.reset();
    load();
  } catch (err) { message(err.message, true); }
};

form.onreset = () => { editId = null; $('#formTitle').textContent = 'New complaint'; };
$('#search').onsubmit = e => { e.preventDefault(); load(); };

$('#list').onclick = async e => {
  const { edit, del } = e.target.dataset;
  if (edit) {
    const c = items.find(i => i._id === edit);
    for (const f of form.elements) if (f.name) f.value = c[f.name];
    editId = edit;
    $('#formTitle').textContent = 'Edit complaint';
    form.scrollIntoView();
  }
  if (del && confirm('Cancel this complaint?')) {
    try { await api('/' + del, 'DELETE'); message('Complaint cancelled.'); load(); }
    catch (err) { message(err.message, true); }
  }
};
