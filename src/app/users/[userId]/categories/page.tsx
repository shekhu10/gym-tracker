import Link from "next/link";
import { notFound } from "next/navigation";
import { userDb, habitCategoriesDb } from "@/lib/db";
import CategoriesClient from "./CategoriesClient";

interface Props {
  params: { userId: string };
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { userId } = await params;
  const user = await userDb.findUnique(Number(userId));
  return { title: user ? `${user.name} – Categories` : "User not found" };
}

export default async function CategoriesPage({ params }: Props) {
  const { userId } = await params;
  const user = await userDb.findUnique(Number(userId));
  if (!user) notFound();

  const rawCategories = await habitCategoriesDb.findMany(Number(userId));
  const categories = rawCategories.map((cat) => ({
    id: cat.id,
    userId: cat.userId,
    name: cat.name,
    color: cat.color,
    createdAt: new Date(cat.createdAt).toISOString(),
    updatedAt: new Date(cat.updatedAt).toISOString(),
  }));

  return (
    <main className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
      <div className="glass-card rounded-2xl p-6 sm:p-8 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Manage Categories
            </h1>
            <p className="text-gray-400">
              Create and organize your habit categories
            </p>
          </div>
          <Link
            href={`/users/${userId}/habits`}
            className="px-4 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 text-white transition-colors border border-white/10"
          >
            Back to Habits
          </Link>
        </div>
      </div>

      <CategoriesClient
        userId={Number(userId)}
        initialCategories={categories}
      />
    </main>
  );
}
