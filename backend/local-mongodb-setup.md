# Local MongoDB Setup (Alternative)

## If Atlas continues to have connectivity issues, use local MongoDB:

### 1. Install MongoDB Locally
- Download from: https://www.mongodb.com/try/download/community
- Install MongoDB Community Server
- Start MongoDB service

### 2. Update .env File
```
MONGO_URI=mongodb://localhost:27017/medicine-finder
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 3. Test Local Connection
```bash
cd backend
node test-local.js
```

### 4. Start Server
```bash
npm start
```

## Benefits of Local MongoDB:
- No network connectivity issues
- Faster development
- No external dependencies
- Full control over database







