export type ShopRegistrationFieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'email'
  | 'tel'
  | 'select'
  | 'multiselect'
  | 'checkbox'
  | 'radio'
  | 'toggle';

export interface ShopRegistrationField {
  key: string;
  label: string;
  type: ShopRegistrationFieldType;
  required: boolean;
  placeholder?: string;
  options?: string[];
  helpText?: string;
  conditionalOn?: string;
}

export interface ShopCategoryConfig {
  categoryId: string;
  subcategories: string[];
  fields: ShopRegistrationField[];
}

// export const COMMON_SHOP_FIELDS: ShopRegistrationField[] = [
//   {
//     key: 'openingHours',
//     label: 'Opening hours',
//     type: 'text',
//     required: false,
//     placeholder: 'e.g., 9:00 AM - 9:00 PM'
//   },
//   {
//     key: 'deliveryAvailable',
//     label: 'Home delivery available',
//     type: 'toggle',
//     required: false
//   },
//   {
//     key: 'deliveryArea',
//     label: 'Delivery area',
//     type: 'textarea',
//     required: false,
//     placeholder: 'Areas or PIN codes covered',
//     conditionalOn: 'deliveryAvailable'
//   }
// ];

// export const SHOP_CATEGORY_CONFIGS: ShopCategoryConfig[] = [
//   // 1. Electronics
//   {
//     categoryId: 'electronics',
//     subcategories: ['Mobile Phones', 'Computers & Laptops', 'Televisions', 'Audio & Speakers', 'Cameras', 'Smart Home', 'Electronics Accessories'],
//     fields: [
//       { key: 'productsSold', label: 'Main products sold', type: 'textarea', required: true, placeholder: 'List your main products' },
//       { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Samsung', 'Apple', 'Sony', 'LG', 'HP', 'Dell', 'Lenovo', 'Xiaomi', 'Other'] },
//       { key: 'productCondition', label: 'Product condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
//       { key: 'repairServices', label: 'Repair services available', type: 'toggle', required: false },
//       { key: 'warrantyAvailable', label: 'Warranty available', type: 'toggle', required: false },
//       { key: 'installationServices', label: 'Installation services available', type: 'toggle', required: false }
//     ]
//   },

//   // 2. Fashion & Apparel
//   {
//     categoryId: 'fashion',
//     subcategories: ["Men's Clothing", "Women's Clothing", "Kids' Clothing", 'Footwear', 'Bags', 'Fashion Watches', 'Fashion Accessories'],
//     fields: [
//       { key: 'targetAudience', label: 'Target audience', type: 'multiselect', required: true, options: ['Men', 'Women', 'Kids', 'Unisex'] },
//       { key: 'clothingTypes', label: 'Clothing types', type: 'multiselect', required: false, options: ['Casual', 'Formal', 'Ethnic', 'Sportswear', 'Winterwear'] },
//       { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local Brands', 'National Brands', 'International Brands', 'Private Label'] },
//       { key: 'sizes', label: 'Available sizes', type: 'multiselect', required: false, options: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'Custom'] },
//       { key: 'colors', label: 'Available colors', type: 'text', required: false, placeholder: 'e.g., Black, blue, neutral colors' },
//       { key: 'style', label: 'Style', type: 'radio', required: true, options: ['Traditional', 'Western', 'Both'] },
//       { key: 'customStitching', label: 'Custom stitching available', type: 'toggle', required: false },
//       { key: 'alterationServices', label: 'Alteration services available', type: 'toggle', required: false },
//       { key: 'returnPolicy', label: 'Return and exchange policy', type: 'textarea', required: false, placeholder: 'Explain return and exchange conditions' },
//       { key: 'priceRange', label: 'Price range', type: 'text', required: false, placeholder: 'Budget, mid-range, premium, or a custom range' }
//     ]
//   },

