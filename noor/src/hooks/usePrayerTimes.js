import { useState, useEffect, useCallback } from 'react';
import useAppStore from '../store/useAppStore';
import usePrayerStore from '../store/usePrayerStore';

const normalizeTimings = (timings) => {
    if (!timings) return null;
    return {
        fajr: timings.Fajr,
        shuruq: timings.Sunrise,
        dhuhr: timings.Dhuhr,
        asr: timings.Asr,
        maghrib: timings.Maghrib,
        isha: timings.Isha,
        sunset: timings.Sunset,
        imsak: timings.Imsak
    };
};

const fetchPrayerTimesByCity = async (city, country, date) => {
    const dateStr = date.toISOString().split('T')[0];
    const url = `https://api.aladhan.com/v1/timingsByCity/${dateStr}?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=8`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        return normalizeTimings(data.data.timings);
    } catch (error) {
        console.error('Failed to fetch prayer times:', error);
        return null;
    }
};

const fetchPrayerTimesByCoordinates = async (lat, lng, date) => {
    const dateStr = date.toISOString().split('T')[0];
    const url = `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${lat}&longitude=${lng}&method=8`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        return normalizeTimings(data.data.timings);
    } catch (error) {
        console.error('Failed to fetch prayer times by coordinates:', error);
        return null;
    }
};

const usePrayerTimes = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const location = useAppStore(state => state.location);
    const { setPrayerTimes, getPrayerTimes } = usePrayerStore();

    const today = new Date();
    const dateKey = today.toISOString().split('T')[0];
    const cityKey = location.city ? location.city.trim().toLowerCase() : '';
    const countryKey = location.country ? location.country.trim().toLowerCase() : '';
    const coordKey = location.lat && location.lng ? `${location.lat.toFixed(4)}_${location.lng.toFixed(4)}` : '';
    const cacheKey = cityKey && countryKey
        ? `${dateKey}_${cityKey}_${countryKey}`
        : `${dateKey}_${coordKey}`;

    const loadPrayerTimes = useCallback(async () => {
        const hasCity = Boolean(location.city && location.country);
        const hasCoords = Boolean(location.lat && location.lng);
        if (!hasCity && !hasCoords) {
            setError('location_unavailable');
            setLoading(false);
            return;
        }

        // Check cache first
        const cached = getPrayerTimes(cacheKey);
        if (cached) {
            setLoading(false);
            return;
        }

        setLoading(true);
        try {
            const requestDate = new Date(dateKey);
            const times = hasCity
                ? await fetchPrayerTimesByCity(location.city, location.country, requestDate)
                : await fetchPrayerTimesByCoordinates(location.lat, location.lng, requestDate);
            if (times) {
                setPrayerTimes(cacheKey, times);
            }
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [location.city, location.country, location.lat, location.lng, cacheKey, dateKey, getPrayerTimes, setPrayerTimes]);

    useEffect(() => {
        loadPrayerTimes();
    }, [loadPrayerTimes]);

    const timings = getPrayerTimes(cacheKey);

    return {
        timings,
        loading,
        error,
        refetch: loadPrayerTimes
    };
};

export default usePrayerTimes;