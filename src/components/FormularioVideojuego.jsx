import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function FormularioVideojuego({ agregarVideojuego, editarVideojuego }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Si vienen datos desde la tabla significa que estamos editando
  const videojuegoEditar = location.state;

  const [videojuego, setVideojuego] = useState(
    videojuegoEditar || {
      titulo: "",
      genero: "Acción",
      plataforma: "PC",
      lanzamiento: new Date().getFullYear(),
      precio: "",
      disponible: true,
      progreso: 0,
    },
  );

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;

    setVideojuego({
      ...videojuego,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const guardar = (e) => {
    e.preventDefault();

    const juego = {
      ...videojuego,
      lanzamiento: Number(videojuego.lanzamiento),
      precio: Number(videojuego.precio),
      progreso: Number(videojuego.progreso),
    };

    if (videojuegoEditar) {
      editarVideojuego(juego);
    } else {
      agregarVideojuego(juego);
    }

    navigate("/");
  };

  return (
    <div className="pantalla">
      <div className="titulo">
        <h1>{videojuegoEditar ? "EDITAR VIDEOJUEGO" : "NUEVO VIDEOJUEGO"}</h1>
      </div>

      <form
        onSubmit={guardar}
        style={{
          maxWidth: "700px",
          margin: "30px auto",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <label>Título</label>

        <input
          type="text"
          name="titulo"
          value={videojuego.titulo}
          onChange={manejarCambio}
          required
        />

        <label>Género</label>

        <select
          name="genero"
          value={videojuego.genero}
          onChange={manejarCambio}
        >
          <option>Acción</option>
          <option>Aventura</option>
          <option>RPG</option>
          <option>Sandbox</option>
          <option>Metroidvania</option>
          <option>Deportes</option>
          <option>Simulación</option>
          <option>Terror</option>
        </select>

        <label>Plataforma</label>

        <select
          name="plataforma"
          value={videojuego.plataforma}
          onChange={manejarCambio}
        >
          <option>PC</option>
          <option>PlayStation 5</option>
          <option>PlayStation 4</option>
          <option>Xbox Series X</option>
          <option>Nintendo Switch</option>
          <option>Multiplataforma</option>
        </select>

        <label>Año de lanzamiento</label>

        <input
          type="number"
          name="lanzamiento"
          value={videojuego.lanzamiento}
          onChange={manejarCambio}
          required
        />

        <label>Precio</label>

        <input
          type="number"
          step="0.01"
          name="precio"
          value={videojuego.precio}
          onChange={manejarCambio}
          required
        />

        <label>Progreso (%)</label>

        <input
          type="range"
          name="progreso"
          min="0"
          max="100"
          value={videojuego.progreso}
          onChange={manejarCambio}
        />

        <strong>{videojuego.progreso}%</strong>

        <label>
          <input
            type="checkbox"
            name="disponible"
            checked={videojuego.disponible}
            onChange={manejarCambio}
          />
          Disponible
        </label>

        <button type="submit">
          {videojuegoEditar ? "Actualizar" : "Guardar"}
        </button>
      </form>
    </div>
  );
}

export default FormularioVideojuego;
