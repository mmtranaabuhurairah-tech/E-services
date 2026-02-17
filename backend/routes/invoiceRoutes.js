const express = require('express');
const router = express.Router();
const {
    getInvoices,
    getInvoiceById,
    createInvoice,
    updateInvoice,
    deleteInvoice,
    getNextInvoiceNumber,
    sendDocumentEmail,
    approvePublicDocument
} = require('../controllers/invoiceController');

const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/public/approve/:id', approvePublicDocument);

router.use(protect);

router.route('/')
    .get(getInvoices)
    .post(createInvoice);

router.get('/next-number', getNextInvoiceNumber);

router.post('/:id/send-email', sendDocumentEmail);

router.route('/:id')
    .get(getInvoiceById)
    .put(updateInvoice)
    .delete(deleteInvoice);

module.exports = router;
