import { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Login - E-commerce Store',
  description: 'Sign in to your account to access exclusive deals and personalized recommendations. Shop with ease and track your orders.',
  keywords: 'login, sign in, account, ecommerce, store',
  robots: 'index, follow',
  openGraph: {
    title: 'Login - E-commerce Store',
    description: 'Sign in to your account to access exclusive deals and personalized recommendations.',
    type: 'website',
    url: 'https://ecommerce-store.com/login',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Login - E-commerce Store',
    description: 'Sign in to your account',
  },
};

export default function LoginPage() {
  return <LoginForm />;
}
