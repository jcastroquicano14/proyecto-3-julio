import { useEffect, useState } from "react";
import Appointmnent from "../../components/Turno/Appointment";
import axios from "axios";

function MisTurnos(){

    const [myApp, setMyApp] = useState([]);

    useEffect(() => {
        
        axios.get("http://localhost:3000/appointments/")
        .then((info) => {
            setMyApp(info.data.data);
        })
        .catch(err => 
            console.log(err))
    }, [])

    return (
        <div>  
            <div style={{display: "flex", justifyContent: "center", alignItems: "center"}}>

            <h1> Mis Turnos </h1>
            </div>
            
                <div style={{display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column"}}>

                    {myApp && myApp.length > 0 ? (
                            myApp.map((turno) => 
                                <Appointmnent key={turno.id} id={turno.id} date={turno.date} time={turno.time} status={turno.status} />
                            )
                        ) : (
                            <h1>No tienes turnos agendados</h1>
                        )
                    }
                </div>
            
        </div>
    )
}

export default MisTurnos;