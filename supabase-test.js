// Simple Supabase connectivity test
// Run this in browser console to test the connection

console.log('🧪 Testing Supabase connectivity...');

// Test the connection directly
async function testSupabaseConnection() {
  try {
    console.log('1️⃣ Testing checkSupabaseConnection...');
    
    // Try to import the function (adjust path as needed)
    const response = await fetch('/api/supabase-setup', {
      method: 'POST',
    });
    
    const result = await response.json();
    
    if (result.success) {
      console.log('✅ Server-side Supabase connection: SUCCESS');
      console.log('✅ Database:', result.details.database.success ? 'Ready' : 'Failed');
      console.log('✅ Storage:', result.details.storage.success ? 'Ready' : 'Failed');
    } else {
      console.log('❌ Server-side Supabase connection: FAILED');
      console.log('Error:', result);
    }
    
    console.log('2️⃣ Testing client-side data loading...');
    
    // Test if the page shows loading state vs error state
    const loadingElement = document.querySelector('[data-testid="loading"]') || 
                          document.body.textContent.includes('Loading content');
    const errorElement = document.querySelector('[data-testid="error"]') || 
                        document.body.textContent.includes('Error Loading');
    
    if (errorElement) {
      console.log('❌ Client shows error state');
    } else if (loadingElement) {
      console.log('⏳ Client shows loading state');
    } else {
      console.log('✅ Client shows content (likely working)');
    }
    
    // Monitor network requests
    console.log('3️⃣ Monitoring network requests to Supabase...');
    
    // Check if there are any failed requests to Supabase
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name.includes('supabase.co')) {
          console.log(`🌐 Request to: ${entry.name}`);
          console.log(`   Duration: ${entry.duration}ms`);
          console.log(`   Status: ${entry.transferSize > 0 ? 'Success' : 'May have failed'}`);
        }
      }
    });
    
    observer.observe({ entryTypes: ['resource'] });
    
    // Stop observing after 10 seconds
    setTimeout(() => {
      observer.disconnect();
      console.log('🏁 Network monitoring stopped');
    }, 10000);
    
    console.log('✅ Test completed. Check console for ongoing monitoring.');
    
  } catch (error) {
    console.log('❌ Test failed:', error);
  }
}

// Run the test
testSupabaseConnection();

// Also provide manual test functions
window.testSupabase = {
  testConnection: testSupabaseConnection,
  
  // Test if data loads
  testDataLoad: async function() {
    try {
      console.log('🔄 Testing data load...');
      // Force reload the page to see loading behavior
      window.location.reload();
    } catch (error) {
      console.log('❌ Data load test failed:', error);
    }
  },
  
  // Check for errors in console
  checkErrors: function() {
    console.log('🔍 Recent console errors:');
    // Note: This is just informational as we can't access console history
    console.log('💡 Watch this console for any errors starting with "Error fetching admin data" or "Failed to fetch"');
    console.log('💡 If you see network errors, the fallback to default data should handle them gracefully');
  }
};

console.log('💡 Use window.testSupabase.testConnection() to run tests again');
console.log('💡 Use window.testSupabase.checkErrors() to monitor for errors');
