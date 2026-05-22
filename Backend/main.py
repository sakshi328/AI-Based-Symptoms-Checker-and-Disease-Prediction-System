import os
import json
import re
import asyncio
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any
from google import genai
from google.genai import types

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GOOGLE_API_KEY = os.environ.get("GEMINI_API_KEY", "AIzaSyCyhJi0i_VbPSrQfl8xsRvNyaonk4SS-Hw")
client = genai.Client(api_key=GOOGLE_API_KEY)

class SymptomInput(BaseModel):
    symptoms: Any

@app.post("/api/predict")
async def predict_disease(input_data: SymptomInput):
    try:
        raw_symptoms = input_data.symptoms
        symptoms_list = json.loads(raw_symptoms) if isinstance(raw_symptoms, str) else raw_symptoms

        prompt = f"""
        You are an expert Senior Medical Diagnostic Specialist AI. Analyze the patient symptom(s): {symptoms_list}
        
        Provide a comprehensive evaluation. 
        CRITICAL REQUIREMENT: For disease details, provide BOTH English and Hindi translations as structured below. The Hindi text should use simple, easy-to-understand Hindi words (written in Devanagari script, e.g., "यह एक सामान्य वायरल बुखार है").

        Return the response STRICTLY as a valid JSON array matching this exact format structure. Do NOT wrap in markdown syntax.

        [
          {{
            "confidence": 90,
            "riskLevel": "high",
            "matchedSymptoms": ["Fever"],
            "reasoning": "Clinical breakdown.",
            "disease": {{
              "id": "cond_01",
              "name_en": "Malaria",
              "name_hi": "मलेरिया",
              "description_en": "Detailed description in English.",
              "description_hi": "मलेरिया के बारे में पूरी जानकारी हिंदी में।",
              "root_causes_en": ["Mosquito bite"],
              "root_causes_hi": ["मच्छर के काटने से"],
              "severity_indicators_en": ["High fever with chills"],
              "severity_indicators_hi": ["ठंड के साथ तेज बुखार आना"],
              "lifestyle_tips_en": ["Rest and stay hydrated"],
              "lifestyle_tips_hi": ["आराम करें और भरपूर पानी पिएं"],
              "precautions_en": ["Use mosquito nets"],
              "precautions_hi": ["मच्छरदानी का उपयोग करें"],
              "recommendedDoctor_en": "General Physician",
              "recommendedDoctor_hi": "सामान्य चिकित्सक (General Physician)",
              "suggestedMedicines": [
                {{"name": "Paracetamol", "dosage_en": "Twice daily", "dosage_hi": "दिन में दो बार", "type": "Tablet"}}
              ]
            }}
          }}
        ]
        """
        
        loop = asyncio.get_event_loop()
        response = await loop.run_in_executor(
            None, 
            lambda: client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    temperature=0.2
                )
            )
        )
        
        raw_text = response.text.strip()
        match = re.search(r'\[.*\]', raw_text, re.DOTALL)
        clean_json = match.group(0) if match else raw_text

        return {"success": True, "prediction": json.loads(clean_json)}
        
    except Exception as e:
        return {"success": False, "error": str(e)}