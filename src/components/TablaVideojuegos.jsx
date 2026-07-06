import "./TablaVideojuegos.css";
import { useNavigate } from "react-router-dom";

function TablaVideojuegos({ videojuegos, onEliminar }) {
  const navigate = useNavigate();

  return (
    <div className="pantalla">
      <div className="titulo">
        <h1>VIDEOJUEGOS</h1>
        <p>CATÁLOGO DE VIDEOJUEGOS</p>
      </div>

      <div className="tabla-container">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Género</th>
              <th>Plataforma</th>
              <th>Año</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Progreso</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {videojuegos.map((vdj) => (
              <tr key={vdj.id}>
                <td>{vdj.titulo}</td>

                <td>{vdj.genero}</td>

                <td>{vdj.plataforma}</td>

                <td>{vdj.lanzamiento}</td>

                <td>${Number(vdj.precio).toFixed(2)}</td>

                <td>
                  <span
                    className={
                      vdj.disponible
                        ? "estado on"
                        : "estado off"
                    }
                  >
                    {vdj.disponible
                      ? "DISPONIBLE"
                      : "NO DISPONIBLE"}
                  </span>
                </td>

                <td>
                  <div>{vdj.progreso}%</div>

                  <progress
                    value={vdj.progreso}
                    max="100"
                  />
                </td>

                <td>
                  <button
                    onClick={() => onEliminar(vdj.id)}
                  >
                    Eliminar
                  </button>

                  <button
                    onClick={() =>
                      navigate("/nuevo", {
                        state: vdj,
                      })
                    }
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablaVideojuegos;