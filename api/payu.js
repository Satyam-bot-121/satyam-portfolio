const crypto = require('crypto');

module.exports = (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const key = process.env.PAYU_MERCHANT_KEY;
  const salt = process.env.PAYU_MERCHANT_SALT;
  const isTest = process.env.PAYU_ENV === 'test';

  if (!key || !salt) {
    res.status(503).json({
      error: 'PayU Merchant Key and Salt are not configured in Vercel Environment Variables yet.'
    });
    return;
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const numericAmount = Number(body.amount);
  const firstname = String(body.firstname || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const productinfo = String(body.productinfo || 'Video Editing').trim().slice(0, 100);

  if (!Number.isFinite(numericAmount) || numericAmount <= 0 || !firstname || !email || !phone) {
    res.status(400).json({ error: 'Missing or invalid payment details.' });
    return;
  }

  const amount = numericAmount.toFixed(2);
  const txnid = `SE_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  const origin = req.headers.origin || `https://${req.headers.host || 'satyameditz.vercel.app'}`;
  const surl = `${origin}/?payment=success&txnid=${encodeURIComponent(txnid)}`;
  const furl = `${origin}/?payment=failed&txnid=${encodeURIComponent(txnid)}`;

  // PayU SHA-512 hash: key|txnid|amount|productinfo|firstname|email|udf1..udf5||||||salt
  const hashString = `${key}|${txnid}|${amount}|${productinfo}|${firstname}|${email}|||||||||||${salt}`;
  const hash = crypto.createHash('sha512').update(hashString).digest('hex');

  res.status(200).json({
    action: isTest ? 'https://test.payu.in/_payment' : 'https://secure.payu.in/_payment',
    key,
    txnid,
    amount,
    productinfo,
    firstname,
    email,
    phone,
    surl,
    furl,
    hash
  });
};
