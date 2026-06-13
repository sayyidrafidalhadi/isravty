import { useState } from 'react';
import { Admission } from '@/lib/types';
import { useSupabase } from '@/hooks/use-supabase';

export default function AdmissionStore() {
  const { data: applications, loading, error, insert, update, remove } = useSupabase('admissions');
  const [filter, setFilter] = useState<string>('all');

  const filteredApplications = applications.filter(application => 
    filter === 'all' || application.status === filter
  );

  return {
    applications: filteredApplications,
    filter,
    setFilter,
    insert,
    update,
    remove,
    loading,
    error,
  };
}
