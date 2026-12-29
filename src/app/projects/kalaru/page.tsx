import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import KalaruProjectDetail from "@/components/KalaruProjectDetail";

export const metadata: Metadata = {
  title: "Kalaru — Personal Productivity & Finance App | Bayu Rizky Nurseto",
  description:
    "Kalaru is an offline-first mobile application built with React Native, Expo, TypeScript, and SQLite for daily tasks, notes, and personal finance.",
};

export default function KalaruProjectPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#0f1115]">
      <Navbar />
      <KalaruProjectDetail />
    </main>
  );
}
