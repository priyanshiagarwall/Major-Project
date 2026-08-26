import { scrapeLinkedInProfile } from './src/lib/services/linkedinApiService.js';

// Test the LinkedIn API service directly
async function testLinkedInService() {
  try {
    console.log('Testing LinkedIn API service...');
    
    const result = await scrapeLinkedInProfile('https://linkedin.com/in/test');
    
    console.log('Result:', {
      name: result.name,
      headline: result.headline,
      experiencesCount: result.experiences.length,
      skillsCount: result.skills.length,
      hasError: !!result.error,
      error: result.error
    });
    
    if (result.experiences.length > 0) {
      console.log('First experience:', result.experiences[0]);
      console.log('✅ LinkedIn API service working!');
    } else {
      console.log('❌ No experiences found');
    }
    
  } catch (error) {
    console.error('Error testing LinkedIn service:', error);
  }
}

testLinkedInService();
