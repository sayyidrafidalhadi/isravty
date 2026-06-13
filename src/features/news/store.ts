import { useState } from 'react';
import { NewsArticle } from '@/lib/types';
import { useSupabase } from '@/hooks/use-supabase';

export default function NewsStore() {
  const { data: articles, loading, error, insert, update, remove } = useSupabase('news_articles');
  const [filter, setFilter] = useState<string>('all');

  const filteredArticles = articles.filter(article => 
    filter === 'all' || article.category === filter
  );

  return {
    articles: filteredArticles,
    filter,
    setFilter,
    insert,
    update,
    remove,
    loading,
    error,
  };
}
