import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import {
  getAdminData,
  type AdminData,
} from "@/lib/admin-storage-supabase-only";

export function useRealtimeAdminData() {
  const [adminData, setAdminData] = useState<AdminData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updateReceived, setUpdateReceived] = useState(false);

  useEffect(() => {
    let mounted = true;

    // Initial load
    const loadInitialData = async () => {
      try {
        setIsLoading(true);
        const data = await getAdminData();
        if (mounted) {
          setAdminData(data);
          setError(null);
        }
      } catch (err) {
        console.error("Error loading admin data:", err);
        if (mounted) {
          setError(err instanceof Error ? err.message : "Failed to load data");
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    loadInitialData();

    // Set up real-time subscription with improved error handling
    let retryCount = 0;
    const maxRetries = 3;

    const setupRealtimeSubscription = () => {
      console.log(
        `Setting up real-time subscription (attempt ${retryCount + 1}/${maxRetries + 1})...`,
      );

      const channel = supabase
        .channel(`admin_content_changes_${Date.now()}`)
        .on(
          "postgres_changes",
          {
            event: "*", // Listen to all events (INSERT, UPDATE, DELETE)
            schema: "public",
            table: "admin_content",
          },
          async (payload) => {
            console.log("Real-time update detected:", payload);

            try {
              // Reload all admin data when any change occurs
              const updatedData = await getAdminData();
              if (mounted) {
                setAdminData(updatedData);
                setUpdateReceived(true); // Trigger notification
                console.log("Admin data updated via real-time subscription");
              }
            } catch (err) {
              console.error(
                "Error refreshing data after real-time update:",
                err,
              );
              if (mounted) {
                setError(
                  err instanceof Error ? err.message : "Failed to refresh data",
                );
              }
            }
          },
        )
        .subscribe((status, error) => {
          console.log("Real-time subscription status:", status);

          if (status === "SUBSCRIBED") {
            console.log("✅ Real-time subscription active");
            retryCount = 0; // Reset retry count on successful connection
          } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
            console.warn("⚠️ Real-time subscription error:", status, error);

            if (retryCount < maxRetries && mounted) {
              retryCount++;
              console.log(
                `Retrying real-time subscription in 3 seconds... (${retryCount}/${maxRetries})`,
              );
              setTimeout(() => {
                if (mounted) {
                  supabase.removeChannel(channel);
                  setupRealtimeSubscription();
                }
              }, 3000);
            } else {
              console.error(
                "❌ Real-time subscription failed after maximum retries",
              );
              console.log("💡 Falling back to periodic refresh mode");

              // Fall back to periodic refresh every 30 seconds
              const intervalId = setInterval(async () => {
                if (mounted) {
                  try {
                    const updatedData = await getAdminData();
                    setAdminData(updatedData);
                  } catch (err) {
                    console.error("Error in periodic refresh:", err);
                  }
                } else {
                  clearInterval(intervalId);
                }
              }, 30000);
            }
          } else if (status === "CLOSED") {
            console.log("🔌 Real-time subscription closed");
          }
        });

      return channel;
    };

    const channel = setupRealtimeSubscription();

    // Cleanup function
    return () => {
      console.log("🧹 Cleaning up real-time subscription...");
      mounted = false;
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, []);

  const refreshData = async () => {
    try {
      setIsLoading(true);
      const data = await getAdminData();
      setAdminData(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to refresh data");
    } finally {
      setIsLoading(false);
    }
  };

  const clearUpdateNotification = () => {
    setUpdateReceived(false);
  };

  return {
    adminData,
    isLoading,
    error,
    updateReceived,
    refreshData,
    clearUpdateNotification,
  };
}
