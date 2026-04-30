import { Injectable, signal } from '@angular/core';
import { Email } from '../models/email';

@Injectable({ providedIn: 'root' })
export class EmailService {

  private readonly _emails = signal<Email[]>([
    {
      id: 1,
      sender: 'Sarah Chen',
      senderEmail: 'sarah@acme.com',
      subject: 'Q4 Budget Review — Action Required',
      category: 'Work',
      priority: 'High',
      date: 'Today, 9:14 AM',
      read: false,
      body: `Hi Alex,

I wanted to follow up on the Q4 budget review. We need to finalize the numbers by end of week. Please review the attached spreadsheet and provide your sign-off on the engineering allocation.

The board meeting is on Friday and we need all department heads to confirm their budgets by Thursday EOD.

Key items requiring your approval:
• Engineering headcount budget: $2.4M
• Infrastructure & tooling: $380K
• Training & development: $95K

Please let me know if you have any questions or concerns. Happy to hop on a quick call to discuss.

Thanks,
Sarah`
    },
    {
      id: 2,
      sender: 'Shopify',
      senderEmail: 'noreply@shopify.com',
      subject: '🛒 40% Off — Black Friday is here!',
      category: 'Promotions',
      priority: 'Low',
      date: 'Today, 8:30 AM',
      read: true,
      body: `Your Black Friday deals are waiting!

Shop now and save up to 40% on all Shopify plans. Whether you're just starting out or scaling your business, there's never been a better time to join Shopify.

Use code: BFCM40 at checkout.

Offer expires Sunday at midnight.`
    },
    {
      id: 3,
      sender: 'Marcus Webb',
      senderEmail: 'marcus@partner.co',
      subject: 'Partnership Proposal — Q1 2025',
      category: 'Work',
      priority: 'Medium',
      date: 'Yesterday',
      read: true,
      body: `Hey Alex,

Thanks for the great call last week. I've put together a partnership proposal for Q1 2025. Here are the key highlights:

Revenue Share Model:
• 70/30 split in your favor for Year 1
• Moves to 60/40 in Year 2 based on milestones

Pilot Program:
• 60-day joint pilot starting January 15
• Dedicated success manager from our side

Go-to-Market:
• Co-branded landing page
• Joint webinar series (4 sessions)
• Shared LinkedIn presence

Let me know when you're free to hop on a call and review the full deck.

Best,
Marcus`
    },
    {
      id: 4,
      sender: 'Mom',
      senderEmail: 'mom@family.net',
      subject: 'Thanksgiving dinner plans 🦃',
      category: 'Personal',
      priority: 'Low',
      date: 'Yesterday',
      read: true,
      body: `Hi sweetheart!

Just checking in about Thanksgiving. Are you coming home this year? We're planning to have everyone over on Thursday and it would be wonderful to have you here.

Your Aunt Linda and Uncle Bob are coming, along with the cousins. Grammy is also joining us this year which will be so special.

Let me know if you have any dietary restrictions this year — I know you've been trying to eat healthier! I'll make sure to have some good options.

Also, do you need me to book you a flight? Dates are filling up fast!

Love you lots,
Mom`
    },
    {
      id: 5,
      sender: 'GitHub',
      senderEmail: 'noreply@github.com',
      subject: '[CI] Build failed on main branch',
      category: 'Work',
      priority: 'High',
      date: 'Nov 12',
      read: false,
      body: `Your CI/CD pipeline has failed on the main branch.

Repository: smart-email-assistant/backend
Branch: main
Commit: a3f92c1 — "feat: add AI summarization endpoint"

Failed Tests (3):
✗ AuthService.validateToken — Expected 200, got 401
✗ EmailController.fetchInbox — Timeout after 5000ms
✗ SummaryService.generate — Missing API key in test env

Build Log:
npm run test failed with exit code 1
Duration: 2m 14s

Please review the build log and push a fix urgently. The staging environment is blocked.

View full logs → github.com/your-org/smart-email-assistant/actions`
    },
    {
      id: 6,
      sender: 'Netflix',
      senderEmail: 'info@netflix.com',
      subject: "New shows added this week 🎬",
      category: 'Promotions',
      priority: 'Low',
      date: 'Nov 11',
      read: true,
      body: `Don't miss what's new on Netflix this week!

New Releases:
• "The Architect" — Season 2 now streaming
• "Cold Meridian" — New thriller series
• "Chef's Table: Street Food" — Season 4

Trending in your region:
• Squid Game Season 3
• Wednesday Season 2

Continue watching where you left off.`
    },
    {
      id: 7,
      sender: 'David Park',
      senderEmail: 'dpark@investor.vc',
      subject: 'Investor Update — November 2024',
      category: 'Work',
      priority: 'High',
      date: 'Nov 10',
      read: false,
      body: `Alex,

Looking forward to the monthly investor update. A few things I'd like to see included:

1. MRR Dashboard
   Current MRR, MoM growth, churn rate, and net revenue retention

2. Enterprise Pipeline
   Any updates on the 3 enterprise deals we discussed in October

3. Product Roadmap
   Q1 2025 priorities and any timeline shifts

4. Team Updates
   New hires and open positions

The LP meeting is scheduled for November 20th and I'd like to share your update with the broader group. Can you have it to me by November 17th?

Let me know if you need anything from our side.

—David`
    },
    {
      id: 8,
      sender: 'LinkedIn',
      senderEmail: 'noreply@linkedin.com',
      subject: 'You have 5 new connection requests',
      category: 'Promotions',
      priority: 'Low',
      date: 'Nov 9',
      read: true,
      body: `You have 5 new people who want to connect with you on LinkedIn.

• Priya Sharma — Product Manager at Stripe
• Jake Morrison — Engineering Lead at Vercel
• Anita Desai — VP Sales at Salesforce
• Tom Bradley — Founder at EarlyStage.vc
• Lisa Chen — Designer at Figma

Don't leave them waiting — connect today and grow your professional network.`
    }
  ]);

  readonly emails = this._emails.asReadonly();

  getById(id: number): Email | undefined {
    return this._emails().find(e => e.id === id);
  }

  get stats() {
    const all = this._emails();
    return {
      total:      all.length,
      urgent:     all.filter(e => e.priority === 'High').length,
      work:       all.filter(e => e.category === 'Work').length,
      promotions: all.filter(e => e.category === 'Promotions').length,
    };
  }

  markRead(id: number): void {
    this._emails.update(emails =>
      emails.map(e => e.id === id ? { ...e, read: true } : e)
    );
  }
}