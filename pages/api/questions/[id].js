import { mockQuestion, mockComments } from '@/data/mockData';

export default function handler(req, res) {
  if (req.method === 'GET') {
    // Simulate API delay
    setTimeout(() => {
      res.status(200).json({
        question: mockQuestion,
        comments: mockComments
      });
    }, 100);
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
