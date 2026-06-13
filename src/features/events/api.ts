import { Event } from '@/lib/types';
import { supabase } from '@/lib/supabase';

export class EventAPI {
  static async getAll() {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: true });
    
    if (error) throw error;
    return data as Event[];
  }

  static async getById(id: string) {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data as Event;
  }

  static async create(event: Partial<Event>) {
    const { data, error } = await supabase
      .from('events')
      .insert([event])
      .select()
      .single();
    
    if (error) throw error;
    return data as Event;
  }

  static async update(id: string, updates: Partial<Event>) {
    const { data, error } = await supabase
      .from('events')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data as Event;
  }

  static async delete(id: string) {
    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  static async getByStatus(status: string) {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('status', status)
      .order('date', { ascending: true });
    
    if (error) throw error;
    return data as Event[];
  }
}
