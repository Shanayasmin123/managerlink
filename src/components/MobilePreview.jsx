export default function MobilePreview() {
  return (
    <div className="hidden lg:flex justify-center">
      <div className="w-72 h-[520px] bg-black rounded-[2.5rem] p-4
        transition-transform duration-300 hover:scale-[1.02]"
      >
        <div className="bg-white h-full rounded-2xl flex items-center justify-center">
          <p className="text-gray-400">Mobile Preview</p>
        </div>
      </div>
    </div>
  );
}
