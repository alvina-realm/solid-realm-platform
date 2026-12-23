import Link from 'next/link';
import RegisterForm from '@/features/auth/RegisterForm';
import { getIsRegistrationOpen } from '@/features/auth/registration';

export default async function RegisterPage() {
  const isRegistrationOpen = await getIsRegistrationOpen();

  return (
    <main className="page-container">
      <div className="card-container">
        {isRegistrationOpen ? (
          <>
            <div className="text-center">
              <h1 className="heading-primary">Create your account</h1>
              <p className="text-subtitle">Join Solid Realm Platform</p>
            </div>
            <RegisterForm />
          </>
        ) : (
          <div className="text-center">
            <h1 className="heading-primary">Registration is closed</h1>
            <p className="text-subtitle">New accounts are not open yet.</p>
            <Link href="/login" className="link-primary mt-6 inline-block">
              Sign in
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
