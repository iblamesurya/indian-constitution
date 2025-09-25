import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { constitutionData } from '@/lib/data';
import { Scale } from 'lucide-react';

export default function ConstitutionPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <Scale className="mx-auto mb-4 size-12 text-primary" />
        <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">
          The Constitution of India
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-foreground/70">
          The supreme law of India, a living document, an instrument which makes
          the government system work.
        </p>
      </div>

      <Card className="mb-12 bg-primary/5 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-primary">
            Preamble
          </CardTitle>
        </CardHeader>
        <CardContent>
          <blockquote className="border-l-4 border-secondary pl-6 text-lg italic text-foreground/80">
            {constitutionData.preamble}
          </blockquote>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {constitutionData.principles.map((principle) => (
          <Card
            key={principle.title}
            className="flex flex-col transition-shadow hover:shadow-xl"
          >
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">
                {principle.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-foreground/70">{principle.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
