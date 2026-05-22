// Health articles and educational content

export interface HealthArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'wellness' | 'prevention' | 'nutrition' | 'mental-health' | 'first-aid';
  readTime: number; // minutes
  image?: string;
  tags: string[];
}

export interface FirstAidGuide {
  id: string;
  title: string;
  emergency: boolean;
  steps: string[];
  warnings: string[];
  whenToSeekHelp: string[];
}

export const healthArticles: HealthArticle[] = [
  {
    id: 'hydration-importance',
    title: 'The Importance of Staying Hydrated',
    summary: 'Learn why proper hydration is essential for your body and mind.',
    content: `Water is essential for nearly every function in your body. It regulates temperature, transports nutrients, removes waste, and keeps your joints lubricated.

**How much water do you need?**
The general recommendation is 8 glasses (64 ounces) per day, but individual needs vary based on activity level, climate, and health conditions.

**Signs of dehydration:**
- Thirst and dry mouth
- Dark yellow urine
- Fatigue and dizziness
- Headaches

**Tips for staying hydrated:**
1. Carry a reusable water bottle
2. Set reminders to drink water
3. Eat water-rich foods like cucumbers and watermelon
4. Drink water before, during, and after exercise`,
    category: 'wellness',
    readTime: 4,
    tags: ['hydration', 'water', 'health-basics']
  },
  {
    id: 'hand-washing',
    title: 'Proper Hand Washing Technique',
    summary: 'The most effective way to prevent illness spread.',
    content: `Hand washing is the single most effective way to prevent the spread of infectious diseases. Follow these steps for proper hand hygiene:

**The 20-Second Rule:**
Wash your hands for at least 20 seconds with soap and water.

**Steps:**
1. Wet hands with clean, running water
2. Apply soap and lather well
3. Scrub all surfaces including between fingers and under nails
4. Rinse thoroughly under running water
5. Dry with a clean towel or air dry

**When to wash:**
- Before and after preparing food
- After using the bathroom
- After coughing, sneezing, or blowing nose
- After touching animals or garbage
- Before and after caring for someone sick`,
    category: 'prevention',
    readTime: 3,
    tags: ['hygiene', 'prevention', 'infections']
  },
  {
    id: 'balanced-diet',
    title: 'Building a Balanced Diet',
    summary: 'Essential nutrients your body needs every day.',
    content: `A balanced diet provides your body with the nutrients it needs to function properly. Here's what to include:

**The Five Food Groups:**
1. **Fruits & Vegetables** - Aim for 5+ servings daily
2. **Whole Grains** - Brown rice, oats, whole wheat
3. **Lean Proteins** - Fish, poultry, beans, nuts
4. **Dairy or Alternatives** - Calcium-rich foods
5. **Healthy Fats** - Olive oil, avocados, nuts

**Key Tips:**
- Fill half your plate with vegetables
- Choose whole grains over refined
- Limit processed foods and added sugars
- Control portion sizes
- Stay hydrated with water`,
    category: 'nutrition',
    readTime: 5,
    tags: ['diet', 'nutrition', 'healthy-eating']
  },
  {
    id: 'stress-management',
    title: 'Managing Stress Effectively',
    summary: 'Practical techniques to reduce stress and anxiety.',
    content: `Chronic stress can affect your physical and mental health. Here are evidence-based techniques to manage stress:

**Quick Stress Relief:**
- Deep breathing exercises (4-7-8 technique)
- Progressive muscle relaxation
- Take a short walk
- Listen to calming music

**Long-term Strategies:**
1. **Exercise regularly** - 30 minutes most days
2. **Sleep well** - 7-9 hours per night
3. **Practice mindfulness** - Daily meditation
4. **Connect socially** - Maintain relationships
5. **Set boundaries** - Learn to say no

**Warning Signs to Watch:**
- Persistent anxiety or worry
- Sleep disturbances
- Changes in appetite
- Difficulty concentrating
- Physical symptoms like headaches`,
    category: 'mental-health',
    readTime: 6,
    tags: ['stress', 'mental-health', 'anxiety', 'wellness']
  },
  {
    id: 'sleep-hygiene',
    title: 'Better Sleep Hygiene',
    summary: 'Tips for improving your sleep quality naturally.',
    content: `Quality sleep is essential for physical health, mental clarity, and emotional well-being.

**The Sleep Environment:**
- Keep your bedroom cool (65-68°F / 18-20°C)
- Use blackout curtains or an eye mask
- Reduce noise with earplugs or white noise
- Invest in a comfortable mattress and pillows

**Pre-Sleep Routine:**
1. Avoid screens 1 hour before bed
2. Limit caffeine after 2 PM
3. Avoid heavy meals close to bedtime
4. Take a warm bath or shower
5. Practice relaxation techniques

**Consistent Schedule:**
- Go to bed and wake up at the same time daily
- Avoid long naps during the day
- Get sunlight exposure in the morning`,
    category: 'wellness',
    readTime: 4,
    tags: ['sleep', 'wellness', 'health-basics']
  },
  {
    id: 'heart-health',
    title: 'Protecting Your Heart Health',
    summary: 'Lifestyle changes to reduce cardiovascular risk.',
    content: `Heart disease is preventable. Here's how to protect your cardiovascular health:

**Risk Factors to Monitor:**
- High blood pressure
- High cholesterol
- Diabetes
- Obesity
- Smoking

**Heart-Healthy Habits:**
1. **Exercise** - 150 minutes moderate activity weekly
2. **Diet** - Mediterranean or DASH diet
3. **Weight** - Maintain healthy BMI
4. **No Smoking** - Quit if you smoke
5. **Limit Alcohol** - Moderate consumption

**Warning Signs of Heart Attack:**
- Chest pain or discomfort
- Shortness of breath
- Pain in arm, jaw, or back
- Nausea or cold sweats

**Seek immediate medical help for any chest pain.**`,
    category: 'prevention',
    readTime: 5,
    tags: ['heart', 'cardiovascular', 'prevention']
  }
];

