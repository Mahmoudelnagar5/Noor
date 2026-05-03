import { useState, useEffect } from 'react';
import { calculateQiblaBearing, calculateDistanceToKaaba, getCardinalDirection } from '../utils/qiblaCalculation';

const useQibla = (userLat, userLng) => {
    const [compassHeading, setCompassHeading] = useState(0);
    const [permissionGranted, setPermissionGranted] = useState(false);

    const qiblaBearing = userLat && userLng
        ? calculateQiblaBearing(userLat, userLng)
        : null;

    const distance = userLat && userLng
        ? calculateDistanceToKaaba(userLat, userLng)
        : null;

    const cardinalDirection = qiblaBearing !== null
        ? getCardinalDirection(qiblaBearing)
        : null;

    // The rotation needed for the compass needle
    const needleRotation = qiblaBearing !== null
        ? qiblaBearing - compassHeading
        : 0;

    useEffect(() => {
        const handleOrientation = (event) => {
            let heading = event.alpha;

            // iOS provides webkitCompassHeading
            if (event.webkitCompassHeading !== undefined) {
                heading = event.webkitCompassHeading;
            }

            if (heading !== null) {
                setCompassHeading(heading);
            }
        };

        // Request permission for iOS 13+
        const requestPermission = async () => {
            if (typeof DeviceOrientationEvent !== 'undefined' &&
                typeof DeviceOrientationEvent.requestPermission === 'function') {
                try {
                    const permission = await DeviceOrientationEvent.requestPermission();
                    if (permission === 'granted') {
                        setPermissionGranted(true);
                        window.addEventListener('deviceorientation', handleOrientation);
                    }
                } catch (e) {
                    console.error('Could not request device orientation permission');
                }
            } else {
                // Non-iOS or older devices
                setPermissionGranted(true);
                window.addEventListener('deviceorientation', handleOrientation);
            }
        };

        requestPermission();

        return () => {
            window.removeEventListener('deviceorientation', handleOrientation);
        };
    }, []);

    return {
        qiblaBearing,
        compassHeading,
        needleRotation,
        distance,
        cardinalDirection,
        permissionGranted
    };
};

export default useQibla;