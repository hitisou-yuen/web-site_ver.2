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
    initSectionNav();
    initBusinessCalendar();
    initPhoneGuidance();
    initShareCard();
    initUrlReserveParam();
    setInterval(() => {
        initBusinessStatus();
        initSeasonalDisplay();
        initNotices();
        initPhoneGuidance();
    }, 60000);
  });
  
  function renderGlobalComponents() {
    const path = (location.pathname || '/').replace(/\/index(?:\.html)?$/, '/').replace(/\.html$/, '');
    const navItems = [
        { href: '/', label: 'トップページ', icon: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>' },
        { href: '/fishing', label: '釣り堀案内', icon: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z"/><circle cx="15" cy="12" r="1.5" fill="currentColor"/>' },
        { href: '/restaurant', label: 'レストラン', icon: '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M16 3v18M16 3c2.5 0 4 2 4 5s-1.5 5-4 5"/>' },
        { href: '/bbq', label: '手ぶらBBQ', icon: '<path d="M12 3c2 3 4 5 4 8a4 4 0 1 1-8 0c0-3 2-5 4-8z"/><path d="M5 19h14"/>' },
        { href: '/dogrun', label: 'ドッグラン', icon: '<circle cx="8" cy="9" r="1.8"/><circle cx="16" cy="9" r="1.8"/><circle cx="5.5" cy="13.5" r="1.6"/><circle cx="18.5" cy="13.5" r="1.6"/><path d="M8.5 17.5c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5c0 1.4-1.2 2-3.5 2s-3.5-.6-3.5-2z"/>' },
        { href: '/story', label: 'こだわりとストーリー', icon: '<path d="M12 20c4-3 7-7 7-11a4 4 0 0 0-7-2.6A4 4 0 0 0 5 9c0 4 3 8 7 11z"/>' },
        { href: '/access', label: 'アクセス・基本情報', icon: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.2"/>' }
    ];
    const navLinksHTML = navItems.map(item => {
        const isCurrent = (item.href === '/' && (path === '' || path === '/')) || (item.href !== '/' && path.endsWith(item.href));
        return `<li><a href="${item.href}" class="${isCurrent ? 'is-current' : ''}">
            <span class="nav-item-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${item.icon}</svg></span>
            <span class="nav-item-label">${item.label}</span>
            <svg class="nav-item-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </a></li>`;
    }).join('');

    const headerHTML = `
        <header class="global-header" id="global-header">
            <div class="header-inner">
                <h1 class="header-logo font-mincho">
                    <a href="/" aria-label="七宗遊園 トップページ">
                        <span class="header-logo-image">
                            <img src="images/logo2.png" alt="七宗遊園">
                        </span>
                    </a>
                </h1>
                <div class="header-actions">
                    <button type="button" id="header-reserve-btn" class="header-quick-reserve">WEB予約</button>
                    <button type="button" class="hamburger-btn" id="hamburger-btn" aria-label="メニューを開閉する" aria-expanded="false">
                        <span class="hamburger-line"></span>
                        <span class="hamburger-line"></span>
                        <span class="hamburger-line"></span>
                    </button>
                </div>
            </div>
            
            <div class="nav-overlay" id="nav-overlay"></div>
            <nav class="global-nav" id="global-nav" aria-label="メインメニュー">
                <div class="nav-drawer-head">
                    <span class="nav-drawer-kicker">MENU</span>
                    <span class="nav-drawer-title">七宗遊園</span>
                </div>
                <ul class="nav-list font-mincho">
                    ${navLinksHTML}
                </ul>
                <div class="nav-drawer-cta">
                    <button type="button" class="nav-cta-reserve" data-open-reserve-from-nav>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        <span>WEBご予約（簡単1分）</span>
                    </button>
                    <a href="tel:0574461128" class="nav-cta-tel">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.6 2.81.72A2 2 0 0 1 22 16.92z"/></svg>
                        <span>当日予約・お電話：0574-46-1128</span>
                    </a>
                </div>
            </nav>
        </header>
    `;
  
    const footerHTML = `
        <footer class="global-footer">
            <div class="footer-inner">
                <h2 class="footer-logo font-mincho">七宗遊園</h2>
                <div class="footer-card">
                    <p class="footer-address">〒509-0511 岐阜県加茂郡七宗町神渕4183-4</p>
                    <p class="footer-tel"><a href="tel:0574461128">0574-46-1128</a></p>
                    <p id="footer-phone-guide" class="footer-phone-guide" aria-live="polite"></p>
                    <p class="footer-hours">営業時間: 10:00 ～ 15:00（WEB予約来店最終14:00）<br>
                        ドッグラン: 9:00〜16:00（最終受付15:00）<br>
                        定休日: 3〜6月・9〜11月は第2・第4火曜、7・8月は毎日営業、12〜2月は毎週火・水曜。12/31〜1/3休業。祝日の定休日は営業し翌暦日休業（追加振替なし）。</p>
                </div>
                <div class="footer-link">
                    <a href="/access" class="btn-access">アクセスを見る</a>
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
        const modalHTML = `
            <div id="reservation-modal" class="modal res-modal" aria-hidden="true">
                <div class="modal-overlay res-modal-overlay" data-modal-close></div>
                <div class="modal-content res-modal-content" role="dialog" aria-modal="true" aria-labelledby="res-modal-title">
                    <div class="res-modal-header">
                        <div class="res-modal-title-wrap">
                            <span class="res-modal-kicker">RESERVATION</span>
                            <h3 id="res-modal-title" class="res-modal-title">WEBご予約</h3>
                        </div>
                        <button type="button" class="modal-close-btn res-modal-close" data-modal-close aria-label="閉じる">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    </div>
                    
                    <div class="simple-reservation-form res-modal-body">
                        <div id="res-form-view">
                        <section class="res-section-card">
                            <div class="res-section-head">
                                <span class="res-step-badge">01</span>
                                <span class="res-section-title">プランを選ぶ</span>
                            </div>

                            <div class="res-field-group" data-res-field="plan">
                                <label class="res-label" for="res-plan">ご希望のプラン</label>
                                <div class="res-select-wrap">
                                    <select id="res-plan" class="res-select">
                                        <option value="釣り堀・お食事">釣り堀・お食事（店内・持ち帰り）</option>
                                        <option value="レストラン">レストラン（お食事のみ）</option>
                                        <option value="手ぶらBBQ">手ぶらBBQ（1日3組限定・1月/2月休止）</option>
                                    </select>
                                </div>
                                <p id="res-error-plan" class="res-field-error" role="alert"></p>
                            </div>

                            <div id="bbq-plan-options" class="res-field-group" data-res-field="course" style="display:none;">
                                <label class="res-label" for="res-bbq-plan">BBQコース <span class="res-required">必須</span></label>
                                <div class="res-select-wrap">
                                    <select id="res-bbq-plan" class="res-select">
                                        <option value="" disabled selected>コースを選択してください</option>
                                        <option value="スタンダード（3,000円）">スタンダード（3,000円）</option>
                                        <option value="ボリューム（4,000円）">ボリューム（4,000円）</option>
                                        <option value="プレミアム（5,000円）">プレミアム（5,000円）</option>
                                    </select>
                                </div>
                                <p id="res-error-course" class="res-field-error" role="alert"></p>
                            </div>
                        </section>

                        <section class="res-section-card">
                            <div class="res-section-head">
                                <span class="res-step-badge">02</span>
                                <span class="res-section-title">ご来店日時</span>
                            </div>

                            <div class="res-field-group" data-res-field="date">
                                <label class="res-label">ご希望日 <span class="res-required">必須</span></label>
                                <input type="hidden" id="res-date" value="">
                                <div id="res-date-display" class="res-date-display" aria-live="polite">
                                    <span class="res-date-display-text">カレンダーから選択してください</span>
                                    <svg class="res-date-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                </div>
                                <div id="res-calendar" class="res-calendar" aria-label="ご希望日カレンダー">
                                    <div class="res-cal-header">
                                        <button type="button" id="res-cal-prev" class="res-cal-nav" aria-label="前の月">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>
                                        </button>
                                        <span id="res-cal-title" class="res-cal-title"></span>
                                        <button type="button" id="res-cal-next" class="res-cal-nav" aria-label="次の月">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
                                        </button>
                                    </div>
                                    <div class="res-cal-weekdays" aria-hidden="true">
                                        <span>日</span><span>月</span><span>火</span><span>水</span><span>木</span><span>金</span><span>土</span>
                                    </div>
                                    <div id="res-cal-grid" class="res-cal-grid"></div>
                                    <div class="res-cal-legend">
                                        <span class="res-cal-legend-item"><span class="res-cal-dot is-closed"></span>定休日・休業日</span>
                                        <span class="res-cal-legend-item"><span class="res-cal-dot is-selected"></span>選択中</span>
                                        <span class="res-cal-legend-item"><span class="res-cal-dot is-outside"></span>受付期間外</span>
                                    </div>
                                </div>
                                <p id="res-error-date" class="res-field-error" role="alert"></p>
                            </div>

                            <div class="res-field-group" data-res-field="time">
                                <label class="res-label" for="res-time">ご希望時間 <span class="res-required">必須</span></label>
                                <div class="res-select-wrap">
                                    <select id="res-time" class="res-select">
                                        <option value="" disabled selected>時間を選択してください</option>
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
                                <p id="res-error-time" class="res-field-error" role="alert"></p>
                            </div>
                        </section>

                        <section class="res-section-card">
                            <div class="res-section-head">
                                <span class="res-step-badge">03</span>
                                <span class="res-section-title">ご利用人数</span>
                            </div>

                            <div class="res-field-group" data-res-field="people">
                                <div class="res-people-list">
                                    <div class="res-stepper-row">
                                        <div class="res-stepper-info">
                                            <label class="res-stepper-label" for="res-adult">大人</label>
                                            <span class="res-stepper-sub">中学生以上</span>
                                        </div>
                                        <div class="res-stepper-ctrl">
                                            <button type="button" class="res-step-btn" data-step-target="res-adult" data-step="-1" aria-label="大人を減らす">−</button>
                                            <input type="number" id="res-adult" class="res-input res-stepper-input" min="0" step="1" value="2">
                                            <button type="button" class="res-step-btn" data-step-target="res-adult" data-step="1" aria-label="大人を増やす">＋</button>
                                        </div>
                                    </div>
                                    <div class="res-stepper-row">
                                        <div class="res-stepper-info">
                                            <label class="res-stepper-label" for="res-child">子ども</label>
                                            <span class="res-stepper-sub">1歳〜小学生</span>
                                        </div>
                                        <div class="res-stepper-ctrl">
                                            <button type="button" class="res-step-btn" data-step-target="res-child" data-step="-1" aria-label="子どもを減らす">−</button>
                                            <input type="number" id="res-child" class="res-input res-stepper-input" min="0" step="1" value="0">
                                            <button type="button" class="res-step-btn" data-step-target="res-child" data-step="1" aria-label="子どもを増やす">＋</button>
                                        </div>
                                    </div>
                                    <div class="res-stepper-row">
                                        <div class="res-stepper-info">
                                            <label class="res-stepper-label" for="res-infant">乳児</label>
                                            <span class="res-stepper-sub">1歳未満・0歳</span>
                                        </div>
                                        <div class="res-stepper-ctrl">
                                            <button type="button" class="res-step-btn" data-step-target="res-infant" data-step="-1" aria-label="乳児を減らす">−</button>
                                            <input type="number" id="res-infant" class="res-input res-stepper-input" min="0" step="1" value="0">
                                            <button type="button" class="res-step-btn" data-step-target="res-infant" data-step="1" aria-label="乳児を増やす">＋</button>
                                        </div>
                                    </div>
                                </div>
                                <p id="res-error-people" class="res-field-error" role="alert"></p>
                            </div>

                            <p id="res-order-note" class="res-order-note"></p>

                            <div id="dog-count-grid" class="res-field-group" data-res-field="dog" style="display:none; margin-top: 12px;">
                                <div class="res-stepper-row">
                                    <div class="res-stepper-info">
                                        <label class="res-stepper-label" for="res-dog">わんちゃんの頭数</label>
                                        <span class="res-stepper-sub">任意（0頭可）</span>
                                    </div>
                                    <div class="res-stepper-ctrl">
                                        <button type="button" class="res-step-btn" data-step-target="res-dog" data-step="-1" aria-label="わんちゃんの頭数を減らす">−</button>
                                        <input type="number" id="res-dog" class="res-input res-stepper-input" min="0" step="1" value="0">
                                        <button type="button" class="res-step-btn" data-step-target="res-dog" data-step="1" aria-label="わんちゃんの頭数を増やす">＋</button>
                                    </div>
                                </div>
                                <p id="res-error-dog" class="res-field-error" role="alert"></p>
                            </div>
                        </section>

                        <section class="res-section-card">
                            <div class="res-section-head">
                                <span class="res-step-badge">04</span>
                                <span class="res-section-title">お客様情報・ご要望</span>
                            </div>

                            <div class="res-field-group" data-res-field="name">
                                <label class="res-label" for="res-name">代表者名 <span class="res-required">必須</span></label>
                                <input type="text" id="res-name" class="res-input" placeholder="山田 太郎" autocomplete="name">
                                <p id="res-error-name" class="res-field-error" role="alert"></p>
                            </div>

                            <div class="res-field-group" data-res-field="phone">
                                <label class="res-label" for="res-phone">電話番号 <span class="res-required">必須</span></label>
                                <input type="tel" id="res-phone" class="res-input" placeholder="09012345678" autocomplete="tel">
                                <p id="res-error-phone" class="res-field-error" role="alert"></p>
                            </div>

                            <div class="res-field-group" data-res-field="notes">
                                <label class="res-label" for="res-notes">その他・要望 <span class="res-optional">任意</span></label>
                                <textarea id="res-notes" class="res-textarea" rows="3" placeholder="アレルギーやご要望があればご記入ください"></textarea>
                            </div>
                        </section>

                        <div class="res-field-group" data-res-field="policy">
                            <div id="res-policy-box" class="res-policy-box">
                                <details class="res-policy-details">
                                    <summary class="res-policy-summary">
                                        <span>キャンセルポリシーを確認する</span>
                                        <svg class="res-policy-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
                                    </summary>
                                    <div class="res-policy-body">
                                        ・ご予約の変更・キャンセルは<strong>前日の15:00まで</strong>にお願いいたします。<br>
                                        <span id="res-bbq-policy" hidden>・BBQは前日15:00まで無料、それを過ぎるとキャンセル料100%です。<br></span>
                                        ・悪天候等で施設が休業となる場合は、キャンセル料は発生いたしません。<br>
                                        <small class="res-policy-sub">※当日のご予約はお電話にて承ります。</small>
                                    </div>
                                </details>
                                <label class="res-policy-check">
                                    <input type="checkbox" id="res-policy">
                                    <span>キャンセルポリシーを確認し、同意します</span>
                                </label>
                            </div>
                            <p id="res-error-policy" class="res-field-error" role="alert"></p>
                        </div>

                        <p class="res-submit-note">※送信時点では予約未確定です。店舗からの返信で確定します。</p>
                        <button type="button" id="res-submit-btn" class="res-submit-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.54 1.48 4.8 3.79 6.26-.15.56-.56 2.02-.64 2.34-.1.39.14.39.3.28.12-.08 1.98-1.35 2.78-1.9.88.24 1.82.37 2.77.37 5.52 0 10-3.58 10-8s-4.48-8.35-10-8.35z"/></svg>
                            <span>入力内容を確認してLINEへ</span>
                        </button>
                        </div>

                        <div id="res-confirm-view" class="res-confirm-view" hidden>
                            <section class="res-section-card">
                                <div class="res-section-head">
                                    <span class="res-step-badge">確認</span>
                                    <span class="res-section-title">ご予約リクエスト内容の確認</span>
                                </div>
                                <dl id="res-confirm-summary" class="res-confirm-summary"></dl>
                            </section>
                            <p class="res-submit-note">※送信時点では予約未確定です。店舗からの返信で確定します。</p>
                            <button type="button" id="res-confirm-send-btn" class="res-submit-btn">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.54 1.48 4.8 3.79 6.26-.15.56-.56 2.02-.64 2.34-.1.39.14.39.3.28.12-.08 1.98-1.35 2.78-1.9.88.24 1.82.37 2.77.37 5.52 0 10-3.58 10-8s-4.48-8.35-10-8.35z"/></svg>
                                <span>この内容でLINEから予約する</span>
                            </button>
                            <div class="res-confirm-sub-actions">
                                <button type="button" id="res-copy-msg-btn" class="res-secondary-btn">予約文面をコピーする</button>
                                <button type="button" id="res-confirm-back-btn" class="res-ghost-btn">戻って修正する</button>
                            </div>
                            <p id="res-copy-feedback" class="res-copy-feedback" aria-live="polite"></p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
}
  
  function initHamburgerMenu() {
    const header = document.getElementById('global-header');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const globalNav = document.getElementById('global-nav');
    const overlay = document.getElementById('nav-overlay');
    if (header) {
        const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 18);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }
    if (!hamburgerBtn || !globalNav) return;
    const closeNav = () => {
        hamburgerBtn.classList.remove('is-active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        globalNav.classList.remove('is-active');
        if (overlay) overlay.classList.remove('is-active');
        document.body.style.overflow = '';
    };
    hamburgerBtn.addEventListener('click', function() {
        const willOpen = !this.classList.contains('is-active');
        this.classList.toggle('is-active', willOpen);
        this.setAttribute('aria-expanded', String(willOpen));
        globalNav.classList.toggle('is-active', willOpen);
        if (overlay) overlay.classList.toggle('is-active', willOpen);
        document.body.style.overflow = willOpen ? 'hidden' : '';
    });
    if (overlay) overlay.addEventListener('click', closeNav);
    globalNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
    const navReserve = globalNav.querySelector('[data-open-reserve-from-nav]');
    if (navReserve) {
        navReserve.addEventListener('click', () => {
            closeNav();
            const openBtn = document.getElementById('header-reserve-btn');
            if (openBtn) openBtn.click();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && globalNav.classList.contains('is-active')) closeNav();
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
    const presetPlanByPage = () => {
        const planSelect = document.getElementById('res-plan');
        if (!planSelect) return;
        const p = (location.pathname || '').toLowerCase();
        if (p.includes('bbq')) planSelect.value = '手ぶらBBQ';
        else if (p.includes('restaurant')) planSelect.value = 'レストラン';
        else if (p.includes('fishing')) planSelect.value = '釣り堀・お食事';
    };
    window.openReservationModal = (opts = {}) => {
        const planSelect = document.getElementById('res-plan');
        const dateInput = document.getElementById('res-date');
        if (opts.plan && planSelect && SiteConfig.plans.includes(opts.plan)) {
            planSelect.value = opts.plan;
        } else if (!opts.keepPlan) {
            presetPlanByPage();
        }
        if (opts.date && dateInput && SiteRules.validDate(opts.date)) {
            dateInput.value = opts.date;
        }
        modal.dispatchEvent(new CustomEvent('reservation-modal-open'));
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };
    document.body.addEventListener('click', (e) => {
        if (e.target.closest('#open-reservation-btn') || e.target.closest('#header-reserve-btn') || e.target.closest('#bottom-reservation-btn') || e.target.closest('#sticky-reservation-btn')) { 
            e.preventDefault();
            window.openReservationModal();
        }
        if (e.target.closest('[data-modal-close]')) {
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; 
        }
    });
  }

function initSimpleReservation() {
    const modal = document.getElementById('reservation-modal');
    if (!modal) return;
    const fields = {};
    ['plan', 'date', 'time', 'adult', 'child', 'infant', 'name', 'phone', 'dog', 'notes', 'policy'].forEach(key => {
        fields[key] = document.getElementById('res-' + key);
    });
    const course = document.getElementById('res-bbq-plan');
    const dateDisplay = document.getElementById('res-date-display');
    const calendarEl = document.getElementById('res-calendar');
    const calTitle = document.getElementById('res-cal-title');
    const calGrid = document.getElementById('res-cal-grid');
    const calPrev = document.getElementById('res-cal-prev');
    const calNext = document.getElementById('res-cal-next');
    const policyBox = document.getElementById('res-policy-box');

    const errorFieldKeys = ['plan', 'course', 'date', 'time', 'people', 'dog', 'name', 'phone', 'policy'];
    const fieldTargetElements = {
        plan: [fields.plan],
        course: [course],
        date: [dateDisplay, calendarEl],
        time: [fields.time],
        people: [fields.adult, fields.child, fields.infant],
        dog: [fields.dog],
        name: [fields.name],
        phone: [fields.phone],
        policy: [policyBox]
    };
    const fieldFocusTarget = {
        plan: fields.plan,
        course: course,
        time: fields.time,
        people: fields.adult,
        dog: fields.dog,
        name: fields.name,
        phone: fields.phone,
        policy: fields.policy
    };

    const clearFieldError = (field) => {
        const errorEl = document.getElementById('res-error-' + field);
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.remove('is-visible');
        }
        (fieldTargetElements[field] || []).forEach(el => {
            if (!el) return;
            el.classList.remove('res-input-error');
            el.removeAttribute('aria-invalid');
        });
    };

    const clearAllErrors = () => {
        errorFieldKeys.forEach(clearFieldError);
    };

    const showFieldError = (field, message, shouldScroll = true) => {
        const errorEl = document.getElementById('res-error-' + field);
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.toggle('is-visible', Boolean(message));
        }
        (fieldTargetElements[field] || []).forEach(el => {
            if (!el) return;
            el.classList.toggle('res-input-error', Boolean(message));
            if (message) el.setAttribute('aria-invalid', 'true');
            else el.removeAttribute('aria-invalid');
        });
        if (message && shouldScroll) {
            const group = modal.querySelector(`.res-field-group[data-res-field="${field}"]`);
            if (group && typeof group.scrollIntoView === 'function') {
                group.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            const focusEl = fieldFocusTarget[field];
            if (focusEl && !focusEl.disabled && typeof focusEl.focus === 'function') {
                try { focusEl.focus({ preventScroll: true }); } catch { focusEl.focus(); }
            }
        }
    };

    const parseYearMonth = (dateStr) => ({
        year: Number(dateStr.slice(0, 4)),
        month: Number(dateStr.slice(5, 7))
    });
    const monthIndex = (ym) => ym.year * 12 + (ym.month - 1);

    let viewMonth = parseYearMonth(SiteRules.addDays(SiteRules.today(), 1));

    const updateDateDisplay = () => {
        const val = fields.date.value;
        const span = dateDisplay.querySelector('span');
        if (val && SiteRules.validDate(val)) {
            span.textContent = `${val.slice(0, 4)}年${SiteRules.formatDateJa(val)}`;
            dateDisplay.classList.add('has-value');
        } else {
            span.textContent = 'カレンダーから選択してください';
            dateDisplay.classList.remove('has-value');
        }
    };

    const renderCalendar = () => {
        const today = SiteRules.today();
        const minDate = SiteRules.addDays(today, 1);
        const maxDate = SiteRules.addDays(today, 30);
        const minYm = parseYearMonth(today);
        const maxYm = parseYearMonth(maxDate);
        if (monthIndex(viewMonth) < monthIndex(minYm)) viewMonth = minYm;
        if (monthIndex(viewMonth) > monthIndex(maxYm)) viewMonth = maxYm;

        calTitle.textContent = `${viewMonth.year}年${viewMonth.month}月`;
        calPrev.disabled = monthIndex(viewMonth) <= monthIndex(minYm);
        calNext.disabled = monthIndex(viewMonth) >= monthIndex(maxYm);

        calGrid.textContent = '';
        const firstWeekday = new Date(Date.UTC(viewMonth.year, viewMonth.month - 1, 1)).getUTCDay();
        const daysInMonth = new Date(Date.UTC(viewMonth.year, viewMonth.month, 0)).getUTCDate();
        const plan = fields.plan.value;
        const selectedDate = fields.date.value;

        for (let i = 0; i < firstWeekday; i++) {
            const empty = document.createElement('span');
            empty.className = 'res-cal-empty';
            empty.setAttribute('aria-hidden', 'true');
            calGrid.appendChild(empty);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const mm = String(viewMonth.month).padStart(2, '0');
            const dd = String(day).padStart(2, '0');
            const dateStr = `${viewMonth.year}-${mm}-${dd}`;
            const business = SiteRules.business(dateStr);
            const outside = dateStr < minDate || dateStr > maxDate;
            const bbqClosed = plan === '手ぶらBBQ' && ['01', '02'].includes(mm) && business.state === 'open';
            const unavailable = outside || business.state !== 'open' || bbqClosed;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'res-cal-day';
            btn.dataset.date = dateStr;

            const num = document.createElement('span');
            num.textContent = String(day);
            btn.appendChild(num);

            let subText = '';
            if (business.state === 'closed') {
                btn.classList.add('is-closed');
                subText = '休';
            } else if (business.state === 'unknown') {
                btn.classList.add('is-unknown');
                subText = '確認';
            } else if (bbqClosed) {
                btn.classList.add('is-bbq-closed');
                subText = '休止';
            }
            if (outside) btn.classList.add('is-outside');
            if (dateStr === today) btn.classList.add('is-today');
            if (dateStr === selectedDate && !unavailable) btn.classList.add('is-selected');
            if (unavailable) btn.setAttribute('aria-disabled', 'true');

            if (subText) {
                const sub = document.createElement('span');
                sub.className = 'res-cal-sub';
                sub.textContent = subText;
                btn.appendChild(sub);
            }

            const statusLabel = business.state === 'closed'
                ? `（${business.reason || '休業日'}・選択不可）`
                : bbqClosed ? '（BBQ冬季休止・選択不可）'
                : business.state === 'unknown' ? '（営業日確認中・選択不可）'
                : outside ? '（受付期間外）' : '';
            btn.setAttribute('aria-label', `${viewMonth.year}年${SiteRules.formatDateJa(dateStr)}${statusLabel}`);

            btn.addEventListener('click', () => {
                if (unavailable) {
                    const apology = SiteRules.dateUnavailableMessage(plan, dateStr);
                    showFieldError('date', apology, false);
                    const dateErrEl = document.getElementById('res-error-date');
                    if (dateErrEl && typeof dateErrEl.scrollIntoView === 'function') {
                        dateErrEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                    return;
                }
                fields.date.value = dateStr;
                clearFieldError('date');
                updateDateDisplay();
                renderCalendar();
            });

            calGrid.appendChild(btn);
        }
    };

    const refresh = () => {
        const bbq = fields.plan.value === '手ぶらBBQ';
        document.getElementById('bbq-plan-options').style.display = bbq ? 'block' : 'none';
        document.getElementById('dog-count-grid').style.display = bbq ? 'block' : 'none';
        document.getElementById('res-bbq-policy').hidden = !bbq;
        course.disabled = !bbq;
        fields.dog.disabled = !bbq;
        if (!bbq) {
            course.value = '';
            fields.dog.value = '0';
            clearFieldError('course');
            clearFieldError('dog');
        }
        document.getElementById('res-order-note').textContent = bbq
            ? '1歳以上は全員同一コースを注文してください。1歳未満は注文不要です。'
            : fields.plan.value === 'レストラン' ? '1歳以上はセットメニュー注文必須、1歳未満は注文不要です。'
            : '店内で食事をする場合、1歳以上はセットメニュー注文必須、1歳未満は注文不要です。';

        if (fields.date.value) {
            const dateMsg = SiteRules.dateUnavailableMessage(fields.plan.value, fields.date.value);
            if (dateMsg) {
                fields.date.value = '';
                showFieldError('date', dateMsg, false);
            } else {
                clearFieldError('date');
                viewMonth = parseYearMonth(fields.date.value);
            }
        }
        updateDateDisplay();
        renderCalendar();
    };

    calPrev.addEventListener('click', () => {
        viewMonth = viewMonth.month === 1
            ? { year: viewMonth.year - 1, month: 12 }
            : { year: viewMonth.year, month: viewMonth.month - 1 };
        renderCalendar();
    });
    calNext.addEventListener('click', () => {
        viewMonth = viewMonth.month === 12
            ? { year: viewMonth.year + 1, month: 1 }
            : { year: viewMonth.year, month: viewMonth.month + 1 };
        renderCalendar();
    });

    fields.plan.addEventListener('change', () => { clearFieldError('plan'); refresh(); });
    course.addEventListener('change', () => clearFieldError('course'));
    fields.date.addEventListener('change', refresh);
    fields.time.addEventListener('change', () => clearFieldError('time'));
    [fields.adult, fields.child, fields.infant].forEach(el => el.addEventListener('input', () => clearFieldError('people')));
    fields.dog.addEventListener('input', () => clearFieldError('dog'));
    fields.name.addEventListener('input', () => clearFieldError('name'));
    fields.phone.addEventListener('input', () => clearFieldError('phone'));
    fields.policy.addEventListener('change', () => clearFieldError('policy'));

    modal.querySelectorAll('.res-step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.stepTarget);
            if (!target || target.disabled) return;
            const current = parseInt(target.value, 10);
            const next = Math.max(0, (Number.isNaN(current) ? 0 : current) + Number(btn.dataset.step));
            target.value = String(next);
            target.dispatchEvent(new Event('input', { bubbles: true }));
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    });

    const formView = document.getElementById('res-form-view');
    const confirmView = document.getElementById('res-confirm-view');
    const confirmSummary = document.getElementById('res-confirm-summary');
    const copyFeedback = document.getElementById('res-copy-feedback');
    const modalContent = modal.querySelector('.modal-content');
    let pendingValues = null;

    const showFormStep = () => {
        if (formView) formView.hidden = false;
        if (confirmView) confirmView.hidden = true;
        if (copyFeedback) copyFeedback.textContent = '';
    };

    const showConfirmStep = (values) => {
        pendingValues = values;
        confirmSummary.textContent = '';
        const rows = [
            ['ご希望のプラン', values.plan],
            ...(values.plan === '手ぶらBBQ' ? [['BBQコース', values.course]] : []),
            ['ご来店日時', `${values.date.slice(0, 4)}年${SiteRules.formatDateJa(values.date)} ${values.time}`],
            ['ご利用人数', `大人 ${values.adult}名 / 子ども ${values.child}名 / 乳児 ${values.infant}名`],
            ...(values.plan === '手ぶらBBQ' ? [['わんちゃんの頭数', `${values.dog || 0}頭`]] : []),
            ['代表者名', `${values.name.trim()} 様`],
            ['電話番号', SiteRules.normalizePhone(values.phone)],
            ...(values.notes.trim() ? [['その他・要望', values.notes.trim()]] : [])
        ];
        rows.forEach(([label, val]) => {
            const dt = document.createElement('dt');
            dt.textContent = label;
            const dd = document.createElement('dd');
            dd.textContent = val;
            confirmSummary.append(dt, dd);
        });
        if (formView) formView.hidden = true;
        if (confirmView) confirmView.hidden = false;
        if (copyFeedback) copyFeedback.textContent = '';
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    };

    modal.addEventListener('reservation-modal-open', () => {
        showFormStep();
        clearAllErrors();
        viewMonth = fields.date.value && SiteRules.validDate(fields.date.value)
            ? parseYearMonth(fields.date.value)
            : parseYearMonth(SiteRules.addDays(SiteRules.today(), 1));
        refresh();
    });

    document.getElementById('res-submit-btn').addEventListener('click', () => {
        clearAllErrors();
        const values = Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, field.value]));
        values.policy = fields.policy.checked;
        values.course = course.value;
        const detail = SiteRules.reservationErrorDetail(values);
        if (detail) {
            showFieldError(detail.field, detail.message, true);
            return;
        }
        showConfirmStep(values);
    });

    document.getElementById('res-confirm-send-btn').addEventListener('click', () => {
        if (!pendingValues) return;
        window.open('https://line.me/R/oaMessage/@543grrmg/?' + encodeURIComponent(SiteRules.message(pendingValues)), '_blank', 'noopener');
    });

    document.getElementById('res-copy-msg-btn').addEventListener('click', async () => {
        if (!pendingValues) return;
        const text = SiteRules.message(pendingValues);
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
            } else {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
            }
            copyFeedback.textContent = '予約文面をコピーしました！LINEに貼り付けて送信できます。';
        } catch {
            copyFeedback.textContent = 'コピーに失敗しました。「この内容でLINEから予約する」をお試しください。';
        }
    });

    document.getElementById('res-confirm-back-btn').addEventListener('click', () => {
        showFormStep();
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    });
    refresh();
}

  function initStickyButtonToggle() {
      const stickyContainer = document.getElementById('sticky-btn-container');
      if (!stickyContainer) return;
  
      stickyContainer.innerHTML = `
          <div class="sticky-btn-wrapper mobile-smart-dock">
              <a href="tel:0574461128" class="dock-tel-btn" aria-label="当日予約・お電話をかける">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.6 2.81.72A2 2 0 0 1 22 16.92z"/></svg>
                  <span>電話</span>
              </a>
              <button type="button" id="sticky-reservation-btn" class="btn-accent sticky-reserve-btn dock-reserve-btn">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                  <div class="btn-text-wrapper">
                      <span class="main-text">WEBご予約</span>
                      <span class="sub-text">簡単1分・LINEリクエスト</span>
                  </div>
              </button>
          </div>
      `;
  
      const stickyBtnWrapper = stickyContainer.querySelector('.sticky-btn-wrapper');
      const bottomCta = document.querySelector('.page-bottom-cta, .global-footer');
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
    const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=Asia%2FTokyo`;

    const weatherSvg = (kind, size = 48) => {
        if (kind === 'sunny') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="13.5" fill="#F4A940"/><g stroke="#F4A940" stroke-width="3.6" stroke-linecap="round"><line x1="32" y1="8" x2="32" y2="13"/><line x1="32" y1="51" x2="32" y2="56"/><line x1="8" y1="32" x2="13" y2="32"/><line x1="51" y1="32" x2="56" y2="32"/><line x1="15" y1="15" x2="18.6" y2="18.6"/><line x1="45.4" y1="45.4" x2="49" y2="49"/><line x1="49" y1="15" x2="45.4" y2="18.6"/><line x1="18.6" y1="45.4" x2="15" y2="49"/></g></svg>`;
        }
        if (kind === 'partly') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="10" fill="#F4A940"/><path d="M21 47H46C50.8 47 54.5 43.2 54.5 38.4C54.5 33.9 51.2 30.2 46.8 29.7C45.4 24.1 40.3 20 34.3 20C27.2 20 21.5 25.7 21.4 32.7C17 33.2 13.5 36.9 13.5 41.3C13.5 44.5 16.8 47 21 47Z" fill="#FFFFFF" stroke="#C5D4CA" stroke-width="2"/></svg>`;
        }
        if (kind === 'cloudy') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M18 46H46.5C51.4 46 55.2 42.1 55.2 37.3C55.2 32.8 51.8 29.1 47.4 28.6C45.9 22.9 40.8 18.8 34.8 18.8C27.7 18.8 21.9 24.5 21.8 31.6C17.3 32.1 13.8 35.8 13.8 40.3C13.8 43.5 15.7 46 18 46Z" fill="#FFFFFF" stroke="#C5D4CA" stroke-width="2"/></svg>`;
        }
        if (kind === 'fog') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M18 37H46C50.4 37 54 33.5 54 29.2C54 25.1 51 21.8 47 21.4C45.7 16.3 41.1 12.5 35.6 12.5C29.1 12.5 23.9 17.7 23.8 24.1C19.8 24.6 16.6 28 16.6 32C16.6 34.8 17.2 37 18 37Z" fill="#FFFFFF" stroke="#C5D4CA" stroke-width="2"/><g stroke="#A8BCB0" stroke-width="3" stroke-linecap="round"><line x1="18" y1="45" x2="46" y2="45"/><line x1="23" y1="52" x2="41" y2="52"/></g></svg>`;
        }
        if (kind === 'snow') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M18 39H46C50.5 39 54.2 35.4 54.2 31C54.2 26.8 51.1 23.4 47 23C45.6 17.8 40.9 14 35.3 14C28.7 14 23.3 19.3 23.2 25.9C19.1 26.4 15.8 29.8 15.8 34C15.8 36.8 16.9 39 18 39Z" fill="#FFFFFF" stroke="#C5D4CA" stroke-width="2"/><circle cx="24" cy="47.5" r="3" fill="#6BA3C4"/><circle cx="34" cy="51.5" r="3" fill="#6BA3C4"/><circle cx="44" cy="47.5" r="3" fill="#6BA3C4"/></svg>`;
        }
        if (kind === 'storm') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M18 37H46C50.5 37 54.2 33.4 54.2 29C54.2 24.8 51.1 21.4 47 21C45.6 15.8 40.9 12 35.3 12C28.7 12 23.3 17.3 23.2 23.9C19.1 24.4 15.8 27.8 15.8 32C15.8 34.8 16.9 37 18 37Z" fill="#FFFFFF" stroke="#C5D4CA" stroke-width="2"/><path d="M35 39L28 49H34L31 57L41 46H35L38 39H35Z" fill="#F4A940"/></svg>`;
        }
        if (kind === 'light_rain') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><line x1="32" y1="14" x2="32" y2="49" stroke="#4A7A59" stroke-width="2.8" stroke-linecap="round"/><path d="M32 49C32 52.5 29.5 55 26.5 55C24.2 55 22.8 53.5 22.8 51.8" stroke="#4A7A59" stroke-width="2.8" stroke-linecap="round"/><path d="M32 16C24.5 20.5 20 28.5 19.5 36.5C23.5 35.2 27.8 35.8 32 37.5C36.2 35.8 40.5 35.2 44.5 36.5C44 28.5 39.5 20.5 32 16Z" fill="#8CC0D8" stroke="#5B87A4" stroke-width="2" stroke-linejoin="round"/><path d="M32 16C29.5 23 28.5 30 28.5 36.2M32 16C34.5 23 35.5 30 35.5 36.2" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.7"/><circle cx="17" cy="18" r="2" fill="#8CC0D8"/><circle cx="47" cy="21" r="1.8" fill="#8CC0D8"/></svg>`;
        }
        if (kind === 'heavy_rain') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><g transform="rotate(-12 32 36)"><line x1="32" y1="14" x2="32" y2="50" stroke="#2F4D39" stroke-width="3" stroke-linecap="round"/><path d="M32 50C32 53.3 29.5 55.6 26.5 55.6C24.2 55.6 22.8 54.1 22.8 52.4" stroke="#2F4D39" stroke-width="3" stroke-linecap="round"/><path d="M9 36C10.5 23.2 20 15.5 32 15.5C44 15.5 53.5 23.2 55 36C50.5 33.4 45.5 33.4 41 36C36.8 33.5 34 33.5 32 36C30 33.5 27.2 33.5 23 36C18.5 33.4 13.5 33.4 9 36Z" fill="#4E7B96" stroke="#365D75" stroke-width="2" stroke-linejoin="round"/><path d="M32 15.5C25.5 21.5 23 28.5 23 35.5M32 15.5C38.5 21.5 41 28.5 41 35.5" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.65"/></g><g stroke="#4E7B96" stroke-width="2.4" stroke-linecap="round"><line x1="15" y1="9" x2="11" y2="17"/><line x1="25" y1="7" x2="21" y2="14"/><line x1="46" y1="8" x2="42" y2="16"/><line x1="55" y1="15" x2="51" y2="23"/><line x1="13" y1="43" x2="10" y2="50"/><line x1="52" y1="40" x2="49" y2="47"/></g></svg>`;
        }
        return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true"><line x1="32" y1="15" x2="32" y2="49" stroke="#4A7A59" stroke-width="2.8" stroke-linecap="round"/><path d="M32 49C32 52.5 29.5 55 26.5 55C24.2 55 22.8 53.5 22.8 51.8" stroke="#4A7A59" stroke-width="2.8" stroke-linecap="round"/><path d="M12 36C12.8 24.5 21.4 17 32 17C42.6 17 51.2 24.5 52 36C48 33.8 44 33.8 40 36C36 33.8 34 33.8 32 36C30 33.8 28 33.8 24 36C20 33.8 16 33.8 12 36Z" fill="#6BA3C4" stroke="#4E7B96" stroke-width="2" stroke-linejoin="round"/><path d="M32 17C26.5 22.5 24 29 24 35.5M32 17C37.5 22.5 40 29 40 35.5" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.65"/><line x1="16" y1="11" x2="14" y2="16" stroke="#6BA3C4" stroke-width="2.2" stroke-linecap="round"/><line x1="48" y1="11" x2="46" y2="16" stroke="#6BA3C4" stroke-width="2.2" stroke-linecap="round"/><line x1="53" y1="19" x2="51" y2="23" stroke="#6BA3C4" stroke-width="2" stroke-linecap="round"/></svg>`;
    };

    const getWeatherTip = (kind, temp, maxTemp) => {
        if (kind === 'heavy_rain' || kind === 'storm') return '雨が強めの予報です。雨具をご準備のうえお気をつけてお越しください。';
        if (kind === 'rain') return '雨の予報です。羽織りものと滑りにくい靴でお越しください。';
        if (kind === 'light_rain') {
            return temp <= 12
                ? '山あいは冷え込みます。上着1枚と小さな傘があると安心です。'
                : '小雨の予報です。羽織りものや小さな傘があると安心です。';
        }
        if (kind === 'snow') return '雪の予報です。しっかり防寒のうえ、冬タイヤでお気をつけてお越しください。';
        if (temp <= 10 || maxTemp <= 12) return '山あいは冷え込みます。暖かい上着を1枚多めにお持ちください。';
        if (temp <= 16) return '少し肌寒い陽気です。さっと羽織れる上着があると安心です。';
        if (maxTemp >= 28 || temp >= 27) return '日差しが強い予報です。帽子やこまめな水分補給をお忘れなく。';
        return '過ごしやすい陽気です。大自然の中でゆっくりお楽しみください。';
    };

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('天気の取得に失敗');
        const data = await response.json();

        const getInfo = (code) => {
            const map = {
                0: { t: '快晴', k: 'sunny' }, 1: { t: '晴れ', k: 'sunny' }, 2: { t: '一部曇り', k: 'partly' },
                3: { t: 'くもり', k: 'cloudy' }, 45: { t: '霧', k: 'fog' }, 48: { t: '霧氷', k: 'fog' },
                51: { t: '小雨', k: 'light_rain' }, 53: { t: '雨', k: 'rain' }, 55: { t: '大雨', k: 'heavy_rain' },
                61: { t: '小雨', k: 'light_rain' }, 63: { t: '雨', k: 'rain' }, 65: { t: '大雨', k: 'heavy_rain' },
                71: { t: '小雪', k: 'snow' }, 73: { t: '雪', k: 'snow' }, 75: { t: '大雪', k: 'snow' },
                80: { t: '小雨', k: 'light_rain' }, 81: { t: '雨', k: 'rain' }, 82: { t: '大雨', k: 'heavy_rain' },
                85: { t: '小雪', k: 'snow' }, 86: { t: '大雪', k: 'snow' },
                95: { t: '雷雨', k: 'storm' }
            };
            return map[code] || { t: '晴時々曇', k: 'partly' };
        };

        const now = japanDate();
        const todayStr = dateKey(now);
        const currentHour = now.getUTCHours();
        const isTodayClosed = BusinessSettings.emergencyClose || isClosedDate(todayStr);
        const isBusinessHours = (currentHour >= BusinessSettings.openHour && currentHour < BusinessSettings.closeHour && !isTodayClosed);

        const titleEl = weatherContainer.closest('.weather-inner')?.querySelector('.weather-title');
        if (titleEl) {
            titleEl.textContent = isTodayClosed ? '七宗遊園の週間天気' : '本日の七宗遊園の天気';
        }

        let html = '';

        if (isTodayClosed) {
            const closedReason = BusinessSettings.emergencyClose
                ? '臨時休業'
                : (SiteRules.business(todayStr).reason || '定休日');
            const nextOpen = !BusinessSettings.emergencyClose ? SiteRules.nextOpenDate(todayStr) : null;
            const nextOpenText = nextOpen
                ? `次回営業：${SiteRules.formatDateJa(nextOpen)} ${BusinessSettings.openHour}:00〜`
                : '再開日時は最新のお知らせをご確認ください';

            html += `
                <div class="weather-closed-notice step-animation">
                    <div class="weather-closed-badge">
                        <span class="weather-closed-dot" aria-hidden="true"></span>
                        本日は${closedReason}のためお休みです
                    </div>
                    <div class="weather-closed-next">${nextOpenText}</div>
                    <p class="weather-closed-sub">ご来園の予定に合わせて、1週間の予報をご参考ください。</p>
                </div>
            `;
        } else {
            const current = data.current_weather;
            const currInfo = getInfo(current.weathercode);
            const currTemp = Math.round(current.temperature);
            const todayMax = Math.round(data.daily.temperature_2m_max[0]);
            const todayMin = Math.round(data.daily.temperature_2m_min[0]);
            const tipText = getWeatherTip(currInfo.k, currTemp, todayMax);

            html += `
                <div class="weather-current step-animation">
                    <div class="weather-hero-row">
                        <div class="w-icon-badge">${weatherSvg(currInfo.k, 58)}</div>
                        <div class="w-summary">
                            <div class="w-temp-main">${currTemp}<span>°C</span></div>
                            <div class="w-desc">${currInfo.t}</div>
                            <div class="w-temps">
                                <span class="w-temp-pill is-max">高 ${todayMax}°</span>
                                <span class="w-temp-pill is-min">低 ${todayMin}°</span>
                            </div>
                        </div>
                    </div>
                    <div class="weather-tip-band">
                        <svg class="weather-tip-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                        <span>${tipText}</span>
                    </div>
                </div>
            `;

            const targetDate = japanDate();
            const isAfterClose = currentHour >= BusinessSettings.closeHour;
            if (!isBusinessHours && isAfterClose) {
                targetDate.setUTCDate(targetDate.getUTCDate() + 1);
            }
            const yyyy = targetDate.getUTCFullYear();
            const mm = String(targetDate.getUTCMonth() + 1).padStart(2, '0');
            const dd = String(targetDate.getUTCDate()).padStart(2, '0');
            const targetDateStr = `${yyyy}-${mm}-${dd}`;
            const isTargetClosed = isClosedDate(targetDateStr);

            if (isAfterClose && isTargetClosed) {
                const nextOpen = SiteRules.nextOpenDate(targetDateStr);
                const nextText = nextOpen ? `次回営業は ${SiteRules.formatDateJa(nextOpen)} ${BusinessSettings.openHour}:00〜 です。` : '';
                html += `
                    <div class="weather-hourly-wrap step-animation" style="animation-delay: 0.1s;">
                        <div class="weather-closed-mini">明日は${SiteRules.business(targetDateStr).reason || '定休日'}のためお休みです。${nextText}</div>
                    </div>`;
            } else {
                const hourlyTitle = isAfterClose ? '明日の天気の推移' : '今日の天気の推移';

                const dayHours = [];
                for (let i = 0; i < data.hourly.time.length; i++) {
                    const timeData = data.hourly.time[i];
                    if (timeData.substring(0, 10) !== targetDateStr) continue;
                    const hourNum = parseInt(timeData.substring(11, 13), 10);
                    if (hourNum >= 10 && hourNum <= 15) {
                        dayHours.push({
                            hour: hourNum,
                            temp: Math.round(data.hourly.temperature_2m[i]),
                            info: getInfo(data.hourly.weathercode[i])
                        });
                    }
                }

                const kindRank = { storm: 7, heavy_rain: 6, snow: 5, rain: 4, light_rain: 3, fog: 2, cloudy: 1, partly: 0.5, sunny: 0 };
                const shortName = (k) => ({
                    sunny: '晴れ', partly: '晴時々曇', cloudy: 'くもり', fog: '霧',
                    light_rain: '小雨', rain: '雨', heavy_rain: '大雨', snow: '雪', storm: '雷雨'
                }[k] || 'くもり');
                const isWet = (k) => k === 'light_rain' || k === 'rain' || k === 'heavy_rain' || k === 'storm' || k === 'snow';

                const pickPeriodKind = (items) => {
                    if (!items.length) return currInfo.k;
                    const wet = items.filter((x) => (kindRank[x.info.k] || 0) >= 3);
                    if (wet.length) {
                        return wet.sort((a, b) => (kindRank[b.info.k] || 0) - (kindRank[a.info.k] || 0))[0].info.k;
                    }
                    const counts = {};
                    items.forEach((x) => { counts[x.info.k] = (counts[x.info.k] || 0) + 1; });
                    return Object.keys(counts).sort((a, b) => (counts[b] - counts[a]) || ((kindRank[b] || 0) - (kindRank[a] || 0)))[0];
                };

                const amItems = dayHours.filter((x) => x.hour <= 12);
                const pmItems = dayHours.filter((x) => x.hour >= 13);
                const amKind = pickPeriodKind(amItems);
                const pmKind = pickPeriodKind(pmItems);
                const sameKind = amKind === pmKind;

                const transitionPhrase = sameKind
                    ? `1日じゅう ${shortName(amKind)}`
                    : `${shortName(amKind)} のち ${shortName(pmKind)}`;

                const getTransitionNote = (am, pm) => {
                    if (am === pm) {
                        if (am === 'snow') return '営業時間中は防寒と足元にお気をつけください';
                        if (isWet(am)) return '営業時間中は傘や雨具があると安心です';
                        if (am === 'sunny') return '営業時間中は穏やかなお出かけ日和です';
                        return '営業時間中は大きく崩れない見込みです';
                    }
                    if (isWet(am) && !isWet(pm)) return '午後には回復して過ごしやすくなる見込みです';
                    if (!isWet(am) && isWet(pm)) return '午後から崩れる予報です。雨具があると安心です';
                    if ((am === 'cloudy' || am === 'partly' || am === 'fog') && pm === 'sunny') return 'お昼すぎから日差しが出てくる見込みです';
                    if (am === 'sunny' && (pm === 'cloudy' || pm === 'partly')) return '午後からは雲が広がりやすい見込みです';
                    return '時間帯によって空模様が変わる見込みです';
                };
                const transitionNote = getTransitionNote(amKind, pmKind);

                const pickHour = (h, fallbackIdx) => dayHours.find((x) => x.hour === h) || dayHours[fallbackIdx] || { hour: h, temp: currTemp, info: currInfo };
                const slotItems = [
                    { label: '朝（10時）', item: pickHour(10, 0) },
                    { label: '昼（12時）', item: pickHour(12, Math.floor(dayHours.length / 2)) },
                    { label: '夕（15時）', item: pickHour(15, Math.max(0, dayHours.length - 1)) }
                ];

                html += `
                    <div class="weather-hourly-wrap step-animation" style="animation-delay: 0.1s;">
                        <div class="weather-sub-title-row">
                            <div class="weather-sub-title"><span class="weather-sub-dot"></span>${hourlyTitle}</div>
                            <span class="weather-sub-range">10:00〜15:00</span>
                        </div>
                        <div class="weather-transition-card">
                            <div class="weather-transition-icons">
                                ${weatherSvg(amKind, 50)}
                                ${sameKind ? '' : `<svg class="weather-transition-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg>${weatherSvg(pmKind, 50)}`}
                            </div>
                            <div class="weather-transition-phrase">${transitionPhrase}</div>
                            <div class="weather-transition-note">${transitionNote}</div>
                            <div class="weather-transition-slots">
                                ${slotItems.map((s) => `
                                    <div class="weather-transition-slot">
                                        <span class="wt-slot-label">${s.label}</span>
                                        <strong class="wt-slot-val">${shortName(s.item.info.k)} ${s.item.temp}°</strong>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>`;
            }
        }

        const days = ['日', '月', '火', '水', '木', '金', '土'];
        html += `<div class="weather-hourly-wrap step-animation" style="animation-delay: 0.2s; margin-bottom: 0;">
                    <div class="weather-sub-title"><span class="weather-sub-dot is-accent"></span>1週間の予報</div>
                    <div class="weather-daily-list">`;

        for (let i = 0; i < 7; i++) {
            const rawDate = data.daily.time[i];
            const dateObj = new Date(rawDate + 'T00:00:00Z');
            const dateStr = `${dateObj.getUTCMonth() + 1}/${dateObj.getUTCDate()}(${days[dateObj.getUTCDay()]})`;
            const displayDate = (i === 0) ? '今日' : (i === 1) ? '明日' : dateStr;
            const max = Math.round(data.daily.temperature_2m_max[i]);
            const min = Math.round(data.daily.temperature_2m_min[i]);
            const info = getInfo(data.daily.weathercode[i]);
            const dayClosed = (i === 0 && BusinessSettings.emergencyClose) || isClosedDate(rawDate);
            html += `
                <div class="daily-item${i === 0 ? ' is-today' : ''}${dayClosed ? ' is-closed-day' : ''}">
                    <div class="daily-date"><span>${displayDate}</span>${dayClosed ? '<span class="daily-closed-tag">休業</span>' : ''}</div>
                    <div class="daily-right">
                        <div class="daily-icon">${weatherSvg(info.k, 24)}</div>
                        <div class="daily-temps">
                            <span class="t-max">${max}°</span>
                            <span class="t-sep">/</span>
                            <span class="t-min">${min}°</span>
                        </div>
                    </div>
                </div>`;
        }
        html += `</div></div>`;

        weatherContainer.classList.remove('weather-loading');
        weatherContainer.innerHTML = html;

    } catch (error) {
        console.error('Weather Fetch Error:', error);
        weatherContainer.classList.remove('weather-loading');
        weatherContainer.innerHTML = `<p class="weather-error">現在、お天気データを取得できません。<br>外の空気を吸って確かめてみましょう！</p>`;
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

// ▼ 下層ページ用：1タップ目次ピル（スマホの縦スクロール負荷を軽減）
function initSectionNav() {
    const hero = document.querySelector('main .page-hero');
    if (!hero || document.getElementById('page-section-nav')) return;
    const sections = Array.from(document.querySelectorAll('main > section')).filter(sec => sec !== hero && !sec.hidden);
    const items = [];
    sections.forEach((sec, idx) => {
        const heading = sec.querySelector('h2, h3.section-title, h3');
        if (!heading) return;
        const cleanText = heading.textContent.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();
        if (!cleanText || cleanText.length > 26) return;
        if (!sec.id) sec.id = `sec-jump-${idx + 1}`;
        items.push({ id: sec.id, label: cleanText });
    });
    if (items.length < 2) return;

    const nav = document.createElement('nav');
    nav.id = 'page-section-nav';
    nav.className = 'page-section-nav';
    nav.setAttribute('aria-label', 'ページ内メニュー');

    const inner = document.createElement('div');
    inner.className = 'page-section-nav-inner';

    items.slice(0, 6).forEach((item, index) => {
        const link = document.createElement('a');
        link.href = '#' + item.id;
        link.className = 'section-pill' + (index === 0 ? ' is-active' : '');
        link.textContent = item.label;
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById(item.id);
            if (!target) return;
            const y = target.getBoundingClientRect().top + window.scrollY - 76;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
            inner.querySelectorAll('.section-pill').forEach(p => p.classList.remove('is-active'));
            link.classList.add('is-active');
        });
        inner.appendChild(link);
    });

    nav.appendChild(inner);
    hero.after(nav);
}

