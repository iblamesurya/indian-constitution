import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function AdminPage() {
  return (
    <div>
      <h1 className="mb-6 font-headline text-3xl font-bold text-primary">
        Admin Tools
      </h1>
      <p className="mb-8 text-foreground/70">
        Oversee platform content, manage user roles, and ensure the accuracy of
        information.
      </p>
      <Card>
        <CardHeader>
          <CardTitle>Content and User Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            This section will contain tools for administrators to manage the
            platform effectively.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
