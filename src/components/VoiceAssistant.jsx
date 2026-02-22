import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mic, MicOff, X, Brain, Volume2, VolumeX, Loader2, Navigation, Phone, Lightbulb } from 'lucide-react';
import { speak as elevenSpeak, stop as elevenStop } from '../utils/elevenlabs';
import { mockLeads, dashboardStats, sourceStats } from '../data/mockData';

/* ----------  Smart AI Response Engine  ---------- */
function getTimeContext() {
    const h = new Date().getHours();
    if (h < 12) return 'morning';
    if (h < 17) return 'afternoon';
    return 'evening';
}

function buildAIResponse(input, navigate, location) {
    const lower = input.toLowerCase().trim();
    const hotLeads = mockLeads.filter(l => l.category === 'Hot').sort((a, b) => b.score - a.score);
    const warmLeads = mockLeads.filter(l => l.category === 'Warm').sort((a, b) => b.score - a.score);
    const topLead = hotLeads[0];
    const time = getTimeContext();

    // --- Navigation Commands (flexible matching) ---
    const words = lower.split(/\s+/);
    const has = (...keys) => keys.some(k => lower.includes(k));
    const isNav = has('go to', 'open', 'show me', 'take me', 'navigate', 'go ');

    if (has('dashboard', 'home', 'main page', 'overview') && (isNav || words.length <= 3)) {
        navigate('/dashboard');
        return { text: 'Taking you to the dashboard now. You can see your KPIs, lead distribution, and source performance at a glance.', action: 'navigate' };
    }
    if (has('lead manage', 'manage lead', 'all leads', 'lead list', 'leads page', 'lead page') || (isNav && has('leads', 'lead'))) {
        navigate('/leads');
        return { text: 'Opening Lead Management page. You can filter, search, and manage all your leads here. I recommend sorting by score to focus on high-priority ones first.', action: 'navigate' };
    }
    if (has('capture', 'add lead', 'new lead', 'create lead', 'add a lead', 'input lead')) {
        navigate('/leads/capture');
        return { text: 'Opening the Lead Capture form. You can add a new lead manually or upload a CSV file with multiple leads at once.', action: 'navigate' };
    }
    if (has('analy', 'ai score', 'ai page', 'scoring page', 'score page') || (isNav && has('ai', 'score', 'analys', 'analyt'))) {
        navigate('/leads/analysis');
        return { text: 'Opening AI Analysis page. Here you can see how our AI scores and categorizes your leads based on budget, urgency, location, and intent.', action: 'navigate' };
    }
    if (has('automation', 'setting', 'config', 'auto assign', 'auto-assign', 'preferences') || (isNav && has('setting', 'auto', 'config'))) {
        navigate('/settings');
        return { text: 'Opening Automation Settings. You can configure auto-assignment rules, notification channels, and AI scoring preferences here.', action: 'navigate' };
    }

    // --- Who to Call First ---
    if (lower.includes('who should i call') || lower.includes('call first') || lower.includes('who to call') || lower.includes('priority call') || lower.includes('next call')) {
        const callScript = getCallScript(topLead);
        return {
            text: `🔥 Call ${topLead.name} FIRST! Score: ${topLead.score}/100. ${topLead.description} Budget: ${topLead.budget}. Timeline: ${topLead.timeline}.\n\n📞 Call Script:\n${callScript}\n\nPhone: ${topLead.phone}`,
            action: 'call_priority'
        };
    }

    // --- Call Script for specific lead ---
    if (lower.includes('script') || lower.includes('what to say') || lower.includes('what should i say') || lower.includes('how to talk')) {
        const callScript = getCallScript(topLead);
        return {
            text: `Here's your call script for ${topLead.name}:\n\n${callScript}\n\n💡 Pro Tip: ${topLead.timeline === '2 weeks' || topLead.timeline === '1 month' ? 'This lead has a short timeline — create urgency by mentioning limited availability.' : 'Take a consultative approach since they have a longer timeline.'}`,
            action: 'script'
        };
    }

    // --- Lead Generation Tips ---
    if (lower.includes('generate leads') || lower.includes('get leads') || lower.includes('more leads') || lower.includes('find leads') || lower.includes('lead generation') || lower.includes('how to get')) {
        return {
            text: `Here are my top lead generation strategies for you right now:\n\n1. 🎯 Meta Ads are your #1 source (${sourceStats[0].leads} leads, ${sourceStats[0].hot} hot). Increase budget by 20%.\n\n2. 🔍 Google Ads brings high-intent buyers (${sourceStats[1].leads} leads). Add keywords like "buy property Dubai 2026".\n\n3. 🤝 Referrals have the best conversion — ${sourceStats[3].hot} out of ${sourceStats[3].leads} are hot! Ask your happy clients for introductions.\n\n4. 🌐 Optimize your website — ${sourceStats[2].leads} leads but only ${sourceStats[2].hot} hot. Add a chatbot and exit-intent popups.\n\n5. 📱 Start LinkedIn outreach — target NRIs and corporate relocators.\n\nWant me to open the Lead Capture page to add new leads?`,
            action: 'suggestion'
        };
    }

    // --- Smart Sales Advice (call improvement, strategy, etc.) ---
    if (has('enhance call', 'improve call', 'better call', 'call tip', 'call better', 'calling tip', 'phone tip', 'talk better', 'communicate')) {
        return {
            text: `Great question! Here are 5 ways to enhance your calls:\n\n1. 🎯 Research before calling — check lead score, budget, and timeline in AI Analysis before dialing\n\n2. ⏰ Call timing matters — ${time === 'morning' ? 'Morning 10-11 AM has the highest pickup rate!' : time === 'afternoon' ? '2-4 PM is the sweet spot for afternoon calls.' : 'Schedule calls for tomorrow morning for better results.'}\n\n3. 🗣️ Use the "Pain-Gain" method — ask about their biggest challenge first, then position your solution\n\n4. 📝 Always end with a clear next step — "Can I schedule a viewing for Thursday?"\n\n5. 🔄 Follow up within 24 hours with a summary email\n\nWant me to generate a specific call script for your top lead?`,
            action: 'suggestion'
        };
    }
    if (has('close deal', 'closing', 'how to close', 'seal the deal', 'win deal', 'convert lead')) {
        return {
            text: `Here's your closing strategy playbook:\n\n1. 🔥 Create urgency — "This unit has 2 other interested buyers, I can hold it for 48 hours"\n\n2. 💰 Anchor high — start with premium options, then show the value in your recommendation\n\n3. 🤝 Trial close often — "If we can get this at your price range, would you move forward?"\n\n4. 📊 Use data — "Properties in this area appreciated 15% last year"\n\n5. 🎯 Handle objections with the "Feel-Felt-Found" method:\n"I understand how you feel. Many buyers felt the same way. What they found was..."\n\nYour current conversion rate is ${dashboardStats.conversionRate}%. Applying these techniques consistently can push it above 30%!`,
            action: 'suggestion'
        };
    }
    if (has('objection', 'they said no', 'rejected', 'not interested', 'handle rejection', 'push back')) {
        return {
            text: `Objections are buying signals in disguise! Here's how to handle the top 3:\n\n❌ "It's too expensive"\n✅ "I understand budget is important. Many of our clients felt the same way initially. What they found was that property values here have grown 15% annually. Let me show you the ROI breakdown."\n\n❌ "I need more time"\n✅ "Absolutely, take your time. However, I should let you know that this area has seen prices increase monthly. I can send you a market trend report so you can make an informed decision."\n\n❌ "I'm looking at other options"\n✅ "That's smart! Comparing is the best approach. Would it help if I prepared a side-by-side comparison with what else is available in this range?"\n\nRemember: Listen first, empathize second, solve third. Never argue!`,
            action: 'suggestion'
        };
    }
    if (has('email', 'write email', 'send email', 'email template', 'follow up email', 'mail')) {
        return {
            text: `Here's a proven follow-up email template:\n\nSubject: "${topLead.name.split(' ')[0]}, exclusive properties matching your criteria"\n\n"Hi ${topLead.name.split(' ')[0]},\n\nGreat speaking with you! Based on our conversation, I've curated 3 properties that match your requirements:\n\n1. [Property 1] - Key highlight\n2. [Property 2] - Key highlight  \n3. [Property 3] - Key highlight\n\nI'd love to arrange viewings at your convenience. Would Tuesday or Thursday work better for you?\n\nBest regards, Zia"\n\n💡 Tips: Send within 2 hours of the call. Personalize every email. Always include a specific CTA with 2 date options.`,
            action: 'suggestion'
        };
    }
    if (has('improve', 'get better', 'do better', 'perform better', 'increase', 'boost', 'grow', 'strategy', 'plan', 'roadmap')) {
        return {
            text: `Here's your performance improvement roadmap:\n\n📊 Current Stats: ${dashboardStats.totalLeads} leads, ${dashboardStats.conversionRate}% conversion, ${dashboardStats.avgResponseTime} avg response\n\n🎯 Quick Wins (this week):\n• Cut response time to under 5 minutes (you're at ${dashboardStats.avgResponseTime})\n• Call ALL ${dashboardStats.hotLeads} hot leads within 24 hours\n• Enable WhatsApp alerts for instant notifications\n\n📈 Growth Moves (this month):\n• Increase Meta Ads budget by 20% (your best source)\n• Start a referral program (highest conversion rate)\n• Add a LinkedIn outreach campaign\n\n💰 Big Picture:\n• Target 30%+ conversion rate\n• Automate cold lead nurturing\n• Build a follow-up cadence: Day 1, Day 3, Day 7, Day 14\n\nWant me to open any specific page to get started?`,
            action: 'suggestion'
        };
    }
    if (has('best time', 'when to call', 'when should i', 'call timing', 'time to call')) {
        return {
            text: `📞 Best calling windows based on industry data:\n\n🌅 Morning (10:00 - 11:30 AM): Highest pickup rate (42%)\n🌤️ Afternoon (2:00 - 4:00 PM): Good for follow-ups (35%)\n🌙 Evening (5:00 - 6:30 PM): Decision-makers are free (28%)\n\n❌ Avoid: Monday mornings, Friday afternoons, lunch hour (12-1 PM)\n\n✅ Best days: Tuesday, Wednesday, Thursday\n\n💡 Pro tip: For your top lead ${topLead.name} (${topLead.phone}), I'd recommend calling ${time === 'morning' ? 'right now — morning window is open!' : time === 'afternoon' ? 'in the next hour — afternoon sweet spot!' : 'tomorrow morning between 10-11 AM for the best response.'}\n\nSay "who should I call" for a prioritized call list!`,
            action: 'suggestion'
        };
    }
    if (has('pipeline', 'funnel', 'stages', 'lead stage', 'lead status', 'track')) {
        const newCount = mockLeads.filter(l => l.status === 'New').length;
        const contacted = mockLeads.filter(l => l.status === 'Contacted').length;
        const followUp = mockLeads.filter(l => l.status === 'Follow-up').length;
        const negotiation = mockLeads.filter(l => l.status === 'Negotiation').length;
        const viewing = mockLeads.filter(l => l.status === 'Viewing Scheduled').length;
        return {
            text: `📊 Your Sales Pipeline Breakdown:\n\n🆕 New: ${newCount} leads (need first contact)\n📞 Contacted: ${contacted} leads (need follow-up)\n🔄 Follow-up: ${followUp} leads (nurturing)\n🤝 Negotiation: ${negotiation} leads (close to closing!)\n🏠 Viewing Scheduled: ${viewing} leads (hot!)\n\n🎯 Priority: Focus on the ${negotiation} leads in Negotiation — they're closest to converting! Then move the ${viewing} viewing leads toward closing.\n\nSay "go to leads" to manage your pipeline directly!`,
            action: 'info'
        };
    }

    // --- Suggestions / Advice ---
    if (has('suggest', 'advice', 'recommend', 'tip', 'what should i do', 'help me', 'what now')) {
        const unassigned = mockLeads.filter(l => l.assignedTo === 'Unassigned');
        return {
            text: `Here's your action plan for this ${time}:\n\n1. 🔥 URGENT: Call ${topLead.name} immediately — score ${topLead.score}, ${topLead.description}\n\n2. 📋 You have ${unassigned.length} unassigned leads. Go to Lead Management to assign them.\n\n3. 💰 Focus on hot leads first: ${hotLeads.map(l => l.name).join(', ')}.\n\n4. 📊 Your conversion rate is ${dashboardStats.conversionRate}%. To improve it, follow up with warm leads within 24 hours.\n\n5. 🤖 Enable WhatsApp Alerts in Automation Settings for faster response times.\n\nSay "who should I call" for a detailed call plan, or "go to leads" to start managing!`,
            action: 'suggestion'
        };
    }

    // --- Hot Leads ---
    if (lower.includes('hot lead') || lower.includes('best lead') || lower.includes('top lead') || lower.includes('highest score')) {
        const list = hotLeads.map((l, i) => `${i + 1}. ${l.name} — Score: ${l.score}, Budget: ${l.budget}, Status: ${l.status}`).join('\n');
        return {
            text: `🔥 Your ${hotLeads.length} Hot Leads (sorted by priority):\n\n${list}\n\nI recommend calling ${hotLeads[0].name} first — they're a ${hotLeads[0].budget} ${hotLeads[0].timeline} buyer. Say "who should I call" for a detailed call script.`,
            action: 'info'
        };
    }

    // --- Warm Leads ---
    if (lower.includes('warm lead')) {
        const list = warmLeads.map((l, i) => `${i + 1}. ${l.name} — Score: ${l.score}, Budget: ${l.budget}`).join('\n');
        return {
            text: `🟡 Your ${warmLeads.length} Warm Leads:\n\n${list}\n\nWarm leads need nurturing. Send them comparison sheets and schedule follow-up calls. Want me to open Lead Management?`,
            action: 'info'
        };
    }

    // --- Dashboard Stats ---
    if (lower.includes('dashboard') || lower.includes('stats') || lower.includes('overview') || lower.includes('numbers') || lower.includes('performance')) {
        return {
            text: `📊 Dashboard Overview:\n• Total Leads: ${dashboardStats.totalLeads}\n• Hot: ${dashboardStats.hotLeads} | Warm: ${dashboardStats.warmLeads} | Cold: ${dashboardStats.coldLeads}\n• Conversion Rate: ${dashboardStats.conversionRate}%\n• Avg Response Time: ${dashboardStats.avgResponseTime}\n• This Week: ${dashboardStats.thisWeekLeads} new leads (vs ${dashboardStats.lastWeekLeads} last week)\n\nYou're trending up! Focus on response time to boost conversions.`,
            action: 'info'
        };
    }

    // --- Conversion / ROI ---
    if (lower.includes('conversion') || lower.includes('rate') || lower.includes('roi')) {
        return {
            text: `Your conversion rate is ${dashboardStats.conversionRate}%. Here's how to improve it:\n\n1. ⚡ Respond to hot leads within 5 minutes (currently ${dashboardStats.avgResponseTime} avg)\n2. 📞 Hot leads convert at 78% when called within 1 hour\n3. 🔄 Set up auto-assignment for immediate response\n4. 📧 Use email auto-responder for instant engagement\n5. 🎯 Focus on Referral leads — they have the highest close rate\n\nWant me to open Automation Settings to optimize your response flow?`,
            action: 'suggestion'
        };
    }

    // --- Source Performance ---
    if (lower.includes('source') || lower.includes('channel') || lower.includes('where') || lower.includes('meta') || lower.includes('google')) {
        const srcList = sourceStats.map(s => `• ${s.name}: ${s.leads} leads, ${s.hot} hot (${s.percentage}%)`).join('\n');
        return {
            text: `📈 Lead Sources Performance:\n${srcList}\n\n💡 Insight: Referrals have the best hot-lead ratio (${Math.round(sourceStats[3].hot / sourceStats[3].leads * 100)}%). Meta Ads bring volume but Google Ads brings higher intent. Consider reallocating 10% of Meta budget to Google for better ROI.`,
            action: 'info'
        };
    }

    // --- Follow Up ---
    if (lower.includes('follow up') || lower.includes('follow-up') || lower.includes('followup') || lower.includes('pending')) {
        const followUps = mockLeads.filter(l => l.status === 'Follow-up');
        const list = followUps.map(l => `• ${l.name} (${l.category}, Score: ${l.score}) — ${l.description.substring(0, 60)}...`).join('\n');
        return {
            text: `📋 Leads Needing Follow-up:\n\n${list}\n\nTip: Prioritize ${followUps.sort((a, b) => b.score - a.score)[0]?.name || 'the highest scorer'} first. Call in the ${time === 'morning' ? 'late morning (10-11 AM)' : time === 'afternoon' ? 'mid-afternoon (2-4 PM)' : 'morning tomorrow'} for best reach rates.`,
            action: 'info'
        };
    }

    // --- Greetings ---
    if (lower.includes('hello') || lower.includes('hi') || lower === 'hey') {
        return {
            text: `Hello Zia! I'm your AI lead assistant. Here's what I can do:\n\n🧭 Navigate: "Go to leads", "Open dashboard", "Show automation"\n📞 Call Coach: "Who should I call?", "What should I say?"\n💡 Advice: "How to get more leads?", "Give me suggestions"\n📊 Insights: "Show my stats", "How's my conversion?"\n🔥 Leads: "Show hot leads", "Who needs follow-up?"\n\nWhat would you like to do?`,
            action: 'greeting'
        };
    }

    if (lower.includes('thank') || lower.includes('thanks')) {
        return { text: `You're welcome, Zia! Remember — speed is everything in lead management. Let me know if you need anything else!`, action: 'greeting' };
    }

    // --- Casual / Human Conversation ---
    if (has('how are you', 'how r u', 'how you doing', "how's it going", 'what\'s up', 'wassup', 'sup')) {
        return { text: `I'm doing great, Zia! Thanks for asking. 😊 I've been keeping an eye on your leads — you've got ${dashboardStats.hotLeads} hot ones waiting. But enough about work, what can I help you with?`, action: 'chat' };
    }
    if (has('good morning') && !has('lead', 'call', 'score')) {
        return { text: `Good morning, Zia! ☀️ Hope you had a great night. Ready to crush some leads today? You've got ${dashboardStats.thisWeekLeads} new leads this week. Let's make it count!`, action: 'chat' };
    }
    if (has('good afternoon') && !has('lead', 'call', 'score')) {
        return { text: `Good afternoon, Zia! 🌤️ How's your day going so far? If you haven't checked your leads yet, now's a great time — afternoon calls have a 28% higher pickup rate!`, action: 'chat' };
    }
    if (has('good evening') || has('good night')) {
        return { text: `Good evening, Zia! 🌙 Wrapping up for the day? Before you go, just know you've handled ${dashboardStats.thisWeekLeads} leads this week. Great work! Get some rest and we'll tackle more tomorrow.`, action: 'chat' };
    }
    if (has('i\'m fine', 'i am fine', 'i\'m good', 'i am good', 'doing good', 'doing great', 'not bad')) {
        return { text: `Glad to hear that, Zia! 😄 Ready to get some work done? Just say the word — I'm here to help with anything you need.`, action: 'chat' };
    }
    if (has('i\'m tired', 'i am tired', 'exhausted', 'long day', 'stressed')) {
        return { text: `I hear you, Zia. Take a breather — you've earned it! 💪 When you're ready, I can handle the heavy lifting. I'll prioritize your leads so you can focus on just the important calls. Want me to show you the top 3 priorities?`, action: 'chat' };
    }
    if (has('who are you', 'what are you', 'what can you do', 'your name', 'what\'s your name')) {
        return { text: `I'm your personal AI Lead Assistant, powered by LeadAI! 🤖 Think of me as your smart sales sidekick. I can navigate you around the app, tell you who to call and what to say, give you lead generation tips, and keep you updated on your stats. I'm always here — just ask me anything!`, action: 'chat' };
    }
    if (has('you\'re smart', 'you are smart', 'you\'re amazing', 'you are amazing', 'nice', 'awesome', 'cool', 'great job', 'well done', 'impressive')) {
        return { text: `Aww, thanks Zia! 😊 That means a lot. I'm just doing my best to help you close more deals. You're the real star here — I just crunch the numbers! Is there anything else you'd like help with?`, action: 'chat' };
    }
    if (has('tell me a joke', 'joke', 'make me laugh', 'funny')) {
        const jokes = [
            `Why did the lead break up with the salesperson? Because they never followed up! 😂 But seriously, follow-ups are everything. Want me to show you pending follow-ups?`,
            `What's a lead's favorite music? Hot hits! 🔥😄 Speaking of hot, you've got ${dashboardStats.hotLeads} hot leads waiting. Want to see them?`,
            `How do you know a lead is cold? They ghost you harder than your ex! 👻😅 Let's focus on the warm ones instead — shall I show them?`,
        ];
        return { text: jokes[Math.floor(Math.random() * jokes.length)], action: 'chat' };
    }
    if (has('bored', 'boring', 'nothing to do')) {
        return { text: `Bored? Let's change that! 🚀 Here are some productive things you can do right now:\n\n1. Call your hottest lead — ${hotLeads[0]?.name || 'check your leads'}\n2. Review your conversion rate and optimize\n3. Set up new automation rules\n4. Plan a lead generation campaign\n\nWhich one sounds interesting?`, action: 'chat' };
    }
    if (has('bye', 'goodbye', 'see you', 'later', 'gtg', 'got to go')) {
        return { text: `See you later, Zia! 👋 Have a great ${time}! I'll keep monitoring your leads while you're away. Just come back anytime you need me!`, action: 'chat' };
    }
    if (has('weather', 'rain', 'sunny', 'cold outside', 'hot outside')) {
        return { text: `I wish I could check the weather for you, but I'm more of an indoor AI 😄 What I CAN tell you is that your lead pipeline is looking sunny — ${dashboardStats.hotLeads} hot leads shining bright! Want to see them?`, action: 'chat' };
    }
    if (has('what time', 'what\'s the time', 'current time')) {
        const now = new Date();
        return { text: `It's currently ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}. ${time === 'morning' ? 'Perfect time for morning outreach calls!' : time === 'afternoon' ? 'Great time for follow-up calls!' : 'Consider scheduling calls for tomorrow morning for better pickup rates.'}`, action: 'chat' };
    }
    if (has('love you', 'i love', 'marry me')) {
        return { text: `Ha! I appreciate the love, Zia! 😄❤️ But I think your leads need your attention more than I do! Let's channel that energy into closing some deals — who should we call first?`, action: 'chat' };
    }
    if (has('you suck', 'useless', 'stupid', 'dumb', 'worst', 'hate you')) {
        return { text: `I'm sorry I didn't help the way you needed, Zia. 😔 I'm always learning and improving. Tell me exactly what you need and I'll do my best to get it right this time!`, action: 'chat' };
    }

    // --- Fallback: Smart default ---
    return {
        text: `Hmm, I'm not sure about that one, Zia. But here's what I can definitely help you with:\n\n• 🧭 "Go to [page]" — navigate anywhere\n• 📞 "Who should I call?" — priority call list\n• 💡 "How to get leads?" — generation tips\n• 📊 "Show my stats" — dashboard overview\n• 🔥 "Hot leads" — prioritized list\n• 💬 "What should I say?" — call scripts\n\nOr just chat with me — I'm happy to talk! 😊`,
        action: 'help'
    };
}

