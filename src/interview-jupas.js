// Only programme-specific arrangements for local 2027/28 JUPAS applicants.
// Selection and interview format are independent. Alternatives stay in the text;
// the tags only describe confirmed activities. Do not infer dates from a month.
const details = new Map();

function register(codes, sources, note, tags = [], dates = [], conflict = false) {
  for (const code of codes.split(' ')) {
    const item = { note, sources };
    if (tags.length) item.tags = tags;
    if (dates.length) item.dates = dates;
    if (conflict) item.conflict = true;
    details.set('JS' + code, item);
  }
}

function event(day, label, end) {
  return { date: '2027-' + day, label, ...(end && { end: '2027-' + end }) };
}

const group = ['group'];
const jupas = (school, code) => ['聯招 · ' + code + ' 課程要求', 'https://www.jupas.edu.hk/tc/programme/' + school + '/' + code + '/'];

// These independent sources differ in scope or in the requirement itself.
const baptist = ['浸大 · 2027 聯招初步面試時間表', 'https://admissions.hkbu.edu.hk/admissions/hkdse.html'];
const city = ['城大 · 本地聯招面試安排', 'https://www.cityu.edu.hk/admo/interview-arrangements-local-jupas-applicants?field_tags=3'];
register('1102', [jupas('cityuhk', 'JS1102'), city],
  '聯招列明可能需要面試或測試，城大本地聯招表則列明毋須面試。請向學系確認是否需要測試，並留意個別通知。', [], [], true);
register('2940', [jupas('hkbu', 'JS2940'), baptist],
  '聯招列明不設面試，浸大初步時間表卻列出 2027 年 7 月底面試。請預留時間並留意浸大電郵或短訊。', [], [], true);
register('2950', [jupas('hkbu', 'JS2950'), baptist,
  ['浸大 · 自訂主修入學要求', 'https://admissions.hkbu.edu.hk/programmes/transdisciplinary-individualised-pathway-programmes/bachelor-of-arts-science-and-technology-hons-in-individualised-major-year1.html']],
  '聯招面試欄列按甄選邀請，但同頁其他入學要求及浸大課程頁均要求提交作品集並參加面試。請先備妥作品集，向學系確認提交期限。面試暫列 2027 年 6 月及 7 月底。', ['portfolio'], [], true);

function hkbu(codes, timing, extra = '', tags) {
  for (const code of codes.split(' ')) {
    register(code, [baptist, jupas('hkbu', 'JS' + code)],
      '浸大暫定於 2027 年 ' + timing + '面試。' + extra + '入選者通常於面試前約一星期收到電郵或短訊。', tags);
  }
}
const music = '按課程指示提交作品集或參加考試、面試、試演，可能涉及多項。';
hkbu('2030', '5 月或 7 月底', music);
hkbu('2050', '5 至 6 月或 7 月底', music);
hkbu('2110 2120', '6 月');
hkbu('2330', '7 月底', '準備數碼作品集，按要求於面試前提交或面試時介紹。', ['portfolio']);
hkbu('2340', '6 月或 7 月底', '須提交相關作品集，入選者另需試演及面試。', ['portfolio', 'audition']);
hkbu('2370', '7 月底', '準備數碼作品集和少於 200 字的入讀意向書，說明報讀原因及職業目標。', ['portfolio']);
hkbu('2410 2420', '6 月或 7 月底');
hkbu('2660', '7 月底', '除中文和英文外，亦能使用其他語言的申請人可能獲邀。');
hkbu('2810', '6 月或 7 月底', '須提交作品集，入選者另須完成實作測試及面試。', ['portfolio', 'test']);
hkbu('2920 2930', '6 月或 7 月底', '申請人須提交作品集，亦可能獲邀面試。', ['portfolio']);
hkbu('2960', '7 月底');

