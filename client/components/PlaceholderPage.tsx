import { Button } from './ui/button';

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
          <div className="w-12 h-12 border-2 border-dashed border-muted-foreground rounded-lg"></div>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>This page is coming soon.</p>
          <p>Continue prompting to have this page implemented.</p>
        </div>
        <Button 
          onClick={() => window.history.back()} 
          variant="outline"
        >
          Go Back
        </Button>
      </div>
    </div>
  );
}
