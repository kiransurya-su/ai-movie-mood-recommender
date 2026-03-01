import React, { useState } from 'react';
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

export default function MoodSelector({ currentMood, onSelectMood, onTextSubmit, isLoading, aiMode }) {
    const [textInput, setTextInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (textInput.trim() && !isLoading) {
            onTextSubmit(textInput.trim());
        }
    };

    return (
        <div className={`mood-selector ${(currentMood || aiMode) ? 'has-selection' : ''}`}>
            {!(currentMood || aiMode) && <h2 className="mood-prompt">How are you feeling today?</h2>}

            <form className="ai-mood-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="ai-mood-input"
                    placeholder="Describe your feelings... (e.g., I feel empty after my breakup)"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    disabled={isLoading}
                />
                <button type="submit" className="ai-mood-submit" disabled={isLoading || !textInput.trim()}>
                    {isLoading ? 'Detecting...' : 'Detect Mood'}
                </button>
            </form>

            {!(currentMood || aiMode) && (
                <div className="mood-divider">
                    <span>OR SELECT A MOOD</span>
                </div>
            )}

            <div className="mood-grid">
                {MOODS.map((mood) => (
                    <button
                        key={mood.id}
                        className={`mood-card ${currentMood === mood.id && !aiMode ? 'selected' : ''}`}
                        onClick={() => {
                            setTextInput('');
                            onSelectMood(mood.id);
                        }}
                        disabled={isLoading}
                    >
                        <span className="mood-emoji">{mood.emoji}</span>
                        <span className="mood-label">{mood.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
