import { MongoClient } from 'mongodb';

console.log('🔍 Final Connection Test');
console.log('=========================');

const finalTest = async () => {
  // Try with the exact connection string from Atlas
  const connectionString = 'mongodb+srv://abhisingh15dec_db_user:1234daal@cluster0.etl7prt.mongodb.net/?retryWrites=true&w=majority';
  
  console.log('📋 Testing with Atlas connection string:');
  console.log(connectionString.replace(/:[^:]*@/, ':***@'));
  console.log('');

  try {
    console.log('🔄 Attempting connection...');
    
    const client = new MongoClient(connectionString, {
      serverSelectionTimeoutMS: 20000,
      connectTimeoutMS: 20000,
      socketTimeoutMS: 20000,
    });
    
    await client.connect();
    console.log('✅ SUCCESS! Connected to MongoDB Atlas!');
    
    // Test database operations
    const db = client.db('medicine-finder');
    console.log('📊 Connected to database: medicine-finder');
    
    // List collections
    const collections = await db.listCollections().toArray();
    console.log(`📁 Collections: ${collections.length}`);
    
    // Test write operation
    const testCollection = db.collection('test');
    await testCollection.insertOne({ test: true, timestamp: new Date() });
    console.log('✅ Write test successful');
    
    await testCollection.deleteOne({ test: true });
    console.log('✅ Delete test successful');
    
    await client.close();
    console.log('');
    console.log('🎉 ALL TESTS PASSED!');
    console.log('✅ Your MongoDB Atlas connection is working perfectly!');
    console.log('✅ You can now run: npm start');
    
  } catch (error) {
    console.log('❌ Connection still failing');
    console.log('Error:', error.message);
    console.log('');
    
    console.log('🔧 Possible solutions:');
    console.log('1. Check if your internet connection is stable');
    console.log('2. Try connecting from a different network');
    console.log('3. Check if your organization has firewall restrictions');
    console.log('4. Verify the cluster is actually running (not just showing as active)');
    console.log('5. Try creating a new database user with different credentials');
    console.log('');
    console.log('💡 Alternative: Use MongoDB Compass to test the connection');
    console.log('   Download: https://www.mongodb.com/products/compass');
    console.log('   Use connection string: mongodb+srv://abhisingh15dec_db_user:1234daal@cluster0.etl7prt.mongodb.net/');
  }
};

finalTest();







