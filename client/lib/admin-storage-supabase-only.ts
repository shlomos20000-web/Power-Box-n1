import { supabase } from "./supabase";

// Type definitions for admin data
export interface SeoData {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface HeroData {
  title: string;
  rating: number;
  reviewCount: number;
  salePrice: number;
  originalPrice: number;
  subscribeText: string;
  walmartText: string;
  deliveryDate: string;
  stockText: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  productImages: string[];
}

export interface FeatureData {
  id: string;
  icon: string;
  title: string;
  description: string;
  image: string;
  color: string;
}

export interface TrustData {
  walmartTitle: string;
  walmartSubtext: string;
  sellerTitle: string;
  sellerRating: number;
  sellerReviewCount: number;
  returnsTitle: string;
  returnsDays: number;
  returnsText: string;
  ctaButtonText: string;
}

export interface GalleryData {
  title: string;
  images: Array<{
    url: string;
    title: string;
    description: string;
  }>;
}

export interface ReviewData {
  id: string;
  name: string;
  photo: string;
  rating: number;
  review: string;
}

export interface ReviewsData {
  sectionTitle: string;
  sectionDescription: string;
  reviews: ReviewData[];
  trustIndicatorText: string;
}

export interface FinalCtaData {
  badgeIcon: string;
  badgeText: string;
  mainTitle: string;
  description: string;
  image: string;
  benefits: string[];
  ctaButtonText: string;
  trustBarItems: Array<{
    icon: string;
    text: string;
    color: string;
  }>;
}

export interface FooterData {
  socialLinks: Array<{
    platform: string;
    url: string;
    icon: string;
    hoverColor: string;
  }>;
}

export interface PopupData {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image?: string;
  type: "view-product-details" | "exit-intent";
  // Additional fields for view-product-details popup
  useHeroTitle?: boolean; // If true, use adminData.hero.title instead of title
  showImages?: boolean;
  showRating?: boolean;
  showPricing?: boolean;
  showPiecesCount?: boolean;
  piecesCount?: number;
  piecesCountTitle?: string;
  piecesCountSubtitle?: string;
  showMoreDetails?: boolean;
  moreDetailsTitle?: string;
  moreDetails?: string[];
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  subscribeText?: string;
  walmartText?: string;
}

export interface AdminData {
  seo: SeoData;
  hero: HeroData;
  featuresSection: {
    title: string;
    features: FeatureData[];
  };
  trust: TrustData;
  gallery: GalleryData;
  reviews: ReviewsData;
  finalCta: FinalCtaData;
  footer: FooterData;
  popups: PopupData[];
  lastUpdated: string;
}

// Default data matching current hardcoded values
export const defaultAdminData: AdminData = {
  seo: {
    metaTitle:
      "Nutritious Snack Box with Breakfast Bars and Delicious Chips | Gift A Snack (42 Count)",
    metaDescription:
      "Get your 42-count nutritious snack box with breakfast bars and delicious chips. Perfect for all ages with beautiful packaging and greeting card included.",
    metaKeywords:
      "snack box, breakfast bars, healthy snacks, gift snacks, 42 count, nutritious",
  },
  hero: {
    title:
      "Nutritious Snack Box with Breakfast Bars and Delicious Chips | Gift A Snack (42 Count)",
    rating: 4.6,
    reviewCount: 23,
    salePrice: 31.95,
    originalPrice: 43.19,
    subscribeText: "✓ Subscribe & Save available",
    walmartText: "✓ Walmart+ offer eligible",
    deliveryDate: "Thu, Aug 21",
    stockText: "⚡ Limited stock available",
    primaryButtonText: "View Product Details",
    secondaryButtonText: "Learn More About This Product",
    productImages: [
      "https://cdn.builder.io/api/v1/image/assets%2F84282e2d620247d2b8d8845fda2c790e%2F79d471e5bc56457eb2c3b1c3eb6586ae?format=webp&width=800",
      "https://cdn.builder.io/api/v1/image/assets%2F84282e2d620247d2b8d8845fda2c790e%2F05b5599b733643de9ed02db80950feb9?format=webp&width=800",
      "https://cdn.builder.io/api/v1/image/assets%2F84282e2d620247d2b8d8845fda2c790e%2Fec2c685b6b9d438f97083ea2cdb4458b?format=webp&width=800",
    ],
  },
  featuresSection: {
    title: "Why Choose Our Nutritious Snack Box?",
    features: [
      {
        id: "1",
        icon: "Package",
        title: "Variety of Snacks",
        description:
          "Perfect mix of breakfast bars and savory snacks for any time of day",
        color: "blue",
        image:
          "https://cdn.builder.io/api/v1/image/assets%2F79b7dfd5cb0f4ca0b96e836c27c6ef40%2F4d9abe9f679440fcb3470285697707f4?format=webp&width=800",
      },
      {
        id: "2",
        icon: "Gift",
        title: "High-End Packaging",
        description:
          "Attractive and professional packaging that makes a great impression",
        color: "purple",
        image:
          "https://cdn.builder.io/api/v1/image/assets%2F79b7dfd5cb0f4ca0b96e836c27c6ef40%2F6305c43f8b6449fc8926c50b002e25fe?format=webp&width=800",
      },
      {
        id: "3",
        icon: "Zap",
        title: "Grab-and-Go Convenience",
        description: "Individually packaged snacks perfect for busy lifestyles",
        color: "green",
        image:
          "https://cdn.builder.io/api/v1/image/assets%2F79b7dfd5cb0f4ca0b96e836c27c6ef40%2F26b950db7e9644baa7113c5a0046d0fa?format=webp&width=800",
      },
      {
        id: "4",
        icon: "Users",
        title: "Suitable for All Ages",
        description: "Perfect for adults, teens, and college students alike",
        color: "orange",
        image:
          "https://cdn.builder.io/api/v1/image/assets%2F79b7dfd5cb0f4ca0b96e836c27c6ef40%2Fa7c068e933744309b8f41ed0726156a2?format=webp&width=800",
      },
      {
        id: "5",
        icon: "Heart",
        title: "Heartwarming Greeting Card",
        description: "Comes with a special greeting card to show you care",
        color: "red",
        image:
          "https://cdn.builder.io/api/v1/image/assets%2F79b7dfd5cb0f4ca0b96e836c27c6ef40%2F19d8d6717d2a4dc6b633c9494573527a?format=webp&width=800",
      },
      {
        id: "6",
        icon: "BadgeCheck",
        title: "42 Count Value",
        description:
          "Generous quantity ensuring lasting satisfaction and value",
        color: "indigo",
        image:
          "https://cdn.builder.io/api/v1/image/assets%2F79b7dfd5cb0f4ca0b96e836c27c6ef40%2F74bff8b15ba640b1acf1428f6b9b71b9?format=webp&width=800",
      },
    ],
  },
  trust: {
    walmartTitle: "Official Walmart Seller",
    walmartSubtext: "Secure checkout and fast delivery",
    sellerTitle: "Pro Seller",
    sellerRating: 4.1,
    sellerReviewCount: 570,
    returnsTitle: "Free 90-Day Returns",
    returnsDays: 90,
    returnsText: "Shop with confidence - easy returns",
    ctaButtonText: "View Product Details",
  },
  gallery: {
    title: "See What's Inside Your Box",
    images: [
      {
        url: "https://cdn.builder.io/api/v1/image/assets%2F84282e2d620247d2b8d8845fda2c790e%2F79d471e5bc56457eb2c3b1c3eb6586ae?format=webp&width=800",
        title: "Complete Collection",
        description: "Full view of all 42 snacks",
      },
      {
        url: "https://cdn.builder.io/api/v1/image/assets%2F84282e2d620247d2b8d8845fda2c790e%2F05b5599b733643de9ed02db80950feb9?format=webp&width=800",
        title: "Inside View",
        description: "Contents of the snack box",
      },
      {
        url: "https://cdn.builder.io/api/v1/image/assets%2F84282e2d620247d2b8d8845fda2c790e%2Fec2c685b6b9d438f97083ea2cdb4458b?format=webp&width=800",
        title: "Beautiful Packaging",
        description: "Premium box presentation",
      },
    ],
  },
  reviews: {
    sectionTitle: "What Our Customers Say",
    sectionDescription:
      "Join thousands of satisfied customers who love our nutritious snack boxes",
    trustIndicatorText: "Based on verified customer reviews",
    reviews: [
      {
        id: "1",
        name: "Sarah Johnson",
        photo:
          "https://images.unsplash.com/photo-1494790108755-2616b612b1-1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        rating: 5,
        review:
          "Amazing variety of snacks! Perfect for my office team. The breakfast bars are especially delicious and the packaging is so professional.",
      },
      {
        id: "2",
        name: "Michael Chen",
        photo:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        rating: 5,
        review:
          "Great value for 42 snacks! My college daughter loves these. Fast delivery and everything arrived in perfect condition.",
      },
      {
        id: "3",
        name: "Emily Rodriguez",
        photo:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
        rating: 5,
        review:
          "The perfect gift! Sent this to my brother in college and he was thrilled. Quality snacks and beautiful presentation with the greeting card.",
      },
      {
        id: "4",
        name: "David Thompson",
        photo:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        rating: 5,
        review:
          "Ordered for my team at work. Everyone loved the variety - from healthy options to tasty treats. Will definitely order again!",
      },
      {
        id: "5",
        name: "Jessica Martinez",
        photo:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        rating: 5,
        review:
          "Exceeded my expectations! The box is beautifully packaged and the snacks are high quality. Perfect for busy days when I need quick energy.",
      },
      {
        id: "6",
        name: "Robert Wilson",
        photo:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        rating: 5,
        review:
          "Fantastic service from start to finish. The snacks arrived quickly and were exactly as described. Great for keeping in the car for long trips!",
      },
    ],
  },
  finalCta: {
    badgeIcon: "🔥",
    badgeText: "Bestseller - Limited Time Offer",
    mainTitle: "Ready to Fuel Your Day?",
    description: "Get your 42-count nutritious snack box today!",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F84282e2d620247d2b8d8845fda2c790e%2F79d471e5bc56457eb2c3b1c3eb6586ae?format=webp&width=800",
    benefits: [
      "42 premium snacks included",
      "Subscribe & Save available",
      "Free 90-day returns",
      "Arrives by Thu, Aug 21",
      "Beautiful gift packaging",
      "Greeting card included",
    ],
    ctaButtonText: "Get Your Snack Box Now",
    trustBarItems: [
      {
        icon: "Shield",
        text: "Secure Payment",
        color: "green",
      },
      {
        icon: "Truck",
        text: "Fast Shipping",
        color: "blue",
      },
      {
        icon: "BadgeCheck",
        text: "Satisfaction Guaranteed",
        color: "purple",
      },
    ],
  },
  footer: {
    socialLinks: [
      {
        platform: "Facebook",
        url: "https://facebook.com",
        icon: "Facebook",
        hoverColor: "hover:text-white",
      },
      {
        platform: "Instagram",
        url: "https://instagram.com",
        icon: "Instagram",
        hoverColor: "hover:text-pink-400",
      },
      {
        platform: "Twitter",
        url: "https://twitter.com",
        icon: "Twitter",
        hoverColor: "hover:text-blue-400",
      },
      {
        platform: "YouTube",
        url: "https://youtube.com",
        icon: "Youtube",
        hoverColor: "hover:text-red-400",
      },
    ],
  },
  popups: [
    {
      id: "view-details-popup",
      title: "Product Details", // This will be overridden by hero title
      description:
        "View detailed product information, pricing, and purchase options for this 42-piece snack collection.",
      buttonText: "Buy Now on Walmart",
      buttonLink:
        "https://www.walmart.com/ip/Healthy-Snack-Box-Tasty-Nutrient-Rich-Variety-42-Count-by-Gift-A-Snack/14479818419",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F84282e2d620247d2b8d8845fda2c790e%2F79d471e5bc56457eb2c3b1c3eb6586ae?format=webp&width=400",
      type: "view-product-details",
      useHeroTitle: true,
      showImages: true,
      showRating: true,
      showPricing: true,
      showPiecesCount: true,
      piecesCount: 42,
      piecesCountTitle: "Pieces Count:",
      piecesCountSubtitle: "Perfect variety for extended enjoyment",
      showMoreDetails: true,
      moreDetailsTitle: "More Details",
      moreDetails: [
        "Ultimate snack experience in a beautifully designed high-end packaging box",
        "Packed with a variety of breakfast bars and savory snacks for daily energy",
        "Individually packaged snacks for convenient grab-and-go options",
        "Ideal for adults, teens, and college students alike",
        "Arrives with a heartwarming greeting card for a personal touch",
      ],
      primaryButtonText: "Buy Now on Walmart",
      primaryButtonLink:
        "https://www.walmart.com/ip/Healthy-Snack-Box-Tasty-Nutrient-Rich-Variety-42-Count-by-Gift-A-Snack/14479818419",
      secondaryButtonText: "Continue Browsing",
      subscribeText: "✓ Subscribe & Save available",
      walmartText: "✓ Walmart+ offer eligible",
    },
    {
      id: "exit-popup",
      title: "Wait! Don't Miss Out!",
      description:
        "Join our newsletter for exclusive snack deals and new product alerts.",
      buttonText: "Subscribe Now",
      buttonLink: "mailto:newsletter@example.com?subject=Subscribe",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F84282e2d620247d2b8d8845fda2c790e%2F05b5599b733643de9ed02db80950feb9?format=webp&width=400",
      type: "exit-intent",
    },
  ],
  lastUpdated: new Date().toISOString(),
};

// Check if Supabase is properly configured
export async function checkSupabaseConnection(): Promise<boolean> {
  try {
    console.log("Testing Supabase connection...");

    // Check if supabase client is available
    if (!supabase) {
      console.error("Supabase client is not initialized");
      return false;
    }

    // Simple test to see if we can connect to Supabase
    const { error } = await supabase
      .from("admin_content")
      .select("count")
      .limit(1);

    if (error) {
      console.error("Supabase connection error:", error);
      console.error("Error details:", {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      });
      return false;
    }

    console.log("Supabase connection successful");
    return true;
  } catch (error) {
    console.error("Supabase connection test failed:", error);
    console.error("Error type:", typeof error);
    console.error("Error name:", error?.name);
    console.error("Error message:", error?.message);
    return false;
  }
}

// Upload image to Supabase Storage
export async function uploadImage(
  file: File,
  path: string,
): Promise<string | null> {
  try {
    console.log(
      "Starting upload for file:",
      file.name,
      "size:",
      file.size,
      "type:",
      file.type,
    );

    // Validate file type
    if (!file.type.startsWith("image/")) {
      throw new Error("File must be an image");
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      throw new Error("File size must be less than 5MB");
    }

    const fileExt = file.name.split(".").pop()?.toLowerCase();
    if (!fileExt || !["jpg", "jpeg", "png", "gif", "webp"].includes(fileExt)) {
      throw new Error("Unsupported file format. Use JPG, PNG, GIF, or WebP");
    }

    const fileName = `${path}.${fileExt}`;
    console.log("Generated filename:", fileName);

    // Try to upload with upsert to replace existing files
    const { data, error } = await supabase.storage
      .from("images")
      .upload(fileName, file, {
        cacheControl: "public, max-age=3600", // 1 hour cache
        upsert: true, // Replace existing files
      });

    if (error) {
      console.error("Supabase upload error:", error);
      throw new Error(`Upload failed: ${error.message}`);
    }

    console.log("Upload successful, data:", data);

    // Get public URL
    const { data: urlData } = supabase.storage
      .from("images")
      .getPublicUrl(data.path);

    if (!urlData.publicUrl) {
      throw new Error("Failed to generate public URL");
    }

    console.log("Generated public URL:", urlData.publicUrl);
    return urlData.publicUrl;
  } catch (error) {
    console.error("Upload failed with exception:", error);
    throw error;
  }
}

// Delete image from Supabase Storage
export async function deleteImage(url: string): Promise<boolean> {
  try {
    // Extract file path from URL
    const urlParts = url.split("/");
    const fileName = urlParts[urlParts.length - 1];

    const { error } = await supabase.storage.from("images").remove([fileName]);

    if (error) {
      console.error("Delete error:", error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Delete failed:", error);
    return false;
  }
}

// Get admin data from Supabase only - no localStorage fallback
export async function getAdminData(): Promise<AdminData> {
  try {
    console.log("Starting getAdminData...");

    // Debug: Check if supabase client is available
    if (!supabase) {
      console.error("Supabase client is not available");
      throw new Error("Supabase client is not initialized");
    }

    console.log("Supabase client is available, making request...");

    const { data, error } = await supabase
      .from("admin_content")
      .select("*")
      .order("section");

    console.log(
      "Supabase request completed. Data:",
      data?.length || 0,
      "records. Error:",
      error,
    );

    if (error) {
      console.error("Error fetching admin data:", error);
      console.error("Error details:", {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      });

      // If it's a network error, return defaults instead of throwing
      if (
        error.message?.includes("Failed to fetch") ||
        error.code === "NETWORK_ERROR"
      ) {
        console.warn("Network error detected, falling back to default data");
        return defaultAdminData;
      }

      throw new Error(`Failed to fetch data from Supabase: ${error.message}`);
    }

    if (!data || data.length === 0) {
      console.log(
        "No admin data found in Supabase, initializing with defaults",
      );
      // Initialize with default data
      try {
        await saveAdminData(defaultAdminData);
      } catch (saveError) {
        console.warn(
          "Failed to save default data, but continuing with defaults:",
          saveError,
        );
      }
      return defaultAdminData;
    }

    console.log("Processing", data.length, "admin data records...");

    // Reconstruct AdminData object from database rows
    const adminData: Partial<AdminData> = {};

    data.forEach((row) => {
      try {
        adminData[row.section as keyof AdminData] = row.data;
      } catch (parseError) {
        console.error(
          `Error parsing data for section ${row.section}:`,
          parseError,
        );
      }
    });

    // Merge with defaults to ensure all fields exist
    const completeData: AdminData = {
      ...defaultAdminData,
      ...adminData,
      seo: { ...defaultAdminData.seo, ...adminData.seo },
      hero: { ...defaultAdminData.hero, ...adminData.hero },
      featuresSection: {
        ...defaultAdminData.featuresSection,
        ...adminData.featuresSection,
        features:
          adminData.featuresSection?.features ||
          defaultAdminData.featuresSection.features,
      },
      trust: { ...defaultAdminData.trust, ...adminData.trust },
      gallery: { ...defaultAdminData.gallery, ...adminData.gallery },
      reviews: {
        ...defaultAdminData.reviews,
        ...adminData.reviews,
        reviews: adminData.reviews?.reviews || defaultAdminData.reviews.reviews,
      },
      finalCta: {
        ...defaultAdminData.finalCta,
        ...adminData.finalCta,
        benefits:
          adminData.finalCta?.benefits || defaultAdminData.finalCta.benefits,
        trustBarItems:
          adminData.finalCta?.trustBarItems ||
          defaultAdminData.finalCta.trustBarItems,
      },
      footer: {
        ...defaultAdminData.footer,
        ...adminData.footer,
        socialLinks:
          adminData.footer?.socialLinks || defaultAdminData.footer.socialLinks,
      },
      popups: adminData.popups || defaultAdminData.popups,
      lastUpdated: adminData.lastUpdated || new Date().toISOString(),
    };

    console.log("Successfully loaded and processed admin data");
    return completeData;
  } catch (error) {
    console.error("Failed to fetch admin data:", error);
    console.error("Error details:", {
      name: error?.name,
      message: error?.message,
      stack: error?.stack,
      type: typeof error,
    });

    // If it's a network error, return defaults instead of throwing
    if (
      error?.message?.includes("Failed to fetch") ||
      error?.name === "TypeError"
    ) {
      console.warn("Network/TypeError detected, falling back to default data");
      return defaultAdminData;
    }

    throw new Error(
      `Cannot load data from Supabase: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}

// Save admin data to Supabase only - no localStorage fallback
export async function saveAdminData(data: Partial<AdminData>): Promise<void> {
  try {
    console.log("Starting saveAdminData...");

    // Save each section separately with lastUpdated timestamp
    const dataWithTimestamp = {
      ...data,
      lastUpdated: new Date().toISOString(),
    };

    const promises = Object.entries(dataWithTimestamp).map(
      async ([section, sectionData]) => {
        if (section === "lastUpdated" && typeof sectionData === "string") {
          // Save lastUpdated as a separate record
          const { error } = await supabase.from("admin_content").upsert(
            {
              section: "lastUpdated",
              data: sectionData,
            },
            {
              onConflict: "section",
            },
          );

          if (error) {
            console.error(`Error saving lastUpdated:`, error);
            throw new Error(`Failed to save lastUpdated: ${error.message}`);
          }
          return;
        }

        if (section === "lastUpdated") return; // Skip if not string

        const { error } = await supabase.from("admin_content").upsert(
          {
            section,
            data: sectionData,
          },
          {
            onConflict: "section",
          },
        );

        if (error) {
          console.error(`Error saving ${section}:`, error);
          throw new Error(`Failed to save ${section}: ${error.message}`);
        }
      },
    );

    await Promise.all(promises);
    console.log("Successfully saved admin data to Supabase");
  } catch (error) {
    console.error("Failed to save admin data:", error);
    throw new Error(
      `Cannot save data to Supabase: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}

// Save specific section to Supabase only - no localStorage fallback
export async function saveSection<K extends keyof AdminData>(
  section: K,
  data: AdminData[K],
): Promise<void> {
  try {
    console.log(`Starting saveSection for ${section}...`);

    const { error } = await supabase.from("admin_content").upsert(
      {
        section: section as string,
        data: data,
      },
      {
        onConflict: "section",
      },
    );

    if (error) {
      console.error(`Error saving section ${section}:`, error);
      throw new Error(`Failed to save ${section}: ${error.message}`);
    }

    // Also update lastUpdated
    const { error: lastUpdatedError } = await supabase
      .from("admin_content")
      .upsert(
        {
          section: "lastUpdated",
          data: new Date().toISOString(),
        },
        {
          onConflict: "section",
        },
      );

    if (lastUpdatedError) {
      console.warn("Failed to update lastUpdated:", lastUpdatedError);
      // Don't throw, as the main section was saved successfully
    }

    console.log(`Successfully saved ${section} to Supabase`);
  } catch (error) {
    console.error(`Failed to save section ${section}:`, error);
    throw new Error(
      `Cannot save ${section} to Supabase: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}

// Initialize Supabase schema and setup if needed
export async function initializeSupabase(): Promise<boolean> {
  try {
    console.log("Initializing Supabase...");

    // Test connection first
    const connected = await checkSupabaseConnection();
    if (!connected) {
      console.warn("Cannot connect to Supabase, but continuing...");
      // Don't throw error, just return false so app can continue with defaults
      return false;
    }

    // Try to initialize with default data if no data exists
    const { data, error } = await supabase
      .from("admin_content")
      .select("count")
      .limit(1);

    if (error && error.code === "42P01") {
      // Table doesn't exist, need to create schema
      console.log("Admin content table doesn't exist, creating schema...");
      try {
        const response = await fetch("/api/supabase-setup", {
          method: "POST",
        });

        if (!response.ok) {
          throw new Error("Failed to setup Supabase schema");
        }

        const result = await response.json();
        console.log("Supabase setup result:", result);

        // Initialize with default data
        await saveAdminData(defaultAdminData);
      } catch (setupError) {
        console.warn("Failed to setup Supabase schema:", setupError);
        return false;
      }
    } else if (!error && (!data || data.length === 0)) {
      // Table exists but no data, initialize with defaults
      console.log("Initializing Supabase with default data");
      try {
        await saveAdminData(defaultAdminData);
      } catch (saveError) {
        console.warn("Failed to save initial data:", saveError);
        return false;
      }
    }

    console.log("Supabase initialization completed successfully");
    return true;
  } catch (error) {
    console.error("Failed to initialize Supabase:", error);
    return false;
  }
}

// Clear all localStorage data (cleanup function)
export function clearLocalStorage(): void {
  try {
    localStorage.removeItem("snackbox_admin_data");
    localStorage.removeItem("admin_data_key");
    console.log("Cleared localStorage data");
  } catch (error) {
    console.error("Error clearing localStorage:", error);
  }
}
