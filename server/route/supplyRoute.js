const express = require('express');
const {
  getAllSupplies,
  getSupplyById,
  createSupply,
  editSupply,
  deleteSupply
} = require('../controller/supplyController');

const router = express.Router();

router.get('/', getAllSupplies);
router.get('/:id', getSupplyById);
router.post('/', createSupply);
router.put('/:id', editSupply);
router.delete('/:id', deleteSupply);

module.exports = router;