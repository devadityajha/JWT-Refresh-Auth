const mongoose = require("mongoose");

const refreshSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId, // humne bss define kiya hia ki idhar bhi id hi rahega ye nhi ki same user ka id rahega, vo hum login function mein krenge
      ref: "User",
      required: true,
      index: true,
    },
    // Store only HASH of refresh token (plaintext kabhi nahi)
    tokenHash: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // For token rotation chain (optional)
    parentId: {
      // for token rotation
      //very important
      type: mongoose.Schema.Types.ObjectId,
      ref: "RefreshSession",
      default: null,
      index: true,
    },
    // Soft metadata to detect suspicious activity
    ip: { type: String }, //  agar tune delhi se login kiya aur 10 min baad US se login show ho ra ho to aount hacked, ye key turant block kr dega uss user ko
    userAgent: { type: String },

    // Lifecycle
    createdAt: { type: Date, default: Date.now },
    // If revoked → set date here (null = active)
    revokedAt: { type: Date, default: null },

    // Absolute expiry for this session (e.g., now + 7d)
    expiresAt: { type: Date, required: true, index: true },
  },
  { versionKey: false }
);

// Auto-delete expired sessions when expiresAt < now
refreshSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("RefreshSession", refreshSessionSchema);

// // SINGLE DEVICE LOGIN
// app.post('/login', async (req, res) => {
//   const user = await User.findOne({ email: req.body.email });

//   // Previous login ko replace kar dete hain
//   const refreshToken = generateToken();

//   user.refreshToken = refreshToken;  // ← Old token overwrite ho gaya
//   user.isLoggedIn = true;
//   await user.save();

//   res.cookie('refreshToken', refreshToken);
// });

// // SINGLE DEVICE LOGIN VS MULTI DEVICE LOGIN

// // Single Device Problem:
// // Day 1: Laptop se login
// user.refreshToken = "laptop_token_abc";  // Stored

// // Day 2: Phone se login
// user.refreshToken = "phone_token_xyz";   // ← laptop_token_abc LOST!

// // Day 3: Laptop se refresh try
// const oldToken = "laptop_token_abc";  // Cookie mein stored
// const userToken = user.refreshToken;  // "phone_token_xyz"

// if (oldToken !== userToken) {
//   // ❌ Invalid token - Laptop automatically logged out!
// }
// // Result: Laptop se logout ho gaya when phone se login kiya!

// /////////////////////////////////////////////////////////

// // Multi Device Login System (Modern Approach)
// // User schema - basic info only
// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   password: String
//   // No refreshToken field!
// });

// // RefreshSession schema - separate table
// const refreshSessionSchema = new mongoose.Schema({
//   userId: { type: ObjectId, ref: "User" },
//   tokenHash: String,
//   userAgent: String,  // ← Device identifier
//   ip: String,
//   parentId: ObjectId,
//   createdAt: Date,
//   revokedAt: Date
// });

// // Multi Device Login Code:
// app.post('/login', async (req, res) => {
//   const user = await User.findOne({ email: req.body.email });

//   // NEW session create (old sessions unaffected)
//   const refreshToken = generateToken();

//   await RefreshSession.create({
//     userId: user._id,
//     tokenHash: hash(refreshToken),
//     userAgent: req.get('User-Agent'),  // Device info
//     ip: req.ip,
//     parentId: null,
//     createdAt: new Date()
//   });

//   res.cookie('refreshToken', refreshToken);
//   // Previous device sessions remain ACTIVE!
// });
