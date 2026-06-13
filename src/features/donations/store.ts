import { useState } from 'react';
import { Donation } from '@/lib/types';
import { useSupabase } from '@/hooks/use-supabase';

export default function DonationStore() {
  const { data: donations, loading, error, insert, update, remove } = useSupabase('donations');
  const [filter, setFilter] = useState<string>('all');

  const filteredDonations = donations.filter(donation => 
    filter === 'all' || donation.category === filter
  );

  return { donations: filteredDonations, filter, setFilter, insert, update, remove, loading, error };
}
