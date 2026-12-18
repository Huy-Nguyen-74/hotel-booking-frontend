import { useState, useEffect } from "react";
const API_URL = import.meta.env.VITE_API_URL;
import { SearchBar } from "./components/SearchBar";
import "./App.css"

export type Room = {
  roomId: number,
  hotelId: number,
  hotelName: string,
  city: string,
  type: string,
  price: number,
  capacity: number
}

function App() {
  const [cityData, setCityData] = useState<string[]>([]);

  async function fetchCities() {
    const cityDataResponse = await fetch(`${API_URL}/allCities`);
    const newCityData = await cityDataResponse.json();
    console.log(newCityData);
    setCityData(newCityData)
  }

  useEffect(() => {fetchCities()}, []);

  const [RoomData, setRoomData] = useState<Room[]>([]);

  async function handleSearch(
    city: string,
    checkInDate: string,
    checkOutDate: string,
    guest: number) {

    const queryParams = new URLSearchParams({
      city: city,
      checkInDate: checkInDate,
      checkOutDate: checkOutDate,
      guestCount: String(guest)
    });
    const roomDataResponse = await fetch(`${API_URL}/available-rooms?${queryParams}`);
    const newRoomData = await roomDataResponse.json();
    console.log(newRoomData);
    setRoomData(newRoomData);
  }

  return (
    <main>
      <h1>Hotel Booking</h1>
      <SearchBar cityData={cityData} onSearch={handleSearch} />
      {RoomData.map(room => (
        <div key={room.roomId}>
          <h2>Hotel Name: {room.hotelName}</h2>
          <p>Room ID: {room.roomId}</p>
          <p>Hotel ID: {room.hotelId}</p>
          <p>City: {room.city}</p>
          <p>Room Type: {room.type}</p>
          <p>Capacity: {room.capacity}</p>
          <p>Price: {room.price}</p>
        </div>
      ))}
    </main>
  );
}

export default App;

