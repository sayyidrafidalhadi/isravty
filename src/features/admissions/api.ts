import { Admission } from '@/lib/types';
import { supabase } from '@/lib/supabase';

export class AdmissionAPI {
  static async getAll() {
    const { data, error } = await supabase
      .from('admissions')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data as Admission[];
  }

  static async getById(id: string) {
    const { data, error } = await supabase
      .from('admissions')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data as Admission;
  }

  static async create(admission: Partial<Admission>) {
    const { data, error } = await supabase
      .from('admissions')
      .insert([admission])
      .select()
      .single();
    if (error) throw error;
    return data as Admission;
  }

  static async update(id: string, updates: Partial<Admission>) {
    const { data, error } = await supabase
      .from('admissions')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as Admission;
  }

  static async delete(id: string) {
    const { error } = await supabase
      .from('admissions')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  static async getByStatus(status: string) {
    const { data, error } = await supabase
      .from('admissions')
      .select('*')
      .eq('status', status)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data as Admission[];
  }
}
