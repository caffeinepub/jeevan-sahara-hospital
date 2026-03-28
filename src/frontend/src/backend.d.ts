import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Appointment {
    date: string;
    name: string;
    submittedBy: Principal;
    message: string;
    phone: string;
}
export interface backendInterface {
    createAppointment(name: string, phone: string, date: string, message: string): Promise<void>;
    getAppointments(): Promise<Array<Appointment>>;
}
