/**
 * URL Slug Utilities for Beyond Slim
 * Handles creation and management of SEO-friendly URLs
 */

// Function to generate URL slug from title
export const generateSlug = (title) => {
  if (!title) return '';
  
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

// Function to extract ID from slug (if needed)
export const extractIdFromSlug = (slug) => {
  const match = slug.match(/^(\d+)-/);
  return match ? parseInt(match[1]) : null;
};

// Product URL slugs
export const productSlugs = {
  'beyond-slim-capsules': {
    id: 'beyond-slim-capsules',
    title: 'Beyond Slim Capsules',
    slug: 'beyond-slim-capsules',
    url: '/product/beyond-slim-capsules',
    metaTitle: 'Beyond Slim Capsules - Natural Weight Loss Supplement',
    metaDescription: 'Transform your body naturally with Beyond Slim\'s cutting-edge formula. Visible results, 100% satisfaction guaranteed.',
    keywords: ['weight loss', 'natural supplements', 'beyond slim', 'ayurvedic', 'fat burner']
  }
};

// Blog URL slugs (generated from existing blog data)
export const blogSlugs = {
  'weight-loss': {
    id: 1,
    title: 'BeyondSlim Simple and Natural Approach to Real Weight Loss',
    slug: 'weight-loss',
    url: '/blog/weight-loss',
    metaTitle: 'BeyondSlim Simple and Natural Approach to Real Weight Loss',
    metaDescription: 'BeyondSlim Ayurvedic Slimming Oil helps support weight loss naturally. Use with simple lifestyle habits to feel lighter, healthier, and energized.',
    keywords: ['weight loss', 'BeyondSlim', 'Ayurvedic slimming oil', 'natural weight loss', 'ayurvedic weight loss', 'slimming oil', 'belly fat', 'weight management', 'natural approach']
  },
  'reduces-belly-fat': {
      id: 2,
      title: 'BeyondSlim Fat Burner Oil to Reduce Belly Fat Naturally',
      slug: 'reduces-belly-fat',
      url: '/blog/reduces-belly-fat',
      metaTitle: 'Beyond Slim Fat Burner Oil to Reduce Belly Fat Naturally',
      metaDescription: 'BeyondSlim Fat Burner Oil reduces belly fat naturally with ayurvedic herbs. Safe, vegan, and cruelty-free oil for slimming, skin tightening & metabolism support.',
      keywords: [
        'Reduce Belly Fat',
        'BeyondSlim',
        'Fat Burner Oil',
        'Ayurvedic Slimming Oil',
        'belly fat reduction',
        'slimming oil',
        'natural fat burner',
        'skin tightening oil',
        'ayurvedic fat loss',
        'weight management oil'
      ]
  },

};

// Page URL slugs
export const pageSlugs = {
  home: {
    slug: '',
    url: '/',
    title: 'Beyond Slim - Natural Weight Loss Supplement',
    metaTitle: 'Beyond Slim - Transform Your Body Naturally',
    metaDescription: 'Transform your body naturally with Beyond Slim\'s cutting-edge formula. Visible results, 100% satisfaction guaranteed.'
  },
  about: {
    slug: 'about-us',
    url: '/about-us',
    title: 'About Beyond Slim',
    metaTitle: 'About Beyond Slim - Our Story & Mission',
    metaDescription: 'Learn about Beyond Slim\'s mission to help people achieve their weight loss goals naturally and safely.'
  },
  product: {
    slug: 'product',
    url: '/product',
    title: 'Beyond Slim Products',
    metaTitle: 'Beyond Slim Products - Natural Weight Loss Supplements',
    metaDescription: 'Explore our range of natural weight loss supplements designed to help you achieve your goals safely and effectively.'
  },
  contact: {
    slug: 'contact-us',
    url: '/contact-us',
    title: 'Contact Beyond Slim',
    metaTitle: 'Contact Us - Beyond Slim Customer Support',
    metaDescription: 'Get in touch with Beyond Slim customer support for questions about our products, orders, or general inquiries.'
  },
  faq: {
    slug: 'frequently-asked-questions',
    url: '/frequently-asked-questions',
    title: 'FAQ - Beyond Slim',
    metaTitle: 'Frequently Asked Questions - Beyond Slim',
    metaDescription: 'Find answers to common questions about Beyond Slim products, usage, shipping, and more.'
  },
  blog: {
    slug: 'blogs',
    url: '/blogs',
    title: 'Health & Wellness Blog',
    metaTitle: 'Health & Wellness Blog - Beyond Slim',
    metaDescription: 'Read the latest articles on natural weight loss, healthy living, and wellness tips from Beyond Slim experts.'
  },
  checkout: {
    slug: 'secure-checkout',
    url: '/secure-checkout',
    title: 'Secure Checkout',
    metaTitle: 'Secure Checkout - Beyond Slim',
    metaDescription: 'Complete your Beyond Slim purchase with our secure checkout process. Fast, safe, and convenient.'
  }
};

// Function to get slug data by URL
export const getSlugByUrl = (url) => {
  // Check product slugs
  const productSlug = Object.values(productSlugs).find(slug => slug.url === url);
  if (productSlug) return productSlug;
  
  // Check blog slugs
  const blogSlug = Object.values(blogSlugs).find(slug => slug.url === url);
  if (blogSlug) return blogSlug;
  
  // Check page slugs
  const pageSlug = Object.values(pageSlugs).find(slug => slug.url === url);
  if (pageSlug) return pageSlug;
  
  return null;
};

// Function to get blog post by slug
export const getBlogBySlug = (slug) => {
  return blogSlugs[slug] || null;
};

// Function to get product by slug
export const getProductBySlug = (slug) => {
  return productSlugs[slug] || null;
};

// Function to generate sitemap data
export const generateSitemap = () => {
  const sitemapData = [];
  
  // Add page URLs
  Object.values(pageSlugs).forEach(page => {
    sitemapData.push({
      url: page.url,
      changefreq: page.slug === '' ? 'daily' : 'weekly',
      priority: page.slug === '' ? '1.0' : '0.8'
    });
  });
  
  // Add product URLs
  Object.values(productSlugs).forEach(product => {
    sitemapData.push({
      url: product.url,
      changefreq: 'weekly',
      priority: '0.9'
    });
  });
  
  // Add blog URLs
  Object.values(blogSlugs).forEach(blog => {
    sitemapData.push({
      url: blog.url,
      changefreq: 'monthly',
      priority: '0.7'
    });
  });
  
  return sitemapData;
};

// Function to validate and sanitize slug
export const validateSlug = (slug) => {
  if (!slug || typeof slug !== 'string') return false;
  
  // Check if slug contains only valid characters
  const slugRegex = /^[a-z0-9-]+$/;
  return slugRegex.test(slug) && slug.length > 0 && slug.length <= 100;
};

// Function to create breadcrumb data
export const createBreadcrumbs = (currentUrl) => {
  const breadcrumbs = [
    { label: 'Home', url: '/' }
  ];
  
  const urlParts = currentUrl.split('/').filter(part => part);
  
  if (urlParts.length > 0) {
    if (urlParts[0] === 'health-blog') {
      breadcrumbs.push({ label: 'Blog', url: '/health-blog' });
      
      if (urlParts.length > 1) {
        const blogSlug = urlParts[1];
        const blogPost = getBlogBySlug(blogSlug);
        if (blogPost) {
          breadcrumbs.push({ label: blogPost.title, url: blogPost.url });
        }
      }
    } else if (urlParts[0] === 'products') {
      breadcrumbs.push({ label: 'Products', url: '/products' });
      
      if (urlParts.length > 1) {
        const productSlug = urlParts[1];
        const product = getProductBySlug(productSlug);
        if (product) {
          breadcrumbs.push({ label: product.title, url: product.url });
        }
      }
    } else {
      // Handle other pages
      const pageSlug = Object.values(pageSlugs).find(page => 
        page.url === '/' + urlParts.join('/')
      );
      if (pageSlug) {
        breadcrumbs.push({ label: pageSlug.title, url: pageSlug.url });
      }
    }
  }
  
  return breadcrumbs;
};

const urlSlugs = {
  generateSlug,
  extractIdFromSlug,
  productSlugs,
  blogSlugs,
  pageSlugs,
  getSlugByUrl,
  getBlogBySlug,
  getProductBySlug,
  generateSitemap,
  validateSlug,
  createBreadcrumbs
};

export default urlSlugs;
