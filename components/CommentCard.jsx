import { useState } from 'react';

const mockReplies = [
  {
    id: 'reply1',
    user: {
      id: 'u1',
      name: 'Jann 🍇',
      avatar: '/avatar-3.png',
      mbti: 'ISFJ',
      zodiac: 'Scorpio',
      enneagram: '8w7'
    },
    content: '👍😂😄',
    timestamp: '2mo',
    likes: 0,
    replies: 0
  }
];

export default function CommentCard({ comment }) {
  const [showReplies, setShowReplies] = useState(false);

  const toggleReplies = () => {
    setShowReplies(!showReplies);
  };

  return (
    <div className="block bg-white rounded-2xl p-4 transition duration-300 ease-out shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)] hover:scale-[1.02]">
      {/* User Info */}
      <div className="flex items-start space-x-3">
        {/* Avatar */}
        <img
          src={comment.user.avatar || '/placeholder-avatar.png'}
          alt={comment.user.name}
          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
        />
        
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <h4 className="font-semibold text-gray-900 text-sm">
                {comment.user.name}
              </h4>
            </div>
            <span className="text-xs text-gray-500">{comment.timestamp}</span>
          </div>

          {/* MBTI and Zodiac - Inline badges */}
          <div className="flex items-center flex-wrap gap-2 mb-3">
            <div className="flex items-center space-x-1 px-3 py-1 bg-white rounded-full text-xs shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
              <div className="w-2 h-2 bg-boo-cyan rounded-full border border-black" />
              <span className="font-medium text-gray-700">{comment.user.mbti}</span>
            </div>
            <div className="flex items-center space-x-1 px-3 py-1 bg-white rounded-full text-xs shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
              <svg className="w-3 h-3 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L11 4.323V3a1 1 0 011-1zm-5 8.274l-.818 2.552c-.25.78.5 1.52 1.28 1.27l2.553-.818a1 1 0 00.514-.506l2.553-.818a1 1 0 00.514-.506l.818-2.552c.25-.78-.5-1.52-1.28-1.27l-2.553.818a1 1 0 00-.514.506l-2.553.818a1 1 0 00-.514.506z" />
              </svg>
              <span className="text-gray-700">{comment.user.zodiac}</span>
            </div>
            {comment.user.enneagram && (
              <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-700 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                {comment.user.enneagram}
              </span>
            )}
          </div>

          {/* Awards */}
          {comment.awards && (
            <div className="flex items-center space-x-1 mb-3">
              <span className="text-sm">🏆</span>
              <span className="text-xs text-gray-600">{comment.awards} Award</span>
            </div>
          )}

          {/* Content */}
          <p className="text-gray-800 mb-3 leading-relaxed text-sm">{comment.content}</p>

          {/* GIF */}
          {comment.gif && (
            <div className="mb-3">
              <img 
                src={comment.gif} 
                alt="GIF"
                className="rounded-xl max-w-full md:max-w-sm w-full object-cover"
                loading="lazy"
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <button className="flex items-center space-x-1 hover:text-red-500 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="font-medium">{comment.likes}</span>
            </button>
            <button 
              onClick={toggleReplies}
              className="flex items-center space-x-1 hover:text-cyan-500 transition"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{comment.replies}</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-cyan-500 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
            <button className="flex items-center space-x-1 hover:text-cyan-500 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </button>
            <button 
              onClick={toggleReplies}
              className="hover:text-cyan-500 transition font-medium ml-auto"
            >
              Reply
            </button>
          </div>

          {/* Nested Replies */}
          {showReplies && (
            <div className="mt-4 space-y-3">
              {mockReplies.map((reply) => (
                <div key={reply.id} className="flex items-start space-x-2 pl-4 border-l-2 border-gray-200">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h5 className="font-semibold text-sm text-gray-900">{reply.user.name}</h5>
                      <span className="text-xs text-gray-500 ml-auto">{reply.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-xs flex items-center gap-1 bg-white rounded-full text-xs shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                        <div className="w-2 h-2 bg-boo-cyan rounded-full border border-black" />
                        {reply.user.mbti}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-xs bg-white rounded-full text-xs shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)]">♏ {reply.user.zodiac}</span>
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-xs bg-white rounded-full text-xs shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)]">{reply.user.enneagram}</span>
                    </div>
                    <p className="text-sm text-gray-800 mb-2">{reply.content}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-600">
                      <button className="flex items-center gap-1 hover:text-red-500 transition">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span>{reply.likes}</span>
                      </button>
                      <button className="flex items-center gap-1 hover:text-cyan-500 transition">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                        </svg>
                        <span>{reply.replies}</span>
                      </button>
                      <button className="hover:text-cyan-500 transition">Reply</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
