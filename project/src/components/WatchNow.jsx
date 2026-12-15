
import { useState } from 'react';

function WatchNow({ type, contentId ,className,children}) {
  const [loading, setLoading] = useState(false);

  const handleWatch = async () => {
    // Open a blank tab immediately during the click
    const newTab = window.open('about:blank', '_blank');

    if (!newTab) {
      alert('Please allow pop-ups for CINIFLIX.');
      return;
    }

    setLoading(true);

    try {
      const endpoint =
        type === 'movie'
          ? `http://localhost:8081/api/movies/${contentId}/providers`
          : `http://localhost:8081/api/tv/${contentId}/providers`;

      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error('Unable to load streaming options');
      }

      const data = await response.json();

     const provider = Array.isArray(data)
    ? data.find(item => item.region === 'IN' && item.web_url)
    : data;

const link = provider?.web_url || provider?.link;

if (link) {
    newTab.location.href = link;
} else {
    newTab.close();
    alert('No streaming options available in India.');
}

    } catch (error) {
      newTab.close();
      console.error('Watch Now error:', error);
      alert('Unable to find streaming options.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
  className={className}
  onClick={handleWatch}
  disabled={loading}
>
  {loading ? 'Finding...' : children || '▶ Watch Now'}
</button>
  );
}

export default WatchNow;
