const express = require('express');
const { createComplaint, getComplaints, getComplaintById, updateComplaint, deleteComplaint, getPublicSummary } = require('../controllers/complaintController');
const { adminLogin, requireAdmin } = require('../controllers/authController');

const router = express.Router();

router.post('/complaints', createComplaint);
router.get('/complaints', requireAdmin, getComplaints);
router.get('/complaints/:id', getComplaintById);
router.patch('/complaints/:id', requireAdmin, updateComplaint);
router.delete('/complaints/:id', requireAdmin, deleteComplaint);
router.get('/public/summary', getPublicSummary);

router.post('/admin/login', adminLogin);
router.get('/admin/stats', requireAdmin, getComplaints);

module.exports = router;
