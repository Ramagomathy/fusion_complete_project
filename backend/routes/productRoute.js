import express from "express";
import multer from "multer";
import { addProduct, listProduct, listAllProducts, listProducts, editProduct, toggleProduct } from "../controllers/productController.js";

const router=express.Router();

//image storage engine
const storage=multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})
const upload=multer({storage:storage})


router.post("/add",upload.single("image"),addProduct)
router.get("/list", listProduct);
router.get("/complete", listAllProducts);
router.get("/get", listProducts);  // New endpoint
router.put("/edit", upload.single("image"), editProduct);
router.put("/toggle", toggleProduct);

export default router;
