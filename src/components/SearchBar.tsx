import { useEffect, useState } from "react";
import { DayPicker, type DateRange } from "@daypicker/react";
import "@daypicker/react/style.css";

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
  const today : string = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Tokyo'}).format(new Date());
  const date = new Date(today);
  date.setUTCDate(date.getUTCDate() + 1); // mutate the date
  const tomorrow : string = date.toISOString().split('T')[0];

  const [checkInDate, setCheckInDate] = useState(today);
  const [checkOutDate, setCheckOutDate] = useState(tomorrow);

  const [selected, setSelected] = useState<DateRange>(
    {
      from: new Date(today),
      to: new Date(tomorrow)
    }
  );

  useEffect(() => {
    (selected.from && selected.to &&
      setCheckInDate(new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Tokyo'}).format(new Date(selected.from))) &&
      setCheckOutDate(new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Tokyo'}).format(new Date(selected.to))))},
    [selected]);

  /*
  By default, both dates have been selected. checkInDate is today while checkOutDate is tomorrow.

  Next, divide into the following situations (following Booking.com model)
    -If only checkInDate has been selected, on the next click:
      +If the user chooses checkOutDate earlier than checkInDate, the checkInDate becomes the selected checkOutDate, while the original checkInDate disappears.
      +If the user chooses checkOutDate later than checkInDate, then everything proceeds as normal.
      +If the user chooses the same checkOutDate as checkInDate, nothing will change. They have to select a different date to realize any change.
    -If both dates have been selected, then on the next click, all data are cleared up. Only the new checkInDate is registered (start over)

  Once both dates are properly selected OR the user clicks away, close the calendar
  */

  function myDatePicker() {
    return (
      <div className="calendar" id="myPopover" popover="auto">
        <DayPicker
          animate
          mode="range"
          required
          selected={selected}
          onSelect={setSelected}
          disabled={{before: new Date(today+ "T00:00:00")}}
          min={1}
          numberOfMonths={2}/>
      </div>
    );
  }

  function handleClick() {
    if (city.trim() === "") {
      setErrors(prev => ({...prev, city: "Select destination for your booking"}));
    }

    if (city.trim() !== "") {
      setErrors(prev => ({...prev, city: ""}));
    }

    if (checkInDate < today) {
      setErrors(prev => ({...prev, dates: "checkInDate cannot be in the past"}));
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

  /* Old code:
  <input className="check-in-date" type="date" value={checkInDate} onChange={(e) => {setCheckInDate(e.target.value)}}></input>
  <input className="check-out-date" type="date" value={checkOutDate} onChange={(e) => {setCheckOutDate(e.target.value)}}></input>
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
        <button className="date-range" popoverTarget="myPopover">
          {selected?.from?.toLocaleDateString()}  -  {selected?.to?.toLocaleDateString()}
        </button>
        {myDatePicker()}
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