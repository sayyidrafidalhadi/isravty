import { Programme } from '@/lib/types';
import { supabase } from '@/lib/supabase';

export class ProgrammeAPI {
  static async getAll() {
    const { data, error } = await supabase
      .from('programmes')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as Programme[];
  }

  static async getById(id: string) {
    const { data, error } = await supabase
      .from('programmes')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data as Programme;
  }

  static async create(programme: Partial<Programme>) {
    const { data, error } = await supabase
      .from('programmes')
      .insert([programme])
      .select()
      .single();
    
    if (error) throw error;
    return data as Programme;
  }

  static async update(id: string, updates: Partial<Programme>) {
    const { data, error } = await supabase
      .from('programmes')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data as Programme;
  }

  static async delete(id: string) {
    const { error } = await supabase
      .from('programmes')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  static async getByType(type: string) {
    const { data, error } = await supabase
      .from('programmes')
      .select('*')
      .eq('type', type)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as Programme[];
  }
}
