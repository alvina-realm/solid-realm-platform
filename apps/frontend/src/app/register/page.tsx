'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  registerSchema,
  type RegisterFormData,
} from '@/lib/schemas/auth.schemas';
import { authService } from '@/lib/services/auth.service';
import { useAuth } from '@/contexts/AuthContext';
import { getErrorMessage } from '@/lib/utils/getErrorMessage';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function RegisterPage() {
  const [errorMessage, setErrorMessage] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setIsLoading(true);
      setErrorMessage(undefined);

      const { passwordConfirm, ...registerData } = data;

      const response = await authService.register(registerData);

      await login(response.access_token);

      router.push('/dashboard');
    } catch (error) {
      setErrorMessage(getErrorMessage(error, 'Register failed'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page-container">
      <div className="card-container">
        <div className="text-center">
          <h1 className="heading-primary">Create your account</h1>
          <p className="text-subtitle">Join Solid Realm Platform</p>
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

            <Input
              id="passwordConfirm"
              label="Confirm password"
              autoComplete="off"
              placeholder="••••••••"
              type="password"
              error={errors.passwordConfirm?.message}
              {...register('passwordConfirm')}
            />

            <Input
              id="name"
              label="Name (optional)"
              autoComplete="off"
              placeholder="Your name"
              type="text"
              error={errors.name?.message}
              {...register('name')}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            isFullWidth
            isLoading={isLoading}
            loadingLabel="Signing up..."
          >
            Sign up
          </Button>

          <p className="text-muted">
            Already have an account?{' '}
            <a className="link-primary" href="/login">
              Sign in
            </a>
          </p>
        </form>
      </div>
    </main>
  );
}
