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

  /*
  Rule: checkInDate < checkOutDate

  For the first demo app, we will implement only simple features.

  Below is a more complex version - similar to Booking.com - to be done some time later:

  -----------------------------
  By default, both dates have been selected. checkInDate is today while checkOutDate is tomorrow.

  Next, divide into the following situations (following Booking.com model)
    -If only checkInDate has been selected, on the next click:
      +If the user chooses checkOutDate earlier than checkInDate, the checkInDate becomes the selected checkOutDate, while the original checkInDate disappears.
      +If the user chooses checkOutDate later than checkInDate, then everything proceeds as normal.
      +If the user chooses the same checkOutDate as checkInDate, nothing will change. They have to select a different date to realize any change.

    -If both dates have been selected: all data are cleared up. Only the new checkInDate is registered.
  -----------------------------
  */

  return (
    <main>
      <h1>Hotel Booking</h1>
      <SearchBar cityData={cityData} onSearch={handleSearch} />
      {RoomData.map(room => (
        <div key = {room.roomId}>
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

