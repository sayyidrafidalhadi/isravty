import { NewsArticle } from '@/lib/types';
import { supabase } from '@/lib/supabase';

export class NewsAPI {
  static async getAll() {
    const { data, error } = await supabase
      .from('news_articles')
      .select('*')
      .order('published_at', { ascending: false });
    
    if (error) throw error;
    return data as NewsArticle[];
  }

  static async getById(id: string) {
    const { data, error } = await supabase
      .from('news_articles')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data as NewsArticle;
  }

  static async create(article: Partial<NewsArticle>) {
    const { data, error } = await supabase
      .from('news_articles')
      .insert([article])
      .select()
      .single();
    
    if (error) throw error;
    return data as NewsArticle;
  }

  static async update(id: string, updates: Partial<NewsArticle>) {
    const { data, error } = await supabase
      .from('news_articles')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data as NewsArticle;
  }

  static async delete(id: string) {
    const { error } = await supabase
      .from('news_articles')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  static async getByCategory(category: string) {
    const { data, error } = await supabase
      .from('news_articles')
      .select('*')
      .eq('category', category)
      .order('published_at', { ascending: false });
    
    if (error) throw error;
    return data as NewsArticle[];
  }
}
