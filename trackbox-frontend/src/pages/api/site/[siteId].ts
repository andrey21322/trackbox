import { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { siteId } = req.query;

  if (req.method === 'DELETE') {
    try {
      await axios.delete(`http://localhost:3000/site/${siteId}`);
      res.status(200).json({ message: 'Site deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete site' });
    }
  } else {
    res.setHeader('Allow', ['DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}