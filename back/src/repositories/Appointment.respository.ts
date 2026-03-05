import { AppDataSource } from "../config/data-source";
import { Appointment } from "../entities/Appointment.entity";
import { Status } from "../interfaces/Appointment.interface";

export const AppointmentModel = AppDataSource.getRepository(Appointment).extend({


        validateAppointment: function(date: Date, time: string){
            const [hours, minutes] = time.split(":").map(Number)
            const appoinmentDate = new Date(date)
            appoinmentDate.setHours(hours,minutes,0)

            const appoinmentDateInPeru = new Date(appoinmentDate.getTime() - 5 * 60 * 60 * 1000)
            const nowInPeru = new Date(new Date().getTime() - 5 * 60 * 60 * 1000)

            const dayOfWeek = appoinmentDateInPeru.getUTCDay()

            if(appoinmentDateInPeru < nowInPeru) throw Error("No se pueden generar citas para fechas pasadas")
            if(dayOfWeek === 5 || dayOfWeek ===6) throw Error("No se pueden agendar citas los fines de semana")
            if(hours < 8 || hours > 17) throw Error("No se pueden agendar citas antes de las 8 am y despues de las 6 pm")
            
        },

        validateExistAppointment: async function(userId: number, date: Date, time: string ){
                const appointmentFound = await this.findOne({
                    where:{
                        user: { id: userId },
                        date: date,
                        time: time,
                        status: Status.active
                        
                    }
                })
            if(appointmentFound) throw Error(`La cita con fecha: ${date}, y hora: ${time}, para el usuario con id: ${userId}, ya existe y se encuentra activa`)
        }


})

//* MIDDLEWARES        -> Autenticazion, Autorization, 
//* HELPERS            -> Validacion es util para muchos sistemas diferentes                        -> fecha es valida "AAAA/MM/DD"
//* UTILITIES          -> Validacion solo es util en este sistema                                   -> fecha no sea un fin de semana "DD"
//* EXTEND REPOSITORY  -> Validacion va atada especificamente al negocio y a la entidad del negocio -> fecha P


// Funcion para validar si un usuario es mayor de edad

