interface EventStatusBadgeProps {
  status: 'upcoming' | 'ongoing' | 'completed';
}

export default function EventStatusBadge({ status }: EventStatusBadgeProps) {
  const statusConfig = {
    upcoming: {
      label: 'Upcoming',
      className: 'bg-blue-100 text-blue-800',
    },
    ongoing: {
      label: 'Ongoing',
      className: 'bg-green-100 text-green-800',
    },
    completed: {
      label: 'Completed',
      className: 'bg-gray-100 text-gray-800',
    },
  };

  const config = statusConfig[status];

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${config.className}`}>      
      {config.label}
    </span>
  );
}