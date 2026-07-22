import math
import random
from typing import Dict, Any, List

def predict_event_analytics(category: str, capacity: int, priority: str) -> Dict[str, Any]:
    """Predict attendance, dropout rate, and success score based on event attributes."""
    base_fill_rate = 0.85 if priority == "High" else 0.72
    if category in ["Hackathon", "Workshop"]:
        base_fill_rate += 0.10

    predicted_registrations = min(int(capacity * (base_fill_rate + 0.05)), capacity)
    predicted_attendance = int(predicted_registrations * 0.82)
    expected_dropout_rate = round(100 - (predicted_attendance / max(1, predicted_registrations) * 100), 1)

    predicted_volunteers = max(2, math.ceil(predicted_attendance / 25))
    predicted_sponsors_needed = 2 if capacity < 200 else 5

    success_score = min(99, int(80 + (predicted_attendance / max(1, capacity) * 15)))

    return {
        "predicted_registrations": predicted_registrations,
        "predicted_attendance": predicted_attendance,
        "dropout_rate_pct": expected_dropout_rate,
        "required_volunteers": predicted_volunteers,
        "recommended_sponsors": predicted_sponsors_needed,
        "event_success_score": success_score,
        "insights": [
            f"High demand expected for {category} event. Allocate at least {predicted_volunteers} volunteers.",
            f"Estimated attendance is {predicted_attendance} participants ({100 - expected_dropout_rate:.0f}% turnout rate).",
            "Optimal timing: 10:00 AM - 4:00 PM for maximum participant retention."
        ]
    }

def analyze_sentiment(text: str) -> Dict[str, Any]:
    """Offline Sentiment and Emotion classifier."""
    pos_words = ["great", "awesome", "excellent", "amazing", "smooth", "informative", "best", "loved", "good", "well"]
    neg_words = ["bad", "poor", "delayed", "boring", "crowded", "loud", "issue", "worst", "hate", "problem"]

    text_lower = text.lower()
    pos_count = sum(1 for w in pos_words if w in text_lower)
    neg_count = sum(1 for w in neg_words if w in text_lower)

    if pos_count > neg_count:
        sentiment = "Positive"
        score = min(0.95, 0.6 + (pos_count * 0.1))
        emotion = "Joyful / Satisfied"
    elif neg_count > pos_count:
        sentiment = "Negative"
        score = max(0.1, 0.4 - (neg_count * 0.1))
        emotion = "Frustrated / Disappointed"
    else:
        sentiment = "Neutral"
        score = 0.5
        emotion = "Neutral / Constructive"

    return {
        "sentiment": sentiment,
        "confidence_score": round(score, 2),
        "primary_emotion": emotion,
        "key_phrases": [w for w in (pos_words + neg_words) if w in text_lower]
    }
