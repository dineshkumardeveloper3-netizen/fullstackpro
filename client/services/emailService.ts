// Email notification service for Luxura marketplace
// In a real application, this would integrate with services like:
// - SendGrid, Mailgun, AWS SES, or similar email providers
// - Email template engines like MJML or React Email

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  htmlContent: string;
  textContent: string;
  variables?: string[];
}

export interface EmailNotification {
  to: string;
  subject: string;
  htmlContent: string;
  textContent: string;
  template?: string;
  variables?: Record<string, any>;
}

class EmailService {
  private templates: Map<string, EmailTemplate> = new Map();

  constructor() {
    this.initializeTemplates();
  }

  private initializeTemplates() {
    // Welcome email template
    this.templates.set('welcome', {
      id: 'welcome',
      name: 'Welcome Email',
      subject: 'Welcome to Luxura - Your Premium Shopping Experience Awaits',
      htmlContent: '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Welcome to Luxura</title><style>body{font-family:Arial,sans-serif;color:#333}.container{max-width:600px;margin:0 auto;padding:20px}.header{background:#0f2415;padding:40px 20px;text-align:center}.logo{color:#f4d03f;font-size:32px}.content{padding:40px 20px}.button{background:#0f2415;color:white;padding:15px 30px;text-decoration:none;border-radius:5px}.footer{background:#f8f6f0;padding:20px;text-align:center}</style></head><body><div class="container"><div class="header"><div class="logo">LUXURA</div></div><div class="content"><h1>Welcome to Luxura, FIRST_NAME!</h1><p>Thank you for joining our exclusive community.</p><ul><li>Curated luxury collections</li><li>Exclusive early access</li><li>Complimentary shipping</li><li>Personal styling</li></ul><a href="SHOP_URL" class="button">Start Shopping</a></div><div class="footer"><p>© 2024 Luxura</p></div></div></body></html>',
      textContent: 'Welcome to Luxura, FIRST_NAME! Thank you for joining our luxury community. Start shopping: SHOP_URL Questions? concierge@luxura.com',
      variables: ['FIRST_NAME', 'SHOP_URL']
    });

    // Order confirmation template
    this.templates.set('orderConfirmation', {
      id: 'orderConfirmation',
      name: 'Order Confirmation',
      subject: 'Order Confirmed - ORDER_NUMBER | Luxura',
      htmlContent: '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Order Confirmation</title><style>body{font-family:Arial,sans-serif;color:#333}.container{max-width:600px;margin:0 auto;padding:20px}.header{background:#0f2415;padding:40px 20px;text-align:center}.logo{color:#f4d03f;font-size:32px;font-weight:300}.content{padding:40px 20px}.total{font-size:18px;font-weight:bold;text-align:right;margin-top:20px}.button{display:inline-block;background:#0f2415;color:white;padding:15px 30px;text-decoration:none;border-radius:5px}.footer{background:#f8f6f0;padding:20px;text-align:center;font-size:14px;color:#666}</style></head><body><div class="container"><div class="header"><div class="logo">LUXURA</div><p style="color:#faf9f6">Order Confirmation</p></div><div class="content"><h1>Thank you for your order, FIRST_NAME!</h1><p>Your order <strong>ORDER_NUMBER</strong> has been confirmed.</p><div class="total">Total: $TOTAL_AMOUNT</div><p><strong>Estimated Delivery:</strong> ESTIMATED_DELIVERY</p><a href="TRACKING_URL" class="button">Track Your Order</a></div><div class="footer"><p>© 2024 Luxura. All rights reserved.</p></div></div></body></html>',
      textContent: 'Thank you for your order, FIRST_NAME! Order: ORDER_NUMBER Status: Confirmed Total: $TOTAL_AMOUNT Estimated Delivery: ESTIMATED_DELIVERY Track: TRACKING_URL Questions? orders@luxura.com',
      variables: ['FIRST_NAME', 'ORDER_NUMBER', 'TOTAL_AMOUNT', 'ESTIMATED_DELIVERY', 'TRACKING_URL']
    });

    // Shipping notification template
    this.templates.set('shipping', {
      id: 'shipping',
      name: 'Shipping Notification',
      subject: 'Your Luxura Order Has Shipped',
      htmlContent: '<!DOCTYPE html><html><head><title>Order Shipped</title></head><body><h1>Your order has shipped, FIRST_NAME!</h1><p>Tracking: TRACKING_NUMBER</p><p>Delivery: ESTIMATED_DELIVERY</p></body></html>',
      textContent: 'Your order has shipped, FIRST_NAME! Tracking: TRACKING_NUMBER Delivery: ESTIMATED_DELIVERY',
      variables: ['FIRST_NAME', 'TRACKING_NUMBER', 'ESTIMATED_DELIVERY']
    });

    // Password reset template
    this.templates.set('passwordReset', {
      id: 'passwordReset',
      name: 'Password Reset',
      subject: 'Reset Your Luxura Password',
      htmlContent: '<!DOCTYPE html><html><head><title>Password Reset</title></head><body><h1>Reset Your Password</h1><p>Hello FIRST_NAME,</p><p>Click to reset: RESET_URL</p><p>Link expires in 1 hour.</p></body></html>',
      textContent: 'Reset Your Password. Hello FIRST_NAME, Reset link: RESET_URL This link expires in 1 hour.',
      variables: ['FIRST_NAME', 'RESET_URL']
    });
  }

