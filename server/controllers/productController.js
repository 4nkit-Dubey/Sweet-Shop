import uploadOnCloudinary from "../configs/cloudinary.js";
import Product from "../models/productModel.js";
import logger from "../utils/logger.js";
import { getOptionPrices } from "../utils/productPricing.js";

export const addProduct = async (req, res) => {
  try {
    let { name, description, price, sellingType, category, subCategory, quantity, bestSeller } = req.body;
    const imageFields = ["image1", "image2", "image3", "image4"];

    if (imageFields.some((field) => !req.files?.[field]?.[0])) {
      return res.status(400).json({ message: "All four product images are required" });
    }

    if (!name?.trim() || !description?.trim() || !category || !subCategory) {
      return res.status(400).json({ message: "Product details are incomplete" });
    }

    const parsedPrice = Number(price);
    if (!Number.isSafeInteger(parsedPrice) || parsedPrice <= 0) {
      return res.status(400).json({ message: "Price must be a whole number greater than zero" });
    }

    let parsedQuantity;
    try {
      parsedQuantity = JSON.parse(quantity);
    } catch {
      return res.status(400).json({ message: "Quantity must be a JSON array of sizes" });
    }

    if (!Array.isArray(parsedQuantity) || parsedQuantity.length === 0 || parsedQuantity.some((item) => typeof item !== "string" || !item.trim())) {
      return res.status(400).json({ message: "Select at least one valid product quantity" });
    }

    let prices;
    try {
      prices = getOptionPrices(sellingType, parsedPrice, parsedQuantity);
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }

    const [image1, image2, image3, image4] = await Promise.all(
      imageFields.map((field) => uploadOnCloudinary(req.files[field][0].path)),
    );

    let productData = {
      name,
      description,
      price: Math.min(...prices.map((option) => option.price)),
      basePrice: parsedPrice,
      sellingType,
      prices,
      category,
      subCategory,
      quantity: parsedQuantity,
      bestSeller: bestSeller === "true" ? true : false,
      date: Date.now(),
      image1,
      image2,
      image3,
      image4
    }

    const product = await Product.create(productData);
    return res.status(201).json({
      message: "Product added successfully",
      product
    });
  } catch (error) {
    logger.error("Error adding product:", error);
    return res.status(500).json({
      message: "Error adding product",
      error: error.message
    });
  }
}

export const listProduct = async (req, res) => {
  try {
    const product = await Product.find({});
    return res.status(200).json({
      product
    })
  } catch (error) {
    logger.log("ListProduct error")
    return res.status(500).json({
      message : `ListProduct error ${error}`
    })
  }
}


export const removeProduct = async(req, res) =>{
  try {
    let {id} = req.params;
    const product = await Product.findByIdAndDelete(id)
    return res.status(200).json(product)
  } catch (error) {
    logger.log(error);
    return res.status(500).json({
      message : `Remove Product error ${error}`
    })
  }
}
