import { useEffect, useState } from "react";
import {
  obtenerLibros,
  crearLibro,
  eliminarLibro,
  actualizarLibro
} from "./api/librosApi";

function App() {
  const [libros, setLibros] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [paginas, setPaginas] = useState("");
  const [editando, setEditando] = useState(null);

  const cargarLibros = async () => {
    const respuesta = await obtenerLibros();
    setLibros(respuesta.data);
  };

  useEffect(() => {
    cargarLibros();
  }, []);

  const handleCrear = async (e) => {
    e.preventDefault();

    const libro = { titulo, autor, paginas };
    await crearLibro(libro);

    setTitulo("");
    setAutor("");
    setPaginas("");

    cargarLibros();
  };

  const handleEliminar = async (id) => {
    await eliminarLibro(id);
    cargarLibros();
  };

  const handleEditar = (libro) => {
    setEditando(libro.id);
    setTitulo(libro.titulo);
    setAutor(libro.autor);
    setPaginas(libro.paginas);
  };

  const handleActualizar = async (e) => {
    e.preventDefault();

    const libro = { titulo, autor, paginas };
    await actualizarLibro(editando, libro);

    setEditando(null);
    setTitulo("");
    setAutor("");
    setPaginas("");

    cargarLibros();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>📚 Biblioteca React + Spring Boot</h1>

      <form onSubmit={editando ? handleActualizar : handleCrear}>
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Autor"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Páginas"
          value={paginas}
          onChange={(e) => setPaginas(e.target.value)}
          required
        />

        <button type="submit">
          {editando ? "Actualizar libro" : "Agregar libro"}
        </button>
      </form>

      <hr />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Páginas</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {libros.map((libro) => (
            <tr key={libro.id}>
              <td>{libro.titulo}</td>
              <td>{libro.autor}</td>
              <td>{libro.paginas}</td>
              <td>
                <button onClick={() => handleEditar(libro)}>Editar</button>
                <button onClick={() => handleEliminar(libro.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
