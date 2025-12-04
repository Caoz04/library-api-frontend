import axios from "axios";

const API_URL = "http://localhost:8080/api/libros";

export const obtenerLibros = async () => {
    return await axios.get(API_URL);
};

export const crearLibro = async (libro) => {
    return await axios.post(API_URL, libro);
};

export const eliminarLibro = async (id) => {
    return await axios.delete(`${API_URL}/${id}`);
};

export const actualizarLibro = async (id, libro) => {
    return await axios.put(`${API_URL}/${id}`, libro);
};
