import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpenCheck,
  Scale,
  ShieldCheck,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AshokaChakra from '@/components/icons/ashoka-chakra';

const featureCards = [
  {
    title: 'Fundamental Rights',
    description: 'Explore the basic human rights guaranteed to every citizen.',
    link: '/rights',
    icon: <ShieldCheck className="mb-4 size-10 text-primary" />,
  },
  {
    title: 'Fundamental Duties',
    description:
      'Understand the moral obligations of all citizens to help promote a spirit of patriotism.',
    link: '/duties',
    icon: <BookOpenCheck className="mb-4 size-10 text-primary" />,
  },
  {
    title: 'The Constitution',
    description:
      'Dive deep into the framework and articles of the supreme law of India.',
    link: '/constitution',
    icon: <Scale className="mb-4 size-10 text-primary" />,
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');
  return (
    <div className="flex flex-col">
      <section className="relative w-full bg-primary/10 py-20 md:py-32">
        <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 text-center md:grid-cols-2 md:text-left">
          <div className="space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl lg:text-6xl">
              Discover the Constitution of India
            </h1>
            <p className="text-lg text-foreground/80 md:text-xl">
              An interactive platform to explore, learn, and understand the
              supreme law of the land, its principles, and your rights as a
-              citizen.
            </p>
            <Button asChild size="lg">
              <Link href="/constitution">
                Start Exploring <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
          </div>
          <div className="relative flex items-center justify-center">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </div>
      </section>

      <section className="w-full py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">
              Core Pillars of Our Constitution
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-foreground/70">
              Our constitution is built on fundamental principles that ensure
              justice, liberty, equality, and fraternity.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {featureCards.map((card) => (
              <Card
                key={card.title}
                className="flex transform flex-col text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                <CardHeader>
                  <div className="mx-auto">{card.icon}</div>
                  <CardTitle className="font-headline text-2xl">
                    {card.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-foreground/70">{card.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild variant="outline">
                    <Link href={card.link}>
                      Learn More <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-primary/5 py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <AshokaChakra className="mx-auto mb-6 h-16 w-16 text-primary" />
          <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">
            For Every Citizen
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-foreground/70">
            This platform is designed for everyone - students, educators, legal
            professionals, and curious citizens. Our goal is to make the Indian
            Constitution accessible and understandable for all.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" variant="secondary">
              <Link href="/faq">Have Questions? See our FAQ</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
