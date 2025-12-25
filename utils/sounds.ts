import { Audio } from 'expo-av';

// Sound effects using system/bundled sounds
let addSound: Audio.Sound | null = null;
let completeSound: Audio.Sound | null = null;
let deleteSound: Audio.Sound | null = null;

// Simple tone generator using short audio
// Since we can't easily bundle custom sounds, we'll use haptic feedback as primary
// and try to play system sounds

export const initSounds = async () => {
    try {
        await Audio.setAudioModeAsync({
            playsInSilentModeIOS: false,
            staysActiveInBackground: false,
        });
    } catch (error) {
        console.log('Audio init error:', error);
    }
};

// Play a simple beep sound effect using frequency
export const playAddSound = async () => {
    try {
        // Create a simple success sound
        const { sound } = await Audio.Sound.createAsync(
            { uri: 'https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg' },
            { shouldPlay: true, volume: 0.5 }
        );
        addSound = sound;

        // Unload after playing
        sound.setOnPlaybackStatusUpdate((status) => {
            if (status.isLoaded && status.didJustFinish) {
                sound.unloadAsync();
            }
        });
    } catch (error) {
        console.log('Add sound error:', error);
    }
};

export const playCompleteSound = async () => {
    try {
        const { sound } = await Audio.Sound.createAsync(
            { uri: 'https://actions.google.com/sounds/v1/cartoon/pop.ogg' },
            { shouldPlay: true, volume: 0.5 }
        );
        completeSound = sound;

        sound.setOnPlaybackStatusUpdate((status) => {
            if (status.isLoaded && status.didJustFinish) {
                sound.unloadAsync();
            }
        });
    } catch (error) {
        console.log('Complete sound error:', error);
    }
};

export const playDeleteSound = async () => {
    try {
        const { sound } = await Audio.Sound.createAsync(
            { uri: 'https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg' },
            { shouldPlay: true, volume: 0.4 }
        );
        deleteSound = sound;

        sound.setOnPlaybackStatusUpdate((status) => {
            if (status.isLoaded && status.didJustFinish) {
                sound.unloadAsync();
            }
        });
    } catch (error) {
        console.log('Delete sound error:', error);
    }
};

// Cleanup function
export const unloadSounds = async () => {
    try {
        if (addSound) await addSound.unloadAsync();
        if (completeSound) await completeSound.unloadAsync();
        if (deleteSound) await deleteSound.unloadAsync();
    } catch (error) {
        console.log('Unload sounds error:', error);
    }
};
