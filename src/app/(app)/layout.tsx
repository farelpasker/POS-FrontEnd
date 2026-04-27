import Sidebar from "@/components/layout/sidebar";
import UserProfile from "@/components/layout/userProfile";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 shadow-sm">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* User Profile Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-8 py-4">
            <UserProfile />
          </div>
        </header>

        {/* Page Content */}
        <section className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </section>
      </main>
    </div>
  );
}
