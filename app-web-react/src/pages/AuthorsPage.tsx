import { useEffect, useState } from "react";
import axios from "axios";
import {
    Container,
    Button,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Typography,
    CircularProgress,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import type { Author } from "../model/Author.ts";
import { authorsUrl } from "../config";

export default function AuthorsPage() {
    const [authors, setAuthors] = useState<Author[]>([]);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const fetchAuthors = async () => {
        setLoading(true);
        try {
            const response = await axios.get<Author[]>(authorsUrl);
            setAuthors(response.data);
        } catch (error) {
            console.error("Error al obtener autores:", error);
            alert("No se pudieron cargar los datos");
        } finally {
            setLoading(false);
        }
    };

    const verAutor = (e: React.MouseEvent<HTMLAnchorElement>, id: number) => {
        e.preventDefault();
        navigate("/authors-detalle", { state: { id } });
    };

    useEffect(() => {
        fetchAuthors();
    }, []);

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h5" gutterBottom>
                Autores
            </Typography>

            <Button
                variant="contained"
                color="primary"
                onClick={fetchAuthors}
                disabled={loading}
            >
                {loading ? "Cargando..." : "Cargar datos"}
            </Button>

            {loading && <CircularProgress sx={{ ml: 2 }} />}

            <Table sx={{ mt: 3 }}>
                <TableHead>
                    <TableRow>
                        <TableCell>ID</TableCell>
                        <TableCell>Nombre</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {authors.map((author) => (
                        <TableRow key={author.id}>
                            <TableCell>
                                <a href="#" onClick={(e) => verAutor(e, author.id)}>
                                    {author.id}
                                </a>
                            </TableCell>
                            <TableCell>{author.name}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Container>
    );
}
