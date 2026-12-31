// Portfolio data: thumbnails from Google Drive, MP4 streams hosted on GitHub Releases for buffer-free playback
const GH_RELEASE_BASE = 'https://github.com/Satyam-bot-121/satyam-portfolio/releases/download/videos-v1/';

const PORTFOLIO_VIDEOS = [
  // 01 - Basic (₹400)
  {
    id: '1gEYrxLYMMsaHOrLZaf-ptQkc7UabMi86',
    asset: 'al-shalimar-intro.mp4',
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
    asset: 'mukesh-car-shringar.mp4',
    title: 'Mukesh Car Shringar',
    category: 'Automotive Reel',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '42.0 MB',
    details: 'Cuts, music & captions (30–45 sec)'
  },
  {
    id: '1eJsDI4Q279vFQ9HbHkIeo8DFLZaQiyPT',
    asset: '0925-2.mp4',
    title: 'Clothing Store — New Trend',
    category: 'Fashion & Retail',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '94.5 MB',
    duration: '01:19',
    isPortrait: true,
    details: 'Cuts, music & captions'
  },
  {
    id: '1osAD8qR3jP_vpXffaT17GEoyvwn7T_k6',
    asset: 'comp-1-4.mp4',
    title: 'Political Event Highlight',
    category: 'Event Coverage',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '67.9 MB',
    duration: '00:44',
    isPortrait: true,
    details: 'Cuts, music & lower-third overlay'
  },
  {
    id: '1rrgkralLoZ1DWvibbOjLdaS1Kbmq3fRX',
    asset: 'img-4134.mp4',
    title: 'Lehenga & Ethnic Showcase',
    category: 'Fashion & Retail',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '492.0 MB',
    duration: '01:42',
    isPortrait: true,
    details: 'Cuts, music & captions'
  },
  {
    id: '1Ci4qqzMe9284HYyLW9YOIckAN6y1p6yt',
    asset: 'rm-event.mp4',
    title: 'Public Rally & Interview',
    category: 'Event Coverage',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '50.1 MB',
    duration: '00:25',
    isPortrait: true,
    details: 'Cuts, music & lower-third overlay'
  },
  {
    id: '1q6m366o0h5nlpgTpskY4Q3rxSB_XpF41',
    asset: 'sequence-01-13.mp4',
    title: 'Cricket Bowling Drill',
    category: 'Sports Reel',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '73.4 MB',
    duration: '01:15',
    isPortrait: true,
    details: 'Cuts, music & captions'
  },
  {
    id: '1kjKPYec0sqmUqQwUcIvi_ykX6NSbNAZ7',
    asset: 'sequence-01.mp4',
    title: 'Community Event Coverage',
    category: 'Event Coverage',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '127.3 MB',
    duration: '00:27',
    isPortrait: true,
    details: 'Cuts, music & lower-third overlay'
  },
  {
    id: '11IeHlGTEpGHhLK-1dDIhBIFWnylZTCRQ',
    asset: 'sequence-1.mp4',
    title: 'Night Rally Highlight',
    category: 'Event Coverage',
    tier: 'basic',
    tierLabel: 'Basic',
    rate: '₹400',
    size: '99.4 MB',
    duration: '00:34',
    isPortrait: true,
    details: 'Cuts, music & lower-third overlay'
  },

  // 02 - Standard (₹800)
  {
    id: '1nj4ih0kPSpSFOlFrWSLP-Wx0YJUugf4X',
    asset: 'bike-race-event.mp4',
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
    asset: 'cafe-promo.mp4',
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
    asset: 'concert-highlight.mp4',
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
    asset: 'confused-hook-edit.mp4',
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
    asset: 'mukesh-car-shringar-graded.mp4',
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
    asset: 'shreya-ghosal-highlight.mp4',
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
    asset: 'vastu-construction-grading.mp4',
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
    asset: 'vishal-collection-promo.mp4',
    title: 'Vishal Collection Promo',
    category: 'Fashion & Retail',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '38.1 MB',
    details: 'Beat sync, color grading & transitions'
  },
  {
    id: '1_iHamgO4PUXSqUBGXwcZf5zsQdgRN6n_',
    asset: '0925-4.mp4',
    title: 'Trending Fashion Promo',
    category: 'Fashion & Retail',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '33.9 MB',
    duration: '00:22',
    isPortrait: true,
    details: 'Beat sync, styled titles & zoom transitions'
  },
  {
    id: '1vYOLZw80XIMrfjcgsYPTn01xngDFvBjN',
    asset: '1005-3.mp4',
    title: 'Single Wicket Cricket Reel',
    category: 'Sports & Coaching',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '62.7 MB',
    duration: '00:54',
    isPortrait: true,
    details: 'Dual-font typography & color grading'
  },
  {
    id: '1MiwOBUG3bS6IHcuUdJkIsRjSKHSfl6Jv',
    asset: 'al-shalimar-4yrs.mp4',
    title: 'Al Shalimar — 3D Title Reel',
    category: 'Fashion & Retail',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '96.2 MB',
    duration: '00:50',
    isPortrait: true,
    details: '3D text behind subject & color grading'
  },
  {
    id: '1l1j2vh_HQXZ9ih4rbf-OAS7zEjIIh9Zl',
    asset: 'sequence-01-3.mp4',
    title: 'Off Stump Coaching Edit',
    category: 'Sports & Coaching',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '52.7 MB',
    duration: '00:34',
    isPortrait: true,
    details: 'Dual-font typography & color grading'
  },
  {
    id: '1qLmVx8FETbOXpAuh0uIC8Ntj4zOt8lQ2',
    asset: 'sequence-02.mp4',
    title: 'Mukesh Car Shringar — Camera & Audio',
    category: 'Automotive Promo',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '31.4 MB',
    duration: '00:20',
    isPortrait: true,
    details: 'Split-screen layout, 3D titles & transitions'
  },
  {
    id: '1PbyUe5G5l8-VGK1E8EPEfWqBX316MkAA',
    asset: 'sequence-02-1.mp4',
    title: 'Al Shalimar — Co-Ord Set (4K)',
    category: 'Fashion & Retail',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '105.5 MB',
    duration: '00:20',
    isPortrait: true,
    details: 'Text behind subject & 4K color grading'
  },
  {
    id: '1FHM1MZoB29-8-F5fmFkQMgBkI5_oNU8-',
    asset: 'sequence-4.mp4',
    title: 'Supplement Store Promo',
    category: 'Fitness & Retail',
    tier: 'standard',
    tierLabel: 'Standard',
    rate: '₹800',
    size: '64.5 MB',
    duration: '00:54',
    isPortrait: true,
    details: 'Glitch intro, beat sync & dramatic grading'
  },

  // 03 - Premium (₹1,800+)
  {
    id: '1IeA3iTN4mOCsCWu73KRqnrgjcr2zlC1t',
    asset: 'blinkit-commercial-ad.mp4',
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
    asset: 'acacia-real-estate.mp4',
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
    asset: 'anubhav-residency.mp4',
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
    asset: 'real-estate-promo.mp4',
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
    asset: 'real-estate-showcase-2.mp4',
    title: 'Real Estate Showcase II',
    category: 'Real Estate',
    tier: 'premium',
    tierLabel: 'Premium',
    rate: '₹1,800+',
    size: '58.6 MB',
    details: 'Motion graphics, VFX & titles'
  },
  {
    id: '1L2v_zHHvMYe3_ETiXuR2WtlD5y2ER7vi',
    asset: 'al-shalimar-ka.mp4',
    title: 'Al Shalimar — 3D Tracked Walkthrough',
    category: 'Commercial Reel',
    tier: 'premium',
    tierLabel: 'Premium',
    rate: '₹1,800+',
    size: '73.6 MB',
    duration: '00:48',
    isPortrait: true,
    details: '3D-tracked floating titles & speed ramps'
  },
  {
    id: '1boj_Z6EVZbKAiwkYRPpOv9EIrgs1uLhJ',
    asset: 'sequence-06-2.mp4',
    title: 'Al Shalimar — Double Exposure VFX',
    category: 'Cinematic Transition',
    tier: 'premium',
    tierLabel: 'Premium',
    rate: '₹1,800+',
    size: '52.1 MB',
    duration: '00:28',
    isPortrait: true,
    details: 'Double-exposure compositing & storytelling'
  }
];

