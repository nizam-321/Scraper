const axios = require('axios');
const cheerio = require('cheerio');
const Story = require('../models/Story');

const scrapeHackerNews = async () => {
  try {
    const { data } = await axios.get('https://news.ycombinator.com/');
    const $ = cheerio.load(data);
    const stories = [];

    $('.athing').slice(0, 10).each((index, element) => {
      const id = $(element).attr('id');
      const titleElement = $(element).find('.titleline > a');
      const title = titleElement.text();
      const url = titleElement.attr('href');
      
      const subtext = $(element).next();
      const pointsText = subtext.find('.score').text();
      const points = parseInt(pointsText.replace(' points', '')) || 0;
      const author = subtext.find('.hnuser').text() || 'N/A';
      const postedAt = subtext.find('.age').attr('title') || subtext.find('.age').text();

      stories.push({
        title,
        url,
        points,
        author,
        postedAt,
        hnId: id
      });
    });

    // Save or Update stories in MongoDB
    for (const storyData of stories) {
      await Story.findOneAndUpdate(
        { hnId: storyData.hnId },
        storyData,
        { upsert: true, returnDocument: 'after' }
      );
    }

    console.log(`Successfully scraped ${stories.length} stories.`);
    return stories;
  } catch (error) {
    console.error('Scraping failed:', error.message);
    throw error;
  }
};

module.exports = { scrapeHackerNews };
