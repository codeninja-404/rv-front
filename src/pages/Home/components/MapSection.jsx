import React, { useState, useCallback } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const MapSection = () => {
  const [mapLoaded, setMapLoaded] = useState(false);

  const mapContainerStyle = {
    width: "100%",
    height: "500px",
    borderRadius: "12px",
    overflow: "hidden",
  };

  // Center near Yosemite National Park (example)
  const center = {
    lat: 37.7749,
    lng: -119.4194,
  };

  // Sample RV locations
  const locations = [
    { id: 1, name: "Lakeside Haven", lat: 37.75, lng: -119.4 },
    { id: 2, name: "Pine Retreat", lat: 37.78, lng: -119.45 },
    { id: 3, name: "Mountain View", lat: 37.77, lng: -119.38 },
  ];

  // Callback when the map script is loaded
  const onLoad = useCallback(() => {
    setMapLoaded(true);
  }, []);

  return (
    <div className="py-16 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <LoadScript
          googleMapsApiKey="YOUR_VALID_GOOGLE_MAPS_API_KEY" // Replace with your actual key
          onLoad={onLoad}
          loadingElement={
            <div className="text-center text-gray-600">Loading Map...</div>
          }
        >
          {mapLoaded ? (
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={center}
              zoom={10}
              options={{
                mapTypeId: "terrain",
                streetViewControl: false,
                fullscreenControl: false,
              }}
            >
              {locations.map((location) => (
                <Marker
                  key={location.id}
                  position={{ lat: location.lat, lng: location.lng }}
                  title={location.name}
                  icon={{
                    url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
                    // scaledSize:
                    //   mapLoaded && window.google.maps
                    //     ? new window.google.maps.Size(40, 40)
                    //     : undefined,
                  }}
                />
              ))}
            </GoogleMap>
          ) : (
            <div className="w-full h-[500px] bg-gray-200 rounded-lg flex items-center justify-center">
              <p className="text-gray-600">Map is loading...</p>
            </div>
          )}
        </LoadScript>
      </div>
    </div>
  );
};

export default MapSection;
