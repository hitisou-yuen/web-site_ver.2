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
    regularClosed(date) {
        const parsed = new Date(date + 'T00:00:00Z');
        const month = parsed.getUTCMonth() + 1;
        const weekday = parsed.getUTCDay();
        if (month === 8) return false;
        if (month === 12 || month <= 2) return weekday === 2 || weekday === 3;
        return weekday === 2 && [2, 4].includes(Math.ceil(parsed.getUTCDate() / 7));
    },
    business(date, config = SiteConfig) {
        const unknown = { state: 'unknown', reason: '営業日を確認中です。お電話でお問い合わせください。' };
        if (!this.validDate(date)) return { state: 'closed', reason: '正しい日付を選択してください。' };
        const exception = config.exceptions[date];
        const fixed = date.slice(5) === '12-31' || date.slice(5) <= '01-03';
        if (exception && !['open', 'closed'].includes(exception.state)) return unknown;
        if (exception?.state === 'closed') return { state: 'closed', reason: exception.reason || '臨時休業' };
        if (fixed) return exception?.state === 'open' ? unknown : { state: 'closed', reason: '年末年始休業' };
        const holidays = config.holidays[date.slice(0, 4)];
        if (!Array.isArray(holidays) || holidays.length < 16) return unknown;
        const previous = this.addDays(date, -1);
        const holiday = holidays.includes(date.slice(5));
        const previousHoliday = holidays.includes(previous.slice(5));
        const substitute = this.regularClosed(previous) && previousHoliday;
        if (substitute && holiday) return unknown;
        if (exception?.state === 'open') return { state: 'open', reason: exception.reason || '臨時営業' };
        if (substitute || (this.regularClosed(date) && !holiday)) return { state: 'closed', reason: substitute ? '振替休業' : '定休日' };
        return { state: 'open', reason: '' };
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
    reservationError(values, now = new Date()) {
        if (!SiteConfig.plans.includes(values.plan)) return '利用プランを選択してください。';
        const dateError = this.dateError(values.plan, values.date, now);
        if (dateError) return dateError;
        if (!SiteConfig.times.includes(values.time)) return '来店時刻は10:00〜14:00の30分間隔で選択してください。';
        const counts = [values.adult, values.child, values.infant];
        const total = counts.reduce((sum, value) => sum + Number(value), 0);
        if (!counts.every(value => this.count(value)) || !Number.isSafeInteger(total) || total <= 0) return '人数は0以上の整数で入力し、合計1名以上にしてください。';
        if (values.plan === '手ぶらBBQ') {
            if (!SiteConfig.courses.includes(values.course)) return 'BBQコースを選択してください。';
            if (values.dog !== '' && !this.count(values.dog)) return '犬の頭数は0以上の整数で入力してください。';
        }
        if (!values.name.trim() || !/^[+\d\s()-]{6,30}$/.test(values.phone) || values.phone.replace(/\D/g, '').length < 6) return '代表者氏名と正しい電話番号を入力してください。';
        if (!values.policy) return 'キャンセルポリシーをご確認ください。';
        return '';
    },
    message(values) {
        const lines = ['【七宗遊園 WEB予約リクエスト】', `■ 希望プラン: ${values.plan}`, `■ 希望日時: ${values.date} ${values.time}`, `■ 人数: 大人（中学生以上）${values.adult}名 / 子ども（1歳〜小学生）${values.child}名 / 乳児（1歳未満）${values.infant}名`];
        if (values.plan === '手ぶらBBQ') lines.push(`■ BBQコース: ${values.course}`, `■ 犬: ${values.dog || 0}頭`);
        lines.push(`■ 代表者名: ${values.name.trim()} 様`, `■ 電話番号: ${values.phone.trim()}`);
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
