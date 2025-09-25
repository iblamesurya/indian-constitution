import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { fundamentalDuties } from '@/lib/data';
import { BookOpenCheck, CheckCircle2 } from 'lucide-react';

export default function DutiesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <BookOpenCheck className="mx-auto mb-4 size-12 text-primary" />
        <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">
          Fundamental Duties
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-foreground/70">
          The moral obligations of all citizens to help promote a spirit of
          patriotism and to uphold the unity of India.
        </p>
      </div>

      <Card className="bg-primary/5">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">
            Our Duties as Citizens
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {fundamentalDuties.map((duty, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 size-5 shrink-0 text-secondary" />
                <span className="text-foreground/80">{duty.description}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
