import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Please use valid email"]
  },
  age: {
    type: Number,
    min: 0,
    max: 120
  },
  hobbies: [{
    type: String
  }],
  bio: {
    type: String
  },
  userId: {
    type: String,
    unique: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});


// 🟢 INDEXES (VERY IMPORTANT)

// Single field index
userSchema.index({ name: 1 });

// Compound index
userSchema.index({ email: 1, age: 1 });

// Multikey index (automatic for arrays, but explicitly)
userSchema.index({ hobbies: 1 });

// Text index
userSchema.index({ bio: "text" });

// Hashed index
userSchema.index({ userId: "hashed" });

// TTL index (documents expire after time)
userSchema.index({ createdAt: 1 }, { expireAfterSeconds: 3600 });

export default mongoose.model("User", userSchema);