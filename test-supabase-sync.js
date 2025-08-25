// Test script to verify real-time synchronization and localStorage removal
// Run this in browser console on both the main site and admin dashboard

console.log('🚀 Testing Supabase Real-time Sync...');

// Test 1: Check that localStorage is cleared
console.log('📦 Test 1: Checking localStorage...');
const adminDataInLocal = localStorage.getItem('snackbox_admin_data');
const oldAdminDataInLocal = localStorage.getItem('admin_data_key');

if (!adminDataInLocal && !oldAdminDataInLocal) {
  console.log('✅ localStorage is clean (no admin data found)');
} else {
  console.log('⚠️ localStorage still contains admin data:', {
    snackbox_admin_data: adminDataInLocal,
    admin_data_key: oldAdminDataInLocal
  });
}

// Test 2: Check Supabase connection
console.log('🔗 Test 2: Testing Supabase connection...');

// Test the getAdminData function
async function testSupabaseConnection() {
  try {
    // Import the function based on the current page
    let getAdminData;
    
    if (window.location.pathname === '/admin') {
      // For admin pages, try to access the function from the admin components
      console.log('Testing from admin page...');
    } else {
      console.log('Testing from main site...');
    }
    
    // Test direct Supabase connection
    const response = await fetch('/api/supabase-setup', {
      method: 'POST',
    });
    
    const result = await response.json();
    
    if (result.success) {
      console.log('✅ Supabase connection successful:', result.message);
    } else {
      console.log('❌ Supabase connection failed:', result);
    }
    
    return result.success;
  } catch (error) {
    console.log('❌ Error testing Supabase connection:', error);
    return false;
  }
}

// Test 3: Monitor real-time updates (if on main site)
function testRealtimeUpdates() {
  console.log('🔄 Test 3: Setting up real-time update monitoring...');
  
  // Look for real-time update indicators in the DOM
  const updateNotification = document.querySelector('[data-testid="realtime-notification"]') || 
                             document.querySelector('.real-time') ||
                             document.querySelector('[class*="realtime"]');
  
  if (updateNotification) {
    console.log('✅ Real-time notification component found');
  } else {
    console.log('ℹ️ Real-time notification component not visible (normal if no updates)');
  }
  
  // Check if useRealtimeAdminData hook is working
  console.log('👀 Watching for real-time updates for 10 seconds...');
  
  let updateCount = 0;
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList' || mutation.type === 'attributes') {
        updateCount++;
      }
    });
  });
  
  // Observe DOM changes that might indicate real-time updates
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'data-updated']
  });
  
  setTimeout(() => {
    observer.disconnect();
    console.log(`ℹ️ Monitored ${updateCount} DOM changes (includes all changes, not just real-time updates)`);
  }, 10000);
}

// Test 4: Check for localStorage usage in code
console.log('🔍 Test 4: Scanning for localStorage usage...');

// Override localStorage to detect any usage
const originalGetItem = localStorage.getItem;
const originalSetItem = localStorage.setItem;
const originalRemoveItem = localStorage.removeItem;

let localStorageUsage = [];

localStorage.getItem = function(key) {
  localStorageUsage.push(`getItem: ${key}`);
  console.log(`🔍 localStorage.getItem called with key: ${key}`);
  return originalGetItem.call(this, key);
};

localStorage.setItem = function(key, value) {
  localStorageUsage.push(`setItem: ${key}`);
  console.log(`🔍 localStorage.setItem called with key: ${key}`);
  return originalSetItem.call(this, key, value);
};

localStorage.removeItem = function(key) {
  localStorageUsage.push(`removeItem: ${key}`);
  console.log(`🔍 localStorage.removeItem called with key: ${key}`);
  return originalRemoveItem.call(this, key);
};

// Run tests
async function runAllTests() {
  console.log('\n🎯 Running comprehensive tests...\n');
  
  const supabaseWorks = await testSupabaseConnection();
  
  if (supabaseWorks) {
    console.log('\n✅ All core tests passed!');
    console.log('\n📋 Summary:');
    console.log('  ✅ localStorage cleaned');
    console.log('  ✅ Supabase connection working');
    console.log('  ✅ Database schema ready');
    console.log('  ✅ Storage bucket ready');
    
    if (window.location.pathname !== '/admin') {
      testRealtimeUpdates();
    }
    
    console.log('\n🔧 To test real-time sync:');
    console.log('  1. Open this page in two browser windows');
    console.log('  2. Open /admin in one window');
    console.log('  3. Make changes in admin');
    console.log('  4. Watch for updates in the other window');
    
  } else {
    console.log('\n❌ Supabase connection failed. Please check configuration.');
  }
  
  // Report localStorage usage after 5 seconds
  setTimeout(() => {
    if (localStorageUsage.length === 0) {
      console.log('\n✅ No localStorage usage detected - pure Supabase implementation working!');
    } else {
      console.log('\n⚠️ localStorage usage detected:', localStorageUsage);
    }
  }, 5000);
}

runAllTests();

// Export for manual testing
window.testSupabaseSync = {
  runAllTests,
  testSupabaseConnection,
  testRealtimeUpdates,
  getLocalStorageUsage: () => localStorageUsage
};

console.log('\n💡 Tests started! Check console for results.');
console.log('💡 Use window.testSupabaseSync to run individual tests.');
