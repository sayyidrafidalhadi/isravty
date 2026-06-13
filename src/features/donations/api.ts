import { Donation } from '@/lib/types';
import { supabase } from '@/lib/supabase';

export class DonationAPI {
  static async getAll() {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data as Donation[];
  }

  static async create(donation: Partial<Donation>) {
    const { data, error } = await supabase
      .from('donations')
      .insert([donation])
      .select()
      .single();
    if (error) throw error;
    return data as Donation;
  }

  static async getByCategory(category: string) {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data as Donation[];
  }

  static async exportCSV() {
    const donations = await this.getAll();
    const headers = ['Category', 'Amount', 'Donor Name', 'Status', 'Date'];
    const rows = donations.map(d => [d.category, d.amount, d.donor_name || '', d.status, d.created_at]);
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }
}