const sfu = ['聖方濟各大學 · 聯招面試及通知', 'https://sfu.edu.hk/en/admission/admission/sssdp-undergraduate-programmes-year-1-entry-/index.html'];
for (const code of ['SA01', 'SA02', 'SA03', 'SA04', 'SA05', 'SA06']) {
  const all = ['SA02', 'SA04', 'SA05'].includes(code);
  register(code, [jupas('sssdp', 'JS' + code), sfu],
    (all ? '聯招列明所有申請人均須面試，請按必須出席準備。' : '') +
    '校方列出 2027 年 7 月下旬面試，放榜後以電郵及短訊通知入選者。' +
    (all ? '如未收到通知，請向教務處確認，切勿自行當作免試。' : ''));
}

const edu = [
  ['教大 · 各科面試及測試形式', 'https://www.apply.eduhk.hk/ug/jupas_interview'],
  ['教大 · 2027 聯招日程', 'https://www.apply.eduhk.hk/ug/jupas_dates']
];
const eduRounds = [
  event('06-14', '教大放榜前一輪（暫定，按邀請）', '06-18'),
  event('07-22', '教大放榜後主輪（按邀請）', '07-23')
];
function eduhk(codes, format, tags) {
  for (const code of codes.split(' ')) {
    const teacher = code.startsWith('80') || code === '8507';
    const sources = teacher ? [...edu, ['教大 · 教師教育面試要求', 'https://iday.eduhk.hk/sites/default/files/2026-11/2026%20Info%20Day_JUPAS%20Talk_FINAL_Optimized.pdf#page=22']] : edu;
    register(code, sources, (teacher ? '入讀此教師教育課程須參加面試。' : '') + format +
      '面試日程列出全校時段，實際場次以教大電郵邀請為準。', tags, eduRounds);
  }
}
eduhk('8001 8685', '英語個人試演及面試約 10 至 15 分鐘。須提交申請人資料表，帶備身份證及音樂證書正本供核對。', ['audition']);
const visual = '個人面試約 7 分鐘。須按通知預先上載作品並於面試時展示最多 3 件個人作品。未取得文憑試視覺藝術第 4 級或以上者另須參加約 3 小時實作測試。';
eduhk('8002', '以英語或英語及粵語進行。' + visual, ['portfolio']);
eduhk('8686', '以英語進行。' + visual, ['portfolio']);
eduhk('8003', '粵語小組面試，每組 6 人，約 20 分鐘。評核專業素質、溝通、態度及思考能力。', group);
eduhk('8004 8651 8675 8702', '英語小組面試約 40 分鐘。', group);
eduhk('8005', '普通話及英語個人匯報與小組討論，約 20 至 25 分鐘。', group);
eduhk('8006 8507', '小組面試約 1 小時，分為自我介紹及小組活動兩部分，使用英語及／或粵語。', group);
eduhk('8007 8012 8663', '英語小組面試約 25 分鐘。', group);
eduhk('8008 8009 8714', '粵語及英語個人面試約 20 分鐘。');
eduhk('8010', '全程約 4 小時，先筆試，再分組進行小組面試及體能測試。每組 4 至 6 人，先用英語發言 1 分鐘，再用粵語討論。體測包括仰臥起坐、坐地前伸、引體向上或屈臂懸垂，以及捷泳和蛙泳各 25 米。', ['written', 'group', 'physical']);
eduhk('8011', '英語及粵語個人面試約 40 分鐘。');
eduhk('8013', '英語小組面試約 30 分鐘。', group);
eduhk('8674', '普通話小組面試約 40 分鐘。', group);
eduhk('8687', '粵語、英語及普通話小組面試約 25 分鐘。', group);
eduhk('8688', '英語小組面試約 45 分鐘。', group);
eduhk('8726', '個人面試約 15 至 25 分鐘，使用英語及粵語或普通話。');
eduhk('8727', '英語及粵語個人和小組面試約 35 分鐘。', group);

