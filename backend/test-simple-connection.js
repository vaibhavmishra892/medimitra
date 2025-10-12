import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Testing Simple Connection');
console.log('============================');

const testSimpleConnection = async () => {
  // Try the basic connection string without database name
  const basicURI = 'mongodb+srv://abhisingh15dec_db_user:1234daal@cluster0.etl7prt.mongodb.net/';
  
  console.log('📋 Testing basic connection string:');
  console.log(basicURI.replace(/:[^:]*@/, ':***@'));
  console.log('');

  try {
    console.log('🔄 Connecting...');
    const client = new MongoClient(basicURI, {
      serverSelectionTimeoutMS: 15000, // 15 second timeout
    });
    
    await client.connect();
    console.log('✅ Connected successfully!');
    
    // List databases
    const adminDb = client.db().admin();
    const dbs = await adminDb.listDatabases();
    console.log('📊 Available databases:');
    dbs.databases.forEach(db => {
      console.log(`   - ${db.name}`);
    });
    
    await client.close();
    console.log('🎉 Connection test successful!');
    
  } catch (error) {
    console.log('❌ Connection failed');
    console.log('Error:', error.message);
    console.log('');
    
    if (error.message.includes('authentication')) {
      console.log('🔐 Authentication issue - check:');
      console.log('1. Username: abhisingh15dec_db_user');
      console.log('2. Password: 1234daal');
      console.log('3. User permissions in Atlas');
    } else if (error.message.includes('timeout')) {
      console.log('⏱️ Timeout issue - possible causes:');
      console.log('1. Network connectivity issues');
      console.log('2. Firewall blocking connection');
      console.log('3. DNS resolution problems');
      console.log('4. Cluster not fully started');
    }
  }
};

testSimpleConnection();







