import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Company, User } from '../models/index.js';

async function test() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI required');
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected');

  try {
    const company = await Company.create({
      name: 'Test Acme Operations',
      email: 'test.john@acme.example'
    });
    console.log('Company created:', company._id);

    const user = await User.create({
      firstName: 'John',
      lastName: 'Doe',
      name: 'John Doe',
      email: 'test.john@acme.example',
      passwordHash: await bcrypt.hash('Password123', 12),
      role: 'Admin',
      companyId: company._id,
      emailVerified: true
    });
    console.log('User created:', user._id);
  } catch (err) {
    console.error('Error during creation:', err);
  } finally {
    await mongoose.disconnect();
  }
}

test();
