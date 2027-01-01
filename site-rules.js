const SiteRules = {
    today(now = new Date()) {
        return new Date(now.getTime() + 32400000).toISOString().slice(0, 10);
    },
    validDate(date) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
        const parsed = new Date(date + 'T00:00:00Z');
        return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
    },
    addDays(date, days) {
        const parsed = new Date(date + 'T00:00:00Z');
        parsed.setUTCDate(parsed.getUTCDate() + days);
        return parsed.toISOString().slice(0, 10);
    },
    regularClosed(date, config = SiteConfig) {
        const parsed = new Date(date + 'T00:00:00Z');
        const month = parsed.getUTCMonth() + 1;
        const weekday = parsed.getUTCDay();
        const rules = config?.scheduleRules || {};
        const noHolidayMonths = Array.isArray(rules.noHolidayMonths) ? rules.noHolidayMonths : [7, 8];
        const winterMonths = Array.isArray(rules.winterMonths) ? rules.winterMonths : [12, 1, 2];
        const winterClosedWeekdays = Array.isArray(rules.winterClosedWeekdays) ? rules.winterClosedWeekdays : [2, 3];
        const regularClosedWeekdays = Array.isArray(rules.regularClosedWeekdays) ? rules.regularClosedWeekdays : [];
        const regularClosedNthWeekdays = Array.isArray(rules.regularClosedNthWeekdays) ? rules.regularClosedNthWeekdays : ['2-2', '4-2'];

        if (noHolidayMonths.includes(month)) return false;
        if (winterMonths.includes(month)) return winterClosedWeekdays.includes(weekday);
        const nthKey = `${Math.ceil(parsed.getUTCDate() / 7)}-${weekday}`;
        return regularClosedWeekdays.includes(weekday) || regularClosedNthWeekdays.includes(nthKey);
    },
    business(date, config = SiteConfig) {
        const unknown = { state: 'unknown', reason: '営業日を確認中です。お電話でお問い合わせください。' };
        if (!this.validDate(date)) return { state: 'closed', reason: '正しい日付を選択してください。' };
        const exception = config.exceptions[date];
        const rules = config?.scheduleRules || {};
        const yearEndClosed = Array.isArray(rules.yearEndClosed) ? rules.yearEndClosed : ['12-31', '01-01', '01-02', '01-03'];
        const substituteOnHoliday = rules.substituteOnHoliday !== false;
        const fixed = yearEndClosed.includes(date.slice(5));
        if (exception && !['open', 'closed'].includes(exception.state)) return unknown;
        if (exception?.state === 'closed') return { state: 'closed', reason: exception.reason || '臨時休業' };
        if (fixed) return exception?.state === 'open' ? unknown : { state: 'closed', reason: '年末年始休業' };
        const holidays = config.holidays[date.slice(0, 4)];
        if (!Array.isArray(holidays) || holidays.length < 16) return unknown;
        const previous = this.addDays(date, -1);
        const holiday = holidays.includes(date.slice(5));
        const previousHoliday = holidays.includes(previous.slice(5));
        const substitute = substituteOnHoliday && this.regularClosed(previous, config) && previousHoliday;
        if (substitute && holiday) return unknown;
        if (exception?.state === 'open') return { state: 'open', reason: exception.reason || '臨時営業' };
        const closedToday = substitute || (this.regularClosed(date, config) && !(substituteOnHoliday && holiday));
        if (closedToday) return { state: 'closed', reason: substitute ? '振替休業' : '定休日' };
        return { state: 'open', reason: '' };
    },
    formatDateJa(date) {
        if (!this.validDate(date)) return '';
        const parsed = new Date(date + 'T00:00:00Z');
        const days = ['日', '月', '火', '水', '木', '金', '土'];
        return `${parsed.getUTCMonth() + 1}月${parsed.getUTCDate()}日（${days[parsed.getUTCDay()]}）`;
    },
    nextOpenDate(fromDate, config = SiteConfig) {
        if (!this.validDate(fromDate)) return '';
        for (let i = 1; i <= 31; i++) {
            const candidate = this.addDays(fromDate, i);
            if (this.business(candidate, config).state === 'open') return candidate;
        }
        return '';
    },
    dateUnavailableMessage(plan, date, now = new Date(), config = SiteConfig) {
        if (!this.validDate(date)) return 'ご希望日を選択してください。';
        const today = this.today(now);
        const label = this.formatDateJa(date);
        const business = this.business(date, config);
        if (date < today) return `申し訳ございません。${label}は過去の日付のためご予約いただけません。`;
        if (date === today) return `申し訳ございません。当日（${label}）のご予約はWEBでは承っておりません。お電話にてお問い合わせください。`;
        if (date > this.addDays(today, 30)) return `申し訳ございません。${label}は受付期間外です。WEB予約は翌日から30日先までとなっております。`;
        if (business.state === 'closed') {
            const reason = business.reason || '休業日';
            return `申し訳ございません。${label}は${reason}のためご予約いただけません。`;
        }
        if (business.state === 'unknown') {
            return `申し訳ございません。${label}は営業日を確認中のため、WEB予約を停止しております。お電話でお問い合わせください。`;
        }
        if (plan === '手ぶらBBQ' && ['01', '02'].includes(date.slice(5, 7))) {
            return `申し訳ございません。手ぶらBBQは1月・2月休止のため${label}はご予約いただけません（3月営業再開）。`;
        }
        return '';
    },
    dateError(plan, date, now = new Date(), config = SiteConfig) {
        if (!this.validDate(date)) return '来店日を選択してください。';
        const today = this.today(now);
        if (date < this.addDays(today, 1) || date > this.addDays(today, 30)) return 'WEB予約は日本時間の翌日から30日先までです。当日はお電話ください。';
        const business = this.business(date, config);
        if (business.state !== 'open') return business.reason;
        if (plan === '手ぶらBBQ' && ['01', '02'].includes(date.slice(5, 7))) return 'BBQは1月・2月休止、3月営業再開です。';
        return '';
    },
    count(value) {
        return /^\d+$/.test(String(value)) && Number.isSafeInteger(Number(value));
    },
    normalizePhone(value) {
        return String(value ?? '')
            .trim()
            .replace(/[０-９]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
            .replace(/[＋]/g, '+')
            .replace(/[－ー―‐]/g, '-')
            .replace(/[（]/g, '(')
            .replace(/[）]/g, ')')
            .replace(/　/g, ' ');
    },
    validPhone(value) {
        const normalized = this.normalizePhone(value);
        if (!/^[+\d\s()-]{10,20}$/.test(normalized)) return false;
        if (normalized.indexOf('+') > 0 || (normalized.match(/\+/g) || []).length > 1) return false;
        const digits = normalized.replace(/\D/g, '');
        if (normalized.startsWith('+')) return digits.length >= 10 && digits.length <= 15;
        return /^0\d{9,10}$/.test(digits);
    },
    reservationErrorDetail(values, now = new Date()) {
        if (!SiteConfig.plans.includes(values.plan)) return { field: 'plan', message: '利用プランを選択してください。' };
        if (values.plan === '手ぶらBBQ' && !SiteConfig.courses.includes(values.course)) return { field: 'course', message: 'BBQコースを選択してください。' };
        if (!this.validDate(values.date)) return { field: 'date', message: 'ご希望日をカレンダーから選択してください。' };
        const dateMessage = this.dateUnavailableMessage(values.plan, values.date, now);
        if (dateMessage) return { field: 'date', message: dateMessage };
        if (!SiteConfig.times.includes(values.time)) return { field: 'time', message: 'ご希望時間を10:00〜14:00の30分間隔で選択してください。' };
        const counts = [values.adult, values.child, values.infant];
        const total = counts.reduce((sum, value) => sum + Number(value), 0);
        if (!counts.every(value => this.count(value)) || !Number.isSafeInteger(total) || total <= 0) return { field: 'people', message: '人数は0以上の整数で入力し、合計1名以上にしてください。' };
        if (values.plan === '手ぶらBBQ' && values.dog !== '' && !this.count(values.dog)) return { field: 'dog', message: 'わんちゃんの頭数は0以上の整数で入力してください。' };
        if (!values.name.trim()) return { field: 'name', message: '代表者名を入力してください。' };
        if (!this.validPhone(values.phone)) return { field: 'phone', message: '正しい電話番号（10〜11桁）を入力してください。' };
        if (!values.policy) return { field: 'policy', message: 'キャンセルポリシーを確認し、同意にチェックを入れてください。' };
        return null;
    },
    reservationError(values, now = new Date()) {
        const detail = this.reservationErrorDetail(values, now);
        return detail ? detail.message : '';
    },
    message(values) {
        const lines = ['【七宗遊園 WEB予約リクエスト】', `■ 希望プラン: ${values.plan}`, `■ 希望日時: ${values.date} ${values.time}`, `■ 人数: 大人（中学生以上）${values.adult}名 / 子ども（1歳〜小学生）${values.child}名 / 乳児（1歳未満）${values.infant}名`];
        if (values.plan === '手ぶらBBQ') lines.push(`■ BBQコース: ${values.course}`, `■ 犬: ${values.dog || 0}頭`);
        lines.push(`■ 代表者名: ${values.name.trim()} 様`, `■ 電話番号: ${this.normalizePhone(values.phone)}`);
        if (values.notes.trim()) lines.push(`■ その他・要望: ${values.notes.trim()}`);
        lines.push('※送信時点では予約未確定です。店舗からの返信で確定します。');
        return lines.join('\n');
    },
    activeNotices(date, home, config = SiteConfig) {
        return config.notices.filter(notice => notice.visible === true && this.validDate(notice.start) && this.validDate(notice.end) && notice.start <= date && date <= notice.end && (notice.importance === 'important' || (home && notice.importance === 'normal')));
    },
    safeLink(value) {
        try {
            const url = new URL(value);
            return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
        } catch { return null; }
    }
};
