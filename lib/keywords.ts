/**
 * Words for each page's <meta name="keywords"> tag. Google ignores this tag, so it changes nothing there;
 * some smaller search engines and SEO tools still read it. Name only what the page is really about,
 * and never another company or a service ArogyaBuddy doesn't offer.
 */
export const BASE_KEYWORDS = ['ArogyaBuddy', 'AarogyaBuddy', 'ArogyaBuddy clinic software', 'clinic management software'];

const PAGE_KEYWORDS: Record<string, string[]> = {
  '/': ['hospital management software', 'clinic software India', 'doctor appointment software', 'patient records software', 'clinic queue management', 'digital prescription software'],
  '/about': ['about ArogyaBuddy', 'healthcare software company', 'software for doctors', 'software for hospitals and clinics'],
  '/pricing': ['clinic software pricing', 'clinic software plans', 'price per user', 'software for solo doctors', 'hospital software pricing'],
  '/clinic-queue-management-software': ['clinic queue management software', 'patient queue system', 'clinic token system', 'waiting room TV display', 'walk-in patient management', 'OPD queue management'],
  '/clinic-software-price-india': ['clinic management software price in India', 'clinic software cost', 'hospital software price India', 'compare clinic software prices', 'EMR software price'],
  '/waitlist': ['ArogyaBuddy waitlist', 'early access clinic software', 'founding clinic offer'],
  '/contact': ['book clinic software demo', 'contact ArogyaBuddy', 'free clinic software demo'],
  '/privacy': ['ArogyaBuddy privacy policy', 'patient data protection', 'medical data privacy'],
  '/site-map': ['ArogyaBuddy sitemap'],
  '/blog': ['clinic management blog', 'clinic operations guides', 'patient experience', 'GST for clinics', 'patient data safety'],
  '/blog/shorten-clinic-waiting-room': ['reduce patient waiting time', 'clinic waiting room', 'clinic efficiency', 'patient flow'],
  '/blog/live-queue-screens': ['waiting room display', 'clinic queue screen', 'patient token display', 'patient experience'],
  '/blog/appointment-reminders-no-shows': ['reduce no-shows', 'appointment reminders', 'missed appointments', 'clinic appointments'],
  '/blog/whats-new-december-2026': ['ArogyaBuddy updates', 'ArogyaBuddy new features', 'December 2026'],
  '/blog/gst-on-clinic-services': ['GST on clinic services', 'GST for doctors', 'healthcare GST exemption', 'clinic billing India'],
  '/blog/patient-records-safety-checklist': ['patient records safety', 'medical records security', 'clinic data checklist', 'patient data privacy'],
  '/blog/paper-registers-to-digital-records': ['digital patient records', 'paper to digital records', 'clinic register', 'electronic medical records'],
};

/** The page's own words first, then the brand terms every page shares. */
export const keywordsFor = (path: string) => [...new Set([...(PAGE_KEYWORDS[path] ?? []), ...BASE_KEYWORDS])];
