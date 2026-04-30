/**
 * seed.js - Seeds the database with Nepali chefs, recipes, and admin account
 * Run: node seed.js
 */

const bcrypt = require('bcryptjs');
const { initDb, getDb } = require('./database');

async function seed() {
  await initDb();
  const db = getDb();

  console.log('🌱 Seeding RecipeNest database...');

  // ── Admin ──────────────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash('admin123', 10);
  const existingAdmin = db.prepare('SELECT id FROM admin WHERE username = ?').get('admin');
  if (!existingAdmin) {
    db.prepare(`
      INSERT INTO admin (username, email, password)
      VALUES (?, ?, ?)
    `).run('admin', 'admin@recipenest.com', adminPassword);
    console.log('✅ Admin created  (username: admin / password: admin123)');
  } else {
    console.log('ℹ️  Admin already exists, skipping.');
  }

  // ── Chefs ──────────────────────────────────────────────────────────────────
  const chefs = [
    {
      name: 'Ramesh Shrestha',
      email: 'ramesh@recipenest.com',
      password: 'chef123',
      bio: 'Experienced Nepali chef specialising in traditional Newari cuisine with over 15 years of culinary expertise.',
      specialty: 'Newari Cuisine',
      location: 'Kathmandu, Nepal',
      phone: '+977-9841234567',
      profile_image: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      name: 'Sunita Tamang',
      email: 'sunita@recipenest.com',
      password: 'chef123',
      bio: 'Passionate about Himalayan flavours and traditional Tamang recipes passed down through generations.',
      specialty: 'Himalayan Cuisine',
      location: 'Pokhara, Nepal',
      phone: '+977-9852345678',
      profile_image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      name: 'Bikash Gurung',
      email: 'bikash@recipenest.com',
      password: 'chef123',
      bio: 'Award-winning chef known for fusion of Gurung traditional dishes with modern cooking techniques.',
      specialty: 'Gurung Fusion',
      location: 'Pokhara, Nepal',
      phone: '+977-9863456789',
      profile_image: 'https://randomuser.me/api/portraits/men/55.jpg',
    },
    {
      name: 'Anita Rai',
      email: 'anita@recipenest.com',
      password: 'chef123',
      bio: 'Expert in Eastern Nepali cuisine, especially Rai and Limbu traditional dishes and fermented foods.',
      specialty: 'Eastern Nepali Cuisine',
      location: 'Dharan, Nepal',
      phone: '+977-9874567890',
      profile_image: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
    {
      name: 'Deepak Thapa',
      email: 'deepak@recipenest.com',
      password: 'chef123',
      bio: 'Culinary instructor and food blogger dedicated to preserving authentic Nepali recipes for future generations.',
      specialty: 'Traditional Nepali',
      location: 'Lalitpur, Nepal',
      phone: '+977-9885678901',
      profile_image: 'https://randomuser.me/api/portraits/men/76.jpg',
    },
  ];

  const insertedChefIds = [];
  for (const chef of chefs) {
    const existing = db.prepare('SELECT id FROM chefs WHERE email = ?').get(chef.email);
    if (!existing) {
      const hashed = await bcrypt.hash(chef.password, 10);
      const result = db.prepare(`
        INSERT INTO chefs (name, email, password, bio, specialty, location, phone, profile_image, is_approved, is_active)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 1)
      `).run(chef.name, chef.email, hashed, chef.bio, chef.specialty, chef.location, chef.phone, chef.profile_image);
      insertedChefIds.push(result.lastInsertRowid);
      console.log(`✅ Chef created: ${chef.name}`);
    } else {
      insertedChefIds.push(existing.id);
      console.log(`ℹ️  Chef already exists: ${chef.name}`);
    }
  }

  // ── Recipes ────────────────────────────────────────────────────────────────
  const recipes = [
    // Ramesh Shrestha (Newari)
    {
      chefIndex: 0,
      title: 'Yomari',
      description: 'Yomari is a traditional Newari sweet dumpling made during the Yomari Punhi festival. Filled with chaku (molasses) and sesame seeds.',
      ingredients: JSON.stringify([
        '2 cups rice flour',
        '1 cup warm water',
        '1 cup chaku (molasses/jaggery)',
        '2 tbsp sesame seeds',
        '1 tbsp ghee',
        'Pinch of salt',
      ]),
      instructions: `1. Mix rice flour with warm water and a pinch of salt to form a smooth dough.\n2. Knead the dough until soft and pliable.\n3. Prepare the filling by mixing chaku and sesame seeds in a pan over low heat until combined.\n4. Shape the dough into fish-like forms (yomari shape).\n5. Fill each piece with the chaku mixture and seal the edges.\n6. Steam the yomari for 15–20 minutes until cooked through.\n7. Brush with ghee before serving.`,
      category: 'Dessert',
      cooking_time: '45 minutes',
      difficulty: 'Medium',
      image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
    },
    {
      chefIndex: 0,
      title: 'Bara (Newari Lentil Pancake)',
      description: 'Bara is a savoury Newari snack made from black lentils, crispy on the outside and soft inside. A popular street food in Kathmandu.',
      ingredients: JSON.stringify([
        '2 cups black lentils (kalo dal), soaked overnight',
        '1 tsp ginger paste',
        '1 tsp garlic paste',
        '2 green chillies, finely chopped',
        '1 tsp cumin seeds',
        'Salt to taste',
        'Oil for frying',
      ]),
      instructions: `1. Drain the soaked lentils and grind them into a coarse paste without adding water.\n2. Mix in ginger paste, garlic paste, green chillies, cumin seeds, and salt.\n3. Heat oil in a flat pan over medium heat.\n4. Shape the batter into round patties and place on the pan.\n5. Cook for 4–5 minutes on each side until golden and crispy.\n6. Serve hot with achar (pickle) or egg on top.`,
      category: 'Snack',
      cooking_time: '30 minutes',
      difficulty: 'Easy',
      image_url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
    },
    // Sunita Tamang (Himalayan)
    {
      chefIndex: 1,
      title: 'Thukpa (Tibetan Noodle Soup)',
      description: 'Thukpa is a hearty Himalayan noodle soup popular in Nepal\'s mountain regions. Warming and nutritious, perfect for cold weather.',
      ingredients: JSON.stringify([
        '200g wheat noodles',
        '200g chicken or vegetables',
        '1 onion, sliced',
        '2 tomatoes, chopped',
        '1 tsp ginger-garlic paste',
        '1 tsp turmeric',
        '1 tsp chilli powder',
        '2 tbsp soy sauce',
        'Fresh coriander',
        'Salt and pepper to taste',
        '4 cups chicken or vegetable broth',
      ]),
      instructions: `1. Heat oil in a large pot and sauté onions until golden.\n2. Add ginger-garlic paste and cook for 2 minutes.\n3. Add tomatoes, turmeric, and chilli powder; cook until tomatoes soften.\n4. Add broth and bring to a boil.\n5. Add chicken or vegetables and cook until tender.\n6. Add noodles and cook according to package instructions.\n7. Season with soy sauce, salt, and pepper.\n8. Garnish with fresh coriander and serve hot.`,
      category: 'Main Course',
      cooking_time: '40 minutes',
      difficulty: 'Easy',
      image_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',
    },
    {
      chefIndex: 1,
      title: 'Sel Roti',
      description: 'Sel Roti is a traditional Nepali ring-shaped sweet bread made from rice flour. A festive treat prepared during Dashain and Tihar.',
      ingredients: JSON.stringify([
        '3 cups rice flour',
        '1/2 cup sugar',
        '1/4 cup ghee',
        '1 cup milk',
        '1/2 tsp cardamom powder',
        '1/4 tsp fennel seeds',
        'Oil for deep frying',
      ]),
      instructions: `1. Mix rice flour, sugar, ghee, cardamom, and fennel seeds in a bowl.\n2. Gradually add milk and mix to form a smooth, thick batter.\n3. Let the batter rest for 30 minutes.\n4. Heat oil in a deep pan to medium-high heat.\n5. Pour batter in a circular motion to form ring shapes.\n6. Fry until golden brown on both sides (about 3–4 minutes each side).\n7. Drain on paper towels and serve warm.`,
      category: 'Dessert',
      cooking_time: '50 minutes',
      difficulty: 'Medium',
      image_url: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',
    },
    // Bikash Gurung (Fusion)
    {
      chefIndex: 2,
      title: 'Momo (Nepali Dumplings)',
      description: 'Momo is Nepal\'s most beloved dish — steamed dumplings filled with spiced meat or vegetables. Served with tangy tomato achar.',
      ingredients: JSON.stringify([
        '2 cups all-purpose flour',
        '1/2 cup warm water',
        '300g minced chicken or buffalo meat',
        '1 onion, finely chopped',
        '2 tbsp fresh coriander',
        '1 tsp ginger-garlic paste',
        '1 tsp cumin powder',
        '1 tsp garam masala',
        '2 tbsp soy sauce',
        'Salt and pepper to taste',
      ]),
      instructions: `1. Mix flour and water to form a smooth dough; rest for 20 minutes.\n2. Combine minced meat with onion, coriander, ginger-garlic paste, cumin, garam masala, soy sauce, salt, and pepper.\n3. Roll dough thin and cut into circles (about 8cm diameter).\n4. Place a spoonful of filling in the centre of each circle.\n5. Fold and pleat the edges to seal the momo.\n6. Steam in a momo steamer for 12–15 minutes.\n7. Serve hot with tomato achar (spicy tomato dipping sauce).`,
      category: 'Snack',
      cooking_time: '60 minutes',
      difficulty: 'Medium',
      image_url: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80',
    },
    {
      chefIndex: 2,
      title: 'Dal Bhat Tarkari',
      description: 'Dal Bhat Tarkari is the national dish of Nepal — steamed rice served with lentil soup and seasonal vegetable curry. Simple, nutritious, and deeply satisfying.',
      ingredients: JSON.stringify([
        '2 cups basmati rice',
        '1 cup red lentils (masoor dal)',
        '2 potatoes, cubed',
        '1 cup spinach',
        '1 onion, sliced',
        '2 tomatoes, chopped',
        '1 tsp turmeric',
        '1 tsp cumin seeds',
        '1 tsp mustard seeds',
        '2 dried red chillies',
        '1 tbsp ghee',
        'Salt to taste',
        'Fresh coriander for garnish',
      ]),
      instructions: `1. Cook rice in a rice cooker or pot until fluffy.\n2. Boil lentils with turmeric and salt until soft; temper with ghee, cumin, and dried chillies.\n3. For tarkari: heat oil, add mustard seeds and cumin until they splutter.\n4. Add onions and cook until golden, then add tomatoes and spices.\n5. Add potatoes and cook until tender; add spinach last.\n6. Serve rice on a plate with dal in a bowl and tarkari on the side.\n7. Garnish with fresh coriander and a dollop of ghee.`,
      category: 'Main Course',
      cooking_time: '45 minutes',
      difficulty: 'Easy',
      image_url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',
    },
    // Anita Rai (Eastern Nepali)
    {
      chefIndex: 3,
      title: 'Gundruk Ko Achar',
      description: 'Gundruk Ko Achar is a traditional Nepali pickle made from fermented leafy greens. Tangy, spicy, and packed with probiotics.',
      ingredients: JSON.stringify([
        '1 cup gundruk (fermented leafy greens)',
        '1 onion, finely chopped',
        '2 green chillies, chopped',
        '1 tsp mustard oil',
        '1 tsp lemon juice',
        '1/2 tsp turmeric',
        'Salt to taste',
        'Fresh coriander',
      ]),
      instructions: `1. Soak gundruk in warm water for 15 minutes to rehydrate.\n2. Squeeze out excess water and chop finely.\n3. Mix gundruk with onion, green chillies, and coriander.\n4. Drizzle with mustard oil and lemon juice.\n5. Add turmeric and salt; mix well.\n6. Let it rest for 10 minutes before serving.\n7. Serve as a side dish with dal bhat.`,
      category: 'Side Dish',
      cooking_time: '20 minutes',
      difficulty: 'Easy',
      image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
    },
    {
      chefIndex: 3,
      title: 'Dhido',
      description: 'Dhido is a traditional Nepali staple made from buckwheat or millet flour. A healthy alternative to rice, commonly eaten in hilly regions.',
      ingredients: JSON.stringify([
        '2 cups buckwheat flour (or millet flour)',
        '3 cups water',
        '1 tsp salt',
        'Ghee for serving',
        'Gundruk achar for serving',
        'Dal for serving',
      ]),
      instructions: `1. Bring water to a boil in a heavy-bottomed pot.\n2. Add salt and gradually add flour while stirring continuously.\n3. Stir vigorously with a wooden spoon to prevent lumps.\n4. Reduce heat and keep stirring until the mixture thickens and pulls away from the sides.\n5. Cook for 10–12 minutes, stirring constantly.\n6. Shape into portions and serve hot with ghee, dal, and gundruk achar.`,
      category: 'Main Course',
      cooking_time: '25 minutes',
      difficulty: 'Easy',
      image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
    },
    // Deepak Thapa (Traditional)
    {
      chefIndex: 4,
      title: 'Kwati',
      description: 'Kwati is a traditional Nepali mixed bean soup made from nine different sprouted beans. Celebrated during Janai Purnima festival.',
      ingredients: JSON.stringify([
        '1/4 cup each of 9 beans: black-eyed peas, kidney beans, chickpeas, green peas, soybeans, field beans, moth beans, mung beans, black lentils',
        '1 onion, chopped',
        '2 tomatoes, chopped',
        '1 tsp ginger-garlic paste',
        '1 tsp turmeric',
        '1 tsp cumin powder',
        '1 tsp coriander powder',
        '1 tsp garam masala',
        '2 tbsp oil',
        'Salt to taste',
        'Fresh coriander',
      ]),
      instructions: `1. Soak all beans overnight; drain and allow to sprout for 1–2 days.\n2. Pressure cook sprouted beans with salt and turmeric for 3–4 whistles.\n3. Heat oil in a pan; sauté onions until golden.\n4. Add ginger-garlic paste, tomatoes, and all spices; cook until oil separates.\n5. Add cooked beans and mix well.\n6. Simmer for 10 minutes, adjusting consistency with water.\n7. Garnish with fresh coriander and serve hot.`,
      category: 'Main Course',
      cooking_time: '60 minutes',
      difficulty: 'Hard',
      image_url: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80',
    },
    {
      chefIndex: 4,
      title: 'Aloo Tama',
      description: 'Aloo Tama is a beloved Nepali curry made with potatoes and bamboo shoots. The tangy bamboo shoots give this dish its distinctive flavour.',
      ingredients: JSON.stringify([
        '3 medium potatoes, cubed',
        '1 cup tama (fermented bamboo shoots)',
        '1 cup black-eyed peas (bodi), cooked',
        '1 onion, sliced',
        '2 tomatoes, chopped',
        '1 tsp ginger-garlic paste',
        '1 tsp turmeric',
        '1 tsp cumin powder',
        '1 tsp chilli powder',
        '2 tbsp mustard oil',
        'Salt to taste',
        'Fresh coriander',
      ]),
      instructions: `1. Rinse tama thoroughly to reduce sourness; squeeze out excess water.\n2. Heat mustard oil in a pot until it smokes slightly, then reduce heat.\n3. Add onions and cook until golden brown.\n4. Add ginger-garlic paste and cook for 2 minutes.\n5. Add tomatoes and all spices; cook until oil separates.\n6. Add potatoes and tama; stir to coat with spices.\n7. Add 2 cups water and cooked black-eyed peas; simmer for 20 minutes.\n8. Garnish with coriander and serve with rice.`,
      category: 'Main Course',
      cooking_time: '50 minutes',
      difficulty: 'Medium',
      image_url: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',
    },
  ];

  for (const recipe of recipes) {
    const chefId = insertedChefIds[recipe.chefIndex];
    if (!chefId) continue;
    const existing = db.prepare('SELECT id FROM recipes WHERE title = ? AND chef_id = ?').get(recipe.title, chefId);
    if (!existing) {
      db.prepare(`
        INSERT INTO recipes (chef_id, title, description, ingredients, instructions, category, cooking_time, difficulty, image_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(chefId, recipe.title, recipe.description, recipe.ingredients, recipe.instructions, recipe.category, recipe.cooking_time, recipe.difficulty, recipe.image_url);
      console.log(`✅ Recipe created: ${recipe.title}`);
    } else {
      console.log(`ℹ️  Recipe already exists: ${recipe.title}`);
    }
  }

  console.log('\n🎉 Seeding complete!');
  console.log('─────────────────────────────────────────');
  console.log('Admin login  → username: admin  | password: admin123');
  console.log('Chef login   → email: ramesh@recipenest.com | password: chef123');
  console.log('─────────────────────────────────────────');
}

seed().catch(console.error);
