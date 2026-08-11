export const CROPS_DATA = {
  tomato: {
    id: 'tomato',
    name: 'Tomato',
    fieldId: 'FX-001',
    disease: 'Early Blight',
    pathogen: 'Alternaria solani',
    confidence: 92,
    risk: 'HIGH',
    fieldHealth: 68,
    image: '/assets/tomato_blight.jpg',
    symptoms: [
      'Concentric target-like brown spots',
      'Chlorotic yellowing around leaf margins',
      'Lower foliage tissue necrosis'
    ],
    markers: [
      { id: 1, label: 'SPOT PATTERN', top: '35%', left: '48%', confidence: '94%' },
      { id: 2, label: 'TISSUE DAMAGE', top: '55%', left: '60%', confidence: '91%' },
      { id: 3, label: 'DISCOLORATION', top: '22%', left: '25%', confidence: '89%' }
    ],
    weatherContext: {
      temp: 31,
      humidity: 72,
      rainProb: 65,
      windSpeed: 8,
      location: 'Vijayawada, Andhra Pradesh'
    }
  },
  rice: {
    id: 'rice',
    name: 'Rice',
    fieldId: 'FX-002',
    disease: 'Leaf Blast',
    pathogen: 'Magnaporthe oryzae',
    confidence: 89,
    risk: 'MEDIUM',
    fieldHealth: 74,
    image: '/assets/rice_blast.jpg',
    symptoms: [
      'Spindle-shaped necrotic lesions',
      'Ash-gray centers with dark reddish borders',
      'Leaf tip desiccated curling'
    ],
    markers: [
      { id: 1, label: 'SPOT PATTERN', top: '30%', left: '50%', confidence: '91%' },
      { id: 2, label: 'TISSUE DAMAGE', top: '65%', left: '42%', confidence: '88%' },
      { id: 3, label: 'DISCOLORATION', top: '45%', left: '68%', confidence: '87%' }
    ],
    weatherContext: {
      temp: 29,
      humidity: 84,
      rainProb: 40,
      windSpeed: 12,
      location: 'Guntur, Andhra Pradesh'
    }
  },
  cotton: {
    id: 'cotton',
    name: 'Cotton',
    fieldId: 'FX-003',
    disease: 'Bacterial Leaf Spot',
    pathogen: 'Xanthomonas citri pv. malvacearum',
    confidence: 91,
    risk: 'MEDIUM',
    fieldHealth: 78,
    image: '/assets/cotton_spot.jpg',
    symptoms: [
      'Angular water-soaked leaf spots',
      'Purplish-brown leaf vein lesions',
      'Defoliation onset'
    ],
    markers: [
      { id: 1, label: 'SPOT PATTERN', top: '40%', left: '52%', confidence: '93%' },
      { id: 2, label: 'TISSUE DAMAGE', top: '50%', left: '38%', confidence: '90%' },
      { id: 3, label: 'DISCOLORATION', top: '25%', left: '45%', confidence: '88%' }
    ],
    weatherContext: {
      temp: 33,
      humidity: 68,
      rainProb: 20,
      windSpeed: 14,
      location: 'Warangal, Telangana'
    }
  },
  chilli: {
    id: 'chilli',
    name: 'Chilli',
    fieldId: 'FX-004',
    disease: 'Cercospora Leaf Spot',
    pathogen: 'Cercospora capsici',
    confidence: 87,
    risk: 'MEDIUM',
    fieldHealth: 81,
    image: '/assets/chilli_disease.jpg',
    symptoms: [
      'Circular spots with light grey centers',
      'Dark dark brown halo halos',
      'Leaf chlorosis ring'
    ],
    markers: [
      { id: 1, label: 'SPOT PATTERN', top: '42%', left: '45%', confidence: '89%' },
      { id: 2, label: 'TISSUE DAMAGE', top: '62%', left: '55%', confidence: '86%' },
      { id: 3, label: 'DISCOLORATION', top: '28%', left: '58%', confidence: '85%' }
    ],
    weatherContext: {
      temp: 30,
      humidity: 75,
      rainProb: 55,
      windSpeed: 10,
      location: 'Khammam, Telangana'
    }
  }
};

