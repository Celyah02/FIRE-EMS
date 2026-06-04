const { Router } = require('express');
const { authenticate, requireRole, requireUuidParam } = require('@fems/shared');
const c = require('./controller');

const router = Router();

// Any authenticated user can read.
router.get('/extinguishers', authenticate, c.list);
router.get('/extinguishers/:id', authenticate, requireUuidParam('id'), c.getById);

// Admin + inspector can create / update.
router.post('/extinguishers', authenticate, requireRole('admin', 'inspector'), c.create);
router.patch('/extinguishers/:id', authenticate, requireRole('admin', 'inspector'), requireUuidParam('id'), c.update);

// Only admin can delete.
router.delete('/extinguishers/:id', authenticate, requireRole('admin'), requireUuidParam('id'), c.remove);

module.exports = router;