//   // 3. Home & Living
//   {
//     categoryId: 'home',
//     subcategories: ['Furniture', 'Kitchen Appliances', 'Cookware', 'Home Decor', 'Lighting', 'Bedding'],
//     fields: [
//       { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local Brands', 'National Brands', 'Imported Brands', 'Private Label'] },
//       { key: 'productMaterial', label: 'Product material', type: 'multiselect', required: false, options: ['Wood', 'Metal', 'Plastic', 'Glass', 'Fabric', 'Ceramic', 'Mixed'] },
//       { key: 'customFurniture', label: 'Custom furniture available', type: 'toggle', required: false },
//       { key: 'installationServices', label: 'Installation services available', type: 'toggle', required: false },
//       { key: 'warrantyAvailable', label: 'Warranty available', type: 'toggle', required: false }
//     ]
//   },

//   // 4. Beauty & Personal Care
//   {
//     categoryId: 'beauty',
//     subcategories: ['Skincare', 'Haircare', 'Makeup & Cosmetics', 'Fragrances', 'Personal Grooming'],
//     fields: [
//       { key: 'productsSold', label: 'Product categories', type: 'multiselect', required: true, options: ['Skincare', 'Haircare', 'Makeup & Cosmetics', 'Grooming', 'Fragrances'] },
//       { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Luxury', 'International', 'Indian', 'Natural', 'Private Label'] },
//       { key: 'targetAudience', label: 'Product audience', type: 'multiselect', required: true, options: ['Men', 'Women', 'Unisex'] },
//       { key: 'organicNatural', label: 'Organic / natural products available', type: 'toggle', required: false },
//       { key: 'salonProducts', label: 'Salon-related products available', type: 'toggle', required: false },
//       { key: 'expiryTracking', label: 'Product expiry tracking capability', type: 'toggle', required: false }
//     ]
//   },

//   // 5. Sports & Fitness
//   {
//     categoryId: 'sports',
//     subcategories: ['Fitness Equipment', 'Sportswear', 'Outdoor Gear', 'Camping', 'Cycling', 'Sports Accessories'],
//     fields: [
//       { key: 'sportsTypes', label: 'Sports types', type: 'multiselect', required: false, options: ['Cricket', 'Football', 'Gym & Fitness', 'Running', 'Cycling', 'Swimming', 'Camping'] },
//       { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local', 'National', 'International', 'Private Label'] },
//       { key: 'sizes', label: 'Available sizes', type: 'multiselect', required: false, options: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom'] },
//       { key: 'productCondition', label: 'Product condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
//       { key: 'equipmentRental', label: 'Equipment rental available', type: 'toggle', required: false },
//       { key: 'repairServices', label: 'Repair services available', type: 'toggle', required: false }
//     ]
//   },

//   // 6. Books & Stationery
//   {
//     categoryId: 'books',
//     subcategories: ['Fiction', 'Non-fiction', 'Educational Books', 'School Books', 'Competitive Exam Books', 'Stationery'],
//     fields: [
//       { key: 'bookCategories', label: 'Book categories', type: 'multiselect', required: false, options: ['Fiction', 'Non-fiction', 'Educational', 'Religious', 'Children', 'Comics', 'Academic'] },
//       { key: 'languages', label: 'Language availability', type: 'multiselect', required: true, options: ['English', 'Hindi', 'Gujarati', 'Regional Language', 'Other'] },
//       { key: 'publishers', label: 'Available publishers', type: 'text', required: false, placeholder: 'Enter major publishers or school boards' },
//       { key: 'productCondition', label: 'Book condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
//       { key: 'customPrinting', label: 'Custom printing available', type: 'toggle', required: false },
//       { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false }
//     ]
//   },

