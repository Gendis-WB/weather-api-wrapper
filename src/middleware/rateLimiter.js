// File: src/middleware/rateLimiter.js
// Fungsi: Membatasi jumlah request per IP untuk mencegah abuse

const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // Sementara 1 menit untuk testing (produksi: 15 * 60 * 1000)
  max: 100, // Sementara maksimal 5 request untuk testing (produksi: 100)
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return res.status(429).json({
      error: true,
      message: "Terlalu banyak permintaan dari IP ini. Silakan coba lagi setelah 15 menit."
    });
  }
});

module.exports = limiter;