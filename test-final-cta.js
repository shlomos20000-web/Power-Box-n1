// Test script for Final CTA Section real-time updates
// Run this in browser console to test functionality

console.log('🧪 Testing Final CTA Section...');

// Test 1: Check if Final CTA elements are using dynamic data
function testFinalCtaElements() {
  console.log('📋 Test 1: Checking Final CTA elements for dynamic data...');
  
  // Look for Final CTA section
  const finalCtaSection = document.querySelector('section[class*="bg-gradient-to-br"][class*="blue-50"]');
  
  if (!finalCtaSection) {
    console.log('❌ Final CTA section not found');
    return false;
  }
  
  console.log('✅ Final CTA section found');
  
  // Check badge
  const badge = finalCtaSection.querySelector('.bg-orange-100');
  if (badge) {
    console.log('✅ Badge found:', badge.textContent?.trim());
  } else {
    console.log('⚠️ Badge not found');
  }
  
  // Check main title
  const title = finalCtaSection.querySelector('h2');
  if (title) {
    console.log('✅ Title found:', title.textContent?.trim());
  } else {
    console.log('⚠️ Title not found');
  }
  
  // Check benefits list
  const benefits = finalCtaSection.querySelectorAll('.flex.items-center.gap-3');
  if (benefits.length > 0) {
    console.log(`✅ Found ${benefits.length} benefits:`);
    benefits.forEach((benefit, index) => {
      const text = benefit.querySelector('span')?.textContent?.trim();
      console.log(`  ${index + 1}. ${text}`);
    });
  } else {
    console.log('⚠️ Benefits not found');
  }
  
  // Check CTA button
  const ctaButton = finalCtaSection.querySelector('button[class*="bg-gradient-to-r"]');
  if (ctaButton) {
    console.log('✅ CTA button found:', ctaButton.textContent?.trim());
  } else {
    console.log('⚠️ CTA button not found');
  }
  
  // Check trust bar
  const trustItems = finalCtaSection.querySelectorAll('.flex.items-center.gap-2');
  if (trustItems.length > 0) {
    console.log(`✅ Found ${trustItems.length} trust items:`);
    trustItems.forEach((item, index) => {
      const text = item.querySelector('span')?.textContent?.trim();
      console.log(`  ${index + 1}. ${text}`);
    });
  } else {
    console.log('⚠️ Trust items not found');
  }
  
  return true;
}

// Test 2: Check real-time subscription status
function testRealtimeStatus() {
  console.log('🔄 Test 2: Checking real-time subscription status...');
  
  // Look for subscription status in console logs
  console.log('💡 Check the console for real-time subscription status messages');
  console.log('💡 Look for: "Real-time subscription status" messages');
  
  // Check if WebSocket connection exists
  try {
    // This will show WebSocket connections in the network tab
    console.log('🌐 Check Network tab → WS (WebSocket) for Supabase connections');
    console.log('🌐 Expected WebSocket URL pattern: wss://ukyybenrsaeapesvvprd.supabase.co/realtime/v1/websocket');
  } catch (error) {
    console.log('⚠️ Error checking WebSocket status:', error);
  }
}

// Test 3: Test data update simulation
function testDataUpdate() {
  console.log('💾 Test 3: Instructions for testing real-time updates...');
  
  console.log('📝 To test real-time updates:');
  console.log('  1. Open /admin in another tab');
  console.log('  2. Navigate to "Final CTA Section"');
  console.log('  3. Change the main title or badge text');
  console.log('  4. Click "Save Final CTA Section"');
  console.log('  5. Return to this tab and watch for updates');
  console.log('  6. The page should update automatically without refresh');
  
  console.log('🔔 Look for a notification popup indicating real-time updates');
}

// Test 4: Check for console errors
function checkForErrors() {
  console.log('🔍 Test 4: Monitoring for errors...');
  
  // Monitor for common error patterns
  const originalError = console.error;
  console.error = function(...args) {
    const message = args.join(' ');
    
    if (message.includes('WebSocket')) {
      console.log('🚨 WebSocket error detected:', message);
    } else if (message.includes('finalCta')) {
      console.log('🚨 Final CTA error detected:', message);
    } else if (message.includes('Supabase')) {
      console.log('🚨 Supabase error detected:', message);
    }
    
    originalError.apply(console, args);
  };
  
  console.log('👀 Error monitoring enabled - any relevant errors will be highlighted');
}

// Run all tests
async function runAllTests() {
  console.log('\n🎯 Running Final CTA Section tests...\n');
  
  const elementsTest = testFinalCtaElements();
  testRealtimeStatus();
  testDataUpdate();
  checkForErrors();
  
  console.log('\n📊 Test Summary:');
  console.log(`  Final CTA Elements: ${elementsTest ? '✅ PASS' : '❌ FAIL'}`);
  console.log('  Real-time Status: 🔄 Check console logs');
  console.log('  Manual Update Test: 📝 Instructions provided');
  console.log('  Error Monitoring: 👀 Active');
  
  console.log('\n💡 Next steps:');
  console.log('  1. If elements test passed, try the manual update test');
  console.log('  2. Check console for real-time subscription messages');
  console.log('  3. Look for WebSocket connections in Network tab');
  console.log('  4. Report any errors that appear');
}

// Export for manual use
window.testFinalCta = {
  runAllTests,
  testElements: testFinalCtaElements,
  testRealtime: testRealtimeStatus,
  testUpdate: testDataUpdate,
  checkErrors: checkForErrors
};

// Auto-run tests
runAllTests();

console.log('\n💡 Use window.testFinalCta.runAllTests() to run tests again');
