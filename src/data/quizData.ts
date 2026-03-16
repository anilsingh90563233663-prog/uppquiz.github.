export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  points: number;
}

export interface Subject {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  questions: Question[];
}

// Helper to generate more questions (Simulating a large bank)
const generateQuestions = (subject: string, count: number): Question[] => {
  const baseQuestions: Record<string, Partial<Question>[]> = {
    gk: [
      { text: "उत्तर प्रदेश का राजकीय पुष्प कौन सा है?", options: ["गुलाब", "पलाश", "कमल", "गेंदा"], correctAnswer: 1 },
      { text: "कानपुर किस नदी के किनारे स्थित है?", options: ["यमुना", "गोमती", "गंगा", "सरयू"], correctAnswer: 2 },
      { text: "उत्तर प्रदेश में कुल कितने जिले हैं?", options: ["70", "72", "75", "80"], correctAnswer: 2 },
      { text: "दुधवा राष्ट्रीय उद्यान कहाँ स्थित है?", options: ["लखीमपुर खीरी", "वाराणसी", "इलाहाबाद", "मेरठ"], correctAnswer: 0 },
      { text: "उत्तर प्रदेश की प्रथम महिला मुख्यमंत्री कौन थीं?", options: ["मायावती", "सुचेता कृपलानी", "सरोजिनी नायडू", "विजयलक्ष्मी पंडित"], correctAnswer: 1 },
    ],
    hindi: [
      { text: "'सूर्य' का पर्यायवाची शब्द क्या है?", options: ["निशाकर", "दिनकर", "शशांक", "सुधांशु"], correctAnswer: 1 },
      { text: "शुद्ध वर्तनी का चयन कीजिए:", options: ["आर्शीवाद", "आशीर्वाद", "अशीर्वाद", "आशिर्वाद"], correctAnswer: 1 },
      { text: "'अंधे की लाठी' मुहावरे का अर्थ है:", options: ["बहुत कमजोर होना", "एकमात्र सहारा", "बिल्कुल अनपढ़", "मदद करना"], correctAnswer: 1 },
      { text: "संधि के कितने भेद होते हैं?", options: ["2", "3", "4", "5"], correctAnswer: 1 },
      { text: "'कनक कनक ते सौ गुनी' में कौन सा अलंकार है?", options: ["अनुप्रास", "यमक", "श्लेष", "उपमा"], correctAnswer: 1 },
    ],
    reasoning: [
      { text: "2, 4, 8, 16, ?", options: ["24", "30", "32", "36"], correctAnswer: 2 },
      { text: "यदि A=1, B=2, तो CAT=?", options: ["20", "24", "26", "30"], correctAnswer: 1 },
      { text: "विषम चुनें:", options: ["जनवरी", "मार्च", "जुलाई", "सितंबर"], correctAnswer: 3 },
      { text: "डॉक्टर : अस्पताल :: शिक्षक : ?", options: ["मैदान", "बाजार", "विद्यालय", "घर"], correctAnswer: 2 },
      { text: "5, 10, 15, 20, ?", options: ["22", "25", "28", "30"], correctAnswer: 1 },
    ]
  };

  const questions = [...(baseQuestions[subject] || [])];
  // Fill up to 50 with variations for demo purposes
  while (questions.length < 50) {
    const base = baseQuestions[subject][questions.length % baseQuestions[subject].length];
    questions.push({
      ...base,
      id: questions.length + 1,
      points: 10
    } as Question);
  }
  return questions.map((q, i) => ({ ...q, id: i + 1, points: 10 } as Question));
};

export const quizData: Subject[] = [
  {
    id: "gk",
    title: "General Knowledge",
    description: "History, Geography, and UP Special GK",
    icon: "Globe",
    color: "bg-blue-600",
    questions: generateQuestions('gk', 50),
  },
  {
    id: "hindi",
    title: "General Hindi",
    description: "Grammar, Vocabulary, and Literature",
    icon: "BookOpen",
    color: "bg-orange-600",
    questions: generateQuestions('hindi', 50),
  },
  {
    id: "reasoning",
    title: "Reasoning & Math",
    description: "Logical reasoning and numerical ability",
    icon: "BrainCircuit",
    color: "bg-purple-600",
    questions: generateQuestions('reasoning', 50),
  },
];