const hongKong = ['港大 · 2027 聯招面試時間表', 'https://admissions.hku.hk/apply/jupas/interview'];
function hku(codes, note, dates) {
  register(codes, [hongKong], note + '港大優先考慮 Band A，實際場次由學院確認。', [], dates);
}
const oneSession = '如設兩輪，一般只需出席一輪。';
const early = '獲邀者宜參加放榜前面試，表現出色可獲優先考慮。';
hku('6004 6028 6236 6157', '面試安排在 6 月中及 7 月底。' + oneSession);
hku('6016', '面試安排在 6 月及 7 月底。' + oneSession);
hku('6042', '面試安排在 5 月底及 7 月底。' + oneSession);
hku('6054', '7 月中至下旬面試，獲選者及文憑試英文第 3 級的申請人可能獲邀。');
hku('6133 6286 6298', '1 至 6 月及 7 月中至下旬面試。' + oneSession);
hku('6755 6767 6781 6793 6808 6846 6860 6884 6896', '6 月中面試。' + early);
hku('6107 6066 6080 6092', '放榜後於 7 月底面試。');
hku('6303 6315 6339 6353 6377 6937 6987', '5 或 6 月面試。' + early);
hku('6365', '港大時間表列明面試安排待公布。');
hku('6688', '1 月或 6 月至 7 月初面試。' + early);
hku('6858', '1 至 2 月或 6 月至 7 月初面試。' + early);
hku('6731', '面試時段為 6 月中至 7 月底。');
hku('6810', '港大時間表未列此科的放榜前後場次，請以個別邀請為準。');
hku('6743', '1 至 6 月面試。' + early);
hku('6200 6224 6248 6999', '1 月、6 月或放榜後 7 月面試。');
hku('6602', '1 至 6 月及放榜後 7 月面試。' + oneSession);

const before = (day, end) => event('06-' + day, '港大放榜前面試（按邀請）', end && '06-' + end);
const after = (day, end) => event('07-' + day, '港大放榜後面試（按邀請）', end && '07-' + end);
hku('6078 6406', '放榜後於 7 月 19 至 23 日面試。', [after('19', '23')]);
hku('6250', '面試日期為 6 月 7 至 8 日、10 至 11 日及 7 月 21 至 22 日。' + oneSession,
  [before('07', '08'), before('10', '11'), after('21', '22')]);
hku('6418 6468', '面試日期為 6 月 7 至 11 日、14 至 18 日、21 至 25 日及 7 月 19 至 23 日。' + oneSession,
  [before('07', '11'), before('14', '18'), before('21', '25'), after('19', '23')]);
hku('6456 6626', '面試日期為 6 月 14 至 16 日及 7 月 21 日。' + oneSession, [before('14', '16'), after('21')]);
hku('6482', '面試日期為 6 月 17 至 18 日及 7 月 22 至 23 日。' + oneSession, [before('17', '18'), after('22', '23')]);
hku('6494', '面試日期為 6 月 18 日及 7 月 23 日。' + oneSession, [before('18'), after('23')]);
hku('6949', '面試日期為 6 月 17 日及 7 月 23 日。' + oneSession, [before('17'), after('23')]);
hku('6925', '放榜後於 7 月 21 日面試。', [after('21')]);
hku('6274', '放榜前於 6 月 14 至 16 日面試。', [before('14', '16')]);
hku('6822', '放榜前於 6 月 17 至 18 日面試。', [before('17', '18')]);

const cuhk = ['中大 · 聯招面試常見問題', 'https://admission.cuhk.edu.hk/application/jupas/faq/'];
register('4501 4502', [['中大醫學院 · 醫科及環球醫學領袖面試', 'https://www.med.cuhk.edu.hk/study/prospective-students/undergraduate-study/programme-and-admission/mbchb-and-gps/admissions/interview']],
  '兩名考官以英語進行約 15 分鐘個人面試，一般須親身出席。5 月 14、21、28 日為獲選 Band A 考生，6 月 11 日供聯招特別計劃，7 月 27 日為放榜後場次。按邀請出席。', [],
  [...['14', '21', '28'].map(day => event('05-' + day, '中大醫科面試（獲選 Band A）')),
    event('06-11', '中大醫科面試（聯招特別計劃）'), event('07-27', '中大醫科放榜後面試（按邀請）')]);
register('4082', [jupas('cuhk', 'JS4082'), cuhk],
  '須交試演影片、音樂考試成績及證書，並參加入學筆試。建議在聯招附加資料交代音樂經驗，可附近期曲目及推薦信。', ['audition', 'written']);

