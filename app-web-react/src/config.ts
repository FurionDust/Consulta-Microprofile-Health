export const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost";

export const booksUrl = `${API_BASE_URL}/books`;
export const authorsUrl = `${API_BASE_URL}/authors`;
export const customersUrl = `${API_BASE_URL}/customers`;