export const INITIAL_WEATHER_TIMELINE = [
  { hour: '08:00', label: 'NOW', rainProb: 25, temp: 30, humidity: 68, wind: 9, risk: 'MODERATE' },
  { hour: '10:00', label: '10 AM', rainProb: 75, temp: 31, humidity: 78, wind: 15, risk: 'HIGH (RAIN)' },
  { hour: '12:00', label: '12 PM', rainProb: 85, temp: 29, humidity: 88, wind: 18, risk: 'HIGH (DOWNPOUR)' },
  { hour: '14:00', label: '02 PM', rainProb: 60, temp: 28, humidity: 85, wind: 14, risk: 'HIGH HUMIDITY' },
  { hour: '16:00', label: '04 PM', rainProb: 40, temp: 29, humidity: 76, wind: 11, risk: 'MODERATE' },
  { hour: '18:00', label: '06 PM', rainProb: 20, temp: 27, humidity: 72, wind: 8, risk: 'LOW' },
  { hour: '20:00', label: '08 PM', rainProb: 15, temp: 26, humidity: 70, wind: 7, risk: 'LOW' },
  { hour: '22:00', label: '10 PM', rainProb: 10, temp: 25, humidity: 68, wind: 6, risk: 'OPTIMAL NIGHT' },
  { hour: '06:00', label: '06 AM TOMORROW', rainProb: 5, temp: 24, humidity: 62, wind: 5, risk: 'BEST WINDOW' },
  { hour: '09:00', label: '09 AM TOMORROW', rainProb: 10, temp: 27, humidity: 60, wind: 6, risk: 'BEST WINDOW' },
  { hour: '12:00', label: '12 PM TOMORROW', rainProb: 65, temp: 32, humidity: 75, wind: 16, risk: 'RAIN RISK RETURNS' },
];

export const TELUGU_DICTIONARY = {
  appName: "ఫీల్డ్//X AI ఫీల్డ్ నిర్ణయ వ్యవస్థ",
  fieldStatus: "ఫీల్డ్ స్థితి: శ్రద్ధ అవసరం",
  recommendation: {
    WAIT: "ఆగండి (ఇప్పుడే మందులు చల్లకండి)",
    ACT_NOW: "ఇప్పుడే చర్య తీసుకోండి",
    PREPARE: "సిద్ధంగా ఉండండి"
  },
  whyTitle: "ఎందుకు?",
  whyMsgWait: "వచ్చే 4 గంటల్లో భారీ వర్షం పడే అవకాశం ఉంది. ఇప్పుడే మందులు చల్లితే వర్షానికి కొట్టుకుపోతాయి.",
  whatToDoTitle: "ఏమి చేయాలి?",
  whatToDoSteps: [
    "ఎక్కువగా దెబ్బతిన్న ఆకులను తీసివేసి నాశనం చేయండి.",
    "పైనుంచి నీళ్లు పారించకుండా చుక్కల సేద్యం అనుసరించండి.",
    "వర్షం తగ్గాక తగిన ఆమోదిత శిలీంధ్ర నాశిని నిపుణుల సలహాతో పిచికారీ చేయండి."
  ],
  whenTitle: "ఎప్పుడు అనుకూలం?",
  bestWindow: "రేపు ఉదయం 06:00 - 09:00 గంటల మధ్య సమయం అనుకూలంగా ఉంటుంది.",
  farmerAdviceHeading: "రైతు సలహా",
  farmerAdviceText: "మీ టమోటా పంటకు అర్లీ బ్లైట్ లక్షణాలు ఉన్నాయి. ప్రస్తుతం వర్షం వచ్చే సూచన ఉన్నందున ఇప్పుడే పిచికారీ చేయకండి. రేపు ఉదయం 6 నుండి 9 గంటల మధ్య వాతావరణం పొడిగా ఉన్నప్పుడు మందులు పిచికారీ చేయడం ఉత్తమం.",
  timingHeadline: "సమయం సరైనదైతేనే ఫలితం లభిస్తుంది."
};
