import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import StoryCard from '../components/StoryCard';
import { Bookmark } from 'lucide-react';

const Bookmarks = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/stories/bookmarks');
      setStories(data.data);
    } catch (error) {
      console.error('Error fetching bookmarks:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookmarks();
  }, [fetchBookmarks]);

  const handleBookmarkToggle = (storyId, isBookmarked) => {
    if (!isBookmarked) {
      setStories(prev => prev.filter(story => story._id !== storyId));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Bookmark size={32} className="text-orange-600" fill="currentColor" />
          Your Bookmarks
        </h2>
        <p className="mt-1 text-gray-500 text-lg">Your saved stories from Hacker News</p>
      </div>

      <div className="grid gap-6">
        {stories.map(story => (
          <StoryCard
            key={story._id}
            story={story}
            isBookmarked={true}
            onBookmarkToggle={handleBookmarkToggle}
          />
        ))}
      </div>

      {stories.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <Bookmark size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-xl font-medium">No bookmarks yet.</p>
          <p className="text-gray-400">Stories you bookmark will appear here.</p>
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
