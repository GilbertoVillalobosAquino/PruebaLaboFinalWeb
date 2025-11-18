import express from 'express';
import controllers from '../controllers/index.js';
import verifyToken from '../middlewares/verifyToken.js';

const router = express.Router();

router.get('/', controllers.displayHome);
router.post('/signin', controllers.signin);
router.get('/users', verifyToken, controllers.getUsers);
router.get('/users/:id', verifyToken, controllers.getUserById);
router.get('/api/customers', verifyToken, controllers.getCustomers);
router.get('/api/sales', verifyToken, controllers.getSales);
router.post('/api/sales', verifyToken, controllers.createSale);
router.get('/api/sales-with-customers', verifyToken, controllers.getSalesWithCustomers);
router.get('/api/sales/report', verifyToken, controllers.getSalesByCustomer);
router.post('/users', controllers.createUser);
router.put('/users/:id', verifyToken, controllers.updateUser);
router.delete('/users/:id', verifyToken, controllers.deleteUser);
router.get('/customers/search/', verifyToken, controllers.searchCustomersByCode);


export default router;