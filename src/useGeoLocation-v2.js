import { useEffect, useRef } from "react";

//import { useState } from "react";
export function useGeoLocation(setError, setIsLoading, countClicks, isLoading) {
  const latRef = useRef(null);
  const lngRef = useRef(null);
  // let latRef = null;
  // let lngRef = null;
  useEffect(() => {
    if (!navigator.geolocation)
      return setError("Your browser does not support geolocation");

    //console.log("loading before true set " + isLoading);
    setIsLoading(true);

    //console.log("loading after true set " + isLoading);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        latRef.current = pos.coords.latitude;
        lngRef.current = pos.coords.longitude;
        // latRef = pos.coords.latitude;
        // lngRef = pos.coords.longitude;
        console.log(
          "lat const " +
            latRef.current +
            " lng const " +
            lngRef.current +
            " isloading " +
            isLoading
        );
        // setPosition({
        //(lat = pos.coords.latitude),
        // (lng = pos.coords.longitude),
        //});
        //console.log("-loading before false set " + isLoading);
        setIsLoading(false);
        //console.log("-loading after false set " + isLoading);
      },
      (error) => {
        //setError(error.message);
        setIsLoading(false);
      }
    );
    //return { lat: latRef, lng: lngRef };
  }, [setIsLoading, setError, countClicks]);
  //setCountClicks((count) => count + 1);
  console.log(
    "lat const r " +
      latRef.current +
      " lng const r " +
      lngRef.current +
      " isloading " +
      isLoading
  );
  return { lat: latRef.current, lng: lngRef.current };

  //return { lat: latRef, lng: lngRef };
}
