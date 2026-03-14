const Club = require('../models/Club');
const Event = require('../models/Event');
const Placement = require('../models/Placement');

const chat = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ success: false, error: "Message is required" });
        }

        const lowerMsg = message.toLowerCase();

        // --- PRIVACY SHIELD ---
        const sensitiveKeywords = ['password', 'user', 'student', 'mark', 'grade', 'phone', 'email', 'address', 'login', 'credential', 'private'];
        if (sensitiveKeywords.some(keyword => lowerMsg.includes(keyword))) {
            return res.json({
                success: true,
                reply: "I don't have access to private student data or personal information. I can only help you with public information about Events, Clubs, and Placements."
            });
        }

        // --- INTENT: EVENTS ---
        if (lowerMsg.match(/\b(event|upcoming|schedule|calendar|happening|what's on)\b/)) {
            const today = new Date();
            const events = await Event.find({ date: { $gte: today } })
                .sort({ date: 1 })
                .limit(5)
                .select('title date venue category description');

            if (events.length === 0) {
                return res.json({
                    success: true,
                    reply: "There are no upcoming events scheduled at the moment. Please check back later!"
                });
            }

            const eventList = events.map(e =>
                `📅 **${e.title}**\n   • ${new Date(e.date).toLocaleDateString()} @ ${e.venue}\n   • ${e.description.substring(0, 50)}...`
            ).join('\n\n');

            return res.json({
                success: true,
                reply: `Here are the upcoming events:\n\n${eventList}`
            });
        }

        // --- INTENT: CLUBS ---
        if (lowerMsg.match(/\b(club|community|society|group|join)\b/) || lowerMsg.includes('interested in')) {
            // Simple keyword search in name or description
            const keywords = lowerMsg.split(' ').filter(w => w.length > 3);
            let query = {};

            if (keywords.length > 0) {
                query = {
                    $or: [
                        { name: { $regex: keywords.join('|'), $options: 'i' } },
                        { description: { $regex: keywords.join('|'), $options: 'i' } }
                    ]
                };
            }

            const clubs = await Club.find(query).limit(3).select('name description facultyCoordinator');

            if (clubs.length === 0) {
                // Determine if it was a specific search
                if (keywords.length > 0) {
                    return res.json({
                        success: true,
                        reply: `I couldn't find any clubs matching "${keywords.join(' ')}". We have many other clubs you might like!`
                    });
                }

                // Fallback to random or popular clubs if no specific match but generic query
                const randomClubs = await Club.find().limit(3).select('name');
                const clubNames = randomClubs.map(c => c.name).join(', ');
                return res.json({
                    success: true,
                    reply: `I couldn't find a specific match, but we have many great clubs like **${clubNames}**. You can explore them on the Clubs page!`
                });
            }

            const clubList = clubs.map(c =>
                `🏆 **${c.name}**\n${c.description.substring(0, 80)}...`
            ).join('\n\n');

            return res.json({
                success: true,
                reply: `Here are some clubs you might like:\n\n${clubList}`
            });
        }

        // --- INTENT: PLACEMENTS ---
        if (lowerMsg.match(/\b(placement|job|career|recruit|salary|package)\b/)) {
            const placements = await Placement.find().sort({ createdAt: -1 }).limit(3);

            if (placements.length === 0) {
                return res.json({
                    success: true,
                    reply: "There are no upcoming placement drives scheduled at the moment."
                });
            }

            const placementList = placements.map(p =>
                `💼 **${p.company}** - ${p.role}\n   • Salary: ${p.salary || 'Competitive'}\n   • Date: ${new Date(p.driveDate).toLocaleDateString()}`
            ).join('\n\n');

            return res.json({
                success: true,
                reply: `Latest placement updates:\n\n${placementList}\n\nCheck the Placements tab for full details.`
            });
        }

        // --- GENERAL FALLBACK ---
        return res.json({
            success: true,
            reply: "I'm your Campus Assistant! I can help you with:\n\n1. **Events** (Ask 'What's happening?')\n2. **Clubs** (Ask 'Show me coding clubs')\n3. **Placements** (Ask 'Latest stats')\n\nI don't have access to private student data."
        });

    } catch (error) {
        console.error('AI Controller Error:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

module.exports = { chat };
