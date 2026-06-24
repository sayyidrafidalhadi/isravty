const categories = [
  { id: 'academic', label: 'Academic Institutions' },
  { id: 'research', label: 'Research Centres' },
  { id: 'women', label: 'Women\'s Projects' },
];

export default function ProgrammeFilter() {
  return (
    <div className="bg-[#FAFAF9] dark:bg-[#111111] rounded-xl p-6 mb-8">
      <h2 className="text-xl font-semibold text-[#1A1A1A] dark:text-[#E0E0E0] mb-4">Filter by Category</h2>
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            className="px-4 py-2 bg-white dark:bg-black border border-[#EAEAEA] dark:border-[#222222] rounded-full text-[#666666] dark:text-[#888888] hover:bg-[#000000] hover:text-white hover:border-[#000000] dark:hover:bg-white dark:hover:text-black dark:hover:border-white transition-all duration-200"
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
}