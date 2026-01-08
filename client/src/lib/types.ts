export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface WikiSection {
  title: string;
  content: string;
}

export interface RelatedTopic {
  title: string;
  url: string;
}

export interface QuizData {
  id: string;
  articleTitle: string;
  articleUrl: string;
  summary: string;
  sections: WikiSection[];
  questions: QuizQuestion[];
  relatedTopics: RelatedTopic[];
  createdAt: string;
}

export interface QuizHistoryItem {
  id: string;
  articleTitle: string;
  articleUrl: string;
  questionCount: number;
  createdAt: string;
}
