import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB verbunden : ${conn.connection.host}`);
    } catch (error) {
        console.error(`Fehler : ${error.message}`);
        
        // Arrêter le processus avec un code d'erreur (1)
        process.exit(1); 
    }
};