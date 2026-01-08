import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { QuizDisplay } from '@/components/QuizDisplay';
import { HistoryTable } from '@/components/HistoryTable';
import { QuizModal } from '@/components/QuizModal';
import { mockQuizData, mockHistoryData, getQuizById } from '@/lib/mockData';
import { QuizData } from '@/lib/types';
import { 
  Sparkles, 
  History, 
  Link2, 
  Loader2, 
  AlertCircle,
  BookOpen,
  Zap
} from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('generate');
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedQuiz, setGeneratedQuiz] = useState<QuizData | null>(null);
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null);
  const [modalQuiz, setModalQuiz] = useState<QuizData | null>(null);

  const validateWikipediaUrl = (inputUrl: string): boolean => {
    try {
      const urlObj = new URL(inputUrl);
      return urlObj.hostname.includes('wikipedia.org');
    } catch {
      return false;
    }
  };

  const handleGenerateQuiz = async () => {
    setError(null);
    
    if (!url.trim()) {
      setError('Please enter a Wikipedia URL');
      return;
    }

    if (!validateWikipediaUrl(url)) {
      setError('Please enter a valid Wikipedia URL (e.g., https://en.wikipedia.org/wiki/...)');
      return;
    }

    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setGeneratedQuiz({
      ...mockQuizData,
      articleUrl: url,
      createdAt: new Date().toISOString()
    });
    setIsLoading(false);
  };

  const handleViewDetails = (id: string) => {
    const quiz = getQuizById(id);
    if (quiz) {
      setModalQuiz(quiz);
      setSelectedQuizId(id);
    }
  };

  const handleCloseModal = () => {
    setModalQuiz(null);
    setSelectedQuizId(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-gradient" data-testid="text-app-title">
                Wiki Quiz
              </h1>
              <p className="text-xs text-muted-foreground">
                Generate quizzes from Wikipedia
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 h-12">
            <TabsTrigger 
              value="generate" 
              className="gap-2 font-display"
              data-testid="tab-generate"
            >
              <Sparkles className="w-4 h-4" />
              Generate Quiz
            </TabsTrigger>
            <TabsTrigger 
              value="history" 
              className="gap-2 font-display"
              data-testid="tab-history"
            >
              <History className="w-4 h-4" />
              Past Quizzes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generate" className="space-y-8 animate-fade-in">
            <Card className="border-border/50 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
              <CardContent className="p-6">
                <div className="max-w-2xl mx-auto space-y-4">
                  <div className="text-center space-y-2 mb-6">
                    <h2 className="font-display text-2xl font-bold">
                      Generate a Quiz
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      Enter a Wikipedia article URL to generate an interactive quiz
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        type="url"
                        placeholder="https://en.wikipedia.org/wiki/..."
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="pl-10"
                        disabled={isLoading}
                        data-testid="input-wikipedia-url"
                      />
                    </div>
                    <Button 
                      onClick={handleGenerateQuiz}
                      disabled={isLoading}
                      className="gap-2 px-6"
                      data-testid="button-generate-quiz"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4" />
                          Generate
                        </>
                      )}
                    </Button>
                  </div>

                  {error && (
                    <Alert variant="destructive" className="animate-slide-up">
                      <AlertCircle className="w-4 h-4" />
                      <AlertDescription data-testid="text-error-message">{error}</AlertDescription>
                    </Alert>
                  )}

                  <div className="flex flex-wrap gap-2 justify-center pt-2">
                    <span className="text-xs text-muted-foreground">Try:</span>
                    {[
                      { label: 'Artificial Intelligence', url: 'https://en.wikipedia.org/wiki/Artificial_intelligence' },
                      { label: 'Quantum Computing', url: 'https://en.wikipedia.org/wiki/Quantum_computing' },
                      { label: 'Climate Change', url: 'https://en.wikipedia.org/wiki/Climate_change' }
                    ].map((example) => (
                      <button
                        key={example.label}
                        onClick={() => setUrl(example.url)}
                        className="text-xs px-2 py-1 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                        data-testid={`button-example-${example.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {example.label}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {isLoading && (
              <Card className="border-border/50">
                <CardContent className="py-16 text-center animate-pulse">
                  <Loader2 className="w-12 h-12 mx-auto text-primary animate-spin mb-4" />
                  <p className="font-display font-semibold text-lg mb-2">Generating Your Quiz...</p>
                  <p className="text-sm text-muted-foreground">
                    Scraping Wikipedia and generating questions with AI
                  </p>
                </CardContent>
              </Card>
            )}

            {generatedQuiz && !isLoading && (
              <QuizDisplay quiz={generatedQuiz} />
            )}
          </TabsContent>

          <TabsContent value="history" className="animate-fade-in">
            <HistoryTable 
              history={mockHistoryData} 
              onViewDetails={handleViewDetails}
            />
          </TabsContent>
        </Tabs>
      </main>

      <QuizModal 
        quiz={modalQuiz}
        open={!!selectedQuizId}
        onClose={handleCloseModal}
      />

      <footer className="border-t border-border/50 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>Wiki Quiz App — Frontend Prototype</p>
          <p className="text-xs mt-1">
            This is a mockup demonstrating the UI. Backend integration required for full functionality.
          </p>
        </div>
      </footer>
    </div>
  );
}
