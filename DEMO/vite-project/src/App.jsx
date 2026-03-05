import { useState } from "react";
import Home from "./home"
import Info from "./info"


function App() {

    const [miCiudad, setMiCiudad] = useState({})
    function buscarCiudad(){
      const climaCiudad = {
        ciudad: "ciudad de ejemplo",
        temperatura: 22,
        temperaturaSensible: 20,
        temperatinaMinima: 15,
        temperaturaMaxima: 28,
        humedad: 65,
        presion: 1013,
        velocidadViento: 12,
        direccionViento: "NE",
        descripcion: "Parcialmente nublado",
        precipitacion: 0,
        indiceUV: 6,
        visibilidad: 10,
        nubosidad: 40,
        probabilidadLluvia: 10
        };
        
        setMiCiudad(climaCiudad)
        
    }

  return (
    <>
        <Home buscarCiudad={buscarCiudad}/>
        <Info miCiudad={miCiudad}/>
    </>
  )
}

export default App
