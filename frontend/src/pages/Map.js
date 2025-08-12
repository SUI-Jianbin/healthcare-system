import React, { useEffect, useState } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import BackgroundContainer from "../components/BackgroundContainer";
import Header from "../components/Header";
import '../styles/Map.css'
import {Link} from "react-router-dom";
const MapComponent = () => {
    const [currentLocation, setCurrentLocation] = useState({ lat: 0, lng: 0 });
    const [nearbyHospitals, setNearbyHospitals] = useState([]);
    const [selectedHospital, setSelectedHospital] = useState(null);
    const [mapInstance, setMapInstance] = useState(null);
    const [isMapLoaded, setIsMapLoaded] = useState(false);

    // Memoized libraries to avoid reloading
    const libraries = React.useMemo(() => ['places'], []);

    // Fetch user's current location
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setCurrentLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                });
            },
            () => {
                alert("Geolocation failed or permission denied.");
            }
        );
    }, []);

    useEffect(() => {
        if (currentLocation.lat !== 0 && currentLocation.lng !== 0) {
            fetchNearbyHospitals(currentLocation.lat, currentLocation.lng);
        }
    }, [currentLocation]);

    const fetchNearbyHospitals = (lat, lng) => {
        if (window.google && window.google.maps) {
            const service = new window.google.maps.places.PlacesService(document.createElement('div'));
            const request = {
                location: new window.google.maps.LatLng(lat, lng),
                radius: '1000', // Search within 1km
                type: ['hospital'], // Type: hospital
            };

            service.nearbySearch(request, (results, status) => {
                if (status === window.google.maps.places.PlacesServiceStatus.OK) {
                    setNearbyHospitals(results);
                }
            });
        }
    };

    return (
        <div className="dashboar-container">
            <BackgroundContainer></BackgroundContainer>
            <Header></Header>
            <LoadScript googleMapsApiKey="AIzaSyDcMdhd91YQLKq1_TGAVqxICniO4qhhrS4" libraries={['places']} onLoad={() => {setIsMapLoaded(true); fetchNearbyHospitals(currentLocation.lat, currentLocation.lng);}}>
                { isMapLoaded ? (
                    <>
                        <GoogleMap
                            mapContainerClassName="google-map"
                            zoom={14}
                            center={currentLocation}
                            onLoad={(map) => setMapInstance(map)} // Capture map instance
                        >
                            {/* Display current location marker */}
                            <Marker
                                position={currentLocation}
                                icon={{
                                    url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
                                    scaledSize: new window.google.maps.Size(50, 50), // Scale the icon
                                }}
                            />

                            {/* Display hospital markers */}
                            {nearbyHospitals.map((hospital, index) => (
                                <Marker
                                    key={index}
                                    position={{
                                        lat: hospital.geometry.location.lat(),
                                        lng: hospital.geometry.location.lng(),
                                    }}
                                    onClick={() => {
                                        setSelectedHospital(hospital);
                                        if (mapInstance) {
                                            mapInstance.setCenter({
                                                lat: hospital.geometry.location.lat(),
                                                lng: hospital.geometry.location.lng(),
                                            }); // Center map on the selected hospital
                                        }
                                    }}
                                />
                            ))}

                            {/* Show InfoWindow when a hospital is selected */}
                            {selectedHospital && (
                                <InfoWindow
                                    position={{
                                        lat: selectedHospital.geometry.location.lat(),
                                        lng: selectedHospital.geometry.location.lng(),
                                    }}
                                    onCloseClick={() => setSelectedHospital(null)} // Close the info window
                                >
                                    <div>
                                        <h3>{selectedHospital.name}</h3>
                                        <p>{selectedHospital.vicinity}</p>
                                        <button
                                            onClick={() => {
                                                const googleMapsUrl = `https://www.google.com/maps/place/?q=place_id:${selectedHospital.place_id}`;
                                                window.open(googleMapsUrl, '_blank', 'noopener noreferrer'); // Open Google Maps in new tab
                                            }}
                                            className="map-button"
                                        >
                                            View on Google Maps
                                        </button>
                                    </div>
                                </InfoWindow>
                            )}
                        </GoogleMap>
                        <div className="centered-button">
                            <button><Link to="/PatientDashboardPage">Back</Link></button>
                        </div>
                    </>
                ) : (
                    <div className="loading">Loading...</div> // Optional loading message
                )}
            </LoadScript>
        </div>
    );
};

export default MapComponent;