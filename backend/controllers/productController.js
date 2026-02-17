const Product = require("../models/Product");
const { redisClient } = require("../config/redis"); // make sure you export properly

// ==============================
// CREATE PRODUCT
// ==============================
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    // 🔥 Clear paginated cache after create
    const keys = await redisClient.keys("products:page:*");
    if (keys.length > 0) {
      await redisClient.del(keys);
    }

    return res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// ==============================
// GET SINGLE PRODUCT (WITH CACHE)
// ==============================
exports.getProduct = async (req, res) => {
  const id = req.params.id;

  try {
    const cacheKey = `product:${id}`;

    // 1️⃣ Check Redis
    const cached = await redisClient.get(cacheKey);

    if (cached) {
      return res.status(200).json({
        source: "redis",
        data: JSON.parse(cached),
      });
    }

    // 2️⃣ Fetch from MongoDB
    const product = await Product.findById(id).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // 3️⃣ Store in Redis (TTL 60 sec)
    await redisClient.setEx(cacheKey, 60, JSON.stringify(product));

    return res.status(200).json({
      source: "database",
      data: product,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// ==============================
// UPDATE PRODUCT
// ==============================
exports.updateProduct = async (req, res) => {
  const id = req.params.id;

  try {
    const updated = await Product.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // 🔥 Delete single product cache
    await redisClient.del(`product:${id}`);

    // 🔥 Delete paginated cache
    const keys = await redisClient.keys("products:page:*");
    if (keys.length > 0) {
      await redisClient.del(keys);
    }

    return res.status(200).json({
      success: true,
      data: updated,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// ==============================
// DELETE PRODUCT
// ==============================
exports.deleteProduct = async (req, res) => {
  const id = req.params.id;

  try {
    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // 🔥 Clear caches
    await redisClient.del(`product:${id}`);

    const keys = await redisClient.keys("products:page:*");
    if (keys.length > 0) {
      await redisClient.del(keys);
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// ==============================
// GET ALL PRODUCTS (PAGINATED + CACHE)
// ==============================
exports.getAllProducts = async (req, res) => {
    try {
      const page = Math.max(parseInt(req.query.page) || 1, 1);
      const limit = Math.max(parseInt(req.query.limit) || 1000, 1);
      const skip = (page - 1) * limit;
  
      const cacheKey = `products:page:${page}:limit:${limit}`;
      const cacheTTL = 3600;
  
      const startTime = Date.now();
  
      // 1️⃣ Check Cache
      const cachedData = await redisClient.get(cacheKey);
  
      if (cachedData) {
        const duration = Date.now() - startTime;
  
        return res.json({
          source: "redis ⚡",
          duration: duration + " ms",
          data: JSON.parse(cachedData),
        });
      }
  
      console.log("❌ CACHE MISS — Simulating Heavy DB Work...");
  
      // 🔥 Artificial 15 second delay
      await new Promise(resolve => setTimeout(resolve, 10000));
  
      // 2️⃣ Heavy Mongo Query
      const products = await Product.find()
        .skip(skip)
        .limit(limit)
        .lean();
  
      // 3️⃣ Save to Redis
      await redisClient.setEx(cacheKey, cacheTTL, JSON.stringify(products));
  
      const duration = Date.now() - startTime;
  
      return res.json({
        source: "database 🐢",
        duration: duration + " ms",
        data: products,
      });
  
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
