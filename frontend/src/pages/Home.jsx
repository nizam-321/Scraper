import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import StoryCard from '../components/StoryCard';
import { RefreshCw } from 'lucide-react';

const Home = () => {
  const [stories, setStories] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isScraping, setIsScraping] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { user } = useAuth();

  const fetchData = useCallback(async (currentPage = page) => {
    try {
      setLoading(true);
      const { data: storiesData } = await api.get(`/stories?page=${currentPage}&limit=10`);
      setStories(storiesData.data);
      setTotalPages(storiesData.pagination.totalPages);

      if (user) {
        const { data: bookmarksData } = await api.get('/stories/bookmarks');
        setBookmarks(bookmarksData.data.map(b => b._id));
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, [user, page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleScrape = async () => {
    try {
      setIsScraping(true);
      await api.post('/scrape');
      setPage(1); // Reset to first page after fresh scrape
      await fetchData(1);
    } catch (error) {
      console.error('Scraping failed:', error);
    } finally {
      setIsScraping(false);
    }
  };

  const handleBookmarkToggle = (storyId, isBookmarked) => {
    if (isBookmarked) {
      setBookmarks(prev => [...prev, storyId]);
    } else {
      setBookmarks(prev => prev.filter(id => id !== storyId));
    }
  };

  if (loading && stories.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Top Stories</h2>
          <p className="mt-1 text-gray-500 text-base sm:text-lg">Freshly scraped from Hacker News</p>
        </div>
        <button
          onClick={handleScrape}
          disabled={isScraping}
          className="flex items-center justify-center gap-2 bg-orange-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg  hover:bg-orange-700 transition duration-200 disabled:opacity-50 shadow-sm text-sm sm:text-base w-full sm:w-auto"
        >
          <RefreshCw size={18} className={isScraping ? 'animate-spin' : ''} />
          {isScraping ? 'Scraping...' : 'Refresh Feed'}
        </button>
      </div>

      <div className="grid gap-6">
        {stories.map(story => (
          <StoryCard
            key={story._id}
            story={story}
            isBookmarked={bookmarks.includes(story._id)}
            onBookmarkToggle={handleBookmarkToggle}
          />
        ))}
      </div>

      {/* Pagination Controls */}
      {stories.length > 0 && (
        <div className="flex justify-center items-center gap-4 py-8">
          <button
            onClick={() => setPage(prev => Math.max(prev - 1, 1))}
            disabled={page === 1 || loading}
            className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 font-medium">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
            disabled={page === totalPages || loading}
            className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {stories.length === 0 && !loading && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-xl">No stories found. Try refreshing the feed!</p>
        </div>
      )}
    </div>
  );
};

export default Home;
