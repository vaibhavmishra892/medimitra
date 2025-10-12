# MongoDB Atlas Setup Instructions

## Your Current IP Address
**45.127.226.68**

## Steps to Fix Atlas Connection

### 1. Whitelist Your IP Address
1. Go to [MongoDB Atlas Dashboard](https://cloud.mongodb.com/)
2. Sign in to your account
3. Select your project
4. Click on "Network Access" in the left sidebar
5. Click "Add IP Address"
6. Choose "Add Current IP Address" or manually enter: `45.127.226.68`
7. Click "Confirm"

### 2. Alternative: Allow All IPs (Less Secure)
If you want to allow all IPs for development:
1. In Network Access, click "Add IP Address"
2. Enter `0.0.0.0/0` in the IP Address field
3. Add a comment like "Allow all IPs for development"
4. Click "Confirm"

### 3. Create .env File
Create a `.env` file in the backend directory with:
```
MONGO_URI=mongodb+srv://abhisingh15dec_db_user:961r3E5pHu6TqaxZ@cluster0.snpmk2q.mongodb.net/medicineDB?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
NODE_ENV=development
```

### 4. Test Connection
After whitelisting your IP, run:
```bash
cd backend
node test-db.js
```

### 5. Start Server
```bash
npm start
```

## Troubleshooting
- If you still get connection errors, wait 2-3 minutes after whitelisting
- Make sure your cluster is running (not paused)
- Check if your database user has proper permissions







