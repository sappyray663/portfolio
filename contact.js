// Vercel serverless function. Set DISCORD_WEBHOOK_URL in Vercel > Settings > Environment Variables.
module.exports = async (req, res) => {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const b = req.body && typeof req.body === 'object' ? req.body : {};
    if (b.website) return res.status(200).json({ ok: true }); // honeypot: pretend success to bots

    const name = String(b.name || '').trim();
    const email = String(b.email || '').trim();
    const message = String(b.message || '').trim();

    if (!name || name.length > 100) return res.status(400).json({ error: 'Invalid name' });
    if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' });
    if (!message || message.length > 1500) return res.status(400).json({ error: 'Invalid message' });

    const hook = process.env.DISCORD_WEBHOOK_URL;
    if (!hook) return res.status(500).json({ error: 'Server not configured' });

    try {
        const r = await fetch(hook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                content: `**New portfolio message**\n**Name:** ${name}\n**Email:** ${email}\n**Message:** ${message}`,
                allowed_mentions: { parse: [] } // blocks @everyone / @role pings
            })
        });
        if (!r.ok) throw new Error('Discord ' + r.status);
        return res.status(200).json({ ok: true });
    } catch (err) {
        console.error(err);
        return res.status(502).json({ error: 'Delivery failed' });
    }
};
