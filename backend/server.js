import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary mock database (in-memory) instead of MongoDB, to simplify setup for the user initially
// but structured so it can be easily replaced by MongoDB.
const products = [
  { id: '1', name: 'Organic Tomatoes', price: 40, image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80', category: 'Vegetables', description: 'Fresh, juicy organic tomatoes.' },
  { id: '2', name: 'Fresh Spinach', price: 30, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80', category: 'Leafy Greens', description: 'Rich in iron and vitamins.' },
  { id: '3', name: 'Crunchy Carrots', price: 50, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80', category: 'Root Vegetables', description: 'Sweet and crunchy carrots, perfect for snacking.' },
  { id: '4', name: 'Bell Peppers', price: 80, image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=800&q=80', category: 'Vegetables', description: 'Colorful and vibrant bell peppers.' },
  { id: '5', name: 'Broccoli Heads', price: 120, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=800&q=80', category: 'Cruciferous', description: 'Nutrient-dense fresh broccoli.' },
  { id: '6', name: 'Red Onions', price: 45, image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?auto=format&fit=crop&w=800&q=80', category: 'Root Vegetables', description: 'Flavorful red onions for cooking.' },
  { id: '7', name: 'Potatoes', price: 35, image: 'https://images.unsplash.com/photo-1518977672816-c869842cce4a?auto=format&fit=crop&w=800&q=80', category: 'Root Vegetables', description: 'Versatile and hearty potatoes.' },
  { id: '8', name: 'Cabbage', price: 40, image: 'https://images.unsplash.com/photo-1598030146059-1e34ff622c83?auto=format&fit=crop&w=800&q=80', category: 'Cruciferous', description: 'Crisp green cabbage.' },
  { id: '9', name: 'Cauliflower', price: 60, image: 'https://images.unsplash.com/photo-1568585449557-047f3b8f108e?auto=format&fit=crop&w=800&q=80', category: 'Cruciferous', description: 'Fresh, white cauliflower heads.' },
  { id: '10', name: 'Eggplant (Brinjal)', price: 50, image: 'https://images.unsplash.com/photo-1614088914652-3d7ec10db7fa?auto=format&fit=crop&w=800&q=80', category: 'Vegetables', description: 'Glossy purple eggplants.' },
  { id: '11', name: 'Green Peas', price: 90, image: 'https://images.unsplash.com/photo-1592394533824-9440e5d68530?auto=format&fit=crop&w=800&q=80', category: 'Legumes', description: 'Sweet and tender green peas.' },
  { id: '12', name: 'Ladies Finger (Okra)', price: 40, image: 'https://images.unsplash.com/photo-1600868124036-77884d673dd3?auto=format&fit=crop&w=800&q=80', category: 'Vegetables', description: 'Fresh tender okra.' },
  { id: '13', name: 'Bitter Gourd (Karela)', price: 55, image: 'https://images.unsplash.com/photo-1611116035987-a2f00889bbbb?auto=format&fit=crop&w=800&q=80', category: 'Vegetables', description: 'Healthy and fresh bitter gourd.' },
  { id: '14', name: 'Bottle Gourd (Lauki)', price: 30, image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=800&q=80', category: 'Vegetables', description: 'Hydrating and nutritious bottle gourd.' },
  { id: '15', name: 'Green Chillies', price: 60, image: 'https://images.unsplash.com/photo-1588015383921-97ba72b78a9c?auto=format&fit=crop&w=800&q=80', category: 'Spices/Herbs', description: 'Spicy fresh green chillies.' },
  { id: '16', name: 'Coriander Leaves (Dhania)', price: 20, image: 'https://images.unsplash.com/photo-1588863673562-b9cf6d4ee21e?auto=format&fit=crop&w=800&q=80', category: 'Herbs', description: 'Aromatic fresh coriander leaves.' },
  { id: '17', name: 'Mint Leaves (Pudina)', price: 20, image: 'https://images.unsplash.com/photo-1600077864388-75fa4fb2dc4f?auto=format&fit=crop&w=800&q=80', category: 'Herbs', description: 'Refreshing mint leaves.' },
  { id: '18', name: 'Garlic', price: 150, image: 'https://images.unsplash.com/photo-1540148426940-02df55ec8965?auto=format&fit=crop&w=800&q=80', category: 'Root Vegetables', description: 'Pungent and flavorful garlic bulbs.' },
  { id: '19', name: 'Ginger', price: 120, image: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&w=800&q=80', category: 'Root Vegetables', description: 'Fresh aromatic ginger root.' },
  { id: '20', name: 'Lemon', price: 80, image: 'https://images.unsplash.com/photo-1590502593747-42a996111139?auto=format&fit=crop&w=800&q=80', category: 'Fruits/Vegetables', description: 'Juicy and sour lemons.' },
];

// Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// Mock Checkout Endpoint
app.post('/api/checkout', (req, res) => {
  const { items, totalAmount } = req.body;
  // In a real app, this would integrate with Stripe and create an order in the database.
  console.log(`Processing order for ${items.length} items. Total: ₹${totalAmount}`);
  
  // Simulate payment processing delay
  setTimeout(() => {
    res.status(200).json({ 
      success: true, 
      message: 'Payment processed successfully!',
      orderId: 'ORD-' + Math.floor(Math.random() * 1000000)
    });
  }, 1500);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
