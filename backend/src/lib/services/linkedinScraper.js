import puppeteer from 'puppeteer';
import * as cheerio from 'cheerio';

/**
 * Scrape LinkedIn profile for experience and other professional information
 * Updated with current LinkedIn selectors (2024)
 */

export async function scrapeLinkedInProfile(linkedinUrl) {
  let browser;
  try {
    console.log(`Scraping real LinkedIn profile: ${linkedinUrl}`);
    
    // Launch browser with stealth options
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--single-process',
        '--disable-gpu',
        '--disable-web-security',
        '--disable-features=VizDisplayCompositor'
      ]
    });

    const page = await browser.newPage();
    
    // Set realistic user agent
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    // Set viewport
    await page.setViewport({ width: 1366, height: 768 });

    // Navigate to LinkedIn profile
    console.log('Navigating to LinkedIn profile...');
    await page.goto(linkedinUrl, { waitUntil: 'networkidle2', timeout: 30000 });

    // Wait for page to load completely
    await page.waitForTimeout(3000);

    // Extract page content
    const content = await page.content();
    const $ = cheerio.load(content);

    console.log('Page loaded, analyzing content...');

    // Check if we're on a LinkedIn profile page
    const pageTitle = $('title').text();
    console.log('Page title:', pageTitle);
    
    if (!pageTitle.includes('LinkedIn')) {
      console.log('This might not be a LinkedIn profile page');
    }

    // Extract profile information
    const profileData = {
      name: '',
      headline: '',
      experiences: [],
      skills: [],
      location: ''
    };

    // Extract name - try multiple selectors
    profileData.name = $('.text-heading-xlarge').first().text().trim() || 
                      $('h1').first().text().trim() ||
                      $('.pv-text-details__left-panel h1').text().trim();

    // Extract headline
    profileData.headline = $('.text-body-medium.break-words').first().text().trim() || 
                          $('.text-body-medium').first().text().trim();

    // Extract location
    profileData.location = $('.text-body-small').first().text().trim() ||
                          $('.pv-top-card--location').text().trim();

    console.log(`Profile: ${profileData.name} - ${profileData.headline}`);

    // Extract experience with updated LinkedIn selectors
    console.log('Attempting to extract experience data...');
    
    // Method 1: Current LinkedIn structure (2024)
    console.log('Method 1: Current LinkedIn selectors...');
    
    // Look for experience section with various selectors
    const experienceSelectors = [
      '#experience',
      '[data-section="experience"]',
      '.pvs-profile-section__card-item',
      '.pv-profile-section__card-item',
      '.experience-section',
      '.experience',
      '.pvs-list__outer-container'
    ];

    let foundExperiences = false;

    for (const selector of experienceSelectors) {
      const $experienceSection = $(selector);
      console.log(`Trying selector: ${selector}, found: ${$experienceSection.length} elements`);
      
      if ($experienceSection.length > 0) {
        // Try to find experience items within this section
        const experienceItems = $experienceSection.find('.pvs-list__paged-list-item, .pv-profile-section__card-item, .experience-item, li');
        console.log(`Found ${experienceItems.length} potential experience items`);
        
        experienceItems.each((index, element) => {
          const $exp = $(element);
          
          // Extract title - try multiple selectors
          const title = $exp.find('.t-16.t-bold, .t-bold, h3, .text-heading-medium').first().text().trim() ||
                       $exp.find('[data-field="experience_company_logo"]').parent().find('span').eq(1).text().trim() ||
                       $exp.find('.mr1.t-bold').first().text().trim();
          
          // Extract company - try multiple selectors
          const company = $exp.find('.t-14.t-normal, .t-normal, .text-body-medium').eq(1).text().trim() ||
                         $exp.find('[data-field="experience_company_logo"]').parent().find('span').eq(2).text().trim() ||
                         $exp.find('.t-14').eq(1).text().trim();
          
          // Extract duration - try multiple selectors
          const duration = $exp.find('.t-14.t-normal, .t-normal, .text-body-small').eq(2).text().trim() ||
                          $exp.find('.t-14').eq(2).text().trim() ||
                          $exp.find('.date-range').text().trim();
          
          // Extract description
          let description = '';
          const descElement = $exp.find('.t-14.t-normal, .inline-show-more-text, .full-width, .description').last();
          if (descElement.length > 0) {
            description = descElement.text().trim();
          }

          // Clean up the data
          const cleanTitle = title.split('\n')[0].trim();
          const cleanCompany = company.split('\n')[0].trim();
          const cleanDuration = duration.split('\n')[0].trim();

          if (cleanTitle && cleanCompany && cleanTitle.length > 0 && cleanCompany.length > 0) {
            console.log(`✅ Found experience: ${cleanTitle} at ${cleanCompany}`);
            profileData.experiences.push({
              title: cleanTitle,
              company: cleanCompany,
              duration: cleanDuration,
              description: description.substring(0, 500),
              year: extractYearFromDuration(cleanDuration)
            });
            foundExperiences = true;
          }
        });
      }
    }

    // Method 2: Try text-based extraction if no structured data found
    if (!foundExperiences) {
      console.log('Method 2: Text-based extraction...');
      const pageText = $('body').text();
      
      // Look for experience patterns in text
      const patterns = [
        /([A-Za-z0-9\s&.,-]+)\s*·\s*([A-Za-z0-9\s&.,-]+)\s*·\s*([A-Za-z0-9\s&.,()-]+)/g,
        /([A-Za-z0-9\s&.,-]+)\s*•\s*([A-Za-z0-9\s&.,-]+)\s*•\s*([A-Za-z0-9\s&.,()-]+)/g,
        /([A-Za-z0-9\s&.,-]+)\s*\|\s*([A-Za-z0-9\s&.,-]+)\s*\|\s*([A-Za-z0-9\s&.,()-]+)/g
      ];
      
      for (const pattern of patterns) {
        let match;
        const textExperiences = [];
        
        while ((match = pattern.exec(pageText)) !== null && textExperiences.length < 5) {
          const [, title, company, duration] = match;
          if (company.trim() && title.trim() && duration.trim()) {
            console.log(`✅ Found text experience: ${title.trim()} at ${company.trim()}`);
            textExperiences.push({
              title: title.trim(),
              company: company.trim(),
              duration: duration.trim(),
              description: 'Experience extracted from text',
              year: extractYearFromDuration(duration.trim())
            });
          }
        }
        
        if (textExperiences.length > 0) {
          profileData.experiences = textExperiences;
          foundExperiences = true;
          break;
        }
      }
    }

    // Method 3: Try to find any elements that look like experience
    if (!foundExperiences) {
      console.log('Method 3: Generic element search...');
      $('div, li, section').each((index, element) => {
        const $el = $(element);
        const text = $el.text().trim();
        
        // Look for patterns that suggest experience
        if (text.includes('·') || text.includes('•') || text.includes('|')) {
          const parts = text.split(/·|•|\|/).map(part => part.trim()).filter(part => part.length > 0);
          if (parts.length >= 2) {
            const [title, company, duration] = parts;
            if (title && company && title.length > 0 && company.length > 0 && company.length > 3) {
              console.log(`✅ Found generic experience: ${title} at ${company}`);
              profileData.experiences.push({
                title,
                company,
                duration: duration || 'Unknown',
                description: 'Experience extracted from generic element',
                year: extractYearFromDuration(duration || '2020')
              });
              foundExperiences = true;
            }
          }
        }
      });
    }

    // Extract skills
    console.log('Extracting skills...');
    $('.skill-item, .pvs-list__paged-list-item, .skill').each((index, element) => {
      const $skill = $(element);
      const skillName = $skill.text().trim();
      if (skillName && skillName.length > 0 && skillName.length < 50 && !profileData.skills.includes(skillName)) {
        profileData.skills.push(skillName);
      }
    });

    console.log(`Final result: ${profileData.experiences.length} experiences, ${profileData.skills.length} skills`);

    // Return the profile data
    if (profileData.experiences.length === 0) {
      console.log('No experience data found - returning error message');
      return {
        name: profileData.name || 'LinkedIn User',
        headline: profileData.headline || 'Professional',
        experiences: [],
        skills: profileData.skills,
        location: profileData.location || 'Unknown',
        error: 'Unable to extract experience data. This could be due to:\n- Private LinkedIn profile\n- Login required to view full profile\n- LinkedIn anti-scraping protection\n- Profile has no experience listed'
      };
    }

    return profileData;

  } catch (error) {
    console.error('Error scraping LinkedIn profile:', error);
    
    return {
      name: 'LinkedIn User',
      headline: 'Professional',
      experiences: [],
      skills: [],
      location: 'Unknown',
      error: 'LinkedIn scraping failed: ' + error.message
    };
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// Helper function to extract year from duration string
function extractYearFromDuration(duration) {
  const currentYear = new Date().getFullYear();
  
  if (duration.includes('Present')) {
    const startYear = parseInt(duration.match(/\d{4}/)?.[0] || currentYear);
    return startYear;
  }
  
  const yearMatch = duration.match(/\d{4}/);
  return yearMatch ? parseInt(yearMatch[0]) : currentYear;
}

// Alternative implementation using axios (limited data)
export async function scrapeLinkedInProfileSimple(linkedinUrl) {
  try {
    console.log(`Simple scraping LinkedIn profile: ${linkedinUrl}`);
    
    // Return empty profile for now
    return {
      name: 'LinkedIn User',
      headline: 'Professional',
      experiences: [],
      skills: []
    };
  } catch (error) {
    console.error('Simple scraping failed:', error);
    return null;
  }
}
