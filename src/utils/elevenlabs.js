/**
 * ElevenLabs Text-to-Speech utility
 * Uses the REST API directly from the browser
 */

const API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = import.meta.env.VITE_ELEVENLABS_VOICE_ID || 'JBFqnCBsd6RMkjVDRZzb';
const API_URL = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;

let currentAudio = null;

/**
 * Speak text using ElevenLabs AI voice
 * @param {string} text - Text to speak
 * @param {object} options - Optional callbacks
 * @param {function} options.onStart - Called when speech starts
 * @param {function} options.onEnd - Called when speech ends
 * @param {function} options.onError - Called on error (falls back to browser TTS)
 * @returns {Promise<void>}
 */
export async function speak(text, { onStart, onEnd, onError } = {}) {
    try {
        // Stop any currently playing audio
        stop();

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'xi-api-key': API_KEY,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text,
                model_id: 'eleven_multilingual_v2',
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.75,
                    style: 0.5,
                    use_speaker_boost: true,
                },
            }),
        });

        if (!response.ok) {
            throw new Error(`ElevenLabs API error: ${response.status}`);
        }

        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        currentAudio = audio;

        audio.onplay = () => onStart?.();
        audio.onended = () => {
            onEnd?.();
            URL.revokeObjectURL(audioUrl);
            currentAudio = null;
        };
        audio.onerror = () => {
            onEnd?.();
            URL.revokeObjectURL(audioUrl);
            currentAudio = null;
        };

        await audio.play();
    } catch (err) {
        console.warn('ElevenLabs TTS failed, falling back to browser speech:', err.message);
        // Fallback to browser SpeechSynthesis with MALE voice
        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            utter.rate = 0.95;
            utter.pitch = 0.85; // deeper pitch for male AI sound
            const voices = speechSynthesis.getVoices();
            // Strongly prefer deep male English voices
            const maleNames = ['David', 'Mark', 'Daniel', 'James', 'Guy', 'Male', 'Google UK English Male'];
            const pref = voices.find(v => maleNames.some(m => v.name.includes(m)) && v.lang.startsWith('en'))
                || voices.find(v => v.name.toLowerCase().includes('male') && v.lang.startsWith('en'))
                || voices.find(v => v.name.includes('Google UK English Male'))
                || voices.find(v => v.name.includes('Microsoft David'))
                || voices.find(v => v.name.includes('Microsoft Mark'))
                || voices.find(v => v.lang.startsWith('en-US'))
                || voices.find(v => v.lang.startsWith('en'));
            if (pref) utter.voice = pref;
            onStart?.();
            utter.onend = () => onEnd?.();
            utter.onerror = () => onEnd?.();
            speechSynthesis.speak(utter);
        } else {
            onError?.(err);
            onEnd?.();
        }
    }
}

/**
 * Stop any currently playing speech
 */
export function stop() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
    }
}

/**
 * Check if currently speaking
 */
export function isSpeakingNow() {
    return currentAudio !== null && !currentAudio.paused;
}
