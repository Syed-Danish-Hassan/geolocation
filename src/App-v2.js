import { useEffect, useState } from "react";
import { useGeoLocation } from "./useGeoLocation-v2";

//function useGeolocation() {}

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [countClicks, setCountClicks] = useState(0);
  const [position, setPosition] = useState({});
  const [error, setError] = useState(null);

  const { lat, lng } = useGeoLocation(
    setError,
    setIsLoading,
    countClicks,
    isLoading
  );

  function handleCountClicks() {
    setCountClicks((count) => count + 1);

    setPosition({ lat: lat, lng: lng });
  }

  return (
    <div>
      <button onClick={handleCountClicks} disabled={isLoading}>
        Get my position
      </button>

      {isLoading && <p>Loading position...</p>}
      {error && <p>{error}</p>}
      {!isLoading && !error && position?.lat && position?.lng && (
        <p>
          Your GPS position:{" "}
          <a
            target="_blank"
            rel="noreferrer"
            href={`https://www.openstreetmap.org/#map=16/${position?.lat}/${position?.lng}`}
          >
            {position?.lat}, {position?.lng}
          </a>
        </p>
      )}

      <p>You requested position {countClicks} times</p>
    </div>
  );
}
