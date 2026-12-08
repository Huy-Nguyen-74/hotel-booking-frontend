import { useState } from "react";

type SearchBarProps = {
  cityData: string[],
  onSearch: (
    city: string,
    checkInDate: string,
    checkOutDate: string,
    guest: number
  ) => Promise<void>;
};

export function SearchBar({ cityData, onSearch }: SearchBarProps) {
  const [city, setCity] = useState("");

  // Display city data, using startsWith() / filter()
  const filteredCities = cityData.filter(d => d.toLowerCase().startsWith(city.trim().toLowerCase()));
  console.log(filteredCities)

  // When the mouse clicks the city search bar, cityData is displayed
  const [isFocused, setIsFocused] = useState(false);

  const [isDropdownOpen, setIsDropdownOpen] = useState(true);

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

  /*
  cityData contains the full list of cities.

  Display up to 10 filtered cities when both
  isFocused and isDropdownOpen are true.

  Clicking or editing the input reopens the dropdown.
  Losing input focus hides the dropdown.

  Selecting a suggestion fills the input and closes the dropdown.
  onMouseDown prevents premature blur, allowing onClick to execute
  while the input retains focus.
  */

  return (
    <div className="search-bar">

      <div className="city-input-container">
        <div className="city">
          <p>Find a room for your trip in {city}</p>
          <input
            className="value"
            value={city}
            onFocus={() => {setIsFocused(true)}}
            onClick={() => {setIsDropdownOpen(true)}}
            onChange={
              (e) => {
                setIsDropdownOpen(true);

                setCity(e.target.value);

                if ((e.target.value).trim() != "") {
                  setErrors(prev => ({...prev, city: ""}));
                }
              }
            }
          onBlur={() => {setIsFocused(false)}}
          ></input>
        </div>

        {isFocused && isDropdownOpen ?
          <div className="city-dropdown"> {
            filteredCities.slice(0, 10).map(
              city => <button
                key={city}
                onClick={() => {
                  setCity(city);
                  setIsDropdownOpen(false);
                }}
                onMouseDown={(event) => {event.preventDefault()}}>{city}</button>)}
          </div>
        : <p></p>}

        <p>{errors.city}</p>
      </div>

      <div className="date">
        <p>Choose dates</p>
        <input className="check-in-date" type="date" value={checkInDate} onChange={(e) => {setCheckInDate(e.target.value)}}></input>
        <input className="check-out-date" type="date" value={checkOutDate} onChange={(e) => {setCheckOutDate(e.target.value)}}></input>
        <p>{errors.dates}</p>
      </div>

      <div className="guest">
        <p>Guest : {guest}</p>
        <button onClick={addOneGuest}>+</button>
        <button onClick={minusOneGuest}  disabled={guest === 1}>-</button>
      </div>

      <div className="find-room-container">
        <button className="find-room-button" onClick={handleClick}>Find Room</button>
      </div>
    </div>
  )
}

