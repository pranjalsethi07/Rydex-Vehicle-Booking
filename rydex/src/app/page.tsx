import { auth } from "@/auth";
import AdminDashboard from "@/components/AdminDashboard";
import Footer from "@/components/Footer";
import GeoUpdater from "@/components/GeoUpdater";
import Nav from "@/components/Nav";
import PartnerDashboard from "@/components/PartnerDashboard";
import PublicHome from "@/components/PublicHome";

export default async function Home() {
  const session = await auth();
  const role = session?.user?.role;
  const userId = session?.user?.id;

  return (
    <div className="w-full min-h-screen bg-white">
      <GeoUpdater userId={userId} />
      {role == "partner" ? (
        <>
          <Nav />
          <PartnerDashboard />
        </>
      ) : role == "admin" ? (
        <AdminDashboard />
      ) : (
        <>
          <Nav />
          <PublicHome />
        </>
      )}

      <Footer />
    </div>
  );
}
