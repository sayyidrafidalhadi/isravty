interface ProgrammeCardProps {
  title: string;
  type: string;
  description: string;
}

export default function ProgrammeCard({ title, type, description }: ProgrammeCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-[#1A1A1A]">{title}</h3>
          <span className="bg-[#FAFAF9] text-[#666666] px-3 py-1 rounded-full text-sm">
            {type}
          </span>
        </div>
        <p className="text-[#666666] mb-4 line-clamp-3">{description}</p>
        <div className="flex gap-3">
          <button className="flex-1 bg-[#1B4332] hover:bg-[#145228] text-white py-2 px-4 rounded-lg font-medium transition-colors">
            View Details
          </button>
          <button className="flex-1 border border-[#1B4332] text-[#1B4332] hover:bg-[#FAFAF9] py-2 px-4 rounded-lg font-medium transition-colors">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}