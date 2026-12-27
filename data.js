window.APP_DATA = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],

  porridge: {
    grains: [
      { id: 'millet', en: 'Millet', de: 'Hirse', sa: 'Kaṅgu', deva: 'कङ्गु', note: 'Light, warming, drying — gentle on Virgo digestion' },
      { id: 'barley', en: 'Barley (Flakes / Pearled)', de: 'Gerstenflocken / Graupen', sa: 'Yava', deva: 'यव', note: '#1 Kapha + BaZi Metal grain — crisp & clearing' }
    ],
    fruits: [
      { id: 'pear', en: 'Diced Pear', de: 'Birne', sa: 'Amṛtaphala', deva: 'अमृतफल', tag: 'Metal · Crisp' },
      { id: 'apple', en: 'Tart Apple', de: 'Säuerlicher Apfel', sa: 'Seva', deva: 'सेव', tag: 'Metal · Astringent' },
      { id: 'berries', en: 'Blackberries / Blueberries', de: 'Brombeeren / Blaubeeren', sa: 'Nīlabadarī', deva: 'नीलबदरी', tag: 'Water · Cooling' },
      { id: 'quince', en: 'Stewed Quince / Apricot', de: 'Quitte / Aprikose', sa: 'Urumāṇa', deva: 'उरुमाण', tag: 'Kapha-Light' }
    ],
    spices: [
      { name: 'Ceylon Cinnamon', de: 'Ceylon-Zimt', sa: 'Tvak', deva: 'त्वक्', perServing: '½ tsp', parts: 4, role: 'Warm aroma, balances blood sugar' },
      { name: 'Cardamom', de: 'Kardamom', sa: 'Elā', deva: 'एला', perServing: '¼ tsp', parts: 2, role: 'Metal-aromatic, clears Kapha mucus' },
      { name: 'Ginger (fresh or dry)', de: 'Ingwer', sa: 'Ārdraka / Śuṇṭhī', deva: 'आर्द्रक', perServing: '¼–½ tsp', parts: 2, role: 'Wakes up Kapha Agni gently' },
      { name: 'Turmeric', de: 'Kurkuma', sa: 'Haridrā', deva: 'हरिद्रा', perServing: '¼ tsp', parts: 2, role: 'Bitter cleanser, calms Fire/inflammation' },
      { name: 'Cumin', de: 'Kreuzkümmel', sa: 'Jīraka', deva: 'जीरक', perServing: '⅛ tsp', parts: 1, role: 'Virgo gut support, earthy balance' },
      { name: 'Black Pepper', de: 'Schwarzer Pfeffer', sa: 'Marica', deva: 'मरिच', perServing: 'Small pinch', parts: 0.5, role: 'Activates turmeric without overheating Fire' }
    ],
    staples: [
      { item: 'Millet · Hirse (Kaṅgu)', aisle: 'Grains & Legumes' },
      { item: 'Barley flakes or pearled barley · Gerste (Yava)', aisle: 'Grains & Legumes' },
      { item: 'Dark raisins · Rosinen (Drākṣā)', aisle: 'Grains & Legumes' },
      { item: 'Pears or tart apples · Birnen / Äpfel', aisle: 'Produce' },
      { item: 'Blackberries or blueberries · Beeren', aisle: 'Produce' },
      { item: 'Fresh ginger · Ingwer (Ārdraka)', aisle: 'Produce' },
      { item: 'Cinnamon, cardamom, turmeric, cumin, black pepper', aisle: 'Spices & Tea' },
      { item: 'Black sesame seeds · Schwarzer Sesam (Kṛṣṇa Tila)', aisle: 'Spices & Tea' },
      { item: 'Organic ghee · Bio-Ghee (Ghṛta)', aisle: 'Spices & Tea' }
    ]
  },

  joyPrompts: [
    {
      quote: 'Pause for two slow breaths before your first bite. Gratitude turns simple food into Prāṇa.',
      sub: 'Prārthanā (प्रार्थना) · Cools Aries Moon urgency & nourishes Cancer stomach'
    },
    {
      quote: 'Perfection is not the goal—lightness, laughter, and enjoying your meal are.',
      sub: 'Ānanda (आनन्द) · Cooling the inner critic (擎羊·天刑) — let food feel like a gift, never a test'
    },
    {
      quote: 'Savor the warmth of Tvak (cinnamon), Elā (cardamom), and Ārdraka (ginger). Good food is meant to be enjoyed slowly.',
      sub: 'Sāttvika Pleasure · Venus in Leo thrives on warmth and heartfelt appreciation'
    },
    {
      quote: 'Eating out with friends? Relax the rules, pick the lightest vegetarian dish, and enjoy the company.',
      sub: 'Joy over Rigidity · Connection nourishes your Cancer 11th House Sun'
    },
    {
      quote: 'Take a 5-minute midday tea and stretch break—step away from screens and smile at the day.',
      sub: 'Aries Moon Reset · Spontaneity + warm water restores weak 癸 Yin Water'
    },
    {
      quote: 'Offer a quiet thank-you to the earth, water, and hands that grew your meal.',
      sub: 'Devotional Alignment · Water & Metal clarity (Guanyin / Maa Gaṅgā / Sarasvatī)'
    }
  ],

  yogicRules: [
    '<strong>Fresh Prāṇa (प्राण) Only:</strong> Eat freshly cooked meals (ideally within 3–4 hours). Skip old leftovers, microwaved meals, and ultra-processed foods.',
    '<strong>No Alliums or Mushrooms:</strong> Avoid onion (Palāṇḍu), garlic (Laśuna), leeks, shallots, and mushrooms (Chatraka) to preserve mental stillness (Sattva सत्त्व).',
    '<strong>Caffeine- & Alcohol-Free:</strong> Protect your weak 癸 Yin Water and calm Aries Moon by skipping coffee, caffeinated teas, and alcohol.',
    '<strong>Calm Mind, No Screens:</strong> Sit down, silence notifications, and eat without multitasking or tension.',
    '<strong>Chew Thoroughly:</strong> Digestion begins in the mouth—thorough chewing prevents Kapha heaviness and protects Virgo gut sensitivity.',
    '<strong>Warm Water (Uṣṇodaka उष्णोदक) Between Meals:</strong> Sip warm or room-temp water/herbal tea between meals; avoid ice-cold drinks and avoid gulping large glasses right with food.',
    '<strong>Early Light Evening:</strong> Finish your second cooked meal at least 3 hours before sleep so Kapha does not stagnate overnight.'
  ],

  joyRules: [
    '<strong>85/15 Grace Rule:</strong> Follow your rhythm at home with ease, and relax into Smart Compromises when dining out or celebrating—guilt is more tamasic than a slightly imperfect meal.',
    '<strong>Celebrate Flavor (Rasa रस):</strong> Sattvic never means bland! Aromatic spices (Elā, Miśreyā, Ārdraka, Tvak, Kuṅkuma saffron, fresh herbs) make light food genuinely delicious.',
    '<strong>Play & Move Daily:</strong> Your Aries Moon needs joyful movement and spontaneity—a brisk walk, stretching, music, or laughing with friends beats rigid discipline every time.',
    '<strong>Eat with People You Love:</strong> Share warm tea or a simple meal with good company whenever you can; Ānanda (joy) is pure Sattva.'
  ],

  categories: ['All', 'Vegetables', 'Legumes', 'Grains', 'Fruits', 'Spices & Herbs', 'Seeds & Oils', 'Drinks'],

  foods: [
    // VEGETABLES
    { en: 'Daikon / White Radish', de: 'Rettich / Daikon', sa: 'Mūlaka', deva: 'मूलक', cat: 'Vegetables', tier: 'ideal', tags: ['Metal 喜神', 'Kapha', 'Sattvic'], note: 'Crisp, gently pungent Metal cleanser; clears Kapha mucus.' },
    { en: 'Cauliflower', de: 'Blumenkohl', sa: 'Puṣpaśāka', deva: 'पुष्पशाक', cat: 'Vegetables', tier: 'ideal', tags: ['Metal 喜神', 'Kapha', 'Sattvic'], note: 'Light white Metal vegetable; great steamed or lightly roasted with turmeric & cumin.' },
    { en: 'Fennel Bulb', de: 'Fenchel', sa: 'Miśreyā', deva: 'मिश्रेया', cat: 'Vegetables', tier: 'ideal', tags: ['Metal 喜神', 'Virgo Gut', 'Sattvic'], note: 'Aromatic, cooling to Fire, gently clears Kapha bloating.' },
    { en: 'Celery', de: 'Staudensellerie', sa: 'Ajamodā', deva: 'अजमोदा', cat: 'Vegetables', tier: 'ideal', tags: ['Metal 喜神', 'Water', 'Kapha'], note: 'Light, diuretic, hydrating without heaviness.' },
    { en: 'Bok Choy', de: 'Pak Choi', sa: 'Haritaśāka', deva: 'हरितशाक', cat: 'Vegetables', tier: 'ideal', tags: ['Metal 喜神', 'Kapha', 'Sattvic'], note: 'Crisp, fast-cooking white-stem green; ideal in evening broths.' },
    { en: 'Turnip / Kohlrabi', de: 'Steckrübe / Kohlrabi', sa: 'Śālgama', deva: 'शाल्गम', cat: 'Vegetables', tier: 'ideal', tags: ['Metal 喜神', 'Kapha'], note: 'Light root veggies that ground without heavy Earth starch.' },
    { en: 'White & Green Asparagus', de: 'Spargel (weiß & grün)', sa: 'Śatāvarī', deva: 'शतावरी', cat: 'Vegetables', tier: 'ideal', tags: ['Metal 喜神', 'Kapha', 'Sattvic'], note: 'Astringent, light, kidney-friendly.' },
    { en: 'Kale / Lacinato Kale', de: 'Grünkohl / Schwarzkohl', sa: 'Kṛṣṇaśāka', deva: 'कृष्णशाक', cat: 'Vegetables', tier: 'ideal', tags: ['Water 用神', 'Kapha', 'Bitter'], note: 'Dark bitter green; clears Kapha and cools Fire.' },
    { en: 'Purple Cabbage', de: 'Rotkohl', sa: 'Raktakempuka', deva: 'रक्तकेम्पुक', cat: 'Vegetables', tier: 'ideal', tags: ['Water 用神', 'Kapha'], note: 'Dark Water-element crunch; cook gently with cumin & fennel.' },
    { en: 'Spinach', de: 'Spinat', sa: 'Pālakya', deva: 'पालक्य', cat: 'Vegetables', tier: 'ideal', tags: ['Kapha', 'Sattvic', 'Bitter'], note: 'Light, iron-rich, quick-cooking evening green.' },
    { en: 'Broccoli', de: 'Brokkoli', sa: 'Haritapuṣpa', deva: 'हरितपुष्प', cat: 'Vegetables', tier: 'ideal', tags: ['Kapha', 'Astringent', 'Sattvic'], note: 'Steamed with ginger & lemon; classic Kapha staple.' },
    { en: 'Arugula / Dandelion Greens', de: 'Rucola / Löwenzahn', sa: 'Tiktaśāka', deva: 'तिक्तशाक', cat: 'Vegetables', tier: 'ideal', tags: ['Kapha', 'Bitter', 'Virgo Gut'], note: 'Bitter digestive tonic; lightens any meal.' },
    { en: 'Green Beans', de: 'Grüne Bohnen', sa: 'Śimbī', deva: 'शिम्बी', cat: 'Vegetables', tier: 'ideal', tags: ['Kapha', 'Sattvic'], note: 'Light, astringent, gentle on stomach.' },
    { en: 'Zucchini', de: 'Zucchini', sa: 'Kūṣmāṇḍa-bheda', deva: 'कूष्माण्ड', cat: 'Vegetables', tier: 'ideal', tags: ['Sattvic', 'Cooling', 'Virgo Gut'], note: 'Easy to digest; great in light ginger soups.' },
    { en: 'Fresh Sprouts (Mung, Broccoli)', de: 'Sprossen (Mung, Brokkoli)', sa: 'Aṅkura', deva: 'अङ्कुर', cat: 'Vegetables', tier: 'ideal', tags: ['Prāṇa', 'Kapha', 'Sattvic'], note: 'High-prana, light, enzyme-rich.' },
    { en: 'Seaweed (Wakame, Kombu, Nori)', de: 'Algen (Wakame, Kombu, Nori)', sa: 'Śaivāla', deva: 'शैवाल', cat: 'Vegetables', tier: 'moderate', tags: ['Water 用神', 'Kapha'], note: 'Mineral-rich Water + iodine for Kapha metabolism (optional in strict land-plant yogic diets).' },
    { en: 'Eggplant', de: 'Aubergine', sa: 'Vārtāka', deva: 'वार्ताक', cat: 'Vegetables', tier: 'moderate', tags: ['Water 用神', 'Kapha'], note: 'Light when roasted with minimal oil; avoid deep-fried.' },
    { en: 'Carrots / Beetroot', de: 'Karotten / Rote Bete', sa: 'Gṛñjana', deva: 'गृञ्जन', cat: 'Vegetables', tier: 'moderate', tags: ['Sattvic'], note: 'Slightly sweet; use in modest amounts with ginger & cumin.' },
    { en: 'Potatoes / Sweet Potatoes', de: 'Kartoffeln / Süßkartoffeln', sa: 'Āluka', deva: 'आलुक', cat: 'Vegetables', tier: 'avoid', tags: ['Heavy Earth 忌神', 'Kapha'], note: 'Heavy, starchy, damp—limit for Kapha.' },
    { en: 'Onion, Garlic, Leeks, Shallots', de: 'Zwiebeln, Knoblauch, Lauch', sa: 'Palāṇḍu / Laśuna', deva: 'पलाण्डु · लशुन', cat: 'Vegetables', tier: 'avoid', tags: ['Non-Sattvic', 'Rajasic'], note: 'Excluded in strict Sattvic yoga (agitates mental stillness).' },
    { en: 'Mushrooms (all kinds)', de: 'Pilze (alle Sorten)', sa: 'Chatraka', deva: 'छत्रक', cat: 'Vegetables', tier: 'avoid', tags: ['Non-Sattvic', 'Tamasic'], note: 'Excluded in Sattvic yogic diet.' },
    { en: 'Raw Tomatoes / Raw Cucumber', de: 'Rohe Tomaten / Gurken', sa: 'Raktaphala / Trapusa', deva: 'त्रपुस', cat: 'Vegetables', tier: 'avoid', tags: ['Fire / Cold'], note: 'Tomatoes are acidic/Fire; cold raw cucumber dampens Kapha.' },

    // LEGUMES
    { en: 'Yellow Split Mung Beans', de: 'Gelbe Mungbohnen (Mung Dal)', sa: 'Mudga', deva: 'मुद्ग', cat: 'Legumes', tier: 'ideal', tags: ['Sattvic #1', 'Kapha', 'Virgo Gut'], note: 'The gold standard: tridoshic, lightest legume, effortless digestion.' },
    { en: 'Black Lentils (Beluga)', de: 'Belugalinsen', sa: 'Kṛṣṇa Masūra', deva: 'कृष्ण मसूर', cat: 'Legumes', tier: 'ideal', tags: ['Water 用神', 'Kapha', 'Sattvic'], note: 'Dark Water-element protein; holds shape nicely in evening bowls.' },
    { en: 'Whole Green Mung Beans', de: 'Grüne Mungbohnen', sa: 'Harita Mudga', deva: 'हरित मुद्ग', cat: 'Legumes', tier: 'ideal', tags: ['Kapha', 'Sattvic'], note: 'Astringent, detoxifying, great sprouted or simmered.' },
    { en: 'Red Lentils', de: 'Rote Linsen', sa: 'Masūra', deva: 'मसूर', cat: 'Legumes', tier: 'ideal', tags: ['Kapha', 'Sattvic'], note: 'Fast 15-min evening soup base with turmeric & ginger.' },
    { en: 'Black Beans / Black Chickpeas', de: 'Schwarze Bohnen / Kala Chana', sa: 'Kṛṣṇa Caṇaka', deva: 'कृष्ण चणक', cat: 'Legumes', tier: 'ideal', tags: ['Water 用神', 'Kapha'], note: 'Soak overnight and cook with cumin, ginger & bay leaf.' },
    { en: 'White Beans (Cannellini / Navy)', de: 'Weiße Bohnen', sa: 'Śveta Śimbī', deva: 'श्वेत शिम्बी', cat: 'Legumes', tier: 'ideal', tags: ['Metal 喜神', 'Kapha'], note: 'White Metal protein; simmer with fennel & rosemary.' },
    { en: 'Chickpeas / Besan Flour', de: 'Kichererbsen / Kichererbsenmehl', sa: 'Caṇaka', deva: 'चणक', cat: 'Legumes', tier: 'moderate', tags: ['Kapha', 'Sattvic'], note: 'Dry and Kapha-friendly; spice well for Virgo digestion.' },
    { en: 'Fresh Tofu (warm, spiced)', de: 'Tofu (warm gewürzt)', sa: 'Rājamāṣa-dadhi', deva: 'राजमाष', cat: 'Legumes', tier: 'moderate', tags: ['Metal 喜神', 'Sattvic'], note: 'Eat warm with ginger/turmeric—never cold out of the pack.' },
    { en: 'Meat, Fish, Shellfish, Eggs', de: 'Fleisch, Fisch, Eier', sa: 'Māṁsa / Aṇḍa', deva: 'मांस · अण्ड', cat: 'Legumes', tier: 'avoid', tags: ['Non-Sattvic'], note: 'Excluded in Sattvic yogic diet (Ahiṁsā अहिंसा).' },

    // GRAINS
    { en: 'Barley (Flakes / Pearled)', de: 'Gerste / Gerstenflocken', sa: 'Yava', deva: 'यव', cat: 'Grains', tier: 'ideal', tags: ['Metal 喜神', 'Kapha #1', 'Sattvic'], note: 'Drying, light, white Metal grain—ideal for morning porridge & soups.' },
    { en: 'Millet', de: 'Hirse', sa: 'Kaṅgu', deva: 'कङ्गु', cat: 'Grains', tier: 'ideal', tags: ['Kapha', 'Sattvic', 'Virgo Gut'], note: 'Light, warming, gluten-free—perfect for morning fruit porridge.' },
    { en: 'Buckwheat', de: 'Buchweizen', sa: 'Kuṭṭu', deva: 'कुट्टु', cat: 'Grains', tier: 'ideal', tags: ['Kapha', 'Warming', 'Sattvic'], note: 'Dry, energizing grain that clears Kapha sluggishness.' },
    { en: 'Quinoa / Amaranth', de: 'Quinoa / Amaranth', sa: 'Rājagiri', deva: 'राजगिरि', cat: 'Grains', tier: 'ideal', tags: ['Kapha', 'Light', 'Sattvic'], note: 'Protein-rich, fluffy, non-mucus-forming.' },
    { en: 'Black / Forbidden Rice', de: 'Schwarzer Reis', sa: 'Kṛṣṇa Śāli', deva: 'कृष्ण शालि', cat: 'Grains', tier: 'moderate', tags: ['Water 用神', 'Sattvic'], note: 'Nourishes BaZi Water; keep portions modest for Kapha.' },
    { en: 'Aged Basmati Rice', de: 'Basmatireis', sa: 'Purāṇa Śāli', deva: 'पुराण शालि', cat: 'Grains', tier: 'moderate', tags: ['Metal 喜神', 'Sattvic'], note: 'Lightest white rice; great in kitchari or restaurant fallback.' },
    { en: 'Dry-Toasted Oats / Rye', de: 'Hafer (trocken) / Roggen', sa: 'Yavikā', deva: 'यविका', cat: 'Grains', tier: 'moderate', tags: ['Kapha'], note: 'Okay dry/crisp; avoid heavy milky oatmeal.' },
    { en: 'Wheat, White Bread, Heavy Pasta', de: 'Weizen, Weißbrot, Nudeln', sa: 'Godhūma', deva: 'गोधूम', cat: 'Grains', tier: 'avoid', tags: ['Heavy Earth 忌神', 'Kapha'], note: 'Sticky, heavy, mucus-forming; drains clarity.' },

    // FRUITS
    { en: 'Pear', de: 'Birne', sa: 'Amṛtaphala', deva: 'अमृतफल', cat: 'Fruits', tier: 'ideal', tags: ['Metal 喜神', 'Kapha', 'Sattvic'], note: 'Classic Metal lung/fluid fruit; wonderful cooked into morning porridge.' },
    { en: 'Crisp / Tart Apple', de: 'Apfel (säuerlich)', sa: 'Seva', deva: 'सेव', cat: 'Fruits', tier: 'ideal', tags: ['Metal 喜神', 'Kapha', 'Sattvic'], note: 'Astringent and light; best cooked with cinnamon & cardamom.' },
    { en: 'Blackberries & Blueberries', de: 'Brombeeren & Blaubeeren', sa: 'Nīlabadarī', deva: 'नीलबदरी', cat: 'Fruits', tier: 'ideal', tags: ['Water 用神', 'Kapha', 'Cooling'], note: 'Dark Water berries; cool Fire without Kapha heaviness.' },
    { en: 'Pomegranate & Cranberries', de: 'Granatapfel & Cranberries', sa: 'Dāḍima', deva: 'दाडिम', cat: 'Fruits', tier: 'ideal', tags: ['Water 用神', 'Kapha', 'Astringent'], note: 'Crisp, astringent, cleansing.' },
    { en: 'Quince / Apricot / Peach', de: 'Quitte / Aprikose / Pfirsich', sa: 'Urumāṇa', deva: 'उरुमाण', cat: 'Fruits', tier: 'ideal', tags: ['Kapha', 'Sattvic'], note: 'Light, gently astringent seasonal fruits.' },
    { en: 'Dark Raisins', de: 'Dunkle Rosinen', sa: 'Drākṣā', deva: 'द्राक्षा', cat: 'Fruits', tier: 'moderate', tags: ['Water 用神', 'Sattvic'], note: '1 tbsp cooked in porridge for gentle natural sweetness.' },
    { en: 'Lemon / Lime', de: 'Zitrone / Limette', sa: 'Nimbūka', deva: 'निम्बूक', cat: 'Fruits', tier: 'moderate', tags: ['Kapha', 'Digestion'], note: 'A squeeze in warm water or greens brightens digestion; don’t overdo sour.' },
    { en: 'Bananas, Avocado, Mango, Dates', de: 'Bananen, Avocado, Mango, Datteln', sa: 'Kadalī / Āmra / Kharjūra', deva: 'कदली · आम्र', cat: 'Fruits', tier: 'avoid', tags: ['Heavy Earth 忌神', 'Kapha'], note: 'Too sweet, dense, and mucus-forming for Kapha.' },

    // SPICES & HERBS
    { en: 'Fresh Ginger', de: 'Frischer Ingwer', sa: 'Ārdraka', deva: 'आर्द्रक', cat: 'Spices & Herbs', tier: 'ideal', tags: ['Metal 喜神', 'Kapha #1', 'Sattvic'], note: 'Universal Kapha digestive spark (Viśvabheṣaja) without harsh Fire.' },
    { en: 'Cardamom', de: 'Kardamom', sa: 'Elā', deva: 'एला', cat: 'Spices & Herbs', tier: 'ideal', tags: ['Metal 喜神', 'Kapha', 'Sattvic'], note: 'Aromatic, clears mucus, uplifts mood.' },
    { en: 'Ceylon Cinnamon', de: 'Ceylon-Zimt', sa: 'Tvak', deva: 'त्वक्', cat: 'Spices & Herbs', tier: 'ideal', tags: ['Kapha', 'Sattvic'], note: 'Warming, balances blood sugar in morning porridge.' },
    { en: 'Turmeric', de: 'Kurkuma', sa: 'Haridrā', deva: 'हरिद्रा', cat: 'Spices & Herbs', tier: 'ideal', tags: ['Kapha', 'Sattvic', 'Cooling Fire'], note: 'Bitter, anti-inflammatory; pair with a pinch of Marica (pepper) + Ghṛta (ghee).' },
    { en: 'Cumin & Coriander', de: 'Kreuzkümmel & Koriander', sa: 'Jīraka / Dhānyaka', deva: 'जीरक · धान्यक', cat: 'Spices & Herbs', tier: 'ideal', tags: ['Virgo Gut', 'Kapha', 'Sattvic'], note: 'Core digestive duo—cooling yet stimulating.' },
    { en: 'Fennel Seeds', de: 'Fenchelsamen', sa: 'Miśreyā', deva: 'मिश्रेया', cat: 'Spices & Herbs', tier: 'ideal', tags: ['Metal 喜神', 'Virgo Gut', 'Sattvic'], note: 'Chew a pinch after meals for calm digestion.' },
    { en: 'Tulsi (Holy Basil) & Peppermint', de: 'Tulsi & Pfefferminze', sa: 'Tulasī / Pūtinā', deva: 'तुलसी · पूतिना', cat: 'Spices & Herbs', tier: 'ideal', tags: ['Metal 喜神', 'Sattvic'], note: 'Clears mind, cools Fire, opens Prāṇa breath.' },
    { en: 'Rosemary, Thyme, Parsley, Cilantro', de: 'Rosmarin, Thymian, Petersilie, Koriander', sa: 'Harita-auṣadhi', deva: 'हरितौषधि', cat: 'Spices & Herbs', tier: 'ideal', tags: ['Kapha', 'Sattvic'], note: 'Bright aromatic herbs for evening bowls & German dishes.' },
    { en: 'Black Pepper', de: 'Schwarzer Pfeffer', sa: 'Marica', deva: 'मरिच', cat: 'Spices & Herbs', tier: 'moderate', tags: ['Kapha', 'Metal'], note: 'Use a small pinch—activates turmeric without overheating 39% BaZi Fire.' },
    { en: 'Rock Salt (Saindhava)', de: 'Steinsalz', sa: 'Saindhava', deva: 'सैन्धव', cat: 'Spices & Herbs', tier: 'moderate', tags: ['Water', 'Sattvic'], note: 'Use lightly; excess salt causes Kapha water retention.' },
    { en: 'Hot Chilies / Cayenne / Vinegar', de: 'Chili / Cayenne / Essig', sa: 'Kaṭuvīrā / Śukta', deva: 'कटुवीरा', cat: 'Spices & Herbs', tier: 'avoid', tags: ['Excess Fire 仇神', 'Rajasic'], note: 'Overheats Aries Moon & dries out weak 癸 Water.' },

    // SEEDS & OILS
    { en: 'Black Sesame Seeds', de: 'Schwarzer Sesam', sa: 'Kṛṣṇa Tila', deva: 'कृष्ण तिल', cat: 'Seeds & Oils', tier: 'ideal', tags: ['Water 用神', 'Sattvic'], note: 'Classic BaZi Water tonic; 1 tsp sprinkle on porridge or greens.' },
    { en: 'Pumpkin & Sunflower Seeds', de: 'Kürbiskerne & Sonnenblumenkerne', sa: 'Kūṣmāṇḍa-bīja', deva: 'बीज', cat: 'Seeds & Oils', tier: 'ideal', tags: ['Kapha', 'Sattvic'], note: 'Light, crunchy, mineral-rich midday bridge.' },
    { en: 'Flax & Soaked Chia Seeds', de: 'Leinsamen & Chiasamen', sa: 'Atasī', deva: 'अतसी', cat: 'Seeds & Oils', tier: 'ideal', tags: ['Water', 'Kapha'], note: 'Light fiber & omega-3 without heavy oiliness.' },
    { en: 'Organic Ghee', de: 'Bio-Ghee', sa: 'Ghṛta', deva: 'घृत', cat: 'Seeds & Oils', tier: 'moderate', tags: ['Sattvic', 'Virgo Gut'], note: '½–1 tsp max; carries spices & supports Agni without Kapha heaviness.' },
    { en: 'Light Olive / Sunflower Oil', de: 'Olivenöl / Sonnenblumenöl', sa: 'Taila', deva: 'तैल', cat: 'Seeds & Oils', tier: 'moderate', tags: ['Kapha'], note: 'Use sparingly; prefer steaming or simmering over frying.' },
    { en: 'Heavy Nuts, Butter, Cheese, Cream', de: 'Schwere Nüsse, Butter, Käse, Sahne', sa: 'Navanīta / Kilāṭa', deva: 'नवनीत', cat: 'Seeds & Oils', tier: 'avoid', tags: ['Heavy Earth 忌神', 'Kapha'], note: 'Cloying and sluggish for Kapha; avoid nut butters & deep frying.' },

    // DRINKS
    { en: 'Warm / Room-Temp Pure Water', de: 'Warmes Wasser', sa: 'Uṣṇodaka', deva: 'उष्णोदक', cat: 'Drinks', tier: 'ideal', tags: ['Water 用神', 'Sattvic'], note: 'Hydrates weak 癸 Water without dampening Kapha Agni.' },
    { en: 'CCF Tea (Cumin-Coriander-Fennel)', de: 'CCF-Tee', sa: 'Jīraka-Dhānyaka-Miśreyā', deva: 'जीरक-धान्यक', cat: 'Drinks', tier: 'ideal', tags: ['Kapha #1', 'Virgo Gut', 'Sattvic'], note: 'Best midday no-lunch companion; keeps mind sharp & light.' },
    { en: 'Tulsi, Ginger, Peppermint, Nettle Tea', de: 'Tulsi-, Ingwer-, Minztee', sa: 'Tulasī-kvātha', deva: 'तुलसी क्वाथ', cat: 'Drinks', tier: 'ideal', tags: ['Metal 喜神', 'Sattvic'], note: 'Caffeine-free, aromatic, gently stimulating.' },
    { en: 'Hibiscus / Roasted Barley Tea', de: 'Hibiskustee / Gerstentee', sa: 'Japā / Yava-jala', deva: 'जपा · यवजल', cat: 'Drinks', tier: 'ideal', tags: ['Water / Metal', 'Cooling'], note: 'Cools excess Fire while staying Kapha-light.' },
    { en: 'Raw Unheated Honey (in warm tea)', de: 'Roher Honig (nicht erhitzt)', sa: 'Madhu', deva: 'मधु', cat: 'Drinks', tier: 'moderate', tags: ['Kapha', 'Sattvic'], note: 'Only Kapha-friendly sweetener—stir into warm (never boiling) tea.' },
    { en: 'Coffee, Black/Green Tea, Alcohol, Ice Drinks', de: 'Kaffee, Schwarz-/Grüntee, Alkohol, Eisgetränke', sa: 'Madya / Śīta-jala', deva: 'मद्य', cat: 'Drinks', tier: 'avoid', tags: ['Fire 仇神', 'Non-Sattvic'], note: 'Caffeine & alcohol agitate Aries Moon & drain 癸 Water; ice shocks digestion.' }
  ],

  cuisines: [
    {
      id: 'indian',
      name: 'Indian / Ayurvedic',
      de: 'Indisch / Vegetarisch',
      sa: 'Bhāratīya',
      deva: 'भारतीय',
      ideal: [
        '<strong>Jain / Sattvic Dal (Mudga / Toor Dal)</strong> — ask for "no onion, no garlic" (Jain-style kitchens know this immediately!).',
        '<strong>Plain Steamed Basmati Rice (Śāli)</strong> + dry-spiced <strong>Aloo Gobi (extra cauliflower, light potato)</strong> or <strong>Bhindi / Okra</strong>.',
        '<strong>Kitchari (Kṛsara)</strong> or light <strong>Vegetable Sabzi</strong> with ginger, cumin, turmeric, and coriander.',
        '<strong>Drinks:</strong> Fresh ginger-lemon-mint hot water or caffeine-free herbal/fennel tea.'
      ],
      compromise: [
        '<strong>Dal Tadka / Dal Fry (no cream/butter)</strong> — even if the base has trace onion/garlic, it is vegetarian, light, and Kapha-friendly.',
        '<strong>Chana Masala (mild, no cream)</strong> or <strong>Palak / Spinach dish without heavy paneer/cream</strong>.',
        '<strong>Tandoori Roti (dry flatbread)</strong> instead of buttered Naan.'
      ],
      avoid: [
        'Creamy sauces (Makhani, Korma, Malai), deep-fried Pakoras/Samosas, heavy Paneer/Lassi, extra-spicy Vindaloo (Fire overload!).'
      ],
      phrases: [
        { de: 'Haben Sie ein leichtes Dal oder Gemüsegericht ohne Sahne, wenig Öl und nicht zu scharf?', en: 'Do you have a light dal or vegetable dish without cream, low oil, and not too spicy?' },
        { de: 'Falls möglich gerne ohne Zwiebeln und Knoblauch (Jain-Art).', en: 'If possible, without onion and garlic (Jain style).' }
      ]
    },
    {
      id: 'asian',
      name: 'Asian (VN / Thai / JP)',
      de: 'Asiatisch',
      sa: 'Pūrva-deśīya',
      deva: 'पूर्वदेशीय',
      ideal: [
        '<strong>Steamed Vegetables + Warm Tofu</strong> with fresh ginger & light rice (ask for sauce on the side).',
        '<strong>Japanese Clear Vegetable Broth / Edamame / Steamed Greens</strong> with a touch of sesame (skip miso if staying strict unfermented).',
        '<strong>Fresh Summer Rolls (Sommerrollen)</strong> with herbs, rice paper, and tofu (skip heavy peanut sauce; ask for light lime-herb dip).'
      ],
      compromise: [
        '<strong>Vietnamese Pho Chay (Vegetarian Broth)</strong> — skip fried tofu, load up on fresh herbs (basil, cilantro, lime, bean sprouts).',
        '<strong>Thai Clear Vegetable Soup (Tom Jued)</strong> or mild stir-fried greens (Pak Choi, broccoli, tofu) with ginger, no oyster/fish sauce.',
        '<strong>Small bowl of plain jasmine/rice</strong> + steamed veggies.'
      ],
      avoid: [
        'Heavy coconut milk curries (too oily/Kapha), deep-fried spring rolls/tempura, peanut sauces, sweet-and-sour glazes, ultra-spicy Thai chilies, mushrooms.'
      ],
      phrases: [
        { de: 'Bitte vegetarisch ohne Fischsauce, ohne Pilze, wenig Öl und nur mild gewürzt.', en: 'Vegetarian without fish sauce, no mushrooms, light oil, and mild spice please.' },
        { de: 'Gerne mit extra gedämpftem Gemüse (Pak Choi / Brokkoli) und frischem Ingwer.', en: 'With extra steamed vegetables (bok choy / broccoli) and fresh ginger please.' }
      ]
    },
    {
      id: 'german',
      name: 'German / European',
      de: 'Deutsch / Bistro',
      sa: 'Pāścātya',
      deva: 'पाश्चात्य',
      ideal: [
        '<strong>Steamed Seasonal Vegetables (Gedämpftes Gemüse)</strong> — asparagus (Spargel without Hollandaise!), cauliflower, broccoli, green beans, fennel—with fresh herbs & a drizzle of olive oil.',
        '<strong>Clear Vegetable Soup (Klare Gemüsesuppe)</strong> without cream or croutons.',
        '<strong>Bitter Leaf Salad (Rucola / Chicorée / Feldsalat)</strong> with pumpkin seeds, lemon juice & light olive oil (best in warmer weather or paired with warm soup).'
      ],
      compromise: [
        '<strong>Lentil Soup (Linsensuppe — vegetarian, no sausage/bacon)</strong> or light <strong>Vegetable Ragout</strong> with a side of buckwheat/millet/rice if available.',
        '<strong>Baked Vegetables (Ofengemüse)</strong> with rosemary & thyme (ask for no cheese gratin and light oil).',
        '<strong>Light Vegetable Risotto or Polenta</strong> (small portion, no heavy parmesan/cream) + bitter greens.'
      ],
      avoid: [
        'Cream sauces (Sahnesoße, Käsespätzle, Hollandaise), heavy wheat bread/pretzels, deep-fried dishes, potato-heavy sides, mushrooms (Pfifferlinge/Champignons), beer/wine.'
      ],
      phrases: [
        { de: 'Könnten Sie das Gemüse bitte gedämpft ohne Sahnesoße und ohne Käse servieren? Gerne mit frischen Kräutern und Zitrone.', en: 'Could you serve the vegetables steamed without cream sauce or cheese? With fresh herbs and lemon please.' },
        { de: 'Bitte ohne Pilze und das Dressing (nur Zitrone & Olivenöl) separat.', en: 'Without mushrooms please, and dressing (just lemon & olive oil) on the side.' }
      ]
    },
    {
      id: 'cafe',
      name: 'Cafés & Travel',
      de: 'Café / Unterwegs',
      sa: 'Yātrā',
      deva: 'यात्रा',
      ideal: [
        '<strong>Fresh Ginger-Mint or Fresh Ginger-Lemon Tea</strong> (Frischer Ingwer-Minz-Tee) — available almost everywhere in Germany!',
        '<strong>Herbal Tea (Kräutertee / Pfefferminz / Fenchel / Rooibos)</strong> — warm, caffeine-free, hydrating.',
        '<strong>Zero-Cook Travel Pack:</strong> 1 crisp pear or apple, a small pouch of pumpkin + black sesame seeds, or a small pack of dark berries.'
      ],
      compromise: [
        '<strong>Clear Vegetable Soup</strong> at a bakery/bistro (skip the white bread roll).',
        '<strong>Simple Grain/Quinoa/Lentil Bowl</strong> (skip feta/cheese, creamy dressing, and avocado; add lemon & herbs).',
        '<strong>Warm Water with Lemon</strong> if nothing clean is on the menu—remember, Kapha thrives on skipping midday meals!'
      ],
      avoid: [
        'Lattes/cappuccinos (dairy + caffeine), pastries/croissants (Earth + Kapha overload), smoothies/cold juices, heavy sandwiches.'
      ],
      phrases: [
        { de: 'Einen frischen Ingwer-Minz-Tee (oder Kräutertee), bitte—ohne Zucker.', en: 'A fresh ginger-mint tea (or herbal tea), please—no sugar.' },
        { de: 'Ein großes Glas stilles Wasser ohne Eis (gerne zimmerwarm).', en: 'A large glass of still water without ice (room temperature if possible).' }
      ]
    }
  ],

  recipes: [
    {
      id: 'mung-ginger-soup',
      name: 'Golden Mung Dal & Fennel Soup',
      de: 'Goldene Mungbohnen-Fenchel-Suppe',
      sa: 'Mudga-Yūṣa',
      deva: 'मुद्ग-यूष',
      time: '25 min',
      elements: ['Metal 喜神', 'Kapha #1', 'Sattvic'],
      summary: 'Light, soothing split mung beans simmered with shaved fennel, ginger, turmeric, and cilantro.',
      ingredients: [
        { item: 'Yellow split mung beans · Gelbe Mungbohnen (Mudga)', aisle: 'Grains & Legumes' },
        { item: 'Fennel bulb · Fenchel (Miśreyā)', aisle: 'Produce' },
        { item: 'Fresh ginger · Ingwer (Ārdraka)', aisle: 'Produce' },
        { item: 'Fresh cilantro · Koriandergrün (Dhānyaka)', aisle: 'Produce' },
        { item: 'Turmeric, cumin, fennel seeds, rock salt', aisle: 'Spices & Tea' },
        { item: 'Organic ghee · Bio-Ghee (Ghṛta)', aisle: 'Spices & Tea' }
      ],
      steps: 'Rinse ½ cup mung dal well. Warm ½ tsp ghee with cumin, fennel seeds, grated ginger & turmeric for 30 sec. Add dal, diced fennel bulb & 3 cups water. Simmer 20 min until creamy-light. Finish with pinch of rock salt, lemon & cilantro.'
    },
    {
      id: 'beluga-daikon-bowl',
      name: 'Beluga Lentil & Daikon Ginger Bowl',
      de: 'Belugalinsen-Rettich-Ingwer-Bowl',
      sa: 'Kṛṣṇa-Masūra & Mūlaka',
      deva: 'कृष्ण-मसूर',
      time: '25 min',
      elements: ['Water 用神', 'Metal 喜神', 'Kapha'],
      summary: 'Deep Water-element black lentils paired with crisp white daikon radish, kale, and black sesame.',
      ingredients: [
        { item: 'Black beluga lentils · Belugalinsen (Kṛṣṇa Masūra)', aisle: 'Grains & Legumes' },
        { item: 'Daikon radish · Weißer Rettich (Mūlaka)', aisle: 'Produce' },
        { item: 'Kale / Lacinato kale · Grünkohl (Kṛṣṇaśāka)', aisle: 'Produce' },
        { item: 'Fresh ginger · Ingwer (Ārdraka)', aisle: 'Produce' },
        { item: 'Black sesame seeds · Schwarzer Sesam (Kṛṣṇa Tila)', aisle: 'Spices & Tea' },
        { item: 'Cumin, coriander, bay leaf, rock salt', aisle: 'Spices & Tea' }
      ],
      steps: 'Simmer ½ cup beluga lentils with a bay leaf & diced daikon for 20 min. Fold in chopped kale, grated ginger, cumin & coriander for the last 4 min. Drain excess broth or serve soupy, topped with lemon & 1 tsp black sesame.'
    },
    {
      id: 'cauli-buckwheat-skillet',
      name: 'Spiced Cauliflower, Spinach & Buckwheat',
      de: 'Gewürzter Blumenkohl mit Spinat & Buchweizen',
      sa: 'Kuṭṭu & Puṣpaśāka',
      deva: 'कुट्टु-शाक',
      time: '22 min',
      elements: ['Metal 喜神', 'Kapha', 'Sattvic'],
      summary: 'Dry-toasted buckwheat with light steamed cauliflower florets, spinach, turmeric, and parsley.',
      ingredients: [
        { item: 'Buckwheat · Buchweizen (Kuṭṭu)', aisle: 'Grains & Legumes' },
        { item: 'Cauliflower · Blumenkohl (Puṣpaśāka)', aisle: 'Produce' },
        { item: 'Fresh spinach · Spinat (Pālakya)', aisle: 'Produce' },
        { item: 'Fresh parsley · Petersilie', aisle: 'Produce' },
        { item: 'Turmeric, cumin, black pepper, rock salt', aisle: 'Spices & Tea' }
      ],
      steps: 'Dry-toast ½ cup buckwheat 2 min, add 1 cup water and simmer 12 min. Steam cauliflower florets with ginger & turmeric until crisp-tender, toss with spinach until wilted, combine with buckwheat, parsley & lemon.'
    },
    {
      id: 'bokchoy-whitebean-broth',
      name: 'Clear Bok Choy & White Bean Broth',
      de: 'Klare Pak-Choi- & Weiße-Bohnen-Brühe',
      sa: 'Śveta-Śimbī Yūṣa',
      deva: 'श्वेत-शिम्बी यूष',
      time: '20 min',
      elements: ['Metal 喜神', 'Water 用神', 'Virgo Gut'],
      summary: 'Hydrating, crisp evening broth with white beans, bok choy, celery, and rosemary.',
      ingredients: [
        { item: 'White beans · Weiße Bohnen (Śveta Śimbī)', aisle: 'Grains & Legumes' },
        { item: 'Bok choy · Pak Choi', aisle: 'Produce' },
        { item: 'Celery · Staudensellerie (Ajamodā)', aisle: 'Produce' },
        { item: 'Fresh ginger · Ingwer (Ārdraka)', aisle: 'Produce' },
        { item: 'Rosemary, thyme, fennel seeds, rock salt', aisle: 'Spices & Tea' }
      ],
      steps: 'Simmer sliced celery, ginger, rosemary & thyme in 3 cups water for 10 min. Add cooked white beans & chopped bok choy; simmer 5 min more. Finish with a tiny drizzle of olive oil & lemon.'
    },
    {
      id: 'red-lentil-broccoli',
      name: 'Light Red Lentil & Broccoli Ginger Pot',
      de: 'Leichter Rote-Linsen-Brokkoli-Topf',
      sa: 'Masūra-Yūṣa',
      deva: 'मसूर-यूष',
      time: '18 min',
      elements: ['Kapha', 'Sattvic', 'Quick'],
      summary: 'Ultra-fast weeknight dinner: red lentils, broccoli florets, coriander, and fresh mint.',
      ingredients: [
        { item: 'Red lentils · Rote Linsen (Masūra)', aisle: 'Grains & Legumes' },
        { item: 'Broccoli · Brokkoli', aisle: 'Produce' },
        { item: 'Fresh mint or cilantro · Minze / Koriander', aisle: 'Produce' },
        { item: 'Fresh ginger · Ingwer (Ārdraka)', aisle: 'Produce' },
        { item: 'Turmeric, coriander, cumin, rock salt', aisle: 'Spices & Tea' }
      ],
      steps: 'Simmer ½ cup red lentils with ginger, turmeric & coriander in 2.5 cups water for 10 min. Add small broccoli florets and cook 5 more min until bright green. Top with fresh mint & lemon.'
    },
    {
      id: 'quinoa-greens-kitchari',
      name: 'Quinoa & Green Mung Light Kitchari',
      de: 'Quinoa-Mungbohnen-Kitchari',
      sa: 'Laghu Kṛsara',
      deva: 'लघु कृसर',
      time: '25 min',
      elements: ['Sattvic', 'Kapha', 'Virgo Gut'],
      summary: 'A lighter, Kapha-friendly twist on classic Ayurvedic kitchari using fluffy quinoa & zucchini.',
      ingredients: [
        { item: 'Quinoa', aisle: 'Grains & Legumes' },
        { item: 'Yellow split mung beans · Gelbe Mungbohnen (Mudga)', aisle: 'Grains & Legumes' },
        { item: 'Zucchini', aisle: 'Produce' },
        { item: 'Arugula or spinach · Rucola / Spinat', aisle: 'Produce' },
        { item: 'Cumin, fennel, turmeric, cardamom, rock salt', aisle: 'Spices & Tea' },
        { item: 'Organic ghee · Bio-Ghee (Ghṛta)', aisle: 'Spices & Tea' }
      ],
      steps: 'Bloom ½ tsp ghee with cumin, fennel, turmeric & a pinch of cardamom. Add ¼ cup quinoa, ¼ cup mung dal, diced zucchini & 3 cups water. Simmer 20 min; fold in fresh arugula/spinach right before serving.'
    },
    {
      id: 'purple-cabbage-blackbean',
      name: 'Warm Purple Cabbage & Black Bean Stir-Steam',
      de: 'Warmer Rotkohl mit Schwarzen Bohnen',
      sa: 'Kṛṣṇa-Caṇaka Śāka',
      deva: 'कृष्ण-चणक शाक',
      time: '20 min',
      elements: ['Water 用神', 'Kapha', 'Sattvic'],
      summary: 'Double Water-element evening plate with cumin, ginger, and crisp pumpkin seeds.',
      ingredients: [
        { item: 'Black beans · Schwarze Bohnen (Kṛṣṇa Caṇaka)', aisle: 'Grains & Legumes' },
        { item: 'Purple cabbage · Rotkohl', aisle: 'Produce' },
        { item: 'Green beans or celery · Grüne Bohnen / Sellerie', aisle: 'Produce' },
        { item: 'Pumpkin seeds · Kürbiskerne', aisle: 'Spices & Tea' },
        { item: 'Cumin, fennel seeds, ginger, rock salt', aisle: 'Spices & Tea' }
      ],
      steps: 'Steam-sauté finely shredded purple cabbage & green beans in a splash of water + ½ tsp olive oil with cumin, fennel & ginger for 10 min. Toss in rinsed black beans to warm through; top with pumpkin seeds & lemon.'
    },
    {
      id: 'barley-kohlrabi-soup',
      name: 'Barley, Kohlrabi & Herb Evening Soup',
      de: 'Gersten-Kohlrabi-Kräutersuppe',
      sa: 'Yava-Peyā',
      deva: 'यव-पेया',
      time: '28 min',
      elements: ['Metal 喜神', 'Kapha #1', 'Sattvic'],
      summary: 'Classic German-inspired Sattvic light soup with pearled barley, kohlrabi, green beans, and parsley.',
      ingredients: [
        { item: 'Pearled barley · Graupen / Gerste (Yava)', aisle: 'Grains & Legumes' },
        { item: 'Kohlrabi', aisle: 'Produce' },
        { item: 'Green beans · Grüne Bohnen (Śimbī)', aisle: 'Produce' },
        { item: 'Fresh parsley · Petersilie', aisle: 'Produce' },
        { item: 'Bay leaf, thyme, ginger, rock salt', aisle: 'Spices & Tea' }
      ],
      steps: 'Simmer ⅓ cup rinsed barley with diced kohlrabi, bay leaf, thyme & ginger in 3.5 cups water for 20 min. Add green beans for the final 6 min. Finish generously with fresh parsley & a pinch of black pepper.'
    },
    {
      id: 'restaurant-night',
      name: 'Restaurant / Dining Out Night',
      de: 'Restaurant-Abend (Siehe Dining-Tab)',
      sa: 'Ānanda Bhojana',
      deva: 'आनन्द भोजन',
      time: 'Flexible',
      elements: ['Joy & Connection', '2-Tier Mode'],
      summary: 'Enjoy dining out! Open the Dining tab for Ideal Sattvic picks, Smart Compromises, and waiter swaps.',
      ingredients: [],
      steps: 'Open the Dining tab, pick your cuisine, take two calm breaths before eating, and enjoy the company.'
    }
  ]
};
