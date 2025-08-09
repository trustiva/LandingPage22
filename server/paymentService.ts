import Stripe from 'stripe';
import { storage } from './storage';

// Initialize Stripe if API key is available, otherwise use mock mode
let stripe: Stripe | null = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2023-10-16",
  });
}

interface PaymentData {
  amount: number;
  method: 'credit_card' | 'bitcoin' | 'ethereum' | 'usdt' | 'bank_transfer';
  userId: string;
  applicationId?: string;
  currency?: string;
}

interface PaymentResult {
  success: boolean;
  paymentId?: string;
  client_secret?: string;
  error?: string;
  transactionHash?: string;
  address?: string;
}

export async function processPayment(data: PaymentData): Promise<any> {
  const { amount, method, userId, applicationId, currency = 'CAD' } = data;

  try {
    if (method === 'credit_card') {
      if (!stripe) {
        // Mock Stripe payment for development
        console.log('Stripe not configured, creating mock payment intent for:', data);
        const mockPayment = await storage.createPayment({
          userId,
          applicationId,
          amount: amount.toString(),
          currency,
          method: 'credit_card',
          status: 'pending',
          stripePaymentIntentId: 'mock_pi_' + Date.now(),
        });
        
        return {
          id: 'mock_pi_' + Date.now(),
          client_secret: 'mock_pi_' + Date.now() + '_secret_mock',
          amount: amount * 100,
          currency: currency.toLowerCase(),
          payment_id: mockPayment.id,
        };
      }

      // Real Stripe payment intent
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: currency.toLowerCase(),
        metadata: {
          userId,
          applicationId: applicationId || '',
        },
      });

      // Store payment record in database
      await storage.createPayment({
        userId,
        applicationId,
        amount: amount.toString(),
        currency,
        method: 'credit_card',
        status: 'pending',
        stripePaymentIntentId: paymentIntent.id,
      });

      return paymentIntent;
    }

    throw new Error(`Unsupported payment method: ${method}`);
  } catch (error) {
    console.error('Payment processing error:', error);
    throw error;
  }
}

export async function confirmPayment(paymentIntentId: string, paymentMethodId: string): Promise<PaymentResult> {
  try {
    if (!stripe) {
      // Mock confirmation for development
      console.log('Mock confirming payment:', paymentIntentId);
      return {
        success: true,
        paymentId: paymentIntentId,
      };
    }

    const paymentIntent = await stripe.paymentIntents.confirm(paymentIntentId, {
      payment_method: paymentMethodId,
    });

    if (paymentIntent.status === 'succeeded') {
      // Update payment status in database
      const payments = await storage.getUserPayments(paymentIntent.metadata?.userId || '');
      const payment = payments.find(p => p.stripePaymentIntentId === paymentIntentId);
      
      if (payment) {
        await storage.updatePayment(payment.id, {
          status: 'completed',
          processedAt: new Date(),
        });

        // Update application payment status if linked
        if (payment.applicationId) {
          await storage.updateApplication(payment.applicationId, {
            paymentStatus: 'completed',
          });
        }
      }

      return {
        success: true,
        paymentId: paymentIntent.id,
      };
    }

    return {
      success: false,
      error: 'Payment failed or requires additional action',
    };
  } catch (error) {
    console.error('Payment confirmation error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Payment confirmation failed',
    };
  }
}

export async function handleStripeWebhook(event: Stripe.Event): Promise<void> {
  try {
    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        await handleSuccessfulPayment(paymentIntent);
        break;

      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object as Stripe.PaymentIntent;
        await handleFailedPayment(failedPayment);
        break;

      default:
        console.log(`Unhandled Stripe webhook event type: ${event.type}`);
    }
  } catch (error) {
    console.error('Stripe webhook handling error:', error);
    throw error;
  }
}

async function handleSuccessfulPayment(paymentIntent: Stripe.PaymentIntent): Promise<void> {
  const payments = await storage.getUserPayments(paymentIntent.metadata?.userId || '');
  const payment = payments.find(p => p.stripePaymentIntentId === paymentIntent.id);
  
  if (payment) {
    await storage.updatePayment(payment.id, {
      status: 'completed',
      processedAt: new Date(),
    });

    // Update application status if linked
    if (payment.applicationId) {
      await storage.updateApplication(payment.applicationId, {
        paymentStatus: 'completed',
        status: 'submitted',
        submittedAt: new Date(),
      });
    }
  }
}

async function handleFailedPayment(paymentIntent: Stripe.PaymentIntent): Promise<void> {
  const payments = await storage.getUserPayments(paymentIntent.metadata?.userId || '');
  const payment = payments.find(p => p.stripePaymentIntentId === paymentIntent.id);
  
  if (payment) {
    await storage.updatePayment(payment.id, {
      status: 'failed',
      failureReason: paymentIntent.last_payment_error?.message || 'Payment failed',
    });
  }
}

// Subscription management for premium features
export async function createSubscription(userId: string, priceId: string): Promise<any> {
  try {
    if (!stripe) {
      console.log('Stripe not configured, creating mock subscription for user:', userId);
      return {
        id: 'mock_sub_' + Date.now(),
        client_secret: 'mock_sub_' + Date.now() + '_secret',
        status: 'active',
      };
    }

    const user = await storage.getUser(userId);
    if (!user) {
      throw new Error('User not found');
    }

    let customerId = user.stripeCustomerId;
    
    // Create Stripe customer if doesn't exist
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email || undefined,
        name: `${user.firstName} ${user.lastName}`.trim() || undefined,
        metadata: { userId },
      });
      customerId = customer.id;
      
      // Update user with Stripe customer ID
      await storage.upsertUser({
        ...user,
        stripeCustomerId: customerId,
      });
    }

    const subscription = await stripe.subscriptions.create({
      customer: customerId,
      items: [{ price: priceId }],
      payment_behavior: 'default_incomplete',
      expand: ['latest_invoice.payment_intent'],
    });

    return subscription;
  } catch (error) {
    console.error('Subscription creation error:', error);
    throw error;
  }
}