import { useState } from 'react';
import { Subscriber } from '@/lib/types';
import { useSupabase } from '@/hooks/use-supabase';

export default function SubscriberStore() {
  const { data: subscribers, loading, error, insert, update, remove } = useSupabase('subscribers');
  return { subscribers, loading, error, insert, update, remove };
}
