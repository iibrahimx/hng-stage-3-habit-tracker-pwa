import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9f4] px-4">
      <section className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-6 text-center">
          <p className="text-sm font-medium text-[#7a5c16]">Habit Tracker</p>
          <h1 className="mt-2 text-2xl font-bold text-[#123524]">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-[#667085]">
            Log in to continue building consistent daily habits.
          </p>
        </div>

        <LoginForm />

        <p className="mt-6 text-center text-sm text-[#667085]">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-[#066735]">
            Sign up
          </Link>
        </p>
      </section>
    </main>
  );
}
