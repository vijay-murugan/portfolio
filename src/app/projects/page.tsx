import Projects from '@/components/sections/projects';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Projects | Vijay Murugan',
  description: 'A selection of projects in backend engineering, distributed systems, and artificial intelligence.',
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col overflow-x-hidden">
      <div className="container mx-auto px-4 pt-8 md:px-6">
        <Button variant="ghost" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
      <Projects />
    </div>
  );
}
