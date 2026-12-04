const OMDB_URL = 'https://www.omdbapi.com/';

export const omdbUrl = (params = {}) => {
  const searchParams = new URLSearchParams({
    apikey: import.meta.env.VITE_OMDB_KEY,
    ...params,
  });
  return `${OMDB_URL}?${searchParams.toString()}`;
};

// OMDb risponde 200 anche quando non trova nulla
export const checkOmdb = (data) => {
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Errore nella risposta di OMDb');
  }
  return data;
};