  // Get template by ID
  getTemplate(templateId: string): EmailTemplate | undefined {
    return this.templates.get(templateId);
  }

  // Get all templates
  getAllTemplates(): EmailTemplate[] {
    return Array.from(this.templates.values());
  }

  // Replace variables in template content
  private replaceVariables(content: string, variables: Record<string, any>): string {
    let processedContent = content;

    // Map common variables to placeholder format
    const placeholderMap: Record<string, string> = {
      firstName: 'FIRST_NAME',
      orderNumber: 'ORDER_NUMBER',
      total: 'TOTAL_AMOUNT',
      estimatedDelivery: 'ESTIMATED_DELIVERY',
      trackingUrl: 'TRACKING_URL',
      shopUrl: 'SHOP_URL',
      trackingNumber: 'TRACKING_NUMBER',
      resetUrl: 'RESET_URL',
      email: 'EMAIL'
    };

    // Replace variables
    for (const [key, value] of Object.entries(variables)) {
      if (typeof value === 'string' || typeof value === 'number') {
        const placeholder = placeholderMap[key] || key.toUpperCase();
        processedContent = processedContent.replace(new RegExp(placeholder, 'g'), String(value));
      }
    }

    return processedContent;
  }

  // Send email notification
  async sendEmail(notification: EmailNotification): Promise<boolean> {
    try {
      // In a real application, this would call your email service API
      // For demo purposes, we'll just log the email and simulate success
      
      console.log('📧 Email Notification Sent:');
      console.log('To:', notification.to);
      console.log('Subject:', notification.subject);
      console.log('Template:', notification.template || 'Custom');
      console.log('HTML Content Preview:', notification.htmlContent.substring(0, 200) + '...');
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return true;
    } catch (error) {
      console.error('Failed to send email:', error);
      return false;
    }
  }

  // Send email using template
  async sendTemplateEmail(
    templateId: string,
    to: string,
    variables: Record<string, any>
  ): Promise<boolean> {
    const template = this.getTemplate(templateId);
    if (!template) {
      throw new Error(`Template ${templateId} not found`);
    }

    const htmlContent = this.replaceVariables(template.htmlContent, variables);
    const textContent = this.replaceVariables(template.textContent, variables);
    const subject = this.replaceVariables(template.subject, variables);

    return this.sendEmail({
      to,
      subject,
      htmlContent,
      textContent,
      template: templateId,
      variables,
    });
  }

  // Bulk email sending
  async sendBulkEmails(emails: EmailNotification[]): Promise<{ success: number; failed: number }> {
    let success = 0;
    let failed = 0;

    for (const email of emails) {
      try {
        const result = await this.sendEmail(email);
        if (result) {
          success++;
        } else {
          failed++;
        }
      } catch (error) {
        failed++;
        console.error('Bulk email failed:', error);
      }
    }

    return { success, failed };
  }

  // Send welcome email
  async sendWelcomeEmail(to: string, firstName: string): Promise<boolean> {
    return this.sendTemplateEmail('welcome', to, {
      firstName,
      shopUrl: 'https://luxura.com/products',
    });
  }

  // Send order confirmation email
  async sendOrderConfirmationEmail(
    to: string,
    orderData: {
      firstName: string;
      orderNumber: string;
      items: any[];
      total: number;
      estimatedDelivery: string;
    }
  ): Promise<boolean> {
    return this.sendTemplateEmail('orderConfirmation', to, {
      firstName: orderData.firstName,
      orderNumber: orderData.orderNumber,
      total: orderData.total.toString(),
      estimatedDelivery: orderData.estimatedDelivery,
      trackingUrl: `https://luxura.com/track/${orderData.orderNumber}`,
    });
  }

  // Send shipping notification
  async sendShippingNotification(
    to: string,
    shippingData: {
      firstName: string;
      orderNumber: string;
      trackingNumber: string;
      estimatedDelivery: string;
    }
  ): Promise<boolean> {
    return this.sendTemplateEmail('shipping', to, {
      ...shippingData,
      trackingUrl: `https://track.luxura.com/${shippingData.trackingNumber}`,
    });
  }

  // Send password reset email
  async sendPasswordResetEmail(
    to: string,
    userData: {
      firstName: string;
      email: string;
      resetToken: string;
    }
  ): Promise<boolean> {
    return this.sendTemplateEmail('passwordReset', to, {
      ...userData,
      resetUrl: `https://luxura.com/reset-password?token=${userData.resetToken}`,
    });
  }
}

// Export singleton instance
export const emailService = new EmailService();
export default emailService;