function getCallScript(lead) {
    if (!lead) return 'No priority lead found.';

    const timeOfDay = getTimeContext();
    const greeting = timeOfDay === 'morning' ? 'Good morning' : timeOfDay === 'afternoon' ? 'Good afternoon' : 'Good evening';

    if (lead.score >= 90) {
        return `"${greeting} ${lead.name.split(' ')[0]}, this is Zia from LeadAI Properties. I noticed you're looking at ${lead.description.includes('villa') ? 'villas' : lead.description.includes('penthouse') ? 'penthouses' : 'properties'} in the ${lead.budget} range. I have some exclusive listings that match exactly what you're looking for. Would you have 10 minutes to discuss your requirements? I'd love to help you find your perfect property."

⚡ Key: They're a ${lead.budget} buyer with ${lead.timeline} timeline. Be direct, confident, create urgency.`;
    }

    if (lead.score >= 70) {
        return `"${greeting} ${lead.name.split(' ')[0]}, this is Zia from LeadAI Properties. Thank you for your interest in our properties. I'd love to understand what you're looking for so I can send you the most relevant options. Could you tell me a bit more about your ideal property?"

💡 Key: Budget is ${lead.budget}, timeline is ${lead.timeline}. Focus on understanding their needs before pitching.`;
    }

    return `"${greeting} ${lead.name.split(' ')[0]}, this is Zia from LeadAI Properties. I wanted to reach out and see if you're still exploring property options. We have some great new listings that might interest you. Would you like me to send you a curated list?"

📝 Key: Low pressure. This is a ${lead.category.toLowerCase()} lead — nurture, don't push.`;
}

