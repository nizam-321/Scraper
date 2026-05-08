import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import StoryCard from '../components/StoryCard';
import { RefreshCw } from 'lucide-react';

const Home = () => {
  const [stories, setStories] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isScraping, setIsScraping] = useState(false);
  const { user } = useAuth();

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data: storiesData } = await api.get('/stories');
      setStories(storiesData.data);

      if (user) {
        const { data: bookmarksData } = await api.get('/stories/bookmarks');
        setBookmarks(bookmarksData.data.map(b => b._id));
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleScrape = async () => {
    try {
      setIsScraping(true);
      await api.post('/scrape');
      await fetchData();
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
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900">Top Stories</h2>
          <p className="mt-1 text-gray-500 text-lg">Freshly scraped from Hacker News</p>
        </div>
        <button
          onClick={handleScrape}
          disabled={isScraping}
          className="flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition duration-200 disabled:opacity-50 shadow-sm"
        >
          <RefreshCw size={20} className={isScraping ? 'animate-spin' : ''} />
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

      {stories.length === 0 && !loading && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-xl">No stories found. Try refreshing the feed!</p>
        </div>
      )}
    </div>
  );
};

export default Home;
