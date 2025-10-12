import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Testing MongoDB Atlas Connection...');
console.log('📡 Your IP: 45.127.226.68');
console.log('🌐 Cluster: cluster0.etl7prt.mongodb.net');
console.log('👤 User: abhisingh15dec_db_user');
console.log('');

const testConnection = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    console.log('🔗 Connection String:', mongoURI.replace(/:[^:]*@/, ':***@'));
    
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000, // 10 second timeout
    });
    
    console.log('✅ SUCCESS! MongoDB Atlas Connected!');
    console.log(`🏠 Host: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    
    // Test database operations
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📁 Collections: ${collections.length} found`);
    
    await mongoose.disconnect();
    console.log('🎉 Connection test completed successfully!');
    console.log('');
    console.log('✅ Your database is ready! You can now run: npm start');
    
  } catch (error) {
    console.log('❌ CONNECTION FAILED');
    console.log('');
    console.log('🔧 Error Details:');
    console.log(`   ${error.message}`);
    console.log('');
    
    if (error.message.includes('whitelist')) {
      console.log('🚨 IP WHITELIST ISSUE');
      console.log('');
      console.log('📋 To fix this:');
      console.log('1. Go to: https://cloud.mongodb.com/');
      console.log('2. Click "Network Access"');
      console.log('3. Click "Add IP Address"');
      console.log('4. Add: 45.127.226.68');
      console.log('5. Or add: 0.0.0.0/0 (allows all IPs)');
      console.log('6. Wait 1-2 minutes');
      console.log('7. Run this test again');
    } else if (error.message.includes('authentication')) {
      console.log('🔐 AUTHENTICATION ISSUE');
      console.log('');
      console.log('📋 To fix this:');
      console.log('1. Check your username and password');
      console.log('2. Verify database user permissions in Atlas');
      console.log('3. Make sure the user has read/write access');
    } else {
      console.log('💡 GENERAL TROUBLESHOOTING');
      console.log('');
      console.log('📋 Check these:');
      console.log('1. Cluster is running (not paused)');
      console.log('2. Connection string is correct');
      console.log('3. Network access is configured');
    }
    
    process.exit(1);
  }
};

testConnection();







