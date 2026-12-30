// English / Georgian switch for the BRANTSY pages.
// Text marked data-i18n="key" switches language; the big hand-drawn lettering stays in English.
// The choice is kept under "brantsy_lang" ("en" or "ka"), shared with the BRANTSY Studio site.
(function () {
  const KEY = 'brantsy_lang';
  const KA = {
    // main page
    tbilisi: 'თბილისი',
    scroll: 'ჩამოსქროლე ↓',
    swipe: 'გადაფურცლე',
    studio_p: 'სქროლზე მოძრავი ვებსაიტები თბილისის ბიზნესებისთვის.',
    enter: 'შესვლა →',
    int_p: 'ატვირთე ბინის გეგმა და მიიღე ინტერიერის პირველი იდეა.',
    apps_p: 'მალე App Store-ზე.',
    soon: 'მალე',
    films_p: 'მოკლემეტრაჟიანი ფილმები, რილსები და აპები BRANTSY-ის სახელით.',
    page_soon: 'გვერდი მალე დაემატება',
    copy: '© 2026 BRANTSY · თბილისი',
    about: 'BRANTSY თბილისური ბრენდია. BRANTSY Studio ქმნის სქროლზე მოძრავ საიტებს ადგილობრივი ბიზნესებისთვის, მალე დაემატება BRANTSY-ის iPhone აპები და ფილმები.',
    privacy: 'კონფიდენციალურობა',
    cookie_settings: 'ქუქი-ფაილების პარამეტრები',
    // cookie pill
    pill: '🍪 ქუქი?',
    pill_no: 'არა',
    pill_ok: 'კარგი',
    pill_label: 'ქუქი-ფაილები და ვიზიტების სტატისტიკა',
    // privacy page
    p_title: 'კონფიდენციალურობა და ქუქი-ფაილები · BRANTSY',
    p_h1: 'კონფიდენციალურობა და ქუქი-ფაილები',
    p_intro: 'ეს გვერდი განმარტავს, რას ითვლის BRANTSY თქვენი ვიზიტისას, რატომ და როგორ შეგიძლიათ უარის თქმა. ის ეხება BRANTSY-ის სამივე საიტს: მთავარ BRANTSY გვერდს, BRANTSY Studio-ს და BRANTSY Interiors-ს.',
    p_your: 'თქვენი არჩევანი:',
    p_checking: 'მოწმდება…',
    p_accept: '⚡ მეც დამთვალეთ',
    p_decline: 'არ დამთვალოთ',
    p_h_counted: 'რა ითვლება',
    p_c1: 'რომელ გვერდებს ხსნით და რომელ ბმულებსა თუ ღილაკებს აჭერთ',
    p_c2: 'რამდენად ქვემოთ ჩამოდიხართ გვერდზე და რამდენ ხანს რჩება ის გახსნილი',
    p_c3: 'საიდან მოხვედით, მაგალითად Facebook-ის რეკლამიდან ან სხვა საიტიდან',
    p_c4: 'თქვენი ბრაუზერი ან აპი, სისტემა, მოწყობილობის ტიპი (მაგალითად iPhone ან Samsung-ის მოდელი), ეკრანის ზომა, ენა და დროის სარტყელი',
    p_c5: 'თქვენი ქვეყანა, რომელიც ვიზიტის შენახვისას კავშირის მიხედვით დგინდება',
    p_h_why: 'რატომ',
    p_why: 'რომ ჩანდეს, რომელ რეკლამებსა და გვერდებს მოჰყავს ხალხი, რას ათვალიერებენ და რომელ ტელეფონებსა და ეკრანებს უნდა მოერგოს დიზაინი, და რომ ავირჩიოთ, ვინ ნახავს BRANTSY-ის რეკლამებს Facebook-სა და Instagram-ზე. არაფერი იყიდება.',
    p_h_not: 'რა არ ითვლება',
    p_n1: 'არც სახელები, ელფოსტა ან ტელეფონის ნომრები, თუ თავად არ ჩაწერთ მათ საკონტაქტო ფორმაში ან Interiors-ის ადრეულ წვდომას არ მოითხოვთ Google-ით ან ელფოსტის ჩაწერით (მაშინ მხოლოდ ელფოსტა ინახება)',
    p_n2: 'IP მისამართი არ ინახება',
    p_n3: 'სარეკლამო ქუქი-ფაილები არ გამოიყენება თქვენი თანხმობის გარეშე (იხ. Meta Pixel ქვემოთ)',
    p_h_kept: 'რა ინახება თქვენს ბრაუზერში',
    p_k1: 'ვიზიტის შემთხვევითი ნომერი, რომელიც მხოლოდ ღია ჩანართში ინახება და მისი დახურვისას ქრება',
    p_k1b: 'ვიზიტორის შემთხვევითი ნომერი, მხოლოდ „მეც დამთვალეთ“-ზე დაჭერის შემდეგ. ის BRANTSY-ის საიტებზე ინახება 2 წლამდე, რომ დაბრუნებისას ახალ ადამიანად არ ჩაითვალო. „არ დამთვალოთ“ მას შლის',
    p_k2: 'თქვენი თანხმობა ან უარი, რომ ბანერმა აღარ გკითხოთ',
    p_h_where: 'სად ინახება',
    p_where1: 'ვიზიტების ჩანაწერები და საკონტაქტო ფორმის შეტყობინებები ინახება Supabase-ის მონაცემთა ბაზაში. მათი წაკითხვა მხოლოდ საიტის მფლობელს შეუძლია, სისტემაში შესვლის შემდეგ. თუ BRANTSY Interiors-ის ადრეული წვდომისთვის Google-ით შეხვალთ, Google გვაწვდის თქვენს ელფოსტას, სახელს და ფოტოს. ჩვენ ვინახავთ მხოლოდ ელფოსტას, ასევე კოდს, დადასტურების დროს, ენას, მოწყობილობის ტიპს, სასაათო სარტყელს და საიტს, საიდანაც მოხვედით. თქვენს Google-ის პაროლს ვერ ვხედავთ. Instagram-ის, Facebook-ის და TikTok-ის შიგნით Google-ით შესვლა არ მუშაობს, ამიტომ იქ ელფოსტას თავად წერთ და იმავე დეტალებს ვინახავთ. ბოროტად გამოყენების თავიდან ასაცილებლად იქ თქვენი კავშირის დაშიფრულ კოდს დაახლოებით ერთი დღე ვინახავთ, IP მისამართს კი არა. კოდის წერილს ვგზავნით Resend-ით, რომელიც ამისთვის თქვენს ელფოსტას იღებს. ამას მხოლოდ ადრეული წვდომისთვის და გახსნის ამბისთვის ვიყენებთ. წასაშლელად მოგვწერეთ.',
    p_where2: 'როგორც საიტების უმეტესობა, ეს გვერდებიც შრიფტებს Google Fonts-იდან და კოდს jsDelivr-იდან ტვირთავს. ეს სერვისები ხედავენ თქვენს კავშირს, როცა ბრაუზერი ფაილებს იწერს.',
    p_where3: 'თანხმობის შემდეგ ეს გვერდები Facebook-ის Meta Pixel-საც ტვირთავს. ის Meta-ს ატყობინებს, რომელ გვერდებს ხსნით, რომელ ღილაკებს აჭერთ, რამდენად ქვემოთ ჩამოდიხართ და რამდენ ხანს რჩებით, რომ BRANTSY-მ შეაფასოს თავისი რეკლამები და აირჩიოს, ვინ ნახავს მათ Facebook-სა და Instagram-ზე. იგივე მოვლენების ასლი Meta-ს BRANTSY-ის სერვერიდანაც ეგზავნება, თქვენი კავშირის IP მისამართითა და ბრაუზერის სახელით, რომ ვიზიტი მაშინაც ჩაითვალოს, როცა Pixel-ს ბლოკერი აჩერებს. BRANTSY ამ IP მისამართს არ ინახავს. Meta-მ შეიძლება ეს თქვენს Facebook-ის ან Instagram-ის ანგარიშს დაუკავშიროს, საკუთარი კონფიდენციალურობის პოლიტიკის მიხედვით. თუ უარს იტყვით, Meta Pixel არასდროს ჩაიტვირთება.',
    p_h_choice: 'თქვენი არჩევანი',
    p_choice: 'სანამ ზემოთ ან brantsy.com-ზე პირველი ვიზიტისას გამოჩენილ ბარათზე ღილაკს <b>მეც დამთვალეთ</b> არ დააჭერთ, არაფერი ითვლება. სტუდიის საიტზე იგივე არჩევანი ყველა გვერდის ბოლოშია. უარის სათქმელად ნებისმიერ ამ ადგილას დააჭირეთ ღილაკს <b>არ დამთვალოთ</b>. პასუხის შეცვლა ზემოთ ნებისმიერ დროს შეგიძლიათ. თქვენი არჩევანი BRANTSY-ის საიტებზე მოქმედებს, როგორც ქვემოთ წერია. ამის შემდეგ თქვენი ვიზიტების შესახებ არაფერი იგზავნება. საკონტაქტო ფორმა მაინც მუშაობს.',
    p_inter: 'interiors.brantsy.com ითვალისწინებს ღილაკს <b>მეც დამთვალეთ</b>, თუ მას 2026 წლის 30 დეკემბრიდან აქ, brantsy.com-ზე ან სტუდიის საიტზე დააჭირეთ. თუ არ გიპასუხიათ ან მანამდე დაეთანხმეთ, ის გვერდის ბოლოში გკითხავთ და არაფერს ითვლის, სანამ იქ ღილაკს <b>მეც დამთვალეთ</b> არ დააჭერთ. ითვლის ვიზიტის იმავე დეტალებს, რაც ზემოთ წერია, და იმას, მოითხოვეთ თუ არა ადრეული წვდომა. იყენებს იმავე შემთხვევით ნომერს, ან ცალკე ნომერს, თუ მხოლოდ იქ დაეთანხმეთ. იქ Meta Pixel არ არის. იქ <b>არ დამთვალოთ</b> დათვლას იმ საიტზე თიშავს. აქ უარი იქაც თიშავს, თუ იქ თავად არ დააჭერთ ღილაკს „მეც დამთვალეთ“.',
    p_h_q: 'კითხვები',
    p_q: 'მომწერე Facebook-ზე, BRANTSY Studio-ს გვერდზე.',
    p_back: '<a href="./">← BRANTSY-ზე დაბრუნება</a> · განახლდა 2026 წლის 30 დეკემბერს',
    p_now_yes: 'თქვენ დათანხმდით, მადლობა. თქვენი ვიზიტები ითვლება და Meta Pixel ჩართულია.',
    p_now_no: 'თქვენ უარი თქვით. თქვენი ვიზიტების შესახებ არაფერი იგზავნება.',
    p_now_none: 'ჯერ არ აგირჩევიათ. სანამ არ დაეთანხმებით, არაფერი ითვლება.'
  };
  try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'ka' || q === 'en') localStorage.setItem(KEY, q) } catch (e) {}
  const read = () => { try { return localStorage.getItem(KEY) === 'ka' ? 'ka' : 'en' } catch (e) { return 'en' } };
  let lang = read();
  const orig = new WeakMap(), origLabel = new WeakMap();

  function apply(root) {
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach(el => {
      if (!orig.has(el)) orig.set(el, el.innerHTML);
      const t = lang === 'ka' ? KA[el.dataset.i18n] : null;
      el.innerHTML = t || orig.get(el); // only our own fixed text goes in here
    });
    root.querySelectorAll('[data-i18n-label]').forEach(el => {
      if (!origLabel.has(el)) origLabel.set(el, el.getAttribute('aria-label') || '');
      const t = lang === 'ka' ? KA[el.dataset.i18nLabel] : null;
      el.setAttribute('aria-label', t || origLabel.get(el));
    });
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle('ka', lang === 'ka');
    document.querySelectorAll('[data-lang-switch] button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }
  function set(l) {
    lang = l === 'ka' ? 'ka' : 'en';
    try { localStorage.setItem(KEY, lang) } catch (e) {}
    apply();
    dispatchEvent(new CustomEvent('brlang', { detail: lang }));
  }
  // the EN / KA switch, wherever the page has a [data-lang-switch] holder
  document.querySelectorAll('[data-lang-switch]').forEach(h => {
    h.setAttribute('role', 'group');
    h.setAttribute('aria-label', 'Language');
    h.innerHTML = '<button type="button" data-lang="en" lang="en">EN</button><button type="button" data-lang="ka" lang="ka">ქარ</button>';
    h.querySelectorAll('button').forEach(b => b.addEventListener('click', () => set(b.dataset.lang)));
  });
  // another tab or the Studio site changed it
  addEventListener('storage', e => { if (e.key === KEY) { lang = read(); apply(); dispatchEvent(new CustomEvent('brlang', { detail: lang })) } });

  // Language follows the visitor between brantsy.com and studio.brantsy.com (different addresses keep separate storage)
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;try{const u=new URL(a.href);if(u.host!==location.host&&/(^|\.)brantsy\.com$/.test(u.hostname)){u.searchParams.set('lang',lang);a.href=u.href}}catch(err){}},true);

  window.BR_I18N = { apply, set, lang: () => lang, t: (k, en) => (lang === 'ka' && KA[k]) || en };
  apply();
})();