const ust = ['科大 · 聯招必須面試課程及通知', 'https://join.hkust.edu.hk/admissions/jupas'];
const checkUst = '科大列明面試是取錄條件，只會向獲甄選者發出邀請。請留意個人電郵、聯招訊息匣和短訊。2027 年場次以新通知為準。';
register('5101 5118 5313 5331 5332 5814 5822 5901', [ust], checkUst);
register('5711', [ust, jupas('hkust', 'JS5711')],
  '須提交設計與科技項目經驗文件（DTP）、學生學習概覽（SLP）或其他經驗及成就（OEA）其中一項。入選者須參與面試／團隊設計挑戰，日期以科大通知為準。');
register('5712', [ust, jupas('hkust', 'JS5712')],
  '須上載自訂修讀計劃書，說明個人興趣、經驗及擬修科目如何配合學習目標。' + checkUst);

const polyPage = 'https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-interview-arrangement';
function poly(page, codes, note, tags, supporting = []) {
  const source = ['理大 · 2027/28 聯招面試及評核', polyPage + (page ? '?page=' + page : '')];
  const shortlist = ['3060', '3080', '3214'].includes(codes) ? '' :
    '如設放榜後評核，請於 7 月 21 日登入理大 eAdmission 查閱入選名單。';
  register(codes, [source, ...supporting], note + shortlist, tags);
}
poly(0, '3000 3003', '6 或 7 月按需要邀請合適申請人，英語小組或個人面試約 15 至 30 分鐘。');
poly(0, '3006', '6 或 7 月按甄選邀請，英語個人或小組面試約 20 至 30 分鐘。');
poly(0, '3007', '如有需要，7 月底安排約 10 至 15 分鐘中英語面對面個人或小組面試。');
poly(0, '3030', '放榜後按需要邀請入選者面試。面授或網上進行約 15 至 30 分鐘，使用英語及／或粵語。');
poly(0, '3050', '放榜前後可安排英語小組或個人面試及評核，約 15 至 45 分鐘。優先考慮 Band A、B，文憑試表現出色者或獲豁免面試。');
poly(0, '3060', '6 月放榜前邀請合適的 Band A 申請人，英語小組或個人面試約 15 分鐘，不設補試或提早面試。');
poly(1, '3070', '7 或 8 月按甄選邀請參加英語小組面試，約 15 至 25 分鐘。', group);
poly(1, '3080', '6 月英語小組面試約 30 分鐘，不設補試或提早面試。', group);
poly(1, '3130', '考慮獲選 Band A 及 B 申請人，放榜前後均可安排評核。面對面英語小組面試約 20 至 30 分鐘。', group);
poly(1, '3211', '放榜後只邀請收生分數相同的 Band A 及 B 申請人參加英語個人面試，約 15 分鐘。');
poly(1, '3214', '預計 1 至 6 月進行。獲選 Band A 申請人須提交設計作品集，並按通知接受能力傾向測試及／或面試。英語個人或小組面試約 20 分鐘。', ['portfolio']);
poly(2, '3220', '6 或 7 月按甄選邀請，英語小組面試約 30 至 45 分鐘。', group);
poly(2, '3223', '6 或 7 月按甄選邀請，英語小組或個人討論約 30 至 45 分鐘。');
poly(2, '3242', '放榜後優先考慮 Band A，英語及粵語個人或小組面試約 20 至 40 分鐘。');
poly(2, '3250', '只考慮 Band A，放榜後獲選者可能獲邀參加面對面或網上小組面試。英語及粵語，約 1 小時。', group);
poly(2, '3255', '放榜後如有需要，邀請入選者參加英語個人或小組面試，約 30 分鐘。');
poly(3, '3310', '修讀旅遊與款待的 Band A 申請人會獲安排放榜前面試，其他合資格申請人可於放榜後獲邀。英語個人面試約 20 分鐘，在理大或網上進行。');
poly(3, '3337', '5 至 7 月可邀請 Band A 申請人參加個人或小組面試。粵語及英語，約 1 小時，可面對面或網上進行。', [],
  [['理大 · 精神健康護理學入學要求', 'https://www.polyu.edu.hk/study/ug/jupas/2027/js3337']]);