/* ----------  Voice Waveform Animation  ---------- */
function VoiceWaveform({ active, color = 'primary' }) {
    return (
        <div className="flex items-center justify-center gap-[3px] h-8">
            {[...Array(7)].map((_, i) => (
                <div
                    key={i}
                    className={`w-[3px] rounded-full transition-all duration-150 ${color === 'primary' ? 'bg-primary-400' : 'bg-emerald-400'}`}
                    style={{
                        height: active ? `${8 + Math.sin(Date.now() / 200 + i * 0.8) * 12 + Math.random() * 6}px` : '4px',
                        transition: 'height 0.15s ease',
                    }}
                />
            ))}
        </div>
    );
}

/* ----------  Main Component  ---------- */
export default function VoiceAssistant() {
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [messages, setMessages] = useState([
        { role: 'ai', text: '👋 Hello Zia! I\'m your personal AI lead assistant. I can help you navigate pages, tell you who to call first, give you call scripts, and share lead generation tips. Try saying "Who should I call?" or "How to get more leads?"', action: 'greeting' }
    ]);
    const [inputText, setInputText] = useState('');
    const [processing, setProcessing] = useState(false);
    const recognitionRef = useRef(null);
    const messagesEndRef = useRef(null);
    const waveformInterval = useRef(null);
    const [waveActive, setWaveActive] = useState(false);

    // Scroll to bottom on new message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Keep waveform animated while speaking
    useEffect(() => {
        if (isSpeaking) {
            waveformInterval.current = setInterval(() => setWaveActive(w => !w), 150);
        } else {
            clearInterval(waveformInterval.current);
            setWaveActive(false);
        }
        return () => clearInterval(waveformInterval.current);
    }, [isSpeaking]);

    const speakText = useCallback((text) => {
        // Clean text for speech (remove emojis and formatting)
        const cleanText = text.replace(/[🔥📞💡📊🟡📈⚡📋📝🧭💬💰🤖🎯🔍🤝🌐📱👋🔄📧✓]/g, '')
            .replace(/\n+/g, '. ')
            .replace(/•/g, '')
            .replace(/\d+\.\s/g, '');
        elevenSpeak(cleanText, {
            onStart: () => setIsSpeaking(true),
            onEnd: () => setIsSpeaking(false),
        });
    }, []);

    const processInput = useCallback((text) => {
        if (!text.trim()) return;
        setMessages(prev => [...prev, { role: 'user', text }]);
        setProcessing(true);

        setTimeout(() => {
            const result = buildAIResponse(text, navigate, location);
            setMessages(prev => [...prev, { role: 'ai', text: result.text, action: result.action }]);
            setProcessing(false);
            speakText(result.text);
        }, 600 + Math.random() * 500);
    }, [speakText, navigate, location]);

    const startListening = () => {
        if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
            setMessages(prev => [...prev, { role: 'ai', text: 'Speech recognition is not supported in this browser. Please try Chrome or Edge.' }]);
            return;
        }
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (e) => {
            const result = Array.from(e.results).map(r => r[0].transcript).join('');
            setTranscript(result);
            if (e.results[0].isFinal) {
                processInput(result);
                setTranscript('');
            }
        };
        recognition.onerror = () => { setIsListening(false); setTranscript(''); };
        recognition.onend = () => { setIsListening(false); };

        recognitionRef.current = recognition;
        recognition.start();
    };

    const stopListening = () => {
        if (recognitionRef.current) { recognitionRef.current.stop(); }
        setIsListening(false);
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;
        processInput(inputText);
        setInputText('');
    };

    const stopSpeaking = () => { elevenStop(); setIsSpeaking(false); };

    // Quick action buttons
    const quickActions = [
        { label: '📞 Who to call?', query: 'Who should I call first?' },
        { label: '💡 Get leads', query: 'How to generate leads?' },
        { label: '🔥 Hot leads', query: 'Show hot leads' },
        { label: '📊 My stats', query: 'Show my stats' },
    ];

    return (
        <>
            {/* Floating Trigger Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-105 transition-all group"
                >
                    <Brain className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
                    <div className="absolute inset-0 rounded-2xl border-2 border-primary-400/30 animate-ping" style={{ animationDuration: '3s' }} />
                </button>
            )}

            {/* Voice Assistant Panel */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 z-50 w-[400px] max-h-[560px] rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-dark-700/50 flex flex-col animate-fade-in bg-dark-900/95 backdrop-blur-xl">
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-dark-700/50 bg-gradient-to-r from-dark-800/80 to-primary-900/20">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
                                <Brain className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-white">AI Lead Assistant</h3>
                                <div className="flex items-center gap-1.5">
                                    <div className={`w-1.5 h-1.5 rounded-full ${isSpeaking ? 'bg-emerald-400 animate-pulse' : isListening ? 'bg-primary-400 animate-pulse' : 'bg-emerald-400'}`} />
                                    <span className="text-[10px] text-dark-400">{isSpeaking ? 'Speaking...' : isListening ? 'Listening...' : 'Online • ElevenLabs AI'}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                            {isSpeaking && (
                                <button onClick={stopSpeaking} className="w-7 h-7 rounded-lg bg-dark-700 hover:bg-dark-600 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                                    <VolumeX className="w-3.5 h-3.5" />
                                </button>
                            )}
                            <button onClick={() => { setIsOpen(false); stopSpeaking(); stopListening(); }} className="w-7 h-7 rounded-lg bg-dark-700 hover:bg-dark-600 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex gap-1.5 px-3 py-2 border-b border-dark-700/30 overflow-x-auto scrollbar-none">
                        {quickActions.map((qa, i) => (
                            <button key={i} onClick={() => processInput(qa.query)}
                                className="px-2.5 py-1 rounded-lg bg-dark-800/60 border border-dark-700/40 text-[11px] text-dark-300 hover:text-white hover:bg-primary-500/10 hover:border-primary-500/20 transition-all whitespace-nowrap flex-shrink-0">
                                {qa.label}
                            </button>
                        ))}
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 max-h-[340px] scrollbar-thin">
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${msg.role === 'user'
                                    ? 'bg-primary-500/20 text-primary-100 rounded-br-md border border-primary-500/20'
                                    : 'bg-dark-800/80 text-dark-200 rounded-bl-md border border-dark-700/50'
                                    }`}>
                                    {msg.role === 'ai' && (
                                        <div className="flex items-center gap-1.5 mb-1">
                                            <Brain className="w-3 h-3 text-primary-400" />
                                            {msg.action === 'navigate' && <Navigation className="w-3 h-3 text-emerald-400" />}
                                            {msg.action === 'call_priority' && <Phone className="w-3 h-3 text-amber-400" />}
                                            {msg.action === 'suggestion' && <Lightbulb className="w-3 h-3 text-yellow-400" />}
                                        </div>
                                    )}
                                    <div style={{ whiteSpace: 'pre-line' }}>{msg.text}</div>
                                </div>
                            </div>
                        ))}
                        {processing && (
                            <div className="flex justify-start">
                                <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-dark-800/80 border border-dark-700/50 flex items-center gap-2">
                                    <Loader2 className="w-3.5 h-3.5 text-primary-400 animate-spin" />
                                    <span className="text-xs text-dark-400">AI analyzing your request...</span>
                                </div>
                            </div>
                        )}
                        {transcript && (
                            <div className="flex justify-end">
                                <div className="max-w-[85%] px-3.5 py-2 rounded-2xl rounded-br-md bg-primary-500/10 text-primary-200/60 text-[13px] border border-primary-500/10 italic">
                                    {transcript}...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Voice Waveform (when listening or speaking) */}
                    {(isListening || isSpeaking) && (
                        <div className="px-4 py-2 border-t border-dark-700/30 flex items-center justify-center gap-3">
                            <VoiceWaveform active={true} color={isSpeaking ? 'emerald' : 'primary'} />
                            <span className="text-xs text-dark-400">{isSpeaking ? 'AI Speaking' : 'Listening...'}</span>
                            <VoiceWaveform active={true} color={isSpeaking ? 'emerald' : 'primary'} />
                        </div>
                    )}

                    {/* Input Area */}
                    <div className="px-3 py-3 border-t border-dark-700/50 flex items-center gap-2">
                        <button
                            onClick={isListening ? stopListening : startListening}
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${isListening
                                ? 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse'
                                : 'bg-primary-500/10 text-primary-400 border border-primary-500/20 hover:bg-primary-500/20'
                                }`}
                        >
                            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                        </button>
                        <form onSubmit={handleSend} className="flex-1 flex gap-2">
                            <input
                                value={inputText}
                                onChange={e => setInputText(e.target.value)}
                                placeholder="Ask me anything about leads..."
                                className="flex-1 bg-dark-800/50 border border-dark-700/50 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/30"
                            />
                            <button type="submit" className="px-3.5 py-2.5 rounded-xl bg-primary-500/15 text-primary-400 border border-primary-500/20 hover:bg-primary-500/25 transition-colors text-sm font-medium">
                                Send
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
