import { QuizData, QuizHistoryItem } from './types';

export const mockQuizData: QuizData = {
  id: '1',
  articleTitle: 'Artificial Intelligence',
  articleUrl: 'https://en.wikipedia.org/wiki/Artificial_intelligence',
  summary: 'Artificial intelligence (AI) is the intelligence of machines or software, as opposed to the intelligence of humans or other animals. It is a field of computer science that develops and studies intelligent machines. Such machines may be called AIs.',
  sections: [
    {
      title: 'History',
      content: 'The field of AI research was founded at a workshop held on the campus of Dartmouth College during the summer of 1956. Those who attended would become the leaders of AI research for decades.'
    },
    {
      title: 'Goals',
      content: 'The general problem of simulating (or creating) intelligence has been broken into sub-problems. These consist of particular traits or capabilities that researchers expect an intelligent system to display.'
    },
    {
      title: 'Applications',
      content: 'AI is used in a wide range of applications including search engines, recommendation systems, virtual assistants, autonomous vehicles, medical diagnosis, and creative applications.'
    }
  ],
  questions: [
    {
      id: 'q1',
      question: 'When was the field of AI research formally founded?',
      options: ['1946', '1956', '1966', '1976'],
      correctAnswer: 1,
      explanation: 'The field of AI research was founded at a workshop held on the campus of Dartmouth College during the summer of 1956.',
      difficulty: 'easy'
    },
    {
      id: 'q2',
      question: 'Where was the founding workshop for AI research held?',
      options: ['MIT', 'Stanford University', 'Dartmouth College', 'Harvard University'],
      correctAnswer: 2,
      explanation: 'The workshop was held at Dartmouth College, which is why the founding document is often called the "Dartmouth proposal."',
      difficulty: 'easy'
    },
    {
      id: 'q3',
      question: 'What is artificial intelligence primarily concerned with?',
      options: ['Hardware manufacturing', 'Intelligence of machines or software', 'Internet connectivity', 'Data storage'],
      correctAnswer: 1,
      explanation: 'AI is defined as the intelligence of machines or software, as opposed to human or animal intelligence.',
      difficulty: 'easy'
    },
    {
      id: 'q4',
      question: 'Which of the following is NOT mentioned as an AI application?',
      options: ['Search engines', 'Autonomous vehicles', 'Weather forecasting', 'Medical diagnosis'],
      correctAnswer: 2,
      explanation: 'The article mentions search engines, autonomous vehicles, and medical diagnosis as AI applications, but weather forecasting was not specifically mentioned.',
      difficulty: 'medium'
    },
    {
      id: 'q5',
      question: 'What approach does AI research take to solve the general problem of intelligence?',
      options: ['Holistic approach', 'Breaking it into sub-problems', 'Random experimentation', 'Historical analysis'],
      correctAnswer: 1,
      explanation: 'The general problem of simulating intelligence has been broken into sub-problems consisting of particular traits or capabilities.',
      difficulty: 'medium'
    },
    {
      id: 'q6',
      question: 'Who became the leaders of AI research after the 1956 workshop?',
      options: ['Government officials', 'Those who attended the workshop', 'European scientists', 'Military researchers'],
      correctAnswer: 1,
      explanation: 'Those who attended the Dartmouth workshop would become the leaders of AI research for decades.',
      difficulty: 'medium'
    },
    {
      id: 'q7',
      question: 'What distinguishes AI from other forms of intelligence according to the definition?',
      options: ['Speed of processing', 'Machine/software vs human/animal', 'Size of memory', 'Network connectivity'],
      correctAnswer: 1,
      explanation: 'AI is specifically defined as the intelligence of machines or software, distinguishing it from human or animal intelligence.',
      difficulty: 'hard'
    }
  ],
  relatedTopics: [
    { title: 'Machine Learning', url: 'https://en.wikipedia.org/wiki/Machine_learning' },
    { title: 'Neural Network', url: 'https://en.wikipedia.org/wiki/Neural_network' },
    { title: 'Deep Learning', url: 'https://en.wikipedia.org/wiki/Deep_learning' },
    { title: 'Natural Language Processing', url: 'https://en.wikipedia.org/wiki/Natural_language_processing' },
    { title: 'Computer Vision', url: 'https://en.wikipedia.org/wiki/Computer_vision' }
  ],
  createdAt: new Date().toISOString()
};

export const mockHistoryData: QuizHistoryItem[] = [
  {
    id: '1',
    articleTitle: 'Artificial Intelligence',
    articleUrl: 'https://en.wikipedia.org/wiki/Artificial_intelligence',
    questionCount: 7,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    articleTitle: 'Quantum Computing',
    articleUrl: 'https://en.wikipedia.org/wiki/Quantum_computing',
    questionCount: 8,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: '3',
    articleTitle: 'Climate Change',
    articleUrl: 'https://en.wikipedia.org/wiki/Climate_change',
    questionCount: 6,
    createdAt: new Date(Date.now() - 172800000).toISOString()
  },
  {
    id: '4',
    articleTitle: 'The French Revolution',
    articleUrl: 'https://en.wikipedia.org/wiki/French_Revolution',
    questionCount: 9,
    createdAt: new Date(Date.now() - 259200000).toISOString()
  },
  {
    id: '5',
    articleTitle: 'DNA',
    articleUrl: 'https://en.wikipedia.org/wiki/DNA',
    questionCount: 7,
    createdAt: new Date(Date.now() - 345600000).toISOString()
  }
];

export const getQuizById = (id: string): QuizData | null => {
  if (id === '1') return mockQuizData;
  
  const historyItem = mockHistoryData.find(item => item.id === id);
  if (!historyItem) return null;
  
  return {
    ...mockQuizData,
    id: historyItem.id,
    articleTitle: historyItem.articleTitle,
    articleUrl: historyItem.articleUrl,
    createdAt: historyItem.createdAt,
    questions: mockQuizData.questions.slice(0, historyItem.questionCount)
  };
};
