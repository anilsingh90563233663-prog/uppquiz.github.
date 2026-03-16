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
    description: "Questions from the UP Police Official Paper",
    icon: "Globe",
    color: "bg-blue-600",
    questions: [
      {
        id: 1,
        text: "उत्तर प्रदेश के किस जिले को 'पीतल नगरी' के नाम से जाना जाता है?",
        options: ["फतेहपुर", "मुजफ्फरनगर", "मिर्जापुर", "मुरादाबाद"],
        correctAnswer: 3,
        points: 10
      },
      {
        id: 2,
        text: "फिरोजाबाद में 200 वर्षों से भी अधिक समय से किसका उत्पादन किया जा रहा है?",
        options: ["चिकनकारी काम", "कांच की चूड़ियाँ", "पीतल के ताले", "जरदोजी कढ़ाई"],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 3,
        text: "कौन सा कथक घराना उस नृत्य शैली के आध्यात्मिक पहलुओं पर अधिक ध्यान देता है?",
        options: ["जयपुर", "बनारस", "लखनऊ", "बरेली"],
        correctAnswer: 2,
        points: 10
      },
      {
        id: 4,
        text: "हिंदू पौराणिक कथाओं के अनुसार, महाकाव्य रामायण में भगवान राम, अयोध्या के शासक थे, जो किसकी राजधानी थी?",
        options: ["हस्तिनापुर", "कुरु", "कलिंग", "कोसल"],
        correctAnswer: 3,
        points: 10
      },
      {
        id: 5,
        text: "किस भारतीय ने अर्थशास्त्र में नोबेल मेमोरियल पुरस्कार जीता है?",
        options: ["सी.वी. रमन", "अमर्त्य सेन", "कैलाश सत्यार्थी", "हरगोविंद खुराना"],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 6,
        text: "भारतीय संविधान का कौन सा अनुच्छेद राष्ट्रीय महत्व के स्मारकों और स्थानों और वस्तुओं के संरक्षण से संबंधित है?",
        options: ["अनुच्छेद 48", "अनुच्छेद 48A", "अनुच्छेद 49", "अनुच्छेद 50"],
        correctAnswer: 2,
        points: 10
      },
      {
        id: 7,
        text: "भारत का संविधान भारत के महान्यायवादी की नियुक्ति का अधिकार किसको देता है?",
        options: ["प्रधानमंत्री", "राष्ट्रपति", "मुख्य न्यायाधीश", "राज्यसभा"],
        correctAnswer: 1,
        points: 10
      }
    ]
  },
  {
    id: "hindi",
    title: "General Hindi",
    description: "Hindi Grammar and Literature from the PDF",
    icon: "BookOpen",
    color: "bg-orange-600",
    questions: [
      {
        id: 1,
        text: "'मक्षिका' का तद्भव रूप क्या है?",
        options: ["मोर", "भौंरा", "मेंढक", "मक्खी"],
        correctAnswer: 3,
        points: 10
      },
      {
        id: 2,
        text: "निम्नलिखित में से कौन सा शब्द 'तद्भव' है?",
        options: ["अचरज", "अंधकार", "अंग रक्षक", "आशा"],
        correctAnswer: 0,
        points: 10
      },
      {
        id: 3,
        text: "'कुंडलिया' छंद में कितने चरण होते हैं?",
        options: ["10", "6", "3", "4"],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 4,
        text: "वर्णों की एक से अधिक बार आवृत्ति किस अलंकार में होती है?",
        options: ["उपमा", "रूपक", "अनुप्रास", "श्लेष"],
        correctAnswer: 2,
        points: 10
      },
      {
        id: 5,
        text: "शब्द की सबसे छोटी इकाई क्या कहलाती है?",
        options: ["स्वर", "वर्ण", "व्यंजन", "अयोगवाह"],
        correctAnswer: 1,
        points: 10
      }
    ]
  },
  {
    id: "reasoning",
    title: "Reasoning & Math",
    description: "Numerical and Mental Ability from the PDF",
    icon: "BrainCircuit",
    color: "bg-purple-600",
    questions: [
      {
        id: 1,
        text: "यदि 'A' का अर्थ '+', 'B' का अर्थ '-', 'C' का अर्थ '×' है, तो 10 C 4 A 4 C 4 B 6 का मान क्या होगा?",
        options: ["46", "50", "56", "60"],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 2,
        text: "श्रृंखला में लुप्त संख्या ज्ञात करें: 7, 10, 14, 19, 25, ?",
        options: ["30", "31", "32", "33"],
        correctAnswer: 2,
        points: 10
      },
      {
        id: 3,
        text: "विषम शब्द चुनें:",
        options: ["दौड़ना", "सोना", "चलना", "कूदना"],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 4,
        text: "एक कूट भाषा में 'VEIL' को '2592' लिखा जाता है, तो 'MEET' को क्या लिखा जाएगा?",
        options: ["3552", "3551", "3550", "3553"],
        correctAnswer: 0,
        points: 10
      }
    ]
  }
];