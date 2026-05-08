import React from 'react';
import { Bookmark, ExternalLink, User, Clock, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import api from '../utils/api';

const StoryCard = ({ story, isBookmarked, onBookmarkToggle }) => {
  const { user } = useAuth();

  const formatTime = (timeStr) => {
    try {
      const cleanTimeStr = timeStr.split(' ')[0];
      const date = new Date(cleanTimeStr);
      
      if (isNaN(date.getTime())) return timeStr;

      const formattedDate = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }).format(date);

      const formattedTime = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(date);

      // Replace space with non-breaking space to keep time parts together
      const timeWithNoBreak = formattedTime.replace(/\s/g, '\u00A0');
      
      return `${formattedDate}, ${timeWithNoBreak}`;
    } catch (e) {
      return timeStr;
    }
  };

  const handleBookmark = async () => {
    if (!user) {
      toast.error('Please login to bookmark stories', {
        id: 'auth-error', // Unique ID prevents multiple toasts
        duration: 3000,
        icon: '🔒',
      });
      return;
    }

    try {
      const { data } = await api.post(`/stories/${story._id}/bookmark`);
      onBookmarkToggle(story._id, data.isBookmarked);
      
      if (data.isBookmarked) {
        toast.success('Added to bookmarks!', { id: `bookmark-${story._id}` });
      } else {
        toast.success('Removed from bookmarks', { id: `bookmark-${story._id}` });
      }
    } catch (error) {
      toast.error('Failed to update bookmark', { id: 'api-error' });
      console.error('Failed to toggle bookmark:', error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-900 flex-1 leading-tight">
          <a 
            href={story.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-orange-600 transition-colors flex items-center gap-2"
          >
            {story.title}
            <ExternalLink size={16} className="text-gray-400" />
          </a>
        </h3>
        <button
          onClick={handleBookmark}
          className={`ml-4 p-2 rounded-full transition-colors ${
            isBookmarked 
              ? 'bg-orange-100 text-orange-600' 
              : 'bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600'
          }`}
          title={isBookmarked ? 'Remove Bookmark' : 'Add Bookmark'}
        >
          <Bookmark size={20} fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-y-3 gap-x-4 text-sm text-gray-500">
        <div className="flex items-center gap-1.5 shrink-0">
          <Star size={16} className="text-yellow-500" />
          <span className="font-semibold text-gray-700">{story.points} points</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <User size={16} />
          <span>{story.author}</span>
        </div>
        <div className="flex items-center gap-1.5 sm:ml-auto shrink-0 whitespace-nowrap">
          <Clock size={16} />
          <span>{formatTime(story.postedAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;
