import Product from '../models/productModel.js';
 export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
 };
 export const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      where: { id: req.params.id }
    });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
 };
 export const createProduct = async (req, res) => {
  try {
    await Product.create(req.body);
    res.json({ message: 'Product Created' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
 };
 export const updateProduct = async (req, res) => {
  try {
    await Product.update(req.body, {
      where: { id: req.params.id }
    });
    res.json({ message: 'Product Updated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
 };
 export const deleteProduct = async (req, res) => {
  try {
    await Product.destroy({
      where: { id: req.params.id }
    });
    res.json({ message: 'Product Deleted' });
  } catch (error) {
res.status(500).json({ message: error.message });
 }
 };