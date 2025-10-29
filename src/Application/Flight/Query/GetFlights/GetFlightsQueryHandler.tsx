import type { Flight } from "../../../../Domain/Model/Flight/Flight";
import type { FlightRepository } from "../../../../Domain/Services/Flight/FlightRepository";

export class GetFlightsQueryHandler
{
    flightsRepository: FlightRepository

    constructor(flightsRepository: FlightRepository)
    {
        this.flightsRepository = flightsRepository;
    }

    async handle():Promise<Flight[]>
    {
        return await this.flightsRepository.getFlights();
    }
}