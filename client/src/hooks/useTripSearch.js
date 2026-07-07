import { useEffect, useState } from "react";
import { SEARCH_DEBOUNCE_MS } from "../constants/config";
import { fetchTripsByKeywords } from "../services/tripService";

export function useTripSearch(searchKeywords) {
  const [trips, setTrips] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const debounceTimerId = setTimeout(async () => {
      try {
        setIsLoading(true);
        setErrorMessage("");
        const tripResults = await fetchTripsByKeywords(searchKeywords);
        setTrips(tripResults);
      } catch (error) {
        setTrips([]);
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(debounceTimerId);
  }, [searchKeywords]);

  return { trips, errorMessage, isLoading };
}
