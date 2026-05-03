import { useState, useRef, useCallback, useEffect } from 'react';

// Build recitation URL using Quran.com API v4 chapter_recitations endpoint
const buildChapterRecitationUrl = (reciterId, chapterNumber) => (
    `https://api.quran.com/api/v4/chapter_recitations/${reciterId}/${chapterNumber}`
);

const normalizeAudioUrl = (audioUrl) => {
    if (!audioUrl) return '';
    if (audioUrl.startsWith('http')) return audioUrl;
    if (audioUrl.startsWith('//')) return `https:${audioUrl}`;
    return `https://api.quran.com${audioUrl}`;
};

const useAudioPlayer = () => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [currentAyah, setCurrentAyah] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const recitationCacheRef = useRef(new Map());
    const requestIdRef = useRef(0);
    const cleanupRef = useRef(null);
    const [audioSourceVersion, setAudioSourceVersion] = useState(0);

    const getSafeDuration = (audio) => {
        if (!audio) return 0;
        if (Number.isFinite(audio.duration) && audio.duration > 0) return audio.duration;
        if (audio.duration === Infinity) {
            if (audio.seekable && audio.seekable.length > 0) {
                return audio.seekable.end(audio.seekable.length - 1);
            }
            if (audio.buffered && audio.buffered.length > 0) {
                return audio.buffered.end(audio.buffered.length - 1);
            }
        }
        if (audio.seekable && audio.seekable.length > 0) {
            return audio.seekable.end(audio.seekable.length - 1);
        }
        if (audio.buffered && audio.buffered.length > 0) {
            return audio.buffered.end(audio.buffered.length - 1);
        }
        return 0;
    };

    const handlePlayError = (error) => {
        if (error?.name === 'AbortError') return;
        console.error('Playback failed:', error);
    };

    const loadRecitationUrl = useCallback(async (reciterId, surahNumber) => {
        const cacheKey = `${reciterId}:${surahNumber}`;
        if (recitationCacheRef.current.has(cacheKey)) {
            return recitationCacheRef.current.get(cacheKey);
        }

        const response = await fetch(buildChapterRecitationUrl(reciterId, surahNumber));
        if (!response.ok) {
            throw new Error(`Failed to load recitation for ${reciterId}/${surahNumber}`);
        }

        const data = await response.json();
        const audioFile = data?.audio_file || {};
        const audioUrl = normalizeAudioUrl(audioFile.audio_url || '');
        const durationSeconds = Number(audioFile.duration) || 0;
        const payload = { url: audioUrl, duration: durationSeconds };
        recitationCacheRef.current.set(cacheKey, payload);
        return payload;
    }, []);

    const playAyah = useCallback(async (reciterId, surahNumber, ayahNumber) => {
        const requestId = requestIdRef.current + 1;
        requestIdRef.current = requestId;

        setIsLoading(true);
        setCurrentAyah({ surah: surahNumber, ayah: ayahNumber });
        setCurrentTime(0);

        try {
            const payload = await loadRecitationUrl(reciterId, surahNumber);
            if (requestIdRef.current !== requestId) return;
            if (!payload?.url) {
                setIsLoading(false);
                return;
            }

            // Reset duration before loading new audio
            setDuration(0);

            if (payload.duration && payload.duration > 0) {
                setDuration(payload.duration);
            }

            if (audioRef.current) {
                // Pause current playback
                audioRef.current.pause();

                // Set new source
                audioRef.current.src = payload.url;
                audioRef.current.volume = volume;
                audioRef.current.preload = 'auto';

                // Increment source version to trigger listener re-attachment
                setAudioSourceVersion(v => v + 1);

                // Force reload to update duration
                audioRef.current.load();

                // Wait for metadata to load before playing
                await new Promise((resolve, reject) => {
                    const audio = audioRef.current;
                    if (!audio) {
                        resolve();
                        return;
                    }

                    const onLoadedMetadata = () => {
                        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
                        audio.removeEventListener('error', onError);
                        const safeDur = getSafeDuration(audio);
                        if (safeDur > 0) {
                            setDuration(safeDur);
                        }
                        resolve();
                    };

                    const onError = () => {
                        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
                        audio.removeEventListener('error', onError);
                        reject(new Error('Failed to load audio metadata'));
                    };

                    audio.addEventListener('loadedmetadata', onLoadedMetadata);
                    audio.addEventListener('error', onError);

                    // Timeout fallback
                    setTimeout(() => {
                        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
                        audio.removeEventListener('error', onError);
                        resolve();
                    }, 5000);
                });

                await audioRef.current.play();
            }
        } catch (error) {
            handlePlayError(error);
            setIsLoading(false);
        }
    }, [loadRecitationUrl, volume]);

    // Load audio without auto-play (for initial surah load)
    const loadAudioOnly = useCallback(async (reciterId, surahNumber, ayahNumber) => {
        const requestId = requestIdRef.current + 1;
        requestIdRef.current = requestId;

        setIsLoading(true);
        setCurrentAyah({ surah: surahNumber, ayah: ayahNumber });
        setCurrentTime(0);

        try {
            const payload = await loadRecitationUrl(reciterId, surahNumber);
            if (requestIdRef.current !== requestId) return;
            if (!payload?.url) {
                setIsLoading(false);
                return;
            }

            // Reset duration before loading new audio
            setDuration(0);

            if (audioRef.current) {
                // Pause current playback
                audioRef.current.pause();

                // Set new source
                audioRef.current.src = payload.url;
                audioRef.current.volume = volume;
                audioRef.current.preload = 'auto';

                // Increment source version to trigger listener re-attachment
                setAudioSourceVersion(v => v + 1);

                // Force reload to update duration
                audioRef.current.load();

                // Wait for metadata to load
                await new Promise((resolve) => {
                    const audio = audioRef.current;
                    if (!audio) {
                        resolve();
                        return;
                    }

                    const onLoadedMetadata = () => {
                        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
                        audio.removeEventListener('error', onError);
                        const safeDur = getSafeDuration(audio);
                        if (safeDur > 0) {
                            setDuration(safeDur);
                        }
                        setIsLoading(false);
                        resolve();
                    };

                    const onError = () => {
                        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
                        audio.removeEventListener('error', onError);
                        setIsLoading(false);
                        resolve();
                    };

                    audio.addEventListener('loadedmetadata', onLoadedMetadata);
                    audio.addEventListener('error', onError);

                    // Timeout fallback
                    setTimeout(() => {
                        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
                        audio.removeEventListener('error', onError);
                        if (payload.duration && payload.duration > 0) {
                            setDuration(payload.duration);
                        }
                        setIsLoading(false);
                        resolve();
                    }, 5000);
                });
            } else {
                // No audio element, use payload duration
                if (payload.duration && payload.duration > 0) {
                    setDuration(payload.duration);
                }
                setIsLoading(false);
            }
        } catch (error) {
            console.error('Audio load failed:', error);
            setIsLoading(false);
        }
    }, [loadRecitationUrl, volume]);

    const togglePlay = useCallback(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current
                    .play()
                    .then(() => setIsPlaying(true))
                    .catch((e) => {
                        handlePlayError(e);
                        setIsPlaying(false);
                    });
            }
        }
    }, [isPlaying]);

    const stop = useCallback(() => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
        setIsPlaying(false);
        setCurrentTime(0);
        setCurrentAyah(null);
    }, []);

    const reset = useCallback(() => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            audioRef.current.src = '';
            audioRef.current.load();
        }
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setCurrentAyah(null);
    }, []);

    const seek = useCallback((time) => {
        if (audioRef.current) {
            audioRef.current.currentTime = time;
        }
    }, []);

    const changeVolume = useCallback((newVolume) => {
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
        setVolume(newVolume);
    }, []);

    useEffect(() => {
        let isActive = true;
        let pollId = null;
        let rafId = null;
        let timeUpdateInterval = null;

        const attachListeners = () => {
            if (!isActive) return;
            const audio = audioRef.current;
            if (!audio) {
                rafId = requestAnimationFrame(attachListeners);
                return;
            }

            // Remove any existing listeners first (cleanup previous attachment)
            if (cleanupRef.current) {
                cleanupRef.current();
            }

            const handleTimeUpdate = () => {
                setCurrentTime(audio.currentTime || 0);
                const safeDuration = getSafeDuration(audio);
                if (safeDuration) setDuration(safeDuration);
            };
            const handleLoadedMetadata = () => {
                setDuration(getSafeDuration(audio));
                setIsLoading(false);
                // Force update currentTime after metadata loads
                setCurrentTime(audio.currentTime || 0);
            };
            const handleDurationChange = () => {
                setDuration(getSafeDuration(audio));
            };
            const handlePlay = () => setIsPlaying(true);
            const handlePause = () => setIsPlaying(false);
            const handleEnded = () => {
                setIsPlaying(false);
                setCurrentTime(getSafeDuration(audio));
            };
            const handleError = () => {
                setIsLoading(false);
                setIsPlaying(false);
            };
            const handleSeeking = () => {
                setCurrentTime(audio.currentTime || 0);
            };
            const handleSeeked = () => {
                setCurrentTime(audio.currentTime || 0);
            };

            audio.addEventListener('timeupdate', handleTimeUpdate);
            audio.addEventListener('loadedmetadata', handleLoadedMetadata);
            audio.addEventListener('durationchange', handleDurationChange);
            audio.addEventListener('play', handlePlay);
            audio.addEventListener('pause', handlePause);
            audio.addEventListener('ended', handleEnded);
            audio.addEventListener('error', handleError);
            audio.addEventListener('seeking', handleSeeking);
            audio.addEventListener('seeked', handleSeeked);

            // Poll for time updates as a fallback
            timeUpdateInterval = setInterval(() => {
                if (!audio) return;
                const currentTime = audio.currentTime || 0;
                setCurrentTime(currentTime);
                const safeDuration = getSafeDuration(audio);
                if (safeDuration) setDuration(safeDuration);
            }, 250);

            pollId = setInterval(() => {
                if (!audio) return;
                const safeDuration = getSafeDuration(audio);
                if (safeDuration) setDuration(safeDuration);
            }, 500);

            cleanupRef.current = () => {
                if (pollId) clearInterval(pollId);
                if (timeUpdateInterval) clearInterval(timeUpdateInterval);
                audio.removeEventListener('timeupdate', handleTimeUpdate);
                audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
                audio.removeEventListener('durationchange', handleDurationChange);
                audio.removeEventListener('play', handlePlay);
                audio.removeEventListener('pause', handlePause);
                audio.removeEventListener('ended', handleEnded);
                audio.removeEventListener('error', handleError);
                audio.removeEventListener('seeking', handleSeeking);
                audio.removeEventListener('seeked', handleSeeked);
            };
        };

        attachListeners();

        return () => {
            isActive = false;
            if (rafId) cancelAnimationFrame(rafId);
            if (cleanupRef.current) {
                cleanupRef.current();
                cleanupRef.current = null;
            }
        };
    }, [audioSourceVersion]);

    return {
        audioRef,
        isPlaying,
        currentTime,
        duration,
        volume,
        currentAyah,
        isLoading,
        playAyah,
        loadAudioOnly,
        togglePlay,
        stop,
        reset,
        seek,
        changeVolume
    };
};

export default useAudioPlayer;