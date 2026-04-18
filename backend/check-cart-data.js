require('dotenv').config();
const mongoose = require('mongoose');
const Cart = require('./models/Cart');
const User = require('./models/User');

const checkCartData = async () => {
  try {
    console.log('🔍 Connecting to MongoDB...\n');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    // Get all users
    const users = await User.find().select('firstName lastName email');
    console.log(`📊 Total Users: ${users.length}\n`);
    
    if (users.length > 0) {
      console.log('👥 Users in database:');
      users.forEach((user, index) => {
        console.log(`   ${index + 1}. ${user.firstName} ${user.lastName} (${user.email}) - ID: ${user._id}`);
      });
      console.log('\n');
    }

    // Get all carts
    const carts = await Cart.find().populate('userId', 'firstName lastName email');
    console.log(`🛒 Total Carts: ${carts.length}\n`);

    if (carts.length > 0) {
      console.log('📦 Cart Details:\n');
      carts.forEach((cart, index) => {
        console.log(`   Cart ${index + 1}:`);
        console.log(`   User: ${cart.userId?.firstName} ${cart.userId?.lastName} (${cart.userId?.email})`);
        console.log(`   Items: ${cart.items.length}`);
        console.log(`   Total Items: ${cart.totalItems}`);
        console.log(`   Total Price: ₹${cart.totalPrice}`);
        console.log(`   Last Updated: ${cart.updatedAt}`);
        
        if (cart.items.length > 0) {
          console.log(`   Products in cart:`);
          cart.items.forEach((item, i) => {
            console.log(`      ${i + 1}. ${item.title} - Qty: ${item.quantity} - Price: ₹${item.price}`);
          });
        }
        console.log('\n');
      });
    } else {
      console.log('   No carts found in database.\n');
    }

    await mongoose.connection.close();
    console.log('✅ Database connection closed');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

checkCartData();
