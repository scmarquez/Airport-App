import { Flight } from "../../../Domain/Model/Flight/Flight";
import type { FlightRepository } from "../../../Domain/Services/Flight/FlightRepository";

export class AirportAPIFlightRepository implements FlightRepository
{
    async getFlights(): Promise<Flight[]> {
        try {
            const response = await fetch("http://localhost:5091/Flight")

            if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`)
            }

            const data = await response.json()
            return this.mapToFlightArray(data)
        } catch (error) {
            console.error("Error en la llamada HTTP:", error);
            throw error;
        }

    }

    mapToFlightArray(data: any[]): Flight[] {
        return data.map(item => new Flight(
            item.origin,
            item.destination,
            new Date(item.arrivalDate),
            new Date(item.departureDate),
            item.flightID
        ))
}
}