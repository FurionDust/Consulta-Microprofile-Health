import { useEffect, useState } from "react";
import axios from "axios";
import {
    Container,
    Button,
    Box,
    Typography,
    TextField,
    Stack,
} from "@mui/material";

import { useLocation, useNavigate } from "react-router-dom";

import type { Author } from "../model/Author.ts";
import { authorsUrl } from "../config";

export default function AuthorsDetallePage() {
    const location = useLocation();
    const navigate = useNavigate();

    const id = Number(location.state?.id || 0);

    const authorInicial: Author = {
        id: 0,
        name: "",
    };

    const [author, setAuthor] = useState<Author>(authorInicial);

    const fetchAuthor = async () => {
        try {
            const response = await axios.get<Author>(`${authorsUrl}/${id}`);
            setAuthor(response.data);
        } catch (error) {
            console.error("Error al obtener el autor:", error);
            alert("No se pudieron cargar los datos");
        }
    };

    useEffect(() => {
        if (!id) {
            alert("No se recibió el ID del autor");
            navigate("/authors");
            return;
        }
        fetchAuthor();
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAuthor({ ...author, [e.target.name]: e.target.value } as Author);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        axios
            .put(`${authorsUrl}/${id}`, author)
            .then(() => {
                alert("ok");
            })
            .catch((err) => {
                console.error(err);
                alert("Error al guardar");
            });
    };

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h6">Detalle autor: {id}</Typography>

            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ width: "100%", maxWidth: 600, mx: "left", mt: 4 }}
            >
                <Typography variant="h6" sx={{ mb: 2 }}>
                    Autor
                </Typography>

                <TextField
                    label="ID"
                    name="id"
                    value={author.id}
                    fullWidth
                    margin="normal"
                    disabled
                />

                <TextField
                    label="Nombre"
                    name="name"
                    value={author.name}
                    onChange={handleChange}
                    fullWidth
                    required
                    margin="normal"
                />

                <Stack spacing={2} direction="row">
                    <Button type="submit" variant="contained">
                        Guardar
                    </Button>
                    <Button onClick={() => navigate("/authors")} variant="outlined">
                        Regresar
                    </Button>
                </Stack>
            </Box>
        </Container>
    );
}
