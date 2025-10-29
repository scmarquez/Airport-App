import type { Flight } from "../../Model/Flight/Flight";

export interface FlightRepository
{
    getFlights(): Promise<Flight[]>
}