const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Category = require('./models/Category');
const Service = require('./models/Service');
const Request = require('./models/Request');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart-skill-swap');
    console.log('MongoDB Connected for Seeding');

    // Clear existing collections safely
    await User.deleteMany();
    await Category.deleteMany();
    await Service.deleteMany();
    await Request.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashPassword = async (pass) => await bcrypt.hash(pass, salt);

    // Create Users properly utilizing DiceBear API seeds
    const adminUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=AdminNode`;
    const user1Url = `https://api.dicebear.com/7.x/avataaars/svg?seed=JohnDoe`;
    const user2Url = `https://api.dicebear.com/7.x/avataaars/svg?seed=JaneSmith`;
    const user3Url = `https://api.dicebear.com/7.x/avataaars/svg?seed=AliceTech`;

    const users = await User.insertMany([
      { name: 'System Admin', email: 'admin@example.com', password: await hashPassword('admin123'), role: 'admin', avatar: adminUrl },
      { name: 'John Doe', email: 'john@example.com', password: await hashPassword('password123'), role: 'user', avatar: user1Url },
      { name: 'Jane Smith', email: 'jane@example.com', password: await hashPassword('password123'), role: 'user', avatar: user2Url },
      { name: 'Alice Tech', email: 'alice@example.com', password: await hashPassword('password123'), role: 'user', avatar: user3Url }
    ]);
    const admin = users[0];
    const john = users[1];
    const jane = users[2];
    const alice = users[3];

    // Create Categories
    const categories = await Category.insertMany([
      { name: 'Web Development' },
      { name: 'Graphic Design' },
      { name: 'Digital Marketing' },
      { name: 'Writing & Translation' },
      { name: 'Mobile App Creation' }
    ]);
    const webDev = categories[0];
    const design = categories[1];
    const marketing = categories[2];
    const writing = categories[3];

    // Create Services matching categories and user profiles
    const services = await Service.insertMany([
      { title: 'Full Stack React Developer', description: 'I will build a complete, robust, and scalable MERN stack web application dynamically for your business.', categoryId: webDev._id, userId: john._id },
      { title: 'Minimalist Modern Logo Design', description: 'Experienced graphic designer capable of conceptualizing deeply minimalist logo branding.', categoryId: design._id, userId: john._id },
      { title: 'SEO Optimization & Marketing Strategy', description: 'I will organically rank your website on page 1 of Google utilizing ethical backlinking procedures.', categoryId: marketing._id, userId: jane._id },
      { title: 'Frontend UI/UX Fix', description: 'I specialize natively in TailwindCSS architectures! Send me your layouts and I will fix them correctly.', categoryId: webDev._id, userId: jane._id },
      { title: 'Social Media Management', description: 'Managing your Facebook, Instagram, and local footprints transparently for 30 consecutive business days.', categoryId: marketing._id, userId: jane._id },
      { title: 'Copywriting & Content Creation', description: 'Excellent english-first native content generating engaging scripts and blog posts.', categoryId: writing._id, userId: alice._id }
    ]);

    // Create Mock Pipeline Requests bridging profiles
    await Request.insertMany([
      { serviceId: services[2]._id, requesterId: john._id, status: 'pending' },
      { serviceId: services[0]._id, requesterId: jane._id, status: 'accepted' },
      { serviceId: services[5]._id, requesterId: john._id, status: 'rejected' },
      { serviceId: services[4]._id, requesterId: alice._id, status: 'pending' }
    ]);

    console.log('Database populated successfully! You can jump right into the application.');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
