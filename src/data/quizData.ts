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

export const quizData: Subject[] = [
  {
    id: "gk",
    title: "General Knowledge",
    description: "History, Geography, and UP Special GK",
    icon: "Globe",
    color: "bg-blue-600",
    questions: [
      {
        id: 1,
        text: "उत्तर प्रदेश के वर्तमान मुख्यमंत्री कौन हैं?",
        options: ["अखिलेश यादव", "योगी आदित्यनाथ", "मायावती", "राजनाथ सिंह"],
        correctAnswer: 1,
        points: 10,
      },
      {
        id: 2,
        text: "उत्तर प्रदेश का राजकीय पक्षी कौन सा है?",
        options: ["मोर", "सारस क्रेन", "कोयल", "तोता"],
        correctAnswer: 1,
        points: 10,
      },
      {
        id: 3,
        text: "अयोध्या किस नदी के किनारे स्थित है?",
        options: ["गंगा", "यमुना", "सरयू", "गोमती"],
        correctAnswer: 2,
        points: 10,
      },
    ],
  },
  {
    id: "hindi",
    title: "General Hindi",
    description: "Grammar, Vocabulary, and Literature",
    icon: "BookOpen",
    color: "bg-orange-600",
    questions: [
      {
        id: 1,
        text: "'अमृत' का पर्यायवाची शब्द क्या है?",
        options: ["विष", "सुधा", "मधु", "अम्बु"],
        correctAnswer: 1,
        points: 10,
      },
      {
        id: 2,
        text: "हिंदी वर्णमाला में कुल कितने स्वर हैं?",
        options: ["10", "11", "12", "13"],
        correctAnswer: 1,
        points: 10,
      },
    ],
  },
  {
    id: "reasoning",
    title: "Reasoning & Math",
    description: "Logical reasoning and numerical ability",
    icon: "BrainCircuit",
    color: "bg-purple-600",
    questions: [
      {
        id: 1,
        text: "यदि 2 + 2 = 5 है, तो 4 + 4 = ?",
        options: ["8", "9", "10", "11"],
        correctAnswer: 2,
        points: 10,
      },
      {
        id: 2,
        text: "विषम शब्द चुनें: कार, बस, ट्रेन, नाव",
        options: ["कार", "बस", "ट्रेन", "नाव"],
        correctAnswer: 3,
        points: 10,
      },
    ],
  },
];