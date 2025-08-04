import { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';

export default function Dashboard() {
  const [eventCounts, setEventCounts] = useState<any[]>([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/api/analytics/event-counts');
        setEventCounts(response.data);
      } catch (error) {
        console.error('Error fetching event counts:', error);
      }
    };
    fetchData();
  }, []);

  const filteredData = eventCounts.filter(event => event.type.includes(filter));

  const data = {
    labels: filteredData.map(event => event.type),
    datasets: [
      {
        label: 'Event Counts',
        data: filteredData.map(event => event._count.type),
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Dashboard</h2>
      <input
        type="text"
        placeholder="Filter by event type"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="mb-4 p-2 border border-gray-300 rounded"
      />
      <Bar data={data} />
    </div>
  );
}