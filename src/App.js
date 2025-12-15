import { useEffect, useState } from "react";
import { useGeoLocation } from "./useGeoLocation";

export default function App() {
  const [countClicks, setCountClicks] = useState(0);
  const {
    error,
    isLoading,
    position: { lat, lng },
    getPosition,
  } = useGeoLocation();
  console.log("count clicked are " + countClicks);

  function handleCountClicks() {
    console.log("count clicked before " + countClicks);
    setCountClicks((count) => count + 1);
    console.log("count clicked after " + countClicks);
    getPosition();
  }

  return (
    <div>
      <button onClick={handleCountClicks} disabled={isLoading}>
        Get my position
      </button>

      {isLoading && <p>Loading position...</p>}
      {error && <p>{error}</p>}
      {!isLoading && !error && lat && lng && (
        <p>
          Your GPS position:{" "}
          <a
            target="_blank"
            rel="noreferrer"
            href={`https://www.openstreetmap.org/#map=16/${lat}/${lng}`}
          >
            {lat}, {lng}
          </a>
        </p>
      )}

      <p>You requested position {countClicks} times</p>
    </div>
  );
}
