"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useLoadScript } from "@react-google-maps/api";

const libraries: "places"[] = ["places"];

interface PlacesInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string, placeData?: google.maps.places.PlaceResult) => void;
}

interface Prediction {
  placeId: string;
  mainText: string;
  secondaryText: string;
  fullText: string;
}

export default function PlacesInput({
  label,
  placeholder,
  value,
  onChange,
}: PlacesInputProps) {
  // Always initialize with empty string
  const [inputValue, setInputValue] = useState("");
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const autocompleteService =
    useRef<google.maps.places.AutocompleteService | null>(null);
  const placesService = useRef<google.maps.places.PlacesService | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
    libraries,
  });

  // Sync inputValue with parent value prop
  useEffect(() => {
    setInputValue(value || "");
  }, [value]);

  // Initialize Google services
  useEffect(() => {
    if (!isLoaded) return;

    autocompleteService.current = new google.maps.places.AutocompleteService();

    const dummyDiv = document.createElement("div");
    placesService.current = new google.maps.places.PlacesService(dummyDiv);
  }, [isLoaded]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch predictions when input changes
  const fetchPredictions = useCallback((input: string) => {
    if (!autocompleteService.current || input.length < 2) {
      setPredictions([]);
      return;
    }

    setIsLoading(true);

    autocompleteService.current.getPlacePredictions(
      {
        input,
        componentRestrictions: { country: "au" },
      },
      (results, status) => {
        setIsLoading(false);

        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          const formattedPredictions: Prediction[] = results.map((result) => ({
            placeId: result.place_id,
            mainText: result.structured_formatting.main_text,
            secondaryText: result.structured_formatting.secondary_text,
            fullText: result.description,
          }));
          setPredictions(formattedPredictions);
          setIsOpen(true);
        } else {
          setPredictions([]);
        }
      }
    );
  }, []);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange(newValue);
    fetchPredictions(newValue);
  };

  // Handle prediction selection
  const handleSelect = (prediction: Prediction) => {
    if (!placesService.current) return;

    placesService.current.getDetails(
      {
        placeId: prediction.placeId,
        fields: ["formatted_address", "geometry", "name", "place_id"],
      },
      (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && place) {
          const address = place.formatted_address || prediction.fullText;
          setInputValue(address);
          onChange(address, place);
          setIsOpen(false);
          setPredictions([]);
        }
      }
    );
  };

  if (!isLoaded) {
    return (
      <div>
        <label className="block text-sm text-muted mb-2">{label}</label>
        <input
          type="text"
          value=""
          placeholder="Loading..."
          disabled
          readOnly
          className="input opacity-50"
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm text-muted mb-2">{label}</label>
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onFocus={() => predictions.length > 0 && setIsOpen(true)}
        placeholder={placeholder}
        className="input"
      />

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-secondary border border-border rounded-lg shadow-lg overflow-hidden">
          {isLoading ? (
            <div className="px-4 py-3 text-sm text-muted">Searching...</div>
          ) : predictions.length > 0 ? (
            <ul>
              {predictions.map((prediction) => (
                <li key={prediction.placeId}>
                  <button
                    type="button"
                    onClick={() => handleSelect(prediction)}
                    className="w-full px-4 py-3 text-left hover:bg-border transition-colors"
                  >
                    <div className="font-medium text-sm">
                      {prediction.mainText}
                    </div>
                    <div className="text-xs text-muted">
                      {prediction.secondaryText}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-sm text-muted">No results found</div>
          )}
        </div>
      )}
    </div>
  );
}
