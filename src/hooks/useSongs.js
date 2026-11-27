import { useEffect, useState } from 'react';
import axios from 'axios';

export default function useSongs() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/songs.json')
      .then((res) => setSongs(res.data))
      .catch(() => setError('Could not load songs.'))
      .finally(() => setLoading(false));
  }, []);

  return { songs, loading, error };
}