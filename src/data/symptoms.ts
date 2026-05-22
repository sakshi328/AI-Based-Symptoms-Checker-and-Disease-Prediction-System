// Type-safe symptom and disease interfaces for the health prediction system

export interface Symptom {
  id: string;
  name: string;
  category: 'general' | 'respiratory' | 'digestive' | 'neurological' | 'skin' | 'musculoskeletal' | 'urinary' | 'cardiovascular';
}

export interface Medicine {
  name: string;
  type: string;
  dosage: string;
  note: string;
}

export interface Disease {
  id: string;
  name: string;
  description: string;
  precautions: string[];
  recommendedDoctor: string;
  severity: 'low' | 'medium' | 'high';
  symptoms: string[]; // Array of symptom IDs
  suggestedMedicines: Medicine[];
}

export const symptoms: Symptom[] = [
  // General Symptoms
  { id: 'fever', name: 'Fever', category: 'general' },
  { id: 'fatigue', name: 'Fatigue', category: 'general' },
  { id: 'weakness', name: 'Weakness', category: 'general' },
  { id: 'chills', name: 'Chills', category: 'general' },
  { id: 'sweating', name: 'Excessive Sweating', category: 'general' },
  { id: 'weight-loss', name: 'Unexplained Weight Loss', category: 'general' },
  { id: 'body-ache', name: 'Body Ache', category: 'general' },
  { id: 'loss-smell', name: 'Loss of Smell', category: 'general' },
  { id: 'loss-taste', name: 'Loss of Taste', category: 'general' },
  { id: 'increased-thirst', name: 'Increased Thirst', category: 'general' },
  { id: 'increased-hunger', name: 'Increased Hunger', category: 'general' },
  { id: 'night-sweats', name: 'Night Sweats', category: 'general' },
  
  // Respiratory Symptoms
  { id: 'cough', name: 'Cough', category: 'respiratory' },
  { id: 'runny-nose', name: 'Runny Nose', category: 'respiratory' },
  { id: 'sore-throat', name: 'Sore Throat', category: 'respiratory' },
  { id: 'shortness-breath', name: 'Shortness of Breath', category: 'respiratory' },
  { id: 'wheezing', name: 'Wheezing', category: 'respiratory' },
  { id: 'sneezing', name: 'Sneezing', category: 'respiratory' },
  { id: 'chest-tightness', name: 'Chest Tightness', category: 'respiratory' },
  { id: 'dry-cough', name: 'Dry Cough', category: 'respiratory' },
  { id: 'productive-cough', name: 'Productive Cough (with mucus)', category: 'respiratory' },
  
  // Digestive Symptoms
  { id: 'nausea', name: 'Nausea', category: 'digestive' },
  { id: 'vomiting', name: 'Vomiting', category: 'digestive' },
  { id: 'diarrhea', name: 'Diarrhea', category: 'digestive' },
  { id: 'stomach-pain', name: 'Stomach Pain', category: 'digestive' },
  { id: 'loss-appetite', name: 'Loss of Appetite', category: 'digestive' },
  { id: 'bloating', name: 'Bloating', category: 'digestive' },
  { id: 'dehydration', name: 'Dehydration', category: 'digestive' },
  { id: 'constipation', name: 'Constipation', category: 'digestive' },
  { id: 'abdominal-cramps', name: 'Abdominal Cramps', category: 'digestive' },
  
  // Neurological Symptoms
  { id: 'headache', name: 'Headache', category: 'neurological' },
  { id: 'migraine', name: 'Severe Migraine', category: 'neurological' },
  { id: 'dizziness', name: 'Dizziness', category: 'neurological' },
  { id: 'light-sensitivity', name: 'Light Sensitivity', category: 'neurological' },
  { id: 'blurred-vision', name: 'Blurred Vision', category: 'neurological' },
  { id: 'confusion', name: 'Confusion', category: 'neurological' },
  { id: 'numbness', name: 'Numbness/Tingling', category: 'neurological' },
  { id: 'slow-healing', name: 'Slow Healing Wounds', category: 'neurological' },
  
  // Skin Symptoms
  { id: 'rash', name: 'Skin Rash', category: 'skin' },
  { id: 'itching', name: 'Itching', category: 'skin' },
  { id: 'hives', name: 'Hives', category: 'skin' },
  { id: 'swelling', name: 'Swelling', category: 'skin' },
  { id: 'redness', name: 'Skin Redness', category: 'skin' },
  { id: 'bleeding-gums', name: 'Bleeding Gums', category: 'skin' },
  { id: 'petechiae', name: 'Red Spots on Skin (Petechiae)', category: 'skin' },
  
  // Musculoskeletal Symptoms
  { id: 'joint-pain', name: 'Joint Pain', category: 'musculoskeletal' },
  { id: 'muscle-pain', name: 'Muscle Pain', category: 'musculoskeletal' },
  { id: 'stiffness', name: 'Joint Stiffness', category: 'musculoskeletal' },
  { id: 'swollen-joints', name: 'Swollen Joints', category: 'musculoskeletal' },
  { id: 'back-pain', name: 'Back Pain', category: 'musculoskeletal' },
  { id: 'eye-pain', name: 'Pain Behind Eyes', category: 'musculoskeletal' },
  
  // Urinary Symptoms
  { id: 'burning-urination', name: 'Burning Urination', category: 'urinary' },
  { id: 'frequent-urination', name: 'Frequent Urination', category: 'urinary' },
  { id: 'cloudy-urine', name: 'Cloudy Urine', category: 'urinary' },
  { id: 'pelvic-pain', name: 'Pelvic Pain', category: 'urinary' },
  { id: 'blood-urine', name: 'Blood in Urine', category: 'urinary' },
  
  // Cardiovascular Symptoms
  { id: 'chest-pain', name: 'Chest Pain', category: 'cardiovascular' },
  { id: 'palpitations', name: 'Heart Palpitations', category: 'cardiovascular' },
  { id: 'high-bp', name: 'High Blood Pressure', category: 'cardiovascular' },
  { id: 'shortness-exertion', name: 'Shortness of Breath on Exertion', category: 'cardiovascular' },
  { id: 'swollen-ankles', name: 'Swollen Ankles/Feet', category: 'cardiovascular' },
  { id: 'irregular-heartbeat', name: 'Irregular Heartbeat', category: 'cardiovascular' },
];

