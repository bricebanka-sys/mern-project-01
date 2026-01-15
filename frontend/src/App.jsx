

import { Box, useColorModeValue } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/Homepage";
import CreatePage from "./pages/Createpage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";



function App() {
  return (
    /* Box est l'équivalent d'une div Chakra avec des super-pouvoirs */
    <Box
      display="flex"
      flexDirection="column"
      minH={"100vh"}
      bg={useColorModeValue("gray.100", "gray.900")}
    >
      <Navbar />

      {/* main prend l'espace restant pour pousser le footer en bas */}
      <Box as="main" flex="1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
        </Routes>
      </Box>

      <Footer
        companyName="Mesmin Vision Digital Services"
        links={[
          { label: "Datenschutzerklärung", href: "/privacy" },
          { label: "Allgemeine Geschäftsbedingungen", href: "/terms" },
        ]}
      />
    </Box>
  );
}

export default App;