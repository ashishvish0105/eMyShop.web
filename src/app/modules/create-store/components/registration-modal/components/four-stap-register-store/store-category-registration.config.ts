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

export const SHOP_CATEGORY_CONFIGS: ShopCategoryConfig[] = [
  {
    categoryId: 'electronics',
    subcategories: ['Mobile Phones', 'Computers & Laptops', 'Televisions', 'Audio & Speakers', 'Cameras', 'Smart Home', 'Electronics Accessories'],
    fields: [
      { key: 'subcategory', label: 'Electronics subcategory', type: 'select', required: true, options: ['Mobile Phones', 'Computers & Laptops', 'Televisions', 'Audio & Speakers', 'Cameras', 'Smart Home', 'Electronics Accessories'] },
      { key: 'productsSold', label: 'Products sold', type: 'textarea', required: true, placeholder: 'List your main products' },
      { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Samsung', 'Apple', 'Sony', 'LG', 'HP', 'Dell', 'Lenovo', 'Xiaomi', 'Other'] },
      { key: 'productTypes', label: 'Product types', type: 'multiselect', required: false, options: ['Phones', 'Laptops', 'Televisions', 'Accessories', 'Smart Devices', 'Cameras'] },
      { key: 'productCondition', label: 'Product condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
      { key: 'mobilePhones', label: 'Mobile phones available', type: 'toggle', required: false },
      { key: 'laptopsComputers', label: 'Laptop and computer available', type: 'toggle', required: false },
      { key: 'repairServices', label: 'Repair services available', type: 'toggle', required: false },
      { key: 'warrantyAvailable', label: 'Warranty available', type: 'toggle', required: false },
      { key: 'installationServices', label: 'Installation services available', type: 'toggle', required: false },
      { key: 'productDelivery', label: 'Product delivery available', type: 'toggle', required: false }
    ]
  },
  {
    categoryId: 'fashion',
    subcategories: ['Men\'s Clothing', 'Women\'s Clothing', 'Kids\' Clothing', 'Footwear', 'Bags', 'Watches', 'Fashion Accessories'],
    fields: [
      { key: 'subcategory', label: 'Clothing subcategory', type: 'select', required: true, options: ['Men\'s Clothing', 'Women\'s Clothing', 'Kids\' Clothing', 'Footwear', 'Bags', 'Watches', 'Fashion Accessories'] },
      { key: 'targetAudience', label: 'Target audience', type: 'multiselect', required: true, options: ['Men', 'Women', 'Kids', 'Unisex'] },
      { key: 'clothingTypes', label: 'Clothing types', type: 'multiselect', required: false, options: ['Casual', 'Formal', 'Ethnic', 'Sportswear', 'Winterwear'] },
      { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local Brands', 'National Brands', 'International Brands', 'Private Label'] },
      { key: 'sizes', label: 'Available sizes', type: 'multiselect', required: false, options: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'Custom'] },
      { key: 'colors', label: 'Available colors', type: 'text', required: false, placeholder: 'For example: Black, blue, neutral colors' },
      { key: 'traditionalWestern', label: 'Style', type: 'radio', required: true, options: ['Traditional', 'Western', 'Both'] },
      { key: 'customStitching', label: 'Custom stitching available', type: 'toggle', required: false },
      { key: 'alterationServices', label: 'Alteration services available', type: 'toggle', required: false },
      { key: 'returnPolicy', label: 'Return and exchange policy', type: 'textarea', required: false, placeholder: 'Explain return and exchange conditions' },
      { key: 'priceRange', label: 'Price range', type: 'text', required: false, placeholder: 'Budget, mid-range, premium or a custom range' }
    ]
  },
  {
    categoryId: 'home',
    subcategories: ['Furniture', 'Kitchen Appliances', 'Cookware', 'Home Decor', 'Lighting', 'Bedding'],
    fields: [
      { key: 'subcategory', label: 'Product subcategory', type: 'select', required: true, options: ['Furniture', 'Kitchen Appliances', 'Cookware', 'Home Decor', 'Lighting', 'Bedding'] },
      { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local Brands', 'National Brands', 'Imported Brands', 'Private Label'] },
      { key: 'productMaterial', label: 'Product material', type: 'multiselect', required: false, options: ['Wood', 'Metal', 'Plastic', 'Glass', 'Fabric', 'Ceramic', 'Mixed'] },
      { key: 'furnitureAvailable', label: 'Furniture available', type: 'toggle', required: false },
      { key: 'kitchenAppliances', label: 'Kitchen appliances available', type: 'toggle', required: false },
      { key: 'cookware', label: 'Cookware available', type: 'toggle', required: false },
      { key: 'homeDecor', label: 'Home decor available', type: 'toggle', required: false },
      { key: 'customFurniture', label: 'Custom furniture available', type: 'toggle', required: false },
      { key: 'installationServices', label: 'Installation services available', type: 'toggle', required: false },
      { key: 'warrantyAvailable', label: 'Warranty available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false }
    ]
  },
  {
    categoryId: 'beauty',
    subcategories: ['Skincare', 'Haircare', 'Makeup', 'Fragrances', 'Personal Grooming'],
    fields: [
      { key: 'subcategory', label: 'Beauty subcategory', type: 'select', required: true, options: ['Skincare', 'Haircare', 'Makeup', 'Fragrances', 'Personal Grooming'] },
      { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Luxury', 'International', 'Indian', 'Natural', 'Private Label'] },
      { key: 'productCategories', label: 'Product categories', type: 'multiselect', required: true, options: ['Skincare', 'Haircare', 'Cosmetics', 'Makeup', 'Grooming', 'Fragrances'] },
      { key: 'audience', label: 'Product audience', type: 'multiselect', required: true, options: ['Men', 'Women', 'Unisex'] },
      { key: 'organicNatural', label: 'Organic / natural products available', type: 'toggle', required: false },
      { key: 'salonProducts', label: 'Salon-related products available', type: 'toggle', required: false },
      { key: 'expiryTracking', label: 'Product expiry tracking capability', type: 'toggle', required: false },
      { key: 'productDelivery', label: 'Product delivery available', type: 'toggle', required: false }
    ]
  },
  {
    categoryId: 'sports',
    subcategories: ['Fitness Equipment', 'Sportswear', 'Outdoor Gear', 'Camping', 'Cycling', 'Sports Accessories'],
    fields: [
      { key: 'subcategory', label: 'Sports category', type: 'select', required: true, options: ['Fitness Equipment', 'Sportswear', 'Outdoor Gear', 'Camping', 'Cycling', 'Sports Accessories'] },
      { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local', 'National', 'International', 'Private Label'] },
      { key: 'sportsTypes', label: 'Sports types', type: 'multiselect', required: false, options: ['Cricket', 'Football', 'Gym & Fitness', 'Running', 'Cycling', 'Swimming', 'Camping'] },
      { key: 'sizes', label: 'Available sizes', type: 'multiselect', required: false, options: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom'] },
      { key: 'productCondition', label: 'Product condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
      { key: 'equipmentRental', label: 'Equipment rental available', type: 'toggle', required: false },
      { key: 'repairServices', label: 'Repair services available', type: 'toggle', required: false },
      { key: 'deliveryAvailable', label: 'Delivery available', type: 'toggle', required: false }
    ]
  },
  {
    categoryId: 'books',
    subcategories: ['Fiction', 'Non-fiction', 'Educational Books', 'School Books', 'Competitive Exam Books', 'Stationery'],
    fields: [
      { key: 'subcategory', label: 'Book category', type: 'select', required: true, options: ['Fiction', 'Non-fiction', 'Educational Books', 'School Books', 'Competitive Exam Books', 'Stationery'] },
      { key: 'bookCategories', label: 'Book categories', type: 'multiselect', required: false, options: ['Fiction', 'Non-fiction', 'Educational', 'Religious', 'Children', 'Comics', 'Academic'] },
      { key: 'languages', label: 'Language availability', type: 'multiselect', required: true, options: ['English', 'Hindi', 'Regional Language', 'Other'] },
      { key: 'publishers', label: 'Available publishers', type: 'text', required: false, placeholder: 'Enter major publishers or school boards' },
      { key: 'productCondition', label: 'Book condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
      { key: 'customPrinting', label: 'Custom printing available', type: 'toggle', required: false },
      { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false }
    ]
  },
  {
    categoryId: 'toys',
    subcategories: ['Educational Toys', 'Board Games', 'Action Figures', 'Baby Toys', 'Outdoor Toys', 'Electronic Games'],
    fields: [
      { key: 'subcategory', label: 'Toy category', type: 'select', required: true, options: ['Educational Toys', 'Board Games', 'Action Figures', 'Baby Toys', 'Outdoor Toys', 'Electronic Games'] },
      { key: 'ageGroups', label: 'Age groups', type: 'multiselect', required: true, options: ['0–2', '3–5', '6–8', '9–12', '13+', 'All Ages'] },
      { key: 'toyTypes', label: 'Toy types', type: 'multiselect', required: false, options: ['Educational', 'Board Games', 'Indoor', 'Outdoor', 'Electronic', 'Gift Toys'] },
      { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local', 'National', 'International', 'Private Label'] },
      { key: 'productCondition', label: 'Product condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
      { key: 'safetyCertification', label: 'Safety certification details', type: 'textarea', required: false, placeholder: 'Certifications or safety standards, if applicable' },
      { key: 'giftWrapping', label: 'Gift wrapping available', type: 'toggle', required: false },
      { key: 'deliveryAvailable', label: 'Delivery available', type: 'toggle', required: false }
    ]
  },
  {
    categoryId: 'groceries',
    subcategories: ['Fruits & Vegetables', 'Dairy', 'Packaged Food', 'Snacks', 'Beverages', 'Household Essentials'],
    fields: [
      { key: 'subcategory', label: 'Grocery subcategory', type: 'select', required: true, options: ['Fruits & Vegetables', 'Dairy', 'Packaged Food', 'Snacks', 'Beverages', 'Household Essentials'] },
      { key: 'productCategories', label: 'Products sold', type: 'multiselect', required: true, options: ['Fruits & Vegetables', 'Dairy', 'Packaged Food', 'Snacks', 'Beverages', 'Household Essentials', 'Personal Care', 'Frozen Food'] },
      { key: 'organicProducts', label: 'Organic products available', type: 'toggle', required: false },
      { key: 'frozenFood', label: 'Frozen food available', type: 'toggle', required: false },
      { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false },
      { key: 'minimumOrderAmount', label: 'Minimum order amount', type: 'number', required: false, placeholder: '0' },
      { key: 'deliveryArea', label: 'Delivery area', type: 'textarea', required: false, placeholder: 'Areas or PIN codes covered' },
      { key: 'fssaiDetails', label: 'FSSAI license details', type: 'text', required: false, placeholder: 'Enter FSSAI details if applicable' }
    ]
  },
  {
    categoryId: 'automotive',
    subcategories: ['Car Accessories', 'Bike Accessories', 'Spare Parts', 'Vehicle Electronics', 'Car Care', 'Tools'],
    fields: [
      { key: 'subcategory', label: 'Automotive subcategory', type: 'select', required: true, options: ['Car Accessories', 'Bike Accessories', 'Spare Parts', 'Vehicle Electronics', 'Car Care', 'Tools'] },
      { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local', 'National', 'International', 'OEM', 'Private Label'] },
      { key: 'vehicleTypes', label: 'Vehicle types supported', type: 'multiselect', required: true, options: ['Car', 'Motorcycle', 'Scooter', 'Commercial Vehicle', 'Electric Vehicle'] },
      { key: 'productTypes', label: 'Products sold', type: 'multiselect', required: true, options: ['Accessories', 'Spare Parts', 'Vehicle Electronics', 'Car Care', 'Tools'] },
      { key: 'productCondition', label: 'Product condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
      { key: 'installationServices', label: 'Installation services available', type: 'toggle', required: false },
      { key: 'repairServices', label: 'Repair services available', type: 'toggle', required: false },
      { key: 'warrantyAvailable', label: 'Warranty available', type: 'toggle', required: false }
    ]
  },
  {
    categoryId: 'health',
    subcategories: ['Vitamins & Supplements', 'Sports Nutrition', 'Personal Wellness', 'Fitness Trackers', 'Health Accessories'],
    fields: [
      { key: 'subcategory', label: 'Health product subcategory', type: 'select', required: true, options: ['Vitamins & Supplements', 'Sports Nutrition', 'Personal Wellness', 'Fitness Trackers', 'Health Accessories'] },
      { key: 'brands', label: 'Available brands', type: 'multiselect', required: false, options: ['Local', 'National', 'International', 'Private Label'] },
      { key: 'productTypes', label: 'Product types', type: 'multiselect', required: true, options: ['Vitamins', 'Supplements', 'Nutrition', 'Personal Wellness', 'Fitness Trackers', 'Health Accessories'] },
      { key: 'organicNatural', label: 'Organic / natural products available', type: 'toggle', required: false },
      { key: 'expiryTracking', label: 'Product expiry tracking capability', type: 'toggle', required: false },
      { key: 'productDelivery', label: 'Product delivery available', type: 'toggle', required: false },
      { key: 'licensesCertifications', label: 'Applicable licenses and certifications', type: 'textarea', required: false, placeholder: 'Enter applicable license or certification details' }
    ]
  },
  {
    categoryId: 'restaurants',
    subcategories: [
      'Restaurants',
      'Fast Food',
      'Cafes & Coffee Shops',
      'Pizza & Burger Shops',
      'Tiffin & Meal Services',
      'Street Food',
      'Juice & Shake Shops',
      'Cloud Kitchens'
    ],
    fields: [
      { key: 'subcategory', label: 'Food business type', type: 'select', required: true, options: ['Restaurants', 'Fast Food', 'Cafes & Coffee Shops', 'Pizza & Burger Shops', 'Tiffin & Meal Services', 'Street Food', 'Juice & Shake Shops', 'Cloud Kitchens'] },
      { key: 'cuisines', label: 'Cuisines available', type: 'multiselect', required: false, options: ['Gujarati', 'Punjabi', 'South Indian', 'North Indian', 'Chinese', 'Italian', 'Mexican', 'Continental', 'Other'] },
      { key: 'foodTypes', label: 'Food types', type: 'multiselect', required: true, options: ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain'] },
      { key: 'dineIn', label: 'Dine-in available', type: 'toggle', required: false },
      { key: 'takeaway', label: 'Takeaway available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false },
      { key: 'openingHours', label: 'Opening hours', type: 'text', required: false },
      { key: 'fssaiLicense', label: 'FSSAI license number', type: 'text', required: false, placeholder: 'Enter FSSAI license number' }
    ]
  },

  // 12. Bakery & Sweets
  {
    categoryId: 'bakery',
    subcategories: ['Bakery', 'Cake Shops', 'Sweet Shops', 'Chocolate Shops', 'Ice Cream Shops', 'Dessert Shops'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Bakery', 'Cake Shops', 'Sweet Shops', 'Chocolate Shops', 'Ice Cream Shops', 'Dessert Shops'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Cakes', 'Bread', 'Pastries', 'Cookies', 'Sweets', 'Chocolates', 'Ice Cream', 'Namkeen'] },
      { key: 'customOrders', label: 'Custom orders available', type: 'toggle', required: false },
      { key: 'egglessProducts', label: 'Eggless products available', type: 'toggle', required: false },
      { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false },
      { key: 'fssaiLicense', label: 'FSSAI license number', type: 'text', required: false }
    ]
  },
  // 13. Fruits & Vegetables
  {
    categoryId: 'fruits-vegetables',
    subcategories: ['Fruit Shops', 'Vegetable Shops', 'Fruit & Vegetable Markets', 'Organic Produce', 'Cut Fruits'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Fruit Shops', 'Vegetable Shops', 'Fruit & Vegetable Markets', 'Organic Produce', 'Cut Fruits'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Fresh Fruits', 'Vegetables', 'Leafy Vegetables', 'Exotic Fruits', 'Organic Produce', 'Cut Fruits'] },
      { key: 'organicProducts', label: 'Organic products available', type: 'toggle', required: false },
      { key: 'dailyFreshStock', label: 'Daily fresh stock available', type: 'toggle', required: false },
      { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false },
      { key: 'deliveryArea', label: 'Delivery area', type: 'textarea', required: false }
    ]
  },

  // 14. Medical & Pharmacy
  {
    categoryId: 'medical',
    subcategories: ['Medical Stores', 'Pharmacies', 'Surgical Stores', 'Healthcare Equipment', 'Ayurvedic Stores'],
    fields: [
      { key: 'subcategory', label: 'Medical shop type', type: 'select', required: true, options: ['Medical Stores', 'Pharmacies', 'Surgical Stores', 'Healthcare Equipment', 'Ayurvedic Stores'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Medicines', 'OTC Products', 'First Aid', 'Medical Equipment', 'Surgical Supplies', 'Healthcare Products'] },
      { key: 'licensedPharmacy', label: 'Licensed pharmacy', type: 'toggle', required: false },
      { key: 'pharmacistAvailable', label: 'Registered pharmacist available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false },
      { key: 'licenseDetails', label: 'Drug license details', type: 'textarea', required: false }
    ]
  },

  // 15. Hardware & Home Improvement
  {
    categoryId: 'hardware',
    subcategories: ['Hardware Stores', 'Paint Shops', 'Plumbing Supplies', 'Electrical Supplies', 'Building Materials', 'Tools'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Hardware Stores', 'Paint Shops', 'Plumbing Supplies', 'Electrical Supplies', 'Building Materials', 'Tools'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Tools', 'Paints', 'Pipes', 'Cement', 'Building Materials', 'Electrical Items', 'Plumbing Items'] },
      { key: 'brands', label: 'Available brands', type: 'text', required: false },
      { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false },
      { key: 'installationServices', label: 'Installation services available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false }
    ]
  },

  // 16. Dairy & Milk Products
  {
    categoryId: 'dairy',
    subcategories: ['Milk Shops', 'Dairy Products', 'Paneer & Cheese', 'Ice Cream', 'Milk Booths'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Milk Shops', 'Dairy Products', 'Paneer & Cheese', 'Ice Cream', 'Milk Booths'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Milk', 'Curd', 'Butter', 'Ghee', 'Paneer', 'Cheese', 'Ice Cream', 'Buttermilk'] },
      { key: 'freshStock', label: 'Fresh daily stock', type: 'toggle', required: false },
      { key: 'refrigeratedStorage', label: 'Refrigerated storage available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false }
    ]
  },

  // 17. Meat, Fish & Poultry
  {
    categoryId: 'meat',
    subcategories: ['Chicken Shops', 'Mutton Shops', 'Fish Shops', 'Seafood Shops', 'Egg Shops'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Chicken Shops', 'Mutton Shops', 'Fish Shops', 'Seafood Shops', 'Egg Shops'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Chicken', 'Mutton', 'Fish', 'Seafood', 'Eggs', 'Frozen Meat'] },
      { key: 'freshStock', label: 'Fresh stock available', type: 'toggle', required: false },
      { key: 'cleaningServices', label: 'Cleaning and cutting services', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false },
      { key: 'fssaiLicense', label: 'FSSAI license details', type: 'text', required: false }
    ]
  },

  // 18. Pet Shops & Supplies
  {
    categoryId: 'pets',
    subcategories: ['Pet Food', 'Pet Accessories', 'Pet Grooming', 'Pet Products', 'Aquarium Shops'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Pet Food', 'Pet Accessories', 'Pet Grooming', 'Pet Products', 'Aquarium Shops'] },
      { key: 'petTypes', label: 'Animals supported', type: 'multiselect', required: false, options: ['Dogs', 'Cats', 'Birds', 'Fish', 'Small Pets'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Pet Food', 'Toys', 'Accessories', 'Grooming Products', 'Aquarium Supplies'] },
      { key: 'groomingServices', label: 'Pet grooming available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false }
    ]
  },

  // 19. Jewellery & Watches
  {
    categoryId: 'jewellery',
    subcategories: ['Gold Jewellery', 'Silver Jewellery', 'Artificial Jewellery', 'Diamond Jewellery', 'Watches'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Gold Jewellery', 'Silver Jewellery', 'Artificial Jewellery', 'Diamond Jewellery', 'Watches'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Gold', 'Silver', 'Diamond', 'Artificial Jewellery', 'Watches', 'Accessories'] },
      { key: 'customOrders', label: 'Custom jewellery available', type: 'toggle', required: false },
      { key: 'repairServices', label: 'Repair services available', type: 'toggle', required: false },
      { key: 'certification', label: 'Product certification details', type: 'textarea', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false }
    ]
  },

  // 20. Automobile Parts & Accessories
  {
    categoryId: 'automobile-parts',
    subcategories: ['Car Parts', 'Bike Parts', 'Tyres & Batteries', 'Vehicle Accessories', 'Auto Tools'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Car Parts', 'Bike Parts', 'Tyres & Batteries', 'Vehicle Accessories', 'Auto Tools'] },
      { key: 'vehicleTypes', label: 'Vehicle types', type: 'multiselect', required: true, options: ['Cars', 'Motorcycles', 'Scooters', 'Commercial Vehicles', 'Electric Vehicles'] },
      { key: 'brands', label: 'Available brands', type: 'text', required: false },
      { key: 'productCondition', label: 'Product condition', type: 'radio', required: true, options: ['New', 'Used', 'Both'] },
      { key: 'installationServices', label: 'Installation available', type: 'toggle', required: false },
      { key: 'repairServices', label: 'Repair services available', type: 'toggle', required: false }
    ]
  },

  // 21. Mobile Repair & Service
  {
    categoryId: 'mobile-repair',
    subcategories: ['Mobile Repair', 'Screen Replacement', 'Battery Replacement', 'Software Services', 'Mobile Accessories'],
    fields: [
      { key: 'subcategory', label: 'Service type', type: 'select', required: true, options: ['Mobile Repair', 'Screen Replacement', 'Battery Replacement', 'Software Services', 'Mobile Accessories'] },
      { key: 'deviceTypes', label: 'Devices supported', type: 'multiselect', required: true, options: ['Android Phones', 'iPhones', 'Tablets', 'Other Devices'] },
      { key: 'brands', label: 'Supported brands', type: 'multiselect', required: false, options: ['Apple', 'Samsung', 'Xiaomi', 'Vivo', 'Oppo', 'Realme', 'OnePlus', 'Other'] },
      { key: 'repairServices', label: 'Repair services available', type: 'textarea', required: false },
      { key: 'warrantyAvailable', label: 'Repair warranty available', type: 'toggle', required: false },
      { key: 'pickupDelivery', label: 'Pickup and drop service', type: 'toggle', required: false }
    ]
  },

  // 22. Electrical & Electronics Repair
  {
    categoryId: 'electrical-repair',
    subcategories: ['Electrician Services', 'Appliance Repair', 'AC Repair', 'Refrigerator Repair', 'Washing Machine Repair'],
    fields: [
      { key: 'subcategory', label: 'Service type', type: 'select', required: true, options: ['Electrician Services', 'Appliance Repair', 'AC Repair', 'Refrigerator Repair', 'Washing Machine Repair'] },
      { key: 'servicesOffered', label: 'Services offered', type: 'multiselect', required: true, options: ['Installation', 'Repair', 'Maintenance', 'Wiring', 'Inspection'] },
      { key: 'brands', label: 'Supported brands', type: 'text', required: false },
      { key: 'homeService', label: 'Home service available', type: 'toggle', required: false },
      { key: 'emergencyService', label: 'Emergency service available', type: 'toggle', required: false },
      { key: 'serviceArea', label: 'Service area', type: 'textarea', required: false }
    ]
  },

  // 23. Tailoring & Boutique
  {
    categoryId: 'tailoring',
    subcategories: ['Men Tailoring', 'Women Tailoring', 'Boutique', 'Blouse Stitching', 'Alteration Services'],
    fields: [
      { key: 'subcategory', label: 'Business type', type: 'select', required: true, options: ['Men Tailoring', 'Women Tailoring', 'Boutique', 'Blouse Stitching', 'Alteration Services'] },
      { key: 'servicesOffered', label: 'Services offered', type: 'multiselect', required: true, options: ['Custom Stitching', 'Alterations', 'Embroidery', 'Designer Wear', 'Blouse Stitching'] },
      { key: 'targetAudience', label: 'Customer type', type: 'multiselect', required: true, options: ['Men', 'Women', 'Kids'] },
      { key: 'homePickup', label: 'Home pickup available', type: 'toggle', required: false },
      { key: 'customOrders', label: 'Custom orders available', type: 'toggle', required: false }
    ]
  },

  // 24. Flowers & Gift Shops
  {
    categoryId: 'flowers-gifts',
    subcategories: ['Flower Shops', 'Gift Shops', 'Bouquets', 'Decorations', 'Personalized Gifts'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Flower Shops', 'Gift Shops', 'Bouquets', 'Decorations', 'Personalized Gifts'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Fresh Flowers', 'Bouquets', 'Gift Items', 'Greeting Cards', 'Personalized Gifts', 'Decorations'] },
      { key: 'customOrders', label: 'Custom orders available', type: 'toggle', required: false },
      { key: 'eventDecoration', label: 'Event decoration available', type: 'toggle', required: false },
      { key: 'sameDayDelivery', label: 'Same-day delivery available', type: 'toggle', required: false },
      { key: 'homeDelivery', label: 'Home delivery available', type: 'toggle', required: false }
    ]
  },

  // 25. Optical & Eyewear
  {
    categoryId: 'optical',
    subcategories: ['Optical Stores', 'Eyeglasses', 'Sunglasses', 'Contact Lenses', 'Lens Services'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Optical Stores', 'Eyeglasses', 'Sunglasses', 'Contact Lenses', 'Lens Services'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Eyeglasses', 'Sunglasses', 'Contact Lenses', 'Frames', 'Lenses'] },
      { key: 'brands', label: 'Available brands', type: 'text', required: false },
      { key: 'eyeTesting', label: 'Eye testing available', type: 'toggle', required: false },
      { key: 'repairServices', label: 'Frame repair available', type: 'toggle', required: false },
      { key: 'prescriptionRequired', label: 'Prescription required', type: 'toggle', required: false }
    ]
  },

  // 26. Agriculture & Farming Supplies
  {
    categoryId: 'agriculture',
    subcategories: ['Seeds & Fertilizers', 'Farming Equipment', 'Irrigation Supplies', 'Organic Farming', 'Animal Feed'],
    fields: [
      { key: 'subcategory', label: 'Shop type', type: 'select', required: true, options: ['Seeds & Fertilizers', 'Farming Equipment', 'Irrigation Supplies', 'Organic Farming', 'Animal Feed'] },
      { key: 'productsSold', label: 'Products sold', type: 'multiselect', required: true, options: ['Seeds', 'Fertilizers', 'Farming Tools', 'Irrigation Equipment', 'Animal Feed', 'Organic Products'] },
      { key: 'brands', label: 'Available brands', type: 'text', required: false },
      { key: 'bulkOrders', label: 'Bulk orders available', type: 'toggle', required: false },
      { key: 'deliveryAvailable', label: 'Delivery available', type: 'toggle', required: false },
      { key: 'licensesCertifications', label: 'Applicable licenses and certifications', type: 'textarea', required: false }
    ]
  }
];