export const diseases: Disease[] = [
  {
    id: 'viral-fever',
    name: 'Viral Fever',
    description: 'A viral infection causing elevated body temperature, typically accompanied by body aches and fatigue. Most viral fevers are self-limiting and resolve within a week with proper rest and hydration.',
    precautions: [
      'Rest adequately and avoid strenuous activities',
      'Stay well-hydrated with water, soups, and electrolyte drinks',
      'Take fever-reducing medication as prescribed',
      'Monitor temperature regularly',
      'Isolate to prevent spreading the infection'
    ],
    recommendedDoctor: 'General Physician',
    severity: 'low',
    symptoms: ['fever', 'fatigue', 'body-ache', 'chills', 'sweating', 'weakness'],
    suggestedMedicines: [
      { name: 'Paracetamol (Acetaminophen)', type: 'Antipyretic', dosage: '500-650mg every 4-6 hours', note: 'Do not exceed 4g/day' },
      { name: 'Ibuprofen', type: 'NSAID/Antipyretic', dosage: '200-400mg every 6-8 hours', note: 'Take with food' },
      { name: 'Oral Rehydration Salts (ORS)', type: 'Electrolyte', dosage: 'As needed', note: 'Mix with clean water as directed' }
    ]
  },
  {
    id: 'common-cold',
    name: 'Common Cold',
    description: 'A viral infection of the upper respiratory tract causing nasal congestion, sneezing, and mild discomfort. It is highly contagious but typically resolves within 7-10 days.',
    precautions: [
      'Get plenty of rest to help your body fight the infection',
      'Drink warm fluids like herbal tea and chicken soup',
      'Use a humidifier to ease congestion',
      'Wash hands frequently to prevent spreading',
      'Avoid close contact with others during peak symptoms'
    ],
    recommendedDoctor: 'General Physician / ENT Specialist',
    severity: 'low',
    symptoms: ['runny-nose', 'sneezing', 'sore-throat', 'cough', 'headache', 'fatigue'],
    suggestedMedicines: [
      { name: 'Cetirizine', type: 'Antihistamine', dosage: '10mg once daily', note: 'May cause drowsiness' },
      { name: 'Pseudoephedrine', type: 'Decongestant', dosage: '60mg every 4-6 hours', note: 'Avoid if you have high blood pressure' },
      { name: 'Throat Lozenges', type: 'Soothing', dosage: 'As needed', note: 'Dissolve slowly in mouth' }
    ]
  },
  {
    id: 'asthma',
    name: 'Asthma',
    description: 'A chronic respiratory condition causing inflammation and narrowing of the airways, leading to breathing difficulties. Symptoms can be triggered by allergens, exercise, or stress.',
    precautions: [
      'Keep rescue inhaler accessible at all times',
      'Avoid known triggers like dust, pollen, and smoke',
      'Take prescribed controller medications regularly',
      'Create an asthma action plan with your doctor',
      'Monitor peak flow readings as recommended'
    ],
    recommendedDoctor: 'Pulmonologist',
    severity: 'medium',
    symptoms: ['shortness-breath', 'wheezing', 'chest-tightness', 'cough', 'dry-cough'],
    suggestedMedicines: [
      { name: 'Salbutamol Inhaler', type: 'Bronchodilator (Rescue)', dosage: '1-2 puffs as needed', note: 'Use spacer for better delivery' },
      { name: 'Budesonide Inhaler', type: 'Corticosteroid (Controller)', dosage: '1-2 puffs twice daily', note: 'Rinse mouth after use' },
      { name: 'Montelukast', type: 'Leukotriene Modifier', dosage: '10mg once daily at bedtime', note: 'For prevention of symptoms' }
    ]
  },
  {
    id: 'food-poisoning',
    name: 'Food Poisoning',
    description: 'An illness caused by consuming contaminated food or water, resulting in gastrointestinal symptoms. Most cases resolve within 48 hours but severe cases may require medical attention.',
    precautions: [
      'Stay hydrated with clear fluids and oral rehydration solutions',
      'Rest your stomach by eating bland foods initially',
      'Avoid dairy, caffeine, and fatty foods during recovery',
      'Wash hands thoroughly before eating',
      'Seek medical help if symptoms persist beyond 48 hours'
    ],
    recommendedDoctor: 'Gastroenterologist / General Physician',
    severity: 'medium',
    symptoms: ['nausea', 'vomiting', 'diarrhea', 'stomach-pain', 'fever', 'dehydration', 'abdominal-cramps'],
    suggestedMedicines: [
      { name: 'Oral Rehydration Salts (ORS)', type: 'Electrolyte', dosage: 'After each loose motion', note: 'Critical for preventing dehydration' },
      { name: 'Ondansetron', type: 'Antiemetic', dosage: '4-8mg every 8 hours', note: 'For severe nausea/vomiting' },
      { name: 'Loperamide', type: 'Antidiarrheal', dosage: '4mg initially, then 2mg after each loose stool', note: 'Max 16mg/day. Avoid if fever present' }
    ]
  },
  {
    id: 'migraine',
    name: 'Migraine',
    description: 'A neurological condition causing intense, throbbing headaches often accompanied by sensitivity to light and sound. Migraines can significantly impact daily activities and may last hours to days.',
    precautions: [
      'Rest in a quiet, dark room during episodes',
      'Apply cold compresses to the forehead',
      'Identify and avoid personal migraine triggers',
      'Maintain regular sleep and meal schedules',
      'Consider preventive medications if attacks are frequent'
    ],
    recommendedDoctor: 'Neurologist',
    severity: 'medium',
    symptoms: ['migraine', 'headache', 'nausea', 'light-sensitivity', 'blurred-vision', 'dizziness'],
    suggestedMedicines: [
      { name: 'Sumatriptan', type: 'Triptan (Acute)', dosage: '50-100mg at onset', note: 'Do not use more than 2 doses in 24 hours' },
      { name: 'Ibuprofen', type: 'NSAID', dosage: '400-600mg at onset', note: 'Take with food' },
      { name: 'Propranolol', type: 'Beta-blocker (Preventive)', dosage: '40-80mg twice daily', note: 'For frequent migraines - requires prescription' }
    ]
  },
  {
    id: 'skin-allergy',
    name: 'Skin Allergy (Allergic Dermatitis)',
    description: 'An immune system reaction causing skin inflammation, redness, and itching upon contact with allergens. Common triggers include certain foods, medications, cosmetics, or environmental factors.',
    precautions: [
      'Identify and avoid the allergen causing the reaction',
      'Use hypoallergenic and fragrance-free products',
      'Apply prescribed antihistamine creams or oral medications',
      'Keep skin moisturized with gentle lotions',
      'Avoid scratching to prevent infection'
    ],
    recommendedDoctor: 'Dermatologist / Allergist',
    severity: 'low',
    symptoms: ['rash', 'itching', 'hives', 'swelling', 'redness'],
    suggestedMedicines: [
      { name: 'Cetirizine', type: 'Antihistamine', dosage: '10mg once daily', note: 'Non-drowsy formula available' },
      { name: 'Hydrocortisone Cream 1%', type: 'Topical Corticosteroid', dosage: 'Apply thin layer 2-3 times daily', note: 'Do not use on face for more than 7 days' },
      { name: 'Calamine Lotion', type: 'Soothing Agent', dosage: 'Apply as needed', note: 'Provides cooling relief from itching' }
    ]
  },
  {
    id: 'tonsillitis',
    name: 'Tonsillitis',
    description: 'Inflammation of the tonsils, usually caused by viral or bacterial infection, resulting in severe sore throat and difficulty swallowing. Bacterial tonsillitis may require antibiotic treatment.',
    precautions: [
      'Gargle with warm salt water several times a day',
      'Consume soft, easy-to-swallow foods',
      'Stay hydrated with warm fluids',
      'Rest your voice and body',
      'Complete the full course of antibiotics if prescribed'
    ],
    recommendedDoctor: 'ENT Specialist (Otolaryngologist)',
    severity: 'medium',
    symptoms: ['sore-throat', 'fever', 'swelling', 'headache', 'fatigue', 'loss-appetite'],
    suggestedMedicines: [
      { name: 'Amoxicillin', type: 'Antibiotic', dosage: '500mg every 8 hours for 10 days', note: 'Only if bacterial infection confirmed' },
      { name: 'Ibuprofen', type: 'NSAID/Analgesic', dosage: '400mg every 6-8 hours', note: 'Reduces pain and inflammation' },
      { name: 'Benzydamine Throat Spray', type: 'Local Analgesic', dosage: '4-8 sprays every 1.5-3 hours', note: 'Provides local pain relief' }
    ]
  },
  {
    id: 'heart-risk',
    name: 'Heart-Related Risk Indicator',
    description: 'Symptoms suggesting potential cardiovascular issues that warrant immediate medical evaluation. This is a warning indicator and does not constitute a diagnosis. Please consult a cardiologist promptly.',
    precautions: [
      'Seek immediate medical attention if symptoms are severe',
      'Avoid physical exertion until evaluated by a doctor',
      'Monitor blood pressure regularly',
      'Keep a record of symptom occurrences',
      'Do not ignore persistent or recurring symptoms'
    ],
    recommendedDoctor: 'Cardiologist (Urgent Consultation Recommended)',
    severity: 'high',
    symptoms: ['chest-pain', 'palpitations', 'shortness-breath', 'shortness-exertion', 'dizziness', 'sweating', 'irregular-heartbeat', 'swollen-ankles'],
    suggestedMedicines: [
      { name: 'Aspirin (Low-dose)', type: 'Antiplatelet', dosage: '75-81mg once daily', note: 'Only under doctor supervision' },
      { name: 'Nitroglycerin', type: 'Vasodilator (Emergency)', dosage: 'As prescribed for acute chest pain', note: 'Seek emergency care immediately' },
      { name: 'Consult Doctor Immediately', type: 'Professional Care', dosage: 'N/A', note: 'Do not self-medicate for heart symptoms' }
    ]
  },
  {
    id: 'uti',
    name: 'Urinary Tract Infection (UTI)',
    description: 'A bacterial infection affecting the urinary system, most commonly the bladder. UTIs are more common in women and typically respond well to antibiotic treatment when diagnosed early.',
    precautions: [
      'Drink plenty of water to flush out bacteria',
      'Urinate frequently and avoid holding urine',
      'Maintain proper hygiene practices',
      'Complete the full course of prescribed antibiotics',
      'Avoid irritants like caffeine and alcohol during treatment'
    ],
    recommendedDoctor: 'Urologist / General Physician',
    severity: 'medium',
    symptoms: ['burning-urination', 'frequent-urination', 'cloudy-urine', 'pelvic-pain', 'fever', 'blood-urine'],
    suggestedMedicines: [
      { name: 'Nitrofurantoin', type: 'Antibiotic', dosage: '100mg twice daily for 5-7 days', note: 'Take with food' },
      { name: 'Phenazopyridine', type: 'Urinary Analgesic', dosage: '200mg three times daily', note: 'May turn urine orange - this is normal' },
      { name: 'Cranberry Extract', type: 'Supplement', dosage: 'As directed on package', note: 'For prevention, not treatment' }
    ]
  },
  {
    id: 'arthritis',
    name: 'Arthritis',
    description: 'A condition causing inflammation of one or more joints, leading to pain, stiffness, and reduced mobility. There are several types, with osteoarthritis and rheumatoid arthritis being most common.',
    precautions: [
      'Engage in low-impact exercises like swimming or walking',
      'Apply hot or cold compresses for pain relief',
      'Maintain a healthy weight to reduce joint stress',
      'Take anti-inflammatory medications as prescribed',
      'Consider physical therapy for improved mobility'
    ],
    recommendedDoctor: 'Rheumatologist / Orthopedic Specialist',
    severity: 'medium',
    symptoms: ['joint-pain', 'stiffness', 'swollen-joints', 'fatigue', 'weakness'],
    suggestedMedicines: [
      { name: 'Diclofenac', type: 'NSAID', dosage: '50mg 2-3 times daily', note: 'Take with food to protect stomach' },
      { name: 'Glucosamine + Chondroitin', type: 'Joint Supplement', dosage: '1500mg + 1200mg daily', note: 'May take 2-3 months to see benefits' },
      { name: 'Topical Diclofenac Gel', type: 'Topical NSAID', dosage: 'Apply to affected area 3-4 times daily', note: 'Avoid broken skin' }
    ]
  },
  // New diseases
  {
    id: 'diabetes-indicator',
    name: 'Diabetes Indicator',
    description: 'Symptoms suggesting potential diabetes or pre-diabetic conditions. Diabetes is a chronic metabolic disorder characterized by elevated blood sugar levels. Early detection and management are crucial for preventing complications.',
    precautions: [
      'Get blood sugar levels tested immediately (fasting and HbA1c)',
      'Reduce sugar and refined carbohydrate intake',
      'Increase physical activity with at least 30 minutes daily exercise',
      'Monitor for wounds that heal slowly',
      'Schedule regular eye and foot examinations'
    ],
    recommendedDoctor: 'Endocrinologist / Diabetologist',
    severity: 'high',
    symptoms: ['increased-thirst', 'frequent-urination', 'fatigue', 'blurred-vision', 'increased-hunger', 'weight-loss', 'slow-healing', 'numbness'],
    suggestedMedicines: [
      { name: 'Metformin', type: 'Antidiabetic', dosage: '500-850mg twice daily with meals', note: 'Requires prescription and diagnosis confirmation' },
      { name: 'Blood Glucose Monitor', type: 'Device', dosage: 'Test as advised by doctor', note: 'Essential for monitoring' },
      { name: 'Consult Endocrinologist', type: 'Professional Care', dosage: 'N/A', note: 'Do not self-diagnose or self-medicate' }
    ]
  },
  {
    id: 'hypertension',
    name: 'Hypertension (High Blood Pressure)',
    description: 'A chronic condition where blood pressure in the arteries is persistently elevated. Often called the "silent killer" as it may not show symptoms until significant damage occurs. Regular monitoring is essential.',
    precautions: [
      'Reduce sodium (salt) intake to less than 2300mg per day',
      'Exercise regularly - aim for 150 minutes per week',
      'Limit alcohol consumption and quit smoking',
      'Manage stress through meditation or relaxation techniques',
      'Monitor blood pressure at home regularly'
    ],
    recommendedDoctor: 'Cardiologist / Internal Medicine Specialist',
    severity: 'high',
    symptoms: ['high-bp', 'headache', 'shortness-breath', 'dizziness', 'chest-pain', 'blurred-vision', 'fatigue'],
    suggestedMedicines: [
      { name: 'Amlodipine', type: 'Calcium Channel Blocker', dosage: '5-10mg once daily', note: 'Requires prescription' },
      { name: 'Losartan', type: 'ARB', dosage: '50-100mg once daily', note: 'Monitor potassium levels' },
      { name: 'Blood Pressure Monitor', type: 'Device', dosage: 'Check twice daily initially', note: 'Keep a log for your doctor' }
    ]
  },
  {
    id: 'dengue',
    name: 'Dengue Fever',
    description: 'A mosquito-borne viral infection causing high fever and severe body pain. Also known as "breakbone fever" due to intense joint and muscle pain. Can progress to severe dengue in some cases, requiring hospitalization.',
    precautions: [
      'Seek immediate medical attention for proper diagnosis',
      'Stay hydrated with plenty of fluids and ORS',
      'Rest completely and avoid physical exertion',
      'Monitor platelet count through blood tests',
      'Watch for warning signs like bleeding, severe abdominal pain, or persistent vomiting'
    ],
    recommendedDoctor: 'Infectious Disease Specialist / General Physician',
    severity: 'high',
    symptoms: ['fever', 'headache', 'eye-pain', 'joint-pain', 'muscle-pain', 'rash', 'nausea', 'fatigue', 'bleeding-gums', 'petechiae'],
    suggestedMedicines: [
      { name: 'Paracetamol (Acetaminophen)', type: 'Antipyretic', dosage: '500mg every 4-6 hours', note: 'AVOID Ibuprofen, Aspirin - can worsen bleeding' },
      { name: 'Oral Rehydration Salts (ORS)', type: 'Electrolyte', dosage: 'Frequently throughout the day', note: 'Critical to prevent dehydration' },
      { name: 'IV Fluids (if severe)', type: 'Hospital Treatment', dosage: 'As determined by healthcare provider', note: 'May require hospitalization' }
    ]
  },
  {
    id: 'typhoid',
    name: 'Typhoid Fever',
    description: 'A bacterial infection caused by Salmonella typhi, typically spread through contaminated food or water. Characterized by prolonged fever, weakness, and gastrointestinal symptoms. Requires antibiotic treatment.',
    precautions: [
      'Complete the full course of prescribed antibiotics',
      'Drink only boiled or bottled water',
      'Eat freshly cooked, hot food and avoid raw foods',
      'Practice strict hand hygiene',
      'Get adequate rest until fever subsides completely'
    ],
    recommendedDoctor: 'Infectious Disease Specialist / General Physician',
    severity: 'high',
    symptoms: ['fever', 'headache', 'fatigue', 'weakness', 'stomach-pain', 'loss-appetite', 'diarrhea', 'constipation', 'rash'],
    suggestedMedicines: [
      { name: 'Ciprofloxacin', type: 'Antibiotic', dosage: '500mg twice daily for 7-14 days', note: 'Requires prescription' },
      { name: 'Azithromycin', type: 'Antibiotic (Alternative)', dosage: '1g on day 1, then 500mg daily for 6 days', note: 'If Ciprofloxacin not suitable' },
      { name: 'Paracetamol', type: 'Antipyretic', dosage: '500mg every 6 hours as needed', note: 'For fever management' }
    ]
  },
  {
    id: 'covid-19',
    name: 'COVID-19 Indicator',
    description: 'Symptoms potentially indicating coronavirus infection. COVID-19 is a respiratory illness that can range from mild to severe. Symptoms typically appear 2-14 days after exposure. Testing is recommended for confirmation.',
    precautions: [
      'Isolate immediately and get tested (RT-PCR or RAT)',
      'Wear a mask even at home to protect family members',
      'Monitor oxygen levels with a pulse oximeter',
      'Stay hydrated and rest adequately',
      'Seek emergency care if oxygen levels drop below 94% or breathing becomes difficult'
    ],
    recommendedDoctor: 'Pulmonologist / Infectious Disease Specialist / General Physician',
    severity: 'high',
    symptoms: ['fever', 'dry-cough', 'fatigue', 'loss-smell', 'loss-taste', 'sore-throat', 'body-ache', 'headache', 'shortness-breath', 'diarrhea'],
    suggestedMedicines: [
      { name: 'Paracetamol', type: 'Antipyretic', dosage: '500-650mg every 4-6 hours', note: 'For fever and body aches' },
      { name: 'Pulse Oximeter', type: 'Monitoring Device', dosage: 'Check SpO2 every 4-6 hours', note: 'Seek help if below 94%' },
      { name: 'Consult Doctor for Antivirals', type: 'Prescription Treatment', dosage: 'As prescribed if eligible', note: 'Some patients may need antiviral therapy' }
    ]
  }
];

