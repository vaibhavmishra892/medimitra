import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Simple MongoDB Connection Test');
console.log('==================================');

const testConnection = async () => {
  const mongoURI = process.env.MONGO_URI;
  console.log('📋 Testing connection to:', mongoURI.replace(/:[^:]*@/, ':***@'));
  console.log('');

  try {
    console.log('🔄 Connecting...');
    const client = new MongoClient(mongoURI, {
      serverSelectionTimeoutMS: 10000,
    });
    
    await client.connect();
    console.log('✅ Connected successfully!');
    
    // Test database access
    const db = client.db();
    console.log('📊 Database name:', db.databaseName);
    
    // List collections
    const collections = await db.listCollections().toArray();
    console.log('📁 Collections:', collections.length);
    
    await client.close();
    console.log('🎉 Connection test completed successfully!');
    
  } catch (error) {
    console.log('❌ Connection failed');
    console.log('Error:', error.message);
    console.log('');
    
    if (error.message.includes('whitelist')) {
      console.log('🔧 Even though IP is whitelisted, try:');
      console.log('1. Check if cluster is running (not paused)');
      console.log('2. Verify database user exists in Atlas');
      console.log('3. Check user permissions');
      console.log('4. Try removing and re-adding IP address');
    }
  }
};

testConnection();







