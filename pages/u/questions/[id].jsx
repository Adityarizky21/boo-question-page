import Head from 'next/head';
import Navigation from '@/components/Navigation';
import Sidebar from '@/components/Sidebar';
import UniversesSidebar from '@/components/UniversesSidebar';
import QuestionHeader from '@/components/QuestionHeader';
import CommentCard from '@/components/CommentCard';
import RelatedPosts from '@/components/RelatedPosts';
import { mockQuestion, mockComments } from '@/data/mockData';

export default function QuestionPage({ question, comments }) {

  return (
    <>
      <Head>
        <title>{question.title} | Questions Universe - Boo</title>
        <meta name="description" content={question.title} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation />

        <div className="hidden lg:block mt-16">
          <Sidebar />
        </div>

        <div className="hidden xl:block mt-16">
          <UniversesSidebar />
        </div>

        <main className="p-4 md:p-6 lg:ml-56 xl:ml-[512px] xl:mr-[336px] min-h-screen overflow-y-auto scrollbar-hide">
          <div className="relative mb-6">
            <button className="absolute p-2 px-2 py-2 bg-white hover:bg-white rounded-full transition transform duration-700 hover:scale-110">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex justify-center">
              <span className="px-4 py-2 bg-boo-cyan text-black rounded-full text-sm font-medium">
                #questions
              </span>
            </div>
            
          </div>

          <QuestionHeader question={question} />

          <div className="mb-6">
            <button className="text-sm text-gray-600 hover:text-gray-900 flex items-center">
              Best - Today
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          <div className="space-y-4">
             <div className="max-h-[600px] overflow-visible space-y-4 scrollbar-hide">
                {comments.map((comment) => (
                    <CommentCard key={comment.id} comment={comment} />
                ))}
            </div>
          </div>
        </main>

        <aside className="hidden xl:block w-80 fixed right-0 top-16 bottom-0 p-6 overflow-y-auto bg-gray-5 scrollbar-hide">
          <RelatedPosts />
        </aside>
      </div>
    </>
  );
}

export const getStaticPaths = async () => {
  return {
    paths: [
      { params: { id: 'dwsQOX' } }
    ],
    fallback: false
  };
};

export const getStaticProps = async () => {
  return {
    props: {
      question: mockQuestion,
      comments: mockComments
    }
  };
};