//   // 7. Toys & Games
//   {
//     categoryId: 'toys',
//     subcategories: ['Educational Toys', 'Board Games', 'Action Figures', 'Baby Toys', 'Outdoor Toys', 'Electronic Games'],
//     fields: [
//       { key: 'ageGroups', label: 'Age groups', type: 'multiselect', required: true, options: ['0–2', '3–5', '6–8', '9–12', '13+', 'All Ages'] },
//       { key: 'toyTypes', label: 'Toy types', type: 'multiselect', required: false, options: ['Educational', 'Board Games', 'Indoor', 'Outdoor', 'Electronic', 'Gift Toys'] },
//       { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local', 'National', 'International', 'Private Label'] },
//       { key: 'productCondition', label: 'Product condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
//       { key: 'licensesCertifications', label: 'Safety certification details', type: 'textarea', required: false, placeholder: 'Certifications or safety standards, if applicable' },
//       { key: 'giftWrapping', label: 'Gift wrapping available', type: 'toggle', required: false }
//     ]
//   },

//   // 8. Supermarkets & Kirana
//   {
//     categoryId: 'supermarkets-kirana',
//     subcategories: ['Supermarkets', 'Kirana Stores', 'Packaged Food & Snacks', 'Beverages', 'Household Essentials', 'Frozen Food'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Grains & Pulses', 'Packaged Food', 'Snacks', 'Beverages', 'Household Essentials', 'Personal Care', 'Frozen Food', 'Fresh Produce'] },
//       { key: 'organicProducts', label: 'Organic products available', type: 'toggle', required: false },
//       { key: 'frozenFood', label: 'Frozen food available', type: 'toggle', required: false },
//       { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false },
//       { key: 'minimumOrderAmount', label: 'Minimum order amount', type: 'number', required: false, placeholder: '0' },
//       { key: 'fssaiLicense', label: 'FSSAI license details', type: 'text', required: false, placeholder: 'Enter FSSAI license number' }
//     ]
//   },

//   // 9. Automotive & Spare Parts
//   {
//     categoryId: 'automotive',
//     subcategories: ['Car Accessories', 'Bike Accessories', 'Spare Parts', 'Tyres & Batteries', 'Vehicle Electronics', 'Car Care', 'Auto Tools'],
//     fields: [
//       { key: 'vehicleTypes', label: 'Vehicle types supported', type: 'multiselect', required: true, options: ['Car', 'Motorcycle', 'Scooter', 'Commercial Vehicle', 'Electric Vehicle'] },
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Accessories', 'Spare Parts', 'Tyres & Batteries', 'Vehicle Electronics', 'Car Care', 'Tools'] },
//       { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local', 'National', 'International', 'OEM', 'Private Label'] },
//       { key: 'productCondition', label: 'Product condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
//       { key: 'installationServices', label: 'Installation services available', type: 'toggle', required: false },
//       { key: 'repairServices', label: 'Repair services available', type: 'toggle', required: false },
//       { key: 'warrantyAvailable', label: 'Warranty available', type: 'toggle', required: false }
//     ]
//   },

//   // 10. Health & Wellness
//   {
//     categoryId: 'health',
//     subcategories: ['Vitamins & Supplements', 'Sports Nutrition', 'Personal Wellness', 'Fitness Trackers', 'Health Accessories'],
//     fields: [
//       { key: 'productsSold', label: 'Product types', type: 'multiselect', required: true, options: ['Vitamins', 'Supplements', 'Sports Nutrition', 'Personal Wellness', 'Fitness Trackers', 'Health Accessories'] },
//       { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local', 'National', 'International', 'Private Label'] },
//       { key: 'organicNatural', label: 'Organic / natural products available', type: 'toggle', required: false },
//       { key: 'expiryTracking', label: 'Product expiry tracking capability', type: 'toggle', required: false },
//       { key: 'licensesCertifications', label: 'Applicable licenses and certifications', type: 'textarea', required: false, placeholder: 'Enter applicable license or certification details' }
//     ]
//   },

