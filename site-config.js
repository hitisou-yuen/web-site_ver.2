const SiteConfig = {
    holidaySource: 'https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html',
    holidayVerifiedOn: '2026-12-11',
    holidays: {
        2026: ['01-01', '01-12', '02-11', '02-23', '03-20', '04-29', '05-03', '05-04', '05-05', '05-06', '07-20', '08-11', '09-21', '09-22', '09-23', '10-12', '11-03', '11-23'],
        2027: ['01-01', '01-11', '02-11', '02-23', '03-21', '03-22', '04-29', '05-03', '05-04', '05-05', '07-19', '08-11', '09-20', '09-23', '10-11', '11-03', '11-23']
    },
    scheduleRules: {
        noHolidayMonths: [7, 8],
        winterMonths: [12, 1, 2],
        winterClosedWeekdays: [2, 3],
        regularClosedWeekdays: [],
        regularClosedNthWeekdays: ['2-2', '4-2'],
        yearEndClosed: ['12-31', '01-01', '01-02', '01-03'],
        substituteOnHoliday: true
    },
    exceptions: {},
    notices: [],
    times: ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00'],
    plans: ['釣り堀・お食事', 'レストラン', '手ぶらBBQ'],
    courses: ['スタンダード（3,000円）', 'ボリューム（4,000円）', 'プレミアム（5,000円）']
};
