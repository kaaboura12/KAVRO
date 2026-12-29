export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface FaqSection {
  id: string;
  number: string;
  title: string;
  label: string;
  items: FaqItem[];
}

export const FAQ_SECTIONS: FaqSection[] = [
  {
    id: "product",
    number: "01",
    title: "PRODUCT",
    label: "PRODUCT",
    items: [
      {
        question: "How does the magnetic attachment work?",
        answer:
          "KAVRO MAGLOCK integrates a built-in magnet engineered to attach securely to compatible steel gym equipment frames.",
        defaultOpen: true,
      },
      {
        question: "Which gym equipment is compatible?",
        answer:
          "Compatible with ferromagnetic steel uprights, squat racks, cable machines, and bench frames.",
      },
      {
        question: "How does the integrated pocket work?",
        answer:
          "The integrated storage pocket keeps your smartphone, AirPods, keys, and small essentials organized and off the gym floor.",
      },
      {
        question: "How should I care for my towel?",
        answer:
          "[Placeholder: Official washing and care instructions will be listed on the product care label.]",
      },
    ],
  },
  {
    id: "orders",
    number: "02",
    title: "ORDERS",
    label: "ORDERS",
    items: [
      {
        question: "How can I place an order?",
        answer:
          "Add KAVRO MAGLOCK to your bag and complete the single-page Tunisian checkout with your phone number and governorate.",
      },
      {
        question: "Can I modify my order?",
        answer:
          "[Placeholder: Contact support with your order reference before dispatch to modify your order.]",
      },
      {
        question: "How can I track my order?",
        answer:
          "[Placeholder: Courier tracking details and phone confirmation process.]",
      },
    ],
  },
  {
    id: "delivery",
    number: "03",
    title: "DELIVERY",
    label: "DELIVERY",
    items: [
      {
        question: "Which areas in Tunisia do you deliver to?",
        answer:
          "We deliver nationwide across all 24 Tunisian governorates.",
      },
      {
        question: "What are the delivery fees?",
        answer:
          "[Placeholder: Standard flat delivery fee in TND across Tunisia.]",
      },
      {
        question: "How long does delivery take?",
        answer:
          "[Placeholder: Estimated 24–72 hours depending on governorate.]",
      },
    ],
  },
  {
    id: "payment",
    number: "04",
    title: "PAYMENT & RETURNS",
    label: "PAYMENT",
    items: [
      {
        question: "Is Cash on Delivery available?",
        answer:
          "Yes. Cash on Delivery (COD) in TND is available for all orders across Tunisia.",
      },
      {
        question: "Which electronic payment methods are accepted?",
        answer:
          "[Placeholder: Tunisian bank card / local electronic payment options.]",
      },
      {
        question: "What is the return policy & damaged item procedure?",
        answer:
          "[Placeholder: Return window, unused condition criteria, and immediate replacement steps if an item arrives damaged.]",
      },
    ],
  },
];

