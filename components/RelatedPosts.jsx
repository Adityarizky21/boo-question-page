import Link from 'next/link';

const relatedPosts = [
  {
    id: '1',
    title: 'How often do you actually want to travel?',
    date: '1/28/2026',
    views: 222,
    comments: 1947
  },
  {
    id: '2',
    title: 'How do you determine whether a person is a good match for you? Do you get to know them or do you judge by the cover?',
    date: '1/27/2026',
    views: 285,
    comments: 2696
  },
  {
    id: '3',
    title: 'If your life had a tagline, what would it say?',
    date: '1/26/2026',
    views: 246,
    comments: 2814
  },
  {
    id: '4',
    title: 'Do you make wishes on shooting stars or birthday candles?',
    date: '1/24/2026',
    views: 338,
    comments: 2638
  },
  {
    id: '5',
    title: 'What make you laugh the most?',
    date: '11/6/2025',
    views: 315,
    comments: 3630
  },
  {
    id: '6',
    title: 'How do you determine whether a person is a good match for you? Do you get to know them or do you judge by the cover?',
    date: '1/27/2026',
    views: 285,
    comments: 2698
  }
];

export default function RelatedPosts() {
  return (
    <div>
      <h3 className="text-xl font-bold mb-4 text-gray-900">Related Posts</h3>

      {/* Questions List */}
      <div className="space-y-4">
        {relatedPosts.map((q) => (
          <Link
            key={q.id}
            href={`/u/questions/${q.id}`}
            className="block bg-white rounded-2xl p-4 transition duration-300 ease-out shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)] hover:scale-[1.02]"
          >
          {/* Question Tag */}
            <div className="text-xs py-1 mb-2">
              Question of the Day
            </div>

            {/* Question Title */}
            <h4 className="font-bold text-gray-900 text-sm leading-snug mb-2">
              {q.title}
            </h4>

            {/* Metadata */}
            <div className="flex items-center space-x-3 text-xs text-gray-500">
              <span>{q.date}</span>

              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>{q.views}</span>
              </div>

              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>{q.comments}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
