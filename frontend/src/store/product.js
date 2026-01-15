import { create } from "zustand";

export const useProductStore = create((set) => ({
    products: [],
    setProducts: (products) => set({ products }),
    
    // Fonction pour créer un produit et l'envoyer au Backend
    createProduct: async (newProduct) => {
        // Validation basique
        if (!newProduct.name || !newProduct.image || !newProduct.price) {
            return { success: false, message: "Bitte füllen Sie alle Felder aus." };
        }

        // Appel API
        const res = await fetch("/api/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newProduct),
        });

        const data = await res.json();
        
        // Mise à jour de l'état global (on ajoute le nouveau produit à la liste existante)
        set((state) => ({ products: [...state.products, data.data] }));
        return { success: true, message: "Produkt erfolgreich erstellt !" };
    },

    fetchProducts: async () => {
        const res = await fetch("/api/products");
        const data = await res.json();
        set({ products: data.data });
    },

    deleteProduct: async (pid) => {
		const res = await fetch(`/api/products/${pid}`, { method: "DELETE" });
		const data = await res.json();
		if (!data.success) return { success: false, message: data.message };

		// Mise à jour immédiate de l'interface sans rechargement
		set((state) => ({ products: state.products.filter((p) => p._id !== pid) }));
		return { success: true, message: data.message };
	},


    updateProduct: async (pid, updatedProduct) => {
		const res = await fetch(`/api/products/${pid}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(updatedProduct),
		});
		const data = await res.json();
		if (!data.success) return { success: false, message: data.message };

		// On met à jour l'UI en remplaçant l'ancien produit par le nouveau dans le tableau immédiatement.
		set((state) => ({
			products: state.products.map((p) => (p._id === pid ? data.data : p)),
		}));
		return { success: true, message: "Produkt aktualisiert !" };
	},


}));