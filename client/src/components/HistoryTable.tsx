import { QuizHistoryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Eye, ExternalLink, History, FileQuestion } from 'lucide-react';
import { format } from 'date-fns';

interface HistoryTableProps {
  history: QuizHistoryItem[];
  onViewDetails: (id: string) => void;
}

export function HistoryTable({ history, onViewDetails }: HistoryTableProps) {
  if (history.length === 0) {
    return (
      <Card className="border-border/50">
        <CardContent className="py-16 text-center">
          <History className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
          <h3 className="font-display text-lg font-semibold mb-2">No Quiz History</h3>
          <p className="text-muted-foreground text-sm">
            Generate your first quiz from a Wikipedia article to see it here.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/50 overflow-hidden animate-fade-in">
      <CardHeader className="pb-4">
        <CardTitle className="font-display flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          Quiz History
          <Badge variant="secondary" className="ml-2">{history.length} quizzes</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="font-display">Article Title</TableHead>
              <TableHead className="font-display">Questions</TableHead>
              <TableHead className="font-display">Created</TableHead>
              <TableHead className="font-display text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.map((item, index) => (
              <TableRow 
                key={item.id} 
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
                data-testid={`row-history-${item.id}`}
              >
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <span className="font-medium" data-testid={`text-history-title-${item.id}`}>
                      {item.articleTitle}
                    </span>
                    <a
                      href={item.articleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`link-history-url-${item.id}`}
                    >
                      <ExternalLink className="w-3 h-3" />
                      Wikipedia
                    </a>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="gap-1">
                    <FileQuestion className="w-3 h-3" />
                    {item.questionCount}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {format(new Date(item.createdAt), 'MMM d, yyyy')}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onViewDetails(item.id)}
                    className="gap-1.5"
                    data-testid={`button-view-details-${item.id}`}
                  >
                    <Eye className="w-4 h-4" />
                    Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
