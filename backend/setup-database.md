# Database Setup Instructions

## Prerequisites
1. Install MongoDB locally or use MongoDB Atlas
2. Make sure MongoDB is running

## Local MongoDB Setup
1. Download and install MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - macOS: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

## Environment Variables
Create a `.env` file in the backend directory with:
```
MONGO_URI=mongodb://localhost:27017/medicine-finder
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## Testing the Connection
1. Start the server: `npm start`
2. You should see: "MongoDB Connected: localhost"
3. Test the API: `curl http://localhost:5000`

## MongoDB Atlas Setup (Alternative)
If you prefer to use MongoDB Atlas:
1. Create a free account at https://www.mongodb.com/atlas
2. Create a new cluster
3. Get your connection string
4. Update MONGO_URI in .env file with your Atlas connection string
5. Whitelist your IP address in Atlas security settings







