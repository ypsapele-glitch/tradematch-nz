import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2024-11-20.acacia",
  typescript: true,
});

export const PLANS = {
  basic: {
    name: "Basic",
    priceId: process.env.STRIPE_PRICE_BASIC || "price_basic_placeholder",
    amount: 3900, // $39 NZD
  },
  pro: {
    name: "Pro",
    priceId: process.env.STRIPE_PRICE_PRO || "price_pro_placeholder",
    amount: 7900, // $79 NZD
  },
} as const;

export type PlanKey = keyof typeof PLANS;

/**
 * Create a Stripe Checkout session for a subscription.
 * Call from an API route after the user is authenticated.
 */
export async function createCheckoutSession({
  customerId,
  priceId,
  userId,
  successUrl,
  cancelUrl,
}: {
  customerId?: string;
  priceId: string;
  userId: string;
  successUrl: string;
  cancelUrl: string;
}) {
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { userId },
    subscription_data: {
      metadata: { userId },
    },
  });
  return session;
}
