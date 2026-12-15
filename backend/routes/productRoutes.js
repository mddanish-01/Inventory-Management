const express = require("express");
const router = express.Router();

const Product = require("../models/product");

router.post("/", async (req,res) => {
    try {
        const product = new Product(req.body);

        const savedProduct = await product.save();

        res.status(201).json({
            message: "Product created successfully",
            product: savedProduct
        });
    } catch (error) {
        res.status(500).json({
            message: "Error creating product",
            error: error.message
        });
    }
});

router.get("/", async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            message: "Products fetched successfully",
            products: products
        });
    } catch(error) {
        res.send(500).json({
            message: "Error fetching products",
            error: error.message
        });
    }
});

router.put("/:id", async(req,res) => {
    try{
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,{
                new:true,
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch(error){
        res.status(500).json({
            message: "Error updating product",
            error: error.message
        });
    }
});

router.delete("/:id", async(req,res) => {
    try{
        const deletedProduct = await Product.findByIdAndDelete(
            req.params.id,
        );

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product: deletedProduct
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting product",
            error: error.message
        });
    }
});

module.exports = router;