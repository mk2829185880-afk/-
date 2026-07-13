const express = require("express");
const ProductRouter = express.Router();
const multer = require("multer");
const upload = multer({ dest: "public/productuploads/" });
const ProductController = require("../../controllers/admin/ProductController");
ProductRouter.post(
  "/adminapi/product/list",
  upload.single("file"),
  ProductController.addProduct,
);
ProductRouter.get("/adminapi/product/list", ProductController.getProduct);
ProductRouter.delete(
  "/adminapi/product/list/:id",
  ProductController.deleteProduct,
);
ProductRouter.post(
  "/adminapi/product/list/:id",
  upload.single("file"),
  ProductController.updateProduct,
);
module.exports = ProductRouter;
