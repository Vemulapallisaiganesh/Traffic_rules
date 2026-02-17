'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Smartphone, Car, ArrowRight, User, Lock } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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

const FormSchema = z.object({
  fullName: z.string().min(2, 'Full name is required.'),
  vehicleNumber: z.string().min(4, 'Vehicle number is required.'),
  mobileNumber: z.string().min(10, 'Mobile number must be 10 digits.'),
});

export function SignupForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { language } = useLanguage();
  const t = translations[language];
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      fullName: '',
      vehicleNumber: '',
      mobileNumber: '',
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    console.log('Signup data:', data);

    setTimeout(() => {
      toast({
        title: 'Registration Successful',
        description: 'Redirecting to dashboard for this demo.',
      });
      router.push('/dashboard');
    }, 1500);
  }

  return (
    <Card className="shadow-xl rounded-xl">
      <CardHeader className="text-center items-center pt-8">
        <div className="p-3 bg-secondary rounded-full">
          <User className="h-6 w-6 text-muted-foreground" />
        </div>
        <CardTitle>{t.signup.title}</CardTitle>
        <CardDescription>{t.signup.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground text-xs uppercase font-semibold tracking-wide">
                    {t.signup.fullName}
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={t.signup.fullNamePlaceholder}
                        {...field}
                        className="pl-10 h-12 bg-secondary border-none"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="vehicleNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground text-xs uppercase font-semibold tracking-wide">
                    {t.login.vehicleNumber}
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Car className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={t.login.vehicleNumberPlaceholder}
                        {...field}
                        className="pl-10 h-12 bg-secondary border-none"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mobileNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground text-xs uppercase font-semibold tracking-wide">
                    {t.login.mobileNumber}
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={t.login.mobileNumberPlaceholder}
                        {...field}
                        className="pl-10 h-12 bg-secondary border-none"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full h-12 text-base"
              disabled={isLoading}
            >
              {isLoading ? 'Registering...' : t.signup.submit}
              {!isLoading && <ArrowRight className="ml-auto h-5 w-5" />}
            </Button>
             <p className="text-center text-sm text-muted-foreground pt-2">
              {t.signup.existingAccount}{' '}
              <Link href="/login" className="underline font-semibold text-primary">
                {t.signup.login}
              </Link>
            </p>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
