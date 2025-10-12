import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    // Use environment variable or fallback to local
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/medicine-finder';
    
    console.log('Connecting to MongoDB...');
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    
    if (error.message.includes('whitelist')) {
      console.log('\n🔧 Atlas Connection Issue:');
      console.log('1. Go to MongoDB Atlas Dashboard');
      console.log('2. Navigate to Network Access');
      console.log('3. Add your current IP: 45.127.226.68');
      console.log('4. Or add 0.0.0.0/0 for all IPs (less secure)');
    } else if (error.message.includes('authentication')) {
      console.log('\n🔐 Authentication Issue:');
      console.log('1. Check your database username and password');
      console.log('2. Verify database user permissions in Atlas');
    } else {
      console.log('\n💡 General Troubleshooting:');
      console.log('1. Check your connection string');
      console.log('2. Ensure your cluster is running');
      console.log('3. Verify network access settings');
    }
    
    process.exit(1);
  }
};

export default connectDB;