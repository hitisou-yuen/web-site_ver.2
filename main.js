/**
 * 七宗遊園 (Hichiso Yuen) - Front-End Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    renderGlobalComponents(); 
    initHamburgerMenu();      
    initModalLogic();         // シンプル予約モーダルの開閉
    initSimpleReservation();  // シンプル予約のLINE送信ロジック
    initScrollAnimation();    
    initFishingTabs();        
    initStickyButtonToggle(); 
    initDogrunMosaic();
    initCarousel();
    initWeatherWidget();
    initBusinessStatus();
    initSeasonalDisplay();
    initNotices();
    setInterval(() => {
        initBusinessStatus();
        initSeasonalDisplay();
        initNotices();
    }, 60000);
  });
  
  function renderGlobalComponents() {
    const headerHTML = `
        <header class="global-header">
            <div class="header-inner">
                <h1 class="header-logo font-mincho">
                    <a href="index.html">七宗遊園
                    <div class="header-logo-image">
                        <img src="images/logo2.png" alt="七宗遊園" loading="lazy">
                    </div>
                    </a>
                </h1>
                <div class="header-actions">
                    <button class="hamburger-btn" id="hamburger-btn" aria-label="メニューを開閉する">
                        <span class="hamburger-line"></span>
                        <span class="hamburger-line"></span>
                        <span class="hamburger-line"></span>
                    </button>
                </div>
            </div>
            
            <nav class="global-nav" id="global-nav">
                <ul class="nav-list font-mincho">
                    <li><a href="index">トップページ</a></li>
                    <li><a href="fishing">釣り堀案内</a></li>
                    <li><a href="restaurant">レストラン</a></li>
                    <li><a href="bbq">BBQ（プレミアム）</a></li>
                    <li><a href="dogrun">ドッグラン</a></li>
                    <li><a href="story">こだわりとストーリー</a></li>
                    <li><a href="access">アクセス</a></li>
                </ul>
            </nav>
        </header>
    `;
  
    const footerHTML = `
        <footer class="global-footer">
            <div class="footer-inner">
                <h2 class="footer-logo font-mincho">七宗遊園</h2>
                <div class="footer-info">
                    <p>〒509-0511<br>岐阜県加茂郡七宗町神渕4183-4</p>
                    <p class="footer-tel">TEL: <a href="tel:0574461128">0574-46-1128</a></p>
                    <p>営業時間: 10:00 ～ 15:00<br>
                        WEB予約来店最終14:00／ドッグラン9:00〜16:00（最終受付15:00）<br>
                        定休日: 3〜7月・9〜11月は第2・第4火曜、8月は毎日営業、12〜2月は毎週火・水曜。12/31〜1/3休業。祝日の定休日は営業し翌暦日休業（追加振替なし）。</p>
                </div>
                <div class="footer-link">
                    <a href="access.html" class="btn-access">アクセスを見る</a>
                </div>
                <p class="footer-copyright">&copy; Hichiso Yuen All Rights Reserved.</p>
            </div>
        </footer>
    `;
  
    const headerContainer = document.getElementById('header-container');
    const footerContainer = document.getElementById('footer-container');
  
    if (headerContainer) headerContainer.innerHTML = headerHTML;
    if (footerContainer) footerContainer.innerHTML = footerHTML;
  
    if (!document.getElementById('reservation-modal')) {
        const tmr = japanDate(); tmr.setUTCDate(tmr.getUTCDate() + 1);
        const yyyy = tmr.getUTCFullYear(); const mm = String(tmr.getUTCMonth() + 1).padStart(2, '0'); const dd = String(tmr.getUTCDate()).padStart(2, '0');
        const minDate = `${yyyy}-${mm}-${dd}`;

        const modalHTML = `
            <div id="reservation-modal" class="modal" aria-hidden="true">
                <div class="modal-overlay" data-modal-close></div>
                <div class="modal-content" style="background:#FDFBF7;">
                    <button class="modal-close-btn" data-modal-close aria-label="閉じる">×</button>
                    <h3 class="font-mincho modal-title" style="margin-bottom: 24px; font-size:1.4rem; border-bottom:1px solid #ccc; padding-bottom:12px;">WEBご予約</h3>
                    
                    <div class="simple-reservation-form">
                        <label style="font-size:0.9rem; font-weight:bold; color:var(--color-main); display:block; margin-bottom:4px;">ご希望のプラン</label>
                        <select id="res-plan" style="height:50px; width:100%; max-width:100%; min-width:0; padding:0 12px; margin-bottom:16px; border:1px solid #ccc; border-radius:4px; font-size:1rem; box-sizing: border-box;">
                            <option value="釣り堀・お食事">釣り堀・お食事（店内・持ち帰り）</option>
                            <option value="レストラン">レストラン（お食事のみ）</option>
                            <option value="手ぶらBBQ">手ぶらBBQ（1日3組限定・1月/2月休止）</option>
                        </select>

                        <div id="bbq-plan-options" style="display:none; margin-bottom:16px;">
                            <label style="font-size:0.9rem; font-weight:bold; color:var(--color-main); display:block; margin-bottom:4px;">BBQプラン <span style="color:#D96D2B;">*</span></label>
                            <select id="res-bbq-plan" style="height:50px; width:100%; max-width:100%; min-width:0; padding:0 12px; border:1px solid #ccc; border-radius:4px; font-size:1rem; box-sizing: border-box;">
                                <option value="" disabled selected>プランを選択してください</option>
                                <option value="スタンダード（3,000円）">スタンダード（3,000円）</option>
                                <option value="ボリューム（4,000円）">ボリューム（4,000円）</option>
                                <option value="プレミアム（5,000円）">プレミアム（5,000円）</option>
                            </select>
                        </div>

                        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap:16px; margin-bottom:16px;">
                            <div style="min-width: 0;">
                                <label style="font-size:0.9rem; font-weight:bold; color:var(--color-main); display:block; margin-bottom:4px;">ご希望日 <span style="color:#D96D2B;">*</span></label>
                                <input type="date" id="res-date" min="${minDate}" style="height:50px; width:100%; max-width:100%; min-width:0; padding:0 12px; border:1px solid #ccc; border-radius:4px; font-size:1rem; box-sizing: border-box; appearance:none;">
                            </div>
                            <div style="min-width: 0;">
                                <label style="font-size:0.9rem; font-weight:bold; color:var(--color-main); display:block; margin-bottom:4px;">ご希望時間 <span style="color:#D96D2B;">*</span></label>
                                <select id="res-time" style="height:50px; width:100%; max-width:100%; min-width:0; padding:0 12px; border:1px solid #ccc; border-radius:4px; font-size:1rem; box-sizing: border-box;">
                                    <option value="" disabled selected>時間を選択</option>
                                    <option value="10:00">10:00</option>
                                    <option value="10:30">10:30</option>
                                    <option value="11:00">11:00</option>
                                    <option value="11:30">11:30</option>
                                    <option value="12:00">12:00</option>
                                    <option value="12:30">12:30</option>
                                    <option value="13:00">13:00</option>
                                    <option value="13:30">13:30</option>
                                    <option value="14:00">14:00</option>
                                </select>
                            </div>
                        </div>

                        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap:16px; margin-bottom:16px;">
                            <div style="min-width: 0;">
                                <label style="font-size:0.9rem; font-weight:bold; color:var(--color-main); display:block; margin-bottom:4px;">大人（中学生以上）</label>
                                <input type="number" id="res-adult" min="0" value="2" style="height:50px; width:100%; max-width:100%; min-width:0; padding:0 12px; border:1px solid #ccc; border-radius:4px; font-size:1rem; box-sizing: border-box;">
                            </div>
                            <div style="min-width: 0;">
                                <label style="font-size:0.9rem; font-weight:bold; color:var(--color-main); display:block; margin-bottom:4px;">子ども（1歳〜小学生）</label>
                                <input type="number" id="res-child" min="0" value="0" style="height:50px; width:100%; max-width:100%; min-width:0; padding:0 12px; border:1px solid #ccc; border-radius:4px; font-size:1rem; box-sizing: border-box;">
                            </div>
                        </div>
                        
                        <label for="res-infant">乳児（1歳未満・0歳）</label>
                        <input type="number" id="res-infant" min="0" step="1" value="0" style="width:100%;height:50px;margin-bottom:16px;">
                        <p id="res-order-note"></p>
                        <label for="res-notes">その他・要望（任意）</label>
                        <textarea id="res-notes" rows="3" style="width:100%;box-sizing:border-box;margin-bottom:16px;"></textarea>
                        <p>WEB予約は日本時間の翌日から30日先まで。当日予約はお電話ください。</p>
                        <p>送信時点では予約未確定です。店舗からの返信で確定します。</p>
                        <div id="dog-count-grid" style="display:none; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap:16px; margin-bottom:16px;">
                            <div style="min-width: 0;">
                                <label style="font-size:0.9rem; font-weight:bold; color:var(--color-main); display:block; margin-bottom:4px;">わんちゃんの頭数</label>
                                <input type="number" id="res-dog" min="0" value="0" style="height:50px; width:100%; max-width:100%; min-width:0; padding:0 12px; border:1px solid #ccc; border-radius:4px; font-size:1rem; box-sizing: border-box;">
                            </div>
                        </div>

                        <label style="font-size:0.9rem; font-weight:bold; color:var(--color-main); display:block; margin-bottom:4px;">代表者名 <span style="color:#D96D2B;">*</span></label>
                        <input type="text" id="res-name" placeholder="山田 太郎" style="height:50px; width:100%; max-width:100%; min-width:0; padding:0 12px; margin-bottom:16px; border:1px solid #ccc; border-radius:4px; font-size:1rem; box-sizing: border-box;">
                        
                        <label style="font-size:0.9rem; font-weight:bold; color:var(--color-main); display:block; margin-bottom:4px;">電話番号 <span style="color:#D96D2B;">*</span></label>
                        <input type="tel" id="res-phone" placeholder="09012345678" style="height:50px; width:100%; max-width:100%; min-width:0; padding:0 12px; margin-bottom:24px; border:1px solid #ccc; border-radius:4px; font-size:1rem; box-sizing: border-box;">

                        <div style="background:#FDFBF7; padding:16px; border-radius:8px; margin-bottom:24px; border:1px solid #D8D2C4;">
                            <details style="margin-bottom:16px; font-size:0.85rem;">
                                <summary style="cursor:pointer; color:var(--color-main); font-weight:bold; outline:none; display: flex; align-items: flex-start; gap: 8px;">
                                    <span style="font-size:1.2rem; color:var(--color-accent); line-height: 1.2; flex-shrink: 0;">▼</span> 
                                    <span style="line-height: 1.4;">キャンセルポリシー（タップして確認）</span>
                                </summary>
                                <div style="padding-top:12px; color:#555; line-height:1.6; border-top:1px dashed #ccc; margin-top:12px;">
                                    ・ご予約の変更・キャンセルは<strong>前日の15:00まで</strong>にお願いいたします。<br>
                                    <span id="res-bbq-policy" hidden>・BBQは前日15:00まで無料、それを過ぎるとキャンセル料100%です。<br></span>
                                    ・悪天候等で施設が休業となる場合は、キャンセル料は発生いたしません。<br>
                                    <small style="color:#A0522D; display:block; margin-top:8px;">※当日のご予約はお電話にて承ります。</small>
                                </div>
                            </details>
                            <label style="display:flex; align-items:flex-start; gap:10px; font-size:0.95rem; line-height:1.4; cursor:pointer;">
                                <input type="checkbox" id="res-policy" style="width: 20px; height: 20px; margin-top: 2px; flex-shrink: 0; accent-color: var(--color-main);">
                                <span style="font-weight:bold; color:#333;">キャンセルポリシーを確認し、同意します</span>
                            </label>
                        </div>

                        <button id="res-submit-btn" style="width:100%; max-width:100%; background:var(--color-accent); color:#fff; border:none; padding:16px; font-size:1.1rem; font-weight:bold; border-radius:50px; cursor:pointer; box-sizing: border-box; margin-bottom: 20px;">LINEで予約リクエストを送信する</button>
                        <p id="res-error" style="color:#D96D2B; font-size:0.85rem; text-align:center; margin-top:12px; display:none;"></p>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
}
  
  function initHamburgerMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const globalNav = document.getElementById('global-nav');
    if (!hamburgerBtn || !globalNav) return;
    hamburgerBtn.addEventListener('click', function() {
        this.classList.toggle('is-active');
        globalNav.classList.toggle('is-active');
        document.body.style.overflow = this.classList.contains('is-active') ? 'hidden' : '';
    });
    globalNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.classList.remove('is-active');
            globalNav.classList.remove('is-active');
            document.body.style.overflow = '';
        });
    });
  }
  
  function initScrollAnimation() {
    const targets = document.querySelectorAll('.fade-in-target');
    if (targets.length === 0) return;
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
        });
    }, { threshold: 0 });
    targets.forEach(target => observer.observe(target));
  }
  
  function initFishingTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    if (tabBtns.length === 0) return; 
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('is-active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('is-active'));
            btn.classList.add('is-active');
            const targetContent = document.getElementById(btn.getAttribute('data-target'));
            if (targetContent) targetContent.classList.add('is-active');
        });
    });
  }
  
  function initModalLogic() {
    const modal = document.getElementById('reservation-modal');
    if (!modal) return;
    document.body.addEventListener('click', (e) => {
        if (e.target.closest('#open-reservation-btn') || e.target.closest('#header-reserve-btn') || e.target.closest('#bottom-reservation-btn') || e.target.closest('#sticky-reservation-btn')) { 
            e.preventDefault();
            
            // ★追加：モーダルを開くたびに「明日」の日付を計算し直して、カレンダーの過去日をブロック
            const dateInput = document.getElementById('res-date');
            if (dateInput) {
                const tmr = japanDate();
                tmr.setUTCDate(tmr.getUTCDate() + 1);
                const yyyy = tmr.getUTCFullYear();
                const mm = String(tmr.getUTCMonth() + 1).padStart(2, '0');
                const dd = String(tmr.getUTCDate()).padStart(2, '0');
                dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
                dateInput.max = SiteRules.addDays(SiteRules.today(), 30);
            }

            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; 
        }
        if (e.target.closest('[data-modal-close]')) {
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; 
        }
    });
  }

function initSimpleReservation() {
    const fields = {};
    ['plan', 'date', 'time', 'adult', 'child', 'infant', 'name', 'phone', 'dog', 'notes', 'policy'].forEach(key => {
        fields[key] = document.getElementById('res-' + key);
    });
    const course = document.getElementById('res-bbq-plan');
    const error = document.getElementById('res-error');
    const refresh = () => {
        const bbq = fields.plan.value === '手ぶらBBQ';
        document.getElementById('bbq-plan-options').style.display = bbq ? 'block' : 'none';
        document.getElementById('dog-count-grid').style.display = bbq ? 'grid' : 'none';
        document.getElementById('res-bbq-policy').hidden = !bbq;
        course.disabled = !bbq;
        fields.dog.disabled = !bbq;
        if (!bbq) { course.value = ''; fields.dog.value = '0'; }
        document.getElementById('res-order-note').textContent = bbq
            ? '1歳以上は全員同一コースを注文してください。1歳未満は注文不要です。'
            : fields.plan.value === 'レストラン' ? '1歳以上はセットメニュー注文必須、1歳未満は注文不要です。'
            : '店内で食事をする場合、1歳以上はセットメニュー注文必須、1歳未満は注文不要です。';
        fields.date.min = SiteRules.addDays(SiteRules.today(), 1);
        fields.date.max = SiteRules.addDays(SiteRules.today(), 30);
        const message = fields.date.value ? SiteRules.dateError(fields.plan.value, fields.date.value) : '';
        fields.date.setCustomValidity(message);
        error.textContent = message;
        error.style.display = message ? 'block' : 'none';
    };
    fields.plan.addEventListener('change', refresh);
    fields.date.addEventListener('change', refresh);
    document.getElementById('res-submit-btn').addEventListener('click', () => {
        const values = Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, field.value]));
        values.policy = fields.policy.checked;
        values.course = course.value;
        const message = SiteRules.reservationError(values);
        error.textContent = message;
        error.style.display = message ? 'block' : 'none';
        if (message) return;
        window.open('https://line.me/R/oaMessage/@543grrmg/?' + encodeURIComponent(SiteRules.message(values)), '_blank', 'noopener');
    });
    refresh();
}

  function initStickyButtonToggle() {
      const stickyContainer = document.getElementById('sticky-btn-container');
      if (!stickyContainer) return;
  
      // ▼ ボタンの文言を「WEBご予約」に変更
      stickyContainer.innerHTML = `
          <div class="sticky-btn-wrapper">
              <button id="sticky-reservation-btn" class="btn-accent sticky-reserve-btn" style="display: flex; align-items: center; gap: 8px; touch-action: manipulation; padding: 16px 24px;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                  <div class="btn-text-wrapper" style="text-align: left; line-height: 1.2;">
                      <span class="main-text" style="font-size: 1.1rem; font-weight: bold; display: block;">WEBご予約</span>
                      <span class="sub-text" style="font-size: 0.75rem; opacity: 0.9; display: block;">簡単1分！ご予約はこちら</span>
                  </div>
              </button>
          </div>
      `;
  
      const stickyBtnWrapper = stickyContainer.querySelector('.sticky-btn-wrapper');
      const bottomCta = document.querySelector('.page-bottom-cta');
      if (!stickyBtnWrapper || !bottomCta) return;
  
      const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
              if (entry.isIntersecting) stickyBtnWrapper.classList.add('is-hidden');
              else stickyBtnWrapper.classList.remove('is-hidden');
          });
      }, { threshold: 0 });
      observer.observe(bottomCta);
  }

  // ▼ ドッグラン用のランダムアルバム生成機能
// ▼ ドッグラン用のランダムアルバム（画像＋動画対応版）
function initDogrunMosaic() {
    const grid = document.getElementById('random-mosaic-grid');
    if (!grid) return; 

    // 1. 画像と動画のリストを用意する
    //   ※ 'type' で画像('img')か動画('video')かを指定します。
    const allMedia = [
        { type: 'img', src: 'images/dogrun/dog1.JPG' },
        { type: 'img', src: 'images/dogrun/dog2.JPG' },
        { type: 'img', src: 'images/dogrun/dog3.JPG' },
        { type: 'img', src: 'images/dogrun/dog4.JPG' },
        { type: 'img', src: 'images/dogrun/dog5.JPG' },
        { type: 'img', src: 'images/dogrun/dog6.JPG' },
        { type: 'img', src: 'images/dogrun/dog7.JPG' },
        { type: 'img', src: 'images/dogrun/dogrun.JPG' },
        // ▼ ここに動画（MP4やMOV）を追加！
        { type: 'video', src: 'images/dogrun/video2.MP4' },
        { type: 'video', src: 'images/dogrun/video3.MP4' },
        { type: 'video', src: 'images/dogrun/video4.MP4' },
    ];

    // 2. 6つの形（クラス名）のリスト
    const shapes = [
        'item-large', 'item-large',
        'item-tall',
        'item-wide',
        '', '' 
    ];

    // 3. 配列をシャッフルする魔法の関数
    const shuffle = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };

    // 4. メディアと形をそれぞれシャッフル！
    const shuffledMedia = shuffle([...allMedia]).slice(0, 6); // 10個から6個を選ぶ
    const shuffledShapes = shuffle([...shapes]);

    // 5. HTMLを組み立てて流し込む
    let html = '';
    for (let i = 0; i < 6; i++) {
        const shapeClass = shuffledShapes[i] ? ` ${shuffledShapes[i]}` : '';
        const media = shuffledMedia[i];
        
        let mediaHtml = '';
        // 画像か動画かでHTMLタグを切り替える
        if (media.type === 'video') {
            mediaHtml = `<video src="${media.src}" autoplay loop muted playsinline></video>`;
        } else {
            mediaHtml = `<img src="${media.src}" alt="七宗遊園の思い出" loading="lazy">`;
        }

        html += `<div class="mosaic-item${shapeClass} no-save">${mediaHtml}<div class="glass-barrier"></div></div>`;
    }

    grid.innerHTML = html;
}

// ▼ スライダー（BBQアルバム）の動作プログラム
function initCarousel() {
    const track = document.getElementById('bbq-carousel');
    if (!track) return; // BBQページ以外では何もしない

    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('bbq-next');
    const prevBtn = document.getElementById('bbq-prev');
    const dotsContainer = document.getElementById('bbq-dots');
    let currentIndex = 0;

    // 写真の枚数に合わせて、下の「ドット」を自動で作る
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('is-active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    const dots = Array.from(dotsContainer.children);

    // スライドを動かす処理
    function updateSlider() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach(dot => dot.classList.remove('is-active'));
        dots[currentIndex].classList.add('is-active');
    }

    function goToSlide(index) {
        currentIndex = index;
        updateSlider();
        resetInterval(); // 手動で動かしたら自動再生タイマーをリセット
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
        updateSlider();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
        updateSlider();
        resetInterval();
    });

    // 4秒ごとに自動で次の写真に進む
    let autoPlay = setInterval(() => {
        currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
        updateSlider();
    }, 4000);

    function resetInterval() {
        clearInterval(autoPlay);
        autoPlay = setInterval(() => {
            currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
            updateSlider();
        }, 4000);
    }
    
    // スマホの「指スワイプ」対応
    let startX = 0;
    let endX = 0;
    
    track.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].screenX;
    }, {passive: true});
    
    track.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].screenX;
        if (startX - endX > 40) { // 左にスワイプ（次へ）
            currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
            updateSlider();
            resetInterval();
        } else if (endX - startX > 40) { // 右にスワイプ（前へ）
            currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
            updateSlider();
            resetInterval();
        }
    }, {passive: true});
}

// ▼ 七宗遊園の天気予報（現在・24時間・1週間）とメッセージを自動取得
// ▼ 七宗遊園の天気予報（現在・営業時間・1週間）を自動取得
async function initWeatherWidget() {
    const weatherContainer = document.getElementById('weather-container');
    if (!weatherContainer) return; 

    const lat = 35.54;
    const lon = 137.12;
    
    // APIのURL（変更なし）
    const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=Asia%2FTokyo`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('天気の取得に失敗');
        const data = await response.json();
        
        // --- 1. 天気コードを絵文字とテキストに変換する辞書 ---
        const getIcon = (code) => {
            const map = {
                0: { t: "快晴", i: "☀️" }, 1: { t: "晴れ", i: "🌤️" }, 2: { t: "一部曇り", i: "⛅" },
                3: { t: "曇り", i: "☁️" }, 45: { t: "霧", i: "🌫️" }, 48: { t: "霧氷", i: "🌫️" },
                51: { t: "小雨", i: "🌧️" }, 53: { t: "雨", i: "🌧️" }, 55: { t: "大雨", i: "🌧️" },
                61: { t: "小雨", i: "☔" }, 63: { t: "雨", i: "☔" }, 65: { t: "大雨", i: "☔" },
                71: { t: "小雪", i: "⛄" }, 73: { t: "雪", i: "⛄" }, 75: { t: "大雪", i: "⛄" },
                95: { t: "雷雨", i: "⚡" }
            };
            return map[code] || { t: "晴時々曇", i: "⛅" };
        };

        const now = japanDate();
        const currentHour = now.getUTCHours();
        
        // --- ★変更点：営業時間内かどうかでメッセージ表示を切り替える ---
        // 9:00〜16:59（17:00前）までは営業時間内とみなす
        const isBusinessHours = (currentHour >= BusinessSettings.openHour && currentHour < BusinessSettings.closeHour && !isClosedDate(dateKey(now)) && !BusinessSettings.emergencyClose);

        // --- 2. 現在の天気を作成 ---
        const current = data.current_weather;
        const currInfo = getIcon(current.weathercode);
        const todayMax = Math.round(data.daily.temperature_2m_max[0]);
        const todayMin = Math.round(data.daily.temperature_2m_min[0]);
        
        let html = `
            <div class="weather-current step-animation" style="flex-direction: column; gap: 12px;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 20px;">
                    <div class="w-icon">${currInfo.i}</div>
                    <div>
                        <div class="w-desc">${currInfo.t} <span style="font-size:0.9rem; font-weight:normal; color:#666;">(${Math.round(current.temperature)}°C)</span></div>
                        <div class="w-temps"><span class="t-max">最高 ${todayMax}°C</span> <span class="t-min">最低 ${todayMin}°C</span></div>
                    </div>
                </div>
        `;

        // 営業時間内のみメッセージを表示（getMessages関数は削除し、表示処理自体を条件分岐化）
        if (isBusinessHours) {
            html += `
                <div style="background-color: #FFF9F0; color: var(--color-accent); font-weight: bold; padding: 12px 16px; border-radius: 8px; font-size: 0.95rem; width: 100%;">
                    大自然の中で思いっきりリフレッシュ！🌲
                </div>
            `;
        }
        
        html += `</div>`; // .weather-currentを閉じる

        // --- 3. 1時間ごとの天気（★変更点：9:00〜17:00を表示、17時過ぎたら明日のデータにする） ---
        // 17時以降なら翌日、そうでなければ今日の日付文字列を作る
        const targetDate = japanDate();
        if (!isBusinessHours && currentHour >= BusinessSettings.closeHour) {
            targetDate.setUTCDate(targetDate.getUTCDate() + 1);
        }
        
        // ★修正：世界標準時の時差バグを防ぐため、日本時間のまま文字列を作る
        const yyyy = targetDate.getUTCFullYear();
        const mm = String(targetDate.getUTCMonth() + 1).padStart(2, '0');
        const dd = String(targetDate.getUTCDate()).padStart(2, '0');
        const targetDateStr = `${yyyy}-${mm}-${dd}`;

        const hourlyTitle = (currentHour >= BusinessSettings.closeHour) ? "🕒 明日の天気 (10:00-15:00)" : "🕒 今日の天気 (10:00-15:00)";

        html += `<div class="weather-hourly-wrap step-animation" style="animation-delay: 0.1s;">
                    <div class="weather-sub-title">${hourlyTitle}</div>
                    <div class="weather-hourly-scroll">`;
        
        // 取得したデータから、「ターゲット日」かつ「9時〜17時」のデータを抽出して表示
        for (let i = 0; i < data.hourly.time.length; i++) {
            const timeData = data.hourly.time[i]; // 例: "2024-05-01T14:00"
            const dataDateStr = timeData.substring(0, 10);
            const hourStr = timeData.substring(11, 13);
            const hourNum = parseInt(hourStr, 10);

            if (dataDateStr === targetDateStr && hourNum >= 10 && hourNum <= 15) {
                const temp = Math.round(data.hourly.temperature_2m[i]);
                const icon = getIcon(data.hourly.weathercode[i]).i;
                html += `
                    <div class="hourly-item">
                        <span class="hourly-time">${hourStr}:00</span>
                        <span class="hourly-icon">${icon}</span>
                        <span class="hourly-temp">${temp}°C</span>
                    </div>`;
            }
        }
        html += `</div></div>`;

        // --- 4. 1週間の天気を作成（変更なし） ---
        const days = ["日", "月", "火", "水", "木", "金", "土"];
        html += `<div class="weather-hourly-wrap step-animation" style="animation-delay: 0.2s; margin-bottom: 0;">
                    <div class="weather-sub-title">📅 週間予報</div>
                    <div class="weather-daily-list">`;
        
        for (let i = 0; i < 7; i++) {
            const dateObj = new Date(data.daily.time[i]);
            const dateStr = `${dateObj.getMonth() + 1}/${dateObj.getDate()}(${days[dateObj.getDay()]})`;
            const displayDate = (i === 0) ? "今日" : (i === 1) ? "明日" : dateStr;
            
            const max = Math.round(data.daily.temperature_2m_max[i]);
            const min = Math.round(data.daily.temperature_2m_min[i]);
            const icon = getIcon(data.daily.weathercode[i]).i;
            
            html += `
                <div class="daily-item">
                    <div class="daily-date">${displayDate}</div>
                    <div class="daily-icon">${icon}</div>
                    <div class="daily-temps">
                        <span class="t-max">${max}°</span> / <span class="t-min">${min}°</span>
                    </div>
                </div>`;
        }
        html += `</div></div>`;

        weatherContainer.classList.remove('weather-loading');
        weatherContainer.innerHTML = html;

    } catch (error) {
        console.error("Weather Fetch Error:", error);
        weatherContainer.classList.remove('weather-loading');
        weatherContainer.innerHTML = `<p class="weather-error">現在、お天気データを取得できません。<br>外の空気を吸って確かめてみましょう！🌲</p>`;
    }
}

const BusinessSettings = { openHour: 10, closeHour: 15, emergencyClose: false };
function japanDate(now = new Date()) { return new Date(now.getTime() + 32400000); }
function dateKey(date) { return date.toISOString().slice(0, 10); }
function isClosedDate(date) { return SiteRules.business(date).state !== 'open'; }
function reservationDateError(plan, date) { return SiteRules.dateError(plan, date); }
function initSeasonalDisplay() {
    const month = japanDate().getUTCMonth() + 1;
    document.querySelectorAll('[data-ayu-season]').forEach(element => {
        element.hidden = month !== 7 && month !== 8;
        element.style.display = element.hidden ? 'none' : '';
    });
    document.querySelectorAll('[data-bbq-winter]').forEach(element => { element.hidden = month !== 1 && month !== 2; });
}
function initNotices() {
    document.getElementById('site-notices')?.remove();
    const today = SiteRules.today();
    const home = /\/(?:index(?:\.html)?)?$/.test(location.pathname);
    const notices = SiteRules.activeNotices(today, home);
    Object.entries(SiteConfig.exceptions).forEach(([date, exception]) => {
        if (SiteRules.validDate(date) && date >= today && exception.state === 'closed') {
            notices.push({ title: date + ' 臨時休業', body: exception.reason || '臨時休業いたします。' });
        }
    });
    if (!notices.length) return;
    const container = document.createElement('section');
    container.id = 'site-notices';
    container.className = 'site-notices';
    container.setAttribute('aria-label', 'お知らせ');
    notices.forEach(notice => {
        const item = document.createElement('article');
        const title = document.createElement('h2');
        const body = document.createElement('p');
        title.textContent = notice.title;
        body.textContent = notice.body;
        item.append(title, body);
        const href = SiteRules.safeLink(notice.link);
        if (href) {
            const link = document.createElement('a');
            link.href = href;
            link.textContent = '詳しく見る';
            item.append(link);
        }
        container.append(item);
    });
    document.getElementById('header-container').after(container);
}
// ▼ 営業ステータスを自動判定して表示する機能（手動リスト対応版）
function initBusinessStatus() {
    const container = document.getElementById('business-status-container');
    if (!container) return;

    const now = japanDate();
    const currentHour = now.getUTCHours();
    const currentMinutes = now.getUTCMinutes(); 
    const timeFloat = currentHour + (currentMinutes / 60); 
    
    // 今日の日付を文字列にする（例："2026-05-15"）
    const todayStr = dateKey(now);

    let isOpen = false;
    let statusMessage = "";

    // 1. 強制休業ボタンのチェック
    if (BusinessSettings.emergencyClose) {
        statusMessage = "本日は臨時休業です";
    } 
    // 2. 今日の日付が「定休日リスト」に入っているかチェック
    else if (isClosedDate(todayStr)) {
        statusMessage = SiteRules.business(todayStr).reason;
    } 
    // 3. 営業時間前のチェック
    else if (currentHour < BusinessSettings.openHour) {
        statusMessage = `本日の営業時間は${BusinessSettings.openHour}:00からです`;
    } 
    // 4. 営業時間終了のチェック
    else if (currentHour >= BusinessSettings.closeHour) {
        statusMessage = "本日の営業は終了しました";
    } 
    // 5. 営業中の表示
    else {
        isOpen = true;
        if (timeFloat > 14) {
            statusMessage = "本日のWEB予約来店最終時刻（14:00）を過ぎました";
        } else {
            statusMessage = "ただいま営業中！";
        }
    }

    // 表示を反映
    container.innerHTML = `
        <div class="status-badge ${isOpen ? 'status-open' : 'status-closed'}">
            <div class="status-dot"></div>
            <span></span>
        </div>
    `;
    container.querySelector('span').textContent = statusMessage;
}
