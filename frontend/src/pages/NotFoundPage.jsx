import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="container-x section-y min-h-[60vh] flex flex-col items-center justify-center text-center" data-testid="notfound-page">
      <div className="eyebrow">404</div>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl tracking-tighter font-medium">Page not found.</h1>
      <p className="mt-4 text-muted-foreground max-w-md">The page you were looking for doesn't exist. Let's take you somewhere useful.</p>
      <Button asChild className="mt-8 rounded-full px-6"><Link to="/">Back to home</Link></Button>
    </div>
  );
}
