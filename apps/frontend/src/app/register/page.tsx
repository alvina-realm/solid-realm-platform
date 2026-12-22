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
            <div>
              <label className="label-base" htmlFor="email">
                Email address
              </label>
              <input
                autoComplete="off"
                className="input-base"
                id="email"
                placeholder="you@example.com"
                type="email"
                {...register('email')}
              />
              {errors.email && (
                <p className="error-message">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="label-base" htmlFor="password">
                Password
              </label>
              <input
                autoComplete="off"
                className="input-base"
                id="password"
                placeholder="••••••••"
                type="password"
                {...register('password')}
              />
              {errors.password && (
                <p className="error-message">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="label-base" htmlFor="passwordConfirm">
                Confirm password
              </label>
              <input
                autoComplete="off"
                className="input-base"
                id="passwordConfirm"
                placeholder="••••••••"
                type="password"
                {...register('passwordConfirm')}
              />
              {errors.passwordConfirm && (
                <p className="error-message">
                  {errors.passwordConfirm.message}
                </p>
              )}
            </div>

            <div>
              <label className="label-base" htmlFor="name">
                Name (optional)
              </label>
              <input
                autoComplete="off"
                className="input-base"
                id="name"
                placeholder="Your name"
                type="text"
                {...register('name')}
              />
              {errors.name && (
                <p className="error-message">{errors.name.message}</p>
              )}
            </div>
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
