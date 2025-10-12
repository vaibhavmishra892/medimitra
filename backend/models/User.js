import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// User ka schema (blueprint) define karna
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

// User ko save karne se 'pehle' password ko hash (encrypt) karna
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// YEH FUNCTION MISSING HAI AAPKE CODE MEIN
// Ye function input password ko database ke hashed password se compare karega
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Model ko export karna
const User = mongoose.model('User', userSchema);
export default User;
