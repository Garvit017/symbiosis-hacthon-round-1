export default function Nav() {
  return (
    <nav className="w-full bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-brand-600"></div>
          <div className="font-semibold">PIXEL MASTERS</div>
        </div>
        <div className="text-sm text-gray-700">Project by Garvit Panwar · Mandsaur University</div>
      </div>
    </nav>
  );
}
