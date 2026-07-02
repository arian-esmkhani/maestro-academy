'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { PasswordInput } from '@/app/components/ui/password-input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/app/components/ui/form';
import { useAuth } from '@/app/hooks/use-auth';
import { useToast } from '@/app/hooks/use-toast';
import { Alert, AlertDescription } from '@/app/components/ui/alert';
import { AlertCircle, Loader2, CheckCircle2, Music2 } from 'lucide-react';
import { SaveUserDto } from '@/app/types/auth';
import { ThemeToggle } from '@/app/components/layout/theme-toggle';

interface RegisterFormValues {
  username: string;
  password: string;
  email: string;
}

const validateUsername = (username: string): string | true => {
  if (!username || username.trim() === '') {
    return 'Username cannot be blank';
  }
  if (username.length < 3 || username.length > 20) {
    return 'Username must be between 3 and 20 characters';
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return 'Username can only contain letters, numbers and underscores';
  }
  return true;
};

const validatePassword = (password: string): string | true => {
  if (!password || password.trim() === '') {
    return 'Password cannot be blank';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(password)) {
    return 'Password must contain at least one uppercase letter, one lowercase letter and one number';
  }
  return true;
};

const validateEmail = (email: string): string | true => {
  if (!email || email.trim() === '') {
    return 'Email cannot be blank';
  }
  if (email.length > 100) {
    return 'Email cannot exceed 100 characters';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Email should be valid';
  }
  return true;
};

export function RegisterPageContent() {
  const router = useRouter();
  const { register: registerUser, loading } = useAuth();
  const { toast } = useToast();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialIsDark = storedTheme === 'dark' || (!storedTheme && systemPrefersDark);
    
    setIsDark(initialIsDark);
    if (initialIsDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const form = useForm<RegisterFormValues>({
    defaultValues: {
      username: '',
      password: '',
      email: '',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setSubmitError(null);
    setSuccess(false);
    
    const usernameError = validateUsername(data.username);
    const passwordError = validatePassword(data.password);
    const emailError = validateEmail(data.email);
    
    if (usernameError !== true) {
      form.setError('username', { message: usernameError });
      return;
    }
    
    if (passwordError !== true) {
      form.setError('password', { message: passwordError });
      return;
    }
    
    if (emailError !== true) {
      form.setError('email', { message: emailError });
      return;
    }
    
    try {
      const saveUserDto: SaveUserDto = {
        username: data.username,
        password: data.password,
        email: data.email,
      };
      
      await registerUser(saveUserDto);
      setSuccess(true);
      toast({
        title: 'Registration Successful',
        description: 'Your account has been created successfully. Please sign in.',
      });
      
      setTimeout(() => {
        router.push('/login');
      }, 1500);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Registration failed';
      setSubmitError(errorMessage);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-background via-background to-primary/5 dark:from-background dark:via-background dark:to-primary/10 relative overflow-hidden">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle />
        </div>
        <Card className="w-full max-w-md shadow-2xl border-2 dark:border-border/50 backdrop-blur-sm bg-card/95 dark:bg-card/90">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col items-center justify-center space-y-6 text-center">
              <div className="p-4 rounded-full bg-primary/10 dark:bg-primary/20 animate-in zoom-in duration-500">
                <CheckCircle2 className="h-16 w-16 text-primary" />
              </div>
              <h2 className="text-3xl font-headline font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Registration Successful!
              </h2>
              <p className="text-muted-foreground text-base">
                Your account has been created. Redirecting to login...
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-background via-background to-primary/5 dark:from-background dark:via-background dark:to-primary/10 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 dark:bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-pulse-delayed" />

      <div className="relative z-10 w-full max-w-md">
        {/* Theme Toggle */}
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle />
        </div>

        <Card className="w-full shadow-2xl border-2 dark:border-border/50 backdrop-blur-sm bg-card/95 dark:bg-card/90">
          <CardHeader className="space-y-4 text-center pb-6">
            <div className="flex justify-center">
              <div className="p-3 rounded-full bg-primary/10 dark:bg-primary/20">
                <Music2 className="h-8 w-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-3xl sm:text-4xl font-headline bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Create Account
            </CardTitle>
            <CardDescription className="text-base sm:text-lg">
              Join Harmonia Hub and start your musical journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                {submitError && (
                  <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{submitError}</AlertDescription>
                  </Alert>
                )}

                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold">Username</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your username"
                          autoComplete="username"
                          disabled={loading}
                          className="h-12 text-base transition-all focus:scale-[1.02]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold">Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          autoComplete="email"
                          disabled={loading}
                          className="h-12 text-base transition-all focus:scale-[1.02]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold">Password</FormLabel>
                      <FormControl>
                        <PasswordInput
                          placeholder="Enter your password"
                          autoComplete="new-password"
                          disabled={loading}
                          className="h-12 text-base transition-all focus:scale-[1.02]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary" 
                  size="lg" 
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    'Sign Up'
                  )}
                </Button>

                <div className="text-center text-sm text-muted-foreground pt-2">
                  Already have an account?{' '}
                  <Link
                    href="/login"
                    className="text-primary hover:text-primary/80 font-semibold hover:underline transition-colors"
                  >
                    Sign in
                  </Link>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

