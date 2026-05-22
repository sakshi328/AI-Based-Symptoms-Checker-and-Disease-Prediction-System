import { Clock, BookOpen, ArrowRight } from 'lucide-react';
import { HealthArticle, getCategoryLabel } from '@/data/healthArticles';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface HealthArticleCardProps {
  article: HealthArticle;
  compact?: boolean;
}

const categoryColors: Record<HealthArticle['category'], string> = {
  'wellness': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  'prevention': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'nutrition': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'mental-health': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  'first-aid': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
};

export function HealthArticleCard({ article, compact = false }: HealthArticleCardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className={cn(
          "bg-card rounded-xl border border-border/50 p-4 cursor-pointer hover:shadow-soft transition-all hover:-translate-y-0.5",
          compact && "p-3"
        )}>
          <div className="flex items-start justify-between mb-3">
            <Badge className={cn("text-xs", categoryColors[article.category])}>
              {getCategoryLabel(article.category)}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {article.readTime} min
            </div>
          </div>

          <h4 className={cn(
            "font-medium text-foreground mb-2",
            compact ? "text-sm" : "text-base"
          )}>
            {article.title}
          </h4>
          
          {!compact && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {article.summary}
            </p>
          )}

          <div className="flex items-center text-primary text-sm font-medium">
            Read more <ArrowRight className="h-4 w-4 ml-1" />
          </div>
        </div>
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge className={categoryColors[article.category]}>
              {getCategoryLabel(article.category)}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {article.readTime} min read
            </div>
          </div>
          <DialogTitle className="text-xl">{article.title}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <p className="text-muted-foreground font-medium mb-4">{article.summary}</p>
            <div className="whitespace-pre-line text-foreground">
              {article.content.split('\n').map((paragraph, idx) => {
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <h3 key={idx} className="font-semibold text-foreground mt-4 mb-2">
                      {paragraph.replace(/\*\*/g, '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('- ') || paragraph.match(/^\d+\./)) {
                  return (
                    <li key={idx} className="ml-4 text-foreground">
                      {paragraph.replace(/^- |^\d+\. /, '')}
                    </li>
                  );
                }
                if (paragraph.trim()) {
                  return <p key={idx} className="mb-2">{paragraph}</p>;
                }
                return null;
              })}
            </div>
            
            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Related Topics</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map(tag => (
                  <span 
                    key={tag}
                    className="text-xs px-2 py-0.5 bg-background rounded-full text-muted-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