// ▼ 今月・来月の「営業日カレンダー」セクション（SiteRulesと完全連動）
function initBusinessCalendar() {
    const container = document.getElementById('business-calendar-container');
    if (!container) return;

    const today = SiteRules.today();
    const minReserve = SiteRules.addDays(today, 1);
    const maxReserve = SiteRules.addDays(today, 30);
    const baseYear = Number(today.slice(0, 4));
    const baseMonth = Number(today.slice(5, 7));
    const months = [
        { year: baseYear, month: baseMonth, label: `今月（${baseMonth}月）` },
        baseMonth === 12
            ? { year: baseYear + 1, month: 1, label: '来月（1月）' }
            : { year: baseYear, month: baseMonth + 1, label: `来月（${baseMonth + 1}月）` }
    ];
    let activeTab = 0;
    let selectedDate = today;

    container.innerHTML = `
        <div class="bcal-card">
            <div class="bcal-head">
                <span class="bcal-kicker">営業日カレンダー</span>
                <p class="bcal-sub">日付をタップすると営業案内・そのままWEB予約ができます</p>
            </div>
            <div class="bcal-tabs" role="tablist">
                <button type="button" class="bcal-tab is-active" data-bcal-tab="0" role="tab" aria-selected="true"></button>
                <button type="button" class="bcal-tab" data-bcal-tab="1" role="tab" aria-selected="false"></button>
            </div>
            <div class="bcal-month-title" id="bcal-month-title"></div>
            <div class="bcal-weekdays" aria-hidden="true">
                <span>日</span><span>月</span><span>火</span><span>水</span><span>木</span><span>金</span><span>土</span>
            </div>
            <div class="bcal-grid" id="bcal-grid"></div>
            <div class="bcal-legend">
                <span><i class="bcal-dot is-closed"></i>休業日</span>
                <span><i class="bcal-dot is-special"></i>祝日・臨時営業</span>
                <span><i class="bcal-dot is-today"></i>今日</span>
            </div>
            <div class="bcal-detail" id="bcal-detail" aria-live="polite"></div>
        </div>
    `;

    const tabBtns = container.querySelectorAll('.bcal-tab');
    tabBtns.forEach((btn, idx) => { btn.textContent = months[idx].label; });
    const titleEl = container.querySelector('#bcal-month-title');
    const gridEl = container.querySelector('#bcal-grid');
    const detailEl = container.querySelector('#bcal-detail');

    const renderDetail = (dateStr) => {
        detailEl.textContent = '';
        const info = SiteRules.business(dateStr);
        const label = `${dateStr.slice(0, 4)}年${SiteRules.formatDateJa(dateStr)}`;
        const head = document.createElement('div');
        head.className = 'bcal-detail-date';
        head.textContent = label;

        const status = document.createElement('div');
        status.className = 'bcal-detail-status ' + (info.state === 'open' ? 'is-open' : info.state === 'closed' ? 'is-closed' : 'is-unknown');
        if (info.state === 'open') {
            const extra = info.reason ? `（${info.reason}）` : '';
            status.textContent = `営業日${extra}：10:00〜15:00（ドッグラン 9:00〜16:00）`;
        } else if (info.state === 'closed') {
            status.textContent = `${info.reason || '休業日'}のためお休みです`;
        } else {
            status.textContent = info.reason;
        }
        detailEl.append(head, status);

        if (info.state === 'open' && dateStr >= minReserve && dateStr <= maxReserve) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'bcal-reserve-btn';
            btn.textContent = 'この日でWEB予約する';
            btn.addEventListener('click', () => {
                if (typeof window.openReservationModal === 'function') {
                    window.openReservationModal({ date: dateStr });
                }
            });
            detailEl.appendChild(btn);
        }
    };

    const renderMonth = () => {
        const m = months[activeTab];
        titleEl.textContent = `${m.year}年${m.month}月`;
        gridEl.textContent = '';
        const firstWeekday = new Date(Date.UTC(m.year, m.month - 1, 1)).getUTCDay();
        const daysInMonth = new Date(Date.UTC(m.year, m.month, 0)).getUTCDate();

        for (let i = 0; i < firstWeekday; i++) {
            const empty = document.createElement('span');
            empty.className = 'bcal-empty';
            gridEl.appendChild(empty);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const mm = String(m.month).padStart(2, '0');
            const dd = String(day).padStart(2, '0');
            const dateStr = `${m.year}-${mm}-${dd}`;
            const info = SiteRules.business(dateStr);
            const holidays = SiteConfig.holidays[String(m.year)] || [];
            const isHolidayOpen = info.state === 'open' && SiteRules.regularClosed(dateStr) && holidays.includes(`${mm}-${dd}`);
            const isTempOpen = info.state === 'open' && Boolean(info.reason);

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'bcal-day';
            btn.dataset.bcalDate = dateStr;
            if (info.state === 'closed') btn.classList.add('is-closed');
            else if (info.state === 'unknown') btn.classList.add('is-unknown');
            else if (isHolidayOpen || isTempOpen) btn.classList.add('is-special');
            if (dateStr === today) btn.classList.add('is-today');
            if (dateStr === selectedDate) btn.classList.add('is-selected');

            const num = document.createElement('span');
            num.textContent = String(day);
            btn.appendChild(num);

            const subText = info.state === 'closed' ? '休'
                : info.state === 'unknown' ? '確認'
                : isHolidayOpen ? '祝営'
                : isTempOpen ? '臨営' : '';
            if (subText) {
                const sub = document.createElement('span');
                sub.className = 'bcal-day-sub';
                sub.textContent = subText;
                btn.appendChild(sub);
            }

            btn.addEventListener('click', () => {
                selectedDate = dateStr;
                renderMonth();
                renderDetail(dateStr);
            });
            gridEl.appendChild(btn);
        }
    };

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            activeTab = Number(btn.dataset.bcalTab);
            tabBtns.forEach((b, i) => {
                const isAct = i === activeTab;
                b.classList.toggle('is-active', isAct);
                b.setAttribute('aria-selected', String(isAct));
            });
            const m = months[activeTab];
            selectedDate = activeTab === 0 ? today : `${m.year}-${String(m.month).padStart(2, '0')}-01`;
            renderMonth();
            renderDetail(selectedDate);
        });
    });

    renderMonth();
    renderDetail(selectedDate);
}

