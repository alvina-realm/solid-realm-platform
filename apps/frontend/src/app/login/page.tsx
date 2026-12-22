import LoginForm from '@/features/auth/LoginForm';

export default function LoginPage() {
  return (
    <main className="page-container">
      <div className="card-container">
        <div className="text-center">
          <h1 className="heading-primary">Sign in to your account</h1>
          <p className="text-subtitle">Welcome back to Solid Realm</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
