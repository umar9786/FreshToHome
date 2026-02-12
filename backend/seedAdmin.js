import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const adminExists = await User.findOne({ email: 'admin@freshtohome.com' });
        if (adminExists) {
            console.log('Admin user already exists');
            process.exit(0);
        }

        await User.create({
            name: 'Admin',
            email: 'admin@freshtohome.com',
            password: 'admin123',
            role: 'admin',
        });

        console.log('✅ Admin user created:');
        console.log('   Email: admin@freshtohome.com');
        console.log('   Password: admin123');
        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

seedAdmin();
