export default function QuestionHeader({ question }) {
    return (
      <div className="mb-6">
        {/* Question Card */}
        <div className="bg-white rounded-3xl p-6 mb-4 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          {/* Label */}
          <div className="text-sm text-gray-500 mb-2">Question of the Day</div>
  
          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {question.title}
          </h1>
  
          {/* Meta Info */}
          <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
            <span>{question.date}</span>
  
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span>{question.views}</span>
            </div>
  
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>{question.comments}</span>
            </div>
  
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </div>
  
            <button className="ml-auto text-gray-500 hover:text-gray-700 transition">
              Comment
            </button>
          </div>
        </div>
  
        {/* Community Card */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <h2 className="text-xl font-bold mb-2 text-gray-900">{question.community.name}</h2>
          <p className="text-gray-600 mb-4">{question.community.description}</p>
          <button className="bg-boo-cyan text-black px-8 py-3 rounded-full font-semibold">
            JOIN NOW
          </button>
        </div>
      </div>
    );
  }
  