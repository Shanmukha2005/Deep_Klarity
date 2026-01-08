import { QuizData } from '@/lib/types';
import { QuizDisplay } from './QuizDisplay';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

interface QuizModalProps {
  quiz: QuizData | null;
  open: boolean;
  onClose: () => void;
}

export function QuizModal({ quiz, open, onClose }: QuizModalProps) {
  if (!quiz) return null;

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border/50">
          <DialogTitle className="font-display text-xl" data-testid="text-modal-title">
            {quiz.articleTitle}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[calc(90vh-100px)]">
          <div className="p-6">
            <QuizDisplay quiz={quiz} />
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
