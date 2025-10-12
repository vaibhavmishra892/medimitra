import fs from 'fs';
import path from 'path';

const envContent = `MONGO_URI=mongodb+srv://abhisingh15dec_db_user:123daal@cluster0.etl7prt.mongodb.net/medicine-finder?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
NODE_ENV=development`;

const envPath = path.join(process.cwd(), '.env');

try {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('📝 Environment variables set:');
  console.log('   - MONGO_URI: MongoDB Atlas connection string');
  console.log('   - PORT: 5000');
  console.log('   - JWT_SECRET: Set for authentication');
  console.log('   - NODE_ENV: development');
  console.log('\n🔧 Next steps:');
  console.log('1. Go to MongoDB Atlas Dashboard');
  console.log('2. Navigate to Network Access');
  console.log('3. Add your current IP: 45.127.226.68');
  console.log('4. Or add 0.0.0.0/0 for all IPs (less secure)');
  console.log('5. Run: npm start');
} catch (error) {
  console.error('❌ Error creating .env file:', error.message);
  console.log('\n📝 Manual setup:');
  console.log('Create a .env file in the backend directory with:');
  console.log(envContent);
}
