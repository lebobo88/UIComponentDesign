import { DesignSystem } from '../types';
import { storage } from './storage';

// Template metadata for easy reference
export const templateMetadata = [
  { id: 'healthcare-professional', name: 'Healthcare Professional', category: 'Healthcare' },
  { id: 'finance-corporate', name: 'Finance Corporate', category: 'Finance' },
  { id: 'education-vibrant', name: 'Education Vibrant', category: 'Education' },
  { id: 'ecommerce-modern', name: 'E-commerce Modern', category: 'E-commerce' },
  { id: 'saas-minimal', name: 'SaaS Minimal', category: 'Business' },
  { id: 'dark-cyberpunk', name: 'Dark Cyberpunk', category: 'Dark' },
  { id: 'nature-eco', name: 'Nature Eco', category: 'Nature' },
  { id: 'creative-artistic', name: 'Creative Artistic', category: 'Creative' },
  { id: 'tech-developer', name: 'Tech Developer', category: 'Technology' },
  { id: 'luxury-premium', name: 'Luxury Premium', category: 'Luxury' },
  { id: 'retro-vintage', name: 'Retro Vintage', category: 'Vintage' },
  { id: 'gaming-energetic', name: 'Gaming Energetic', category: 'Gaming' },
  { id: 'food-restaurant', name: 'Food Restaurant', category: 'Food' },
  { id: 'travel-adventure', name: 'Travel Adventure', category: 'Travel' },
  { id: 'fitness-wellness', name: 'Fitness Wellness', category: 'Fitness' },
  { id: 'music-entertainment', name: 'Music Entertainment', category: 'Entertainment' },
  { id: 'real-estate', name: 'Real Estate', category: 'Real Estate' },
  { id: 'fashion-beauty', name: 'Fashion Beauty', category: 'Fashion' },
  { id: 'legal-professional', name: 'Legal Professional', category: 'Legal' },
  { id: 'social-media', name: 'Social Media', category: 'Social' },
  { id: 'productivity-focus', name: 'Productivity Focus', category: 'Productivity' },
  { id: 'photography-creative', name: 'Photography Creative', category: 'Photography' },
  { id: 'architecture-modern', name: 'Architecture Modern', category: 'Architecture' },
  { id: 'ocean-breeze', name: 'Ocean Breeze', category: 'Nature' },
  { id: 'sunset-warm', name: 'Sunset Warm', category: 'Lifestyle' },
  { id: 'forest-natural', name: 'Forest Natural', category: 'Nature' },
  { id: 'pastel-dream', name: 'Pastel Dream', category: 'Pastel' },
  { id: 'monochrome-elegant', name: 'Monochrome Elegant', category: 'Minimal' },
  { id: 'neon-futuristic', name: 'Neon Futuristic', category: 'Futuristic' },
  { id: 'corporate-blue', name: 'Corporate Blue', category: 'Corporate' },
  { id: 'startup-modern', name: 'Startup Modern', category: 'Startup' },
  { id: 'meditation-calm', name: 'Meditation Calm', category: 'Wellness' },
  { id: 'news-media', name: 'News Media', category: 'Media' },
  { id: 'consulting-expert', name: 'Consulting Expert', category: 'Consulting' },
  { id: 'charity-nonprofit', name: 'Charity Nonprofit', category: 'Nonprofit' },
  { id: 'sports-energetic', name: 'Sports Energetic', category: 'Sports' },
  { id: 'education-kids', name: 'Education Kids', category: 'Education' },
  { id: 'ai-futuristic', name: 'AI Futuristic', category: 'AI' },
  { id: 'wedding-elegant', name: 'Wedding Elegant', category: 'Wedding' },
  { id: 'minimalist-clean', name: 'Minimalist Clean', category: 'Minimal' },
  { id: 'brutalist-bold', name: 'Brutalist Bold', category: 'Brutalist' },
  { id: 'space-cosmic', name: 'Space Cosmic', category: 'Space' },
  { id: 'vintage-paper', name: 'Vintage Paper', category: 'Vintage' },
  { id: 'crypto-blockchain', name: 'Crypto Blockchain', category: 'Crypto' },
  { id: 'wellness-spa', name: 'Wellness Spa', category: 'Wellness' },
  { id: 'construction-industrial', name: 'Construction Industrial', category: 'Industrial' },
  { id: 'consulting-luxury', name: 'Consulting Luxury', category: 'Luxury' },
  { id: 'organic-natural', name: 'Organic Natural', category: 'Organic' },
  { id: 'urban-modern', name: 'Urban Modern', category: 'Urban' },
  { id: 'innovation-tech', name: 'Innovation Tech', category: 'Technology' },
  { id: 'automotive-bold', name: 'Automotive Bold', category: 'Automotive' },
  { id: 'aviation-sky', name: 'Aviation Sky', category: 'Aviation' },
  { id: 'marine-ocean', name: 'Marine Ocean', category: 'Marine' },
  { id: 'energy-power', name: 'Energy Power', category: 'Energy' },
  { id: 'telecom-connect', name: 'Telecom Connect', category: 'Telecom' },
  { id: 'agriculture-farm', name: 'Agriculture Farm', category: 'Agriculture' },
  { id: 'pharmaceutical-medical', name: 'Pharmaceutical Medical', category: 'Healthcare' },
  { id: 'insurance-trust', name: 'Insurance Trust', category: 'Finance' },
  { id: 'logistics-shipping', name: 'Logistics Shipping', category: 'Logistics' },
  { id: 'hospitality-warm', name: 'Hospitality Warm', category: 'Hospitality' },
  { id: 'pet-care', name: 'Pet Care', category: 'Pet Care' },
  { id: 'childcare', name: 'Childcare', category: 'Childcare' },
  { id: 'senior-care', name: 'Senior Care', category: 'Healthcare' },
  { id: 'event-planning', name: 'Event Planning', category: 'Events' },
  { id: 'wedding-planner', name: 'Wedding Planner', category: 'Wedding' },
  { id: 'interior-design', name: 'Interior Design', category: 'Design' },
  { id: 'landscaping', name: 'Landscaping', category: 'Landscaping' },
  { id: 'cleaning-service', name: 'Cleaning Service', category: 'Services' },
  { id: 'security', name: 'Security', category: 'Security' },
  { id: 'education-online', name: 'Education Online', category: 'Education' },
  { id: 'language-learning', name: 'Language Learning', category: 'Education' },
  { id: 'cooking-culinary', name: 'Cooking Culinary', category: 'Food' },
  { id: 'baking-sweet', name: 'Baking Sweet', category: 'Food' },
  { id: 'coffee-cafe', name: 'Coffee Cafe', category: 'Food' },
  { id: 'tea-ceremony', name: 'Tea Ceremony', category: 'Food' },
  { id: 'wine-vineyard', name: 'Wine Vineyard', category: 'Food' },
  { id: 'beer-brewery', name: 'Beer Brewery', category: 'Food' },
  { id: 'cocktail-bar', name: 'Cocktail Bar', category: 'Entertainment' },
  { id: 'nightlife', name: 'Nightlife', category: 'Entertainment' },
  { id: 'daycare', name: 'Daycare', category: 'Childcare' },
  { id: 'tutoring', name: 'Tutoring', category: 'Education' },
  { id: 'coaching', name: 'Coaching', category: 'Coaching' },
  { id: 'mentoring', name: 'Mentoring', category: 'Coaching' },
  { id: 'therapy', name: 'Therapy', category: 'Healthcare' },
  { id: 'counseling', name: 'Counseling', category: 'Healthcare' },
  { id: 'dating', name: 'Dating', category: 'Social' },
  { id: 'social-network', name: 'Social Network', category: 'Social' },
  { id: 'blogging', name: 'Blogging', category: 'Media' },
  { id: 'journalism', name: 'Journalism', category: 'Media' },
  { id: 'publishing', name: 'Publishing', category: 'Media' },
  { id: 'bookstore', name: 'Bookstore', category: 'Retail' },
  { id: 'library', name: 'Library', category: 'Education' },
  { id: 'museum', name: 'Museum', category: 'Culture' },
  { id: 'gallery', name: 'Gallery', category: 'Culture' },
  { id: 'theater', name: 'Theater', category: 'Entertainment' },
  { id: 'cinema', name: 'Cinema', category: 'Entertainment' },
  { id: 'streaming', name: 'Streaming', category: 'Entertainment' },
  { id: 'podcast', name: 'Podcast', category: 'Media' },
  { id: 'radio', name: 'Radio', category: 'Media' },
  { id: 'broadcast', name: 'Broadcast', category: 'Media' },
];

