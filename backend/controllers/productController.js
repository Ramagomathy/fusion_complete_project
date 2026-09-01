import productModel from "../models/productModel.js";
import fs from 'fs';

// Add product item
const addProduct = async (req, res) => {
    let image_filename = `${req.file.filename}`;
    const product = new productModel({
        name: req.body.name,
        description: req.body.description,
        category: req.body.category,
        image: image_filename
    });
    try {
        await product.save();
        res.json({ success: true, message: "Product Added" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

// All Product List
const listProduct = async (req, res) => {
    try {
        const products = await productModel.find({ enabled: true });
        res.json({ success: true, data: products });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

// List All Products Including Disabled
const listAllProducts = async (req, res) => {
    try {
        const products = await productModel.find();
        res.json({ success: true, data: products });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

// Enhanced List Products
const listProducts = async (req, res) => {
    try {
        const products = await productModel.find({ enabled: true });
        const uniqueInterests = [...new Set(products.map(product => product.description))];
        const uniqueDepartments = [...new Set(products.map(product => product.category))];
        const productsByDepartment = uniqueDepartments.map(department => {
            return {
                department,
                products: products.filter(product => product.category === department)
            };
        });
        res.json({ success: true, data: products, interests: uniqueInterests, departments: productsByDepartment });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

const editProduct = async (req, res) => {
    try {
        const product = await productModel.findById(req.body.id);
        if (!product) {
            return res.json({ success: false, message: "Product not found" });
        }

        if (req.file) {
            // Delete the old image if it exists
            if (product.image) {
                fs.unlink(`uploads/${product.image}`, (err) => {
                    if (err) console.log('Failed to delete old image:', err);
                });
            }
            product.image = req.file.filename;
        }

        product.name = req.body.name || product.name;
        product.description = req.body.description || product.description;
        product.category = req.body.category || product.category;

        await product.save();
        res.json({ success: true, message: "Product Updated" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};


const toggleProduct = async (req, res) => {
    try {
        const product = await productModel.findById(req.body.id);
        if (!product) {
            return res.json({ success: false, message: "Product not found" });
        }

        product.enabled = !product.enabled;
        await product.save();
        res.json({ success: true, message: `Product ${product.enabled ? 'Enabled' : 'Disabled'}` });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

export { addProduct, listProduct, listAllProducts, listProducts, editProduct, toggleProduct };
