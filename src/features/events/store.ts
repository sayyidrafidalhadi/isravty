import { useState } from 'react';
import { Event } from '@/lib/types';
import { useSupabase } from '@/hooks/use-supabase';

export default function EventStore() {
  const { data: events, loading, error, insert, update, remove } = useSupabase('events');
  const [filter, setFilter] = useState<string>('all');

  const filteredEvents = events.filter(event => 
    filter === 'all' || event.status === filter
  );

  return {
    events: filteredEvents,
    filter,
    setFilter,
    insert,
    update,
    remove,
    loading,
    error,
  };
}
