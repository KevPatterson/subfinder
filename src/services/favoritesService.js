import { supabase } from '../lib/supabase';

export const getFavorites = async (userId) => {
  const { data, error } = await supabase?.from('favorites')?.select('*')?.eq('user_id', userId)?.order('created_at', { ascending: false });

  if (error) throw error;

  return (data || [])?.map((row) => ({
    id: row?.id,
    userId: row?.user_id,
    subtitleId: row?.subtitle_id,
    source: row?.source,
    title: row?.title,
    releaseName: row?.release_name,
    language: row?.language,
    downloadCount: row?.download_count,
    downloadUrl: row?.download_url,
    posterUrl: row?.poster_url,
    posterAlt: row?.poster_alt,
    savedAt: new Date(row.created_at)?.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }),
    createdAt: row?.created_at,
  }));
};

export const addFavorite = async (userId, subtitle) => {
  const { data, error } = await supabase?.from('favorites')?.insert({
      user_id: userId,
      subtitle_id: subtitle?.id,
      source: subtitle?.source,
      title: subtitle?.title,
      release_name: subtitle?.releaseName,
      language: subtitle?.language,
      download_count: subtitle?.downloadCount || 0,
      download_url: subtitle?.downloadUrl || '',
      poster_url: subtitle?.posterUrl || null,
      poster_alt: subtitle?.posterAlt || null,
    })?.select()?.single();

  if (error) throw error;
  return data;
};

export const removeFavorite = async (favoriteId, userId) => {
  const { error } = await supabase?.from('favorites')?.delete()?.eq('id', favoriteId)?.eq('user_id', userId);

  if (error) throw error;
};

export const clearAllFavorites = async (userId) => {
  const { error } = await supabase?.from('favorites')?.delete()?.eq('user_id', userId);

  if (error) throw error;
};

export const getFavoriteId = async (userId, subtitleId) => {
  const { data, error } = await supabase?.from('favorites')?.select('id')?.eq('user_id', userId)?.eq('subtitle_id', subtitleId)?.maybeSingle();

  if (error) throw error;
  return data?.id || null;
};
