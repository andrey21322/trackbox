import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Sites() {
  const [sites, setSites] = useState<any[]>([]);

  useEffect(() => {
    const fetchSites = async () => {
      try {
        const response = await axios.get('/api/site/user/1'); // Replace with dynamic user ID
        setSites(response.data);
      } catch (error) {
        console.error('Error fetching sites:', error);
      }
    };
    fetchSites();
  }, []);

  const handleDelete = async (siteId: number) => {
    try {
      await axios.delete(`/api/site/${siteId}`);
      setSites(sites.filter(site => site.id !== siteId));
    } catch (error) {
      console.error('Error deleting site:', error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">My Sites</h2>
      <ul>
        {sites.map(site => (
          <li key={site.id} className="mb-2 flex justify-between">
            {site.url}
            <button onClick={() => handleDelete(site.id)} className="text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}