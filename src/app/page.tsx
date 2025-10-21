import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Briefcase, CheckCircle, Users } from 'lucide-react';

const heroImage = PlaceHolderImages.find((img) => img.id === 'welcome-hero');

export default function WelcomeScreen() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3z"></path></svg>
            <h1 className="text-xl font-bold text-foreground">TaskMaster Pro</h1>
        </Link>
        <div className="space-x-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Get Started</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 md:py-24">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground mb-4">
            Master Your Workflow
          </h2>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            The ultimate platform for project management and task tracking. Bring your team together and build better products, faster.
          </p>
          <Button size="lg" asChild>
            <Link href="/register">Get Started for Free</Link>
          </Button>
        </section>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {heroImage && (
            <div className="relative aspect-[16/9] w-full max-w-5xl mx-auto rounded-xl shadow-2xl overflow-hidden">
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          )}
        </section>

        <section className="bg-card py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-12 text-center">
                    <div className="flex flex-col items-center">
                        <Briefcase className="w-12 h-12 text-primary mb-4"/>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Project Management</h3>
                        <p className="text-muted-foreground">Organize your work into projects. Track progress, deadlines, and team collaboration all in one place.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <CheckCircle className="w-12 h-12 text-primary mb-4"/>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Task Tracking</h3>
                        <p className="text-muted-foreground">Use powerful Kanban boards and lists to manage tasks from start to finish. Never miss a detail.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <Users className="w-12 h-12 text-primary mb-4"/>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Team Collaboration</h3>
                        <p className="text-muted-foreground">Communicate with your team through comments, mentions, and a shared inbox. Stay in sync effortlessly.</p>
                    </div>
                </div>
            </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TaskMaster Pro. All rights reserved.</p>
      </footer>
    </div>
  );
}
