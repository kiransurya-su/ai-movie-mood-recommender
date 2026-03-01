from fastapi import FastAPI
from pydantic import BaseModel
from transformers import pipeline

app = FastAPI()

# Load emotion classifier
classifier = pipeline(
    "text-classification",
    model="j-hartmann/emotion-english-distilroberta-base"
)

class TextInput(BaseModel):
    text: str

@app.post("/predict")
def predict_emotion(input: TextInput):
    result = classifier(input.text)

    # result format:
    # [{'label': 'joy', 'score': 0.87}]

    top = result[0]

    return {
        "emotion": top["label"].lower(),
        "confidence": round(top["score"], 3)
    }