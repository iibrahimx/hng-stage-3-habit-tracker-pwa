"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import HabitForm from "@/components/habits/HabitForm";
import HabitList from "@/components/habits/HabitList";
import { getCurrentSession, logout } from "@/lib/auth";
import {
  getHabits,
  getHabitsByUser,
  saveHabits,
  toggleHabitCompletion,
} from "@/lib/habits";
import type { Habit } from "@/types/habit";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const session = getCurrentSession();
  const today = new Date().toISOString().slice(0, 10);

  const [habits, setHabits] = useState<Habit[]>(
    session ? getHabitsByUser(session.userId) : [],
  );
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [habitToDelete, setHabitToDelete] = useState<Habit | null>(null);

  function syncHabits(updatedHabits: Habit[]) {
    saveHabits(updatedHabits);

    if (session) {
      setHabits(
        updatedHabits.filter((habit) => habit.userId === session.userId),
      );
    }
  }

  function handleCreateHabit(values: {
    name: string;
    description: string;
    frequency: "daily";
  }) {
    if (!session) return;

    const newHabit: Habit = {
      id: crypto.randomUUID(),
      userId: session.userId,
      name: values.name,
      description: values.description,
      frequency: values.frequency,
      createdAt: new Date().toISOString(),
      completions: [],
    };

    const updatedHabits = [...getHabits(), newHabit];

    syncHabits(updatedHabits);
    setShowForm(false);
  }

  function handleEditHabit(values: {
    name: string;
    description: string;
    frequency: "daily";
  }) {
    if (!editingHabit) return;

    const updatedHabits = getHabits().map((habit) => {
      if (habit.id !== editingHabit.id) {
        return habit;
      }

      return {
        ...habit,
        name: values.name,
        description: values.description,
        frequency: "daily" as const,
      };
    });

    syncHabits(updatedHabits);
    setEditingHabit(null);
  }

  function handleToggleComplete(habitToUpdate: Habit) {
    const updatedHabits = getHabits().map((habit) => {
      if (habit.id !== habitToUpdate.id) {
        return habit;
      }

      return toggleHabitCompletion(habit, today);
    });

    syncHabits(updatedHabits);
  }

  function handleConfirmDelete() {
    if (!habitToDelete) return;

    const updatedHabits = getHabits().filter(
      (habit) => habit.id !== habitToDelete.id,
    );

    syncHabits(updatedHabits);
    setHabitToDelete(null);
  }

  function handleLogout() {
    logout();
    window.location.href = "/login";
  }

  return (
    <main
      data-testid="dashboard-page"
      className="min-h-screen bg-[#f7f9f4] px-4 py-6"
    >
      <section className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F8B8D] text-sm font-bold text-white shadow-[0_12px_28px_rgba(15,139,141,0.24)]">
                HT
              </div>
              <p className="text-sm font-bold uppercase text-[#0B4F51] tracking-[6px]">
                Habit Tracker
              </p>
            </div>

            <h1 className="mt-2 text-2xl font-bold text-[#123524]">
              Your Dashboard
            </h1>
            <p className="mt-2 text-sm text-[#667085]">
              Track your daily habits and build consistent streaks.
            </p>
          </div>

          <button
            data-testid="auth-logout-button"
            type="button"
            onClick={handleLogout}
            className="rounded-xl border border-[#d0d5dd] px-4 py-2 text-sm font-semibold text-[#123524]"
          >
            Log out
          </button>
        </header>

        {!showForm && !editingHabit && (
          <button
            data-testid="create-habit-button"
            type="button"
            onClick={() => setShowForm(true)}
            className="w-fit rounded-xl bg-[#066735] px-4 py-2 text-sm font-semibold text-white"
          >
            Create habit
          </button>
        )}

        {showForm && (
          <HabitForm
            submitLabel="Create habit"
            onSave={handleCreateHabit}
            onCancel={() => setShowForm(false)}
          />
        )}

        {editingHabit && (
          <HabitForm
            initialValues={{
              name: editingHabit.name,
              description: editingHabit.description,
              frequency: editingHabit.frequency,
            }}
            submitLabel="Update habit"
            onSave={handleEditHabit}
            onCancel={() => setEditingHabit(null)}
          />
        )}

        <HabitList
          habits={habits}
          today={today}
          onToggleComplete={handleToggleComplete}
          onEdit={setEditingHabit}
          onDelete={setHabitToDelete}
        />

        {habitToDelete && (
          <div className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-[#123524]">
              Are you sure you want to delete{" "}
              <strong>{habitToDelete.name}</strong>?
            </p>

            <div className="mt-4 flex gap-2">
              <button
                data-testid="confirm-delete-button"
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Confirm delete
              </button>

              <button
                type="button"
                onClick={() => setHabitToDelete(null)}
                className="rounded-xl border border-[#d0d5dd] px-4 py-2 text-sm font-semibold text-[#123524]"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
