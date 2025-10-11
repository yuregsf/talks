import { DataSource } from 'typeorm';
import { User } from '../../entities/user.entity';

export const createAdminSeed = async (dataSource: DataSource) => {
  const userRepository = dataSource.getRepository(User);
  
  // Check if admin user exists
  const adminExists = await userRepository.findOne({
    where: { email: 'admin@example.com' }
  });

  if (!adminExists) {
    const admin = userRepository.create({
      email: 'admin@example.com',
      password: 'admin123' // This will be hashed by the @BeforeInsert hook
    });

    await userRepository.save(admin);
    console.log('Admin user created successfully');
  }
};