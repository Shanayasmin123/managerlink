export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 bg-white border-r p-6">
      <nav className="space-y-6 w-full">
        <h1 className="text-xl font-bold text-purple-600">
          ManagerLink
        </h1>

        <ul className="space-y-2 font-medium">
          <li className="relative px-3 py-2 rounded-lg
            text-purple-600 bg-purple-50
            before:absolute before:left-0 before:top-2
            before:h-6 before:w-1 before:bg-purple-600 before:rounded-r">
            Links
          </li>

          {["Appearance", "Analytics", "Settings"].map(item => (
            <li
              key={item}
              className="px-3 py-2 rounded-lg text-gray-600 cursor-pointer
                transition-all duration-200
                hover:bg-purple-50 hover:text-purple-600 hover:translate-x-1"
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
