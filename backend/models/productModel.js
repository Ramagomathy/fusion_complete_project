import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    enabled: { type: Boolean, default: true }
});

const productModel =mongoose.models.user||mongoose.model("product",productSchema);

export default productModel;
