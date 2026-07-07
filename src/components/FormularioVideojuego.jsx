import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./FormularioVideojuego.css";

function FormularioVideojuego({ agregarVideojuego, editarVideojuego }) {
  const location = useLocation();
  const navigate = useNavigate();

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

      fechaLanzamiento: "",
      sinopsis: "",
      calificacion: "",
    },
  );
  const [errores, setErrores] = useState({});

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;

    setVideojuego({
      ...videojuego,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validarFormulario = () => {
    let erroresActivos = {};

    // Título
    if (videojuego.titulo.trim() === "") {
      erroresActivos.titulo = "Ingrese un título.";
    }

    // Fecha
    const hoy = new Date().toISOString().split("T")[0];

    if (videojuego.fechaLanzamiento && videojuego.fechaLanzamiento > hoy) {
      erroresActivos.fechaLanzamiento = "La fecha no puede ser futura.";
    }

    // Sinopsis
    if (videojuego.sinopsis.trim().length < 10) {
      erroresActivos.sinopsis = "La sinopsis debe tener mínimo 10 caracteres.";
    }

    if (videojuego.sinopsis.length > 250) {
      erroresActivos.sinopsis =
        "La sinopsis no puede superar los 250 caracteres.";
    }

    // Calificación
    if (videojuego.calificacion < 1 || videojuego.calificacion > 100) {
      erroresActivos.calificacion = "La calificación debe estar entre 1 y 100.";
    }

    if (videojuego.precio === "" || videojuego.precio <= 0) {
      erroresActivos.precio = "Ingrese un precio válido.";
    }

    return erroresActivos;
  };

  const guardar = (e) => {
    e.preventDefault();

    const erroresActivos = validarFormulario();

    if (Object.keys(erroresActivos).length > 0) {
      setErrores(erroresActivos);
      return;
    }

    setErrores({});

    const juego = {
      ...videojuego,
      lanzamiento: Number(videojuego.lanzamiento),
      precio: Number(videojuego.precio),
      progreso: Number(videojuego.progreso),
      calificacion: Number(videojuego.calificacion),
    };

    if (videojuegoEditar) {
      editarVideojuego(juego);
    } else {
      agregarVideojuego(juego);
    }

    navigate("/");
  };

  return (
    <div className="formulario-container">
      <div className="titulo">
        <h1>{videojuegoEditar ? "EDITAR VIDEOJUEGO" : "NUEVO VIDEOJUEGO"}</h1>
      </div>

      <form className="formulario" onSubmit={guardar}>
        <label>Título</label>

        <input
          type="text"
          name="titulo"
          value={videojuego.titulo}
          onChange={manejarCambio}
        />

        {errores.titulo && (
          <span className="error-mensaje">{errores.titulo}</span>
        )}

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
        />

        <label>Precio</label>

        <input
          type="number"
          step="0.01"
          name="precio"
          value={videojuego.precio}
          onChange={manejarCambio}
        />

        {errores.precio && (
          <span className="error-mensaje">{errores.precio}</span>
        )}
        <label>Fecha de lanzamiento</label>

        <input
          type="date"
          name="fechaLanzamiento"
          value={videojuego.fechaLanzamiento}
          onChange={manejarCambio}
        />
        {errores.fechaLanzamiento && (
          <span className="error-mensaje">{errores.fechaLanzamiento}</span>
        )}

        <label>Sinopsis</label>

        <textarea
          name="sinopsis"
          rows="4"
          value={videojuego.sinopsis}
          onChange={manejarCambio}
        />
        {errores.sinopsis && (
          <span className="error-mensaje">{errores.sinopsis}</span>
        )}

        <label>Calificación</label>

        <input
          type="number"
          name="calificacion"
          min="1"
          max="100"
          value={videojuego.calificacion}
          onChange={manejarCambio}
        />
        {errores.calificacion && (
          <span className="error-mensaje">{errores.calificacion}</span>
        )}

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

        <label className="checkbox">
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
