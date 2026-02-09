const express = require('express');
const router = express.Router();
const {
    getInvoices,
    getInvoiceById,
    createInvoice,
    updateInvoice,
    deleteInvoice,
    getNextInvoiceNumber,
} = require('../controllers/invoiceController');

const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
    .get(getInvoices)
    .post(createInvoice);

router.get('/next-number', getNextInvoiceNumber);

router.route('/:id')
    .get(getInvoiceById)
    .put(updateInvoice)
    .delete(deleteInvoice);

module.exports = router;
