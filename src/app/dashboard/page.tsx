import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BookOpen, Gavel, Shield } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div>
      <h1 className="mb-6 font-headline text-3xl font-bold text-primary">
        Welcome to your Dashboard
      </h1>
      <p className="mb-8 text-foreground/70">
        Here you can manage content, interact with users, and contribute to the
        platform based on your role.
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Admin Actions
            </CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Manage Users & Content</div>
            <p className="text-xs text-muted-foreground">
              Oversee platform roles and ensure information accuracy.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Educator Tools
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Create & Educate</div>
            <p className="text-xs text-muted-foreground">
              Develop educational content and conduct sessions.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Legal Insights
            </CardTitle>
            <Gavel className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Provide Expertise</div>
            <p className="text-xs text-muted-foreground">
              Offer legal insights and update constitutional content.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
