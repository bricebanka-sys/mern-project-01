import mongoose from 'mongoose';

// Définition de la structure d'un produit
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    }
}, {
    // Génère automatiquement les champs createdAt et updatedAt
    timestamps: true 
});

// Création du modèle
// Note : Mongoose transformera 'Product' en 'products' (minuscule + pluriel) dans la BDD
const Product = mongoose.model('Product', productSchema);

export default Product;