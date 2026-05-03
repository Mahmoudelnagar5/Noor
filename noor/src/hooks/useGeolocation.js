import { useState, useEffect } from 'react';
import useAppStore from '../store/useAppStore';

const useGeolocation = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const setLocation = useAppStore(state => state.setLocation);

    useEffect(() => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;

                // Try to get city name from reverse geocoding
                let city = null;
                let country = null;

                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=ar`
                    );
                    const data = await response.json();
                    city = data.address?.city || data.address?.town || data.address?.village;
                    country = data.address?.country;
                } catch (e) {
                    console.log('Could not fetch location name');
                }

                setLocation({
                    lat: latitude,
                    lng: longitude,
                    city,
                    country
                });

                setLoading(false);
            },
            (err) => {
                setError(err.message);
                setLoading(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000 // Cache for 5 minutes
            }
        );
    }, [setLocation]);

    return { loading, error };
};

export default useGeolocation;