export const firstAidGuides: FirstAidGuide[] = [
  {
    id: 'cpr-basics',
    title: 'CPR (Cardiopulmonary Resuscitation)',
    emergency: true,
    steps: [
      'Call emergency services (911) immediately',
      'Check if the person is responsive by tapping shoulders and shouting',
      'If unresponsive, place them on their back on a firm surface',
      'Place heel of one hand on center of chest, other hand on top',
      'Push hard and fast - 2 inches deep, 100-120 compressions per minute',
      'Allow chest to fully recoil between compressions',
      'If trained, give 2 rescue breaths after every 30 compressions',
      'Continue until emergency services arrive or person recovers'
    ],
    warnings: [
      'Do not delay calling emergency services',
      'Do not stop CPR unless person recovers or you are too exhausted',
      'Untrained bystanders can do hands-only CPR'
    ],
    whenToSeekHelp: [
      'Always call emergency services for cardiac arrest',
      'This is a life-threatening emergency'
    ]
  },
  {
    id: 'choking-adult',
    title: 'Choking (Adult/Child over 1 year)',
    emergency: true,
    steps: [
      'Ask "Are you choking?" If they cannot speak or cough, act immediately',
      'Stand behind the person and wrap arms around their waist',
      'Make a fist with one hand, place thumb side against abdomen (above navel, below ribcage)',
      'Grasp fist with other hand and give quick upward thrusts',
      'Repeat thrusts until object is expelled or person becomes unconscious',
      'If person becomes unconscious, lower them to ground and begin CPR',
      'Before giving breaths, look in mouth and remove any visible object'
    ],
    warnings: [
      'Do not perform abdominal thrusts on pregnant women (use chest thrusts)',
      'Do not perform back blows on adults in the US (protocol may vary by region)',
      'For infants under 1 year, use different technique'
    ],
    whenToSeekHelp: [
      'Call emergency services if object not expelled quickly',
      'Seek medical evaluation after any choking incident'
    ]
  },
  {
    id: 'severe-bleeding',
    title: 'Severe Bleeding Control',
    emergency: true,
    steps: [
      'Call emergency services for severe bleeding',
      'Put on gloves if available to protect yourself',
      'Apply direct pressure to wound with clean cloth or gauze',
      'Maintain firm, continuous pressure for at least 10 minutes',
      'If blood soaks through, add more layers without removing first',
      'If possible, elevate the injured area above heart level',
      'For limb wounds, consider applying tourniquet if trained and direct pressure fails',
      'Keep person calm, warm, and lying down'
    ],
    warnings: [
      'Do not remove embedded objects - stabilize in place',
      'Do not apply tourniquet unless trained and necessary',
      'Do not give food or drink to injured person'
    ],
    whenToSeekHelp: [
      'Call 911 for any severe or uncontrolled bleeding',
      'Seek help for wounds that won\'t stop bleeding after 10 minutes of pressure'
    ]
  },
  {
    id: 'burns',
    title: 'Burns (Thermal)',
    emergency: false,
    steps: [
      'Remove person from heat source and ensure your own safety',
      'For minor burns: Cool under running water for 10-20 minutes',
      'Remove jewelry or tight items near burn before swelling',
      'Do NOT apply ice, butter, or toothpaste to burns',
      'Cover burn loosely with sterile, non-stick bandage',
      'For pain, take over-the-counter pain relievers',
      'Watch for signs of infection: increased pain, redness, fever, swelling'
    ],
    warnings: [
      'Do not break blisters - increases infection risk',
      'Do not remove clothing stuck to burn',
      'Chemical and electrical burns require different treatment'
    ],
    whenToSeekHelp: [
      'Burns larger than 3 inches or covering joints/face/hands/feet',
      'Deep burns (white or charred appearance)',
      'Burns in very young or elderly patients',
      'Signs of infection or burns that don\'t heal'
    ]
  },
  {
    id: 'fractures',
    title: 'Suspected Fractures',
    emergency: false,
    steps: [
      'Keep the injured person still and calm',
      'Do not move the injured limb unless absolutely necessary',
      'Immobilize the injury in the position found',
      'Apply ice wrapped in cloth to reduce swelling (20 min on, 20 min off)',
      'For open fractures with visible bone, cover wound with clean cloth',
      'Check circulation below injury (pulse, color, sensation)',
      'Create a splint using rigid materials if transport needed',
      'Elevate if possible without causing more pain'
    ],
    warnings: [
      'Do not try to straighten or realign the bone',
      'Do not move person with suspected spine/neck injury',
      'Do not apply ice directly to skin'
    ],
    whenToSeekHelp: [
      'All suspected fractures require medical evaluation',
      'Seek emergency care for open fractures, numbness, or severe deformity',
      'Immediate 911 for spine, neck, hip, or pelvis injuries'
    ]
  },
  {
    id: 'allergic-reaction',
    title: 'Severe Allergic Reaction (Anaphylaxis)',
    emergency: true,
    steps: [
      'Call 911 immediately for any signs of anaphylaxis',
      'Help person use their epinephrine auto-injector (EpiPen) if available',
      'Inject into outer thigh - can be given through clothing',
      'Help person lie down with legs elevated (unless breathing difficulty)',
      'If vomiting, place in recovery position',
      'Loosen tight clothing',
      'Be prepared to give CPR if person stops breathing',
      'Note the time epinephrine was given for emergency responders'
    ],
    warnings: [
      'Do not wait to see if symptoms improve - act immediately',
      'A second reaction can occur hours later',
      'Even if symptoms improve, person needs emergency evaluation'
    ],
    whenToSeekHelp: [
      'Any difficulty breathing, swelling of face/throat, or widespread hives',
      'Dizziness, rapid heartbeat, or feeling of doom',
      'Always go to ER even if epinephrine helps'
    ]
  }
  ,
  {
    id: 'road-accident',
    title: 'Road Accident First Response',
    emergency: true,
    steps: [
      'Ensure your own safety first - move away from traffic, turn on hazard lights',
      'Call emergency services immediately (Ambulance/Police)',
      'Do not move the injured person unless there is immediate danger (fire, explosion)',
      'Check consciousness and breathing',
      'If unconscious but breathing, place in recovery position',
      'Control bleeding - apply firm pressure with clean cloth',
      'Keep the injured person calm and warm',
      'Be prepared to give CPR if breathing stops'
    ],
    warnings: [
      'Do not move the person unnecessarily to avoid spinal injury',
      'Do not give food, water, or alcohol',
      'Do not remove objects stuck in wounds'
    ],
    whenToSeekHelp: [
      'Always call emergency services for road accidents',
      'Immediate medical attention is required'
    ]
  }
];

export const getCategoryLabel = (category: HealthArticle['category']): string => {
  const labels: Record<HealthArticle['category'], string> = {
    'wellness': 'Wellness',
    'prevention': 'Prevention',
    'nutrition': 'Nutrition',
    'mental-health': 'Mental Health',
    'first-aid': 'First Aid'
  };
  return labels[category];
};
