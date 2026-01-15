import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import path from 'path';
import productRoutes from './routes/product.route.js';

//XwoGr2WEY40QzfFA

// Configuration des variables d'environnement
dotenv.config();

const __dirname = path.resolve();

const app = express();

app.use(express.json());


// Utilisation des routes avec un préfixe commun
app.use("/api/products", productRoutes);

if (process.env.NODE_ENV === "production") {
    // Définir le dossier 'dist' du frontend comme dossier statique
    app.use(express.static(path.join(__dirname, "/frontend/dist")));

    // Pour toute route non-API, renvoyer l'index.html de React
    app.get("*", (req, res) => {
        res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
    });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    // Connexion à la base de données au démarrage
    connectDB();
    console.log(`Server läuft auf http://localhost:${PORT}`);
});