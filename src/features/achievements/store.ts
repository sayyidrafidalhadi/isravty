import { useState } from 'react';
import { Achievement } from '@/lib/types';
import { useSupabase } from '@/hooks/use-supabase';

export default function AchievementStore() {
  const { data: achievements, loading, error, insert, update, remove } = useSupabase('achievements');
  return { achievements, loading, error, insert, update, remove };
}
