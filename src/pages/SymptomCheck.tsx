import React, { useState } from 'react';
import { Shield, AlertTriangle, Activity, RefreshCw, ChevronRight, Heart, Brain, Eye, Download, FileText, User, CheckCircle, Languages } from 'lucide-react';
import { useSymptomHistory } from '../hooks/useSymptomHistory';

const SymptomCheck: React.FC = () => {
  const [phase, setPhase] = useState<'symptoms' | 'details' | 'analyzing' | 'results'>('symptoms');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [symptomDetails, setSymptomDetails] = useState<Record<string, { duration: string; severity: string }>>({});
  const [results, setResults] = useState<any[] | null>(null);
  const [activeTab, setActiveTab] = useState<string>('General');
  const [patientInfo, setPatientInfo] = useState({ name: '', age: '', gender: 'Male' });
  
  // NEW: Language state ('en' for English, 'hi' for Hindi)
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  const historyHook = useSymptomHistory();
  const addEntry = historyHook?.addEntry;

  const symptomsData: Record<string, { symptoms: string[]; icon: any }> = {
    General: {
      symptoms: ["Fever", "Fatigue", "Body Ache", "Chills", "Weakness", "Weight Loss", "Nausea", "Loss of Appetite", "Insomnia (Sleep Issues)", "Excessive Sweating", "High Blood Pressure"],
      icon: Activity
    },
    Head: {
      symptoms: ["Headache", "Dizziness", "Migraine", "Scalp Pain", "Sinus Pressure", "Confusion", "Fainting Spells", "Memory Fog", "Anxiety/Panic"],
      icon: Brain
    },
    Chest: {
      symptoms: ["Cough", "Shortness of Breath", "Chest Pain", "Palpitations", "Wheezing", "Heartburn", "Dry Cough", "Throat Tightness"],
      icon: Heart
    },
    "ENT & Eyes": {
      symptoms: ["Sore Throat", "Runny Nose", "Sore Eyes", "Ear Ache", "Nasal Congestion", "Loss of Smell", "Blurred Vision", "Ringing in Ears", "Dry Mouth"],
      icon: Eye
    },
    "Abdomen & Stomach": {
      symptoms: ["Stomach Ache", "Bloating", "Diarrhea", "Vomiting", "Acidity", "Constipation", "Cramps", "Gas/Flatulence", "Indigestion"],
      icon: Activity
    },
    "Skin & Hair": {
      symptoms: ["Rashes", "Itching", "Dry Skin", "Redness", "Swelling", "Hair Loss", "Acne Outbreaks", "Allergic Patches", "Brittle Nails"],
      icon: Shield
    }
  };

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const handleDetailChange = (symptom: string, field: 'duration' | 'severity', value: string) => {
    setSymptomDetails(prev => ({ ...prev, [symptom]: { ...prev[symptom], [field]: value } }));
  };

  const handleDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhase('analyzing');
    const inputs = selectedSymptoms.map(symptom => ({
      name: symptom,
      duration: symptomDetails[symptom]?.duration || "1 day",
      severity: symptomDetails[symptom]?.severity || "mild"
    }));

    try {
      const currentHost = window.location.hostname;
      const backendUrl = `http://${currentHost}:8000/api/predict`;

      const response = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: inputs }),
      });
      const data = await response.json();
      
      if (data.success && data.prediction) {
        setResults(data.prediction);
        setPhase('results');
      } else {
        alert("Diagnostic error.");
        setPhase('symptoms');
      }
    } catch (error) {
      alert(`Backend server se connection nahi ho paya.`);
      setPhase('symptoms');
    }
  };

  const handleDownloadPDF = () => {
    const printContent = document.getElementById('medical-report-print-zone');
    if (!printContent) return;
    const originalBody = document.body.innerHTML;
    document.body.innerHTML = printContent.innerHTML;
    window.print();
    document.body.innerHTML = originalBody;
    window.location.reload(); 
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-slate-50 min-h-screen my-4 rounded-xl shadow-sm">
      {phase === 'symptoms' && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold mb-1 text-slate-800">Select Your Symptoms</h2>
          <p className="text-xs text-slate-400 mb-6">Select all that apply for safe evaluation.</p>
          
          <div className="flex border-b border-slate-200 mb-6 overflow-x-auto gap-2">
            {Object.keys(symptomsData).map(cat => {
              const IconComponent = symptomsData[cat].icon;
              return (
                <button
                  key={cat} type="button" onClick={() => setActiveTab(cat)}
                  className={`flex items-center gap-2 py-2.5 px-4 text-xs font-semibold border-b-2 transition-all ${
                    activeTab === cat ? 'border-teal-600 text-teal-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <IconComponent size={14} /> {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
            {symptomsData[activeTab].symptoms.map(symptom => (
              <button
                key={symptom} type="button" onClick={() => handleSymptomToggle(symptom)}
                className={`p-3 text-xs rounded-lg border text-left transition-all ${
                  selectedSymptoms.includes(symptom)
                    ? 'bg-teal-50 border-teal-500 text-teal-700 font-medium shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {symptom}
              </button>
            ))}
          </div>

          <button
            disabled={selectedSymptoms.length === 0} onClick={() => setPhase('details')}
            className="bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-6 rounded-lg disabled:opacity-50 flex items-center gap-2 text-xs ml-auto"
          >
            Continue <ChevronRight size={14} />
          </button>
        </div>
      )}

      {phase === 'details' && (
        <form onSubmit={handleDetailsSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="mb-6 p-5 border border-teal-100 rounded-xl bg-teal-50/30">
            <h3 className="text-sm font-bold text-teal-800 mb-3 flex items-center gap-1.5"><User size={16} /> Patient Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text" placeholder="Full Name" required value={patientInfo.name}
                onChange={(e) => setPatientInfo({...patientInfo, name: e.target.value})}
                className="p-2 border rounded-md text-xs bg-white"
              />
              <input
                type="number" placeholder="Age" required value={patientInfo.age}
                onChange={(e) => setPatientInfo({...patientInfo, age: e.target.value})}
                className="p-2 border rounded-md text-xs bg-white"
              />
              <select
                value={patientInfo.gender} onChange={(e) => setPatientInfo({...patientInfo, gender: e.target.value})}
                className="p-2 border rounded-md text-xs bg-white"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <h2 className="text-lg font-bold mb-4 text-slate-800">Symptom Metrics</h2>
          {selectedSymptoms.map(symptom => (
            <div key={symptom} className="mb-4 p-4 border rounded-lg bg-slate-50/50 grid grid-cols-1 md:grid-cols-2 gap-4">
              <p className="font-semibold text-xs text-slate-700 md:col-span-2">{symptom}</p>
              <input
                type="text" placeholder="e.g., 3 days" required
                onChange={(e) => handleDetailChange(symptom, 'duration', e.target.value)}
                className="p-2 border rounded-md text-xs bg-white"
              />
              <select
                required onChange={(e) => handleDetailChange(symptom, 'severity', e.target.value)}
                className="p-2 border rounded-md text-xs bg-white"
              >
                <option value="mild">Mild</option>
                <option value="moderate">Moderate</option>
                <option value="severe">Severe</option>
              </select>
            </div>
          ))}
          <div className="flex gap-3 justify-end mt-6">
            <button type="button" onClick={() => setPhase('symptoms')} className="px-4 py-2 border rounded-md text-xs bg-white">Back</button>
            <button type="submit" className="bg-teal-600 text-white font-medium py-2 px-6 rounded-lg text-xs">Run Scan</button>
          </div>
        </form>
      )}

      {phase === 'analyzing' && (
        <div className="bg-white text-center py-16 rounded-xl border">
          <Activity className="mx-auto text-teal-600 animate-spin mb-4" size={40} />
          <h3 className="text-lg font-bold text-slate-800">Analyzing Symptoms...</h3>
        </div>
      )}

      {phase === 'results' && results && (
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 border-b pb-4 gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Clinical Evaluation Diagnostics</h2>
            </div>
            
            {/* NEW: LANGUAGE SWITCHER BUTTONS */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg border">
              <button 
                type="button" onClick={() => setLang('en')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${lang === 'en' ? 'bg-teal-600 text-white shadow' : 'text-slate-600 hover:text-slate-800'}`}
              >
                English
              </button>
              <button 
                type="button" onClick={() => setLang('hi')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${lang === 'hi' ? 'bg-teal-600 text-white shadow' : 'text-slate-600 hover:text-slate-800'}`}
              >
                हिंदी
              </button>
            </div>
          </div>

          <div className="flex gap-2 justify-end mb-4">
            <button onClick={handleDownloadPDF} className="flex items-center gap-1.5 text-xs text-white bg-teal-600 px-3 py-1.5 rounded-md hover:bg-teal-700 shadow-sm"><Download size={14} /> {lang === 'en' ? 'Download PDF Report' : 'रिपोर्ट डाउनलोड करें (PDF)'}</button>
            <button onClick={() => setPhase('symptoms')} className="flex items-center gap-1 text-xs text-teal-600 bg-teal-50 px-3 py-1.5 rounded-md"><RefreshCw size={14} /> {lang === 'en' ? 'Reset' : 'दुबारा जांचें'}</button>
          </div>

          <div id="medical-report-print-zone" className="space-y-6">
            <div className="border-b-2 border-teal-600 pb-4 mb-4">
              <h1 className="text-2xl font-bold text-teal-600">{lang === 'en' ? 'MedAI Hospital Evaluation Summary' : 'MedAI अस्पताल मूल्यांकन रिपोर्ट'}</h1>
              <div className="mt-3 grid grid-cols-3 bg-slate-100 p-3 rounded text-xs text-slate-700">
                <p><b>{lang === 'en' ? 'Patient:' : 'मरीज:'}</b> {patientInfo.name || "N/A"}</p>
                <p><b>{lang === 'en' ? 'Age/Sex:' : 'उम्र/लिंग:'}</b> {patientInfo.age} / {patientInfo.gender}</p>
                <p><b>{lang === 'en' ? 'Date:' : 'दिनांक:'}</b> {new Date().toLocaleDateString('en-IN')}</p>
              </div>
            </div>

            {results.map((res, idx) => (
              <div key={idx} className="border rounded-xl p-5 bg-white space-y-4 shadow-sm">
                <div className="flex justify-between items-center border-b pb-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      {lang === 'en' ? res.disease?.name_en : res.disease?.name_hi}
                    </h3>
                    <p className="text-xs text-teal-600 font-semibold">
                      {lang === 'en' ? 'Specialist Consultant:' : 'विशेषज्ञ डॉक्टर:'} {lang === 'en' ? res.disease?.recommendedDoctor_en : res.disease?.recommendedDoctor_hi}
                    </p>
                  </div>
                  <span className="text-xs bg-teal-50 border px-2 py-1 rounded font-bold">{lang === 'en' ? 'Confidence:' : 'सटीकता:'} {res.confidence}%</span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-700 mb-1 flex items-center gap-1"><FileText size={14}/> {lang === 'en' ? 'Clinical Overview' : 'बीमारी के बारे में जानकारी'}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-3 rounded-lg border">
                    {lang === 'en' ? res.disease?.description_en : res.disease?.description_hi}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50/60 p-4 rounded-lg border">
                    <h4 className="text-xs font-bold text-teal-700 mb-2 flex items-center gap-1"><CheckCircle size={14}/> {lang === 'en' ? 'Underlying Root Causes' : 'मुख्य कारण'}</h4>
                    <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1">
                      {lang === 'en' 
                        ? res.disease?.root_causes_en?.map((rc: string, i: number) => <li key={i}>{rc}</li>)
                        : res.disease?.root_causes_hi?.map((rc: string, i: number) => <li key={i}>{rc}</li>)
                      }
                    </ul>
                  </div>

                  <div className="bg-red-50/40 p-4 rounded-lg border border-red-100">
                    <h4 className="text-xs font-bold text-red-800 mb-2 flex items-center gap-1"><AlertTriangle size={14}/> {lang === 'en' ? 'Severity Red Flags' : 'खतरे के लक्षण (Emergency)'}</h4>
                    <ul className="list-disc pl-4 text-xs text-red-700 space-y-1">
                      {lang === 'en'
                        ? res.disease?.severity_indicators_en?.map((si: string, i: number) => <li key={i}>{si}</li>)
                        : res.disease?.severity_indicators_hi?.map((si: string, i: number) => <li key={i}>{si}</li>)
                      }
                    </ul>
                  </div>
                </div>

                <div className="bg-amber-50/30 p-4 rounded-lg border border-amber-100">
                  <h4 className="text-xs font-bold text-amber-800 mb-1 flex items-center gap-1">💡 {lang === 'en' ? 'Lifestyle Adjustments' : 'जीवनशैली में बदलाव और सुझाव'}</h4>
                  <ul className="list-disc pl-4 text-xs text-amber-700 space-y-1">
                    {lang === 'en'
                      ? res.disease?.lifestyle_tips_en?.map((lt: string, i: number) => <li key={i}>{lt}</li>)
                      : res.disease?.lifestyle_tips_hi?.map((lt: string, i: number) => <li key={i}>{lt}</li>)
                    }
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50/50 p-4 rounded-lg border">
                    <h4 className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1"><Shield size={14}/> {lang === 'en' ? 'Standard Precautions' : 'सावधानियां और बचाव'}</h4>
                    <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1">
                      {lang === 'en'
                        ? res.disease?.precautions_en?.map((p: any, i: any) => <li key={i}>{p}</li>)
                        : res.disease?.precautions_hi?.map((p: any, i: any) => <li key={i}>{p}</li>)
                      }
                    </ul>
                  </div>

                  <div className="bg-slate-50/50 p-4 rounded-lg border">
                    <h4 className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1"><Activity size={14}/> {lang === 'en' ? 'Suggested Medicines' : 'सुझाई गई दवाएं'}</h4>
                    <div className="space-y-2">
                      {res.disease?.suggestedMedicines?.map((med: any, i: any) => (
                        <div key={i} className="text-xs bg-white p-2 rounded border flex justify-between">
                          <span><b>{med.name}</b> ({med.type})</span>
                          <span className="text-slate-500">{lang === 'en' ? med.dosage_en : med.dosage_hi}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomCheck;