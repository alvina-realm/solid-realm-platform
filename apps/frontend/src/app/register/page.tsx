import RegisterForm from '@/features/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <main className="page-container">
      <div className="card-container">
        <div className="text-center">
          <h1 className="heading-primary">Create your account</h1>
          <p className="text-subtitle">Join Solid Realm Platform</p>
        </div>
        <RegisterForm />
      </div>
    </main>
  );
}
