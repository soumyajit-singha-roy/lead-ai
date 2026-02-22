export const mockLeads = [
    { id: 1, name: 'Rahul Mehta', email: 'rahul@realty.ae', phone: '+971-50-123-4567', budget: '3,000,000 AED', timeline: '1 month', source: 'Meta Ads', description: 'Looking for 3BHK in Dubai Marina with sea view. Ready to buy immediately.', score: 92, category: 'Hot', assignedTo: 'Sarah Khan', status: 'Contacted', date: '2026-02-22', reasoning: { budget: 30, urgency: 25, location: 20, intent: 17 }, actions: ['Call within 5 mins', 'Assign senior closer', 'Send property brochure'] },
    { id: 2, name: 'Priya Sharma', email: 'priya.s@gmail.com', phone: '+91-98765-43210', budget: '1,500,000 AED', timeline: '3 months', source: 'Google Ads', description: 'Interested in studio apartments for investment. Comparing multiple options.', score: 74, category: 'Warm', assignedTo: 'Ahmed Ali', status: 'Follow-up', date: '2026-02-21', reasoning: { budget: 22, urgency: 15, location: 18, intent: 19 }, actions: ['Schedule call', 'Send comparison sheet', 'Add to nurture sequence'] },
    { id: 3, name: 'James Wilson', email: 'j.wilson@corp.uk', phone: '+44-20-7946-0958', budget: '5,000,000 AED', timeline: '6 months', source: 'Website', description: 'Exploring luxury penthouse options. Just starting the research phase.', score: 58, category: 'Warm', assignedTo: 'Unassigned', status: 'New', date: '2026-02-21', reasoning: { budget: 28, urgency: 8, location: 12, intent: 10 }, actions: ['Send welcome email', 'Add to drip campaign', 'Schedule discovery call'] },
    { id: 4, name: 'Fatima Al-Rashid', email: 'fatima@invest.ae', phone: '+971-55-987-6543', budget: '8,000,000 AED', timeline: '2 weeks', source: 'Referral', description: 'VIP client. Wants to close on Palm Jumeirah villa ASAP. Cash buyer.', score: 98, category: 'Hot', assignedTo: 'Sarah Khan', status: 'Negotiation', date: '2026-02-22', reasoning: { budget: 30, urgency: 30, location: 22, intent: 16 }, actions: ['Call immediately', 'Assign VP of Sales', 'Prepare contract'] },
    { id: 5, name: 'Chen Wei', email: 'chen.w@mail.cn', phone: '+86-138-1234-5678', budget: '500,000 AED', timeline: '1 year', source: 'Meta Ads', description: 'Looking at off-plan properties for long-term investment.', score: 35, category: 'Cold', assignedTo: 'Unassigned', status: 'New', date: '2026-02-20', reasoning: { budget: 10, urgency: 5, location: 10, intent: 10 }, actions: ['Add to newsletter', 'Send market report', 'Low priority follow-up'] },
    { id: 6, name: 'Aisha Patel', email: 'aisha.p@tech.io', phone: '+91-87654-32100', budget: '2,200,000 AED', timeline: '2 months', source: 'Google Ads', description: 'Relocating to Dubai for work. Needs 2BHK near Business Bay.', score: 81, category: 'Hot', assignedTo: 'Ahmed Ali', status: 'Contacted', date: '2026-02-22', reasoning: { budget: 25, urgency: 22, location: 18, intent: 16 }, actions: ['Schedule viewing', 'Send area guide', 'Follow up in 48h'] },
    { id: 7, name: 'Michael Brown', email: 'm.brown@yahoo.com', phone: '+1-212-555-0198', budget: '700,000 AED', timeline: '8 months', source: 'Website', description: 'Casual inquiry about rental yield in JLT area.', score: 28, category: 'Cold', assignedTo: 'Unassigned', status: 'New', date: '2026-02-19', reasoning: { budget: 8, urgency: 5, location: 8, intent: 7 }, actions: ['Auto-email ROI report', 'Add to cold nurture', 'No immediate action'] },
    { id: 8, name: 'Sofia Rodriguez', email: 'sofia.r@empresa.mx', phone: '+52-55-1234-5678', budget: '4,000,000 AED', timeline: '1 month', source: 'Referral', description: 'Looking for waterfront apartment in JBR. Preapproved financing.', score: 88, category: 'Hot', assignedTo: 'Sarah Khan', status: 'Viewing Scheduled', date: '2026-02-22', reasoning: { budget: 28, urgency: 25, location: 20, intent: 15 }, actions: ['Confirm viewing', 'Prepare 3 options', 'Alert sales manager'] },
    { id: 9, name: 'Omar Hassan', email: 'omar.h@business.sa', phone: '+966-50-111-2222', budget: '1,000,000 AED', timeline: '4 months', source: 'Meta Ads', description: 'Want to buy a townhouse in Arabian Ranches for family.', score: 65, category: 'Warm', assignedTo: 'Ahmed Ali', status: 'Follow-up', date: '2026-02-20', reasoning: { budget: 18, urgency: 12, location: 18, intent: 17 }, actions: ['Send townhouse inventory', 'Schedule virtual tour', 'Monthly check-in'] },
    { id: 10, name: 'Lisa Thompson', email: 'lisa.t@outlook.com', phone: '+61-4-1234-5678', budget: '300,000 AED', timeline: '2 years', source: 'Website', description: 'Just browsing. Student looking at future investment options.', score: 15, category: 'Cold', assignedTo: 'Unassigned', status: 'New', date: '2026-02-18', reasoning: { budget: 3, urgency: 2, location: 5, intent: 5 }, actions: ['Add to newsletter only', 'No direct outreach', 'Archive for future'] },
    { id: 11, name: 'Vikram Singh', email: 'vikram@corp.in', phone: '+91-99887-76655', budget: '6,500,000 AED', timeline: '3 weeks', source: 'Google Ads', description: 'NRI buyer. Wants premium villa in Emirates Hills. Ready with funds.', score: 95, category: 'Hot', assignedTo: 'Sarah Khan', status: 'Negotiation', date: '2026-02-22', reasoning: { budget: 30, urgency: 28, location: 22, intent: 15 }, actions: ['Immediate callback', 'VIP treatment', 'Send exclusives'] },
    { id: 12, name: 'Anna Kowalski', email: 'anna.k@mail.pl', phone: '+48-22-555-0100', budget: '800,000 AED', timeline: '5 months', source: 'Manual', description: 'Walked into office. Interested in Downtown studio. Hesitant about pricing.', score: 52, category: 'Warm', assignedTo: 'Ahmed Ali', status: 'Contacted', date: '2026-02-21', reasoning: { budget: 12, urgency: 10, location: 16, intent: 14 }, actions: ['Send pricing breakdown', 'Offer payment plan info', 'Schedule follow-up'] },
    { id: 13, name: 'David Kim', email: 'david.k@samsung.kr', phone: '+82-10-9876-5432', budget: '2,800,000 AED', timeline: '6 weeks', source: 'Referral', description: 'Corporate relocation. Company paying. Needs luxury 2BHK in DIFC.', score: 85, category: 'Hot', assignedTo: 'Sarah Khan', status: 'Viewing Scheduled', date: '2026-02-21', reasoning: { budget: 26, urgency: 22, location: 20, intent: 17 }, actions: ['Priority viewing', 'Prepare corporate options', 'Connect with relocation team'] },
    { id: 14, name: 'Maria Santos', email: 'maria.s@gmail.com', phone: '+55-11-99876-5432', budget: '600,000 AED', timeline: '10 months', source: 'Meta Ads', description: 'Looking for affordable apartments in Al Furjan or JVC.', score: 42, category: 'Warm', assignedTo: 'Unassigned', status: 'New', date: '2026-02-19', reasoning: { budget: 10, urgency: 8, location: 12, intent: 12 }, actions: ['Send affordable options', 'Add to warm nurture', 'Monthly follow-up'] },
    { id: 15, name: 'Alex Turner', email: 'alex.t@startup.io', phone: '+1-415-555-0155', budget: '150,000 AED', timeline: '2 years', source: 'Website', description: 'Very early stage. Just signed up for newsletter.', score: 8, category: 'Cold', assignedTo: 'Unassigned', status: 'New', date: '2026-02-17', reasoning: { budget: 2, urgency: 1, location: 3, intent: 2 }, actions: ['Newsletter only', 'No outreach', 'Auto-nurture'] },
];