//   // 11. Restaurants & Food Services
//   {
//     categoryId: 'restaurants',
//     subcategories: ['Restaurants', 'Fast Food', 'Cafes & Coffee Shops', 'Pizza & Burger Shops', 'Tiffin & Meal Services', 'Street Food', 'Juice & Shake Shops', 'Cloud Kitchens'],
//     fields: [
//       { key: 'cuisines', label: 'Cuisines available', type: 'multiselect', required: false, options: ['Gujarati', 'Punjabi', 'South Indian', 'North Indian', 'Chinese', 'Italian', 'Mexican', 'Continental', 'Other'] },
//       { key: 'foodTypes', label: 'Food types', type: 'multiselect', required: true, options: ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain'] },
//       { key: 'dineIn', label: 'Dine-in available', type: 'toggle', required: false },
//       { key: 'takeaway', label: 'Takeaway available', type: 'toggle', required: false },
//       { key: 'fssaiLicense', label: 'FSSAI license number', type: 'text', required: false, placeholder: 'Enter FSSAI license number' }
//     ]
//   },

//   // 12. Bakery & Sweets
//   {
//     categoryId: 'bakery',
//     subcategories: ['Bakery', 'Cake Shops', 'Sweet Shops', 'Chocolate Shops', 'Ice Cream Shops', 'Dessert Shops'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Cakes', 'Bread', 'Pastries', 'Cookies', 'Sweets', 'Chocolates', 'Ice Cream', 'Namkeen'] },
//       { key: 'customOrders', label: 'Custom orders available', type: 'toggle', required: false },
//       { key: 'egglessProducts', label: 'Eggless products available', type: 'toggle', required: false },
//       { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false },
//       { key: 'fssaiLicense', label: 'FSSAI license number', type: 'text', required: false, placeholder: 'Enter FSSAI license number' }
//     ]
//   },

//   // 13. Fruits & Vegetables
//   {
//     categoryId: 'fruits-vegetables',
//     subcategories: ['Fruit Shops', 'Vegetable Shops', 'Fruit & Vegetable Markets', 'Organic Produce', 'Cut Fruits'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Fresh Fruits', 'Vegetables', 'Leafy Vegetables', 'Exotic Fruits', 'Organic Produce', 'Cut Fruits'] },
//       { key: 'organicProducts', label: 'Organic products available', type: 'toggle', required: false },
//       { key: 'dailyFreshStock', label: 'Daily fresh stock available', type: 'toggle', required: false },
//       { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false }
//     ]
//   },

//   // 14. Medical & Pharmacy
//   {
//     categoryId: 'medical',
//     subcategories: ['Medical Stores', 'Pharmacies', 'Surgical Stores', 'Healthcare Equipment', 'Ayurvedic Stores'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Medicines', 'OTC Products', 'First Aid', 'Medical Equipment', 'Surgical Supplies', 'Ayurvedic Products'] },
//       { key: 'licensedPharmacy', label: 'Licensed pharmacy', type: 'toggle', required: false },
//       { key: 'pharmacistAvailable', label: 'Registered pharmacist available', type: 'toggle', required: false, conditionalOn: 'licensedPharmacy' },
//       { key: 'licensesCertifications', label: 'Drug license details', type: 'textarea', required: false, placeholder: 'Enter Drug License number', conditionalOn: 'licensedPharmacy' }
//     ]
//   },

//   // 15. Hardware & Home Improvement
//   {
//     categoryId: 'hardware',
//     subcategories: ['Hardware Stores', 'Paint Shops', 'Plumbing Supplies', 'Electrical Supplies', 'Building Materials', 'Tools'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Tools', 'Paints', 'Pipes', 'Cement', 'Building Materials', 'Electrical Items', 'Plumbing Items'] },
//       { key: 'brands', label: 'Available brands', type: 'text', required: false, placeholder: 'e.g., Asian Paints, Astral, Bosch' },
//       { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false },
//       { key: 'installationServices', label: 'Installation services available', type: 'toggle', required: false }
//     ]
//   },

