// Dummy scraper (replace with real scraping logic or API)
const scrapeFlipkart = async (query) => {
  return [
    {
      name: `Flipkart ${query} Product`,
      price: "₹450",
      site: "Flipkart",
      link: "https://flipkart.com",
    },
  ];
};

module.exports = { scrapeFlipkart };
