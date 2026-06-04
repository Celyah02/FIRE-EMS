const { Router } = require('express');
const { authenticate, requireRole, requireUuidParam } = require('@fems/shared');
const c = require('./controller');

const router = Router();

router.get('/notifications', authenticate, c.list);
router.patch('/notifications/:id/read', authenticate, requireUuidParam('id'), c.markRead);
router.post('/notifications/read-all', authenticate, c.markAllRead);
router.delete('/notifications/:id', authenticate, requireUuidParam('id'), c.remove);

// Admin broadcast / direct send.
router.post('/notifications', authenticate, requireRole('admin'), c.create);

module.exports = router;
