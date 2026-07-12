/* Sample catalog for the static MVP. Replace or extend with licensed retailer/product APIs for production. */
window.PB_DATA = {
  categories: [
    { id: 'makeup', name: 'Makeup', icon: '✦', blurb: 'Complexion, eyes, lips, and color.' },
    { id: 'skincare', name: 'Skincare', icon: '◌', blurb: 'Cleanse, treat, moisturize, and protect.' },
    { id: 'hair', name: 'Haircare', icon: '≈', blurb: 'Wash, condition, repair, and style.' },
    { id: 'body', name: 'Body Care', icon: '◇', blurb: 'Lotion, wash, deodorant, and daily care.' },
    { id: 'fragrance', name: 'Fragrance', icon: '♢', blurb: 'Perfume, cologne, and scent discovery.' },
    { id: 'mens', name: "Men’s Grooming", icon: '◆', blurb: 'Simple face, hair, beard, and body essentials.' }
  ],
  products: [
    {
      id: 'soft-focus-foundation', name: 'Soft Focus Foundation', brand: 'Luma', category: 'makeup', type: 'Foundation', price: 18.99,
      rating: 4.5, quality: 88, value: 92, size: '1 fl oz', shadeRange: 30, icon: 'F', tone: 'rose',
      bestFor: ['Normal skin', 'Beginners', 'Natural finish'], tags: ['drugstore', 'buildable', 'medium coverage'],
      description: 'A buildable liquid foundation designed to even the complexion without a heavy finish.',
      use: 'Apply a small amount from the center of the face outward with fingers, sponge, or brush.',
      ingredients: ['Glycerin', 'Dimethicone', 'Vitamin E'], cautions: ['Patch test if sensitive to silicones'],
      stores: ['Target', 'Walmart', 'Ulta']
    },
    {
      id: 'velvet-wear-foundation', name: 'Velvet Wear Foundation', brand: 'Maison Rue', category: 'makeup', type: 'Foundation', price: 42,
      rating: 4.7, quality: 95, value: 78, size: '1 fl oz', shadeRange: 40, icon: 'F', tone: 'plum',
      bestFor: ['Combination skin', 'Long wear', 'Full coverage'], tags: ['premium', 'long-wear', 'matte'],
      description: 'A long-wear foundation with fuller coverage and a soft matte finish.',
      use: 'Blend one pump over moisturized skin. Build coverage only where needed.',
      ingredients: ['Niacinamide', 'Silica', 'Hyaluronic acid'], cautions: ['Can emphasize very dry areas without prep'],
      stores: ['Sephora', 'Ulta']
    },
    {
      id: 'bright-eye-concealer', name: 'Bright Eye Concealer', brand: 'Luma', category: 'makeup', type: 'Concealer', price: 11.49,
      rating: 4.4, quality: 84, value: 95, size: '0.3 fl oz', shadeRange: 24, icon: 'C', tone: 'peach',
      bestFor: ['Dark circles', 'Dry under-eyes', 'Beginners'], tags: ['hydrating', 'medium coverage', 'drugstore'],
      description: 'A flexible concealer that brightens under-eyes and covers small areas without looking cakey.',
      use: 'Dot sparingly under the eyes or over blemishes, then tap to blend.',
      ingredients: ['Glycerin', 'Squalane', 'Caffeine'], cautions: ['Choose a skin-matching shade for blemishes'],
      stores: ['Target', 'Walmart', 'Ulta']
    },
    {
      id: 'cloud-set-powder', name: 'Cloud Set Powder', brand: 'Nacre', category: 'makeup', type: 'Setting Powder', price: 24,
      rating: 4.6, quality: 91, value: 85, size: '0.35 oz', shadeRange: 8, icon: 'P', tone: 'sand',
      bestFor: ['Oily zones', 'Long wear', 'Photography'], tags: ['finely milled', 'soft matte', 'blurring'],
      description: 'A lightweight setting powder used to reduce shine and help cream products last longer.',
      use: 'Press a small amount onto areas that crease or become shiny.',
      ingredients: ['Silica', 'Mica', 'Rice starch'], cautions: ['Too much can appear dry or textured'],
      stores: ['Ulta', 'Sephora']
    },
    {
      id: 'daily-flush-blush', name: 'Daily Flush Cream Blush', brand: 'Petal & Co.', category: 'makeup', type: 'Blush', price: 16,
      rating: 4.6, quality: 89, value: 90, size: '0.18 oz', shadeRange: 12, icon: 'B', tone: 'coral',
      bestFor: ['Natural makeup', 'Dry skin', 'Quick routines'], tags: ['cream', 'dewy', 'blendable'],
      description: 'A cream blush that adds natural-looking color and blends easily with fingers.',
      use: 'Tap onto the apples of the cheeks and blend upward.',
      ingredients: ['Squalane', 'Jojoba esters', 'Vitamin E'], cautions: ['Set lightly if skin is very oily'],
      stores: ['Target', 'Ulta']
    },
    {
      id: 'lift-mascara', name: 'Lift & Define Mascara', brand: 'Arc', category: 'makeup', type: 'Mascara', price: 13.99,
      rating: 4.5, quality: 86, value: 94, size: '0.33 fl oz', shadeRange: 3, icon: 'M', tone: 'ink',
      bestFor: ['Everyday wear', 'Definition', 'Sensitive eyes'], tags: ['lengthening', 'washable', 'beginner-friendly'],
      description: 'A defining mascara that separates and lengthens lashes with minimal clumping.',
      use: 'Wiggle the brush at the lash root, then pull through to the tips.',
      ingredients: ['Carnauba wax', 'Panthenol', 'Rice bran wax'], cautions: ['Replace approximately every three months after opening'],
      stores: ['Target', 'Walmart', 'Ulta']
    },
    {
      id: 'satin-lip-color', name: 'Satin Lip Color', brand: 'Maison Rue', category: 'makeup', type: 'Lipstick', price: 29,
      rating: 4.7, quality: 94, value: 80, size: '0.12 oz', shadeRange: 28, icon: 'L', tone: 'berry',
      bestFor: ['Comfort', 'Events', 'Classic looks'], tags: ['satin', 'pigmented', 'premium'],
      description: 'A creamy lipstick that balances rich color with a comfortable satin finish.',
      use: 'Apply directly or with a lip brush. Blot once for longer wear.',
      ingredients: ['Castor oil', 'Shea butter', 'Vitamin E'], cautions: ['Deep shades may transfer without liner or blotting'],
      stores: ['Sephora', 'Ulta']
    },
    {
      id: 'gentle-gel-cleanser', name: 'Gentle Gel Cleanser', brand: 'Clearkind', category: 'skincare', type: 'Cleanser', price: 12.99,
      rating: 4.7, quality: 90, value: 96, size: '6 fl oz', icon: 'G', tone: 'aqua',
      bestFor: ['Sensitive skin', 'Normal skin', 'Daily use'], tags: ['fragrance-free', 'gentle', 'barrier-friendly'],
      description: 'A low-foam cleanser designed to remove daily oil and sunscreen without a stripped feeling.',
      use: 'Massage onto damp skin for 30–60 seconds and rinse with lukewarm water.',
      ingredients: ['Glycerin', 'Betaine', 'Panthenol'], cautions: ['A separate first cleanse may be needed for heavy makeup'],
      stores: ['Target', 'Walmart']
    },
    {
      id: 'barrier-cream', name: 'Barrier Support Cream', brand: 'Clearkind', category: 'skincare', type: 'Moisturizer', price: 17.99,
      rating: 4.8, quality: 94, value: 94, size: '2.5 fl oz', icon: 'C', tone: 'mint',
      bestFor: ['Dry skin', 'Sensitive skin', 'Night routines'], tags: ['ceramides', 'fragrance-free', 'rich'],
      description: 'A richer moisturizer designed to reduce dryness and support the skin barrier.',
      use: 'Apply after water-based treatments. Use a smaller amount during the day.',
      ingredients: ['Ceramides', 'Squalane', 'Glycerin'], cautions: ['May feel heavy on very oily skin'],
      stores: ['Target', 'Walmart', 'Ulta']
    },
    {
      id: 'daily-shield-spf', name: 'Daily Shield SPF 50', brand: 'Solace', category: 'skincare', type: 'Sunscreen', price: 19.99,
      rating: 4.6, quality: 92, value: 91, size: '1.7 fl oz', icon: '50', tone: 'sun',
      bestFor: ['Daily protection', 'Under makeup', 'Most skin types'], tags: ['spf 50', 'lightweight', 'no white cast'],
      description: 'A lightweight broad-spectrum sunscreen intended for daily facial use.',
      use: 'Apply generously as the final morning skincare step and reapply as needed.',
      ingredients: ['Modern UV filters', 'Glycerin', 'Vitamin E'], cautions: ['Sunscreen performance depends on applying enough product'],
      stores: ['Target', 'Ulta', 'Amazon']
    },
    {
      id: 'niacinamide-serum', name: 'Balance Niacinamide Serum', brand: 'Element 5', category: 'skincare', type: 'Serum', price: 14,
      rating: 4.4, quality: 87, value: 94, size: '1 fl oz', icon: 'N', tone: 'lilac',
      bestFor: ['Visible oil', 'Uneven tone', 'Simple routines'], tags: ['niacinamide', 'zinc', 'water-based'],
      description: 'A niacinamide serum designed to support a more balanced-looking complexion.',
      use: 'Apply two to three drops after cleansing and before moisturizer.',
      ingredients: ['Niacinamide 5%', 'Zinc PCA', 'Panthenol'], cautions: ['Stop if persistent irritation occurs'],
      stores: ['Target', 'Ulta']
    },
    {
      id: 'retinol-night-serum', name: 'Renew Retinol Night Serum', brand: 'Element 5', category: 'skincare', type: 'Retinol', price: 28,
      rating: 4.5, quality: 91, value: 86, size: '1 fl oz', icon: 'R', tone: 'night',
      bestFor: ['Experienced users', 'Texture', 'Night routines'], tags: ['retinol', 'encapsulated', 'night use'],
      description: 'A beginner-to-intermediate retinol serum intended for gradual nighttime use.',
      use: 'Begin one or two nights weekly, using a pea-sized amount over dry skin.',
      ingredients: ['Encapsulated retinol', 'Squalane', 'Bisabolol'], cautions: ['Can cause irritation', 'Use daytime sunscreen', 'Ask a clinician about use during pregnancy'],
      stores: ['Ulta', 'Sephora']
    },
    {
      id: 'hydration-shampoo', name: 'Hydration Wash Shampoo', brand: 'Root Theory', category: 'hair', type: 'Shampoo', price: 14.99,
      rating: 4.5, quality: 87, value: 91, size: '12 fl oz', icon: 'S', tone: 'ocean',
      bestFor: ['Dry hair', 'Weekly washing', 'Wavy hair'], tags: ['moisturizing', 'sulfate-free', 'softening'],
      description: 'A moisturizing shampoo that cleanses while helping dry lengths retain softness.',
      use: 'Concentrate at the scalp and let the lather rinse through the lengths.',
      ingredients: ['Betaine', 'Aloe', 'Panthenol'], cautions: ['May be too conditioning for very fine oily hair'],
      stores: ['Target', 'Walmart', 'Ulta']
    },
    {
      id: 'repair-mask', name: 'Bond Repair Mask', brand: 'Root Theory', category: 'hair', type: 'Hair Mask', price: 23,
      rating: 4.7, quality: 93, value: 88, size: '8 fl oz', icon: 'R', tone: 'copper',
      bestFor: ['Damaged hair', 'Color-treated hair', 'Breakage'], tags: ['repair', 'weekly', 'conditioning'],
      description: 'A concentrated conditioning mask for hair stressed by heat, color, or mechanical damage.',
      use: 'Apply from mid-lengths to ends after shampooing. Leave on for 5–10 minutes.',
      ingredients: ['Amino acids', 'Ceramides', 'Plant oils'], cautions: ['Avoid overuse if hair becomes stiff or coated'],
      stores: ['Target', 'Ulta']
    },
    {
      id: 'curl-cream', name: 'Flexible Curl Cream', brand: 'Patterned', category: 'hair', type: 'Styler', price: 17,
      rating: 4.6, quality: 89, value: 90, size: '8 fl oz', icon: '≈', tone: 'violet',
      bestFor: ['Wavy hair', 'Curly hair', 'Soft hold'], tags: ['curl definition', 'soft hold', 'humidity support'],
      description: 'A leave-in styling cream that supports curl definition without a hard cast.',
      use: 'Work a small amount through wet hair and scrunch. Air-dry or diffuse.',
      ingredients: ['Aloe', 'Jojoba oil', 'Film-forming polymer'], cautions: ['Start with a small amount on fine hair'],
      stores: ['Target', 'Ulta']
    },
    {
      id: 'daily-body-lotion', name: 'Daily Comfort Body Lotion', brand: 'Kindbody', category: 'body', type: 'Body Lotion', price: 9.99,
      rating: 4.7, quality: 88, value: 97, size: '16 fl oz', icon: 'L', tone: 'cream',
      bestFor: ['Dry skin', 'Daily use', 'Fragrance-sensitive users'], tags: ['fragrance-free', 'ceramides', 'value'],
      description: 'A simple fragrance-free body lotion designed for everyday moisture.',
      use: 'Apply after bathing while skin is still slightly damp.',
      ingredients: ['Ceramides', 'Glycerin', 'Shea butter'], cautions: ['Patch test on very reactive skin'],
      stores: ['Walmart', 'Target']
    },
    {
      id: 'fresh-deodorant', name: 'Fresh Balance Deodorant', brand: 'Kindbody', category: 'body', type: 'Deodorant', price: 7.49,
      rating: 4.3, quality: 82, value: 91, size: '2.6 oz', icon: 'D', tone: 'sage',
      bestFor: ['Daily use', 'Light fragrance', 'Sensitive skin'], tags: ['deodorant', 'aluminum-free', 'gentle'],
      description: 'An aluminum-free deodorant designed to manage odor with a light clean scent.',
      use: 'Apply to clean, dry underarms. Allow skin to dry before dressing.',
      ingredients: ['Magnesium hydroxide', 'Arrowroot', 'Coconut-derived emollients'], cautions: ['This is not an antiperspirant and will not stop sweating'],
      stores: ['Walmart', 'Target', 'Amazon']
    },
    {
      id: '24h-antiperspirant', name: '24H Dry Antiperspirant', brand: 'Shieldworks', category: 'body', type: 'Antiperspirant', price: 6.99,
      rating: 4.6, quality: 86, value: 95, size: '2.7 oz', icon: '24', tone: 'steel',
      bestFor: ['Sweat control', 'Workdays', 'Warm weather'], tags: ['antiperspirant', 'odor control', 'value'],
      description: 'An antiperspirant intended to reduce underarm sweating while controlling odor.',
      use: 'Apply a thin layer to dry underarms, ideally at night for best antiperspirant performance.',
      ingredients: ['Aluminum zirconium', 'Cyclopentasiloxane', 'Fragrance'], cautions: ['May irritate freshly shaved skin'],
      stores: ['Walmart', 'Target']
    },
    {
      id: 'citrus-veil', name: 'Citrus Veil Eau de Parfum', brand: 'Atelier North', category: 'fragrance', type: 'Perfume', price: 72,
      rating: 4.6, quality: 92, value: 82, size: '1.7 fl oz', icon: 'CV', tone: 'citrus',
      bestFor: ['Daytime', 'Spring and summer', 'Fresh scent lovers'], tags: ['citrus', 'musk', 'fresh'],
      description: 'A bright citrus fragrance drying down to clean musk and soft woods.',
      use: 'Spray lightly on pulse points or clothing from a short distance.',
      ingredients: ['Bergamot accord', 'Neroli accord', 'Clean musk'], cautions: ['Fragrance can irritate sensitive skin'],
      stores: ['Sephora', 'Ulta']
    },
    {
      id: 'midnight-amber', name: 'Midnight Amber Eau de Parfum', brand: 'Atelier North', category: 'fragrance', type: 'Perfume', price: 88,
      rating: 4.8, quality: 96, value: 80, size: '1.7 fl oz', icon: 'MA', tone: 'amber',
      bestFor: ['Evening', 'Fall and winter', 'Warm scent lovers'], tags: ['amber', 'vanilla', 'woods'],
      description: 'A warm amber fragrance with vanilla, resin, and smooth woods.',
      use: 'Use one to three sprays depending on environment and sensitivity.',
      ingredients: ['Amber accord', 'Vanilla accord', 'Sandalwood accord'], cautions: ['Strong projection; apply conservatively in close spaces'],
      stores: ['Sephora']
    },
    {
      id: 'clean-woods-cologne', name: 'Clean Woods Eau de Toilette', brand: 'Field Standard', category: 'mens', type: 'Cologne', price: 48,
      rating: 4.5, quality: 88, value: 86, size: '3.4 fl oz', icon: 'CW', tone: 'forest',
      bestFor: ['Everyday wear', 'Office', 'Fresh woody scents'], tags: ['cologne', 'woody', 'fresh'],
      description: 'A clean woody cologne with citrus opening notes and a restrained cedar dry-down.',
      use: 'Apply one to three sprays to the chest or neck.',
      ingredients: ['Citrus accord', 'Cedar accord', 'Vetiver accord'], cautions: ['Avoid spraying onto irritated skin'],
      stores: ['Target', 'Ulta']
    },
    {
      id: 'mens-face-wash', name: 'Simple Daily Face Wash', brand: 'Field Standard', category: 'mens', type: 'Face Wash', price: 10.99,
      rating: 4.6, quality: 86, value: 95, size: '6 fl oz', icon: 'FW', tone: 'slate',
      bestFor: ['Beginners', 'Normal skin', 'Daily use'], tags: ['simple', 'fragrance-free', 'gentle'],
      description: 'A straightforward facial cleanser for users who want a minimal grooming routine.',
      use: 'Massage onto wet skin for 30 seconds, then rinse.',
      ingredients: ['Glycerin', 'Betaine', 'Panthenol'], cautions: ['Do not scrub aggressively'],
      stores: ['Walmart', 'Target']
    },
    {
      id: 'mens-moisturizer-spf', name: 'Daily Face Lotion SPF 30', brand: 'Field Standard', category: 'mens', type: 'Moisturizer + SPF', price: 15.99,
      rating: 4.5, quality: 88, value: 92, size: '3 fl oz', icon: '30', tone: 'blue',
      bestFor: ['Beginners', 'Morning routines', 'Normal to dry skin'], tags: ['spf 30', 'moisturizer', 'two-in-one'],
      description: 'A simple daytime face lotion combining moisture with broad-spectrum sun protection.',
      use: 'Apply generously to the face and neck as the final morning step.',
      ingredients: ['UV filters', 'Glycerin', 'Niacinamide'], cautions: ['Reapplication is still needed during extended sun exposure'],
      stores: ['Walmart', 'Target', 'Amazon']
    },
    {
      id: 'beard-softener', name: 'Beard Softening Oil', brand: 'Field Standard', category: 'mens', type: 'Beard Oil', price: 13.99,
      rating: 4.4, quality: 85, value: 90, size: '1 fl oz', icon: 'BO', tone: 'brown',
      bestFor: ['Short to medium beards', 'Dry facial hair', 'Daily grooming'], tags: ['beard care', 'softening', 'light scent'],
      description: 'A lightweight beard oil designed to soften facial hair and reduce dry skin beneath it.',
      use: 'Warm two to five drops between palms and work through a clean beard.',
      ingredients: ['Jojoba oil', 'Argan oil', 'Squalane'], cautions: ['Use sparingly to avoid a greasy finish'],
      stores: ['Target', 'Amazon']
    }
  ],
  guides: [
    {
      id: 'foundation-vs-concealer', title: 'Foundation vs. Concealer', category: 'Makeup Basics', time: '3 min',
      summary: 'Understand what each complexion product does and when you need one, both, or neither.',
      sections: [
        ['Foundation', 'Foundation evens the appearance of larger areas of the face. Coverage can range from sheer to full.'],
        ['Concealer', 'Concealer is more concentrated and is normally used on dark circles, blemishes, redness, or smaller areas.'],
        ['Simple rule', 'Use foundation for overall evening and concealer for targeted coverage. Start with less product than you think you need.']
      ]
    },
    {
      id: 'deodorant-vs-antiperspirant', title: 'Deodorant vs. Antiperspirant', category: 'Body Care', time: '2 min',
      summary: 'One primarily manages odor; the other is designed to reduce sweating.',
      sections: [
        ['Deodorant', 'Deodorant helps control odor but generally does not stop perspiration.'],
        ['Antiperspirant', 'Antiperspirant uses approved active ingredients to temporarily reduce underarm sweating and usually also manages odor.'],
        ['Choosing', 'Pick deodorant when odor control is the priority. Pick antiperspirant when reducing sweat is important.']
      ]
    },
    {
      id: 'simple-mens-routine', title: 'A Simple Men’s Grooming Routine', category: 'Men’s Grooming', time: '4 min',
      summary: 'A no-confusion starter routine using only the essentials.',
      sections: [
        ['Morning', 'Wash or rinse the face, then apply a moisturizer with sunscreen. Use deodorant or antiperspirant as needed.'],
        ['Evening', 'Cleanse the face and apply a basic moisturizer.'],
        ['Optional', 'Add beard oil, styling product, or fragrance only when it solves a specific need or fits your preference.']
      ]
    },
    {
      id: 'skincare-order', title: 'What Order Should Skincare Go In?', category: 'Skincare Basics', time: '4 min',
      summary: 'A practical order for building a routine without unnecessary complexity.',
      sections: [
        ['Morning', 'Cleanser, optional water-based treatment, moisturizer, sunscreen.'],
        ['Evening', 'Makeup or sunscreen removal, cleanser, treatment, moisturizer.'],
        ['Key principle', 'Apply lighter water-based products before heavier creams, but do not force every product into one routine.']
      ]
    },
    {
      id: 'perfume-vs-cologne', title: 'Perfume, Cologne, and Fragrance Strength', category: 'Fragrance', time: '3 min',
      summary: 'Learn why fragrance labels often describe concentration rather than gender.',
      sections: [
        ['Eau de parfum', 'Typically has a higher fragrance-oil concentration and often lasts longer than eau de toilette.'],
        ['Eau de toilette', 'Usually lighter and may be easier for daytime or warm weather.'],
        ['Cologne', 'The word is commonly used for men’s fragrance, but eau de cologne technically refers to a lighter concentration style.']
      ]
    },
    {
      id: 'quality-vs-price', title: 'Does Expensive Mean Better?', category: 'Smart Shopping', time: '5 min',
      summary: 'Separate packaging, formula performance, brand positioning, and actual value.',
      sections: [
        ['Price', 'Price can reflect ingredients, packaging, marketing, distribution, and brand positioning. It does not guarantee better results.'],
        ['Quality', 'Quality should be judged by performance, consistency, usability, wear, compatibility, and formulation—not price alone.'],
        ['Value', 'A strong value product performs well for its cost and fits the buyer’s actual needs.']
      ]
    }
  ]
};
