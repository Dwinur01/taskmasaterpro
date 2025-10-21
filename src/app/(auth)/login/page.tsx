
import { getUsers } from '@/lib/data';
import LoginPageClient from './page-client';

export default async function LoginPage() {
  const users = await getUsers();
  
  return <LoginPageClient users={users} />;
}
