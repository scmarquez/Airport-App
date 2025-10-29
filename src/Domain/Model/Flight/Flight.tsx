export class Flight
{
    origin: string
    destination: string
    arrivalDate: Date
    departureDate: Date
    flighId: string

    constructor(
        origin: string,
        destination: string,
        arrivalDate: Date,
        departureDate: Date,
        flighId: string
    ) {
        this.origin = origin
        this.destination = destination
        this.arrivalDate = arrivalDate
        this.departureDate = departureDate
        this.flighId = flighId
    }
}