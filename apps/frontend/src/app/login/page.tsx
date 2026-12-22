'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginSchema, type LoginFormData } from '@/lib/schemas/auth.schemas';
import { authService } from '@/lib/services/auth.service';
import { useAuth } from '@/contexts/AuthContext';
import { getErrorMessage } from '@/lib/utils/getErrorMessage';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function LoginPage() {
  const [errorMessage, setErrorMessage] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true);
      setErrorMessage(undefined);

      const response = await authService.login(data);

      await login(response.access_token);

      router.push('/dashboard');
    } catch (error) {
      setErrorMessage(getErrorMessage(error, 'Login failed'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page-container">
      <div className="card-container">
        <div className="text-center">
          <h1 className="heading-primary">Sign in to your account</h1>
          <p className="text-subtitle">Welcome back to Solid Realm</p>
        </div>

        <form className="form-spacing" onSubmit={handleSubmit(onSubmit)}>
          {errorMessage && (
            <div className="alert-error">
              <p className="alert-error-text">{errorMessage}</p>
            </div>
          )}

          <div className="input-group">
            <Input
              id="email"
              label="Email address"
              autoComplete="off"
              placeholder="you@example.com"
              type="email"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              id="password"
              label="Password"
              autoComplete="off"
              placeholder="••••••••"
              type="password"
              error={errors.password?.message}
              {...register('password')}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            isFullWidth
            isLoading={isLoading}
            loadingLabel="Signing in..."
          >
            Sign in
          </Button>

          <p className="text-muted">
            Don't have an account?{' '}
            <a className="link-primary" href="/register">
              Sign up
            </a>
          </p>
        </form>
      </div>
    </main>
  );
}
