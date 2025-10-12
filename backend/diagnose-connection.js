import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 MongoDB Atlas Connection Diagnostics');
console.log('=====================================');
console.log('');

const diagnoseConnection = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    console.log('📋 Connection Details:');
    console.log(`   URI: ${mongoURI.replace(/:[^:]*@/, ':***@')}`);
    console.log(`   IP: 45.127.226.68 (whitelisted)`);
    console.log(`   Cluster: cluster0.etl7prt.mongodb.net`);
    console.log(`   User: abhisingh15dec_db_user`);
    console.log('');

    console.log('🔄 Attempting connection with detailed error handling...');
    
    // Try connection with more detailed options
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 30000, // 30 second timeout
      socketTimeoutMS: 45000, // 45 second timeout
      connectTimeoutMS: 30000, // 30 second timeout
      maxPoolSize: 10,
      minPoolSize: 1,
    });
    
    console.log('✅ SUCCESS! Connected to MongoDB Atlas!');
    console.log(`🏠 Host: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`🔗 Ready State: ${conn.connection.readyState}`);
    
    // Test basic operations
    console.log('');
    console.log('🧪 Testing database operations...');
    
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📁 Collections found: ${collections.length}`);
    
    if (collections.length > 0) {
      console.log('   Collections:', collections.map(c => c.name).join(', '));
    }
    
    // Test write operation
    const testCollection = mongoose.connection.db.collection('connection_test');
    await testCollection.insertOne({ test: true, timestamp: new Date() });
    console.log('✅ Write test successful');
    
    await testCollection.deleteOne({ test: true });
    console.log('✅ Delete test successful');
    
    await mongoose.disconnect();
    console.log('');
    console.log('🎉 All tests passed! Your database is fully functional!');
    
  } catch (error) {
    console.log('❌ CONNECTION FAILED');
    console.log('');
    console.log('🔍 Error Analysis:');
    console.log(`   Error Type: ${error.name}`);
    console.log(`   Error Code: ${error.code || 'N/A'}`);
    console.log(`   Error Message: ${error.message}`);
    console.log('');
    
    // Detailed error analysis
    if (error.message.includes('whitelist') || error.message.includes('IP')) {
      console.log('🚨 IP WHITELIST ISSUE');
      console.log('   Even though your IP appears whitelisted, try:');
      console.log('   1. Remove and re-add your IP address');
      console.log('   2. Wait 5-10 minutes for changes to propagate');
      console.log('   3. Try adding 0.0.0.0/0 temporarily');
    } else if (error.message.includes('authentication') || error.message.includes('auth')) {
      console.log('🔐 AUTHENTICATION ISSUE');
      console.log('   Check these in MongoDB Atlas:');
      console.log('   1. Database user exists: abhisingh15dec_db_user');
      console.log('   2. User has correct password: 1234daal');
      console.log('   3. User has proper permissions (read/write)');
      console.log('   4. User is assigned to the correct database');
    } else if (error.message.includes('timeout') || error.message.includes('ECONNREFUSED')) {
      console.log('⏱️ NETWORK/TIMEOUT ISSUE');
      console.log('   Possible causes:');
      console.log('   1. Cluster is paused or not running');
      console.log('   2. Network firewall blocking connection');
      console.log('   3. DNS resolution issues');
      console.log('   4. Connection string format issues');
    } else if (error.message.includes('cluster') || error.message.includes('server')) {
      console.log('🌐 CLUSTER ISSUE');
      console.log('   Check these:');
      console.log('   1. Cluster is running (not paused)');
      console.log('   2. Cluster name is correct: cluster0.etl7prt');
      console.log('   3. Connection string format is correct');
    } else {
      console.log('💡 GENERAL TROUBLESHOOTING');
      console.log('   Try these steps:');
      console.log('   1. Verify cluster is running in Atlas dashboard');
      console.log('   2. Check database user permissions');
      console.log('   3. Try connecting with MongoDB Compass first');
      console.log('   4. Check if your organization has network restrictions');
    }
    
    console.log('');
    console.log('🔧 Next Steps:');
    console.log('1. Go to MongoDB Atlas Dashboard');
    console.log('2. Check cluster status (should be running)');
    console.log('3. Verify database user exists and has permissions');
    console.log('4. Try connecting with MongoDB Compass to test');
    
    process.exit(1);
  }
};

diagnoseConnection();







