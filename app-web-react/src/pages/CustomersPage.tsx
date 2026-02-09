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

import type { Customer } from "../model/Customer.ts";
import { customersUrl } from "../config";

export default function CustomersPage() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchCustomers = async () => {
        setLoading(true);
        try {
            const response = await axios.get<Customer[]>(customersUrl);
            setCustomers(response.data);
        } catch (error) {
            console.error("Error al obtener customers:", error);
            alert("No se pudieron cargar los datos");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h5" gutterBottom>
                Customers
            </Typography>

            <Button
                variant="contained"
                color="primary"
                onClick={fetchCustomers}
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
                        <TableCell>Email</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {customers.map((c) => (
                        <TableRow key={c.id}>
                            <TableCell>{c.id}</TableCell>
                            <TableCell>{c.name}</TableCell>
                            <TableCell>{c.email}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Container>
    );
}
