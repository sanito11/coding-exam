const pool = require('../db/index.js');

const getAllSupplies = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM supplies');

    if (rows.length === 0) {
      return res.status(200).json({ error: 'No supplies found!' });
    }

    return res.json({ data: rows });
  } catch (err) {
    next(err);
  }
};

const getSupplyById = async (req, res, next) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.execute('SELECT * FROM supplies WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Supply not found!' });
    }

    return res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

const createSupply = async (req, res, next) => {
  const { name, category, quantity = 0, low_stock_rule = 5 } = req.body;

  if (!name || !category) {
    return res.status(400).json({ error: 'Name and Category is required!' });
  }

  if (quantity < 0) {
    return res.status(400).json({ error: 'Quantity must be at least 0 or more!' });
  }

  try {
    const [result] = await pool.execute(
      'INSERT INTO supplies (name, category, quantity, low_stock_rule) VALUES (?, ?, ?, ?)',
      [name, category, quantity, low_stock_rule]
    );

    return res.status(201).json({
      message: 'Supply added successfully!',
      id: result.insertId,
      name,
      category,
      quantity,
      low_stock_rule,
    });
  } catch (err) {
    next(err);
  }
};

const editSupply = async (req, res, next) => {
  const { id } = req.params;
  const { name, category, quantity, low_stock_rule } = req.body;

  if (!name || !category) {
    return res.status(400).json({ error: 'Name and Category is required!' });
  }

  if (quantity === undefined || quantity < 0) {
    return res.status(400).json({ error: 'Quantity must be at least 0 or more!' });
  }

  try {
    const [result] = await pool.execute(
      'UPDATE supplies SET name = ?, category = ?, quantity = ?, low_stock_rule = COALESCE(?, low_stock_rule) WHERE id = ?',
      [name, category, quantity, low_stock_rule ?? null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Supply not found!' });
    }

    return res.status(200).json({
      message: 'Supply updated successfully!',
      id: Number(id),
      name,
      category,
      quantity,
      ...(low_stock_rule !== undefined && { low_stock_rule }),
    });
  } catch (err) {
    next(err);
  }
};

const deleteSupply = async (req, res, next) => {
  const { id } = req.params;

  try {
    const [result] = await pool.execute(
      'DELETE FROM supplies WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Supply not found!' });
    }

    return res.status(200).json({
      message: 'Supply deleted successfully!',
      id: Number(id),
    });
  } catch (err) {

    next(err);
  }
};

module.exports = {
  getAllSupplies,
  getSupplyById,
  createSupply,
  editSupply,
  deleteSupply,
};