//   // 16. Dairy & Milk Products
//   {
//     categoryId: 'dairy',
//     subcategories: ['Milk Shops', 'Dairy Products', 'Paneer & Cheese', 'Ice Cream', 'Milk Booths'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Milk', 'Curd', 'Butter', 'Ghee', 'Paneer', 'Cheese', 'Ice Cream', 'Buttermilk'] },
//       { key: 'dailyFreshStock', label: 'Fresh daily stock', type: 'toggle', required: false },
//       { key: 'refrigeratedStorage', label: 'Refrigerated storage available', type: 'toggle', required: false },
//       { key: 'fssaiLicense', label: 'FSSAI license number', type: 'text', required: false, placeholder: 'Enter FSSAI license number' }
//     ]
//   },

//   // 17. Meat, Fish & Poultry
//   {
//     categoryId: 'meat',
//     subcategories: ['Chicken Shops', 'Mutton Shops', 'Fish Shops', 'Seafood Shops', 'Egg Shops'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Chicken', 'Mutton', 'Fish', 'Seafood', 'Eggs', 'Frozen Meat'] },
//       { key: 'dailyFreshStock', label: 'Fresh stock available', type: 'toggle', required: false },
//       { key: 'cleaningServices', label: 'Cleaning and cutting services', type: 'toggle', required: false },
//       { key: 'fssaiLicense', label: 'FSSAI license details', type: 'text', required: false, placeholder: 'Enter FSSAI license number' }
//     ]
//   },

//   // 18. Pet Shops & Supplies
//   {
//     categoryId: 'pets',
//     subcategories: ['Pet Food', 'Pet Accessories', 'Pet Grooming', 'Pet Products', 'Aquarium Shops'],
//     fields: [
//       { key: 'petTypes', label: 'Animals supported', type: 'multiselect', required: false, options: ['Dogs', 'Cats', 'Birds', 'Fish', 'Small Pets'] },
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Pet Food', 'Toys', 'Accessories', 'Grooming Products', 'Aquarium Supplies'] },
//       { key: 'groomingServices', label: 'Pet grooming available', type: 'toggle', required: false }
//     ]
//   },

//   // 19. Jewellery & Fine Watches
//   {
//     categoryId: 'jewellery',
//     subcategories: ['Gold Jewellery', 'Silver Jewellery', 'Artificial Jewellery', 'Diamond Jewellery', 'Luxury & Fine Watches'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Gold', 'Silver', 'Diamond', 'Artificial Jewellery', 'Fine Watches', 'Accessories'] },
//       { key: 'customOrders', label: 'Custom jewellery available', type: 'toggle', required: false },
//       { key: 'repairServices', label: 'Repair services available', type: 'toggle', required: false },
//       { key: 'licensesCertifications', label: 'Product certification details', type: 'textarea', required: false, helpText: 'Include BIS Hallmark or diamond certification details' }
//     ]
//   },

//   // 20. Mobile Repair & Service
//   {
//     categoryId: 'mobile-repair',
//     subcategories: ['Mobile Repair', 'Screen Replacement', 'Battery Replacement', 'Software Services', 'Mobile Accessories'],
//     fields: [
//       { key: 'deviceTypes', label: 'Devices supported', type: 'multiselect', required: true, options: ['Android Phones', 'iPhones', 'Tablets', 'Other Devices'] },
//       { key: 'brands', label: 'Supported brands', type: 'multiselect', required: false, options: ['Apple', 'Samsung', 'Xiaomi', 'Vivo', 'Oppo', 'Realme', 'OnePlus', 'Other'] },
//       { key: 'servicesOffered', label: 'Repair services available', type: 'textarea', required: false, placeholder: 'Describe key repair services' },
//       { key: 'warrantyAvailable', label: 'Repair warranty available', type: 'toggle', required: false },
//       { key: 'pickupDelivery', label: 'Pickup and drop service', type: 'toggle', required: false }
//     ]
//   },

