const Complaint = require('../models/Complaint');
const FIELDS = ['studentName', 'rollNo', 'title', 'description', 'location', 'category'];
const NEXT = { Pending: 'In Progress', 'In Progress': 'Resolved' };

// Accept only these fields, so status cannot be set directly
const pick = body => Object.fromEntries(FIELDS.filter(f => body?.[f] !== undefined).map(f => [f, body[f]]));

async function find(req, res) {
  const c = await Complaint.findById(req.params.id);
  if (!c) res.status(404).json({ error: 'Complaint not found' });
  return c;
}

exports.create = async (req, res) => res.status(201).json(await Complaint.create(pick(req.body)));

exports.list = async (req, res) => {
  const filter = {};
  for (const k of ['status', 'category', 'rollNo']) if (req.query[k]) filter[k] = String(req.query[k]);
  res.json(await Complaint.find(filter).sort({ createdAt: -1 }));
};

exports.getOne = async (req, res) => {
  const c = await find(req, res);
  if (c) res.json(c);
};

exports.update = async (req, res) => {
  const c = await find(req, res);
  if (!c) return;
  if (c.status !== 'Pending') return res.status(409).json({ error: 'Only pending complaints can be edited' });
  c.set(pick(req.body));
  res.json(await c.save());
};

exports.updateStatus = async (req, res) => {
  const c = await find(req, res);
  if (!c) return;
  const next = NEXT[c.status];
  if (!next || req.body?.status !== next)
    return res.status(409).json({ error: next ? `Next status must be ${next}` : 'Already resolved' });
  c.status = next;
  if (next === 'Resolved') c.resolvedAt = new Date();
  res.json(await c.save());
};

exports.remove = async (req, res) => {
  const c = await find(req, res);
  if (!c) return;
  await c.deleteOne();
  res.json({ message: 'Complaint deleted' });
};
