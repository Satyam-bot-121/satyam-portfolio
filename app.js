// Razorpay Configuration — add your Razorpay Key ID (rzp_live_... or rzp_test_...)
// or a hosted Razorpay Payment Link (https://rzp.io/l/...) to accept live payments.
const RAZORPAY_CONFIG = {
  keyId: '',
  paymentLink: '',
  businessName: 'SatyamEditz',
  themeColor: '#e5b84b'
};

// Portfolio data sourced directly from Google Drive: "Satyam's Portfolio"
const PORTFOLIO_VIDEOS = [
  // 01 - Basic (₹400)
  {
    id: '1gEYrxLYMMsaHOrLZaf-ptQkc7UabMi86',
    title: 'Al Shalimar Intro',
    category: 'Brand Intro',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '12.3 MB',
    details: 'Cuts, music & captions (30–45 sec)'
  },
  {
    id: '1YUT6S3wGMLwxLemdoV9eOqExoeSk2fIO',
    title: 'Mukesh Car Shringar',
    category: 'Automotive Reel',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '42.0 MB',
    details: 'Cuts, music & captions (30–45 sec)'
  },

  // 02 - Standard (₹800)
  {
    id: '1nj4ih0kPSpSFOlFrWSLP-Wx0YJUugf4X',
    title: 'Bike Race Event',
    category: 'Event Highlight',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '68.1 MB',
    details: 'Beat sync, color grading & transitions'
  },
  {
    id: '1JyHjcH9QzHWaVAOiK8pG5lsCZGIM41WR',
    title: 'Cafe Promo',
    category: 'Hospitality Promo',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '83.2 MB',
    details: 'Beat sync, color grading & transitions'
  },
  {
    id: '1E6WyxmNKqWiMbd2R0IPAiSRJElfs577h',
    title: 'Concert Highlight',
    category: 'Live Music',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '177.5 MB',
    details: 'Beat sync, color grading & transitions'
  },
  {
    id: '1wPikAFL7bqND11GRoz-6d00DJGrKia9X',
    title: 'Confused — Hook Edit',
    category: 'Creator Reel',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '10.7 MB',
    details: 'Beat sync, color grading & transitions'
  },
  {
    id: '11XxSegxNYJSO3wOfRJeunfB_KgB59H3N',
    title: 'Mukesh Car Shringar (Graded)',
    category: 'Automotive Promo',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '39.4 MB',
    details: 'Beat sync, color grading & transitions'
  },
  {
    id: '1tp_DLtWfQhau8uXiDxVRSnyvkoVO2IqE',
    title: 'Shreya Ghosal Highlight',
    category: 'Concert Reel',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '69.1 MB',
    details: 'Beat sync, color grading & transitions'
  },
  {
    id: '1qB75KKWzcrow4fE4Ji_8Pzh8QkqDBCHK',
    title: 'Vastu Construction Color Grading',
    category: 'Color Grading',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '40.2 MB',
    details: 'Beat sync, color grading & transitions'
  },
  {
    id: '1iycMPgC4Rsqx5t_8pjGmqm-DgBekOhHd',
    title: 'Vishal Collection Promo',
    category: 'Fashion & Retail',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '38.1 MB',
    details: 'Beat sync, color grading & transitions'
  },

  // 03 - Premium (₹1,800+)
  {
    id: '1IeA3iTN4mOCsCWu73KRqnrgjcr2zlC1t',
    title: 'Blinkit Commercial Ad',
    category: 'Commercial Ad',
    tier: 'premium',
    tierLabel: 'Premium',
    rate: '₹1,800+',
    size: '11.0 MB',
    details: 'Motion graphics, VFX & titles'
  },
  {
    id: '1wFY_PGH5h8jRyyhVUFwb6uLxLnrTq76V',
    title: 'Acacia Real Estate',
    category: 'Real Estate',
    tier: 'premium',
    tierLabel: 'Premium',
    rate: '₹1,800+',
    size: '58.2 MB',
    details: 'Motion graphics, VFX & titles'
  },
  {
    id: '1p9_Xqwx0WDu-56lzsWAmB1VA4yG68D93',
    title: 'Anubhav Residency',
    category: 'Real Estate',
    tier: 'premium',
    tierLabel: 'Premium',
    rate: '₹1,800+',
    size: '89.6 MB',
    details: 'Motion graphics, VFX & titles'
  },
  {
    id: '1hB4HI8SNjucWQArrdkdx3cWJ23GvtJlF',
    title: 'Real Estate Promo',
    category: 'Real Estate',
    tier: 'premium',
    tierLabel: 'Premium',
    rate: '₹1,800+',
    size: '104.1 MB',
    details: 'Motion graphics, VFX & titles'
  },
  {
    id: '1rJcQM1IXGyZ51mhR_N34i5-lqs0lEu8l',
    title: 'Real Estate Showcase II',
    category: 'Real Estate',
    tier: 'premium',
    tierLabel: 'Premium',
    rate: '₹1,800+',
    size: '58.6 MB',
    details: 'Motion graphics, VFX & titles'
  }
];

