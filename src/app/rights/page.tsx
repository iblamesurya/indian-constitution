import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { fundamentalRights } from '@/lib/data';
import { ShieldCheck } from 'lucide-react';

export default function RightsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <ShieldCheck className="mx-auto mb-4 size-12 text-primary" />
        <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">
          Fundamental Rights
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-foreground/70">
          The cornerstone of our democracy, ensuring the dignity and liberty of
          every citizen. These rights are guaranteed by the Constitution and are
          enforceable by law.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {fundamentalRights.map((right, index) => (
          <Card
            key={right.title}
            className="flex flex-col border-l-4 border-secondary transition-shadow hover:shadow-xl"
          >
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">
                {right.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-foreground/70">{right.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
