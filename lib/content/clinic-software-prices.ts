/**
 * Prices other vendors print on their own public pages. Read each page again before changing `PRICES_CHECKED`,
 * and remove a row whose price can no longer be seen there: a wrong price for a competitor is worse than none.
 */
export const PRICES_CHECKED = '31 December 2026';

export interface VendorPrice {
  name: string;
  price: string;
  billing: string;
  covers: string;
  source: string;
}

export const VENDOR_PRICES: VendorPrice[] = [
  {
    name: 'DocEngage',
    price: '₹499 or ₹699 per user a month',
    billing: 'Yearly',
    covers: 'Clinical Management, Basic or Advanced. Also sold per centre at ₹30,000 or ₹36,000 a year for up to 10 users.',
    source: 'https://www.docengage.in/pricing',
  },
  {
    name: 'Eka Care',
    price: '₹706 or ₹1,695 a month',
    billing: 'Yearly, GST extra',
    covers: 'Pro (one clinic, 1 premium and 2 basic seats) or Max (adds pharmacy, lab and 5 beds).',
    source: 'https://www.eka.care/pricing',
  },
  {
    name: 'Healthray',
    price: '₹499 or ₹699 per user a month',
    billing: 'Yearly',
    covers: 'Clinical Management, Basic or Advanced. Also sold per centre at ₹30,000 or ₹36,000 a year for up to 10 users.',
    source: 'https://healthray.com/pricing/',
  },
  {
    name: 'MyOPD',
    price: 'From ₹8,000 a year',
    billing: 'Yearly',
    covers: 'Plans at ₹8,000 and ₹16,000 a year, with larger packs at ₹17,980 and ₹29,980.',
    source: 'https://www.myopd.in/blog/clinic-software-pricing/',
  },
];
