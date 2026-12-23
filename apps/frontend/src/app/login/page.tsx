import LoginForm from '@/features/auth/LoginForm';
import { getIsRegistrationOpen } from '@/features/auth/registration';

export default async function LoginPage() {
  const isRegistrationOpen = await getIsRegistrationOpen();

  return (
    <main className="page-container">
      <div className="card-container">
        <div className="text-center">
          <h1 className="heading-primary">Sign in to your account</h1>
          <p className="text-subtitle">Welcome back to Solid Realm</p>
        </div>
        <LoginForm isRegistrationOpen={isRegistrationOpen} />
      </div>
    </main>
  );
}
