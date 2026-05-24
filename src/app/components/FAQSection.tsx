import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'How does Click & Collect work?',
    answer: 'Simply browse products from your favorite store, add items to your cart, and place an order. You will receive a notification when your order is ready for collection at the store or can opt for home delivery (minimum MWK 30,000).'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept Mpamba Mobile Money, Airtel Money, and local bank cards. All payments are processed securely through our payment gateway.'
  },
  {
    question: 'How long does it take to prepare my order?',
    answer: 'Preparation times vary by store. Grocery stores typically take 2-4 hours, building materials 4-6 hours, and wholesale orders 6-24 hours. You will see the estimated preparation time when browsing each store.'
  },
  {
    question: 'Can I shop from multiple stores at once?',
    answer: 'No, you can only shop from one store at a time. This ensures efficient order preparation and collection. If you want to order from another store, please complete or clear your current cart first.'
  },
  {
    question: 'What if an item is out of stock?',
    answer: 'When adding items to your cart, you can choose to allow similar replacement products. If an item is unavailable, the store will suggest a comparable alternative at a similar or lower price, or remove it from your order.'
  },
  {
    question: 'Is there a minimum order amount?',
    answer: 'There is no minimum for Click & Collect orders. However, home delivery requires a minimum order of MWK 30,000.'
  },
  {
    question: 'How do I track my order?',
    answer: 'After placing your order, you will receive push notifications about your order status. You can also check your profile to view all current and past orders.'
  },
  {
    question: 'What do I need for collection?',
    answer: 'Bring your digital receipt (available in your profile) and a valid ID. Your profile name must match the collection name for security purposes.'
  },
  {
    question: 'Can I cancel or modify my order?',
    answer: 'You can cancel or modify your order within 15 minutes of placing it. After that, the store begins preparing your items and changes are no longer possible.'
  },
  {
    question: 'Are there any service fees?',
    answer: 'Click & Collect is free. Home delivery costs MWK 2,500 within Lilongwe, Blantyre, and Mzuzu. Additional charges may apply for distant locations.'
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="bg-white border border-neutral-100 rounded-2xl overflow-hidden transition-all"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full flex items-center justify-between p-6 text-left hover:bg-neutral-50 transition-colors"
          >
            <span className="font-bold text-neutral-900 pr-4">{faq.question}</span>
            <div className="flex-shrink-0">
              {openIndex === index ? (
                <ChevronUp className="h-5 w-5 text-emerald-600" />
              ) : (
                <ChevronDown className="h-5 w-5 text-neutral-400" />
              )}
            </div>
          </button>
          
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 text-neutral-600 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
