import ProtectedRoute from "@/components/shared/ProtectedRoute";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <main
        data-testid="dashboard-page"
        className="min-h-screen bg-[#f7f9f4] px-4 py-6"
      >
        <section className="mx-auto flex max-w-5xl flex-col gap-6">
          <div>
            <p className="text-sm font-medium text-[#7a5c16]">Habit Tracker</p>
            <h1 className="mt-2 text-2xl font-bold text-[#123524]">
              Your Dashboard
            </h1>
            <p className="mt-2 text-sm text-[#667085]">
              Track your daily habits and build consistent streaks.
            </p>
          </div>

          <div
            data-testid="empty-state"
            className="rounded-2xl bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-[#123524]">
              No habits yet
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Create your first habit to start tracking your progress.
            </p>
          </div>
        </section>
      </main>
    </ProtectedRoute>
  );
}
