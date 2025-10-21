'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function ForgotPasswordPage() {
  const { toast } = useToast();

  const handleResetRequest = (event: React.FormEvent) => {
    event.preventDefault();
    // In a real app, this would trigger a backend service to send an email.
    toast({
      title: 'Password Reset Link Sent',
      description: "If an account with that email exists, we've sent a reset link.",
    });
  };

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Forgot Your Password?</CardTitle>
        <CardDescription>No worries! Enter your email and we'll send you a reset link.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleResetRequest}>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
          </div>
          <Button type="submit" className="w-full mt-6">
            Send Reset Link
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <Link href="/login" passHref>
          <Button variant="link">Back to Login</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
