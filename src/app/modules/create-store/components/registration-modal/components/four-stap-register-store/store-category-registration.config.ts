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
  }
];
