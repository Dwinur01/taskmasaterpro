'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { User } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function LoginPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('');

  useEffect(() => {
    // In a real app, you would fetch users from an API
    // For this demo, we'll fetch from a JSON file that we make available to the client
    fetch('/data/users.json')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        if (data.length > 0) {
          setSelectedUserId(data[0].id.toString());
        }
      });
  }, []);

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    // In a real app, you'd handle authentication here.
    // For this demo, we'll just set cookies and redirect.
    if (selectedUserId) {
        document.cookie = "auth=true; path=/; max-age=3600"; // Mock auth cookie
        document.cookie = `currentUserId=${selectedUserId}; path=/; max-age=3600`;
        router.push('/dashboard');
        router.refresh(); // To ensure layout re-renders with new cookie
    }
  };
  
  const selectedUser = users.find(u => u.id === parseInt(selectedUserId || ''));

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Welcome back!</CardTitle>
        <CardDescription>Select a user profile to log in.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin}>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="user">Log in as</Label>
               <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                    <SelectTrigger className="w-full">
                        <SelectValue asChild>
                            <div className='flex items-center gap-2'>
                                {selectedUser && <Avatar className="h-6 w-6">
                                    <AvatarImage src={selectedUser.avatarUrl} />
                                    <AvatarFallback>{selectedUser.name.charAt(0)}</AvatarFallback>
                                </Avatar>}
                                <span>{selectedUser?.name || 'Select a user'}</span>
                            </div>
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {users.map(user => (
                            <SelectItem key={user.id} value={user.id.toString()}>
                                 <div className='flex items-center gap-3'>
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={user.avatarUrl} />
                                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p>{user.name}</p>
                                        <p className='text-xs text-muted-foreground'>{user.jobTitle}</p>
                                    </div>
                                </div>
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="flex flex-col space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password" passHref>
                  <Button variant="link" className="px-0 h-auto text-sm">
                    Forgot password?
                  </Button>
                </Link>
              </div>
              <Input id="password" type="password" required defaultValue="password123" />
            </div>
          </div>
          <Button type="submit" className="w-full mt-6" disabled={!selectedUserId}>
            Login
          </Button>
        </form>
        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <Button variant="outline">Google</Button>
            <Button variant="outline">Facebook</Button>
        </div>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link href="/register" className="font-medium text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
