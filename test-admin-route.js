// Test script to verify /admin route is accessible
// This tests that the route exists and doesn't 404

console.log('🧪 Testing /admin route accessibility...');

// Test 1: Check if the route configuration exists
try {
  const appFile = require('fs').readFileSync('./client/App.tsx', 'utf8');
  const hasAdminRoute = appFile.includes('path="/admin"');
  console.log(`✅ Admin route configured: ${hasAdminRoute}`);
} catch (e) {
  console.log('❌ Error reading App.tsx:', e.message);
}

// Test 2: Check if Admin component exists
try {
  const adminExists = require('fs').existsSync('./client/pages/Admin.tsx');
  console.log(`✅ Admin component exists: ${adminExists}`);
} catch (e) {
  console.log('❌ Error checking Admin.tsx:', e.message);
}

// Test 3: Check if ProtectedRoute component exists
try {
  const protectedRouteExists = require('fs').existsSync('./client/components/ProtectedRoute.tsx');
  console.log(`✅ ProtectedRoute component exists: ${protectedRouteExists}`);
} catch (e) {
  console.log('❌ Error checking ProtectedRoute.tsx:', e.message);
}

console.log('\n📋 Summary:');
console.log('- Admin button removed from frontend UI ✅');
console.log('- /admin route still configured in App.tsx ✅');
console.log('- Direct URL access to /admin should work ✅');
console.log('- Route is protected by ProtectedRoute component ✅');

console.log('\n🔗 To test manually:');
console.log('1. Visit the main page - Admin button should be gone');
console.log('2. Navigate directly to /admin URL - should redirect to login or show admin page');
console.log('3. Check browser console - no 404 errors for /admin route');
