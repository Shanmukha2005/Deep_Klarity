import { useState } from 'react';
import { QuizQuestion } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuizCardProps {
  question: QuizQuestion;
  index: number;
  isQuizMode: boolean;
  selectedAnswer?: number;
  onSelectAnswer?: (questionId: string, answerIndex: number) => void;
  showResults?: boolean;
}

export function QuizCard({ 
  question, 
  index, 
  isQuizMode, 
  selectedAnswer,
  onSelectAnswer,
  showResults 
}: QuizCardProps) {
  const [isExpanded, setIsExpanded] = useState(!isQuizMode);
  
  const difficultyClass = {
    easy: 'difficulty-easy',
    medium: 'difficulty-medium',
    hard: 'difficulty-hard'
  }[question.difficulty];

  const isCorrect = showResults && selectedAnswer === question.correctAnswer;
  const isIncorrect = showResults && selectedAnswer !== undefined && selectedAnswer !== question.correctAnswer;

  return (
    <Card 
      className={cn(
        "card-hover animate-slide-up border-border/50 overflow-hidden",
        showResults && isCorrect && "ring-2 ring-green-500/50",
        showResults && isIncorrect && "ring-2 ring-red-500/50"
      )}
      style={{ animationDelay: `${index * 0.1}s` }}
      data-testid={`card-question-${question.id}`}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-display font-semibold text-sm">
              {index + 1}
            </span>
            <Badge 
              className={cn("text-white border-0 text-xs font-medium", difficultyClass)}
              data-testid={`badge-difficulty-${question.id}`}
            >
              {question.difficulty}
            </Badge>
          </div>
          {showResults && (
            <div data-testid={`status-result-${question.id}`}>
              {isCorrect && <CheckCircle className="w-6 h-6 text-green-500" />}
              {isIncorrect && <XCircle className="w-6 h-6 text-red-500" />}
              {selectedAnswer === undefined && <HelpCircle className="w-6 h-6 text-muted-foreground" />}
            </div>
          )}
        </div>

        <h3 
          className="font-display font-semibold text-lg mb-4 text-foreground"
          data-testid={`text-question-${question.id}`}
        >
          {question.question}
        </h3>

        <div className="grid gap-2">
          {question.options.map((option, optIndex) => {
            const isSelected = selectedAnswer === optIndex;
            const isCorrectOption = optIndex === question.correctAnswer;
            
            return (
              <button
                key={optIndex}
                onClick={() => isQuizMode && onSelectAnswer?.(question.id, optIndex)}
                disabled={!isQuizMode || showResults}
                className={cn(
                  "w-full text-left p-3 rounded-lg border transition-all duration-200",
                  "hover:border-primary/50 hover:bg-primary/5",
                  isQuizMode && !showResults && "cursor-pointer",
                  isSelected && !showResults && "border-primary bg-primary/10",
                  showResults && isCorrectOption && "border-green-500 bg-green-500/10",
                  showResults && isSelected && !isCorrectOption && "border-red-500 bg-red-500/10",
                  (!isQuizMode || showResults) && !isCorrectOption && !isSelected && "opacity-70"
                )}
                data-testid={`button-option-${question.id}-${optIndex}`}
              >
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium border",
                    isSelected && !showResults && "bg-primary text-primary-foreground border-primary",
                    showResults && isCorrectOption && "bg-green-500 text-white border-green-500",
                    showResults && isSelected && !isCorrectOption && "bg-red-500 text-white border-red-500"
                  )}>
                    {String.fromCharCode(65 + optIndex)}
                  </span>
                  <span className="text-sm">{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {(!isQuizMode || showResults) && (
          <div className="mt-4 pt-4 border-t border-border/50">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-sm text-primary hover:underline font-medium"
              data-testid={`button-toggle-explanation-${question.id}`}
            >
              {isExpanded ? 'Hide Explanation' : 'Show Explanation'}
            </button>
            {isExpanded && (
              <div 
                className="mt-3 p-3 rounded-lg bg-muted/50 text-sm text-muted-foreground animate-fade-in"
                data-testid={`text-explanation-${question.id}`}
              >
                <p><strong>Correct Answer:</strong> {question.options[question.correctAnswer]}</p>
                <p className="mt-2">{question.explanation}</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
