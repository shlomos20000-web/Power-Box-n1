import { supabase } from "./supabase";
import { AdminData, defaultAdminData } from "./admin-storage";

// Check if Supabase is properly configured
export async function checkSupabaseConnection(): Promise<boolean> {
  try {
    // Simple test to see if we can connect to Supabase
    const { error } = await supabase
      .from("admin_content")
      .select("count")
      .limit(1);

    if (error) {
      console.error("Supabase connection error:", error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Supabase connection test failed:", error);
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
    const { data, error } = await supabase
      .from("admin_content")
      .select("*")
      .order("section");

    if (error) {
      console.error("Error fetching admin data:", error);
      throw new Error(`Failed to fetch data from Supabase: ${error.message}`);
    }

    if (!data || data.length === 0) {
      console.log("No admin data found in Supabase, initializing with defaults");
      // Initialize with default data
      await saveAdminData(defaultAdminData);
      return defaultAdminData;
    }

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

    return completeData;
  } catch (error) {
    console.error("Failed to fetch admin data:", error);
    throw new Error(`Cannot load data from Supabase: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Save admin data to Supabase only - no localStorage fallback
export async function saveAdminData(data: Partial<AdminData>): Promise<void> {
  try {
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
    throw new Error(`Cannot save data to Supabase: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Save specific section to Supabase only - no localStorage fallback
export async function saveSection<K extends keyof AdminData>(
  section: K,
  data: AdminData[K],
): Promise<void> {
  try {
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
    await saveSection("lastUpdated" as K, new Date().toISOString() as AdminData[K]);

    console.log(`Successfully saved ${section} to Supabase`);
  } catch (error) {
    console.error(`Failed to save section ${section}:`, error);
    throw new Error(`Cannot save ${section} to Supabase: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Initialize Supabase schema and setup if needed
export async function initializeSupabase(): Promise<boolean> {
  try {
    // Test connection first
    const connected = await checkSupabaseConnection();
    if (!connected) {
      throw new Error("Cannot connect to Supabase");
    }

    // Try to initialize with default data if no data exists
    const { data, error } = await supabase
      .from("admin_content")
      .select("count")
      .limit(1);

    if (error && error.code === "42P01") {
      // Table doesn't exist, need to create schema
      console.log("Admin content table doesn't exist, creating schema...");
      const response = await fetch('/api/supabase-setup', {
        method: 'POST',
      });
      
      if (!response.ok) {
        throw new Error('Failed to setup Supabase schema');
      }

      const result = await response.json();
      console.log('Supabase setup result:', result);

      // Initialize with default data
      await saveAdminData(defaultAdminData);
    } else if (!error && (!data || data.length === 0)) {
      // Table exists but no data, initialize with defaults
      console.log("Initializing Supabase with default data");
      await saveAdminData(defaultAdminData);
    }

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

// Export types for compatibility
export type {
  AdminData,
  SeoData,
  HeroData,
  FeatureData,
  TrustData,
  GalleryData,
  ReviewData,
  ReviewsData,
  FinalCtaData,
  FooterData,
  PopupData,
} from "./admin-storage";

export { defaultAdminData } from "./admin-storage";
