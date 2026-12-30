const router = require('express').Router();
const c = require('../controllers/complaintController');

router.route('/').get(c.list).post(c.create);
router.route('/:id').get(c.getOne).put(c.update).delete(c.remove);
router.put('/:id/status', c.updateStatus);

module.exports = router;
