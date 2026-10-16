import { notFound } from "next/navigation";
import { Dashboard } from "@/components/dashboard";
import type { Role } from "@/components/auth-flow";

type DashboardPageProps = { params: Promise<{ role: string }> };

export function generateStaticParams() {
  return [{ role: "farmer" }, { role: "council" }, { role: "industry" }];
}

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { role } = await params;
  if (role !== "farmer" && role !== "council" && role !== "industry") notFound();
  return <Dashboard role={role as Role} />;
}