const videoGrid = document.getElementById('videoGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const modal = document.getElementById('videoModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalIframe = document.getElementById('modalIframe');
const modalTitle = document.getElementById('modalTitle');
const modalTierBadge = document.getElementById('modalTierBadge');
const modalDriveLink = document.getElementById('modalDriveLink');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
const modalBookBtn = document.getElementById('modalBookBtn');
const spotlightCard = document.getElementById('spotlightCard');

let activeFilter = 'all';
let visibleVideos = [...PORTFOLIO_VIDEOS];
let currentModalIndex = 0;

function renderVideos(filter) {
  activeFilter = filter;
  visibleVideos = filter === 'all'
    ? [...PORTFOLIO_VIDEOS]
    : PORTFOLIO_VIDEOS.filter((v) => v.tier === filter);

  videoGrid.innerHTML = visibleVideos.map((video, idx) => `
    <article class="video-card" data-index="${idx}" tabindex="0" role="button" aria-label="Play ${video.title}">
      <div class="video-card__thumb">
        <span class="video-card__top-badge tier-pill tier-pill--${video.tier}">
          ${video.tierLabel} &bull; ${video.rate}
        </span>
        <img
          src="https://drive.google.com/thumbnail?id=${video.id}&sz=w800"
          alt="${video.title} thumbnail"
          loading="lazy"
          onerror="this.style.display='none'"
        />
        <div class="video-card__play">
          <span class="video-card__play-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </span>
        </div>
        <span class="video-card__size">${video.size}</span>
      </div>
      <div class="video-card__body">
        <span class="video-card__category">${video.category}</span>
        <h3 class="video-card__title">${video.title}</h3>
        <span class="video-card__rate">${video.details}</span>
      </div>
    </article>
  `).join('');

  videoGrid.querySelectorAll('.video-card').forEach((card) => {
    const open = () => openModal(Number(card.dataset.index));
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function setActiveTab(filter) {
  filterTabs.forEach((tab) => {
    const match = tab.dataset.filter === filter;
    tab.classList.toggle('is-active', match);
    tab.setAttribute('aria-selected', String(match));
  });
  renderVideos(filter);
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => setActiveTab(tab.dataset.filter));
});

function openModal(index) {
  currentModalIndex = (index + visibleVideos.length) % visibleVideos.length;
  const video = visibleVideos[currentModalIndex];
  modalTitle.textContent = video.title;
  modalTierBadge.textContent = `${video.tierLabel} • ${video.rate}`;
  modalTierBadge.className = `tier-pill tier-pill--${video.tier}`;
  modalIframe.src = `https://drive.google.com/file/d/${video.id}/preview`;
  modalDriveLink.href = `https://drive.google.com/file/d/${video.id}/view`;
  modalBookBtn.dataset.tier = video.tier;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  modalIframe.src = '';
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
modalPrev.addEventListener('click', () => openModal(currentModalIndex - 1));
modalNext.addEventListener('click', () => openModal(currentModalIndex + 1));

document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') openModal(currentModalIndex - 1);
  if (e.key === 'ArrowRight') openModal(currentModalIndex + 1);
});

spotlightCard.addEventListener('click', () => {
  setActiveTab('all');
  const blinkitIdx = PORTFOLIO_VIDEOS.findIndex((v) => v.id === '1IeA3iTN4mOCsCWu73KRqnrgjcr2zlC1t');
  openModal(blinkitIdx >= 0 ? blinkitIdx : 0);
});

// Jump from Rates to Portfolio filter
document.querySelectorAll('[data-jump-tier]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveTab(btn.dataset.jumpTier);
    document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
  });
});

