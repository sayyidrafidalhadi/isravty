const categories = [
  { id: 'general', label: 'General News' },
  { id: 'brainiacs', label: 'Brainiacs (Study)' },
];

export default function NewsCategoryFilter() {
  return (
    <div className="bg-[#FAFAF9] rounded-xl p-6 mb-8">
      <h2 className="text-xl font-semibold text-[#1A1A1A] mb-4">Filter by Category</h2>
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            className="px-4 py-2 bg-white border border-[#EAEAEA] rounded-full text-[#666666] hover:bg-[#1B4332] hover:text-white hover:border-[#1B4332] transition-all duration-200"
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
}