export const dashboardStats = {
    totalLeads: 247,
    hotLeads: 52,
    warmLeads: 98,
    coldLeads: 97,
    conversionRate: 23.4,
    avgResponseTime: '12 min',
    revenueProjection: '₹24.5L',
    thisWeekLeads: 34,
    lastWeekLeads: 28,
};

export const sourceStats = [
    { name: 'Meta Ads', leads: 87, percentage: 35, hot: 18 },
    { name: 'Google Ads', leads: 62, percentage: 25, hot: 14 },
    { name: 'Website', leads: 50, percentage: 20, hot: 8 },
    { name: 'Referral', leads: 30, percentage: 12, hot: 10 },
    { name: 'Manual', leads: 18, percentage: 8, hot: 2 },
];

export const agents = ['Sarah Khan', 'Ahmed Ali', 'Ravi Patel', 'Maria Lopez'];

export const scoringRules = [
    { id: 1, name: 'Budget Weight', value: 30, max: 40, description: 'Higher budgets score more points' },
    { id: 2, name: 'Urgency Weight', value: 25, max: 30, description: 'Shorter timelines indicate higher urgency' },
    { id: 3, name: 'Location Premium', value: 20, max: 25, description: 'Premium locations get bonus points' },
    { id: 4, name: 'Intent Clarity', value: 15, max: 20, description: 'Clear purchase intent scores higher' },
    { id: 5, name: 'Source Quality', value: 10, max: 15, description: 'Referrals and direct score highest' },
];

export const automationSettings = [
    { id: 1, name: 'Auto-assign Hot Leads', description: 'Automatically assign leads scoring 80+ to senior agents', enabled: true, icon: 'Zap' },
    { id: 2, name: 'Slack Notifications', description: 'Send instant Slack alerts for new hot leads', enabled: true, icon: 'MessageSquare' },
    { id: 3, name: 'WhatsApp Alerts', description: 'Push WhatsApp notifications to assigned agents', enabled: false, icon: 'Phone' },
    { id: 4, name: 'Email Auto-Responder', description: 'Send personalized welcome email to new leads', enabled: true, icon: 'Mail' },
    { id: 5, name: 'CRM Sync', description: 'Automatically sync lead data to connected CRM', enabled: true, icon: 'Database' },
    { id: 6, name: 'Lead Scoring AI', description: 'Use GPT-based intent analysis for scoring', enabled: true, icon: 'Brain' },
];
