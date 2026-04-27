import Link from "next/link";
import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9f4] px-4">
      <section className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-6 text-center">
          <p className="text-sm font-medium text-[#7a5c16]">Habit Tracker</p>
          <h1 className="mt-2 text-2xl font-bold text-[#123524]">
            Create your account
          </h1>
          <p className="mt-2 text-sm text-[#667085]">
            Start tracking your daily habits with simple, consistent progress.
          </p>
        </div>

        <SignupForm />

        <p className="mt-6 text-center text-sm text-[#667085]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#066735]">
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}