// ▼ 営業時間連動の「当日電話ガイド」
function initPhoneGuidance() {
    const now = japanDate();
    const todayStr = dateKey(now);
    const hour = now.getUTCHours();
    const openNow = !BusinessSettings.emergencyClose && !isClosedDate(todayStr) && hour >= BusinessSettings.openHour && hour < BusinessSettings.closeHour;
    const nextOpen = SiteRules.nextOpenDate(todayStr);

    let guideText = '';
    if (openNow) {
        guideText = 'ただいまお電話受付中（10:00〜15:00）／当日予約もお電話で承ります';
    } else if (!BusinessSettings.emergencyClose && !isClosedDate(todayStr) && hour < BusinessSettings.openHour) {
        guideText = `本日 ${BusinessSettings.openHour}:00〜 お電話受付開始です`;
    } else if (nextOpen) {
        guideText = `現在は受付時間外です（次回営業日：${SiteRules.formatDateJa(nextOpen)} 10:00〜）`;
    } else {
        guideText = 'お電話受付：営業日 10:00〜15:00';
    }

    const footerGuide = document.getElementById('footer-phone-guide');
    if (footerGuide) {
        footerGuide.textContent = guideText;
        footerGuide.classList.toggle('is-live', openNow);
    }

    const dockTel = document.querySelector('.dock-tel-btn');
    if (dockTel) {
        dockTel.classList.toggle('is-live', openNow);
        dockTel.setAttribute('title', guideText);
    }
}

