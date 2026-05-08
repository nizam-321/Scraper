const Story = require('../models/Story');
const User = require('../models/User');

exports.getStories = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const stories = await Story.find()
      .sort({ points: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Story.countDocuments();

    res.status(200).json({
      success: true,
      count: stories.length,
      total,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      },
      data: stories
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStory = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) {
      return res.status(404).json({ success: false, message: 'Story not found' });
    }

    res.status(200).json({ success: true, data: story });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.toggleBookmark = async (req, res) => {
  try {
    const storyId = req.params.id;
    const userId = req.user._id;

    const user = await User.findById(userId);
    const isBookmarked = user.bookmarks.map(id => id.toString()).includes(storyId);

    if (isBookmarked) {
      await User.findByIdAndUpdate(userId, { $pull: { bookmarks: storyId } });
    } else {
      await User.findByIdAndUpdate(userId, { $addToSet: { bookmarks: storyId } });
    }

    res.status(200).json({
      success: true,
      message: isBookmarked ? 'Bookmark removed' : 'Bookmark added',
      isBookmarked: !isBookmarked
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getBookmarks = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'bookmarks',
      options: { sort: { points: -1 } }
    });

    res.status(200).json({
      success: true,
      count: user.bookmarks.length,
      data: user.bookmarks
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
