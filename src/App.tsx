import { useEffect, useState } from 'react'
import './App.css'
import { AirportAPIFlightRepository } from './Infraestructure/Repository/AirportAPI/AirportAPIFlightRepository'
import { Flight } from './Domain/Model/Flight/Flight'
import Sidebar from './View/Components/SideBar/Sidebar'
import FlightList from './View/Components/FlightList/FlightList'

function App() {
  const flightsRepository = new AirportAPIFlightRepository()
  const [flights, setFlights] = useState<Flight[]>([]);

  const headers = [
    { key: 'flighId', label: 'ID' },
    { key: 'origin', label: 'Origin' },
    { key: 'destination', label: 'Destination' },
    { key: 'departureDate', label: 'Departure' },
    { key: 'arrivalDate', label: 'Arrival' }
  ];

  useEffect(() => {
    const loadFlights = async () => {
      try {
        const data = await flightsRepository.getFlights();
        setFlights(data);
      } catch (error) {
        console.error('Failed to load flights', error);
      }
    };

    void loadFlights();
  }, [])

  return (
    <>
      <Sidebar items={[{ label: 'Flights', url: '/' }]} />
      <div style={{ padding: '2rem', background: '#f8f9fa', color: '#212529', minHeight: '100vh', marginLeft: '200px' }}>
        <h2 style={{ color: '#2c3e50' }}>Flights</h2>
        <FlightList headers={headers} flights={flights} />
      </div>
    </>
  )
}

export default App
