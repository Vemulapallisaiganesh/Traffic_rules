'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Lock, 
  Car, 
  Smartphone, 
  ArrowRight, 
  User, 
  Mail, 
  LockKeyhole,
  Github,
  Facebook,
  Linkedin
} from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const LoginSchema = z.object({
  vehicleNumber: z.string().min(4, 'Vehicle number is required.'),
  mobileNumber: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number.'),
});

const SignupSchema = z.object({
  fullName: z.string().min(2, 'Full name is required.'),
  email: z.string().email('Invalid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

interface UnifiedAuthProps {
  initialMode?: 'login' | 'signup';
}

export function UnifiedAuth({ initialMode = 'login' }: UnifiedAuthProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { language } = useLanguage();
  const t = translations[language];
  const [isActive, setIsActive] = useState(initialMode === 'signup');
  const [isLoading, setIsLoading] = useState(false);

  const loginForm = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { vehicleNumber: '', mobileNumber: '' },
  });

  const signupForm = useForm<z.infer<typeof SignupSchema>>({
    resolver: zodResolver(SignupSchema),
    defaultValues: { fullName: '', email: '', password: '' },
  });

  const onLoginSubmit = (data: z.infer<typeof LoginSchema>) => {
    setIsLoading(true);
    setTimeout(() => {
      toast({
        title: 'Verification Code Sent',
        description: `OTP sent to ${data.mobileNumber}. Redirecting...`,
      });
      router.push('/dashboard');
    }, 1500);
  };

  const onSignupSubmit = (data: z.infer<typeof SignupSchema>) => {
    setIsLoading(true);
    setTimeout(() => {
      toast({
        title: 'Registration Successful',
        description: 'Your account has been created. Redirecting...',
      });
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <div className={cn("auth-container", isActive && "active")}>
      {/* Registration Form */}
      <div className="auth-form-container sign-up-container">
        <Form {...signupForm}>
          <form 
            onSubmit={signupForm.handleSubmit(onSignupSubmit)} 
            className="flex flex-col items-center justify-center h-full px-10 text-center gap-4"
          >
            <h1 className="text-3xl font-bold">{t.signup.title}</h1>
            <div className="flex gap-3 my-2">
              <button type="button" className="p-2 border rounded-lg hover:bg-secondary"><Facebook className="h-4 w-4" /></button>
              <button type="button" className="p-2 border rounded-lg hover:bg-secondary"><Github className="h-4 w-4" /></button>
              <button type="button" className="p-2 border rounded-lg hover:bg-secondary"><Linkedin className="h-4 w-4" /></button>
            </div>
            <span className="text-xs text-muted-foreground mb-2">or use your email for registration</span>
            
            <FormField
              control={signupForm.control}
              name="fullName"
              render={({ field }) => (
                <FormItem className="w-full text-left">
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder={t.signup.fullNamePlaceholder} {...field} className="pl-10 h-11 bg-secondary border-none" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={signupForm.control}
              name="email"
              render={({ field }) => (
                <FormItem className="w-full text-left">
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Email Address" type="email" {...field} className="pl-10 h-11 bg-secondary border-none" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={signupForm.control}
              name="password"
              render={({ field }) => (
                <FormItem className="w-full text-left">
                  <FormControl>
                    <div className="relative">
                      <LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Password" type="password" {...field} className="pl-10 h-11 bg-secondary border-none" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full mt-2 h-11 font-semibold" disabled={isLoading}>
              {isLoading ? 'Registering...' : t.signup.submit}
            </Button>
            
            <button 
              type="button" 
              className="md:hidden text-sm text-primary underline mt-4" 
              onClick={() => setIsActive(false)}
            >
              Already have an account? Login
            </button>
          </form>
        </Form>
      </div>

      {/* Login Form */}
      <div className="auth-form-container sign-in-container">
        <Form {...loginForm}>
          <form 
            onSubmit={loginForm.handleSubmit(onLoginSubmit)} 
            className="flex flex-col items-center justify-center h-full px-10 text-center gap-4"
          >
            <div className="p-4 bg-secondary/50 rounded-full mb-2">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">{t.login.title}</h1>
            <p className="text-sm text-muted-foreground mb-2">{t.login.description}</p>
            
            <FormField
              control={loginForm.control}
              name="vehicleNumber"
              render={({ field }) => (
                <FormItem className="w-full text-left">
                  <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">{t.login.vehicleNumber}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Car className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder={t.login.vehicleNumberPlaceholder} {...field} className="pl-10 h-11 bg-secondary border-none uppercase" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={loginForm.control}
              name="mobileNumber"
              render={({ field }) => (
                <FormItem className="w-full text-left">
                  <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">{t.login.mobileNumber}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder={t.login.mobileNumberPlaceholder} {...field} className="pl-10 h-11 bg-secondary border-none" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full mt-4 h-12 text-base font-semibold group" disabled={isLoading}>
              {isLoading ? 'Processing...' : t.login.submit}
              {!isLoading && <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />}
            </Button>
            
            <button 
              type="button" 
              className="md:hidden text-sm text-primary underline mt-4" 
              onClick={() => setIsActive(true)}
            >
              No account? Register
            </button>
          </form>
        </Form>
      </div>

      {/* Overlay Toggle Container */}
      <div className="toggle-container hidden md:block">
        <div className="toggle">
          <div className="toggle-panel toggle-left">
            <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
            <p className="mb-8 text-sm opacity-90">To keep connected with us please login with your personal info</p>
            <Button 
              variant="outline" 
              className="bg-transparent border-white text-white hover:bg-white hover:text-primary min-w-[150px] h-11"
              onClick={() => setIsActive(false)}
            >
              Sign In
            </Button>
          </div>
          <div className="toggle-panel toggle-right">
            <h1 className="text-3xl font-bold mb-4">Hello, Citizen!</h1>
            <p className="mb-8 text-sm opacity-90">Enter your personal details and start your journey with us</p>
            <Button 
              variant="outline" 
              className="bg-transparent border-white text-white hover:bg-white hover:text-primary min-w-[150px] h-11"
              onClick={() => setIsActive(true)}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
