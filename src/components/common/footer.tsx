import Link from 'next/link';
import AshokaChakra from '@/components/icons/ashoka-chakra';

export default function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <AshokaChakra className="size-7 text-primary" />
            <span className="font-headline text-lg font-bold text-primary">
              Indian Constitution
            </span>
          </div>
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} Indian Constitution Awareness Platform.
            All Rights Reserved.
          </p>
          <nav className="flex gap-4">
            <Link
              href="/constitution"
              className="text-sm text-foreground/60 transition-colors hover:text-primary"
            >
              The Constitution
            </Link>
            <Link
              href="/rights"
              className="text-sm text-foreground/60 transition-colors hover:text-primary"
            >
              Rights
            </Link>
            <Link
              href="/duties"
              className="text-sm text-foreground/60 transition-colors hover:text-primary"
            >
              Duties
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