poly(3, '3375', '放榜後一般只邀請 Band A，英語個人或小組面試約 15 分鐘。');
poly(3, '3569', '只考慮 Band A。一般須於 6 月中提交作品集，成績優異者或可獲豁免提交。放榜後按甄選邀請，7 月中至月底進行約 15 至 20 分鐘英語個人面試，須介紹實體或數碼作品集及適用的模型。', ['portfolio'],
  [['理大設計學院 · 作品集指引', 'https://www.sd.polyu.edu.hk/admission/JUPASInformationSheet_2027-28.pdf']]);
poly(3, '3624', '只考慮 Band A。放榜後按甄選邀請參加英語面試及／或測試，約 1.5 小時。');
poly(3, '3636', '放榜後只邀請獲選 Band A 申請人參加中英語能力傾向測試，約 1 小時。', ['test']);
poly(3, '3648', '5 至 8 月考慮邀請 Band A 申請人參加粵語及英語小組面試，約 1 小時。評核溝通能力、報讀動機及對護理的認識。', group,
  [jupas('polyu', 'JS3648'), ['理大 · 護理學入學要求', 'https://www.polyu.edu.hk/study/ug/jupas/2027/js3648']]);
poly(4, '3739', '放榜後一般只邀請 Band A，英語個人或小組面試約 15 分鐘。');
poly(4, '3789 3791', '放榜後邀請獲選 Band A 申請人參加英語小組面試，約 20 分鐘。', group);
poly(4, '3868', '7 月一般只邀請 Band A，英語小組或個人討論約 30 分鐘。');
poly(4, '3923 3997', '放榜後如有需要，邀請入選者參加英語個人或小組面試，約 30 分鐘。');

const citySchedule = ['城大 · 2027 本地聯招面試形式', 'https://www.cityu.edu.hk/admo/interview-arrangements-local-jupas-applicants'];
register('1061 1062 1063 1070 1071 1072 1074 1104 1108 1120 1123 1202 1207 1208 1216 1217 1219', [citySchedule],
  '城大列明有需要時才安排面試。課程表未指定日期或形式，請留意個別通知。');
function cityGroup(codes, time) {
  register(codes, [citySchedule], '暫定於 ' + time + '邀請入選者參加英語小組面試。', group);
}
cityGroup('1001', '6 月中');
cityGroup('1007', '6 月初');
cityGroup('1017 1018 1019', '6 或 7 月');
cityGroup('1026 1027', '7 月');
cityGroup('1050 1051 1052 1053', '7 月上至中旬');
cityGroup('1205', '7 月初');
cityGroup('1210', '7 月中');
register('1000', [citySchedule], '獲選者於 6 月初至中旬按通知準備英語面試影片。');
register('1002', [citySchedule], '暫定於 6 月中邀請入選者參加英語面試。');
register('1005', [citySchedule], '5 月 27 至 28 日按甄選邀請參加英語小組面試。', group,
  [event('05-27', '城大管理學英語小組面試（按邀請）', '05-28')]);
register('1113', [citySchedule], '7 月底至 8 月初按甄選邀請參加中英語小組面試。', group);
register('1200', [citySchedule], '6 月按甄選邀請參加英語個人面試。');
register('1201', [citySchedule], '5 月初至中旬按甄選邀請，可能包括英語小組或個人面試。');
register('1206', [citySchedule], '6 月按甄選邀請參加約 40 分鐘英語小組面試。', group);
register('1801', [citySchedule, jupas('cityuhk', 'JS1801')],
  '所有申請人均須在面試階段前完成網上情境判斷測試（CASPer）。獲選者於 7 月 22 至 25 日按邀請參加英語多站式個人面試（MMI）。', ['test'],
  [event('07-22', '城大獸醫學多站式面試（按邀請）', '07-25')]);

