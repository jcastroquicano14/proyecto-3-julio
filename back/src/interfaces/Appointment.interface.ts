export interface Appointment{
    id: number;
    date: Date;
    time: string;
    userId: number;
    status: Status
}

// enum para el estado de la cita
export enum Status {
    active  = "active",
    cancelled = "cancelled"

}
