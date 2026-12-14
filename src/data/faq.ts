export type Topic = 'Demo' | 'Setup' | 'Data' | 'Billing';

export const faqTopics: ('All' | Topic)[] = ['All', 'Demo', 'Setup', 'Data', 'Billing'];

export const faqs: { id: string; topic: Topic; question: string; answer: string }[] = [
  { id: 'real', topic: 'Demo', question: 'Is StorePulse AI a real app I can install?', answer: 'No. It is a concept built to show product design and front-end engineering. You cannot install it, nothing connects to a store, and no payment is ever taken.' },
  { id: 'numbers', topic: 'Demo', question: 'Where do the numbers on this page come from?', answer: 'They are invented sample data for imaginary stores. The projections use the simple assumptions listed beside the demo and are not a promise of results.' },
  { id: 'ai', topic: 'Demo', question: 'Is there a live AI model behind the answers?', answer: 'Not in this build. The answers in “Ask your store” are written in advance. A production version would send your question to a model along with only the store figures needed to answer it.' },
  { id: 'install', topic: 'Setup', question: 'How would installation work?', answer: 'You would install from the Shopify App Store, review the permissions, and open the app inside your Shopify admin. No theme code editing would be needed for analytics.' },
  { id: 'control', topic: 'Setup', question: 'Would it change my store without asking?', answer: 'No. Actions start as suggestions. You approve each one, and you can allow specific routine actions to run on their own and switch that off at any time.' },
  { id: 'privacy', topic: 'Data', question: 'What customer data would it need?', answer: 'Order, product and inventory records, plus storefront events. The design asks for the smallest set of permissions and honours Shopify’s data access and deletion requests.' },
  { id: 'remove', topic: 'Data', question: 'What happens to data after uninstalling?', answer: 'The planned behaviour is to revoke access immediately and delete stored store data when Shopify sends the shop redaction request.' },
  { id: 'cancel', topic: 'Billing', question: 'How would billing work?', answer: 'Charges would appear on your Shopify invoice through Shopify’s app billing. Yearly plans cost the price of ten months.' },
];
