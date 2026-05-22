# MedAI: Full-Stack AI-Based Symptom Checker & Disease Prediction System

[cite_start]MedAI is a production-grade, full-stack healthcare web application designed to bridge the gap between complex clinical data and patient accessibility[cite: 6, 23]. [cite_start]Powered by a robust frontend architecture and a highly performant **FastAPI** microservice on the backend, the platform leverages **Google's GenAI SDK (`gemini-2.5-flash`)** to evaluate multi-symptom user inputs and predict potential conditions.

The core engineering highlight of this system is a custom **Dual-Language JSON Package Strategy** that enables zero-latency, client-side dynamic localization between **English and Hindi** with 0ms UI delay and zero additional LLM token overhead.

---

## 🚀 Key Features

- [cite_start]**Multi-Dimensional Clinical Intake Form:** Captures complex user parameters such as symptom **Duration** and **Severity** (Mild, Moderate, Severe) to simulate a real-world triage sequence.
- **Deterministic AI Diagnostics:** Enforces a rigid JSON data contract natively on the LLM layer using `response_mime_type="application/json"` to completely eliminate text randomness and parsing errors.
- **Deep Clinical Insights:** Extracts critical health metrics beyond basic lookups, including **Pathophysiological Root Causes**, **Severity Red Flags** (Emergency hospitalization triggers), and **Lifestyle/Home-Care Protocols**.
- **Zero-Latency Bilingual Toggle:** Instantly switches the entire user interface and medical data view between English and Hindi (Devanagari script) completely on the client-side memory layout.
- **Automated Prescriptive PDF Generation:** Allows users to download a beautifully formatted clinical evaluation summary that dynamically prints in the user's active localized language choice.
- **Multi-Device Network Adaptability:** Configured with dynamic network bindings to bypass local loopback errors, allowing cross-device validation testing across mobile and web interfaces seamlessly.

---

## 🏗️ System Architecture & Tech Stack

### Frontend:

- [cite_start]**React.js & TypeScript:** For type-safe component design, efficient lifecycle state management, and strict data contracts.
- **Tailwind CSS:** For constructing a clean, scannable, and fully responsive medical dashboard layout.

### Backend Microservice:

- [cite_start]**FastAPI (Python):** Selected for its production-grade asynchronous running speed (`async/await`) and native compatibility with modern AI and data pipelines[cite: 10].
- **Uvicorn:** An ASGI web server implementation utilized to manage concurrent incoming network traffic.

### Core GenAI Layer:

- [cite_start]**Google GenAI Client SDK (`gemini-2.5-flash`):** Utilized for fast inference speed, low execution cost, and strict schema obedience[cite: 35].

---

## ⚡ Engineering Optimization Highlight: Dual-Language JSON Package

### The Problem:

Standard localization frameworks trigger a separate machine-translation API call or hit the LLM with a secondary query whenever a user toggles the language view. This introduces a **2–3 second operational lag** and **doubles token transaction costs** on the API subscription pipeline.

### The Solution:

The backend prompt forces the Generative AI engine to output a pre-bundled, bilingual matrix inside a single token lifecycle. The model generates both languages simultaneously within matching key pairs (e.g., `description_en` and `description_hi`).

```json
[
  {
    "confidence": 90,
    "disease": {
      "name_en": "Malaria",
      "name_hi": "मलेरिया",
      "description_en": "Detailed clinical overview in English...",
      "description_hi": "मलेरिया के बारे में पूरी जानकारी हिंदी में..."
    }
  }
]
```
