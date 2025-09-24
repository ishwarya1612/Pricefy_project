// Dummy scraper (replace with real scraping logic or API)
const scrapeAmazon = async (query) => {
  return [
    {
      name: `Amazon ${query} Product`,
      price: "₹500",
      site: "Amazon",
      link: "https://amazon.in",
    },
  ];
};

module.exports = { scrapeAmazon };
