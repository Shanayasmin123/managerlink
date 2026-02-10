export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3 md:hidden">
      <span className="text-purple-600 font-medium">Links</span>
      <span className="text-gray-500">Preview</span>
      <span className="text-gray-500">Design</span>
      <span className="text-gray-500">Analytics</span>
    </nav>
  );
}
