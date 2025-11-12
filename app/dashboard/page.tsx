import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getUserByEmail } from "@/lib/db";
import DashboardContent from "@/components/dashboard/DashboardContent";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  const user = await getUserByEmail(session.user.email!);

  return <DashboardContent user={JSON.parse(JSON.stringify(user))} session={session} />;
}
