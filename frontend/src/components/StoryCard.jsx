import React from 'react';
import { Bookmark, ExternalLink, User, Clock, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const StoryCard = ({ story, isBookmarked, onBookmarkToggle }) => {
  const { user } = useAuth();

  const formatTime = (timeStr) => {
    try {
      // timeStr might be "2026-05-06T15:44:13" or similar
      const date = new Date(timeStr);
      if (isNaN(date.getTime())) return timeStr; // Return original if invalid

      return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (e) {
      return timeStr;
    }
  };

  const handleBookmark = async () => {
    if (!user) {
      alert('Please login to bookmark stories');
      return;
    }

    try {
      const { data } = await api.post(`/stories/${story._id}/bookmark`);
      onBookmarkToggle(story._id, data.isBookmarked);
    } catch (error) {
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

      <div className="grid grid-cols-2 md:flex md:items-center gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-1.5">
          <Star size={16} className="text-yellow-500" />
          <span className="font-semibold text-gray-700">{story.points} points</span>
        </div>
        <div className="flex items-center gap-1.5">
          <User size={16} />
          <span>{story.author}</span>
        </div>
        <div className="flex items-center gap-1.5 md:ml-auto">
          <Clock size={16} />
          <span>{formatTime(story.postedAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;
