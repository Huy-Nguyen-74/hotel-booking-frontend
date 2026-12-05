import { useState } from "react";

type SearchBarProps = {
  onSearch: (
    city: string,
    checkInDate: string,
    checkOutDate: string,
    guest: number
  ) => Promise<void>;
};

export function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState("");

  function setCityAsOsaka() {
    setCity("Osaka");
    setErrors(prev => ({...prev, city: ""})); // Whenever city isn't blank during search, error won't show up
  }

  function setCityAsTokyo() {
    setCity("Tokyo");
    setErrors(prev => ({...prev, city: ""})); // Whenever city isn't blank during search, error won't show up
  }

  const [guest, setGuest] = useState(1);

  function addOneGuest() {
    setGuest(guest + 1);
  }

  function minusOneGuest() {
    setGuest(Math.max(guest - 1, 1)); // guestCount cannot be smaller than one
  }

  const [errors, setErrors] = useState({
    city: "",
    dates: ""
  });

  // Set checkInDate and checkOutDate with default values.
  // checkInDate is initialized to today's date, while checkOutDate is initialized to tomorrow's date.
  const [checkInDate, setCheckInDate] =  useState(new Date().toISOString().split("T")[0]);
  const [checkOutDate, setCheckOutDate] = useState(new Date(Date.now() + 86400000).toISOString().split("T")[0]);

  function handleClick() {
    if (city.trim() === "") {
      setErrors(prev => ({...prev, city: "Select destination for your booking"}));
    }

    if (city.trim() !== "") {
      setErrors(prev => ({...prev, city: ""}));
    }

    if (checkInDate >= checkOutDate) {
      setErrors(prev => ({...prev, dates: "checkInDate must be before checkOutDate"}));
    }

    if (checkInDate < checkOutDate) {
      setErrors(prev => ({...prev, dates: ""}))
    }

    if (city.trim() !== "" && checkInDate < checkOutDate && guest) {
        onSearch(city, checkInDate, checkOutDate, guest);
    }
  }

  return (
    <div className="search-bar">

      <div className="city">
        <p>Find a room for your trip in {city}</p>
        <button onClick = {setCityAsOsaka}>Osaka</button>
        <button onClick = {setCityAsTokyo}>Tokyo</button>
        <input value = {city} onChange = {(e) => {setCity(e.target.value); if ((e.target.value).trim() != "") {setErrors(prev => ({...prev, city: ""}))}}}></input>
        <p>{errors.city}</p>
      </div>

      <div className="date">
        <input type = "date" value = {checkInDate} onChange = {(e) => {setCheckInDate(e.target.value)}}></input>
        <input type = "date" value = {checkOutDate} onChange = {(e) => {setCheckOutDate(e.target.value)}}></input>
        <p>{errors.dates}</p>
      </div>

      <div className="guest">
        <p>Guest : {guest}</p>
        <button onClick = {addOneGuest}>+</button>
        <button onClick = {minusOneGuest}  disabled = {guest === 1}>-</button>
      </div>

      <div className="find-room-container">
        <button className="find-room-button" onClick = {handleClick}>Find Room</button>
      </div>
    </div>
  )
}