/**
 * Map template ID to filename (handles numbered prefix)
 */
const getTemplateFilename = (templateId: string): string => {
  // Find the template in metadata to get its index
  const index = templateMetadata.findIndex(t => t.id === templateId);
  if (index >= 0) {
    // Format: 01-template-id.json (with leading zero for 01-09)
    const fileNumber = String(index + 1).padStart(2, '0');
    return `${fileNumber}-${templateId}.json`;
  }
  // Fallback: try without prefix
  return `${templateId}.json`;
};

/**
 * Load a template from the templates folder
 * Templates are stored in the templates/ directory (copied to public/templates/ for serving)
 */
export const loadTemplate = async (templateId: string): Promise<DesignSystem | null> => {
  try {
    const filename = getTemplateFilename(templateId);
    const response = await fetch(`/templates/${filename}`);
    
    if (!response.ok) {
      // Try alternative path without prefix as fallback
      const fallbackResponse = await fetch(`/templates/${templateId}.json`);
      if (!fallbackResponse.ok) {
        console.error(`Template ${templateId} not found at /templates/${filename} or /templates/${templateId}.json`);
        return null;
      }
      const contentType = fallbackResponse.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.error(`Template ${templateId} returned non-JSON content: ${contentType}`);
        return null;
      }
      const template = await fallbackResponse.json();
      return template as DesignSystem;
    }
    
    // Check if response is actually JSON
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      console.error(`Template ${templateId} returned non-JSON content: ${contentType}. Expected JSON but got HTML or other format.`);
      return null;
    }
    
    const template = await response.json();
    return template as DesignSystem;
  } catch (error) {
    console.error(`Error loading template ${templateId}:`, error);
    if (error instanceof SyntaxError) {
      console.error(`Failed to parse JSON. The file might be HTML (404 page) or corrupted.`);
    }
    return null;
  }
};

/**
 * Load and save a template to localStorage
 */
export const importTemplate = async (templateId: string): Promise<boolean> => {
  const template = await loadTemplate(templateId);
  if (!template) return false;
  
  storage.saveDesignSystem(template);
  return true;
};

/**
 * Get all available template IDs
 */
export const getAvailableTemplates = (): string[] => {
  return templateMetadata.map(t => t.id);
};

/**
 * Get templates by category
 */
export const getTemplatesByCategory = (category: string) => {
  return templateMetadata.filter(t => t.category === category);
};

/**
 * Get all categories
 */
export const getCategories = (): string[] => {
  const categories = new Set(templateMetadata.map(t => t.category));
  return Array.from(categories).sort();
};

