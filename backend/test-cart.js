require('dotenv').config();
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testCart() {
  try {
    console.log('🧪 Testing Cart Functionality\n');

    // Step 1: Register/Login a test user
    console.log('1️⃣ Logging in as test user...');
    let token;
    
    try {
      const loginResponse = await axios.post(`${API_URL}/auth/login`, {
        email: 'manoj32@gmail.com',
        password: '456321'
      });
      
      token = loginResponse.data.data.token;
      console.log('✅ Logged in successfully');
      console.log(`   User: ${loginResponse.data.data.firstName} ${loginResponse.data.data.lastName}`);
      console.log(`   Token: ${token.substring(0, 20)}...\n`);
    } catch (error) {
      console.log('❌ Login failed:', error.response?.data?.message || error.message);
      return;
    }

    // Step 2: Add item to cart
    console.log('2️⃣ Adding item to cart...');
    try {
      const addResponse = await axios.post(
        `${API_URL}/cart/add`,
        {
          productId: '1',
          title: 'Wireless Noise-Cancelling Headphones',
          price: 6639,
          originalPrice: 12449,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
          category: 'Electronics',
          brand: 'SoundMax',
          quantity: 2
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      
      console.log('✅ Item added to cart');
      console.log(`   Total items: ${addResponse.data.data.totalItems}`);
      console.log(`   Total price: ₹${addResponse.data.data.totalPrice}\n`);
    } catch (error) {
      console.log('❌ Add to cart failed:', error.response?.data?.message || error.message);
      console.log('   Error details:', error.response?.data);
      return;
    }

    // Step 3: Get cart
    console.log('3️⃣ Fetching cart...');
    try {
      const getResponse = await axios.get(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      console.log('✅ Cart fetched successfully');
      console.log(`   Total items: ${getResponse.data.data.totalItems}`);
      console.log(`   Total price: ₹${getResponse.data.data.totalPrice}`);
      console.log(`   Items in cart: ${getResponse.data.data.items.length}\n`);
      
      getResponse.data.data.items.forEach((item, index) => {
        console.log(`   ${index + 1}. ${item.title}`);
        console.log(`      Quantity: ${item.quantity}`);
        console.log(`      Price: ₹${item.price}`);
      });
    } catch (error) {
      console.log('❌ Get cart failed:', error.response?.data?.message || error.message);
    }

    console.log('\n✅ Cart test completed successfully!');
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testCart();
