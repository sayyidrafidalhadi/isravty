interface ProgrammeCardProps {
  title: string;
  type: string;
  description: string;
}

export default function ProgrammeCard({ title, type, description }: ProgrammeCardProps) {
  return (
    <div className="bg-white dark:bg-black rounded-xl shadow-md hover:shadow-lg dark:hover:shadow-white/10 transition-shadow overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-[#1A1A1A] dark:text-[#E0E0E0]">{title}</h3>
          <span className="bg-[#FAFAF9] dark:bg-[#111111] text-[#666666] dark:text-[#888888] px-3 py-1 rounded-full text-sm">
            {type}
          </span>
        </div>
        <p className="text-[#666666] dark:text-[#888888] mb-4 line-clamp-3">{description}</p>
        <div className="flex gap-3">
          <button className="flex-1 bg-[#000000] hover:bg-[#000000] text-white dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-black py-2 px-4 rounded-lg font-medium transition-colors">
            View Details
          </button>
          <button className="flex-1 border border-[#000000] text-[#000000] hover:bg-[#FAFAF9] dark:border-white dark:text-white dark:hover:bg-[#111111] py-2 px-4 rounded-lg font-medium transition-colors">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}