const folderDock = document.getElementById('folderDock');
const folderCards = document.querySelectorAll('[data-open-folder]');
const folderOverlay = document.getElementById('folderOverlay');
const folderOverlayBackdrop = document.getElementById('folderOverlayBackdrop');
const folderStage = document.getElementById('folderStage');
const folderStageBadge = document.getElementById('folderStageBadge');
const folderStageTitle = document.getElementById('folderStageTitle');
const folderStageMeta = document.getElementById('folderStageMeta');
const folderStageTrack = document.getElementById('folderStageTrack');
const folderStageMinimize = document.getElementById('folderStageMinimize');
const stagePrev = document.getElementById('stagePrev');
const stageNext = document.getElementById('stageNext');
const modal = document.getElementById('videoModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalVideo = document.getElementById('modalVideo');
const modalTitle = document.getElementById('modalTitle');
const modalTierBadge = document.getElementById('modalTierBadge');
const modalDriveLink = document.getElementById('modalDriveLink');
const modalBookBtn = document.getElementById('modalBookBtn');
const modalUpNext = document.getElementById('modalUpNext');
const upNextQueue = document.getElementById('upNextQueue');
const spotlightCard = document.getElementById('spotlightCard');

const FOLDER_META = {
  basic: { badge: '01 · Basic', title: 'Basic Edits', meta: '₹400 / reel • 9 Reels' },
  standard: { badge: '02 · Standard', title: 'Standard Edits', meta: '₹800 / reel • 15 Reels' },
  premium: { badge: '03 · Premium', title: 'Premium Edits', meta: '₹1,800+ / reel • 7 Reels' }
};

let activeFolder = null;
let visibleVideos = [...PORTFOLIO_VIDEOS];
let currentModalIndex = 0;

function renderSlider(tierKey, container) {
  const tierVideos = PORTFOLIO_VIDEOS.filter((v) => v.tier === tierKey);
  visibleVideos = tierVideos;
  container.innerHTML = tierVideos.map((video, idx) => `
    <article class="video-card" data-index="${idx}" style="--card-idx: ${idx}" tabindex="0" role="button" aria-label="Play ${video.title}">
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
        ${video.duration ? `<span class="video-card__size">${video.duration}</span>` : ''}
      </div>
      <div class="video-card__body">
        <span class="video-card__category">${video.category}</span>
        <h3 class="video-card__title">${video.title}</h3>
        <span class="video-card__rate">${video.details}</span>
      </div>
    </article>
  `).join('');

  container.scrollTo({ left: 0, behavior: 'smooth' });

  container.querySelectorAll('.video-card').forEach((card) => {
    const idx = Number(card.dataset.index);
    const video = tierVideos[idx];
    const thumb = card.querySelector('.video-card__thumb');
    const img = thumb.querySelector('img');
    if (img) {
      img.addEventListener('load', () => {
        if (img.naturalWidth && img.naturalHeight) {
          video.isPortrait = img.naturalHeight > img.naturalWidth;
        }
      });
    }
    const open = () => {
      resetVideoDockEffect();
      visibleVideos = tierVideos;
      openModal(idx, card);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

let closeStageTimer = null;

function getFolderFlipTransform(tierKey) {
  const card = document.querySelector(`[data-open-folder="${tierKey}"]`);
  if (!card) return 'translate(0, -16px) scale(0.85)';
  const cardRect = card.getBoundingClientRect();
  const stageRect = folderStage.getBoundingClientRect();
  if (!stageRect.width || !stageRect.height) return 'translate(0, -16px) scale(0.85)';
  const dx = (cardRect.left + cardRect.width / 2) - (stageRect.left + stageRect.width / 2);
  const dy = (cardRect.top + cardRect.height / 2) - (stageRect.top + stageRect.height / 2);
  const sx = Math.max(0.22, Math.min(0.95, cardRect.width / stageRect.width));
  const sy = Math.max(0.18, Math.min(0.95, cardRect.height / stageRect.height));
  return `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
}

function closeFolderStage() {
  if (folderOverlay.hidden || !activeFolder) return;
  resetVideoDockEffect();
  const closingTier = activeFolder;
  const targetCard = document.querySelector(`[data-open-folder="${closingTier}"]`);
  activeFolder = null;
  folderCards.forEach((c) => c.classList.remove('is-active'));

  if (closeStageTimer) clearTimeout(closeStageTimer);
  document.body.classList.remove('has-folder-open');
  folderOverlay.classList.remove('is-open');

  folderStage.style.transition = 'none';
  folderStage.style.transform = 'translate(0, 0) scale(1, 1)';
  folderStage.style.opacity = '1';
  void folderStage.offsetWidth;

  folderStage.style.transition = 'transform 0.42s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.34s ease 0.08s';
  folderStage.style.transform = getFolderFlipTransform(closingTier);
  folderStage.style.opacity = '0';

  if (targetCard) {
    targetCard.classList.add('is-receiving');
  }

  closeStageTimer = setTimeout(() => {
    folderOverlay.hidden = true;
    folderStage.style.transform = '';
    folderStage.style.opacity = '';
    folderStage.style.transition = '';
    if (targetCard) {
      targetCard.classList.remove('is-receiving');
    }
    if (!modal.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
  }, 430);
}

function openFolderStage(tierKey) {
  if (activeFolder === tierKey && !folderOverlay.hidden) {
    closeFolderStage();
    return;
  }
  if (closeStageTimer) {
    clearTimeout(closeStageTimer);
    closeStageTimer = null;
  }
  activeFolder = tierKey;
  const info = FOLDER_META[tierKey];
  folderCards.forEach((c) => c.classList.toggle('is-active', c.dataset.openFolder === tierKey));
  folderStageBadge.textContent = info.badge;
  folderStageBadge.className = `tier-pill tier-pill--${tierKey}`;
  folderStageTitle.textContent = info.title;
  folderStageMeta.textContent = info.meta;

  renderSlider(tierKey, folderStageTrack);

  folderOverlay.hidden = false;
  document.body.classList.add('has-folder-open');
  document.body.style.overflow = 'hidden';
  folderStage.style.transition = 'none';
  folderStage.style.transform = getFolderFlipTransform(tierKey);
  folderStage.style.opacity = '0.15';
  void folderStage.offsetWidth;

  folderOverlay.classList.add('is-open');
  folderStage.style.transition = 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease';
  folderStage.style.transform = 'translate(0, 0) scale(1, 1)';
  folderStage.style.opacity = '1';
}

function resetFolderDockEffect() {
  if (!folderDock) return;
  folderDock.classList.remove('is-dock-tracking');
  folderCards.forEach((card) => {
    card.style.removeProperty('--dock-scale');
    card.style.removeProperty('--dock-y');
    card.style.removeProperty('--dock-x');
    card.style.removeProperty('--dock-z');
  });
}

if (folderDock && window.matchMedia('(hover: hover)').matches) {
  let dockRaf = null;
  let lastClientX = null;

  const updateDockMagnification = () => {
    dockRaf = null;
    if (lastClientX === null || window.innerWidth <= 980 || !folderOverlay.hidden) {
      resetFolderDockEffect();
      return;
    }
    const dockRect = folderDock.getBoundingClientRect();
    const pointerX = lastClientX - dockRect.left;
    const maxRadius = Math.max(320, dockRect.width * 0.46);
    folderDock.classList.add('is-dock-tracking');

    folderCards.forEach((card) => {
      const cardCenterX = card.offsetLeft + card.offsetWidth / 2;
      const deltaX = cardCenterX - pointerX;
      const dist = Math.abs(deltaX);
      const norm = Math.min(1, dist / maxRadius);
      // Smooth bell curve like macOS Dock magnification
      const influence = 0.5 * (Math.cos(norm * Math.PI) + 1);
      const scale = 1 + influence * 0.11;
      const liftY = -(influence * 16);
      const pushX = norm < 0.05 ? 0 : Math.sign(deltaX) * Math.sin(norm * Math.PI) * 8;
      const z = influence > 0.65 ? 3 : influence > 0.2 ? 2 : 1;

      card.style.setProperty('--dock-scale', scale.toFixed(4));
      card.style.setProperty('--dock-y', `${liftY.toFixed(2)}px`);
      card.style.setProperty('--dock-x', `${pushX.toFixed(2)}px`);
      card.style.setProperty('--dock-z', String(z));
    });
  };

  folderDock.addEventListener('mousemove', (e) => {
    lastClientX = e.clientX;
    if (!dockRaf) dockRaf = requestAnimationFrame(updateDockMagnification);
  });

  folderDock.addEventListener('mouseleave', () => {
    lastClientX = null;
    if (dockRaf) {
      cancelAnimationFrame(dockRaf);
      dockRaf = null;
    }
    resetFolderDockEffect();
  });
}

folderCards.forEach((card) => {
  card.addEventListener('click', () => {
    resetFolderDockEffect();
    openFolderStage(card.dataset.openFolder);
  });
});

if (folderStageMinimize) {
  folderStageMinimize.addEventListener('click', closeFolderStage);
}
if (folderOverlay) {
  folderOverlay.addEventListener('click', (e) => {
    if (e.target === folderOverlay || e.target === folderOverlayBackdrop) {
      closeFolderStage();
    }
  });
}

if (stagePrev && stageNext) {
  const step = () => Math.max(280, Math.round(folderStageTrack.clientWidth * 0.72));
  stagePrev.addEventListener('click', () => folderStageTrack.scrollBy({ left: -step(), behavior: 'smooth' }));
  stageNext.addEventListener('click', () => folderStageTrack.scrollBy({ left: step(), behavior: 'smooth' }));
}

function resetVideoDockEffect() {
  if (!folderStageTrack) return;
  folderStageTrack.classList.remove('is-dock-tracking');
  folderStageTrack.querySelectorAll('.video-card').forEach((card) => {
    card.style.removeProperty('--vdock-scale');
    card.style.removeProperty('--vdock-y');
    card.style.removeProperty('--vdock-x');
    card.style.removeProperty('--vdock-z');
  });
}

if (folderStageTrack && window.matchMedia('(hover: hover)').matches) {
  let videoDockRaf = null;
  let videoPointerClientX = null;

  const updateVideoDockMagnification = () => {
    videoDockRaf = null;
    if (videoPointerClientX === null || window.innerWidth <= 980 || folderOverlay.hidden || modal.classList.contains('is-open')) {
      resetVideoDockEffect();
      return;
    }
    const trackRect = folderStageTrack.getBoundingClientRect();
    const pointerContentX = (videoPointerClientX - trackRect.left) + folderStageTrack.scrollLeft;
    const maxRadius = 340;
    folderStageTrack.classList.add('is-dock-tracking');

    folderStageTrack.querySelectorAll('.video-card').forEach((card) => {
      const cardCenterX = card.offsetLeft + card.offsetWidth / 2;
      const deltaX = cardCenterX - pointerContentX;
      const dist = Math.abs(deltaX);
      const norm = Math.min(1, dist / maxRadius);
      const influence = 0.5 * (Math.cos(norm * Math.PI) + 1);
      const scale = 1 + influence * 0.085;
      const liftY = -(influence * 14);
      const pushX = norm < 0.06 ? 0 : Math.sign(deltaX) * Math.sin(norm * Math.PI) * 9;
      const z = influence > 0.6 ? 4 : influence > 0.2 ? 2 : 1;

      card.style.setProperty('--vdock-scale', scale.toFixed(4));
      card.style.setProperty('--vdock-y', `${liftY.toFixed(2)}px`);
      card.style.setProperty('--vdock-x', `${pushX.toFixed(2)}px`);
      card.style.setProperty('--vdock-z', String(z));
    });
  };

  folderStageTrack.addEventListener('mousemove', (e) => {
    videoPointerClientX = e.clientX;
    if (!videoDockRaf) videoDockRaf = requestAnimationFrame(updateVideoDockMagnification);
  });

  folderStageTrack.addEventListener('scroll', () => {
    if (videoPointerClientX !== null && !videoDockRaf) {
      videoDockRaf = requestAnimationFrame(updateVideoDockMagnification);
    }
  });

  folderStageTrack.addEventListener('mouseleave', () => {
    videoPointerClientX = null;
    if (videoDockRaf) {
      cancelAnimationFrame(videoDockRaf);
      videoDockRaf = null;
    }
    resetVideoDockEffect();
  });
}

function renderVideos() {
  // Folders start minimized until clicked
}

function setActiveTab(filter) {
  if (filter && filter !== 'all' && FOLDER_META[filter]) {
    openFolderStage(filter);
  }
}

function renderUpNextQueue() {
  if (visibleVideos.length <= 1) {
    modalUpNext.hidden = true;
    return;
  }
  modalUpNext.hidden = false;
  const upcoming = [];
  for (let offset = 1; offset < visibleVideos.length; offset += 1) {
    const idx = (currentModalIndex + offset) % visibleVideos.length;
    upcoming.push({ idx, video: visibleVideos[idx], isNext: offset === 1 });
  }
  upNextQueue.innerHTML = upcoming.map(({ idx, video, isNext }) => `
    <button type="button" class="upnext-item" data-upnext-idx="${idx}">
      <span class="upnext-item__thumb">
        <img src="https://drive.google.com/thumbnail?id=${video.id}&sz=w300" alt="${video.title}" loading="lazy" onerror="this.style.display='none'" />
      </span>
      <span class="upnext-item__info">
        <span class="upnext-item__tag">${isNext ? 'Up Next' : video.category}</span>
        <span class="upnext-item__title">${video.title}</span>
      </span>
    </button>
  `).join('');

  upNextQueue.querySelectorAll('[data-upnext-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(Number(btn.dataset.upnextIdx));
    });
  });
}

let lastVideoSourceEl = null;
let closeVideoTimer = null;

function getElementFlipTransform(sourceEl, targetEl) {
  if (!sourceEl || !targetEl) return 'translate(0, 12px) scale(0.84)';
  const srcRect = sourceEl.getBoundingClientRect();
  const tgtRect = targetEl.getBoundingClientRect();
  if (!srcRect.width || !tgtRect.width || !tgtRect.height) return 'translate(0, 12px) scale(0.84)';
  const dx = (srcRect.left + srcRect.width / 2) - (tgtRect.left + tgtRect.width / 2);
  const dy = (srcRect.top + srcRect.height / 2) - (tgtRect.top + tgtRect.height / 2);
  const sx = Math.max(0.2, Math.min(0.95, srcRect.width / tgtRect.width));
  const sy = Math.max(0.18, Math.min(0.95, srcRect.height / tgtRect.height));
  return `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
}

function openModal(index, sourceEl = null) {
  if (closeVideoTimer) {
    clearTimeout(closeVideoTimer);
    closeVideoTimer = null;
  }
  const wasAlreadyOpen = modal.classList.contains('is-open');
  if (sourceEl) {
    clearFisheyeVars(sourceEl);
    lastVideoSourceEl = sourceEl;
  }

  currentModalIndex = (index + visibleVideos.length) % visibleVideos.length;
  const video = visibleVideos[currentModalIndex];
  const dialog = modal.querySelector('.modal__dialog');
  const isPortrait = typeof video.isPortrait === 'boolean'
    ? video.isPortrait
    : window.innerWidth <= 640;
  dialog.classList.toggle('modal__dialog--portrait', isPortrait);
  modalTitle.textContent = video.title;
  modalTierBadge.textContent = `${video.tierLabel} • ${video.rate}`;
  modalTierBadge.className = `tier-pill tier-pill--${video.tier}`;
  modalVideo.poster = `https://drive.google.com/thumbnail?id=${video.id}&sz=w800`;
  modalVideo.src = `${GH_RELEASE_BASE}${video.asset}`;
  modalVideo.play().catch(() => {});
  modalDriveLink.href = `https://drive.google.com/file/d/${video.id}/view`;
  modalBookBtn.dataset.tier = video.tier;
  renderUpNextQueue();

  modal.classList.remove('is-closing');
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');

  if (!wasAlreadyOpen && lastVideoSourceEl) {
    const startTransform = getElementFlipTransform(lastVideoSourceEl, dialog);
    document.body.style.overflow = 'hidden';
    dialog.style.transition = 'none';
    dialog.style.transform = startTransform;
    dialog.style.opacity = '0.12';
    void dialog.offsetWidth;

    dialog.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease';
    dialog.style.transform = 'translate(0, 0) scale(1, 1)';
    dialog.style.opacity = '1';
  } else if (wasAlreadyOpen) {
    document.body.style.overflow = 'hidden';
    dialog.style.transition = 'none';
    dialog.style.transform = 'scale(0.95)';
    dialog.style.opacity = '0.7';
    void dialog.offsetWidth;
    dialog.style.transition = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease';
    dialog.style.transform = 'translate(0, 0) scale(1, 1)';
    dialog.style.opacity = '1';
  } else {
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  if (!modal.classList.contains('is-open')) return;
  const dialog = modal.querySelector('.modal__dialog');
  const targetCard = folderStageTrack.querySelector(`[data-index="${currentModalIndex}"]`) || lastVideoSourceEl;

  modalVideo.pause();
  modal.classList.remove('is-open');
  modal.classList.add('is-closing');
  dialog.style.transition = 'none';
  dialog.style.transform = 'translate(0, 0) scale(1, 1)';
  dialog.style.opacity = '1';
  void dialog.offsetWidth;

  dialog.style.transition = 'transform 0.42s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.34s ease 0.08s';
  dialog.style.transform = getElementFlipTransform(targetCard, dialog);
  dialog.style.opacity = '0';

  if (targetCard) {
    targetCard.classList.add('is-receiving');
  }

  if (closeVideoTimer) clearTimeout(closeVideoTimer);
  closeVideoTimer = setTimeout(() => {
    modal.classList.remove('is-closing');
    modal.setAttribute('aria-hidden', 'true');
    modalVideo.removeAttribute('src');
    modalVideo.load();
    dialog.style.transform = '';
    dialog.style.opacity = '';
    dialog.style.transition = '';
    if (targetCard) {
      targetCard.classList.remove('is-receiving');
    }
    if (folderOverlay.hidden) {
      document.body.style.overflow = '';
    }
  }, 430);
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (bookingModal && bookingModal.classList.contains('is-open')) {
      closeBookingModal();
    } else if (modal.classList.contains('is-open')) {
      closeModal();
    } else if (!folderOverlay.hidden) {
      closeFolderStage();
    }
    return;
  }
  if (!modal.classList.contains('is-open')) return;
  if (e.key === 'ArrowLeft') openModal(currentModalIndex - 1);
  if (e.key === 'ArrowRight') openModal(currentModalIndex + 1);
});

spotlightCard.addEventListener('click', () => {
  const premiumVideos = PORTFOLIO_VIDEOS.filter((v) => v.tier === 'premium');
  visibleVideos = premiumVideos;
  const blinkitIdx = premiumVideos.findIndex((v) => v.id === '1IeA3iTN4mOCsCWu73KRqnrgjcr2zlC1t');
  openModal(blinkitIdx >= 0 ? blinkitIdx : 0, spotlightCard);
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

const PLAN_CONFIG = {
  basic: { label: 'Basic Reel', price: 400, isPackage: false },
  standard: { label: 'Standard Reel', price: 800, isPackage: false },
  premium: { label: 'Premium Reel', price: 1800, isPackage: false },
  pack4: { label: 'Monthly Package (4 Standard Reels)', price: 2800, isPackage: true },
  pack8: { label: 'Monthly Package (8 Standard Reels)', price: 5200, isPackage: true }
};

let currentQuoteText = {
  plan: 'Standard Reel',
  reels: '1',
  total: '₹800',
  advance: '₹400',
  urgent: false
};

const scannerAdvanceAmount = document.getElementById('scannerAdvanceAmount');
const leadPaidAmountText = document.getElementById('leadPaidAmountText');
const upiDeepLink = document.getElementById('upiDeepLink');
const copyUpiBtn = document.getElementById('copyUpiBtn');
const UPI_ID = '8817021023@upi';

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

  const totalFormatted = `₹${total.toLocaleString('en-IN')}${plusSuffix}`;
  const advanceFormatted = `₹${advance.toLocaleString('en-IN')}${plusSuffix}`;

  summaryTotal.textContent = totalFormatted;
  summaryAdvance.textContent = advanceFormatted;
  summaryBalance.textContent = `₹${balance.toLocaleString('en-IN')}${plusSuffix}`;
  if (scannerAdvanceAmount) scannerAdvanceAmount.textContent = advanceFormatted;
  if (leadPaidAmountText) leadPaidAmountText.textContent = advanceFormatted;
  if (upiDeepLink) {
    upiDeepLink.href = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent('Satyam Singh')}&am=${advance}&cu=INR&tn=${encodeURIComponent('SatyamEditz 50% Advance')}`;
  }

  const parts = [plan.isPackage ? plan.label : `${plan.label} × ${qty}`];
  if (extraRev > 0) parts.push(`${extraRev} extra revision(s)`);
  if (urgent) parts.push('Urgent 24–48h (+30%)');
  summaryNote.textContent = parts.join(' • ');

  currentQuoteText = {
    plan: parts.join(', '),
    reels: String(qty),
    total: totalFormatted,
    advance: advanceFormatted,
    urgent
  };
}

// Genuine Customer Verification Form
const leadForm = document.getElementById('leadForm');
const revealBookingFormBtn = document.getElementById('revealBookingFormBtn');
const leadError = document.getElementById('leadError');
const leadSubmitBtn = document.getElementById('leadSubmitBtn');
const leadUnlocked = document.getElementById('leadUnlocked');
const leadMathQuestion = document.getElementById('leadMathQuestion');
const leadUtrInput = document.getElementById('leadUtr');
const leadPaidCheck = document.getElementById('leadPaidCheck');

const bookingModal = document.getElementById('bookingModal');
const bookingModalBackdrop = document.getElementById('bookingModalBackdrop');
const bookingModalClose = document.getElementById('bookingModalClose');
const bookingModalPlanBadge = document.getElementById('bookingModalPlanBadge');

let lastBookingSourceEl = null;
let closeBookingTimer = null;

function openBookingModal(sourceEl = null) {
  if (!bookingModal) return;
  if (closeBookingTimer) {
    clearTimeout(closeBookingTimer);
    closeBookingTimer = null;
  }
  if (sourceEl) {
    clearFisheyeVars(sourceEl);
    lastBookingSourceEl = sourceEl;
  }
  const dialog = bookingModal.querySelector('.modal__dialog');

  if (bookingModalPlanBadge) {
    bookingModalPlanBadge.textContent = `${currentQuoteText.plan} • ${currentQuoteText.advance} Advance`;
  }
  bookingModal.classList.remove('is-closing');
  bookingModal.classList.add('is-open');
  bookingModal.setAttribute('aria-hidden', 'false');

  const startTransform = getElementFlipTransform(lastBookingSourceEl, dialog);
  document.body.style.overflow = 'hidden';

  dialog.style.transition = 'none';
  dialog.style.transform = startTransform;
  dialog.style.opacity = '0.15';
  void dialog.offsetWidth;

  dialog.style.transition = 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease';
  dialog.style.transform = 'translate(0, 0) scale(1, 1)';
  dialog.style.opacity = '1';

  const nameInput = document.getElementById('leadName');
  if (nameInput && leadUnlocked.hidden) {
    setTimeout(() => nameInput.focus(), 140);
  }
}

function closeBookingModal() {
  if (!bookingModal || !bookingModal.classList.contains('is-open')) return;
  const dialog = bookingModal.querySelector('.modal__dialog');
  const targetBtn = lastBookingSourceEl || revealBookingFormBtn;

  bookingModal.classList.remove('is-open');
  bookingModal.classList.add('is-closing');
  dialog.style.transition = 'none';
  dialog.style.transform = 'translate(0, 0) scale(1, 1)';
  dialog.style.opacity = '1';
  void dialog.offsetWidth;

  dialog.style.transition = 'transform 0.42s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.34s ease 0.08s';
  dialog.style.transform = getElementFlipTransform(targetBtn, dialog);
  dialog.style.opacity = '0';

  if (targetBtn) targetBtn.classList.add('is-receiving');

  if (closeBookingTimer) clearTimeout(closeBookingTimer);
  closeBookingTimer = setTimeout(() => {
    bookingModal.classList.remove('is-closing');
    bookingModal.setAttribute('aria-hidden', 'true');
    dialog.style.transform = '';
    dialog.style.opacity = '';
    dialog.style.transition = '';
    if (targetBtn) targetBtn.classList.remove('is-receiving');
    if (!modal.classList.contains('is-open') && folderOverlay.hidden) {
      document.body.style.overflow = '';
    }
  }, 430);
}

if (revealBookingFormBtn) {
  revealBookingFormBtn.addEventListener('click', () => openBookingModal(revealBookingFormBtn));
}
if (bookingModalClose) {
  bookingModalClose.addEventListener('click', closeBookingModal);
}
if (bookingModalBackdrop) {
  bookingModalBackdrop.addEventListener('click', closeBookingModal);
}

document.querySelectorAll('a[href="#estimator"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    openBookingModal(link);
  });
});

let mathA = Math.floor(Math.random() * 6) + 2;
let mathB = Math.floor(Math.random() * 6) + 2;
if (leadMathQuestion) {
  leadMathQuestion.textContent = `${mathA} + ${mathB}`;
}

function syncLeadSubmitGate() {
  if (!leadSubmitBtn || !leadUtrInput || !leadPaidCheck) return;
  const utrValid = /^[a-zA-Z0-9]{8,}$/.test(leadUtrInput.value.trim());
  const ready = utrValid && leadPaidCheck.checked;
  leadSubmitBtn.disabled = !ready;
  leadSubmitBtn.textContent = ready
    ? 'Verify & Continue to WhatsApp'
    : 'Pay 50% Advance to Unlock Submit';
}

if (copyUpiBtn) {
  copyUpiBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      copyUpiBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyUpiBtn.textContent = 'Copy UPI ID';
      }, 1800);
    } catch (_) {
      copyUpiBtn.textContent = UPI_ID;
    }
  });
}

if (leadUtrInput && leadPaidCheck) {
  leadUtrInput.addEventListener('input', syncLeadSubmitGate);
  leadPaidCheck.addEventListener('change', syncLeadSubmitGate);
  syncLeadSubmitGate();
}

if (leadForm) {
  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    leadError.hidden = true;

    const utr = leadUtrInput.value.trim();
    if (!leadPaidCheck.checked || !/^[a-zA-Z0-9]{8,}$/.test(utr)) {
      leadError.textContent = 'Please pay the 50% advance via the scanner and enter a valid UPI UTR / Transaction ID (min 8 characters).';
      leadError.hidden = false;
      return;
    }

    const payload = {
      name: document.getElementById('leadName').value.trim(),
      phone: document.getElementById('leadPhone').value.trim(),
      email: document.getElementById('leadEmail').value.trim(),
      footageLink: document.getElementById('leadFootage').value.trim(),
      brief: document.getElementById('leadBrief').value.trim(),
      company_website: document.getElementById('leadHoneypot').value,
      mathA,
      mathB,
      mathAnswer: document.getElementById('leadMath').value.trim(),
      utr,
      paidConfirmed: leadPaidCheck.checked,
      plan: currentQuoteText.plan,
      reels: currentQuoteText.reels,
      total: currentQuoteText.total,
      urgent: currentQuoteText.urgent
    };

    leadSubmitBtn.disabled = true;
    leadSubmitBtn.textContent = 'Verifying...';

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Please check your details and try again.');
      }
      const whatsappRedirectBtn = document.getElementById('whatsappRedirectBtn');
      if (whatsappRedirectBtn && data.whatsappUrl) {
        whatsappRedirectBtn.href = data.whatsappUrl;
      }
      leadForm.hidden = true;
      leadUnlocked.hidden = false;
      if (data.whatsappUrl) {
        setTimeout(() => {
          window.location.href = data.whatsappUrl;
        }, 500);
      }
    } catch (err) {
      leadError.textContent = err.message;
      leadError.hidden = false;
    } finally {
      syncLeadSubmitGate();
    }
  });
}

[quotePlan, quoteQty, quoteRevisions, quoteUrgent].forEach((el) => {
  el.addEventListener('input', updateQuote);
  el.addEventListener('change', updateQuote);
});

function selectPlanAndScroll(planKey, sourceEl = null) {
  quotePlan.value = planKey;
  updateQuote();
  openBookingModal(sourceEl);
}

document.querySelectorAll('[data-select-tier]').forEach((btn) => {
  btn.addEventListener('click', () => selectPlanAndScroll(btn.dataset.selectTier, btn));
});

document.querySelectorAll('[data-select-package]').forEach((btn) => {
  btn.addEventListener('click', () => selectPlanAndScroll(btn.dataset.selectPackage, btn));
});

modalBookBtn.addEventListener('click', () => {
  const tier = modalBookBtn.dataset.tier || 'standard';
  closeModal();
  selectPlanAndScroll(tier, modalBookBtn);
});

function clearFisheyeVars(el) {
  if (!el) return;
  el.style.removeProperty('--fish-scale');
  el.style.removeProperty('--fish-x');
  el.style.removeProperty('--fish-y');
  el.style.removeProperty('--fish-z');
}

function attachFisheyeDock(container, itemSelector, options = {}) {
  if (!container || !window.matchMedia('(hover: hover)').matches) return;
  const {
    axis = 'x',
    scrollAware = false,
    maxScale = 1.12,
    maxLift = 5,
    maxPush = 6,
    radius = 200
  } = options;

  let rafId = null;
  let pointerClientX = null;
  let pointerClientY = null;

  const reset = () => {
    container.classList.remove('is-dock-tracking');
    container.querySelectorAll(itemSelector).forEach(clearFisheyeVars);
  };

  const update = () => {
    rafId = null;
    if (pointerClientX === null || window.innerWidth <= 640) {
      reset();
      return;
    }
    const items = Array.from(container.querySelectorAll(itemSelector));
    if (!items.length) return;
    const containerRect = container.getBoundingClientRect();
    container.classList.add('is-dock-tracking');

    items.forEach((item) => {
      if (item.disabled || item.offsetParent === null) {
        clearFisheyeVars(item);
        return;
      }
      const rect = item.getBoundingClientRect();
      // Compensate for current transform offset using resting offsetWidth/offsetLeft when scrollAware
      const centerX = scrollAware
        ? containerRect.left + (item.offsetLeft - container.scrollLeft) + item.offsetWidth / 2
        : rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = centerX - pointerClientX;
      const dy = centerY - pointerClientY;
      const dist = axis === 'y'
        ? Math.abs(dy)
        : axis === 'xy'
          ? Math.hypot(dx, dy)
          : Math.abs(dx);
      const norm = Math.min(1, dist / radius);
      const influence = 0.5 * (Math.cos(norm * Math.PI) + 1);

      const scale = 1 + influence * (maxScale - 1);
      const liftY = -(influence * maxLift);
      const pushX = (axis === 'y' || norm < 0.08) ? 0 : Math.sign(dx) * Math.sin(norm * Math.PI) * maxPush;
      const z = influence > 0.6 ? 5 : influence > 0.2 ? 3 : 1;

      item.style.setProperty('--fish-scale', scale.toFixed(4));
      item.style.setProperty('--fish-y', `${liftY.toFixed(2)}px`);
      item.style.setProperty('--fish-x', `${pushX.toFixed(2)}px`);
      item.style.setProperty('--fish-z', String(z));
    });
  };

  container.addEventListener('mousemove', (e) => {
    pointerClientX = e.clientX;
    pointerClientY = e.clientY;
    if (!rafId) rafId = requestAnimationFrame(update);
  });

  if (scrollAware) {
    container.addEventListener('scroll', () => {
      if (pointerClientX !== null && !rafId) rafId = requestAnimationFrame(update);
    });
  }

  container.addEventListener('mouseleave', () => {
    pointerClientX = null;
    pointerClientY = null;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    reset();
  });

  container.addEventListener('click', (e) => {
    const clicked = e.target.closest(itemSelector);
    if (clicked) clearFisheyeVars(clicked);
  });
}

function attachSingleFisheye(el, options = {}) {
  if (!el || !window.matchMedia('(hover: hover)').matches) return;
  const { maxScale = 1.09, liftY = 4, pullStrength = 0.08 } = options;

  el.addEventListener('mousemove', (e) => {
    if (el.disabled || window.innerWidth <= 640) {
      clearFisheyeVars(el);
      return;
    }
    const rect = el.getBoundingClientRect();
    const ox = (e.clientX - (rect.left + rect.width / 2)) * pullStrength;
    const oy = (e.clientY - (rect.top + rect.height / 2)) * pullStrength - liftY;
    el.style.setProperty('--fish-scale', String(maxScale));
    el.style.setProperty('--fish-x', `${ox.toFixed(2)}px`);
    el.style.setProperty('--fish-y', `${oy.toFixed(2)}px`);
    el.style.setProperty('--fish-z', '4');
  });

  el.addEventListener('mouseleave', () => clearFisheyeVars(el));
}

function initAllFisheyeEffects() {
  attachFisheyeDock(document.querySelector('.nav-links'), 'a', {
    maxScale: 1.18, maxLift: 5, maxPush: 6, radius: 190
  });
  attachFisheyeDock(document.querySelector('.navbar__actions'), '.btn', {
    maxScale: 1.13, maxLift: 5, maxPush: 7, radius: 220
  });
  attachFisheyeDock(document.querySelector('.hero__cta'), '.btn', {
    maxScale: 1.11, maxLift: 6, maxPush: 7, radius: 230
  });
  document.querySelectorAll('.rate-card__actions').forEach((group) => {
    attachFisheyeDock(group, '.btn', {
      axis: 'y', maxScale: 1.045, maxLift: 3, maxPush: 0, radius: 140
    });
  });
  attachFisheyeDock(document.querySelector('.footer__links'), 'a', {
    maxScale: 1.18, maxLift: 5, maxPush: 7, radius: 220
  });
  attachFisheyeDock(upNextQueue, '.upnext-item', {
    scrollAware: true, maxScale: 1.08, maxLift: 6, maxPush: 7, radius: 230
  });
  attachFisheyeDock(document.querySelector('.modal__cta'), '.btn, a, button', {
    maxScale: 1.11, maxLift: 5, maxPush: 6, radius: 190
  });
  attachFisheyeDock(document.querySelector('.scanner-box__actions'), 'a, button', {
    maxScale: 1.12, maxLift: 4, maxPush: 5, radius: 160
  });

  // Standalone clickable controls with magnetic fisheye pop
  attachSingleFisheye(document.querySelector('.brand'), { maxScale: 1.07, liftY: 3, pullStrength: 0.06 });
  attachSingleFisheye(spotlightCard, { maxScale: 1.035, liftY: 6, pullStrength: 0.03 });
  attachSingleFisheye(revealBookingFormBtn, { maxScale: 1.04, liftY: 4, pullStrength: 0.04 });
  attachSingleFisheye(folderStageMinimize, { maxScale: 1.28, liftY: 2, pullStrength: 0.14 });
  attachSingleFisheye(stagePrev, { maxScale: 1.2, liftY: 0, pullStrength: 0.12 });
  attachSingleFisheye(stageNext, { maxScale: 1.2, liftY: 0, pullStrength: 0.12 });
  attachSingleFisheye(modalClose, { maxScale: 1.22, liftY: 2, pullStrength: 0.12 });
  attachSingleFisheye(bookingModalClose, { maxScale: 1.22, liftY: 2, pullStrength: 0.12 });
  attachSingleFisheye(leadSubmitBtn, { maxScale: 1.04, liftY: 4, pullStrength: 0.04 });
  attachSingleFisheye(document.getElementById('whatsappRedirectBtn'), { maxScale: 1.04, liftY: 4, pullStrength: 0.04 });

  document.querySelectorAll('.section-header .btn, [data-select-package]').forEach((el) => {
    attachSingleFisheye(el, { maxScale: 1.1, liftY: 5, pullStrength: 0.07 });
  });
}

// Initialize
renderVideos('all');
updateQuote();
initAllFisheyeEffects();