export const categoryLabels: Record<Symptom['category'], string> = {
  general: 'General Symptoms',
  respiratory: 'Respiratory',
  digestive: 'Digestive',
  neurological: 'Neurological',
  skin: 'Skin',
  musculoskeletal: 'Musculoskeletal',
  urinary: 'Urinary',
  cardiovascular: 'Cardiovascular'
};

// Mock nearby doctors data
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  address: string;
  phone: string;
  rating: number;
  distance: string;
  availableSlots: string[];
}

export const nearbyDoctors: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Priya Sharma',
    specialty: 'General Physician',
    hospital: 'City Medical Center',
    address: '123 Health Street, Medical District',
    phone: '+91 98765 43210',
    rating: 4.8,
    distance: '0.5 km',
    availableSlots: ['10:00 AM', '2:00 PM', '5:00 PM']
  },
  {
    id: 'doc-2',
    name: 'Dr. Rajesh Kumar',
    specialty: 'Cardiologist',
    hospital: 'Heart Care Hospital',
    address: '456 Cardiac Avenue, Downtown',
    phone: '+91 98765 43211',
    rating: 4.9,
    distance: '1.2 km',
    availableSlots: ['9:00 AM', '11:00 AM', '3:00 PM']
  },
  {
    id: 'doc-3',
    name: 'Dr. Ananya Patel',
    specialty: 'Pulmonologist',
    hospital: 'Breathing Easy Clinic',
    address: '789 Respiratory Road, Health Zone',
    phone: '+91 98765 43212',
    rating: 4.7,
    distance: '1.8 km',
    availableSlots: ['10:30 AM', '1:00 PM', '4:30 PM']
  },
  {
    id: 'doc-4',
    name: 'Dr. Suresh Menon',
    specialty: 'Neurologist',
    hospital: 'NeuroLife Hospital',
    address: '321 Brain Boulevard, Science Park',
    phone: '+91 98765 43213',
    rating: 4.6,
    distance: '2.1 km',
    availableSlots: ['9:30 AM', '12:00 PM', '4:00 PM']
  },
  {
    id: 'doc-5',
    name: 'Dr. Meera Reddy',
    specialty: 'Dermatologist',
    hospital: 'Skin & Care Clinic',
    address: '567 Dermis Drive, Beauty Lane',
    phone: '+91 98765 43214',
    rating: 4.8,
    distance: '0.8 km',
    availableSlots: ['11:00 AM', '2:30 PM', '5:30 PM']
  },
  {
    id: 'doc-6',
    name: 'Dr. Vikram Singh',
    specialty: 'Gastroenterologist',
    hospital: 'Digestive Health Center',
    address: '890 GI Street, Medical Hub',
    phone: '+91 98765 43215',
    rating: 4.5,
    distance: '1.5 km',
    availableSlots: ['10:00 AM', '1:30 PM', '4:00 PM']
  },
  {
    id: 'doc-7',
    name: 'Dr. Kavitha Nair',
    specialty: 'Endocrinologist',
    hospital: 'Hormone & Diabetes Care',
    address: '234 Metabolism Lane, Wellness Zone',
    phone: '+91 98765 43216',
    rating: 4.7,
    distance: '2.5 km',
    availableSlots: ['9:00 AM', '11:30 AM', '3:30 PM']
  },
  {
    id: 'doc-8',
    name: 'Dr. Arun Joshi',
    specialty: 'Infectious Disease Specialist',
    hospital: 'Immunity Hospital',
    address: '678 Infection Road, Healthcare District',
    phone: '+91 98765 43217',
    rating: 4.9,
    distance: '3.0 km',
    availableSlots: ['8:30 AM', '12:30 PM', '5:00 PM']
  }
];
