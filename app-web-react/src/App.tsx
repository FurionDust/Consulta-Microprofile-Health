import { Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar";
import Home from "./pages/Home";

import BooksPage from "./pages/BooksPage";
import BooksDetallePage from "./pages/BooksDetallePage";

import AuthorsPage from "./pages/AuthorsPage";
import AuthorsDetallePage from "./pages/AuthorsDetallePage";

import CustomersPage from "./pages/CustomersPage";

function App() {
    return (
        <>
            <NavBar />

            <Routes>
                {/* Home */}
                <Route path="/" element={<Home />} />

                {/* Books */}
                <Route path="/books" element={<BooksPage />} />
                <Route path="/books-detalle" element={<BooksDetallePage />} />

                {/* Authors */}
                <Route path="/authors" element={<AuthorsPage />} />
                <Route path="/authors-detalle" element={<AuthorsDetallePage />} />

                {/* Customers */}
                <Route path="/customers" element={<CustomersPage />} />
            </Routes>
        </>
    );
}

export default App;
