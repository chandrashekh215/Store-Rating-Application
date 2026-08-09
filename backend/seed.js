require('dotenv').config();
const bcrypt = require('bcryptjs');
const prisma = require('./src/config/db');

async function seed() {
  console.log('🌱 Starting database seed script...');

  // Clean existing tables (ratings -> stores -> users)
  await prisma.rating.deleteMany();
  await prisma.store.deleteMany();
  await prisma.user.deleteMany();

  const hashedPasswordAdmin = await bcrypt.hash('Admin@12345', 10);
  const hashedPasswordOwner = await bcrypt.hash('Owner@12345', 10);
  const hashedPasswordUser = await bcrypt.hash('User@123456', 10);

  // 1. Create System Admin
  const admin = await prisma.user.create({
    data: {
      name: 'System Administrator User', // 25 chars
      email: 'admin@storerating.com',
      password_hash: hashedPasswordAdmin,
      address: '100 System Admin Parkway, Suite 500, Tech City, TC 10001',
      role: 'admin'
    }
  });
  console.log(`✅ Admin created: ${admin.email}`);

  // 2. Create Store Owners
  const owner1 = await prisma.user.create({
    data: {
      name: 'Store Owner One Account', // 23 chars
      email: 'owner1@storerating.com',
      password_hash: hashedPasswordOwner,
      address: '200 Store Owner Boulevard, Commerce City, CC 20002',
      role: 'store_owner'
    }
  });

  const owner2 = await prisma.user.create({
    data: {
      name: 'Store Owner Two Account', // 23 chars
      email: 'owner2@storerating.com',
      password_hash: hashedPasswordOwner,
      address: '300 Retail Plaza Way, Market Town, MT 30003',
      role: 'store_owner'
    }
  });

  const owner3 = await prisma.user.create({
    data: {
      name: 'Store Owner Three Account', // 25 chars
      email: 'owner3@storerating.com',
      password_hash: hashedPasswordOwner,
      address: '400 Merchant Row, Harbor District, WA 98101',
      role: 'store_owner'
    }
  });

  const owner4 = await prisma.user.create({
    data: {
      name: 'Store Owner Four Account', // 24 chars
      email: 'owner4@storerating.com',
      password_hash: hashedPasswordOwner,
      address: '500 Academic Avenue, College Town, MA 02138',
      role: 'store_owner'
    }
  });

  console.log(`✅ Store Owners created: ${owner1.email}, ${owner2.email}, ${owner3.email}, ${owner4.email}`);

  // 3. Create Normal Users
  const user1 = await prisma.user.create({
    data: {
      name: 'Johnathan Alexander Smith', // 25 chars
      email: 'user1@storerating.com',
      password_hash: hashedPasswordUser,
      address: '123 Elm Street, Springfield, IL 62701',
      role: 'normal_user'
    }
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Emily Elizabeth Johnson', // 24 chars
      email: 'user2@storerating.com',
      password_hash: hashedPasswordUser,
      address: '456 Oak Avenue, Metropolis, NY 10001',
      role: 'normal_user'
    }
  });

  const user3 = await prisma.user.create({
    data: {
      name: 'Marcus Aurelius Aurelio', // 23 chars
      email: 'user3@storerating.com',
      password_hash: hashedPasswordUser,
      address: '789 Heritage Parkway, Austin, TX 78701',
      role: 'normal_user'
    }
  });

  const user4 = await prisma.user.create({
    data: {
      name: 'Samantha Victoria Miller', // 24 chars
      email: 'user4@storerating.com',
      password_hash: hashedPasswordUser,
      address: '321 Pine Boulevard, Seattle, WA 98104',
      role: 'normal_user'
    }
  });

  console.log(`✅ Normal Users created: ${user1.email}, ${user2.email}, ${user3.email}, ${user4.email}`);

  // 4. Create Stores (9 Stores)
  const store1 = await prisma.store.create({
    data: {
      name: 'Tech Gadgets Central',
      email: 'contact@techgadgets.com',
      address: '789 Innovation Way, Tech Hub, CA 94016',
      owner_id: owner1.id
    }
  });

  const store2 = await prisma.store.create({
    data: {
      name: 'Organic Fresh Market',
      email: 'info@organicfresh.com',
      address: '55 Green Valley Road, Eco Village, OR 97401',
      owner_id: owner2.id
    }
  });

  const store3 = await prisma.store.create({
    data: {
      name: 'Urban Style Boutique',
      email: 'support@urbanstyle.com',
      address: '888 Fashion Avenue, Design District, NY 10018',
      owner_id: null
    }
  });

  const store4 = await prisma.store.create({
    data: {
      name: 'Artisan Coffee Roasters',
      email: 'contact@artisancoffee.com',
      address: '412 Espresso Lane, Downtown District, WA 98101',
      owner_id: owner3.id
    }
  });

  const store5 = await prisma.store.create({
    data: {
      name: 'Horizon Books & Fine Paper',
      email: 'hello@horizonbooks.com',
      address: '15 Reading Plaza, Literary Quarter, MA 02138',
      owner_id: owner4.id
    }
  });

  const store6 = await prisma.store.create({
    data: {
      name: 'Gourmet Italian Trattoria',
      email: 'info@trattoriagourmet.com',
      address: '520 Bella Via, Culinary Heights, NY 10013',
      owner_id: null
    }
  });

  const store7 = await prisma.store.create({
    data: {
      name: 'Summit Outdoor Outfitters',
      email: 'service@summitoutdoors.com',
      address: '88 Mountain Ridge Way, Peak View, CO 80302',
      owner_id: null
    }
  });

  const store8 = await prisma.store.create({
    data: {
      name: 'Nordic Design Living',
      email: 'support@nordicdesign.com',
      address: '304 Minimalist Avenue, Design Row, IL 60611',
      owner_id: null
    }
  });

  const store9 = await prisma.store.create({
    data: {
      name: 'Golden Crust Bakery',
      email: 'orders@goldencrustbakery.com',
      address: '99 Bakers Alley, Old Town Harbor, ME 04101',
      owner_id: null
    }
  });

  console.log(`✅ 9 Stores created successfully.`);

  // 5. Create Ratings
  await prisma.rating.createMany({
    data: [
      // Store 1: Tech Gadgets Central
      { user_id: user1.id, store_id: store1.id, rating_value: 5 },
      { user_id: user2.id, store_id: store1.id, rating_value: 4 },
      { user_id: user3.id, store_id: store1.id, rating_value: 5 },
      
      // Store 2: Organic Fresh Market
      { user_id: user1.id, store_id: store2.id, rating_value: 4 },
      { user_id: user4.id, store_id: store2.id, rating_value: 5 },

      // Store 3: Urban Style Boutique
      { user_id: user2.id, store_id: store3.id, rating_value: 3 },
      { user_id: user3.id, store_id: store3.id, rating_value: 4 },

      // Store 4: Artisan Coffee Roasters
      { user_id: user1.id, store_id: store4.id, rating_value: 5 },
      { user_id: user4.id, store_id: store4.id, rating_value: 5 },
      { user_id: user3.id, store_id: store4.id, rating_value: 4 },

      // Store 5: Horizon Books
      { user_id: user2.id, store_id: store5.id, rating_value: 5 },
      { user_id: user4.id, store_id: store5.id, rating_value: 4 },

      // Store 6: Gourmet Italian Trattoria
      { user_id: user1.id, store_id: store6.id, rating_value: 5 },
      { user_id: user3.id, store_id: store6.id, rating_value: 5 },

      // Store 7: Summit Outdoor Outfitters
      { user_id: user2.id, store_id: store7.id, rating_value: 4 },

      // Store 8: Nordic Design Living
      { user_id: user4.id, store_id: store8.id, rating_value: 4 },

      // Store 9: Golden Crust Bakery
      { user_id: user1.id, store_id: store9.id, rating_value: 5 },
      { user_id: user2.id, store_id: store9.id, rating_value: 5 }
    ]
  });

  console.log('✅ Initial ratings created.');
  console.log('\n🎉 Seed completed successfully!');
  console.log('----------------------------------------------------');
  console.log('Default Credentials:');
  console.log('Admin       : admin@storerating.com / Admin@12345');
  console.log('Store Owner : owner1@storerating.com / Owner@12345');
  console.log('Normal User : user1@storerating.com / User@123456');
  console.log('----------------------------------------------------');
}

seed()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