// ▼ 「家族・友達にLINEで共有」カード（フッター直上に自動配置）
function initShareCard() {
    const footerContainer = document.getElementById('footer-container');
    if (!footerContainer || document.getElementById('site-share-card')) return;

    const section = document.createElement('section');
    section.id = 'site-share-card';
    section.className = 'site-share-section';
    section.setAttribute('aria-label', 'ページを共有');

    const shareUrl = location.href.split('#')[0];
    const lineShareHref = 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(shareUrl);

    section.innerHTML = `
        <div class="site-share-card">
            <div class="share-card-text">
                <span class="share-card-kicker">SHARE</span>
                <p class="share-card-title">家族や友達とお出かけ相談しませんか？</p>
            </div>
            <div class="share-card-actions">
                <a class="share-btn share-btn-line" target="_blank" rel="noopener noreferrer">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.54 1.48 4.8 3.79 6.26-.15.56-.56 2.02-.64 2.34-.1.39.14.39.3.28.12-.08 1.98-1.35 2.78-1.9.88.24 1.82.37 2.77.37 5.52 0 10-3.58 10-8s-4.48-8.35-10-8.35z"/></svg>
                    <span>LINEで共有する</span>
                </a>
                <button type="button" class="share-btn share-btn-copy" id="share-copy-url-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                    <span>URLをコピー</span>
                </button>
            </div>
            <p id="share-copy-status" class="share-copy-status" aria-live="polite"></p>
        </div>
    `;
    section.querySelector('.share-btn-line').href = lineShareHref;

    const copyBtn = section.querySelector('#share-copy-url-btn');
    const copyStatus = section.querySelector('#share-copy-status');
    copyBtn.addEventListener('click', async () => {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(shareUrl);
            } else {
                const ta = document.createElement('textarea');
                ta.value = shareUrl;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
            }
            copyStatus.textContent = 'このページのURLをコピーしました！';
        } catch {
            copyStatus.textContent = 'コピーに失敗しました。ブラウザの共有ボタンをお試しください。';
        }
    });

    footerContainer.before(section);
}

// ▼ URLパラメータ（?reserve=bbq / restaurant / fishing）で直接予約モーダルを開く
function initUrlReserveParam() {
    const params = new URLSearchParams(location.search);
    const key = (params.get('reserve') || '').toLowerCase();
    if (!key || typeof window.openReservationModal !== 'function') return;
    const map = { bbq: '手ぶらBBQ', restaurant: 'レストラン', fishing: '釣り堀・お食事' };
    window.openReservationModal({ plan: map[key] || undefined });
}



