import { useState } from 'react';
import { QuizData } from '@/lib/types';
import { QuizCard } from './QuizCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  BookOpen, 
  FileText, 
  Link2, 
  Trophy, 
  PlayCircle,
  RotateCcw,
  ExternalLink,
  CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuizDisplayProps {
  quiz: QuizData;
}

export function QuizDisplay({ quiz }: QuizDisplayProps) {
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelectAnswer = (questionId: string, answerIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleSubmitQuiz = () => {
    setShowResults(true);
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setShowResults(false);
    setIsQuizMode(false);
  };

  const handleStartQuiz = () => {
    setAnswers({});
    setShowResults(false);
    setIsQuizMode(true);
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });
    return correct;
  };

  const answeredCount = Object.keys(answers).length;
  const score = showResults ? calculateScore() : 0;
  const percentage = showResults ? Math.round((score / quiz.questions.length) * 100) : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <Card className="border-border/50 overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-primary via-accent to-primary" />
        <CardHeader className="pb-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <CardTitle className="font-display text-2xl md:text-3xl" data-testid="text-article-title">
                {quiz.articleTitle}
              </CardTitle>
              <a 
                href={quiz.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-article-url"
              >
                <Link2 className="w-4 h-4" />
                View original article
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="flex gap-2">
              {!isQuizMode ? (
                <Button onClick={handleStartQuiz} className="gap-2" data-testid="button-start-quiz">
                  <PlayCircle className="w-4 h-4" />
                  Take Quiz
                </Button>
              ) : (
                <Button onClick={handleResetQuiz} variant="outline" className="gap-2" data-testid="button-reset-quiz">
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="p-4 rounded-lg bg-muted/30 border border-border/30">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <p className="text-sm text-muted-foreground leading-relaxed" data-testid="text-article-summary">
                {quiz.summary}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Sections
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quiz.sections.map((section, index) => (
              <div 
                key={index} 
                className="p-3 rounded-lg bg-muted/30 border border-border/30"
                data-testid={`card-section-${index}`}
              >
                <h4 className="font-medium text-sm mb-1">{section.title}</h4>
                <p className="text-xs text-muted-foreground line-clamp-2">{section.content}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="md:col-span-2 border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <Link2 className="w-4 h-4 text-accent" />
              Related Topics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {quiz.relatedTopics.map((topic, index) => (
                <a
                  key={index}
                  href={topic.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 text-accent hover:bg-accent/20 transition-colors text-sm font-medium"
                  data-testid={`link-related-topic-${index}`}
                >
                  {topic.title}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {isQuizMode && !showResults && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="py-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="text-sm">
                  <span className="text-muted-foreground">Answered: </span>
                  <span className="font-semibold" data-testid="text-answered-count">
                    {answeredCount} / {quiz.questions.length}
                  </span>
                </div>
                <div className="h-2 w-32 rounded-full bg-muted overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${(answeredCount / quiz.questions.length) * 100}%` }}
                  />
                </div>
              </div>
              <Button 
                onClick={handleSubmitQuiz}
                disabled={answeredCount < quiz.questions.length}
                className="gap-2"
                data-testid="button-submit-quiz"
              >
                <CheckCircle className="w-4 h-4" />
                Submit Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {showResults && (
        <Card className={cn(
          "border-2",
          percentage >= 70 ? "border-green-500/50 bg-green-500/5" : 
          percentage >= 40 ? "border-yellow-500/50 bg-yellow-500/5" : 
          "border-red-500/50 bg-red-500/5"
        )}>
          <CardContent className="py-6">
            <div className="flex flex-wrap items-center justify-center gap-6 text-center">
              <Trophy className={cn(
                "w-12 h-12",
                percentage >= 70 ? "text-green-500" : 
                percentage >= 40 ? "text-yellow-500" : 
                "text-red-500"
              )} />
              <div>
                <p className="text-4xl font-display font-bold" data-testid="text-quiz-score">
                  {score} / {quiz.questions.length}
                </p>
                <p className="text-muted-foreground">
                  You scored <span className="font-semibold">{percentage}%</span>
                </p>
              </div>
              <Badge variant={percentage >= 70 ? "default" : "secondary"} className="text-sm px-4 py-1">
                {percentage >= 70 ? "Excellent!" : percentage >= 40 ? "Good effort!" : "Keep learning!"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        <h2 className="font-display text-xl font-semibold flex items-center gap-2">
          Quiz Questions
          <Badge variant="outline">{quiz.questions.length} questions</Badge>
        </h2>
        <div className="grid gap-4">
          {quiz.questions.map((question, index) => (
            <QuizCard
              key={question.id}
              question={question}
              index={index}
              isQuizMode={isQuizMode}
              selectedAnswer={answers[question.id]}
              onSelectAnswer={handleSelectAnswer}
              showResults={showResults}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
