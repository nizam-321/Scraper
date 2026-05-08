const express = require('express');
const router = express.Router();
const { scrapeHackerNews } = require('../controllers/scraperController');

router.post('/', async (req, res) => {
  try {
    const stories = await scrapeHackerNews();
    res.status(200).json({
      success: true,
      message: 'Scraping completed successfully',
      count: stories.length,
      data: stories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Scraping failed',
      error: error.message
    });
  }
});

module.exports = router;