//   // 21. Electrical & Electronics Repair
//   {
//     categoryId: 'electrical-repair',
//     subcategories: ['Electrician Services', 'Appliance Repair', 'AC Repair', 'Refrigerator Repair', 'Washing Machine Repair'],
//     fields: [
//       { key: 'servicesOffered', label: 'Services offered', type: 'multiselect', required: true, options: ['Installation', 'Repair', 'Maintenance', 'Wiring', 'Inspection'] },
//       { key: 'brands', label: 'Supported brands', type: 'text', required: false, placeholder: 'e.g., LG, Samsung, Voltas, Daikin' },
//       { key: 'homeService', label: 'Home service available', type: 'toggle', required: false },
//       { key: 'emergencyService', label: 'Emergency service available', type: 'toggle', required: false }
//     ]
//   },

//   // 22. Tailoring & Boutique
//   {
//     categoryId: 'tailoring',
//     subcategories: ['Men Tailoring', 'Women Tailoring', 'Boutique', 'Blouse Stitching', 'Alteration Services'],
//     fields: [
//       { key: 'servicesOffered', label: 'Services offered', type: 'multiselect', required: true, options: ['Custom Stitching', 'Alterations', 'Embroidery', 'Designer Wear', 'Blouse Stitching'] },
//       { key: 'targetAudience', label: 'Customer type', type: 'multiselect', required: true, options: ['Men', 'Women', 'Kids'] },
//       { key: 'homePickup', label: 'Home pickup available', type: 'toggle', required: false },
//       { key: 'customOrders', label: 'Custom orders available', type: 'toggle', required: false }
//     ]
//   },

//   // 23. Flowers & Gift Shops
//   {
//     categoryId: 'flowers-gifts',
//     subcategories: ['Flower Shops', 'Gift Shops', 'Bouquets', 'Decorations', 'Personalized Gifts'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Fresh Flowers', 'Bouquets', 'Gift Items', 'Greeting Cards', 'Personalized Gifts', 'Decorations'] },
//       { key: 'customOrders', label: 'Custom orders available', type: 'toggle', required: false },
//       { key: 'eventDecoration', label: 'Event decoration available', type: 'toggle', required: false },
//       { key: 'sameDayDelivery', label: 'Same-day delivery available', type: 'toggle', required: false }
//     ]
//   },

//   // 24. Optical & Eyewear
//   {
//     categoryId: 'optical',
//     subcategories: ['Optical Stores', 'Eyeglasses', 'Sunglasses', 'Contact Lenses', 'Lens Services'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Eyeglasses', 'Sunglasses', 'Contact Lenses', 'Frames', 'Lenses'] },
//       { key: 'brands', label: 'Available brands', type: 'text', required: false, placeholder: 'e.g., Ray-Ban, Titan, Oakley' },
//       { key: 'eyeTesting', label: 'Eye testing available', type: 'toggle', required: false },
//       { key: 'repairServices', label: 'Frame repair available', type: 'toggle', required: false },
//       { key: 'prescriptionRequired', label: 'Prescription required', type: 'toggle', required: false }
//     ]
//   },

//   // 25. Agriculture & Farming Supplies
//   {
//     categoryId: 'agriculture',
//     subcategories: ['Seeds & Fertilizers', 'Farming Equipment', 'Irrigation Supplies', 'Organic Farming', 'Animal Feed'],
//     fields: [
//       { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Seeds', 'Fertilizers', 'Farming Tools', 'Irrigation Equipment', 'Animal Feed', 'Organic Products'] },
//       { key: 'brands', label: 'Available brands', type: 'text', required: false },
//       { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false },
//       { key: 'licensesCertifications', label: 'Applicable licenses and certifications', type: 'textarea', required: false }
//     ]
//   }
// ];