// Quote Estimator
const quotePlan = document.getElementById('quotePlan');
const quoteQty = document.getElementById('quoteQty');
const quoteQtyVal = document.getElementById('quoteQtyVal');
const quantityGroup = document.getElementById('quantityGroup');
const quoteRevisions = document.getElementById('quoteRevisions');
const quoteRevVal = document.getElementById('quoteRevVal');
const quoteUrgent = document.getElementById('quoteUrgent');
const summaryTotal = document.getElementById('summaryTotal');
const summaryNote = document.getElementById('summaryNote');
const summaryAdvance = document.getElementById('summaryAdvance');
const summaryBalance = document.getElementById('summaryBalance');
const whatsappQuoteBtn = document.getElementById('whatsappQuoteBtn');

const PLAN_CONFIG = {
  basic: { label: 'Basic Reel', price: 400, isPackage: false },
  standard: { label: 'Standard Reel', price: 800, isPackage: false },
  premium: { label: 'Premium Reel', price: 1800, isPackage: false },
  pack4: { label: 'Monthly Package (4 Standard Reels)', price: 2800, isPackage: true },
  pack8: { label: 'Monthly Package (8 Standard Reels)', price: 5200, isPackage: true }
};

let currentQuoteState = {
  total: 800,
  advance: 400,
  summary: 'Standard Reel × 1',
  isPremium: false
};

function updateQuote() {
  const planKey = quotePlan.value;
  const plan = PLAN_CONFIG[planKey];
  const qty = plan.isPackage ? 1 : Number(quoteQty.value);
  const extraRev = Number(quoteRevisions.value);
  const urgent = quoteUrgent.checked;

  quantityGroup.style.opacity = plan.isPackage ? '0.45' : '1';
  quoteQty.disabled = plan.isPackage;
  quoteQtyVal.textContent = qty;
  quoteRevVal.textContent = extraRev;

  const base = plan.price * qty;
  const revCost = extraRev * 200;
  const urgentFee = urgent ? Math.round((base + revCost) * 0.3) : 0;
  const total = base + revCost + urgentFee;
  const advance = Math.round(total * 0.5);
  const balance = total - advance;
  const plusSuffix = planKey === 'premium' ? '+' : '';

  summaryTotal.textContent = `₹${total.toLocaleString('en-IN')}${plusSuffix}`;
  summaryAdvance.textContent = `₹${advance.toLocaleString('en-IN')}${plusSuffix}`;
  summaryBalance.textContent = `₹${balance.toLocaleString('en-IN')}${plusSuffix}`;

  const parts = [plan.isPackage ? plan.label : `${plan.label} × ${qty}`];
  if (extraRev > 0) parts.push(`${extraRev} extra revision(s)`);
  if (urgent) parts.push('Urgent 24–48h (+30%)');
  const summaryText = parts.join(' • ');
  summaryNote.textContent = summaryText;

  currentQuoteState = {
    total,
    advance,
    summary: summaryText,
    isPremium: planKey === 'premium'
  };

  const openPayBtn = document.getElementById('openPayModalBtn');
  if (openPayBtn) {
    openPayBtn.textContent = `Pay 50% Advance (₹${advance.toLocaleString('en-IN')}) via Razorpay`;
  }

  const message = encodeURIComponent(
    `Hi Satyam! I saw your portfolio and would like to book:\n` +
    `• Plan: ${parts.join(', ')}\n` +
    `• Estimated Total: ₹${total.toLocaleString('en-IN')}${plusSuffix} (50% advance: ₹${advance.toLocaleString('en-IN')})\n` +
    `Let's discuss the footage and timeline!`
  );
  whatsappQuoteBtn.href = `https://wa.me/918817021023?text=${message}`;
}

[quotePlan, quoteQty, quoteRevisions, quoteUrgent].forEach((el) => {
  el.addEventListener('input', updateQuote);
  el.addEventListener('change', updateQuote);
});

function selectPlanAndScroll(planKey) {
  quotePlan.value = planKey;
  updateQuote();
  document.getElementById('estimator').scrollIntoView({ behavior: 'smooth' });
}

document.querySelectorAll('[data-select-tier]').forEach((btn) => {
  btn.addEventListener('click', () => selectPlanAndScroll(btn.dataset.selectTier));
});

