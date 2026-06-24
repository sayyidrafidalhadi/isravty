interface NewsCardProps {
  title: string;
  category: string;
  date: string;
  excerpt: string;
}

export default function NewsCard({ title, category, date, excerpt }: NewsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-[#1A1A1A] line-clamp-2">
            {title}
          </h3>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${category === 'Brainiacs (Study)' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>            
            {category}
          </span>
        </div>
        <p className="text-[#666666] mb-4 line-clamp-3">{excerpt}</p>
        <div className="flex justify-between items-center">
          <span className="text-sm text-[#666666]">📅 {new Date(date).toLocaleDateString()}</span>
          <button className="text-[#000000] hover:text-[#000000] font-semibold">
            Read More →
          </button>
        </div>
      </div>
    </div>
  );
}