export const COMMON_SHOP_FIELDS: ShopRegistrationField[] = [
  {
    key: 'openingHours',
    label: 'Opening hours',
    type: 'text',
    required: false,
    placeholder: 'e.g., 9:00 AM - 9:00 PM'
  },
  {
    key: 'deliveryAvailable',
    label: 'Home delivery available',
    type: 'toggle',
    required: false
  },
  {
    key: 'deliveryArea',
    label: 'Delivery area',
    type: 'textarea',
    required: false,
    placeholder: 'Areas or PIN codes covered',
    conditionalOn: 'deliveryAvailable'
  }
];

export const SHOP_CATEGORY_CONFIGS: ShopCategoryConfig[] = [

  // 1. Restaurants & Food
  {
    categoryId: 'restaurants',
    subcategories: [
      'Family Restaurants',
      'Fast Food',
      'Cafes & Coffee Shops',
      'Pizza & Burger Shops',
      'Tiffin & Meal Services',
      'Cloud Kitchens',
      'Fine Dining',
      'Pure Veg Restaurants',
      'Gujarati Restaurants',
      'South Indian Restaurants'
    ],
    fields: [
      {
        key: 'cuisines',
        label: 'Cuisines available',
        type: 'multiselect',
        required: true,
        options: [
          'Gujarati',
          'Punjabi',
          'South Indian',
          'North Indian',
          'Chinese',
          'Italian',
          'Mexican',
          'Continental',
          'Other'
        ]
      },
      {
        key: 'foodTypes',
        label: 'Food types',
        type: 'multiselect',
        required: true,
        options: [
          'Vegetarian',
          'Non-Vegetarian',
          'Vegan',
          'Jain'
        ]
      },
      {
        key: 'dineIn',
        label: 'Dine-in available',
        type: 'toggle',
        required: false
      },
      {
        key: 'takeaway',
        label: 'Takeaway available',
        type: 'toggle',
        required: false
      },
      {
        key: 'tableBooking',
        label: 'Table booking available',
        type: 'toggle',
        required: false
      },
      {
        key: 'seatingCapacity',
        label: 'Seating capacity',
        type: 'number',
        required: false
      },
      {
        key: 'menuAvailable',
        label: 'Digital menu available',
        type: 'toggle',
        required: false
      },
      {
        key: 'fssaiLicense',
        label: 'FSSAI license number',
        type: 'text',
        required: false,
        placeholder: 'Enter FSSAI license number'
      }
    ]
  },

  // 2. Haircutting & Salon
  {
    categoryId: 'haircutting',
    subcategories: [
      'Men Haircut',
      'Women Haircut',
      'Kids Haircut',
      'Barber Shops',
      'Unisex Salon',
      'Hair Styling',
      'Hair Coloring',
      'Beard Trimming',
      'Beauty Salon',
      'Bridal Makeup',
      'Hair Spa'
    ],
    fields: [
      {
        key: 'servicesOffered',
        label: 'Services offered',
        type: 'multiselect',
        required: true,
        options: [
          'Haircut',
          'Hair Styling',
          'Beard Trimming',
          'Shaving',
          'Hair Coloring',
          'Hair Spa',
          'Facial',
          'Bridal Makeup',
          'Head Massage',
          'Hair Treatment'
        ]
      },
      {
        key: 'targetAudience',
        label: 'Customer type',
        type: 'multiselect',
        required: true,
        options: ['Men', 'Women', 'Kids', 'Unisex']
      },
      {
        key: 'homeService',
        label: 'Home service available',
        type: 'toggle',
        required: false
      },
      {
        key: 'appointmentRequired',
        label: 'Appointment required',
        type: 'toggle',
        required: false
      },
      {
        key: 'staffCount',
        label: 'Number of staff',
        type: 'number',
        required: false
      },
      {
        key: 'priceRange',
        label: 'Service price range',
        type: 'text',
        required: false,
        placeholder: 'e.g. ₹100 - ₹2000'
      }
    ]
  },

  // 3. Street Food
  {
    categoryId: 'street-food',
    subcategories: [
      'Pani Puri & Chaat',
      'Dosa & South Indian',
      'Vada Pav & Sandwich',
      'Pav Bhaji',
      'Chinese Street Food',
      'Momos',
      'Samosa & Kachori',
      'Frankie & Rolls',
      'Street Snacks',
      'Juice & Shakes',
      'Ice Cream & Kulfi'
    ],
    fields: [
      {
        key: 'businessType',
        label: 'Business type',
        type: 'select',
        required: true,
        options: [
          'Food Stall',
          'Food Cart',
          'Kiosk',
          'Small Shop',
          'Food Truck'
        ]
      },
      {
        key: 'foodTypes',
        label: 'Food types',
        type: 'multiselect',
        required: true,
        options: [
          'Vegetarian',
          'Vegan',
          'Jain',
          'Non-Vegetarian'
        ]
      },
      {
        key: 'specialItems',
        label: 'Special food items',
        type: 'textarea',
        required: true,
        placeholder: 'Enter your special food items'
      },
      {
        key: 'cuisines',
        label: 'Food categories',
        type: 'multiselect',
        required: false,
        options: [
          'Gujarati',
          'Punjabi',
          'South Indian',
          'Chinese',
          'Fast Food',
          'Chaat',
          'Snacks'
        ]
      },
      {
        key: 'takeaway',
        label: 'Takeaway available',
        type: 'toggle',
        required: false
      },
      {
        key: 'seatingAvailable',
        label: 'Seating available',
        type: 'toggle',
        required: false
      },
      {
        key: 'fssaiLicense',
        label: 'FSSAI license number',
        type: 'text',
        required: false,
        placeholder: 'Enter FSSAI license number'
      }
    ]
  },

  // 4. Shoes & Footwear
  {
    categoryId: 'shoes',
    subcategories: [
      'Men Shoes',
      'Women Shoes',
      'Kids Shoes',
      'Sports Shoes',
      'Sneakers',
      'Formal Shoes',
      'Casual Shoes',
      'Sandals',
      'Slippers',
      'Boots',
      'School Shoes'
    ],
    fields: [
      {
        key: 'targetAudience',
        label: 'Target audience',
        type: 'multiselect',
        required: true,
        options: ['Men', 'Women', 'Kids', 'Unisex']
      },
      {
        key: 'footwearTypes',
        label: 'Footwear types',
        type: 'multiselect',
        required: true,
        options: [
          'Sports Shoes',
          'Sneakers',
          'Formal Shoes',
          'Casual Shoes',
          'Sandals',
          'Slippers',
          'Boots',
          'School Shoes'
        ]
      },
      {
        key: 'brands',
        label: 'Available brands',
        type: 'multiselect',
        required: false,
        options: [
          'Nike',
          'Adidas',
          'Puma',
          'Reebok',
          'Bata',
          'Skechers',
          'Campus',
          'Relaxo',
          'Local Brands',
          'Other'
        ]
      },
      {
        key: 'sizes',
        label: 'Available sizes',
        type: 'text',
        required: false,
        placeholder: 'e.g. 5, 6, 7, 8, 9, 10'
      },
      {
        key: 'productCondition',
        label: 'Product condition',
        type: 'radio',
        required: true,
        options: ['New', 'Used', 'Both']
      },
      {
        key: 'exchangeAvailable',
        label: 'Exchange available',
        type: 'toggle',
        required: false
      },
      {
        key: 'returnPolicy',
        label: 'Return policy',
        type: 'textarea',
        required: false,
        placeholder: 'Explain return and exchange conditions'
      },
      {
        key: 'priceRange',
        label: 'Price range',
        type: 'text',
        required: false,
        placeholder: 'e.g. ₹300 - ₹5000'
      }
    ]
  }
];
