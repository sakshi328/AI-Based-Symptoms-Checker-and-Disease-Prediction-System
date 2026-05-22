import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "welcome": "Your Health, Decoded by AI",
            "subtitle": "Experience the future of personal healthcare. Analyze symptoms, track vitals, and get instant medical insights.",
            "start_check": "Check Symptoms",
            "dashboard": "Dashboard",
            "history": "History",
            "doctors": "Doctors",
            "about": "About",
            "sos": "SOS",
            "language": "Language",
            "symptom_selector_title": "Select Your Symptoms",
            "analyze_button": "Analyze Symptoms",
            "continue_details": "Continue to Details",
            "results_title": "Analysis Results",
            "high_risk_warning": "High Risk Warning",
            "disclaimer": "This application is for educational purposes only. Always consult a qualified healthcare professional.",
            "find_doctors": "Find Nearby Doctors",
            "export_pdf": "Export PDF Report",
            "check_new": "Check New Symptoms",
            "general": "General",
            "respiratory": "Respiratory",
            "digestive": "Digestive",
            "neurological": "Neurological",
            "skin": "Skin",
            "musculoskeletal": "Musculoskeletal",
            "urinary": "Urinary",
            "cardiovascular": "Cardiovascular"
        }
    },
    hi: {
        translation: {
            "welcome": "आपका स्वास्थ्य, AI द्वारा समझा गया",
            "subtitle": "व्यक्तिगत स्वास्थ्य सेवा के भविष्य का अनुभव करें। लक्षणों का विश्लेषण करें और तत्काल चिकित्सा जानकारी प्राप्त करें।",
            "start_check": "लक्षण जांचें",
            "dashboard": "डैशबोर्ड",
            "history": "इतिहास",
            "doctors": "डॉक्टर",
            "about": "हमारे बारे में",
            "sos": "आपातकालीन",
            "language": "भाषा",
            "symptom_selector_title": "अपने लक्षण चुनें",
            "analyze_button": "लक्षणों का विश्लेषण करें",
            "continue_details": "विवरण के लिए आगे बढ़ें",
            "results_title": "विश्लेषण परिणाम",
            "high_risk_warning": "उच्च जोखिम चेतावनी",
            "disclaimer": "यह एप्लिकेशन केवल शैक्षिक उद्देश्यों के लिए है। हमेशा किसी योग्य स्वास्थ्य पेशेवर से सलाह लें।",
            "find_doctors": "नज़दीकी डॉक्टर खोजें",
            "export_pdf": "PDF रिपोर्ट प्राप्त करें",
            "check_new": "नए लक्षण जांचें",
            "general": "सामान्य",
            "respiratory": "श्वसन",
            "digestive": "पाचन",
            "neurological": "न्यूरोलॉजिकल",
            "skin": "त्वचा",
            "musculoskeletal": "मांसपेशियों",
            "urinary": "मूत्र",
            "cardiovascular": "हृदय"
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
