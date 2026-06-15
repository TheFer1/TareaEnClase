import { useState } from "react";
import usePosts from "../hooks/usePosts";

function GestorPosts() {
  const {
    posts,
    postsFiltrados,
    busqueda,
    setBusqueda,
    cargando,
    error,
    agregarPost,
    eliminarPost
  } = usePosts();

  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [autor, setAutor] = useState("");

  async function manejarEnvio(evento) {
    evento.preventDefault();

    if (
      titulo.trim() === "" ||
      contenido.trim() === "" ||
      autor.trim() === ""
    ) {
      alert("Debe completar todos los campos.");
      return;
    }

    await agregarPost(titulo, contenido, autor);

    setTitulo("");
    setContenido("");
    setAutor("");
  }

  if (cargando) {
    return (
      <section className="card">
        <p>Cargando publicaciones...</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Gestor de publicaciones</h2>

      {error && <p className="error">{error}</p>}

      {/* Actividad 5 */}
      <input
        type="text"
        placeholder="Buscar publicación..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* Actividad 1 */}
      <p>
        <strong>Total de publicaciones:</strong> {posts.length}
      </p>

      <form onSubmit={manejarEnvio} className="formulario">
        <label htmlFor="titulo">Título:</label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ingrese el título"
        />

        {/* Actividad 2 */}
        <label htmlFor="autor">Autor:</label>
        <input
          id="autor"
          type="text"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          placeholder="Ingrese el autor"
        />

        <label htmlFor="contenido">Contenido:</label>
        <textarea
          id="contenido"
          value={contenido}
          onChange={(e) => setContenido(e.target.value)}
          placeholder="Ingrese el contenido"
          rows="4"
        />

        <button type="submit">
          Crear publicación
        </button>
      </form>

      <hr />

      <h3>Publicaciones registradas</h3>

      {postsFiltrados.length === 0 ? (
        <p>No existen publicaciones.</p>
      ) : (
        <div className="lista-posts">
          {postsFiltrados.map((post) => (
            <article className="post" key={post.id}>
              <h4>{post.title}</h4>

              <p>{post.body}</p>

              <p>
                <strong>Autor:</strong>{" "}
                {post.author || "Desconocido"}
              </p>

              <button
                className="btn-eliminar"
                onClick={() => eliminarPost(post.id)}
              >
                Eliminar
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default GestorPosts;