import Sidebar from "./components/Sidebar";
import Profile from "./components/Profile";
import LinkList from "./components/LinkList";
import MobilePreview from "./components/MobilePreview";
import BottomNav from "./components/BottomNav";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row animate-fadeIn">
      <Sidebar />

      <main className="flex-1 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 pb-20 md:pb-6">
        <div className="lg:col-span-2 space-y-6">
          <Profile />

          <div className="bg-white p-6 rounded-xl shadow">
            <h1 className="text-xl font-bold mb-4">Links</h1>
            <LinkList />
          </div>
        </div>

        <MobilePreview />
      </main>

      <BottomNav />
    </div>
  );
}
