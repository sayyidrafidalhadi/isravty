import { useState } from 'react';
import { Programme } from '@/lib/types';
import { useSupabase } from '@/hooks/use-supabase';

export default function ProgrammeStore() {
  const { data: programmes, loading, error, insert, update, remove } = useSupabase('programmes');
  const [filter, setFilter] = useState<string>('all');

  const filteredProgrammes = programmes.filter(programme => 
    filter === 'all' || programme.type === filter
  );

  return {
    programmes: filteredProgrammes,
    filter,
    setFilter,
    insert,
    update,
    remove,
    loading,
    error,
  };
}
