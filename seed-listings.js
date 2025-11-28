import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const listingSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    address: String,
    regularPrice: Number,
    discountPrice: Number,
    bathrooms: Number,
    bedrooms: Number,
    furnished: Boolean,
    parking: Boolean,
    type: String,
    offer: Boolean,
    imageUrls: Array,
    userRef: String,
  },
  { timestamps: true }
);

const Listing = mongoose.model("Listing", listingSchema);

const demoListings = [
  {
    name: "Luxury Modern Apartment",
    description: "Beautiful modern apartment with stunning city views, high-end appliances, and premium finishes.",
    address: "123 Manhattan Ave, New York, NY 10001",
    regularPrice: 450000,
    discountPrice: 420000,
    bedrooms: 3,
    bathrooms: 2,
    furnished: true,
    parking: true,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    userRef: "demo-user-1",
  },
  {
    name: "Cozy Downtown Studio",
    description: "Perfect starter apartment in the heart of downtown with excellent public transit access.",
    address: "456 Broadway St, Los Angeles, CA 90001",
    regularPrice: 180000,
    discountPrice: 170000,
    bedrooms: 1,
    bathrooms: 1,
    furnished: true,
    parking: false,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    userRef: "demo-user-1",
  },
  {
    name: "Spacious Family Home",
    description: "4-bedroom family home with large backyard, garage, and modern renovations throughout.",
    address: "789 Oak Lane, Austin, TX 78701",
    regularPrice: 650000,
    discountPrice: 610000,
    bedrooms: 4,
    bathrooms: 3,
    furnished: false,
    parking: true,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.pexels.com/photos/1454496/pexels-photo-1454496.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    userRef: "demo-user-1",
  },
  {
    name: "Downtown Loft for Rent",
    description: "Trendy loft apartment with exposed brick, high ceilings, and modern amenities. Perfect for professionals.",
    address: "321 Industrial Blvd, Chicago, IL 60601",
    regularPrice: 2500,
    discountPrice: 2200,
    bedrooms: 2,
    bathrooms: 2,
    furnished: true,
    parking: true,
    type: "rent",
    offer: true,
    imageUrls: [
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1454496/pexels-photo-1454496.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    userRef: "demo-user-2",
  },
  {
    name: "Beachfront Cottage",
    description: "Charming cottage just steps from the beach with ocean views and private access.",
    address: "555 Coastal Drive, San Diego, CA 92101",
    regularPrice: 550000,
    discountPrice: 520000,
    bedrooms: 3,
    bathrooms: 2,
    furnished: true,
    parking: true,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    userRef: "demo-user-2",
  },
  {
    name: "Suburban Family Rental",
    description: "Quiet suburban neighborhood with excellent schools, large yard, and spacious layout.",
    address: "888 Maple Road, Houston, TX 77001",
    regularPrice: 1800,
    discountPrice: 1800,
    bedrooms: 3,
    bathrooms: 2,
    furnished: false,
    parking: true,
    type: "rent",
    offer: false,
    imageUrls: [
      "https://images.pexels.com/photos/1454496/pexels-photo-1454496.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    userRef: "demo-user-2",
  },
  {
    name: "Penthouse with Panoramic Views",
    description: "Exclusive penthouse with 360-degree city views, private rooftop, and luxury finishes.",
    address: "999 Sky Tower, Miami, FL 33101",
    regularPrice: 1200000,
    discountPrice: 1100000,
    bedrooms: 4,
    bathrooms: 4,
    furnished: true,
    parking: true,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    userRef: "demo-user-1",
  },
  {
    name: "Urban Studio Apartment",
    description: "Minimalist studio perfect for young professionals. Recently renovated with modern design.",
    address: "222 Tech Park, Seattle, WA 98101",
    regularPrice: 1400,
    discountPrice: 1350,
    bedrooms: 1,
    bathrooms: 1,
    furnished: true,
    parking: false,
    type: "rent",
    offer: true,
    imageUrls: [
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1454496/pexels-photo-1454496.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    userRef: "demo-user-3",
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("Connected to MongoDB!");

    // Clear existing listings (optional)
    await Listing.deleteMany({});
    console.log("Cleared existing listings");

    // Insert demo listings
    const result = await Listing.insertMany(demoListings);
    console.log(`✅ Successfully created ${result.length} demo listings!`);

    // Close connection
    await mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
