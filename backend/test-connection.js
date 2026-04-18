const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const testConnection = async () => {
  console.log('🔍 Testing MongoDB Connection...\n');
  console.log('Connection String:', process.env.MONGO_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'));
  console.log('');

  try {
    console.log('⏳ Connecting to MongoDB...');
    
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log('✅ MongoDB Connected Successfully!');
    console.log('');
    console.log('📊 Connection Details:');
    console.log('   Host:', conn.connection.host);
    console.log('   Database:', conn.connection.name);
    console.log('   Port:', conn.connection.port);
    console.log('   Ready State:', conn.connection.readyState === 1 ? 'Connected' : 'Not Connected');
    console.log('');
    console.log('🎉 Your MongoDB is ready to use!');
    console.log('');
    console.log('Next steps:');
    console.log('1. Start your backend server: npm run dev');
    console.log('2. Test the API endpoints');
    console.log('3. Register a test user');
    
    // Close connection
    await mongoose.connection.close();
    console.log('');
    console.log('Connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB Connection Failed!');
    console.error('');
    console.error('Error:', error.message);
    console.error('');
    console.error('Troubleshooting:');
    
    if (error.message.includes('ECONNREFUSED')) {
      console.error('1. Make sure MongoDB is running');
      console.error('   Windows: net start MongoDB');
      console.error('   macOS: brew services start mongodb-community');
      console.error('   Linux: sudo systemctl start mongod');
    } else if (error.message.includes('Authentication failed')) {
      console.error('1. Check your username and password in .env');
      console.error('2. Verify database user permissions');
    } else if (error.message.includes('getaddrinfo')) {
      console.error('1. Check your internet connection (for Atlas)');
      console.error('2. Verify connection string in .env');
      console.error('3. Check if IP is whitelisted (for Atlas)');
    } else {
      console.error('1. Check MONGO_URI in .env file');
      console.error('2. Verify MongoDB is installed and running');
      console.error('3. See MONGODB_SETUP.md for detailed instructions');
    }
    
    process.exit(1);
  }
};

testConnection();
