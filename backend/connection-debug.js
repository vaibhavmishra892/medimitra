import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Detailed Connection Debug');
console.log('============================');

const debugConnection = async () => {
  const mongoURI = process.env.MONGO_URI;
  console.log('📋 Full Connection String:');
  console.log(mongoURI);
  console.log('');
  
  // Try different connection approaches
  console.log('🔄 Testing different connection methods...');
  
  // Method 1: Basic connection
  try {
    console.log('1️⃣ Testing basic connection...');
    const client1 = new MongoClient(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    await client1.connect();
    console.log('✅ Basic connection successful!');
    await client1.close();
  } catch (error) {
    console.log('❌ Basic connection failed:', error.message);
  }
  
  // Method 2: Without database name
  try {
    console.log('2️⃣ Testing without database name...');
    const uriWithoutDB = mongoURI.replace('/medicine-finder', '');
    const client2 = new MongoClient(uriWithoutDB, {
      serverSelectionTimeoutMS: 5000,
    });
    await client2.connect();
    console.log('✅ Connection without DB name successful!');
    await client2.close();
  } catch (error) {
    console.log('❌ Connection without DB name failed:', error.message);
  }
  
  // Method 3: With different options
  try {
    console.log('3️⃣ Testing with different options...');
    const client3 = new MongoClient(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      socketTimeoutMS: 5000,
      maxPoolSize: 1,
    });
    await client3.connect();
    console.log('✅ Connection with options successful!');
    await client3.close();
  } catch (error) {
    console.log('❌ Connection with options failed:', error.message);
  }
  
  // Method 4: Test with different database name
  try {
    console.log('4️⃣ Testing with different database name...');
    const uriWithTestDB = mongoURI.replace('/medicine-finder', '/test');
    const client4 = new MongoClient(uriWithTestDB, {
      serverSelectionTimeoutMS: 5000,
    });
    await client4.connect();
    console.log('✅ Connection with test DB successful!');
    await client4.close();
  } catch (error) {
    console.log('❌ Connection with test DB failed:', error.message);
  }
  
  console.log('');
  console.log('🔧 Troubleshooting suggestions:');
  console.log('1. Check if database user exists in Atlas');
  console.log('2. Verify user has correct permissions');
  console.log('3. Try connecting with MongoDB Compass');
  console.log('4. Check if database name exists');
};

debugConnection();







