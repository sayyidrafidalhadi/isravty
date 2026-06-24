import EventStatusBadge from './event-status-badge';

interface EventCardProps {
  title: string;
  date: string;
  location: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export default function EventCard({ title, date, location, status }: EventCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-[#1A1A1A]">{title}</h3>
          <EventStatusBadge status={status} />
        </div>
        <div className="space-y-2 text-[#666666]">
          <p>📅 {new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p>📍 {location}</p>
        </div>
        <div className="mt-4">
          <button className="text-[#000000] hover:text-[#000000] font-semibold">
            View Details →
          </button>
        </div>
      </div>
    </div>
  );
}