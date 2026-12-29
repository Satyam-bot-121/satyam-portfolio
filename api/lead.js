module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

  // Honeypot anti-bot check
  if (body.company_website) {
    res.status(400).json({ error: 'Spam detected.' });
    return;
  }

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim();
  const plan = String(body.plan || '').trim();
  const reels = String(body.reels || '1').trim();
  const total = String(body.total || '').trim();
  const urgent = body.urgent ? 'Yes (+30%)' : 'No';
  const footageLink = String(body.footageLink || '').trim();
  const brief = String(body.brief || '').trim();
  const utr = String(body.utr || '').trim();
  const paidConfirmed = Boolean(body.paidConfirmed);
  const mathA = Number(body.mathA);
  const mathB = Number(body.mathB);
  const mathAnswer = Number(body.mathAnswer);

  const digitsOnly = phone.replace(/\D/g, '');
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const utrOk = /^[a-zA-Z0-9]{8,}$/.test(utr);

  if (!paidConfirmed || !utrOk) {
    res.status(400).json({ error: '50% advance payment and a valid UPI UTR / Transaction ID (min 8 chars) are required before submitting.' });
    return;
  }

  if (name.length < 2) {
    res.status(400).json({ error: 'Please enter your full name.' });
    return;
  }
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    res.status(400).json({ error: 'Please enter a valid 10-digit WhatsApp / phone number.' });
    return;
  }
  if (!emailOk) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (brief.length < 10) {
    res.status(400).json({ error: 'Please add a short project brief (at least 10 characters).' });
    return;
  }
  if (!Number.isFinite(mathA) || !Number.isFinite(mathB) || mathA + mathB !== mathAnswer) {
    res.status(400).json({ error: 'Human verification answer is incorrect. Please try again.' });
    return;
  }

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  let savedToSheet = false;

  if (webhookUrl) {
    try {
      const sheetRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          name,
          phone,
          email,
          plan,
          reels,
          total,
          urgent,
          footageLink: footageLink || 'Not provided yet',
          brief,
          utr,
          status: 'Advance Paid (Verify UTR)'
        })
      });
      savedToSheet = sheetRes.ok;
    } catch (_) {
      savedToSheet = false;
    }
  }

  const waText = encodeURIComponent(
    `Hi Satyam! 👋 I've completed the 50% advance payment and submitted my project inquiry on SatyamEditz.\n\n` +
    `• Name: ${name}\n` +
    `• Plan: ${plan}\n` +
    `• Estimated Total: ${total}\n` +
    `• 50% Advance UTR: ${utr}\n` +
    (footageLink ? `• Footage Link: ${footageLink}\n` : '') +
    `• Brief: ${brief}\n\n` +
    `Looking forward to working with you!`
  );

  res.status(200).json({
    ok: true,
    savedToSheet,
    whatsappUrl: `https://wa.me/918817021023?text=${waText}`,
    phoneDisplay: '+91 88170 21023',
    phoneHref: 'tel:+918817021023'
  });
};
