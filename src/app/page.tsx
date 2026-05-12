import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4 bg-muted/30">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Firebase Studio App</CardTitle>
          <CardDescription>
            This application has been successfully refined with standalone output and enhanced error logging.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            The application is ready for sharing and publishing. Check the console for any runtime errors captured by the global error boundary.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}