const twc = ['東華學院 · 2027/28 招生簡章面試問答', 'https://www.twc.edu.hk/uploads/files/admission/2027-28_Prospectus.pdf#page=33'];
for (const code of ['ST01', 'ST02', 'ST03', 'ST04', 'ST05', 'ST06', 'ST07', 'ST08']) {
  const preferred = code === 'ST04' || code === 'ST05';
  register(code, [twc, jupas('sssdp', 'JS' + code)],
    '東華學院可於放榜後的 7 月下旬邀請合資格者面試。' + (preferred ? '面試邀請優先考慮獲選 Band A 申請人。' : '') +
    '未獲邀者仍會獲考慮取錄。獲邀者須帶身份證或護照正本及電郵列明的文件。');
}

const hsu = 'https://admission.hsu.edu.hk/undergraduate-admissions/year-1-entry/hkdse-sssdp/admission-policy/';
register('SH01', [['恒大 · 供應鏈管理入學評核', hsu + 'bachelor-of-business-administration-hons-in-supply-chain-management-jssh01/']],
  '恒大按需要邀請入選者，一般於 6 至 7 月面試。獲邀者應按電郵所列時段出席，缺席可影響取錄優先次序。');
register('SH02', [['恒大 · 精算與保險入學評核', hsu + 'bachelor-of-science-hons-in-actuarial-studies-and-insurance-jssh02/']],
  '恒大按個別情況安排筆試及面試，請按通知確認是否需要出席。');
register('SH03', [['恒大 · 應用計算入學評核', hsu + 'bachelor-of-science-hons-in-applied-computing-jssh03/']],
  '一般於 5 至 7 月按甄選邀請。請留意電郵及短訊，缺席可影響取錄優先次序。');
register('SH04', [['恒大 · 數據科學入學評核', hsu + 'bachelor-of-science-hons-in-data-science-and-business-intelligence-jssh04/']],
  '恒大按個別情況安排面試，一般於 6 至 7 月進行，入選者會收到電郵通知。課程頁列明毋須筆試。');
register('SH05', [['恒大 · 商業分析及資訊管理入學評核', hsu + 'bachelor-of-science-hons-in-business-analytics-and-information-management-jssh05/']],
  '一般於 6 至 7 月按需要邀請入選者，請留意電郵，缺席可影響取錄優先次序。');
register('SH06', [['恒大 · 藝術設計入學評核', hsu + 'bachelor-of-arts-honours-in-art-and-design-jssh06/']],
  '一般於 6 至 7 月按需要邀請入選者面試。請準備相關藝術及設計作品集，按電郵指示提交及出席。', ['portfolio']);

const lingnan = ['嶺大 · 聯招面試通知', 'https://www.ln.edu.hk/admissions/ug/your-future-begins-now-apply/jupas-applicants/jupas-interview-arrangement'];
const hkmu = ['都大 · 聯招面試公告', 'https://admissions.hkmu.edu.hk/ug/jupas-interview/'];
const guidance = new Map([
  ['香港中文大學', {sources:[cuhk], note:'中大一般在文憑試結束後或 7 月放榜後安排甄選面試。實際場次以個別邀請為準。'}],
  ['香港科技大學', {sources:[ust], note:'科大會在面試前通知入選者。請查看個人電郵、聯招訊息匣及短訊，並核對通知上的入學年份。'}],
  ['嶺南大學', {sources:[lingnan], note:'嶺大 2027 年面試日期待公布。校方優先考慮 Band A，請查看聯招登記電郵，獲邀後不設改期。'}],
  ['香港都會大學', {sources:[hkmu], note:'都大聯招面試頁標示詳情待公布。請以本年度個別電郵及短訊確認日期、形式和是否需要筆試。'}]
]);

export function jupasDetails(row) {
  if (row?.archived || row?.route !== '大學聯招（JUPAS）' || row.year !== '2027/28') return;
  const detail = details.get(row.code);
  if (detail) return detail;
  // A general invitation notice should never imply that a course has an interview.
  if (row.interview?.includes('「No」') || row.interviewLabel?.includes('無面試')) return;
  return guidance.get(row.institution);
}
