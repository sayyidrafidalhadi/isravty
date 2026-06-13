import { Subscriber } from '@/lib/types';
import { supabase } from '@/lib/supabase';

export class SubscriberAPI {
  static async getAll() {
    const { data, error } = await supabase
      .from('subscribers')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data as Subscriber[];
  }

  static async create(subscriber: Partial<Subscriber>) {
    const { data, error } = await supabase
      .from('subscribers')
      .insert([subscriber])
      .select()
      .single();
    if (error) throw error;
    return data as Subscriber;
  }

  static async generateWhatsAppLink(phoneNumber: string, message: string) {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encoded}`;
  }

  static async optOut(id: string) {
    const { data, error } = await supabase
      .from('subscribers')
      .update({ is_active: false })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as Subscriber;
  }
}
