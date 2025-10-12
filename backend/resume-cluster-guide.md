# 🚨 MongoDB Atlas Cluster is Paused - Resume Guide

## **The Problem**
Your cluster `cluster0.etl7prt` is **PAUSED**, which is why you're getting "Server selection timed out" errors.

## **Why This Happens**
- Free MongoDB Atlas clusters automatically pause after 1 hour of inactivity
- This saves resources and costs
- You need to manually resume them

## **🔧 How to Resume Your Cluster**

### **Step 1: Access Atlas Dashboard**
1. Go to: https://cloud.mongodb.com/
2. Sign in with your account
3. Select your project (MedicineFinderProject)

### **Step 2: Find Your Cluster**
1. Look for cluster: `cluster0.etl7prt`
2. You'll see it shows **"Paused"** status
3. It might be grayed out or show a pause icon

### **Step 3: Resume the Cluster**
1. **Click on the cluster name** (cluster0.etl7prt)
2. Look for a **"Resume"** or **"Start"** button
3. Click it and confirm
4. **Wait 2-3 minutes** for it to fully start

### **Step 4: Verify It's Running**
- Status should change to **"Running"**
- You might see a green indicator
- The cluster should show as active

## **🧪 Test After Resuming**
Once the cluster is running, test the connection:

```bash
cd backend
node simple-test.js
```

If successful, you should see:
```
✅ Connected successfully!
📊 Database name: medicine-finder
📁 Collections: 0
🎉 Connection test completed successfully!
```

## **🚀 Start Your Server**
After the connection test passes:

```bash
npm start
```

## **💡 Pro Tips**
1. **Keep cluster running**: Use it regularly to prevent auto-pause
2. **Monitor usage**: Check Atlas dashboard for cluster status
3. **Set up alerts**: Configure notifications for cluster status changes

## **🆘 If You Can't Find the Resume Button**
1. Make sure you're in the correct project
2. Check if you have the right permissions
3. Try refreshing the page
4. Look for any "Actions" or "Manage" buttons near the cluster







