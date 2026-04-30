/**
 * add_more_chefs.js
 * Adds 3 more Nepali chefs with authentic profile photos and recipes.
 */
const bcrypt = require('bcryptjs');
const { initDb, getDb, persist } = require('./database');

async function run() {
  await initDb();
  const db = getDb();

  const newChefs = [
    {
      name: 'Priya Maharjan',
      email: 'priya@recipenest.com',
      password: 'chef123',
      bio: 'Newari food historian and chef from Bhaktapur. Specialises in ancient Newari feasts (Samay Baji) and traditional clay-pot cooking.',
      specialty: 'Newari Feast',
      location: 'Bhaktapur, Nepal',
      phone: '+977-9801122334',
      profile_image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80',
    },
    {
      name: 'Sanjay Poudel',
      email: 'sanjay@recipenest.com',
      password: 'chef123',
      bio: 'Professional chef trained in Kathmandu and Bangkok. Brings modern plating techniques to classic Nepali street food.',
      specialty: 'Modern Nepali',
      location: 'Kathmandu, Nepal',
      phone: '+977-9812233445',
      profile_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    },
    {
      name: 'Kamala Limbu',
      email: 'kamala@recipenest.com',
      password: 'chef123',
      bio: 'Indigenous food advocate from Taplejung. Preserving rare Limbu recipes including Tongba (millet beer) and Ningro fern dishes.',
      specialty: 'Limbu Cuisine',
      location: 'Taplejung, Nepal',
      phone: '+977-9823344556',
      profile_image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    },
  ];

  const newRecipes = [
    // Priya Maharjan
    {
      chefEmail: 'priya@recipenest.com',
      title: 'Samay Baji (Newari Feast Platter)',
      description: 'Samay Baji is the quintessential Newari ceremonial platter served during festivals and family gatherings. A beautiful spread of beaten rice, roasted meats, and pickles.',
      ingredients: JSON.stringify([
        '2 cups beaten rice (chiura)',
        '200g buffalo meat, boiled and spiced',
        '2 boiled eggs, halved',
        '1/2 cup black soybeans, roasted',
        '1/4 cup dried fish (sukuti)',
        '2 tbsp mustard oil',
        '1 tsp turmeric',
        '1 tsp chilli powder',
        '2 green chillies',
        'Fresh ginger slices',
        'Achar (pickle) for serving',
      ]),
      instructions: `1. Dry roast the beaten rice in a pan until crispy; set aside.\n2. Marinate buffalo meat with turmeric, chilli, and mustard oil; pan-fry until cooked.\n3. Roast black soybeans with salt and a pinch of turmeric.\n4. Arrange beaten rice in the centre of a large plate.\n5. Place buffalo meat, boiled eggs, roasted soybeans, and dried fish around it.\n6. Add fresh ginger slices and green chillies.\n7. Drizzle mustard oil over everything.\n8. Serve with achar on the side.`,
      category: 'Main Course',
      cooking_time: '40 minutes',
      difficulty: 'Medium',
      image_url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
    },
    // Sanjay Poudel
    {
      chefEmail: 'sanjay@recipenest.com',
      title: 'Chatamari (Nepali Rice Crepe)',
      description: 'Chatamari is often called the "Nepali Pizza" — a thin rice flour crepe topped with minced meat, eggs, and spices. A beloved Newari street food.',
      ingredients: JSON.stringify([
        '2 cups rice flour',
        '1.5 cups water',
        '150g minced chicken',
        '2 eggs',
        '1 onion, finely chopped',
        '1 tsp ginger-garlic paste',
        '1 tsp cumin powder',
        '1 tsp chilli powder',
        '2 tbsp oil',
        'Salt to taste',
        'Fresh coriander for garnish',
      ]),
      instructions: `1. Mix rice flour with water and a pinch of salt to make a thin, smooth batter.\n2. Cook minced chicken with onion, ginger-garlic paste, cumin, chilli, and salt until dry.\n3. Heat a flat pan and grease lightly with oil.\n4. Pour a ladle of batter and spread into a thin circle.\n5. Spread cooked chicken mixture on top.\n6. Crack an egg over the topping and cover with a lid.\n7. Cook on low heat for 3–4 minutes until egg is set.\n8. Garnish with fresh coriander and serve hot.`,
      category: 'Snack',
      cooking_time: '30 minutes',
      difficulty: 'Easy',
      image_url: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',
    },
    // Kamala Limbu
    {
      chefEmail: 'kamala@recipenest.com',
      title: 'Ningro Tarkari (Fiddlehead Fern Curry)',
      description: 'Ningro Tarkari is a unique Nepali mountain vegetable curry made from fiddlehead ferns. Earthy, nutritious, and deeply rooted in Eastern Nepali hill culture.',
      ingredients: JSON.stringify([
        '300g ningro (fiddlehead ferns), cleaned',
        '1 onion, sliced',
        '2 tomatoes, chopped',
        '1 tsp ginger-garlic paste',
        '1 tsp turmeric',
        '1 tsp cumin seeds',
        '1 tsp coriander powder',
        '1/2 tsp chilli powder',
        '2 tbsp mustard oil',
        'Salt to taste',
        'Fresh coriander',
      ]),
      instructions: `1. Wash ningro thoroughly and cut into 2-inch pieces.\n2. Blanch in boiling salted water for 5 minutes; drain and set aside.\n3. Heat mustard oil in a pan until it smokes; reduce heat.\n4. Add cumin seeds and let them splutter.\n5. Add onions and cook until golden.\n6. Add ginger-garlic paste and cook for 2 minutes.\n7. Add tomatoes, turmeric, coriander, and chilli; cook until oil separates.\n8. Add blanched ningro and stir to coat with masala.\n9. Cook for 8–10 minutes on medium heat.\n10. Garnish with coriander and serve with dal bhat.`,
      category: 'Side Dish',
      cooking_time: '35 minutes',
      difficulty: 'Easy',
      image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
    },
  ];

  // Insert chefs
  const insertedIds = {};
  for (const chef of newChefs) {
    const existing = db.prepare('SELECT id FROM chefs WHERE email = ?').get(chef.email);
    if (existing) {
      insertedIds[chef.email] = existing.id;
      console.log(`ℹ️  Chef already exists: ${chef.name}`);
      continue;
    }
    const hashed = await bcrypt.hash(chef.password, 10);
    const result = db.prepare(`
      INSERT INTO chefs (name, email, password, bio, specialty, location, phone, profile_image, is_approved, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 1)
    `).run(chef.name, chef.email, hashed, chef.bio, chef.specialty, chef.location, chef.phone, chef.profile_image);
    // Note: sql.js wrapper returns lastInsertRowid
    insertedIds[chef.email] = result.lastInsertRowid;
    console.log(`✅ Chef created: ${chef.name} (id=${result.lastInsertRowid})`);
  }

  persist();

  // Insert recipes
  for (const recipe of newRecipes) {
    const chef = db.prepare('SELECT id FROM chefs WHERE email = ?').get(recipe.chefEmail);
    if (!chef) { console.log('Chef not found:', recipe.chefEmail); continue; }
    const existing = db.prepare('SELECT id FROM recipes WHERE title = ? AND chef_id = ?').get(recipe.title, chef.id);
    if (existing) { console.log(`ℹ️  Recipe exists: ${recipe.title}`); continue; }
    db.prepare(`
      INSERT INTO recipes (chef_id, title, description, ingredients, instructions, category, cooking_time, difficulty, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(chef.id, recipe.title, recipe.description, recipe.ingredients, recipe.instructions, recipe.category, recipe.cooking_time, recipe.difficulty, recipe.image_url);
    console.log(`✅ Recipe created: ${recipe.title}`);
  }

  persist();
  console.log('\n🎉 Done! 3 new chefs and 3 new recipes added.');
}

run().catch(console.error);
