import { Achievement } from '@/lib/types';
import { supabase } from '@/lib/supabase';

export class AchievementAPI {
  static async getAll() {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data as Achievement[];
  }

  static async create(achievement: Partial<Achievement>) {
    const { data, error } = await supabase
      .from('achievements')
      .insert([achievement])
      .select()
      .single();
    if (error) throw error;
    return data as Achievement;
  }

  static async update(id: string, updates: Partial<Achievement>) {
    const { data, error } = await supabase
      .from('achievements')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as Achievement;
  }

  static async delete(id: string) {
    const { error } = await supabase
      .from('achievements')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
}
