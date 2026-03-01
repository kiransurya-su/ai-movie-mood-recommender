import React from 'react';
import './MoodSelector.css';

const MOODS = [
    { id: 'happy', label: 'Happy', emoji: '😊' },
    { id: 'sadness', label: 'Sad', emoji: '😢' },
    { id: 'lonely', label: 'Lonely', emoji: '🚶‍♂️' },
    { id: 'motivated', label: 'Motivated', emoji: '🔥' },
    { id: 'nostalgic', label: 'Nostalgic', emoji: '📻' },
    { id: 'action', label: 'Action', emoji: '⚔️' },
    { id: 'joy', label: 'Joy', emoji: '✨' },
    { id: 'fear', label: 'Fear', emoji: '😨' },
    { id: 'anger', label: 'Anger', emoji: '😡' },
    { id: 'surprise', label: 'Surprise', emoji: '😮' },
    { id: 'disgust', label: 'Disgust', emoji: '🤢' },
    { id: 'love', label: 'Love', emoji: '❤️' },
];

export default function MoodSelector({ currentMood, onSelectMood, isLoading }) {
    return (
        <div className={`mood-selector ${currentMood ? 'has-selection' : ''}`}>
            {!currentMood && <h2 className="mood-prompt">How are you feeling today?</h2>}

            <div className="mood-grid">
                {MOODS.map((mood) => (
                    <button
                        key={mood.id}
                        className={`mood-card ${currentMood === mood.id ? 'selected' : ''}`}
                        onClick={() => onSelectMood(mood.id)}
                        disabled={isLoading && currentMood === mood.id}
                    >
                        <span className="mood-emoji">{mood.emoji}</span>
                        <span className="mood-label">{mood.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
