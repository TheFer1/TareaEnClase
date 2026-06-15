import { useEffect, useState } from "react";
import {
  obtenerPosts,
  crearPost,
  eliminarPostApi
} from "../services/postService";

function usePosts() {
  const [posts, setPosts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    async function cargarPosts() {
      try {
        setCargando(true);
        setError(null);

        const datos = await obtenerPosts();

        const postsConAutor = datos.slice(0, 10).map((post) => ({
          ...post,
          author: "Desconocido"
        }));

        setPosts(postsConAutor);
      } catch (error) {
        setError("No se pudieron cargar las publicaciones.");
      } finally {
        setCargando(false);
      }
    }

    cargarPosts();
  }, []);


    async function eliminarPost(id) {
    // Actividad 3
    const confirmar = window.confirm(
      "¿Está seguro de eliminar esta publicación?"
    );

    if (!confirmar) {
      return;
    }

    try {
      await eliminarPostApi(id);

      setPosts((postsActuales) =>
        postsActuales.filter((post) => post.id !== id)
      );
    } catch (error) {
      setError("No se pudo eliminar la publicación.");
    }
  }

  async function agregarPost(titulo, contenido, autor) {
    // Actividad 4
    if (titulo.length < 5) {
      alert("El título debe tener mínimo 5 caracteres.");
      return;
    }

    if (contenido.length < 10) {
      alert("El contenido debe tener mínimo 10 caracteres.");
      return;
    }

    const nuevoPost = {
      title: titulo,
      body: contenido,
      author: autor,
      userId: 1
    };

    try {
      const postCreado = await crearPost(nuevoPost);

      setPosts((postsActuales) => [
        { ...postCreado, author: autor },
        ...postsActuales
      ]);
    } catch (error) {
      setError("No se pudo crear la publicación.");
    }
  }

  // Actividad 5
  const postsFiltrados = posts.filter((post) =>
    post.title.toLowerCase().includes(busqueda.toLowerCase())
  );

  return {
    posts,
    postsFiltrados,
    busqueda,
    setBusqueda,
    cargando,
    error,
    agregarPost,
    eliminarPost
  };
}

export default usePosts;