document.querySelectorAll('[data-select-package]').forEach((btn) => {
  btn.addEventListener('click', () => selectPlanAndScroll(btn.dataset.selectPackage));
});

modalBookBtn.addEventListener('click', () => {
  const tier = modalBookBtn.dataset.tier || 'standard';
  closeModal();
  selectPlanAndScroll(tier);
});

// Razorpay Payment Modal Logic
const payModal = document.getElementById('payModal');
const payModalBackdrop = document.getElementById('payModalBackdrop');
const payModalClose = document.getElementById('payModalClose');
const openPayModalBtn = document.getElementById('openPayModalBtn');
const payForm = document.getElementById('payForm');
const payPlanSummary = document.getElementById('payPlanSummary');
const payAmountDisplay = document.getElementById('payAmountDisplay');
const razorpaySubmitBtn = document.getElementById('razorpaySubmitBtn');
const payStatus = document.getElementById('payStatus');
const payModeBtns = document.querySelectorAll('.pay-mode-btn');

let payMode = 'advance';

function getPayAmount() {
  return payMode === 'advance' ? currentQuoteState.advance : currentQuoteState.total;
}

function refreshPayModalAmount() {
  const amount = getPayAmount();
  const formatted = `₹${amount.toLocaleString('en-IN')}`;
  payPlanSummary.textContent = currentQuoteState.summary;
  payAmountDisplay.textContent = formatted;
  razorpaySubmitBtn.textContent = `Pay ${formatted} with Razorpay`;
}

function openPayModal() {
  payStatus.hidden = true;
  payStatus.className = 'pay-status';
  refreshPayModalAmount();
  payModal.classList.add('is-open');
  payModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePayModal() {
  payModal.classList.remove('is-open');
  payModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

payModeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    payMode = btn.dataset.payMode;
    payModeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    refreshPayModalAmount();
  });
});

openPayModalBtn.addEventListener('click', openPayModal);
payModalClose.addEventListener('click', closePayModal);
payModalBackdrop.addEventListener('click', closePayModal);

payForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();
  const email = document.getElementById('clientEmail').value.trim();
  const amount = getPayAmount();
  const splitLabel = payMode === 'advance' ? '50% Advance' : '100% Full Payment';

  if (RAZORPAY_CONFIG.keyId && typeof window.Razorpay === 'function') {
    const options = {
      key: RAZORPAY_CONFIG.keyId,
      amount: amount * 100,
      currency: 'INR',
      name: RAZORPAY_CONFIG.businessName,
      description: `${currentQuoteState.summary} (${splitLabel})`,
      prefill: { name, email, contact: phone },
      notes: {
        plan: currentQuoteState.summary,
        payment_type: splitLabel
      },
      theme: { color: RAZORPAY_CONFIG.themeColor },
      handler(response) {
        const waMsg = encodeURIComponent(
          `Hi Satyam! Payment completed via Razorpay:\n` +
          `• Payment ID: ${response.razorpay_payment_id}\n` +
          `• Amount Paid: ₹${amount.toLocaleString('en-IN')} (${splitLabel})\n` +
          `• Plan: ${currentQuoteState.summary}\n` +
          `• Name: ${name}`
        );
        payStatus.hidden = false;
        payStatus.className = 'pay-status pay-status--success';
        payStatus.innerHTML =
          `<strong>Payment Successful!</strong> ID: <code>${response.razorpay_payment_id}</code><br>` +
          `<a href="https://wa.me/918817021023?text=${waMsg}" target="_blank" rel="noopener noreferrer" style="color:#fff;text-decoration:underline;">Send Receipt on WhatsApp &rarr;</a>`;
      }
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
    return;
  }

  if (RAZORPAY_CONFIG.paymentLink) {
    window.open(RAZORPAY_CONFIG.paymentLink, '_blank', 'noopener,noreferrer');
    return;
  }

  payStatus.hidden = false;
  payStatus.className = 'pay-status pay-status--info';
  payStatus.innerHTML =
    `Razorpay Key ID is not configured yet. Add your <code>rzp_live_...</code> key in <code>app.js</code> (` +
    `<code>RAZORPAY_CONFIG.keyId</code>) to enable instant checkout, or complete your booking via WhatsApp.`;
});

// Initialize
renderVideos('all');
updateQuote();
