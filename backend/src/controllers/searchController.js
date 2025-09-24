const Product = require("../models/productModel");
const { scrapeAmazon } = require("../services/amazonScraper");
const { scrapeFlipkart } = require("../services/flipkartScraper");

const searchProducts = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) {
      return res.status(400).json({ message: "Query parameter is required" });
    }

    // scrape data
    const amazonData = await scrapeAmazon(query);
    const flipkartData = await scrapeFlipkart(query);

    // merge all products
    const products = [...amazonData, ...flipkartData];

    // save to DB (optional)
    await Product.insertMany(products);

    res.json(products);
  } catch (err) {
    console.error("❌ Error in searchProducts:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { searchProducts };
