// Importamos React y los Hooks necesarios para manejar el estado y el ciclo de vida
import React, { useState, useEffect } from 'react';

function App() {
  // Estado para guardar la lista de usuarios (empieza como un array vacío)
  const [usuarios, setUsuarios] = useState([]);
  // Estado para controlar si la aplicación está cargando datos (empieza en verdadero)
  const [estado, setEstado] = useState(true);
  // Estado para guardar algún mensaje de error si algo sale mal (empieza vacío)
  const [error, setError] = useState("");
  // useEffect ejecuta el código de su interior solo una vez cuando el componente se monta
  useEffect(() => {
    // Definimos una función asíncrona para realizar la petición a la API
    const registroUsuarios = async () => {
      try {
        // Hacemos la petición HTTP a la URL de la API externa
        const respuesta = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        // Si la respuesta no es exitosa (ej. error 404 o 500), lanzamos un error
        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la información");
        }
        // Convertimos la respuesta cruda de la API a formato JSON
        const datos = await respuesta.json();
        
        // Guardamos los datos obtenidos en nuestro estado de usuarios
        setUsuarios(datos);
      } catch (err) {
        // Si ocurre un problema en el 'try', atrapamos el error y guardamos su mensaje
        setError(err.message);
      } finally {
        // Esto se ejecuta siempre al final, cambiando el estado de carga a falso
        setEstado(false);
      }
    };
    // Llamamos o ejecutamos la función que acabamos de crear
    registroUsuarios();
  }, []); // El array vacío asegura que este efecto corra una sola vez
  // Lo que retorna la función es lo que se presentara en la pantalla 
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" , textAlign:"center"}}>
      <h1>Consumo de API con Fetch en React</h1>
      {/* Si 'estado' es true, muestra en pantalla el texto de carga */}
      {estado && <p>Cargando usuarios...</p>}
      {/* Si hay un 'error', muestra el mensaje con letras rojas */}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {/* Si ya no está cargando y no hay error, renderiza la lista */}
      {!estado && !error && (
        <ul style={{listStyle:"none"}}>
          {/* Recorremos el array de usuarios y creamos un <li> por cada uno */}
          {usuarios.map((usuario) => (
            // 'key' ayuda a React a identificar de forma única cada elemento del DOM
            <li key={usuario.id}>
              <strong>{usuario.name}</strong> - {usuario.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default App;
