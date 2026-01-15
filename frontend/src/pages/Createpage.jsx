
import { Box, Button, Container, Heading, Input, useColorModeValue, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import { useProductStore } from "../store/product";


const Createpage = () => {

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

  const toast = useToast(); // Hook Chakra UI pour les notifications
  const { createProduct } = useProductStore(); // Extraction de la fonction du Store

  const handleAddProduct = async () => {
    const { success, message } = await createProduct(newProduct);
    
        // Affichage du Toast
        toast({
            title: success ? "Erfolg" : "Fehler",
            description: message,
            status: success ? "success" : "error",
            duration: 5000,
            isClosable: true,
        });

        if (success) {
            // Réinitialisation du formulaire
            setNewProduct({ name: "", price: "", image: "" });
        }
    };

    // ... reste du code UI (Input, Button)


  return (
    <Container maxW={"container.sm"}>
      <VStack spacing={8}>
        <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
          Neues Produkt erstellen
        </Heading>

        <Box w={"full"} bg={useColorModeValue("white", "gray.800")} p={6} rounded={"lg"} shadow={"md"}>
          <VStack spacing={4}>
            <Input
              placeholder='Produktname'
              name='name'
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            />
            <Input
              placeholder='Preis'
              name='price'
              type='number'
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            />
            <Input
              placeholder="Bild-URL"
              name='image'
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
            />
            <Button colorScheme='blue' onClick={handleAddProduct} w='full'>
              Produkt hinzufügen
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};




export default Createpage;