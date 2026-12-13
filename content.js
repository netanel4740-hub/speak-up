// תוכנית הלימוד: 26 שבועות (חצי שנה), יחידה לכל שבוע.
// בכל יחידה: 4 שיעורים של 6 ביטויים, שיעור מילים, שיחה, וחזרה שבועית (נבנית אוטומטית).
// כל ביטוי: [אנגלית, תרגום, איך מבטאים בעברית].
// כל מילה: [אנגלית, תרגום, הגייה, משפט לדוגמה, תרגום המשפט].
// בשיחה: ['them' | 'me', אנגלית, תרגום]. בפודקאסט: [אנגלית, תרגום].
window.COURSE = [
  // ---------- שבוע 1 ----------
  {
    title: 'נעים להכיר', en: 'Nice to meet you',
    goal: 'להגיד שלום, להציג את עצמך ולהבין כשמדברים אליך',
    tip: {
      title: 'I am = אני',
      body: 'באנגלית תמיד צריך פועל במשפט. בעברית אומרים "אני חשמלאי", ובאנגלית "I am an electrician" (אני [הוא] חשמלאי). בדיבור מקצרים: I am הופך ל-I\'m (איים).'
    },
    lessons: [
      [
        ['Hello!', 'שלום!', 'הלו'],
        ['Good morning.', 'בוקר טוב.', 'גוד מורנינג'],
        ['How are you?', 'מה שלומך?', 'האו אר יו?'],
        ['I\'m fine, thank you.', 'אני בסדר, תודה.', 'איים פיין, ת\'נק יו'],
        ['And you?', 'ואתה?', 'אנד יו?'],
        ['See you later.', 'נתראה אחר כך.', 'סי יו לייטר']
      ],
      [
        ['What\'s your name?', 'איך קוראים לך?', 'ווטס יור ניים?'],
        ['My name is Netanel.', 'קוראים לי נתנאל.', 'מאי ניים איז נתנאל'],
        ['Nice to meet you.', 'נעים להכיר.', 'נייס טו מיט יו'],
        ['Where are you from?', 'מאיפה אתה?', 'וור אר יו פרום?'],
        ['I\'m from Israel.', 'אני מישראל.', 'איים פרום איזראל'],
        ['Do you live here?', 'אתה גר כאן?', 'דו יו ליב הייר?']
      ],
      [
        ['I\'m an electrician.', 'אני חשמלאי.', 'איים אן אילקטרישן'],
        ['What do you do?', 'במה אתה עובד?', 'ווט דו יו דו?'],
        ['I have my own business.', 'יש לי עסק משלי.', 'איי הב מאי אוון ביזנס'],
        ['I\'m married.', 'אני נשוי.', 'איים מריד'],
        ['I speak a little English.', 'אני מדבר קצת אנגלית.', 'איי ספיק א ליטל אינגליש'],
        ['I\'m learning English.', 'אני לומד אנגלית.', 'איים לרנינג אינגליש']
      ],
      [
        ['Can you speak slowly, please?', 'אתה יכול לדבר לאט, בבקשה?', 'קן יו ספיק סלואולי, פליז?'],
        ['Sorry, I don\'t understand.', 'סליחה, אני לא מבין.', 'סורי, איי דונט אנדרסטנד'],
        ['Can you repeat that?', 'אתה יכול לחזור על זה?', 'קן יו ריפיט דאט?'],
        ['What does it mean?', 'מה זה אומר?', 'ווט דאז איט מין?'],
        ['How do you say it in English?', 'איך אומרים את זה באנגלית?', 'האו דו יו סיי איט אין אינגליש?'],
        ['Thank you very much.', 'תודה רבה.', 'ת\'נק יו ורי מאץ\'']
      ]
    ],
    words: [
      ['they', 'הם, הן', 'דיי', 'They are my friends.', 'הם החברים שלי.'],
      ['them', 'אותם', 'דם', 'I like them.', 'אני אוהב אותם.'],
      ['her', 'שלה, אותה', 'הר', 'Her name is Sarah.', 'השם שלה הוא שרה.'],
      ['his', 'שלו', 'היז', 'His name is Mike.', 'השם שלו הוא מייק.'],
      ['their', 'שלהם', 'דר', 'Their house is big.', 'הבית שלהם גדול.'],
      ['man', 'גבר, איש', 'מן', 'He is a nice man.', 'הוא איש נחמד.'],
      ['woman', 'אישה', 'וומן', 'Who is that woman?', 'מי האישה ההיא?'],
      ['boy', 'ילד, בן', 'בוי', 'The boy is my son.', 'הילד הוא הבן שלי.'],
      ['girl', 'ילדה, בחורה', 'גרל', 'The girl is five.', 'הילדה בת חמש.'],
      ['person', 'אדם', 'פרסון', 'She is a good person.', 'היא אדם טוב.']
    ],
    dialog: {
      title: 'מכירים מישהו חדש', partner: 'Sarah',
      lines: [
        ['them', 'Hi! I\'m Sarah. What\'s your name?', 'היי! אני שרה. איך קוראים לך?'],
        ['me', 'My name is Netanel. Nice to meet you.', 'קוראים לי נתנאל. נעים להכיר.'],
        ['them', 'Nice to meet you too. Where are you from?', 'גם לי נעים. מאיפה אתה?'],
        ['me', 'I\'m from Israel.', 'אני מישראל.'],
        ['them', 'Cool! What do you do?', 'מגניב! במה אתה עובד?'],
        ['me', 'I\'m an electrician. I have my own business.', 'אני חשמלאי. יש לי עסק משלי.'],
        ['them', 'Your English is good!', 'האנגלית שלך טובה!'],
        ['me', 'Thank you. I\'m learning English.', 'תודה. אני לומד אנגלית.']
      ]
    },
    story: {
      title: 'שלום, אני דן',
      lines: [
        ['Hello! My name is Dan.', 'שלום! קוראים לי דן.'],
        ['I\'m from Israel.', 'אני מישראל.'],
        ['I\'m an electrician.', 'אני חשמלאי.'],
        ['Every morning I say: Good morning!', 'כל בוקר אני אומר: בוקר טוב!'],
        ['Today I meet a new man. His name is Mike.', 'היום אני פוגש איש חדש. קוראים לו מייק.'],
        ['Mike is from London.', 'מייק מלונדון.'],
        ['I say: Nice to meet you, Mike.', 'אני אומר: נעים להכיר, מייק.'],
        ['He says: Nice to meet you too.', 'הוא אומר: גם לי נעים להכיר.'],
        ['Mike has a wife and a little girl. They are very nice.', 'למייק יש אישה וילדה קטנה. הם מאוד נחמדים.'],
        ['See you later, Mike!', 'נתראה אחר כך, מייק!']
      ]
    }
  },
  // ---------- שבוע 2 ----------
  {
    title: 'מספרים, שעה ומחיר', en: 'Numbers, time and money',
    goal: 'לספור, להגיד מה השעה ולשאול כמה משהו עולה',
    tip: {
      title: 'שעות וימים',
      body: 'o\'clock (או-קלוק) רק לשעה עגולה: eight o\'clock. "וחצי" זה half past: half past ten. ימי השבוע נכתבים תמיד באות גדולה: Sunday, Monday.'
    },
    lessons: [
      [
        ['One, two, three, four, five.', 'אחת, שתיים, שלוש, ארבע, חמש.', 'וואן, טו, ת\'רי, פור, פייב'],
        ['Six, seven, eight, nine, ten.', 'שש, שבע, שמונה, תשע, עשר.', 'סיקס, סבן, אייט, ניין, טן'],
        ['Twenty, thirty, forty, fifty.', 'עשרים, שלושים, ארבעים, חמישים.', 'טוונטי, ת\'רטי, פורטי, פיפטי'],
        ['One hundred.', 'מאה.', 'וואן האנדרד'],
        ['What\'s your phone number?', 'מה מספר הטלפון שלך?', 'ווטס יור פון נאמבר?'],
        ['Can I have your number?', 'אפשר את המספר שלך?', 'קן איי הב יור נאמבר?']
      ],
      [
        ['What time is it?', 'מה השעה?', 'ווט טיים איז איט?'],
        ['It\'s eight o\'clock.', 'השעה שמונה.', 'איטס אייט או-קלוק'],
        ['It\'s half past ten.', 'השעה עשר וחצי.', 'איטס האף פאסט טן'],
        ['In the morning.', 'בבוקר.', 'אין דה מורנינג'],
        ['In the afternoon.', 'אחר הצהריים.', 'אין די אפטרנון'],
        ['In the evening.', 'בערב.', 'אין די איבנינג']
      ],
      [
        ['Today, tomorrow, yesterday.', 'היום, מחר, אתמול.', 'טודיי, טומורו, יסטרדיי'],
        ['What day is it today?', 'איזה יום היום?', 'ווט דיי איז איט טודיי?'],
        ['Sunday, Monday, Tuesday.', 'ראשון, שני, שלישי.', 'סאנדיי, מאנדיי, טיוזדיי'],
        ['Wednesday, Thursday.', 'רביעי, חמישי.', 'ונזדיי, ת\'רזדיי'],
        ['Friday, Saturday.', 'שישי, שבת.', 'פריידיי, סאטרדיי'],
        ['See you on Sunday.', 'נתראה ביום ראשון.', 'סי יו און סאנדיי']
      ],
      [
        ['How much is it?', 'כמה זה עולה?', 'האו מאץ\' איז איט?'],
        ['It\'s fifty shekels.', 'זה חמישים שקל.', 'איטס פיפטי שקלז'],
        ['That\'s expensive.', 'זה יקר.', 'דאטס אקספנסיב'],
        ['That\'s cheap.', 'זה זול.', 'דאטס צ\'יפ'],
        ['Can I pay by card?', 'אפשר לשלם בכרטיס?', 'קן איי פיי באי קארד?'],
        ['Do you take cash?', 'אתם מקבלים מזומן?', 'דו יו טייק קאש?']
      ]
    ],
    words: [
      ['buy', 'לקנות', 'באי', 'I want to buy bread.', 'אני רוצה לקנות לחם.'],
      ['cost', 'לעלות (מחיר)', 'קוסט', 'It costs ten dollars.', 'זה עולה עשרה דולר.'],
      ['count', 'לספור', 'קאונט', 'Can you count to ten?', 'אתה יכול לספור עד עשר?'],
      ['clock', 'שעון', 'קלוק', 'The clock is on the wall.', 'השעון על הקיר.'],
      ['each', 'כל אחד', 'איץ\'', 'They cost five shekels each.', 'הם עולים חמישה שקלים כל אחד.'],
      ['almost', 'כמעט', 'אולמוסט', 'It\'s almost eight.', 'השעה כמעט שמונה.'],
      ['enough', 'מספיק', 'אינאף', 'That\'s enough, thank you.', 'זה מספיק, תודה.'],
      ['exactly', 'בדיוק', 'אגזקטלי', 'It\'s exactly ten o\'clock.', 'השעה בדיוק עשר.'],
      ['less', 'פחות', 'לס', 'Can I pay less?', 'אפשר לשלם פחות?'],
      ['add', 'להוסיף', 'אד', 'Add one more, please.', 'תוסיף עוד אחד, בבקשה.']
    ],
    dialog: {
      title: 'קונים בשוק', partner: 'Seller',
      lines: [
        ['them', 'Hi, can I help you?', 'היי, אפשר לעזור לך?'],
        ['me', 'Yes. How much is it?', 'כן. כמה זה עולה?'],
        ['them', 'It\'s fifty shekels.', 'זה חמישים שקל.'],
        ['me', 'That\'s expensive.', 'זה יקר.'],
        ['them', 'OK, forty shekels for you.', 'בסדר, ארבעים שקל בשבילך.'],
        ['me', 'Great. Can I pay by card?', 'מעולה. אפשר לשלם בכרטיס?'],
        ['them', 'Sure, no problem.', 'בטח, אין בעיה.'],
        ['me', 'Thank you very much.', 'תודה רבה.']
      ]
    },
    story: {
      title: 'בוקר של מספרים',
      lines: [
        ['I wake up at six o\'clock.', 'אני מתעורר בשש.'],
        ['I look at the clock. It\'s almost seven!', 'אני מסתכל על השעון. השעה כמעט שבע!'],
        ['I go to the shop to buy coffee and bread.', 'אני הולך לחנות לקנות קפה ולחם.'],
        ['How much is it?', 'כמה זה עולה?'],
        ['The coffee costs twelve shekels.', 'הקפה עולה שנים עשר שקלים.'],
        ['The bread costs eight shekels.', 'הלחם עולה שמונה שקלים.'],
        ['Together it\'s exactly twenty shekels.', 'ביחד זה בדיוק עשרים שקלים.'],
        ['I have enough money.', 'יש לי מספיק כסף.'],
        ['At eight o\'clock I start work.', 'בשמונה אני מתחיל לעבוד.'],
        ['Numbers are easy!', 'מספרים זה קל!']
      ]
    }
  },
  // ---------- שבוע 3 ----------
  {
    title: 'קצת עליי', en: 'About me',
    goal: 'לספר על המשפחה, על הבית ועל מה שאתה אוהב',
    tip: {
      title: 'הוא והיא',
      body: 'he = הוא, she = היא, they = הם. אחרי he ו-she הפועל מקבל s בסוף: I like, אבל he likes. ו"אני מת על" זה פשוט I love.'
    },
    lessons: [
      [
        ['This is my wife.', 'זאת אשתי.', 'דיס איז מאי וואייף'],
        ['My mother and my father.', 'אמא שלי ואבא שלי.', 'מאי מאדר אנד מאי פאדר'],
        ['My brother and my sister.', 'אח שלי ואחות שלי.', 'מאי בראדר אנד מאי סיסטר'],
        ['Do you have children?', 'יש לך ילדים?', 'דו יו הב צ\'ילדרן?'],
        ['I have a big family.', 'יש לי משפחה גדולה.', 'איי הב א ביג פמילי'],
        ['How old are you?', 'בן כמה אתה?', 'האו אולד אר יו?']
      ],
      [
        ['I live in a small town.', 'אני גר בעיירה קטנה.', 'איי ליב אין א סמול טאון'],
        ['I live in an apartment.', 'אני גר בדירה.', 'איי ליב אין אן אפרטמנט'],
        ['It\'s a quiet place.', 'זה מקום שקט.', 'איטס א קוואייט פלייס'],
        ['I like my neighborhood.', 'אני אוהב את השכונה שלי.', 'איי לייק מאי נייבורהוד'],
        ['It\'s far from here.', 'זה רחוק מכאן.', 'איטס פאר פרום הייר'],
        ['It\'s close to the city.', 'זה קרוב לעיר.', 'איטס קלוז טו דה סיטי']
      ],
      [
        ['I like football.', 'אני אוהב כדורגל.', 'איי לייק פוטבול'],
        ['I love music.', 'אני מת על מוזיקה.', 'איי לאב מיוזיק'],
        ['I don\'t like waiting.', 'אני לא אוהב לחכות.', 'איי דונט לייק ווייטינג'],
        ['What do you like to do?', 'מה אתה אוהב לעשות?', 'ווט דו יו לייק טו דו?'],
        ['In my free time, I go to the beach.', 'בזמן הפנוי שלי אני הולך לים.', 'אין מאי פרי טיים, איי גו טו דה ביץ\''],
        ['Me too.', 'גם אני.', 'מי טו']
      ],
      [
        ['He is tall.', 'הוא גבוה.', 'הי איז טול'],
        ['She is very nice.', 'היא מאוד נחמדה.', 'שי איז ורי נייס'],
        ['I\'m tired.', 'אני עייף.', 'איים טאיירד'],
        ['I\'m happy.', 'אני שמח.', 'איים הפי'],
        ['I\'m busy today.', 'אני עסוק היום.', 'איים ביזי טודיי'],
        ['I\'m hungry.', 'אני רעב.', 'איים האנגרי']
      ]
    ],
    words: [
      ['husband', 'בעל', 'האזבנד', 'Her husband is a doctor.', 'הבעל שלה רופא.'],
      ['son', 'בן', 'סאן', 'My son is ten.', 'הבן שלי בן עשר.'],
      ['daughter', 'בת', 'דוטר', 'I have one daughter.', 'יש לי בת אחת.'],
      ['mom', 'אמא', 'מום', 'My mom lives near me.', 'אמא שלי גרה לידי.'],
      ['dad', 'אבא', 'דד', 'My dad is seventy.', 'אבא שלי בן שבעים.'],
      ['aunt', 'דודה', 'אנט', 'My aunt is very funny.', 'הדודה שלי מאוד מצחיקה.'],
      ['uncle', 'דוד', 'אנקל', 'My uncle has a big farm.', 'לדוד שלי יש חווה גדולה.'],
      ['cousin', 'בן דוד, בת דודה', 'קאזן', 'My cousin lives in Haifa.', 'בן הדוד שלי גר בחיפה.'],
      ['age', 'גיל', 'אייג\'', 'My son is the same age as yours.', 'הבן שלי באותו גיל כמו שלך.'],
      ['born', 'נולד', 'בורן', 'I was born in Israel.', 'נולדתי בישראל.']
    ],
    dialog: {
      title: 'שיחה עם שכן חדש', partner: 'Mike',
      lines: [
        ['them', 'Do you have a big family?', 'יש לך משפחה גדולה?'],
        ['me', 'Yes, I have a big family.', 'כן, יש לי משפחה גדולה.'],
        ['them', 'Nice! What do you like to do in your free time?', 'נחמד! מה אתה אוהב לעשות בזמן הפנוי?'],
        ['me', 'I love music. And you?', 'אני מת על מוזיקה. ואתה?'],
        ['them', 'I like football.', 'אני אוהב כדורגל.'],
        ['me', 'Me too!', 'גם אני!'],
        ['them', 'Where do you live?', 'איפה אתה גר?'],
        ['me', 'I live in a small town. It\'s a quiet place.', 'אני גר בעיירה קטנה. זה מקום שקט.']
      ]
    },
    story: {
      title: 'המשפחה שלי',
      lines: [
        ['Let me tell you about my family.', 'בוא אספר לך על המשפחה שלי.'],
        ['I\'m married. My wife\'s name is Maya.', 'אני נשוי. לאשתי קוראים מאיה.'],
        ['I was born in Israel.', 'נולדתי בישראל.'],
        ['My mom and dad live near us.', 'אמא ואבא שלי גרים לידנו.'],
        ['I have one brother and two sisters.', 'יש לי אח אחד ושתי אחיות.'],
        ['My brother is a teacher.', 'אחי מורה.'],
        ['I have a lot of cousins.', 'יש לי הרבה בני דודים.'],
        ['On Friday we eat dinner together.', 'ביום שישי אנחנו אוכלים ארוחת ערב ביחד.'],
        ['It\'s loud, but it\'s fun.', 'זה רועש, אבל זה כיף.'],
        ['I love my family.', 'אני אוהב את המשפחה שלי.']
      ]
    }
  },
  // ---------- שבוע 4 ----------
  {
    title: 'היום שלי', en: 'My day',
    goal: 'לספר מה אתה עושה ביום רגיל, ולשאול אחרים',
    tip: {
      title: 'שאלות עם Do',
      body: '"אתה עובד?" באנגלית זה Do you work? תשובה קצרה: Yes, I do או No, I don\'t. מילים כמו always (תמיד), usually (בדרך כלל), sometimes (לפעמים) ו-never (אף פעם) באות לפני הפועל.'
    },
    lessons: [
      [
        ['I wake up at six.', 'אני קם בשש.', 'איי וייק אפ את סיקס'],
        ['I drink coffee.', 'אני שותה קפה.', 'איי דרינק קופי'],
        ['I go to work.', 'אני הולך לעבודה.', 'איי גו טו וורק'],
        ['I start work at seven.', 'אני מתחיל לעבוד בשבע.', 'איי סטארט וורק את סבן'],
        ['I eat lunch at one.', 'אני אוכל צהריים באחת.', 'איי איט לאנץ\' את וואן'],
        ['I come home in the evening.', 'אני חוזר הביתה בערב.', 'איי קאם הום אין די איבנינג']
      ],
      [
        ['I work every day.', 'אני עובד כל יום.', 'איי וורק אברי דיי'],
        ['I usually drive.', 'אני בדרך כלל נוהג.', 'איי יוז\'ואלי דראייב'],
        ['Sometimes I\'m late.', 'לפעמים אני מאחר.', 'סאמטיימז איים לייט'],
        ['I never work on Saturday.', 'אני אף פעם לא עובד בשבת.', 'איי נבר וורק און סאטרדיי'],
        ['I always call my clients back.', 'אני תמיד חוזר ללקוחות שלי.', 'איי אולווייז קול מאי קלאיינטס בק'],
        ['I go to sleep at eleven.', 'אני הולך לישון באחת עשרה.', 'איי גו טו סליפ את אילבן']
      ],
      [
        ['Do you work today?', 'אתה עובד היום?', 'דו יו וורק טודיי?'],
        ['What time do you start?', 'באיזו שעה אתה מתחיל?', 'ווט טיים דו יו סטארט?'],
        ['Do you like your job?', 'אתה אוהב את העבודה שלך?', 'דו יו לייק יור ג\'וב?'],
        ['Yes, I do.', 'כן.', 'יס, איי דו'],
        ['No, I don\'t.', 'לא.', 'נו, איי דונט'],
        ['How do you get to work?', 'איך אתה מגיע לעבודה?', 'האו דו יו גט טו וורק?']
      ],
      [
        ['I cook dinner.', 'אני מבשל ארוחת ערב.', 'איי קוק דינר'],
        ['I watch TV.', 'אני רואה טלוויזיה.', 'איי ווטץ\' טי-וי'],
        ['I take a shower.', 'אני מתקלח.', 'איי טייק א שאואר'],
        ['I help my wife.', 'אני עוזר לאשתי.', 'איי הלפ מאי וואייף'],
        ['I check my phone.', 'אני בודק את הטלפון.', 'איי צ\'ק מאי פון'],
        ['I relax on the weekend.', 'אני נח בסוף השבוע.', 'איי רילקס און דה וויקנד']
      ]
    ],
    words: [
      ['because', 'כי, בגלל ש', 'ביקוז', 'I\'m tired because I work a lot.', 'אני עייף כי אני עובד הרבה.'],
      ['also', 'גם', 'אולסו', 'I also like tea.', 'אני גם אוהב תה.'],
      ['only', 'רק', 'אונלי', 'I have only one hour.', 'יש לי רק שעה אחת.'],
      ['until', 'עד', 'אנטיל', 'I work until five.', 'אני עובד עד חמש.'],
      ['read', 'לקרוא', 'ריד', 'I read the news in the morning.', 'אני קורא את החדשות בבוקר.'],
      ['write', 'לכתוב', 'רייט', 'Can you write it for me?', 'אתה יכול לכתוב לי את זה?'],
      ['leave', 'לצאת, לעזוב', 'ליב', 'I leave home at seven.', 'אני יוצא מהבית בשבע.'],
      ['wash', 'לשטוף, לרחוץ', 'ווש', 'I wash my hands.', 'אני שוטף ידיים.'],
      ['use', 'להשתמש', 'יוז', 'I use my phone a lot.', 'אני משתמש בטלפון הרבה.'],
      ['book', 'ספר', 'בוק', 'I read a book before bed.', 'אני קורא ספר לפני השינה.']
    ],
    dialog: {
      title: 'מספרים על היום', partner: 'Mike',
      lines: [
        ['them', 'What time do you wake up?', 'באיזו שעה אתה קם?'],
        ['me', 'I wake up at six. I drink coffee and go to work.', 'אני קם בשש. שותה קפה והולך לעבודה.'],
        ['them', 'Wow, early! Do you like your job?', 'וואו, מוקדם! אתה אוהב את העבודה שלך?'],
        ['me', 'Yes, I do. I work every day.', 'כן. אני עובד כל יום.'],
        ['them', 'Do you work on Saturday?', 'אתה עובד בשבת?'],
        ['me', 'No, I never work on Saturday.', 'לא, אני אף פעם לא עובד בשבת.'],
        ['them', 'What do you do in the evening?', 'מה אתה עושה בערב?'],
        ['me', 'I come home, I help my wife and I watch TV.', 'אני חוזר הביתה, עוזר לאשתי ורואה טלוויזיה.']
      ]
    },
    story: {
      title: 'יום רגיל',
      lines: [
        ['I get up at six.', 'אני קם בשש.'],
        ['I wash my face and drink coffee.', 'אני שוטף פנים ושותה קפה.'],
        ['I leave home at seven.', 'אני יוצא מהבית בשבע.'],
        ['I drive to work.', 'אני נוסע לעבודה.'],
        ['I work until four or five.', 'אני עובד עד ארבע או חמש.'],
        ['I come home and eat dinner with my family.', 'אני חוזר הביתה ואוכל ארוחת ערב עם המשפחה.'],
        ['In the evening I watch TV.', 'בערב אני רואה טלוויזיה.'],
        ['I also practice English for fifteen minutes.', 'אני גם מתרגל אנגלית רבע שעה.'],
        ['I go to bed at eleven, because I get up early.', 'אני הולך לישון באחת עשרה, כי אני קם מוקדם.'],
        ['Good night!', 'לילה טוב!']
      ]
    }
  },
  // ---------- שבוע 5 ----------
  {
    title: 'בבית', en: 'At home',
    goal: 'לתאר את הבית, למצוא דברים ולארח אורחים',
    tip: {
      title: 'There is ו-There are',
      body: 'There is = יש (דבר אחד במקום): There is a sofa. There are = יש (כמה דברים): There are three rooms. ומילות מקום: in = בתוך, on = על, under = מתחת.'
    },
    lessons: [
      [
        ['This is my house.', 'זה הבית שלי.', 'דיס איז מאי האוס'],
        ['There are three bedrooms.', 'יש שלושה חדרי שינה.', 'דר אר ת\'רי בדרומז'],
        ['The kitchen is big.', 'המטבח גדול.', 'דה קיצ\'ן איז ביג'],
        ['The bathroom is upstairs.', 'חדר האמבטיה למעלה.', 'דה בת\'רום איז אפסטרז'],
        ['We have a small garden.', 'יש לנו גינה קטנה.', 'ווי הב א סמול גארדן'],
        ['Come in, please.', 'היכנס, בבקשה.', 'קאם אין, פליז']
      ],
      [
        ['Where are my keys?', 'איפה המפתחות שלי?', 'וור אר מאי קיז?'],
        ['They\'re on the table.', 'הם על השולחן.', 'דייר און דה טייבל'],
        ['It\'s under the bed.', 'זה מתחת למיטה.', 'איטס אנדר דה בד'],
        ['It\'s in the kitchen.', 'זה במטבח.', 'איטס אין דה קיצ\'ן'],
        ['Turn on the light, please.', 'תדליק את האור, בבקשה.', 'טרן און דה לייט, פליז'],
        ['Close the door, please.', 'תסגור את הדלת, בבקשה.', 'קלוז דה דור, פליז']
      ],
      [
        ['I clean the house on Friday.', 'אני מנקה את הבית ביום שישי.', 'איי קלין דה האוס און פריידיי'],
        ['I do the dishes.', 'אני שוטף כלים.', 'איי דו דה דישז'],
        ['I take out the trash.', 'אני מוציא את הזבל.', 'איי טייק אאוט דה טראש'],
        ['Can you give me a hand?', 'אתה יכול לעזור לי רגע?', 'קן יו גיב מי א הנד?'],
        ['The house is a mess.', 'הבית מבולגן.', 'דה האוס איז א מס'],
        ['Everything is clean now.', 'הכל נקי עכשיו.', 'אבריתינג איז קלין נאו']
      ],
      [
        ['Welcome to my home.', 'ברוך הבא לבית שלי.', 'ולקאם טו מאי הום'],
        ['Make yourself at home.', 'תרגיש בבית.', 'מייק יורסלף את הום'],
        ['Do you want something to drink?', 'אתה רוצה משהו לשתות?', 'דו יו וונט סאמת\'ינג טו דרינק?'],
        ['Sit down, please.', 'שב, בבקשה.', 'סיט דאון, פליז'],
        ['Thank you for coming.', 'תודה שבאת.', 'ת\'נק יו פור קאמינג'],
        ['Come again soon!', 'תבוא שוב בקרוב!', 'קאם אגיין סון']
      ]
    ],
    words: [
      ['chair', 'כיסא', 'צ\'ייר', 'Sit on the chair.', 'שב על הכיסא.'],
      ['sofa', 'ספה', 'סופה', 'The sofa is very comfortable.', 'הספה מאוד נוחה.'],
      ['floor', 'רצפה, קומה', 'פלור', 'The keys are on the floor.', 'המפתחות על הרצפה.'],
      ['wall', 'קיר', 'וול', 'The picture is on the wall.', 'התמונה על הקיר.'],
      ['stairs', 'מדרגות', 'סטרז', 'Be careful on the stairs.', 'תיזהר במדרגות.'],
      ['towel', 'מגבת', 'טאואל', 'Can I have a towel?', 'אפשר לקבל מגבת?'],
      ['soap', 'סבון', 'סופ', 'There\'s no soap.', 'אין סבון.'],
      ['blanket', 'שמיכה', 'בלנקט', 'I need another blanket.', 'אני צריך עוד שמיכה.'],
      ['toilet', 'שירותים, אסלה', 'טוילט', 'Where is the toilet?', 'איפה השירותים?'],
      ['box', 'קופסה, ארגז', 'בוקס', 'Put it in the box.', 'שים את זה בקופסה.']
    ],
    dialog: {
      title: 'אורחת מגיעה', partner: 'Anna',
      lines: [
        ['them', 'Hi! Am I early?', 'היי! הקדמתי?'],
        ['me', 'No, not at all. Welcome to my home. Come in, please.', 'לא, בכלל לא. ברוכה הבאה לבית שלי. היכנסי, בבקשה.'],
        ['them', 'Wow, your house is beautiful!', 'וואו, הבית שלך יפה!'],
        ['me', 'Thank you. Make yourself at home.', 'תודה. תרגישי בבית.'],
        ['them', 'Thanks. Where is the bathroom?', 'תודה. איפה השירותים?'],
        ['me', 'It\'s upstairs, next to the bedroom.', 'זה למעלה, ליד חדר השינה.'],
        ['them', 'Great, thank you.', 'מעולה, תודה.'],
        ['me', 'Do you want something to drink?', 'את רוצה משהו לשתות?']
      ]
    },
    story: {
      title: 'הבית שלנו',
      lines: [
        ['We live in an apartment on the third floor.', 'אנחנו גרים בדירה בקומה השלישית.'],
        ['There\'s no elevator, only stairs.', 'אין מעלית, רק מדרגות.'],
        ['We have a living room, a kitchen and three bedrooms.', 'יש לנו סלון, מטבח ושלושה חדרי שינה.'],
        ['In the living room there\'s a big sofa.', 'בסלון יש ספה גדולה.'],
        ['My favorite place is the sofa.', 'המקום האהוב עליי הוא הספה.'],
        ['The kitchen is small, but it\'s nice.', 'המטבח קטן, אבל הוא נחמד.'],
        ['On the wall there are pictures of the family.', 'על הקיר יש תמונות של המשפחה.'],
        ['On Friday we clean the house together.', 'ביום שישי אנחנו מנקים את הבית ביחד.'],
        ['I wash the floor, and my wife cooks.', 'אני שוטף את הרצפה, ואשתי מבשלת.'],
        ['Our home is small, but it\'s warm.', 'הבית שלנו קטן, אבל הוא חמים.']
      ]
    }
  },
  // ---------- שבוע 6 ----------
  {
    title: 'אוכל ושתייה', en: 'Food and drinks',
    goal: 'לדבר על אוכל, להגיד מה אתה אוהב ולהסתדר ליד שולחן',
    tip: {
      title: 'some ו-any',
      body: 'some = קצת, כמה (במשפט רגיל): I have some bread. any = בכלל (בשאלה ובשלילה): Do you have any milk? I don\'t have any eggs.'
    },
    lessons: [
      [
        ['I\'m thirsty.', 'אני צמא.', 'איים ת\'רסטי'],
        ['What do you want to eat?', 'מה אתה רוצה לאכול?', 'ווט דו יו וונט טו איט?'],
        ['I want a sandwich.', 'אני רוצה כריך.', 'איי וונט א סנדוויץ\''],
        ['Breakfast is ready!', 'ארוחת הבוקר מוכנה!', 'ברקפסט איז רדי'],
        ['Let\'s eat!', 'בוא נאכל!', 'לטס איט'],
        ['Enjoy your meal.', 'בתיאבון.', 'אנג\'וי יור מיל']
      ],
      [
        ['I love pizza.', 'אני מת על פיצה.', 'איי לאב פיצה'],
        ['I don\'t eat fish.', 'אני לא אוכל דגים.', 'איי דונט איט פיש'],
        ['My favorite food is hummus.', 'האוכל האהוב עליי זה חומוס.', 'מאי פייבוריט פוד איז חומוס'],
        ['Do you like sweets?', 'אתה אוהב מתוקים?', 'דו יו לייק סוויטס?'],
        ['It\'s too salty.', 'זה מלוח מדי.', 'איטס טו סולטי'],
        ['It tastes good.', 'זה טעים.', 'איט טייסטס גוד']
      ],
      [
        ['I\'m cooking dinner.', 'אני מבשל ארוחת ערב.', 'איים קוקינג דינר'],
        ['Can you pass the salt?', 'אתה יכול להעביר את המלח?', 'קן יו פאס דה סולט?'],
        ['Is there any milk?', 'יש חלב?', 'איז דר אני מילק?'],
        ['We need some eggs.', 'אנחנו צריכים כמה ביצים.', 'ווי ניד סאם אגז'],
        ['The food is hot.', 'האוכל חם.', 'דה פוד איז הוט'],
        ['Be careful, it\'s hot!', 'זהירות, זה חם!', 'בי קרפול, איטס הוט']
      ],
      [
        ['I\'m full.', 'אני שבע.', 'איים פול'],
        ['Do you want some more?', 'אתה רוצה עוד?', 'דו יו וונט סאם מור?'],
        ['Just a little, please.', 'רק קצת, בבקשה.', 'ג\'אסט א ליטל, פליז'],
        ['No, thank you.', 'לא, תודה.', 'נו, ת\'נק יו'],
        ['It was delicious.', 'זה היה טעים מאוד.', 'איט ווז דילישס'],
        ['Who wants coffee?', 'מי רוצה קפה?', 'הו וונטס קופי?']
      ]
    ],
    words: [
      ['meat', 'בשר', 'מיט', 'I don\'t eat a lot of meat.', 'אני לא אוכל הרבה בשר.'],
      ['rice', 'אורז', 'רייס', 'Rice with chicken, please.', 'אורז עם עוף, בבקשה.'],
      ['potato', 'תפוח אדמה', 'פוטייטו', 'I love potatoes.', 'אני אוהב תפוחי אדמה.'],
      ['fruit', 'פרי, פירות', 'פרוט', 'I eat fruit every day.', 'אני אוכל פירות כל יום.'],
      ['vegetables', 'ירקות', 'וג\'טבלז', 'Eat your vegetables!', 'תאכל את הירקות שלך!'],
      ['cheese', 'גבינה', 'צ\'יז', 'Bread and cheese for breakfast.', 'לחם וגבינה לארוחת בוקר.'],
      ['butter', 'חמאה', 'באטר', 'Is there butter?', 'יש חמאה?'],
      ['sugar', 'סוכר', 'שוגר', 'Coffee with no sugar.', 'קפה בלי סוכר.'],
      ['juice', 'מיץ', 'ג\'וס', 'An orange juice, please.', 'מיץ תפוזים, בבקשה.'],
      ['soup', 'מרק', 'סופ', 'The soup is hot.', 'המרק חם.']
    ],
    dialog: {
      title: 'ארוחת ערב אצל חבר', partner: 'Mike',
      lines: [
        ['them', 'Dinner is ready! Let\'s eat.', 'ארוחת הערב מוכנה! בוא נאכל.'],
        ['me', 'Great, I\'m hungry!', 'מעולה, אני רעב!'],
        ['them', 'Do you like chicken?', 'אתה אוהב עוף?'],
        ['me', 'Yes, I love chicken. Can you pass the salt?', 'כן, אני מת על עוף. אתה יכול להעביר את המלח?'],
        ['them', 'Sure. Here you go.', 'בטח. הנה.'],
        ['me', 'Thank you. It tastes good!', 'תודה. זה טעים!'],
        ['them', 'Do you want some more?', 'אתה רוצה עוד?'],
        ['me', 'No, thank you. I\'m full. It was delicious.', 'לא, תודה. אני שבע. זה היה טעים מאוד.']
      ]
    },
    story: {
      title: 'מה אוכלים היום?',
      lines: [
        ['I\'m hungry!', 'אני רעב!'],
        ['For breakfast I eat bread, cheese and vegetables.', 'לארוחת בוקר אני אוכל לחם, גבינה וירקות.'],
        ['I drink coffee with milk and no sugar.', 'אני שותה קפה עם חלב ובלי סוכר.'],
        ['At work I eat a sandwich for lunch.', 'בעבודה אני אוכל כריך לארוחת צהריים.'],
        ['In the evening my wife makes soup.', 'בערב אשתי מכינה מרק.'],
        ['I make rice and chicken.', 'אני מכין אורז ועוף.'],
        ['The kids want only potatoes!', 'הילדים רוצים רק תפוחי אדמה!'],
        ['After dinner we eat fruit.', 'אחרי ארוחת הערב אנחנו אוכלים פירות.'],
        ['It\'s delicious.', 'זה טעים.'],
        ['Now I\'m full.', 'עכשיו אני שבע.']
      ]
    }
  },
  // ---------- שבוע 7 ----------
  {
    title: 'במסעדה ובבית קפה', en: 'Restaurant and café',
    goal: 'להזמין אוכל, לבקש מה שצריך ולשלם',
    tip: {
      title: 'להזמין כמו מקומי',
      body: 'I\'ll have (איל הב) = "אני אקח", הביטוי הכי נפוץ להזמנה. Can I have...? = אפשר לקבל...? ו-please בסוף המשפט הופך כל בקשה למנומסת.'
    },
    lessons: [
      [
        ['A table for two, please.', 'שולחן לשניים, בבקשה.', 'א טייבל פור טו, פליז'],
        ['Can I see the menu?', 'אפשר לראות את התפריט?', 'קן איי סי דה מניו?'],
        ['I\'d like a coffee, please.', 'הייתי רוצה קפה, בבקשה.', 'איד לייק א קופי, פליז'],
        ['Water, please.', 'מים, בבקשה.', 'ווטר, פליז'],
        ['What do you recommend?', 'מה אתה ממליץ?', 'ווט דו יו רקומנד?'],
        ['I\'ll have the chicken.', 'אני אקח את העוף.', 'איל הב דה צ\'יקן']
      ],
      [
        ['Is it spicy?', 'זה חריף?', 'איז איט ספייסי?'],
        ['Without onions, please.', 'בלי בצל, בבקשה.', 'וית\'אאוט אניונז, פליז'],
        ['Do you have kosher food?', 'יש לכם אוכל כשר?', 'דו יו הב קושר פוד?'],
        ['It\'s delicious!', 'זה טעים מאוד!', 'איטס דילישס'],
        ['Can I have some more bread?', 'אפשר עוד קצת לחם?', 'קן איי הב סאם מור ברד?'],
        ['Is there milk in it?', 'יש בזה חלב?', 'איז דר מילק אין איט?']
      ],
      [
        ['The check, please.', 'החשבון, בבקשה.', 'דה צ\'ק, פליז'],
        ['Can we pay separately?', 'אפשר לשלם בנפרד?', 'קן ווי פיי ספרטלי?'],
        ['Is service included?', 'השירות כלול?', 'איז סרביס אינקלודד?'],
        ['Keep the change.', 'תשאיר את העודף.', 'קיפ דה צ\'יינג\''],
        ['Everything was great.', 'הכל היה מצוין.', 'אבריתינג ווז גרייט'],
        ['Can I take it to go?', 'אפשר לקחת את זה איתי?', 'קן איי טייק איט טו גו?']
      ],
      [
        ['A large coffee with milk.', 'קפה גדול עם חלב.', 'א לארג\' קופי וית\' מילק'],
        ['Small, medium or large?', 'קטן, בינוני או גדול?', 'סמול, מידיום אור לארג\'?'],
        ['For here or to go?', 'לשבת כאן או לקחת?', 'פור הייר אור טו גו?'],
        ['To go, please.', 'לקחת, בבקשה.', 'טו גו, פליז'],
        ['Anything else?', 'עוד משהו?', 'אניתינג אלס?'],
        ['That\'s all, thanks.', 'זה הכל, תודה.', 'דאטס אול, ת\'נקס']
      ]
    ],
    words: [
      ['salad', 'סלט', 'סלד', 'I\'ll have a salad.', 'אני אקח סלט.'],
      ['fork', 'מזלג', 'פורק', 'Can I have a fork?', 'אפשר לקבל מזלג?'],
      ['knife', 'סכין', 'נייף', 'This knife is not clean.', 'הסכין הזו לא נקייה.'],
      ['plate', 'צלחת', 'פלייט', 'The plate is very hot.', 'הצלחת מאוד חמה.'],
      ['glass', 'כוס (זכוכית)', 'גלס', 'A glass of water, please.', 'כוס מים, בבקשה.'],
      ['cup', 'כוס, ספל', 'קאפ', 'A cup of tea, please.', 'כוס תה, בבקשה.'],
      ['bottle', 'בקבוק', 'בוטל', 'A bottle of water, please.', 'בקבוק מים, בבקשה.'],
      ['pepper', 'פלפל', 'פפר', 'Salt and pepper, please.', 'מלח ופלפל, בבקשה.'],
      ['oil', 'שמן', 'אויל', 'Salad with olive oil.', 'סלט עם שמן זית.'],
      ['fresh', 'טרי', 'פרש', 'Is the fish fresh?', 'הדג טרי?']
    ],
    dialog: {
      title: 'מזמינים ארוחה', partner: 'Waiter',
      lines: [
        ['them', 'Hi, are you ready to order?', 'היי, אתם מוכנים להזמין?'],
        ['me', 'Yes. What do you recommend?', 'כן. מה אתה ממליץ?'],
        ['them', 'The chicken is very good today.', 'העוף מאוד טוב היום.'],
        ['me', 'Is it spicy?', 'זה חריף?'],
        ['them', 'No, not at all.', 'לא, בכלל לא.'],
        ['me', 'OK, I\'ll have the chicken. And water, please.', 'בסדר, אני אקח את העוף. ומים, בבקשה.'],
        ['them', 'Anything else?', 'עוד משהו?'],
        ['me', 'That\'s all, thanks.', 'זה הכל, תודה.']
      ]
    },
    story: {
      title: 'ערב במסעדה',
      lines: [
        ['On Saturday night we go to a restaurant.', 'במוצאי שבת אנחנו הולכים למסעדה.'],
        ['A table for two, please.', 'שולחן לשניים, בבקשה.'],
        ['The waiter brings the menu.', 'המלצר מביא את התפריט.'],
        ['My wife wants a salad and fish.', 'אשתי רוצה סלט ודג.'],
        ['I\'ll have the steak, please.', 'אני אקח את הסטייק, בבקשה.'],
        ['Can we have a bottle of water?', 'אפשר לקבל בקבוק מים?'],
        ['The food is fresh and delicious.', 'האוכל טרי וטעים.'],
        ['After dinner I drink a cup of coffee.', 'אחרי הארוחה אני שותה כוס קפה.'],
        ['Can we have the check, please?', 'אפשר לקבל את החשבון, בבקשה?'],
        ['What a nice evening!', 'איזה ערב נחמד!']
      ]
    }
  },
  // ---------- שבוע 8 ----------
  {
    title: 'קניות', en: 'Shopping',
    goal: 'לקנות בחנות, בסופר ובחנות לכלי עבודה',
    tip: {
      title: 'יותר ומדי',
      body: 'כדי להשוות מוסיפים er למילה קצרה: big ← bigger (יותר גדול), cheap ← cheaper (יותר זול). המילה too פירושה "מדי": too big = גדול מדי.'
    },
    lessons: [
      [
        ['I\'m just looking.', 'אני רק מסתכל.', 'איים ג\'אסט לוקינג'],
        ['Do you have this in large?', 'יש לכם את זה במידה לארג\'?', 'דו יו הב דיס אין לארג\'?'],
        ['Can I try it on?', 'אפשר למדוד?', 'קן איי טראי איט און?'],
        ['Where is the fitting room?', 'איפה תא המדידה?', 'וור איז דה פיטינג רום?'],
        ['It\'s too small.', 'זה קטן מדי.', 'איטס טו סמול'],
        ['It\'s too big.', 'זה גדול מדי.', 'איטס טו ביג']
      ],
      [
        ['Do you have it in black?', 'יש לכם את זה בשחור?', 'דו יו הב איט אין בלאק?'],
        ['I\'ll take it.', 'אני אקח את זה.', 'איל טייק איט'],
        ['Is there a discount?', 'יש הנחה?', 'איז דר א דיסקאונט?'],
        ['Can I get a receipt?', 'אפשר לקבל קבלה?', 'קן איי גט א ריסיט?'],
        ['Can I return it?', 'אפשר להחזיר את זה?', 'קן איי ריטרן איט?'],
        ['Where is the supermarket?', 'איפה הסופרמרקט?', 'וור איז דה סופרמרקט?']
      ],
      [
        ['I need milk and bread.', 'אני צריך חלב ולחם.', 'איי ניד מילק אנד ברד'],
        ['Where can I find eggs?', 'איפה אפשר למצוא ביצים?', 'וור קן איי פיינד אגז?'],
        ['A bag, please.', 'שקית, בבקשה.', 'א בג, פליז'],
        ['How much are the apples?', 'כמה עולים התפוחים?', 'האו מאץ\' אר די אפלז?'],
        ['One kilo of tomatoes.', 'קילו עגבניות.', 'וואן קילו אוף טומייטוז'],
        ['Is this on sale?', 'זה במבצע?', 'איז דיס און סייל?']
      ],
      [
        ['I need a screwdriver.', 'אני צריך מברג.', 'איי ניד א סקרודראייבר'],
        ['Do you sell cables?', 'אתם מוכרים כבלים?', 'דו יו סל קייבלז?'],
        ['I\'m looking for a light bulb.', 'אני מחפש נורה.', 'איים לוקינג פור א לייט בלב'],
        ['Which one is better?', 'איזה מהם יותר טוב?', 'וויץ\' וואן איז בטר?'],
        ['This one or that one?', 'זה או זה?', 'דיס וואן אור דאט וואן?'],
        ['Do you have a bigger one?', 'יש לכם אחד יותר גדול?', 'דו יו הב א ביגר וואן?']
      ]
    ],
    words: [
      ['store', 'חנות', 'סטור', 'The store opens at nine.', 'החנות נפתחת בתשע.'],
      ['market', 'שוק', 'מרקט', 'I buy vegetables at the market.', 'אני קונה ירקות בשוק.'],
      ['piece', 'חתיכה', 'פיס', 'A small piece, please.', 'חתיכה קטנה, בבקשה.'],
      ['kind', 'סוג', 'קיינד', 'What kind of shoes?', 'איזה סוג נעליים?'],
      ['another', 'עוד אחד, אחר', 'אנאדר', 'Can I see another one?', 'אפשר לראות עוד אחד?'],
      ['other', 'אחר', 'אאדר', 'Do you have other colors?', 'יש לכם צבעים אחרים?'],
      ['special', 'מיוחד', 'ספשל', 'Is there a special price?', 'יש מחיר מיוחד?'],
      ['empty', 'ריק', 'אמפטי', 'The fridge is empty.', 'המקרר ריק.'],
      ['pocket', 'כיס', 'פוקט', 'My phone is in my pocket.', 'הטלפון בכיס שלי.'],
      ['change', 'עודף, לשנות', 'צ\'יינג\'', 'Here\'s your change.', 'הנה העודף שלך.']
    ],
    dialog: {
      title: 'בחנות לכלי עבודה', partner: 'Seller',
      lines: [
        ['them', 'Hi, can I help you?', 'היי, אפשר לעזור?'],
        ['me', 'Yes, I\'m looking for a light bulb.', 'כן, אני מחפש נורה.'],
        ['them', 'LED or regular?', 'לד או רגילה?'],
        ['me', 'LED, please. Which one is better?', 'לד, בבקשה. איזו יותר טובה?'],
        ['them', 'This one is very good, and it\'s on sale.', 'הזאת מאוד טובה, והיא במבצע.'],
        ['me', 'Great, I\'ll take it. Can I get a receipt?', 'מעולה, אני אקח אותה. אפשר לקבל קבלה?'],
        ['them', 'Of course.', 'כמובן.'],
        ['me', 'Thank you very much.', 'תודה רבה.']
      ]
    },
    story: {
      title: 'קניות בשוק',
      lines: [
        ['The fridge is empty. We need food.', 'המקרר ריק. אנחנו צריכים אוכל.'],
        ['I go to the market with my wife.', 'אני הולך לשוק עם אשתי.'],
        ['How much are the tomatoes?', 'כמה עולות העגבניות?'],
        ['Ten shekels a kilo.', 'עשרה שקלים לקילו.'],
        ['Two kilos, please.', 'שני קילו, בבקשה.'],
        ['Then we go to a clothes store.', 'אחר כך אנחנו הולכים לחנות בגדים.'],
        ['I need new shoes for work.', 'אני צריך נעליים חדשות לעבודה.'],
        ['Do you have these in size forty-three?', 'יש לכם את אלה במידה ארבעים ושלוש?'],
        ['They\'re a bit expensive, but they\'re comfortable.', 'הן קצת יקרות, אבל הן נוחות.'],
        ['I\'ll take them.', 'אני אקח אותן.']
      ]
    }
  },
  // ---------- שבוע 9 ----------
  {
    title: 'מזג אוויר ובגדים', en: 'Weather and clothes',
    goal: 'לדבר על מזג האוויר, על בגדים ועל צבעים',
    tip: {
      title: 'It\'s hot',
      body: 'על מזג אוויר מתחילים ב-It\'s: It\'s hot (חם), It\'s cold (קר), It\'s raining (יורד גשם). ובגדים: I\'m wearing = אני לובש (עכשיו).'
    },
    lessons: [
      [
        ['What\'s the weather like today?', 'איך מזג האוויר היום?', 'ווטס דה וות\'ר לייק טודיי?'],
        ['It\'s hot today.', 'חם היום.', 'איטס הוט טודיי'],
        ['It\'s cold outside.', 'קר בחוץ.', 'איטס קולד אאוטסייד'],
        ['It\'s raining.', 'יורד גשם.', 'איטס ריינינג'],
        ['It\'s sunny.', 'יש שמש.', 'איטס סאני'],
        ['It\'s a beautiful day.', 'זה יום יפה.', 'איטס א ביוטיפול דיי']
      ],
      [
        ['I love the summer.', 'אני אוהב את הקיץ.', 'איי לאב דה סאמר'],
        ['I don\'t like the winter.', 'אני לא אוהב את החורף.', 'איי דונט לייק דה וינטר'],
        ['Take an umbrella.', 'קח מטרייה.', 'טייק אן אמברלה'],
        ['It\'s windy.', 'יש רוח.', 'איטס וינדי'],
        ['Tomorrow it will rain.', 'מחר ירד גשם.', 'טומורו איט וויל ריין'],
        ['It\'s very humid.', 'לח מאוד.', 'איטס ורי היומיד']
      ],
      [
        ['I\'m wearing a jacket.', 'אני לובש מעיל.', 'איים ורינג א ג\'קט'],
        ['Put on your shoes.', 'תנעל את הנעליים.', 'פוט און יור שוז'],
        ['Take off your coat.', 'תוריד את המעיל.', 'טייק אוף יור קוט'],
        ['I need a new shirt.', 'אני צריך חולצה חדשה.', 'איי ניד א ניו שרט'],
        ['These pants are too long.', 'המכנסיים האלה ארוכים מדי.', 'דיז פאנטס אר טו לונג'],
        ['Where are my sunglasses?', 'איפה משקפי השמש שלי?', 'וור אר מאי סאנגלאסז?']
      ],
      [
        ['I like the blue one.', 'אני אוהב את הכחול.', 'איי לייק דה בלו וואן'],
        ['Red, green, blue, white.', 'אדום, ירוק, כחול, לבן.', 'רד, גרין, בלו, ווייט'],
        ['Black, yellow, gray, brown.', 'שחור, צהוב, אפור, חום.', 'בלאק, יילו, גריי, בראון'],
        ['You look great!', 'אתה נראה מצוין!', 'יו לוק גרייט'],
        ['It looks good on you.', 'זה יושב עליך טוב.', 'איט לוקס גוד און יו'],
        ['What color do you want?', 'איזה צבע אתה רוצה?', 'ווט קאלר דו יו וונט?']
      ]
    ],
    words: [
      ['sun', 'שמש', 'סאן', 'The sun is very strong today.', 'השמש מאוד חזקה היום.'],
      ['snow', 'שלג', 'סנו', 'Is there snow on the mountain?', 'יש שלג על ההר?'],
      ['warm', 'חמים, נעים', 'וורם', 'It\'s warm today.', 'נעים וחמים היום.'],
      ['wet', 'רטוב', 'וט', 'My shirt is wet.', 'החולצה שלי רטובה.'],
      ['dry', 'יבש', 'דראי', 'Is it dry now?', 'זה יבש עכשיו?'],
      ['autumn', 'סתיו', 'אוטם', 'I like the autumn.', 'אני אוהב את הסתיו.'],
      ['clothes', 'בגדים', 'קלות\'ז', 'I need new clothes.', 'אני צריך בגדים חדשים.'],
      ['dress', 'שמלה', 'דרס', 'That\'s a beautiful dress.', 'זו שמלה יפה.'],
      ['hat', 'כובע', 'הט', 'Take a hat, it\'s sunny.', 'קח כובע, יש שמש.'],
      ['dark', 'חשוך, כהה', 'דרק', 'It gets dark early in winter.', 'בחורף מחשיך מוקדם.']
    ],
    dialog: {
      title: 'יוצאים מהבית', partner: 'Sarah',
      lines: [
        ['them', 'What\'s the weather like today?', 'איך מזג האוויר היום?'],
        ['me', 'It\'s cold outside, and it\'s windy.', 'קר בחוץ, ויש רוח.'],
        ['them', 'Really? I want to wear a T-shirt.', 'באמת? אני רוצה ללבוש טישרט.'],
        ['me', 'Take a jacket. Tomorrow it will rain.', 'קחי מעיל. מחר ירד גשם.'],
        ['them', 'OK. Do you like this jacket?', 'בסדר. אתה אוהב את המעיל הזה?'],
        ['me', 'Yes, it looks good on you.', 'כן, הוא יושב עלייך טוב.'],
        ['them', 'Thanks! Let\'s go.', 'תודה! בוא נלך.'],
        ['me', 'Wait, where are my keys?', 'רגע, איפה המפתחות שלי?']
      ]
    },
    story: {
      title: 'מה לובשים היום?',
      lines: [
        ['I look out the window.', 'אני מסתכל מהחלון.'],
        ['It\'s cloudy and cold.', 'מעונן וקר.'],
        ['Is it going to rain today?', 'הולך לרדת גשם היום?'],
        ['I take a jacket and an umbrella.', 'אני לוקח מעיל ומטרייה.'],
        ['At noon the sun comes out.', 'בצהריים השמש יוצאת.'],
        ['Now it\'s warm, and I\'m hot in my jacket.', 'עכשיו חמים, וחם לי במעיל.'],
        ['In the evening it rains a lot.', 'בערב יורד הרבה גשם.'],
        ['I come home wet!', 'אני חוזר הביתה רטוב!'],
        ['I put on dry clothes and drink hot tea.', 'אני לובש בגדים יבשים ושותה תה חם.'],
        ['I love the winter, but not the rain.', 'אני אוהב את החורף, אבל לא את הגשם.']
      ]
    }
  },
  // ---------- שבוע 10 ----------
  {
    title: 'איך מגיעים', en: 'Getting around',
    goal: 'לשאול דרך, להבין הוראות ולהסתדר בתחבורה',
    tip: {
      title: 'הוראות דרך',
      body: 'הוראות נאמרות בציווי, בלי you: Go (לך), Turn (פנה), Stop (עצור). מילות מקום: next to = ליד, across from = מול, behind = מאחורי, on the corner = בפינה.'
    },
    lessons: [
      [
        ['Excuse me, where is the train station?', 'סליחה, איפה תחנת הרכבת?', 'אקסקיוז מי, וור איז דה טריין סטיישן?'],
        ['Go straight.', 'תלך ישר.', 'גו סטרייט'],
        ['Turn left.', 'תפנה שמאלה.', 'טרן לפט'],
        ['Turn right.', 'תפנה ימינה.', 'טרן רייט'],
        ['It\'s on the corner.', 'זה בפינה.', 'איטס און דה קורנר'],
        ['Is it far?', 'זה רחוק?', 'איז איט פאר?']
      ],
      [
        ['It\'s a five-minute walk.', 'זה חמש דקות הליכה.', 'איטס א פייב מיניט ווק'],
        ['Can you show me on the map?', 'אתה יכול להראות לי על המפה?', 'קן יו שואו מי און דה מאפ?'],
        ['I\'m lost.', 'הלכתי לאיבוד.', 'איים לוסט'],
        ['Next to the bank.', 'ליד הבנק.', 'נקסט טו דה בנק'],
        ['Across from the park.', 'מול הפארק.', 'אקרוס פרום דה פארק'],
        ['Behind the hotel.', 'מאחורי המלון.', 'ביהיינד דה הוטל']
      ],
      [
        ['Which bus goes to the city center?', 'איזה אוטובוס נוסע למרכז העיר?', 'וויץ\' באס גואוז טו דה סיטי סנטר?'],
        ['One ticket, please.', 'כרטיס אחד, בבקשה.', 'וואן טיקט, פליז'],
        ['When is the next train?', 'מתי הרכבת הבאה?', 'ון איז דה נקסט טריין?'],
        ['Where do I get off?', 'איפה אני יורד?', 'וור דו איי גט אוף?'],
        ['To this address, please.', 'לכתובת הזאת, בבקשה.', 'טו דיס אדרס, פליז'],
        ['Stop here, please.', 'עצור כאן, בבקשה.', 'סטופ הייר, פליז']
      ],
      [
        ['I want to rent a car.', 'אני רוצה לשכור רכב.', 'איי וונט טו רנט א קאר'],
        ['Where can I park?', 'איפה אפשר לחנות?', 'וור קן איי פארק?'],
        ['Is parking free?', 'החניה בחינם?', 'איז פארקינג פרי?'],
        ['Where is the gas station?', 'איפה תחנת הדלק?', 'וור איז דה גאס סטיישן?'],
        ['There is a lot of traffic.', 'יש הרבה פקקים.', 'דר איז א לוט אוף טראפיק'],
        ['I\'ll be there in ten minutes.', 'אני אהיה שם בעוד עשר דקות.', 'איל בי דר אין טן מיניטס']
      ]
    ],
    words: [
      ['road', 'כביש, דרך', 'רוד', 'This road is very busy.', 'הכביש הזה מאוד עמוס.'],
      ['bridge', 'גשר', 'ברידג\'', 'Go over the bridge.', 'תעבור על הגשר.'],
      ['front', 'חזית, מלפנים', 'פראנט', 'I\'m in front of the bank.', 'אני מול הבנק.'],
      ['side', 'צד', 'סייד', 'It\'s on the other side.', 'זה בצד השני.'],
      ['between', 'בין', 'ביטווין', 'It\'s between the bank and the park.', 'זה בין הבנק לפארק.'],
      ['through', 'דרך (מעבר)', 'ת\'רו', 'Go through the park.', 'תעבור דרך הפארק.'],
      ['cross', 'לחצות', 'קרוס', 'Cross the street here.', 'תחצה את הרחוב כאן.'],
      ['follow', 'לעקוב, ללכת אחרי', 'פולו', 'Follow me.', 'בוא אחריי.'],
      ['driver', 'נהג', 'דרייבר', 'The bus driver is very nice.', 'נהג האוטובוס מאוד נחמד.'],
      ['bike', 'אופניים', 'בייק', 'I go to work by bike.', 'אני נוסע לעבודה באופניים.']
    ],
    dialog: {
      title: 'מחפשים את הרכבת', partner: 'Local',
      lines: [
        ['me', 'Excuse me, where is the train station?', 'סליחה, איפה תחנת הרכבת?'],
        ['them', 'Go straight and turn left at the bank.', 'תלך ישר ותפנה שמאלה ליד הבנק.'],
        ['me', 'Is it far?', 'זה רחוק?'],
        ['them', 'No, it\'s a five-minute walk.', 'לא, זה חמש דקות הליכה.'],
        ['me', 'Can you show me on the map?', 'אתה יכול להראות לי על המפה?'],
        ['them', 'Sure. It\'s here, across from the park.', 'בטח. זה כאן, מול הפארק.'],
        ['me', 'Thank you very much.', 'תודה רבה.'],
        ['them', 'You\'re welcome. Have a nice day!', 'בבקשה. יום נעים!']
      ]
    },
    story: {
      title: 'הלכתי לאיבוד',
      lines: [
        ['I\'m in a new city.', 'אני בעיר חדשה.'],
        ['I\'m looking for the train station.', 'אני מחפש את תחנת הרכבת.'],
        ['Excuse me, where is the train station?', 'סליחה, איפה תחנת הרכבת?'],
        ['A man says: Go straight, and turn left.', 'איש אומר: תלך ישר, ותפנה שמאלה.'],
        ['Cross the bridge, and go through the park.', 'תחצה את הגשר, ותעבור דרך הפארק.'],
        ['The station is on the right side.', 'התחנה בצד ימין.'],
        ['Is it far? No, it\'s a ten-minute walk.', 'זה רחוק? לא, עשר דקות הליכה.'],
        ['I walk and walk. Where is it?', 'אני הולך והולך. איפה זה?'],
        ['Oh, there it is, in front of me!', 'הנה זה, ממש מולי!'],
        ['Thank you, Google Maps!', 'תודה, גוגל מפות!']
      ]
    }
  },
  // ---------- שבוע 11 ----------
  {
    title: 'בריאות', en: 'Health',
    goal: 'להגיד מה כואב, להסתדר אצל רופא ובבית מרקחת',
    tip: {
      title: 'כואב לי',
      body: 'יש שתי דרכים: I have a headache (כאב ראש), או My back hurts (כואב לי הגב). להרגיש: I feel sick = אני מרגיש חולה, I feel better = אני מרגיש יותר טוב.'
    },
    lessons: [
      [
        ['I don\'t feel well.', 'אני לא מרגיש טוב.', 'איי דונט פיל וול'],
        ['I have a headache.', 'כואב לי הראש.', 'איי הב א הדאייק'],
        ['My back hurts.', 'כואב לי הגב.', 'מאי בק הרטס'],
        ['I have a fever.', 'יש לי חום.', 'איי הב א פיבר'],
        ['I feel sick.', 'אני מרגיש חולה.', 'איי פיל סיק'],
        ['I have a cold.', 'אני מצונן.', 'איי הב א קולד']
      ],
      [
        ['I need to see a doctor.', 'אני צריך ללכת לרופא.', 'איי ניד טו סי א דוקטור'],
        ['I have an appointment at ten.', 'יש לי תור בעשר.', 'איי הב אן אפוינטמנט את טן'],
        ['It hurts here.', 'כואב לי כאן.', 'איט הרטס הייר'],
        ['Since yesterday.', 'מאתמול.', 'סינס יסטרדיי'],
        ['Is it serious?', 'זה רציני?', 'איז איט סיריאס?'],
        ['What should I do?', 'מה אני צריך לעשות?', 'ווט שוד איי דו?']
      ],
      [
        ['Where is the pharmacy?', 'איפה בית המרקחת?', 'וור איז דה פארמסי?'],
        ['I need something for a headache.', 'אני צריך משהו לכאב ראש.', 'איי ניד סאמת\'ינג פור א הדאייק'],
        ['How many times a day?', 'כמה פעמים ביום?', 'האו מני טיימז א דיי?'],
        ['Twice a day, after meals.', 'פעמיים ביום, אחרי האוכל.', 'טוואייס א דיי, אפטר מילז'],
        ['Do I need a prescription?', 'אני צריך מרשם?', 'דו איי ניד א פריסקריפשן?'],
        ['Call an ambulance!', 'תזמינו אמבולנס!', 'קול אן אמבולנס']
      ],
      [
        ['Get well soon!', 'החלמה מהירה!', 'גט וול סון'],
        ['How do you feel today?', 'איך אתה מרגיש היום?', 'האו דו יו פיל טודיי?'],
        ['I feel better.', 'אני מרגיש יותר טוב.', 'איי פיל בטר'],
        ['You need to rest.', 'אתה צריך לנוח.', 'יו ניד טו רסט'],
        ['Drink a lot of water.', 'תשתה הרבה מים.', 'דרינק א לוט אוף ווטר'],
        ['Take care of yourself.', 'תשמור על עצמך.', 'טייק קר אוף יורסלף']
      ]
    ],
    words: [
      ['head', 'ראש', 'הד', 'My head hurts.', 'הראש כואב לי.'],
      ['eye', 'עין', 'איי', 'Something is in my eye.', 'משהו נכנס לי לעין.'],
      ['ear', 'אוזן', 'איר', 'My ear hurts.', 'האוזן כואבת לי.'],
      ['mouth', 'פה', 'מאות\'', 'Open your mouth, please.', 'תפתח את הפה, בבקשה.'],
      ['teeth', 'שיניים', 'טית\'', 'I brush my teeth twice a day.', 'אני מצחצח שיניים פעמיים ביום.'],
      ['stomach', 'בטן, קיבה', 'סטאמק', 'I have a stomachache.', 'כואבת לי הבטן.'],
      ['leg', 'רגל', 'לג', 'I hurt my leg.', 'נפגעתי ברגל.'],
      ['back', 'גב', 'בק', 'My back hurts from work.', 'הגב כואב לי מהעבודה.'],
      ['pain', 'כאב', 'פיין', 'I\'m in a lot of pain.', 'כואב לי מאוד.'],
      ['medicine', 'תרופה', 'מדיסין', 'Take this medicine after meals.', 'קח את התרופה הזו אחרי האוכל.']
    ],
    dialog: {
      title: 'אצל הרופא', partner: 'Doctor',
      lines: [
        ['them', 'Hello. What\'s the problem?', 'שלום. מה הבעיה?'],
        ['me', 'I don\'t feel well. I have a headache and a fever.', 'אני לא מרגיש טוב. כואב לי הראש ויש לי חום.'],
        ['them', 'Since when?', 'ממתי?'],
        ['me', 'Since yesterday.', 'מאתמול.'],
        ['them', 'Does it hurt here?', 'כואב כאן?'],
        ['me', 'Yes, it hurts here. Is it serious?', 'כן, כואב לי כאן. זה רציני?'],
        ['them', 'No, it\'s just a cold. You need to rest and drink a lot of water.', 'לא, זו רק הצטננות. אתה צריך לנוח ולשתות הרבה מים.'],
        ['me', 'Thank you, doctor.', 'תודה, דוקטור.']
      ]
    },
    story: {
      title: 'אצל הרופא',
      lines: [
        ['I don\'t feel well today.', 'אני לא מרגיש טוב היום.'],
        ['My head hurts, and I have a fever.', 'כואב לי הראש, ויש לי חום.'],
        ['I call the clinic and make an appointment.', 'אני מתקשר למרפאה וקובע תור.'],
        ['The doctor asks: How long have you been sick?', 'הרופא שואל: כמה זמן אתה חולה?'],
        ['Two days, I say.', 'יומיים, אני אומר.'],
        ['He says: Open your mouth, please.', 'הוא אומר: תפתח את הפה, בבקשה.'],
        ['It\'s just a cold. Drink a lot of water and rest.', 'זו רק הצטננות. תשתה הרבה מים ותנוח.'],
        ['He gives me medicine.', 'הוא נותן לי תרופה.'],
        ['I stay home for two days.', 'אני נשאר בבית יומיים.'],
        ['Now I feel much better.', 'עכשיו אני מרגיש הרבה יותר טוב.']
      ]
    }
  },
  // ---------- שבוע 12 ----------
  {
    title: 'מה היה', en: 'What happened',
    goal: 'לספר מה עשית ולשאול אחרים על מה שהיה',
    tip: {
      title: 'זמן עבר',
      body: 'רוב הפעלים מקבלים ed: work ← worked, call ← called. כמה פעלים שוברים את החוק, ושווה לזכור אותם: go ← went, see ← saw, have ← had, do ← did, find ← found. בשאלה ובשלילה משתמשים ב-did, והפועל חוזר לצורה הרגילה: Did you go? I didn\'t go.'
    },
    lessons: [
      [
        ['Yesterday I worked a lot.', 'אתמול עבדתי הרבה.', 'יסטרדיי איי וורקט א לוט'],
        ['I went to the beach.', 'הלכתי לים.', 'איי וונט טו דה ביץ\''],
        ['I was very tired.', 'הייתי מאוד עייף.', 'איי ווז ורי טאיירד'],
        ['We had a great time.', 'היה לנו מעולה.', 'ווי האד א גרייט טיים'],
        ['I saw a good movie.', 'ראיתי סרט טוב.', 'איי סו א גוד מובי'],
        ['I didn\'t sleep well.', 'לא ישנתי טוב.', 'איי דידנט סליפ וול']
      ],
      [
        ['What did you do yesterday?', 'מה עשית אתמול?', 'ווט דיד יו דו יסטרדיי?'],
        ['Where did you go?', 'לאן הלכת?', 'וור דיד יו גו?'],
        ['Did you have a good weekend?', 'היה לך סוף שבוע טוב?', 'דיד יו הב א גוד וויקנד?'],
        ['How was your day?', 'איך היה היום שלך?', 'האו ווז יור דיי?'],
        ['It was great!', 'היה מעולה!', 'איט ווז גרייט'],
        ['It was a long day.', 'זה היה יום ארוך.', 'איט ווז א לונג דיי']
      ],
      [
        ['Last week I fixed a big electrical panel.', 'בשבוע שעבר תיקנתי לוח גדול.', 'לאסט וויק איי פיקסט א ביג אילקטריקל פאנל'],
        ['I started my business a few years ago.', 'פתחתי את העסק שלי לפני כמה שנים.', 'איי סטארטד מאי ביזנס א פיו ירז אגו'],
        ['I called you this morning.', 'התקשרתי אליך הבוקר.', 'איי קולד יו דיס מורנינג'],
        ['I forgot my keys.', 'שכחתי את המפתחות.', 'איי פורגוט מאי קיז'],
        ['I lost my phone.', 'איבדתי את הטלפון.', 'איי לוסט מאי פון'],
        ['I found it!', 'מצאתי אותו!', 'איי פאונד איט']
      ],
      [
        ['When I was a child, I played football.', 'כשהייתי ילד שיחקתי כדורגל.', 'ון איי ווז א צ\'איילד, איי פלייד פוטבול'],
        ['I learned a lot.', 'למדתי הרבה.', 'איי לרנד א לוט'],
        ['I met him at work.', 'פגשתי אותו בעבודה.', 'איי מט הים את וורק'],
        ['It happened last night.', 'זה קרה אתמול בלילה.', 'איט הפנד לאסט נייט'],
        ['I told him.', 'אמרתי לו.', 'איי טולד הים'],
        ['I thought about it.', 'חשבתי על זה.', 'איי ת\'וט אבאוט איט']
      ]
    ],
    words: [
      ['remember', 'לזכור', 'ריממבר', 'I don\'t remember his name.', 'אני לא זוכר את השם שלו.'],
      ['once', 'פעם אחת', 'וואנס', 'I was there once.', 'הייתי שם פעם אחת.'],
      ['during', 'במשך, בזמן', 'דיורינג', 'I slept during the movie.', 'ישנתי בזמן הסרט.'],
      ['lose', 'לאבד, להפסיד', 'לוז', 'I always lose my keys.', 'אני תמיד מאבד את המפתחות.'],
      ['fall', 'ליפול', 'פול', 'Be careful, don\'t fall.', 'תיזהר, אל תיפול.'],
      ['cry', 'לבכות', 'קראי', 'The baby cried all night.', 'התינוק בכה כל הלילה.'],
      ['news', 'חדשות', 'ניוז', 'Did you hear the news?', 'שמעת את החדשות?'],
      ['surprise', 'הפתעה', 'סרפרייז', 'What a nice surprise!', 'איזו הפתעה נחמדה!'],
      ['real', 'אמיתי', 'ריל', 'Is that your real name?', 'זה השם האמיתי שלך?'],
      ['guess', 'לנחש', 'גס', 'Guess what happened!', 'נחש מה קרה!']
    ],
    dialog: {
      title: 'מה עשית בסוף השבוע?', partner: 'Mike',
      lines: [
        ['them', 'Hi Netanel! How was your weekend?', 'היי נתנאל! איך היה סוף השבוע?'],
        ['me', 'It was great! I went to the beach.', 'היה מעולה! הלכתי לים.'],
        ['them', 'Nice! What did you do yesterday?', 'נחמד! מה עשית אתמול?'],
        ['me', 'Yesterday I worked a lot. It was a long day.', 'אתמול עבדתי הרבה. זה היה יום ארוך.'],
        ['them', 'Did you sleep well?', 'ישנת טוב?'],
        ['me', 'No, I didn\'t sleep well. I was very tired.', 'לא, לא ישנתי טוב. הייתי מאוד עייף.'],
        ['them', 'Oh no! I called you this morning.', 'אוי לא! התקשרתי אליך הבוקר.'],
        ['me', 'Sorry, I lost my phone. But I found it!', 'סליחה, איבדתי את הטלפון. אבל מצאתי אותו!']
      ]
    },
    story: {
      title: 'סוף שבוע מוצלח',
      lines: [
        ['Last weekend was great.', 'סוף השבוע שעבר היה מעולה.'],
        ['On Friday I finished work early.', 'ביום שישי סיימתי לעבוד מוקדם.'],
        ['We went to the beach with the kids.', 'הלכנו לים עם הילדים.'],
        ['The water was warm, and we swam a lot.', 'המים היו חמים, ושחינו הרבה.'],
        ['Then we ate pizza on the beach.', 'אחר כך אכלנו פיצה על החוף.'],
        ['On Saturday we visited my parents.', 'בשבת ביקרנו את ההורים שלי.'],
        ['My mom made a big lunch.', 'אמא שלי הכינה ארוחת צהריים גדולה.'],
        ['In the evening we watched a movie.', 'בערב ראינו סרט.'],
        ['I fell asleep during the movie!', 'נרדמתי באמצע הסרט!'],
        ['It was a really nice weekend.', 'זה היה סוף שבוע ממש נחמד.']
      ]
    }
  },
  // ---------- שבוע 13 ----------
  {
    title: 'חברים ובילויים', en: 'Friends and going out',
    goal: 'להזמין חברים, לקבוע מתי ואיפה, וליהנות ביחד',
    tip: {
      title: 'להזמין ולענות',
      body: 'להזמין: Do you want to...? (אתה רוצה ל...?) או Let\'s... (בוא נ...). לענות: Sure! או Sounds good! (נשמע טוב). לסרב בנימוס: Sorry, I can\'t.'
    },
    lessons: [
      [
        ['Are you free tonight?', 'אתה פנוי הערב?', 'אר יו פרי טונייט?'],
        ['Do you want to go out?', 'אתה רוצה לצאת?', 'דו יו וונט טו גו אאוט?'],
        ['Let\'s go to the movies.', 'בוא נלך לקולנוע.', 'לטס גו טו דה מוביז'],
        ['Sounds good!', 'נשמע טוב!', 'סאונדז גוד'],
        ['Sorry, I can\'t tonight.', 'סליחה, אני לא יכול הערב.', 'סורי, איי קאנט טונייט'],
        ['Maybe next time.', 'אולי בפעם הבאה.', 'מייבי נקסט טיים']
      ],
      [
        ['What time do we meet?', 'באיזו שעה נפגשים?', 'ווט טיים דו ווי מיט?'],
        ['Let\'s meet at eight.', 'בוא ניפגש בשמונה.', 'לטס מיט את אייט'],
        ['Where do we meet?', 'איפה נפגשים?', 'וור דו ווי מיט?'],
        ['I\'ll pick you up.', 'אני אאסוף אותך.', 'איל פיק יו אפ'],
        ['See you there!', 'נתראה שם!', 'סי יו דר'],
        ['Don\'t be late!', 'אל תאחר!', 'דונט בי לייט']
      ],
      [
        ['This place is great.', 'המקום הזה מעולה.', 'דיס פלייס איז גרייט'],
        ['Do you want to dance?', 'אתה רוצה לרקוד?', 'דו יו וונט טו דאנס?'],
        ['Let\'s take a picture.', 'בוא נצטלם.', 'לטס טייק א פיקצ\'ר'],
        ['I\'m having fun.', 'אני נהנה.', 'איים האבינג פאן'],
        ['It\'s getting late.', 'נהיה מאוחר.', 'איטס גטינג לייט'],
        ['I had a great time.', 'היה לי ממש כיף.', 'איי האד א גרייט טיים']
      ],
      [
        ['He\'s my best friend.', 'הוא החבר הכי טוב שלי.', 'היז מאי בסט פרנד'],
        ['We grew up together.', 'גדלנו ביחד.', 'ווי גרו אפ טוגד\'ר'],
        ['I miss you.', 'אני מתגעגע אליך.', 'איי מיס יו'],
        ['Long time no see!', 'מזמן לא התראינו!', 'לונג טיים נו סי'],
        ['How is your family?', 'מה שלום המשפחה?', 'האו איז יור פמילי?'],
        ['Say hello to your wife.', 'תמסור ד"ש לאשתך.', 'סיי הלו טו יור וואייף']
      ]
    ],
    words: [
      ['sing', 'לשיר', 'סינג', 'Do you like to sing?', 'אתה אוהב לשיר?'],
      ['swim', 'לשחות', 'סווים', 'I swim every summer.', 'אני שוחה כל קיץ.'],
      ['ball', 'כדור', 'בול', 'The kids play with a ball.', 'הילדים משחקים בכדור.'],
      ['beer', 'בירה', 'ביר', 'Let\'s have a beer.', 'בוא נשתה בירה.'],
      ['joke', 'בדיחה', 'ג\'וק', 'Tell me a joke.', 'ספר לי בדיחה.'],
      ['join', 'להצטרף', 'ג\'וין', 'Do you want to join us?', 'אתה רוצה להצטרף אלינו?'],
      ['guys', 'חבר\'ה', 'גייז', 'Hi guys!', 'היי חבר\'ה!'],
      ['cake', 'עוגה', 'קייק', 'This cake is delicious.', 'העוגה הזו טעימה.'],
      ['win', 'לנצח', 'ווין', 'Who won the game?', 'מי ניצח במשחק?'],
      ['glad', 'שמח', 'גלד', 'I\'m glad you came.', 'אני שמח שבאת.']
    ],
    dialog: {
      title: 'קובעים לצאת', partner: 'Mike',
      lines: [
        ['them', 'Hey Netanel! Are you free tonight?', 'היי נתנאל! אתה פנוי הערב?'],
        ['me', 'Yes, I\'m free. Why?', 'כן, אני פנוי. למה?'],
        ['them', 'Do you want to go to the movies?', 'אתה רוצה ללכת לקולנוע?'],
        ['me', 'Sounds good! What time do we meet?', 'נשמע טוב! באיזו שעה נפגשים?'],
        ['them', 'Let\'s meet at eight.', 'בוא ניפגש בשמונה.'],
        ['me', 'OK. I\'ll pick you up.', 'בסדר. אני אאסוף אותך.'],
        ['them', 'Great! Don\'t be late!', 'מעולה! אל תאחר!'],
        ['me', 'Don\'t worry. See you at eight!', 'אל תדאג. נתראה בשמונה!']
      ]
    },
    story: {
      title: 'ערב עם החבר\'ה',
      lines: [
        ['Mike sends me a message.', 'מייק שולח לי הודעה.'],
        ['Are you free tonight? Let\'s go out!', 'אתה פנוי הערב? בוא נצא!'],
        ['Sure! Where do you want to go?', 'בטח! לאן אתה רוצה ללכת?'],
        ['There\'s a game tonight. Let\'s watch it at a bar.', 'יש משחק הערב. בוא נראה אותו בבר.'],
        ['We meet at eight with two more friends.', 'אנחנו נפגשים בשמונה עם עוד שני חברים.'],
        ['We order beer and some food.', 'אנחנו מזמינים בירה וקצת אוכל.'],
        ['Our team wins, two to one!', 'הקבוצה שלנו מנצחת, שתיים-אחת!'],
        ['Everybody is happy, and we sing.', 'כולם שמחים, ואנחנו שרים.'],
        ['I come home at midnight.', 'אני חוזר הביתה בחצות.'],
        ['What a fun night!', 'איזה ערב כיף!']
      ]
    }
  },
  // ---------- שבוע 14 ----------
  {
    title: 'בטלפון ובהודעות', en: 'Phone and messages',
    goal: 'לדבר בטלפון, להסתדר כשלא שומעים, ולשלוח הודעות',
    tip: {
      title: 'This is',
      body: 'בטלפון אומרים This is Netanel (מדבר נתנאל), ולא I am. כשלא שומעים טוב: Sorry, can you say that again? הודעה = message, לשלוח = send.'
    },
    lessons: [
      [
        ['Hello, who is this?', 'הלו, מי זה?', 'הלו, הו איז דיס?'],
        ['Hi, this is Netanel.', 'היי, מדבר נתנאל.', 'היי, דיס איז נתנאל'],
        ['Can I speak to Mike?', 'אפשר לדבר עם מייק?', 'קן איי ספיק טו מייק?'],
        ['Hold on a second.', 'רגע אחד.', 'הולד און א סקנד'],
        ['He\'s not here right now.', 'הוא לא כאן כרגע.', 'היז נוט הייר רייט נאו'],
        ['Can you call me back?', 'אתה יכול לחזור אליי?', 'קן יו קול מי בק?']
      ],
      [
        ['Sorry, I can\'t hear you.', 'סליחה, אני לא שומע אותך.', 'סורי, איי קאנט הייר יו'],
        ['The connection is bad.', 'הקליטה גרועה.', 'דה קונקשן איז בד'],
        ['Can you say that again?', 'אתה יכול להגיד את זה שוב?', 'קן יו סיי דאט אגיין?'],
        ['My battery is low.', 'הסוללה שלי חלשה.', 'מאי בטרי איז לואו'],
        ['I\'ll call you later.', 'אני אתקשר אליך אחר כך.', 'איל קול יו לייטר'],
        ['Sorry, wrong number.', 'סליחה, טעות במספר.', 'סורי, רונג נאמבר']
      ],
      [
        ['I sent you a message.', 'שלחתי לך הודעה.', 'איי סנט יו א מסג\''],
        ['Did you get my message?', 'קיבלת את ההודעה שלי?', 'דיד יו גט מאי מסג\'?'],
        ['Send me the address.', 'תשלח לי את הכתובת.', 'סנד מי די אדרס'],
        ['Text me when you arrive.', 'תשלח לי הודעה כשתגיע.', 'טקסט מי ון יו אראייב'],
        ['I\'m on my way.', 'אני בדרך.', 'איים און מאי וויי'],
        ['I\'m running late.', 'אני מאחר קצת.', 'איים ראנינג לייט']
      ],
      [
        ['What\'s your email?', 'מה המייל שלך?', 'ווטס יור אימייל?'],
        ['Can I have your WhatsApp?', 'אפשר את הוואטסאפ שלך?', 'קן איי הב יור ווטסאפ?'],
        ['I didn\'t see your call.', 'לא ראיתי שהתקשרת.', 'איי דידנט סי יור קול'],
        ['Sorry, I was busy.', 'סליחה, הייתי עסוק.', 'סורי, איי ווז ביזי'],
        ['Let\'s talk tomorrow.', 'בוא נדבר מחר.', 'לטס טוק טומורו'],
        ['Bye, talk to you soon!', 'ביי, נדבר בקרוב!', 'באיי, טוק טו יו סון']
      ]
    ],
    words: [
      ['answer', 'לענות, תשובה', 'אנסר', 'Why don\'t you answer the phone?', 'למה אתה לא עונה לטלפון?'],
      ['voice', 'קול', 'וויס', 'I know that voice!', 'אני מכיר את הקול הזה!'],
      ['question', 'שאלה', 'קווסצ\'ן', 'Can I ask you a question?', 'אפשר לשאול אותך שאלה?'],
      ['word', 'מילה', 'וורד', 'What does this word mean?', 'מה המילה הזו אומרת?'],
      ['letter', 'מכתב, אות', 'לטר', 'I got a letter from the bank.', 'קיבלתי מכתב מהבנק.'],
      ['loud', 'רועש, חזק', 'לאוד', 'The music is too loud.', 'המוזיקה חזקה מדי.'],
      ['quick', 'מהיר', 'קוויק', 'Just a quick question.', 'רק שאלה מהירה.'],
      ['slowly', 'לאט', 'סלואולי', 'Can you speak slowly, please?', 'אתה יכול לדבר לאט, בבקשה?'],
      ['explain', 'להסביר', 'אקספליין', 'Can you explain again?', 'אתה יכול להסביר שוב?'],
      ['anyone', 'מישהו (בשאלה)', 'אניוואן', 'Is anyone home?', 'יש מישהו בבית?']
    ],
    dialog: {
      title: 'שיחת טלפון', partner: 'Anna',
      lines: [
        ['them', 'Hello, who is this?', 'הלו, מי זה?'],
        ['me', 'Hi, this is Netanel. Can I speak to Mike?', 'היי, מדבר נתנאל. אפשר לדבר עם מייק?'],
        ['them', 'Sorry, he\'s not here right now.', 'סליחה, הוא לא כאן כרגע.'],
        ['me', 'OK. Can he call me back?', 'בסדר. הוא יכול לחזור אליי?'],
        ['them', 'Sure. What\'s your number?', 'בטח. מה המספר שלך?'],
        ['me', 'Sorry, I can\'t hear you. The connection is bad.', 'סליחה, אני לא שומע אותך. הקליטה גרועה.'],
        ['them', 'What is your number?', 'מה המספר שלך?'],
        ['me', 'I\'ll send you a message. Thank you!', 'אני אשלח לך הודעה. תודה!']
      ]
    },
    story: {
      title: 'שיחת טלפון באנגלית',
      lines: [
        ['My phone rings. It\'s a number from abroad.', 'הטלפון מצלצל. זה מספר מחו"ל.'],
        ['Hello? Who\'s speaking?', 'הלו? מי מדבר?'],
        ['Hi, this is John from the hotel in London.', 'היי, כאן ג\'ון מהמלון בלונדון.'],
        ['Sorry, can you speak slowly, please?', 'סליחה, אתה יכול לדבר לאט, בבקשה?'],
        ['Of course. We have a question about your booking.', 'כמובן. יש לנו שאלה לגבי ההזמנה שלך.'],
        ['When do you arrive?', 'מתי אתה מגיע?'],
        ['On Monday, at about ten in the evening.', 'ביום שני, בערך בעשר בערב.'],
        ['No problem. Thank you, sir.', 'אין בעיה. תודה, אדוני.'],
        ['I hang up and smile.', 'אני מנתק ומחייך.'],
        ['My first phone call in English!', 'שיחת הטלפון הראשונה שלי באנגלית!']
      ]
    }
  },
  // ---------- שבוע 15 ----------
  {
    title: 'בשדה התעופה ובמלון', en: 'Airport and hotel',
    goal: 'לעבור את שדה התעופה ולהסתדר במלון לבד',
    tip: {
      title: 'לבקש בנימוס',
      body: 'I\'d like (איד לייק) זה "הייתי רוצה", הדרך המנומסת לבקש. I want נשמע קצת חד. There is = יש (משהו במקום), There is no = אין.'
    },
    lessons: [
      [
        ['Here is my passport.', 'הנה הדרכון שלי.', 'הייר איז מאי פספורט'],
        ['Where is gate twelve?', 'איפה שער שתים עשרה?', 'וור איז גייט טוולב?'],
        ['I have one bag.', 'יש לי תיק אחד.', 'איי הב וואן בג'],
        ['Is the flight on time?', 'הטיסה בזמן?', 'איז דה פלייט און טיים?'],
        ['The flight is delayed.', 'הטיסה מתעכבת.', 'דה פלייט איז דילייד'],
        ['Where is the bathroom?', 'איפה השירותים?', 'וור איז דה בת\'רום?']
      ],
      [
        ['I have a reservation.', 'יש לי הזמנה.', 'איי הב א רזרביישן'],
        ['It\'s under the name Netanel.', 'זה על השם נתנאל.', 'איטס אנדר דה ניים נתנאל'],
        ['For three nights.', 'לשלושה לילות.', 'פור ת\'רי נייטס'],
        ['What time is check-out?', 'מתי צריך לפנות את החדר?', 'ווט טיים איז צ\'ק-אאוט?'],
        ['Is breakfast included?', 'ארוחת בוקר כלולה?', 'איז ברקפסט אינקלודד?'],
        ['What\'s the Wi-Fi password?', 'מה הסיסמה לוויי-פיי?', 'ווטס דה וואי-פאי פסוורד?']
      ],
      [
        ['The air conditioner doesn\'t work.', 'המזגן לא עובד.', 'די אייר קונדישנר דאזנט וורק'],
        ['There is no hot water.', 'אין מים חמים.', 'דר איז נו הוט ווטר'],
        ['Can I change rooms?', 'אפשר להחליף חדר?', 'קן איי צ\'יינג\' רומז?'],
        ['The room is too noisy.', 'החדר רועש מדי.', 'דה רום איז טו נויזי'],
        ['Can you help me, please?', 'אתה יכול לעזור לי, בבקשה?', 'קן יו הלפ מי, פליז?'],
        ['I need a taxi to the airport.', 'אני צריך מונית לשדה התעופה.', 'איי ניד א טקסי טו די ארפורט']
      ],
      [
        ['I\'d like a window seat.', 'הייתי רוצה מושב ליד החלון.', 'איד לייק א וינדו סיט'],
        ['Where can I get a SIM card?', 'איפה אפשר להשיג כרטיס סים?', 'וור קן איי גט א סים קארד?'],
        ['I\'m here on vacation.', 'אני כאן בחופשה.', 'איים הייר און וקיישן'],
        ['I\'m here for a week.', 'אני כאן לשבוע.', 'איים הייר פור א וויק'],
        ['Excuse me, is this seat free?', 'סליחה, המקום הזה פנוי?', 'אקסקיוז מי, איז דיס סיט פרי?'],
        ['My suitcase didn\'t arrive.', 'המזוודה שלי לא הגיעה.', 'מאי סוטקייס דידנט אראייב']
      ]
    ],
    words: [
      ['plane', 'מטוס', 'פליין', 'The plane is late.', 'המטוס מאחר.'],
      ['fly', 'לטוס', 'פלאי', 'We fly to Rome tomorrow.', 'אנחנו טסים לרומא מחר.'],
      ['country', 'מדינה, ארץ', 'קאנטרי', 'What country are you from?', 'מאיזו מדינה אתה?'],
      ['language', 'שפה', 'לנגוויג\'', 'English is an important language.', 'אנגלית היא שפה חשובה.'],
      ['trip', 'טיול, נסיעה', 'טריפ', 'Have a nice trip!', 'נסיעה טובה!'],
      ['passport', 'דרכון', 'פספורט', 'Here is my passport.', 'הנה הדרכון שלי.'],
      ['suitcase', 'מזוודה', 'סוטקייס', 'My suitcase is very heavy.', 'המזוודה שלי מאוד כבדה.'],
      ['boat', 'סירה', 'בוט', 'We took a boat to the island.', 'לקחנו סירה לאי.'],
      ['high', 'גבוה', 'האי', 'The room is on a high floor.', 'החדר בקומה גבוהה.'],
      ['famous', 'מפורסם', 'פיימס', 'This hotel is very famous.', 'המלון הזה מאוד מפורסם.']
    ],
    dialog: {
      title: 'בקבלה של המלון', partner: 'Receptionist',
      lines: [
        ['them', 'Good evening. How can I help you?', 'ערב טוב. איך אפשר לעזור?'],
        ['me', 'Hi, I have a reservation. It\'s under the name Netanel.', 'היי, יש לי הזמנה. זה על השם נתנאל.'],
        ['them', 'Yes, for three nights. Can I see your passport?', 'כן, לשלושה לילות. אפשר לראות את הדרכון שלך?'],
        ['me', 'Here is my passport. Is breakfast included?', 'הנה הדרכון שלי. ארוחת בוקר כלולה?'],
        ['them', 'Yes, from seven to ten.', 'כן, משבע עד עשר.'],
        ['me', 'Great. What\'s the Wi-Fi password?', 'מעולה. מה הסיסמה לוויי-פיי?'],
        ['them', 'It\'s on your key card. Enjoy your stay!', 'זה כתוב על כרטיס המפתח. שהייה נעימה!'],
        ['me', 'Thank you very much.', 'תודה רבה.']
      ]
    },
    story: {
      title: 'טסים לחו"ל',
      lines: [
        ['Today we fly to Rome!', 'היום אנחנו טסים לרומא!'],
        ['We get to the airport three hours early.', 'אנחנו מגיעים לשדה התעופה שלוש שעות לפני.'],
        ['Passports, please.', 'דרכונים, בבקשה.'],
        ['Our suitcases are very heavy.', 'המזוודות שלנו מאוד כבדות.'],
        ['The flight is an hour late.', 'הטיסה מאחרת בשעה.'],
        ['We drink coffee and wait.', 'אנחנו שותים קפה ומחכים.'],
        ['In Rome we take a taxi to the hotel.', 'ברומא אנחנו לוקחים מונית למלון.'],
        ['Hi, we have a reservation for Cohen.', 'היי, יש לנו הזמנה על שם כהן.'],
        ['Your room is on the fifth floor. Here is your key.', 'החדר שלכם בקומה החמישית. הנה המפתח.'],
        ['The room has a beautiful view!', 'יש לחדר נוף יפהפה!']
      ]
    }
  },
  // ---------- שבוע 16 ----------
  {
    title: 'טיול בחו"ל', en: 'Traveling',
    goal: 'לטייל, לקנות כרטיסים, לבקש עזרה ולספר איך היה',
    tip: {
      title: 'Could you',
      body: 'Could you...? מנומס יותר מ-Can you...?, ומתאים במיוחד לזרים: Could you take a picture of us? ו-Is there...? = יש...? (בסביבה): Is there an ATM near here?'
    },
    lessons: [
      [
        ['What can we see here?', 'מה אפשר לראות כאן?', 'ווט קן ווי סי הייר?'],
        ['Two tickets, please.', 'שני כרטיסים, בבקשה.', 'טו טיקטס, פליז'],
        ['What time does it open?', 'באיזו שעה זה נפתח?', 'ווט טיים דאז איט אופן?'],
        ['What time does it close?', 'באיזו שעה זה נסגר?', 'ווט טיים דאז איט קלוז?'],
        ['Is there a discount for children?', 'יש הנחה לילדים?', 'איז דר א דיסקאונט פור צ\'ילדרן?'],
        ['How long is the tour?', 'כמה זמן הסיור?', 'האו לונג איז דה טור?']
      ],
      [
        ['Could you take a picture of us?', 'אתה יכול לצלם אותנו?', 'קוד יו טייק א פיקצ\'ר אוף אס?'],
        ['The view is amazing!', 'הנוף מדהים!', 'דה וויו איז אמייזינג'],
        ['Is it safe to walk here at night?', 'בטוח ללכת כאן בלילה?', 'איז איט סייף טו ווק הייר את נייט?'],
        ['We are tourists.', 'אנחנו תיירים.', 'ווי אר טוריסטס'],
        ['It\'s our first time here.', 'זו הפעם הראשונה שלנו כאן.', 'איטס אאור פרסט טיים הייר'],
        ['Where are the best restaurants?', 'איפה המסעדות הכי טובות?', 'וור אר דה בסט רסטורנטס?']
      ],
      [
        ['Where can I change money?', 'איפה אפשר להחליף כסף?', 'וור קן איי צ\'יינג\' מאני?'],
        ['Is there an ATM near here?', 'יש כספומט קרוב?', 'איז דר אן איי-טי-אם ניר הייר?'],
        ['Do you accept shekels?', 'אתם מקבלים שקלים?', 'דו יו אקספט שקלז?'],
        ['I\'m looking for a gift.', 'אני מחפש מתנה.', 'איים לוקינג פור א גיפט'],
        ['Can you wrap it, please?', 'אתה יכול לעטוף את זה, בבקשה?', 'קן יו ראפ איט, פליז?'],
        ['That\'s too much for me.', 'זה יותר מדי בשבילי.', 'דאטס טו מאץ\' פור מי']
      ],
      [
        ['We\'re having a great vacation.', 'יש לנו חופשה מעולה.', 'וויר האבינג א גרייט וקיישן'],
        ['The weather is perfect.', 'מזג האוויר מושלם.', 'דה וות\'ר איז פרפקט'],
        ['The hotel is very nice.', 'המלון נחמד מאוד.', 'דה הוטל איז ורי נייס'],
        ['We walked all day.', 'הלכנו כל היום.', 'ווי ווקט אול דיי'],
        ['I want to come back here.', 'אני רוצה לחזור לכאן.', 'איי וונט טו קאם בק הייר'],
        ['I don\'t want to go home!', 'אני לא רוצה לחזור הביתה!', 'איי דונט וונט טו גו הום']
      ]
    ],
    words: [
      ['lake', 'אגם', 'לייק', 'We swam in the lake.', 'שחינו באגם.'],
      ['river', 'נהר', 'ריבר', 'There\'s a river near the hotel.', 'יש נהר ליד המלון.'],
      ['mountain', 'הר', 'מאונטן', 'We climbed the mountain.', 'טיפסנו על ההר.'],
      ['tree', 'עץ', 'טרי', 'Let\'s sit under the tree.', 'בוא נשב מתחת לעץ.'],
      ['flower', 'פרח', 'פלאואר', 'What a beautiful flower!', 'איזה פרח יפה!'],
      ['bird', 'ציפור', 'ברד', 'Listen to the birds.', 'תקשיב לציפורים.'],
      ['animal', 'חיה', 'אנימל', 'What\'s your favorite animal?', 'מה החיה האהובה עליך?'],
      ['view', 'נוף', 'וויו', 'The view is amazing.', 'הנוף מדהים.'],
      ['wonderful', 'נפלא', 'וואנדרפול', 'We had a wonderful time.', 'היה לנו נפלא.'],
      ['map', 'מפה', 'מפ', 'Can I have a map, please?', 'אפשר לקבל מפה, בבקשה?']
    ],
    dialog: {
      title: 'סיור בעיר העתיקה', partner: 'Guide',
      lines: [
        ['them', 'Hello! Welcome to the old city tour.', 'שלום! ברוכים הבאים לסיור בעיר העתיקה.'],
        ['me', 'Hi! Two tickets, please.', 'היי! שני כרטיסים, בבקשה.'],
        ['them', 'That\'s forty euros.', 'זה ארבעים יורו.'],
        ['me', 'How long is the tour?', 'כמה זמן הסיור?'],
        ['them', 'About two hours.', 'בערך שעתיים.'],
        ['me', 'Great. Could you take a picture of us?', 'מעולה. אתה יכול לצלם אותנו?'],
        ['them', 'Of course! Smile!', 'כמובן! חיוך!'],
        ['me', 'Thank you! The view is amazing.', 'תודה! הנוף מדהים.']
      ]
    },
    story: {
      title: 'יום בהרים',
      lines: [
        ['Today we rent a car and drive to the mountains.', 'היום אנחנו שוכרים רכב ונוסעים להרים.'],
        ['The road is beautiful.', 'הדרך יפהפייה.'],
        ['We stop at a small lake.', 'אנחנו עוצרים ליד אגם קטן.'],
        ['The water is very cold, but it\'s clean.', 'המים מאוד קרים, אבל הם נקיים.'],
        ['We walk among the trees for two hours.', 'אנחנו הולכים שעתיים בין העצים.'],
        ['At the top, the view is amazing.', 'למעלה, הנוף מדהים.'],
        ['We take a lot of pictures.', 'אנחנו מצלמים הרבה תמונות.'],
        ['For lunch we eat in a small village.', 'לארוחת צהריים אנחנו אוכלים בכפר קטן.'],
        ['The people there are very friendly.', 'האנשים שם מאוד חביבים.'],
        ['It was a wonderful day.', 'זה היה יום נפלא.']
      ]
    }
  },
  // ---------- שבוע 17 ----------
  {
    title: 'תוכניות לעתיד', en: 'Plans and the future',
    goal: 'לספר מה אתה מתכנן, להבטיח ולדבר על חלומות',
    tip: {
      title: 'going to ו-will',
      body: 'I\'m going to + פועל = תוכנית שכבר החלטת עליה: I\'m going to relax. I\'ll (I will) = החלטה של הרגע או הבטחה: I\'ll help you. מילות זמן: tomorrow, next week, next year.'
    },
    lessons: [
      [
        ['Tomorrow I\'m going to work.', 'מחר אני הולך לעבוד.', 'טומורו איים גואינג טו וורק'],
        ['Next week I\'m going abroad.', 'בשבוע הבא אני טס לחו"ל.', 'נקסט וויק איים גואינג אברוד'],
        ['What are you going to do?', 'מה אתה הולך לעשות?', 'ווט אר יו גואינג טו דו?'],
        ['I want to learn English.', 'אני רוצה ללמוד אנגלית.', 'איי וונט טו לרן אינגליש'],
        ['I hope so.', 'אני מקווה.', 'איי הופ סו'],
        ['Maybe later.', 'אולי אחר כך.', 'מייבי לייטר']
      ],
      [
        ['This weekend I\'m going to relax.', 'בסוף השבוע אני הולך לנוח.', 'דיס וויקנד איים גואינג טו רילקס'],
        ['Are you going to come?', 'אתה הולך לבוא?', 'אר יו גואינג טו קאם?'],
        ['I\'m going to call him tonight.', 'אני הולך להתקשר אליו הערב.', 'איים גואינג טו קול הים טונייט'],
        ['What are your plans for the weekend?', 'מה התוכניות שלך לסוף השבוע?', 'ווט אר יור פלאנז פור דה וויקנד?'],
        ['I don\'t have any plans.', 'אין לי תוכניות.', 'איי דונט הב אני פלאנז'],
        ['We\'re going to visit my parents.', 'אנחנו הולכים לבקר את ההורים שלי.', 'וויר גואינג טו ויזיט מאי פרנטס']
      ],
      [
        ['I think it will be fine.', 'אני חושב שיהיה בסדר.', 'איי ת\'ינק איט וויל בי פיין'],
        ['I\'ll help you.', 'אני אעזור לך.', 'איל הלפ יו'],
        ['I\'ll be back in five minutes.', 'אחזור בעוד חמש דקות.', 'איל בי בק אין פייב מיניטס'],
        ['It won\'t take long.', 'זה לא ייקח הרבה זמן.', 'איט וונט טייק לונג'],
        ['Will you be home tonight?', 'תהיה בבית הערב?', 'וויל יו בי הום טונייט?'],
        ['See you next week.', 'נתראה בשבוע הבא.', 'סי יו נקסט וויק']
      ],
      [
        ['One day I want to travel the world.', 'יום אחד אני רוצה לטייל בעולם.', 'וואן דיי איי וונט טו טראבל דה וורלד'],
        ['My dream is to build a house.', 'החלום שלי זה לבנות בית.', 'מאי דרים איז טו בילד א האוס'],
        ['Next year I want to speak English well.', 'בשנה הבאה אני רוצה לדבר אנגלית טוב.', 'נקסט יר איי וונט טו ספיק אינגליש וול'],
        ['I\'m saving money.', 'אני חוסך כסף.', 'איים סייבינג מאני'],
        ['It\'s not easy, but I\'m trying.', 'זה לא קל, אבל אני מנסה.', 'איטס נוט איזי, באט איים טראיינג'],
        ['Step by step.', 'צעד אחרי צעד.', 'סטפ באי סטפ']
      ]
    ],
    words: [
      ['future', 'עתיד', 'פיוצ\'ר', 'I think about the future.', 'אני חושב על העתיד.'],
      ['decide', 'להחליט', 'דיסייד', 'I can\'t decide.', 'אני לא מצליח להחליט.'],
      ['begin', 'להתחיל', 'ביגין', 'The course begins next week.', 'הקורס מתחיל בשבוע הבא.'],
      ['promise', 'להבטיח, הבטחה', 'פרומיס', 'I promise I\'ll call you.', 'אני מבטיח שאתקשר אליך.'],
      ['possible', 'אפשרי', 'פוסיבל', 'Is it possible to come tomorrow?', 'אפשר לבוא מחר?'],
      ['move', 'לעבור (דירה), לזוז', 'מוב', 'We want to move to a bigger house.', 'אנחנו רוצים לעבור לבית גדול יותר.'],
      ['grow', 'לגדול, לגדל', 'גרו', 'The kids grow so fast.', 'הילדים גדלים כל כך מהר.'],
      ['if', 'אם', 'איף', 'If it rains, we\'ll stay home.', 'אם ירד גשם, נישאר בבית.'],
      ['save', 'לחסוך, לשמור', 'סייב', 'I want to save money.', 'אני רוצה לחסוך כסף.'],
      ['someday', 'יום אחד', 'סאמדיי', 'Someday I\'ll speak English well.', 'יום אחד אדבר אנגלית טוב.']
    ],
    dialog: {
      title: 'לפני הטיסה', partner: 'Sarah',
      lines: [
        ['them', 'What are you going to do next week?', 'מה אתה הולך לעשות בשבוע הבא?'],
        ['me', 'Next week I\'m going abroad. I\'m excited!', 'בשבוע הבא אני טס לחו"ל. אני מתרגש!'],
        ['them', 'Really? That sounds great!', 'באמת? זה נשמע מעולה!'],
        ['me', 'Yes. I want to speak English there.', 'כן. אני רוצה לדבר שם אנגלית.'],
        ['them', 'I think your English is very good now.', 'אני חושב שהאנגלית שלך טובה מאוד עכשיו.'],
        ['me', 'Thank you! I\'m a little nervous.', 'תודה! אני קצת לחוץ.'],
        ['them', 'Don\'t worry about it. You\'ll be fine.', 'אל תדאג. יהיה בסדר.'],
        ['me', 'Thanks. It was nice talking to you.', 'תודה. היה נחמד לדבר איתך.']
      ]
    },
    story: {
      title: 'מה התוכניות?',
      lines: [
        ['Next year is going to be a big year.', 'השנה הבאה הולכת להיות שנה גדולה.'],
        ['I\'m going to grow my business.', 'אני הולך להגדיל את העסק שלי.'],
        ['I want to buy a new van for work.', 'אני רוצה לקנות טנדר חדש לעבודה.'],
        ['We also want to move to a bigger house.', 'אנחנו גם רוצים לעבור לבית גדול יותר.'],
        ['So we\'re going to save money.', 'אז אנחנו הולכים לחסוך כסף.'],
        ['In the summer, we\'re going to fly to Europe.', 'בקיץ, אנחנו הולכים לטוס לאירופה.'],
        ['And this time, I\'ll speak English!', 'והפעם, אני אדבר אנגלית!'],
        ['If I practice every day, it\'s possible.', 'אם אתרגל כל יום, זה אפשרי.'],
        ['I promise myself: fifteen minutes a day.', 'אני מבטיח לעצמי: רבע שעה ביום.'],
        ['The future looks good.', 'העתיד נראה טוב.']
      ]
    }
  },
  // ---------- שבוע 18 ----------
  {
    title: 'דעות ורגשות', en: 'Opinions and feelings',
    goal: 'להגיד מה אתה חושב ומרגיש, להסכים ולא להסכים בנימוס',
    tip: {
      title: 'I think',
      body: 'I think = אני חושב ש... (בלי that): I think it\'s a good idea. להסכים: I agree או You\'re right. לא להסכים בנימוס: I\'m not sure או I don\'t think so.'
    },
    lessons: [
      [
        ['I think it\'s a good idea.', 'אני חושב שזה רעיון טוב.', 'איי ת\'ינק איטס א גוד איידיא'],
        ['I don\'t think so.', 'אני לא חושב.', 'איי דונט ת\'ינק סו'],
        ['I agree with you.', 'אני מסכים איתך.', 'איי אגרי וית\' יו'],
        ['In my opinion, it\'s too expensive.', 'לדעתי, זה יקר מדי.', 'אין מאי אופיניון, איטס טו אקספנסיב'],
        ['What do you think?', 'מה אתה חושב?', 'ווט דו יו ת\'ינק?'],
        ['You\'re right.', 'אתה צודק.', 'יור רייט']
      ],
      [
        ['I feel great today.', 'אני מרגיש מצוין היום.', 'איי פיל גרייט טודיי'],
        ['I\'m a little nervous.', 'אני קצת לחוץ.', 'איים א ליטל נרבס'],
        ['I\'m excited!', 'אני מתרגש!', 'איים אקסייטד'],
        ['Don\'t worry about it.', 'אל תדאג בקשר לזה.', 'דונט וורי אבאוט איט'],
        ['That sounds great!', 'זה נשמע מעולה!', 'דאט סאונדז גרייט'],
        ['I\'m sorry to hear that.', 'צר לי לשמוע.', 'איים סורי טו הייר דאט']
      ],
      [
        ['I\'m proud of you.', 'אני גאה בך.', 'איים פראוד אוף יו'],
        ['I\'m worried about him.', 'אני דואג לו.', 'איים וורייד אבאוט הים'],
        ['I\'m angry.', 'אני כועס.', 'איים אנגרי'],
        ['I\'m bored.', 'משעמם לי.', 'איים בורד'],
        ['I\'m so happy for you!', 'אני כל כך שמח בשבילך!', 'איים סו הפי פור יו'],
        ['Don\'t be sad.', 'אל תהיה עצוב.', 'דונט בי סאד']
      ],
      [
        ['I\'m not sure.', 'אני לא בטוח.', 'איים נוט שור'],
        ['It depends.', 'זה תלוי.', 'איט דיפנדז'],
        ['That\'s a good point.', 'זו נקודה טובה.', 'דאטס א גוד פוינט'],
        ['I like it a lot.', 'אני מאוד אוהב את זה.', 'איי לייק איט א לוט'],
        ['I don\'t like it at all.', 'אני בכלל לא אוהב את זה.', 'איי דונט לייק איט את אול'],
        ['Why do you think so?', 'למה אתה חושב ככה?', 'וואי דו יו ת\'ינק סו?']
      ]
    ],
    words: [
      ['hate', 'לשנוא', 'הייט', 'I hate traffic.', 'אני שונא פקקים.'],
      ['afraid', 'מפחד', 'אפרייד', 'Don\'t be afraid.', 'אל תפחד.'],
      ['upset', 'נסער, כועס', 'אפסט', 'Why are you upset?', 'למה אתה נסער?'],
      ['boring', 'משעמם', 'בורינג', 'The movie was boring.', 'הסרט היה משעמם.'],
      ['important', 'חשוב', 'אימפורטנט', 'This is very important.', 'זה מאוד חשוב.'],
      ['pretty', 'יפה, די', 'פריטי', 'It\'s pretty good.', 'זה די טוב.'],
      ['ugly', 'מכוער', 'אגלי', 'That shirt is ugly!', 'החולצה הזו מכוערת!'],
      ['heart', 'לב', 'הרט', 'She has a good heart.', 'יש לה לב טוב.'],
      ['actually', 'בעצם, למעשה', 'אקצ\'ואלי', 'Actually, I agree with you.', 'בעצם, אני מסכים איתך.'],
      ['against', 'נגד', 'אגנסט', 'I\'m not against it.', 'אני לא נגד זה.']
    ],
    dialog: {
      title: 'מדברים על סרט', partner: 'Sarah',
      lines: [
        ['them', 'Did you like the movie?', 'אהבת את הסרט?'],
        ['me', 'Yes, I liked it a lot. What do you think?', 'כן, מאוד אהבתי. מה את חושבת?'],
        ['them', 'I don\'t think so. It was too long.', 'לא ממש. הוא היה ארוך מדי.'],
        ['me', 'That\'s a good point. But the end was great.', 'זו נקודה טובה. אבל הסוף היה מעולה.'],
        ['them', 'You\'re right. I was a little bored.', 'אתה צודק. קצת השתעממתי.'],
        ['me', 'Really? I was excited!', 'באמת? אני התרגשתי!'],
        ['them', 'Next time you choose the movie.', 'בפעם הבאה אתה בוחר את הסרט.'],
        ['me', 'I agree with you!', 'אני מסכים איתך!']
      ]
    },
    story: {
      title: 'ויכוח קטן',
      lines: [
        ['My wife and I want to watch a movie.', 'אשתי ואני רוצים לראות סרט.'],
        ['She wants a love story.', 'היא רוצה סיפור אהבה.'],
        ['I think love stories are boring.', 'אני חושב שסיפורי אהבה משעממים.'],
        ['I want an action movie.', 'אני רוצה סרט פעולה.'],
        ['She says: I don\'t agree. Action movies are stupid.', 'היא אומרת: אני לא מסכימה. סרטי פעולה טיפשיים.'],
        ['OK, you\'re right, I say.', 'בסדר, את צודקת, אני אומר.'],
        ['We watch her movie.', 'אנחנו רואים את הסרט שלה.'],
        ['And actually, I like it!', 'ובעצם, הוא מוצא חן בעיניי!'],
        ['At the end, I almost cry.', 'בסוף, אני כמעט בוכה.'],
        ['Don\'t tell anyone!', 'אל תספר לאף אחד!']
      ]
    }
  },
  // ---------- שבוע 19 ----------
  {
    title: 'תקלות קטנות ביום-יום', en: 'Everyday problems',
    goal: 'לספר מה קרה, לבקש עזרה, להתלונן ולהתנצל בנימוס',
    tip: {
      title: 'בנימוס',
      body: 'broken = שבור, doesn\'t work = לא עובד. לבקש עזרה: Could you help me? להתלונן בלי להישמע כועס: I\'m sorry, but... (סליחה, אבל...).'
    },
    lessons: [
      [
        ['My phone is broken.', 'הטלפון שלי שבור.', 'מאי פון איז ברוקן'],
        ['The car won\'t start.', 'האוטו לא מניע.', 'דה קאר וונט סטארט'],
        ['I locked myself out.', 'ננעלתי בחוץ.', 'איי לוקט מייסלף אאוט'],
        ['I missed the bus.', 'פספסתי את האוטובוס.', 'איי מיסט דה באס'],
        ['I have a flat tire.', 'יש לי פנצ\'ר.', 'איי הב א פלאט טאייר'],
        ['What happened?', 'מה קרה?', 'ווט הפנד?']
      ],
      [
        ['Could you help me, please?', 'תוכל לעזור לי, בבקשה?', 'קוד יו הלפ מי, פליז?'],
        ['I don\'t know what to do.', 'אני לא יודע מה לעשות.', 'איי דונט נואו ווט טו דו'],
        ['No problem, I can fix it.', 'אין בעיה, אני יכול לתקן את זה.', 'נו פרובלם, איי קן פיקס איט'],
        ['It\'s not a big deal.', 'זה לא סיפור גדול.', 'איטס נוט א ביג דיל'],
        ['Don\'t panic.', 'אל תיבהל.', 'דונט פאניק'],
        ['It\'s going to be OK.', 'יהיה בסדר.', 'איטס גואינג טו בי או-קיי']
      ],
      [
        ['I\'m sorry, but this is wrong.', 'סליחה, אבל זה לא נכון.', 'איים סורי, באט דיס איז רונג'],
        ['I ordered something else.', 'הזמנתי משהו אחר.', 'איי אורדרד סאמת\'ינג אלס'],
        ['This is not what I asked for.', 'זה לא מה שביקשתי.', 'דיס איז נוט ווט איי אסקט פור'],
        ['I want to speak to the manager.', 'אני רוצה לדבר עם המנהל.', 'איי וונט טו ספיק טו דה מנג\'ר'],
        ['Can I get a refund?', 'אפשר לקבל החזר כספי?', 'קן איי גט א ריפאנד?'],
        ['I\'ve been waiting for an hour.', 'אני מחכה כבר שעה.', 'איב בין ווייטינג פור אן אוור']
      ],
      [
        ['I\'m so sorry.', 'אני ממש מצטער.', 'איים סו סורי'],
        ['It was my fault.', 'זו הייתה אשמתי.', 'איט ווז מאי פולט'],
        ['It\'s not your fault.', 'זו לא אשמתך.', 'איטס נוט יור פולט'],
        ['It won\'t happen again.', 'זה לא יקרה שוב.', 'איט וונט הפן אגיין'],
        ['Never mind.', 'לא משנה.', 'נבר מאיינד'],
        ['Thank you for understanding.', 'תודה על ההבנה.', 'ת\'נק יו פור אנדרסטנדינג']
      ]
    ],
    words: [
      ['break', 'לשבור, להישבר', 'ברייק', 'Don\'t break it!', 'אל תשבור את זה!'],
      ['dirty', 'מלוכלך', 'דרטי', 'My hands are dirty.', 'הידיים שלי מלוכלכות.'],
      ['heavy', 'כבד', 'הבי', 'This box is heavy.', 'הקופסה הזו כבדה.'],
      ['drop', 'להפיל', 'דרופ', 'I dropped my phone.', 'הפלתי את הטלפון.'],
      ['push', 'לדחוף', 'פוש', 'Push the door.', 'תדחוף את הדלת.'],
      ['pull', 'למשוך', 'פול', 'Pull, don\'t push.', 'תמשוך, אל תדחוף.'],
      ['cut', 'לחתוך, חתך', 'קאט', 'I cut my finger.', 'חתכתי את האצבע.'],
      ['fire', 'אש, שריפה', 'פאיר', 'Call the fire department!', 'תתקשר לכבאים!'],
      ['police', 'משטרה', 'פוליס', 'Call the police!', 'תתקשר למשטרה!'],
      ['machine', 'מכונה', 'משין', 'The washing machine is broken.', 'מכונת הכביסה מקולקלת.']
    ],
    dialog: {
      title: 'הזמנה שגויה במסעדה', partner: 'Waiter',
      lines: [
        ['me', 'Excuse me. I\'m sorry, but this is wrong.', 'סליחה. אני מצטער, אבל זה לא נכון.'],
        ['them', 'Oh, what\'s the problem?', 'אוי, מה הבעיה?'],
        ['me', 'I ordered something else. I ordered the chicken.', 'הזמנתי משהו אחר. הזמנתי את העוף.'],
        ['them', 'I\'m so sorry. It was my fault.', 'אני ממש מצטער. זו הייתה אשמתי.'],
        ['me', 'It\'s not a big deal.', 'זה לא סיפור גדול.'],
        ['them', 'I\'ll bring the chicken right away.', 'אני אביא את העוף מיד.'],
        ['me', 'Thank you.', 'תודה.'],
        ['them', 'Thank you for understanding.', 'תודה על ההבנה.']
      ]
    },
    story: {
      title: 'בוקר של תקלות',
      lines: [
        ['This morning, everything goes wrong.', 'הבוקר, הכל משתבש.'],
        ['There\'s no hot water.', 'אין מים חמים.'],
        ['Then I drop my phone, and the screen breaks.', 'אחר כך אני מפיל את הטלפון, והמסך נשבר.'],
        ['The car doesn\'t start.', 'הרכב לא מניע.'],
        ['I call a friend. Can you give me a ride?', 'אני מתקשר לחבר. אתה יכול לתת לי טרמפ?'],
        ['No problem, I\'ll be there in ten minutes.', 'אין בעיה, אהיה שם בעוד עשר דקות.'],
        ['At work, the coffee machine is broken too!', 'בעבודה, גם מכונת הקפה מקולקלת!'],
        ['I laugh. What a day!', 'אני צוחק. איזה יום!'],
        ['But it\'s OK. Small problems, not big ones.', 'אבל זה בסדר. בעיות קטנות, לא גדולות.'],
        ['Tomorrow will be better.', 'מחר יהיה יותר טוב.']
      ]
    }
  },
  // ---------- שבוע 20 ----------
  {
    title: 'בעבודה', en: 'At work',
    goal: 'לענות ללקוח שמדבר אנגלית, להבין מה התקלה ולתת מחיר',
    tip: {
      title: 'יכול, צריך ואעשה',
      body: 'I can = אני יכול: I can come today. I need to = אני צריך ל...: I need to check the panel. I\'ll = אני אעשה (הבטחה): I\'ll send you a price quote.'
    },
    lessons: [
      [
        ['Hello, this is Netanel, the electrician.', 'שלום, מדבר נתנאל, החשמלאי.', 'הלו, דיס איז נתנאל, די אילקטרישן'],
        ['How can I help you?', 'איך אפשר לעזור?', 'האו קן איי הלפ יו?'],
        ['What\'s the problem?', 'מה הבעיה?', 'ווטס דה פרובלם?'],
        ['When did it start?', 'מתי זה התחיל?', 'ון דיד איט סטארט?'],
        ['What\'s your address?', 'מה הכתובת שלך?', 'ווטס יור אדרס?'],
        ['I can come today.', 'אני יכול להגיע היום.', 'איי קן קאם טודיי']
      ],
      [
        ['The power is out.', 'אין חשמל.', 'דה פאואר איז אאוט'],
        ['The breaker keeps tripping.', 'המפסק כל הזמן קופץ.', 'דה ברייקר קיפס טריפינג'],
        ['This outlet doesn\'t work.', 'השקע הזה לא עובד.', 'דיס אאוטלט דאזנט וורק'],
        ['The light is flickering.', 'האור מהבהב.', 'דה לייט איז פליקרינג'],
        ['I smell something burning.', 'אני מריח משהו נשרף.', 'איי סמל סאמת\'ינג ברנינג'],
        ['There\'s a short circuit.', 'יש קצר.', 'דרז א שורט סרקיט']
      ],
      [
        ['I need to check the electrical panel.', 'אני צריך לבדוק את לוח החשמל.', 'איי ניד טו צ\'ק די אילקטריקל פאנל'],
        ['I\'m turning off the power.', 'אני מנתק את החשמל.', 'איים טרנינג אוף דה פאואר'],
        ['Please don\'t touch it.', 'בבקשה אל תיגע בזה.', 'פליז דונט טאץ\' איט'],
        ['It\'s not safe.', 'זה לא בטוח.', 'איטס נוט סייף'],
        ['I found the problem.', 'מצאתי את הבעיה.', 'איי פאונד דה פרובלם'],
        ['I need to replace the wire.', 'אני צריך להחליף את החוט.', 'איי ניד טו ריפלייס דה וואייר']
      ],
      [
        ['The price is three hundred shekels.', 'המחיר שלוש מאות שקל.', 'דה פרייס איז ת\'רי האנדרד שקלז'],
        ['It includes the parts.', 'זה כולל את החלקים.', 'איט אינקלודז דה פארטס'],
        ['I\'ll send you a price quote.', 'אני אשלח לך הצעת מחיר.', 'איל סנד יו א פרייס קווט'],
        ['The price depends on the work.', 'המחיר תלוי בעבודה.', 'דה פרייס דיפנדז און דה וורק'],
        ['That\'s a fair price.', 'זה מחיר הוגן.', 'דאטס א פייר פרייס'],
        ['Including VAT.', 'כולל מע"מ.', 'אינקלודינג וי-איי-טי']
      ]
    ],
    words: [
      ['boss', 'בוס', 'בוס', 'My boss is very nice.', 'הבוס שלי מאוד נחמד.'],
      ['company', 'חברה (עסק)', 'קאמפני', 'I work for a big company.', 'אני עובד בחברה גדולה.'],
      ['meeting', 'פגישה', 'מיטינג', 'I have a meeting at ten.', 'יש לי פגישה בעשר.'],
      ['office', 'משרד', 'אופיס', 'The office is on the second floor.', 'המשרד בקומה השנייה.'],
      ['paper', 'נייר, מסמך', 'פייפר', 'Sign this paper, please.', 'תחתום על המסמך הזה, בבקשה.'],
      ['simple', 'פשוט', 'סימפל', 'It\'s a simple job.', 'זו עבודה פשוטה.'],
      ['difficult', 'קשה', 'דיפיקלט', 'It\'s a difficult problem.', 'זו בעיה קשה.'],
      ['reason', 'סיבה', 'ריזן', 'What\'s the reason?', 'מה הסיבה?'],
      ['example', 'דוגמה', 'אגזמפל', 'Can you give me an example?', 'אתה יכול לתת לי דוגמה?'],
      ['customer', 'לקוח', 'קאסטמר', 'I have a new customer.', 'יש לי לקוח חדש.']
    ],
    dialog: {
      title: 'לקוח מתקשר', partner: 'Client',
      lines: [
        ['them', 'Hello, is this the electrician?', 'שלום, זה החשמלאי?'],
        ['me', 'Yes, this is Netanel. How can I help you?', 'כן, מדבר נתנאל. איך אפשר לעזור?'],
        ['them', 'The power is out in the kitchen.', 'אין חשמל במטבח.'],
        ['me', 'When did it start?', 'מתי זה התחיל?'],
        ['them', 'This morning. The breaker keeps tripping.', 'הבוקר. המפסק כל הזמן קופץ.'],
        ['me', 'OK. Please don\'t touch the panel. What\'s your address?', 'בסדר. בבקשה אל תיגע בלוח. מה הכתובת שלך?'],
        ['them', 'Ten Herzl Street. Can you come today?', 'רחוב הרצל עשר. אתה יכול להגיע היום?'],
        ['me', 'Yes, I can come today at four.', 'כן, אני יכול להגיע היום בארבע.']
      ]
    },
    story: {
      title: 'לקוח מחו"ל',
      lines: [
        ['Today I have a new customer from America.', 'היום יש לי לקוח חדש מאמריקה.'],
        ['Hi, I\'m the electrician. What\'s the problem?', 'היי, אני החשמלאי. מה הבעיה?'],
        ['The lights in the kitchen don\'t work.', 'האורות במטבח לא עובדים.'],
        ['Let me check the panel.', 'תן לי לבדוק את הלוח.'],
        ['I find the problem. It\'s a simple fix.', 'אני מוצא את הבעיה. זה תיקון פשוט.'],
        ['It will take about an hour.', 'זה ייקח בערך שעה.'],
        ['How much will it cost?', 'כמה זה יעלה?'],
        ['Three hundred shekels.', 'שלוש מאות שקלים.'],
        ['Great, thank you! You speak good English.', 'מעולה, תודה! אתה מדבר אנגלית טובה.'],
        ['I smile all the way home.', 'אני מחייך כל הדרך הביתה.']
      ]
    }
  },
  // ---------- שבוע 21 ----------
  {
    title: 'השוואות והעדפות', en: 'Comparing and choosing',
    goal: 'להשוות בין דברים, להגיד מה אתה מעדיף ומה הכי טוב',
    tip: {
      title: 'יותר והכי',
      body: 'יותר: מילה קצרה מקבלת er (cheaper), מילה ארוכה מקבלת more (more expensive). הכי: the + est (the cheapest) או the most. להעדיף: I prefer... או I\'d rather... (הייתי מעדיף).'
    },
    lessons: [
      [
        ['This one is cheaper.', 'זה יותר זול.', 'דיס וואן איז צ\'יפר'],
        ['That one is more expensive.', 'ההוא יותר יקר.', 'דאט וואן איז מור אקספנסיב'],
        ['It\'s the best pizza in town.', 'זו הפיצה הכי טובה בעיר.', 'איטס דה בסט פיצה אין טאון'],
        ['He\'s older than me.', 'הוא מבוגר ממני.', 'היז אולדר דן מי'],
        ['Today is hotter than yesterday.', 'היום חם יותר מאתמול.', 'טודיי איז הוטר דן יסטרדיי'],
        ['This is the worst day!', 'זה היום הכי גרוע!', 'דיס איז דה וורסט דיי']
      ],
      [
        ['I prefer coffee.', 'אני מעדיף קפה.', 'איי פריפר קופי'],
        ['Which do you prefer?', 'מה אתה מעדיף?', 'וויץ\' דו יו פריפר?'],
        ['I\'d rather stay home.', 'הייתי מעדיף להישאר בבית.', 'איד ראד\'ר סטיי הום'],
        ['Tea or coffee?', 'תה או קפה?', 'טי אור קופי?'],
        ['It doesn\'t matter to me.', 'לא משנה לי.', 'איט דאזנט מאטר טו מי'],
        ['Both are fine.', 'שניהם בסדר.', 'בות\' אר פיין']
      ],
      [
        ['It\'s the same.', 'זה אותו דבר.', 'איטס דה סיים'],
        ['It\'s different.', 'זה שונה.', 'איטס דיפרנט'],
        ['It\'s a little bigger.', 'זה קצת יותר גדול.', 'איטס א ליטל ביגר'],
        ['It\'s much better.', 'זה הרבה יותר טוב.', 'איטס מאץ\' בטר'],
        ['It\'s not as good as before.', 'זה לא טוב כמו פעם.', 'איטס נוט אז גוד אז ביפור'],
        ['Which one is the cheapest?', 'איזה הכי זול?', 'וויץ\' וואן איז דה צ\'יפסט?']
      ],
      [
        ['My favorite season is spring.', 'העונה האהובה עליי היא האביב.', 'מאי פייבוריט סיזן איז ספרינג'],
        ['Who is your favorite singer?', 'מי הזמר האהוב עליך?', 'הו איז יור פייבוריט סינגר?'],
        ['I like the city more than the village.', 'אני אוהב את העיר יותר מהכפר.', 'איי לייק דה סיטי מור דן דה וילג\''],
        ['The sea is more beautiful at night.', 'הים יפה יותר בלילה.', 'דה סי איז מור ביוטיפול את נייט'],
        ['It\'s easier than I thought.', 'זה קל יותר ממה שחשבתי.', 'איטס איזיאר דן איי ת\'וט'],
        ['English is getting easier!', 'האנגלית נהיית קלה יותר!', 'אינגליש איז גטינג איזיאר']
      ]
    ],
    words: [
      ['fast', 'מהר, מהיר', 'פסט', 'This car is very fast.', 'הרכב הזה מאוד מהיר.'],
      ['strong', 'חזק', 'סטרונג', 'He is very strong.', 'הוא מאוד חזק.'],
      ['rich', 'עשיר', 'ריץ\'', 'I don\'t need to be rich.', 'אני לא צריך להיות עשיר.'],
      ['poor', 'עני, מסכן', 'פור', 'Poor guy!', 'מסכן!'],
      ['deep', 'עמוק', 'דיפ', 'The water is deep here.', 'המים עמוקים כאן.'],
      ['most', 'הכי, רוב', 'מוסט', 'Most people agree.', 'רוב האנשים מסכימים.'],
      ['either', 'גם לא, אחד מהשניים', 'אידר', 'I don\'t like it either.', 'גם אני לא אוהב את זה.'],
      ['dangerous', 'מסוכן', 'דיינג\'רס', 'Electricity is dangerous.', 'חשמל זה מסוכן.'],
      ['comfortable', 'נוח', 'קאמפטבל', 'These shoes are comfortable.', 'הנעליים האלה נוחות.'],
      ['instead', 'במקום', 'אינסטד', 'Let\'s have tea instead.', 'בוא נשתה תה במקום.']
    ],
    dialog: {
      title: 'בוחרים טלפון חדש', partner: 'Seller',
      lines: [
        ['them', 'Which one do you prefer?', 'איזה אתה מעדיף?'],
        ['me', 'I\'m not sure. Which one is cheaper?', 'אני לא בטוח. איזה יותר זול?'],
        ['them', 'This one is cheaper, but that one is better.', 'הזה יותר זול, אבל ההוא יותר טוב.'],
        ['me', 'Is it much better?', 'הוא הרבה יותר טוב?'],
        ['them', 'Yes, the camera is much better.', 'כן, המצלמה הרבה יותר טובה.'],
        ['me', 'OK. I\'d rather pay more for the better one.', 'בסדר. אני מעדיף לשלם יותר על הטוב יותר.'],
        ['them', 'Good choice!', 'בחירה טובה!'],
        ['me', 'Thanks. It\'s easier than I thought.', 'תודה. זה קל יותר ממה שחשבתי.']
      ]
    },
    story: {
      title: 'עיר או כפר?',
      lines: [
        ['Where is it better to live, in the city or in a village?', 'איפה עדיף לגור, בעיר או בכפר?'],
        ['The city is more exciting.', 'העיר יותר מרגשת.'],
        ['There are more restaurants and more work.', 'יש יותר מסעדות ויותר עבודה.'],
        ['But the city is louder and more expensive.', 'אבל העיר יותר רועשת ויותר יקרה.'],
        ['A village is quieter and greener.', 'כפר יותר שקט ויותר ירוק.'],
        ['The air is cleaner, and life is slower.', 'האוויר יותר נקי, והחיים יותר איטיים.'],
        ['For me, the most important thing is family.', 'בשבילי, הדבר הכי חשוב זה משפחה.'],
        ['I prefer a quiet place near the city.', 'אני מעדיף מקום שקט ליד העיר.'],
        ['The best of both worlds!', 'הטוב משני העולמות!'],
        ['And you? What do you prefer?', 'ואתה? מה אתה מעדיף?']
      ]
    }
  },
  // ---------- שבוע 22 ----------
  {
    title: 'אירועים וחגים', en: 'Events and holidays',
    goal: 'לברך, להזמין ולהיות מוזמן, ולספר על החגים שלנו',
    tip: {
      title: 'לברך',
      body: 'Happy birthday! = יום הולדת שמח. Congratulations! = מזל טוב (על חתונה, לידה או הצלחה). כשמזמינים אותך: Thank you for inviting me.'
    },
    lessons: [
      [
        ['Happy birthday!', 'יום הולדת שמח!', 'הפי בירת\'דיי'],
        ['Congratulations!', 'מזל טוב!', 'קונגרצ\'ולייישנז'],
        ['Happy holidays!', 'חג שמח!', 'הפי הולידייז'],
        ['Happy New Year!', 'שנה טובה!', 'הפי ניו יר'],
        ['Cheers!', 'לחיים!', 'צ\'ירז'],
        ['Best wishes!', 'איחולים!', 'בסט ווישז']
      ],
      [
        ['You\'re invited to my party.', 'אתה מוזמן למסיבה שלי.', 'יור אינוויטד טו מאי פארטי'],
        ['When is the wedding?', 'מתי החתונה?', 'ון איז דה ודינג?'],
        ['Thank you for inviting me.', 'תודה שהזמנת אותי.', 'ת\'נק יו פור אינווייטינג מי'],
        ['I\'ll be there.', 'אני אהיה שם.', 'איל בי דר'],
        ['What should I bring?', 'מה להביא?', 'ווט שוד איי ברינג?'],
        ['This is for you.', 'זה בשבילך.', 'דיס איז פור יו']
      ],
      [
        ['How old is he today?', 'בן כמה הוא היום?', 'האו אולד איז הי טודיי?'],
        ['We\'re celebrating tonight.', 'אנחנו חוגגים הערב.', 'וויר סלברייטינג טונייט'],
        ['The whole family is here.', 'כל המשפחה פה.', 'דה הול פמילי איז הייר'],
        ['What a beautiful party!', 'איזו מסיבה יפה!', 'ווט א ביוטיפול פארטי'],
        ['Let\'s make a toast.', 'בוא נרים כוסית.', 'לטס מייק א טוסט'],
        ['I\'m so happy to see you all.', 'אני כל כך שמח לראות את כולכם.', 'איים סו הפי טו סי יו אול']
      ],
      [
        ['What do you do on holidays?', 'מה אתה עושה בחגים?', 'ווט דו יו דו און הולידייז?'],
        ['We eat with the whole family.', 'אנחנו אוכלים עם כל המשפחה.', 'ווי איט וית\' דה הול פמילי'],
        ['It\'s a Jewish holiday.', 'זה חג יהודי.', 'איטס א ג\'ואיש הולידיי'],
        ['We light candles.', 'אנחנו מדליקים נרות.', 'ווי לייט קנדלז'],
        ['Everything is closed today.', 'הכל סגור היום.', 'אבריתינג איז קלוזד טודיי'],
        ['Have a good weekend!', 'סוף שבוע טוב!', 'הב א גוד וויקנד']
      ]
    ],
    words: [
      ['celebrate', 'לחגוג', 'סלברייט', 'How do you celebrate?', 'איך אתם חוגגים?'],
      ['guest', 'אורח', 'גסט', 'We have guests tonight.', 'יש לנו אורחים הערב.'],
      ['couple', 'זוג', 'קאפל', 'They are a nice couple.', 'הם זוג נחמד.'],
      ['date', 'תאריך, דייט', 'דייט', 'What\'s the date today?', 'מה התאריך היום?'],
      ['dear', 'יקר', 'דיר', 'Happy birthday, my dear!', 'יום הולדת שמח, יקירי!'],
      ['candle', 'נר', 'קנדל', 'Light the candles.', 'תדליק את הנרות.'],
      ['song', 'שיר', 'סונג', 'I love this song.', 'אני אוהב את השיר הזה.'],
      ['everyone', 'כולם', 'אבריוואן', 'Everyone is here.', 'כולם כאן.'],
      ['kiss', 'נשיקה, לנשק', 'קיס', 'Give grandma a kiss.', 'תן נשיקה לסבתא.'],
      ['dress up', 'להתחפש, להתלבש יפה', 'דרס אפ', 'The kids dress up for Purim.', 'הילדים מתחפשים לפורים.']
    ],
    dialog: {
      title: 'במסיבת יום הולדת', partner: 'Anna',
      lines: [
        ['them', 'Hi! Thank you for coming.', 'היי! תודה שבאת.'],
        ['me', 'Happy birthday! This is for you.', 'יום הולדת שמח! זה בשבילך.'],
        ['them', 'Wow, thank you so much!', 'וואו, תודה רבה!'],
        ['me', 'What a beautiful party!', 'איזו מסיבה יפה!'],
        ['them', 'Thanks! The whole family is here.', 'תודה! כל המשפחה פה.'],
        ['me', 'Let\'s make a toast. Cheers!', 'בואו נרים כוסית. לחיים!'],
        ['them', 'Cheers! I\'m so happy you\'re here.', 'לחיים! אני כל כך שמחה שאתה פה.'],
        ['me', 'Thank you for inviting me.', 'תודה שהזמנת אותי.']
      ]
    },
    story: {
      title: 'חתונה של חבר',
      lines: [
        ['Tonight is my friend\'s wedding.', 'הערב החתונה של החבר שלי.'],
        ['I put on a nice shirt and new shoes.', 'אני לובש חולצה יפה ונעליים חדשות.'],
        ['There are five hundred guests!', 'יש חמש מאות אורחים!'],
        ['The couple looks so happy.', 'הזוג נראה כל כך מאושר.'],
        ['Congratulations! I\'m so happy for you!', 'מזל טוב! אני כל כך שמח בשבילכם!'],
        ['We eat, we drink, and we dance all night.', 'אנחנו אוכלים, שותים ורוקדים כל הלילה.'],
        ['The music is great.', 'המוזיקה מעולה.'],
        ['Everyone sings the same song.', 'כולם שרים את אותו השיר.'],
        ['At two in the morning, we go home.', 'בשתיים בלילה, אנחנו הולכים הביתה.'],
        ['My feet hurt, but my heart is happy.', 'הרגליים כואבות לי, אבל הלב שמח.']
      ]
    }
  },
  // ---------- שבוע 23 ----------
  {
    title: 'שיחת חולין', en: 'Small talk',
    goal: 'לפתוח שיחה עם זר, להחזיק אותה ולסיים יפה',
    tip: {
      title: 'לשאול בחזרה',
      body: 'שיחת חולין היא שיחה קצרה עם זרים: מזג אוויר, מאיפה אתה, מחמאה קטנה. הסוד: לשאול שאלה בחזרה (And you? What about you?), ככה השיחה ממשיכה לבד.'
    },
    lessons: [
      [
        ['Really?', 'באמת?', 'רילי?'],
        ['Tell me more.', 'ספר לי עוד.', 'טל מי מור'],
        ['That\'s interesting.', 'זה מעניין.', 'דאטס אינטרסטינג'],
        ['What about you?', 'ומה איתך?', 'ווט אבאוט יו?'],
        ['Let me think.', 'תן לי לחשוב.', 'לט מי ת\'ינק'],
        ['It was nice talking to you.', 'היה נחמד לדבר איתך.', 'איט ווז נייס טוקינג טו יו']
      ],
      [
        ['Nice weather today, isn\'t it?', 'מזג אוויר יפה היום, נכון?', 'נייס וות\'ר טודיי, איזנט איט?'],
        ['Are you from here?', 'אתה מכאן?', 'אר יו פרום הייר?'],
        ['How long have you been here?', 'כמה זמן אתה כאן?', 'האו לונג הב יו בין הייר?'],
        ['Is this your first time in Israel?', 'זו הפעם הראשונה שלך בישראל?', 'איז דיס יור פרסט טיים אין איזראל?'],
        ['I like your shirt.', 'אני אוהב את החולצה שלך.', 'איי לייק יור שרט'],
        ['Where did you get it?', 'מאיפה השגת את זה?', 'וור דיד יו גט איט?']
      ],
      [
        ['What a nice dog!', 'איזה כלב חמוד!', 'ווט א נייס דוג'],
        ['Do you come here often?', 'אתה בא לכאן הרבה?', 'דו יו קאם הייר אופן?'],
        ['The line is so long.', 'התור כל כך ארוך.', 'דה ליין איז סו לונג'],
        ['Did you see the game last night?', 'ראית את המשחק אתמול בלילה?', 'דיד יו סי דה גיים לאסט נייט?'],
        ['What a crazy day!', 'איזה יום מטורף!', 'ווט א קרייזי דיי'],
        ['I know what you mean.', 'אני מבין למה אתה מתכוון.', 'איי נואו ווט יו מין']
      ],
      [
        ['Well, I have to go.', 'טוב, אני צריך ללכת.', 'וול, איי הב טו גו'],
        ['It was nice to meet you.', 'היה נעים להכיר.', 'איט ווז נייס טו מיט יו'],
        ['Have a nice day!', 'יום נעים!', 'הב א נייס דיי'],
        ['You too!', 'גם לך!', 'יו טו'],
        ['Good luck!', 'בהצלחה!', 'גוד לאק'],
        ['Take care!', 'שמור על עצמך!', 'טייק קר']
      ]
    ],
    words: [
      ['anyway', 'בכל מקרה', 'אניוויי', 'Anyway, how was your day?', 'בכל מקרה, איך היה היום שלך?'],
      ['someone', 'מישהו', 'סאמוואן', 'Someone is at the door.', 'מישהו בדלת.'],
      ['nothing', 'כלום', 'נאת\'ינג', 'Nothing special.', 'שום דבר מיוחד.'],
      ['thing', 'דבר', 'ת\'ינג', 'That\'s a good thing.', 'זה דבר טוב.'],
      ['health', 'בריאות', 'הלת\'', 'Health is the most important thing.', 'בריאות זה הדבר הכי חשוב.'],
      ['neighbor', 'שכן', 'נייבור', 'My neighbor is very nice.', 'השכן שלי מאוד נחמד.'],
      ['lately', 'לאחרונה', 'לייטלי', 'I\'ve been really busy lately.', 'אני מאוד עסוק לאחרונה.'],
      ['honestly', 'בכנות, האמת', 'אונסטלי', 'Honestly, I don\'t know.', 'האמת, אני לא יודע.'],
      ['weird', 'מוזר', 'ווירד', 'That\'s weird!', 'זה מוזר!'],
      ['kind of', 'די, בערך', 'קיינד אוב', 'I\'m kind of tired.', 'אני די עייף.']
    ],
    dialog: {
      title: 'שיחה בתור', partner: 'Emma',
      lines: [
        ['them', 'The line is so long!', 'התור כל כך ארוך!'],
        ['me', 'I know what you mean. Are you from here?', 'אני מבין למה את מתכוונת. את מכאן?'],
        ['them', 'No, I\'m from London. It\'s my first time in Israel.', 'לא, אני מלונדון. זו הפעם הראשונה שלי בישראל.'],
        ['me', 'Really? Welcome! What do you think?', 'באמת? ברוכה הבאה! מה את חושבת?'],
        ['them', 'I love it! The food is amazing.', 'אני מתה על זה! האוכל מדהים.'],
        ['me', 'That\'s interesting. Tell me more.', 'זה מעניין. ספרי לי עוד.'],
        ['them', 'Oh, it\'s my turn. It was nice talking to you!', 'אוי, הגיע תורי. היה נחמד לדבר איתך!'],
        ['me', 'You too! Have a nice day!', 'גם איתך! יום נעים!']
      ]
    },
    story: {
      title: 'שיחה במעלית',
      lines: [
        ['I meet my neighbor in the elevator.', 'אני פוגש את השכן שלי במעלית.'],
        ['Hi! How are things?', 'היי! מה העניינים?'],
        ['Not bad. Kind of busy lately. And you?', 'לא רע. די עסוק לאחרונה. ואתה?'],
        ['Same here. Work, work, work.', 'גם אני. עבודה, עבודה, עבודה.'],
        ['Crazy weather today, right?', 'מזג אוויר מטורף היום, נכון?'],
        ['Yes! Hot in the morning and rain in the evening.', 'כן! חם בבוקר וגשם בערב.'],
        ['How\'s the family?', 'מה שלום המשפחה?'],
        ['Everyone is fine, thank God.', 'כולם בסדר, תודה לאל.'],
        ['Anyway, this is my floor. Have a nice day!', 'בכל מקרה, זו הקומה שלי. יום נעים!'],
        ['You too! See you around.', 'גם לך! נתראה.']
      ]
    }
  },
  // ---------- שבוע 24 ----------
  {
    title: 'ניסיון וחוויות', en: 'Experiences',
    goal: 'לשאול ולספר על דברים שעשית בחיים',
    tip: {
      title: 'Have you ever',
      body: 'Have you ever...? = עשית פעם...? (בחיים, בלי זמן מסוים): Have you ever been to London? תשובה: Yes, I have או No, never. I\'ve = I have, ו-been = הייתי (במקום).'
    },
    lessons: [
      [
        ['Have you ever been to London?', 'היית פעם בלונדון?', 'הב יו אבר בין טו לונדון?'],
        ['Yes, I have.', 'כן, הייתי.', 'יס, איי הב'],
        ['No, never.', 'לא, אף פעם.', 'נו, נבר'],
        ['I\'ve been there twice.', 'הייתי שם פעמיים.', 'איב בין דר טוואייס'],
        ['I\'ve never been to America.', 'אף פעם לא הייתי באמריקה.', 'איב נבר בין טו אמריקה'],
        ['Have you ever tried sushi?', 'ניסית פעם סושי?', 'הב יו אבר טראייד סושי?']
      ],
      [
        ['I\'ve seen this movie.', 'ראיתי את הסרט הזה.', 'איב סין דיס מובי'],
        ['I\'ve already eaten.', 'כבר אכלתי.', 'איב אולרדי איטן'],
        ['I haven\'t finished yet.', 'עוד לא סיימתי.', 'איי הבנט פינישט יט'],
        ['Have you finished?', 'סיימת?', 'הב יו פינישט?'],
        ['I\'ve just arrived.', 'הרגע הגעתי.', 'איב ג\'אסט אראייבד'],
        ['I\'ve lost my wallet.', 'איבדתי את הארנק שלי.', 'איב לוסט מאי וולט']
      ],
      [
        ['I\'ve worked as an electrician for years.', 'אני עובד כחשמלאי כבר שנים.', 'איב וורקט אז אן אילקטרישן פור ירז'],
        ['I\'ve lived here all my life.', 'אני גר פה כל החיים.', 'איב ליבד הייר אול מאי לייף'],
        ['How long have you known him?', 'כמה זמן אתה מכיר אותו?', 'האו לונג הב יו נואון הים?'],
        ['I\'ve known him for ten years.', 'אני מכיר אותו עשר שנים.', 'איב נואון הים פור טן ירז'],
        ['I\'ve learned a lot this year.', 'למדתי הרבה השנה.', 'איב לרנד א לוט דיס יר'],
        ['It\'s been a long time.', 'עבר הרבה זמן.', 'איטס בין א לונג טיים']
      ],
      [
        ['It was the best day of my life.', 'זה היה היום הכי טוב בחיים שלי.', 'איט ווז דה בסט דיי אוף מאי לייף'],
        ['I\'ll never forget it.', 'לעולם לא אשכח את זה.', 'איל נבר פורגט איט'],
        ['It was a great experience.', 'זו הייתה חוויה מעולה.', 'איט ווז א גרייט אקספיריינס'],
        ['I was so scared!', 'כל כך פחדתי!', 'איי ווז סו סקרד'],
        ['It was really funny.', 'זה היה ממש מצחיק.', 'איט ווז רילי פאני'],
        ['You have to try it!', 'אתה חייב לנסות את זה!', 'יו הב טו טראי איט']
      ]
    ],
    words: [
      ['alone', 'לבד', 'אלון', 'I traveled alone.', 'טיילתי לבד.'],
      ['scared', 'מפחד, פוחד', 'סקרד', 'I was so scared!', 'כל כך פחדתי!'],
      ['jump', 'לקפוץ', 'ג\'אמפ', 'Did you jump into the water?', 'קפצת למים?'],
      ['climb', 'לטפס', 'קליים', 'Have you ever climbed a mountain?', 'טיפסת פעם על הר?'],
      ['ride', 'לרכוב', 'רייד', 'Can you ride a horse?', 'אתה יודע לרכוב על סוס?'],
      ['horse', 'סוס', 'הורס', 'I rode a horse once.', 'רכבתי על סוס פעם אחת.'],
      ['ice', 'קרח', 'אייס', 'Water with ice, please.', 'מים עם קרח, בבקשה.'],
      ['hospital', 'בית חולים', 'הוספיטל', 'Have you ever been in the hospital?', 'היית פעם בבית חולים?'],
      ['dream', 'חלום, לחלום', 'דרים', 'It\'s my dream to see Japan.', 'זה החלום שלי לראות את יפן.'],
      ['amazing', 'מדהים', 'אמייזינג', 'It was an amazing experience.', 'זו הייתה חוויה מדהימה.']
    ],
    dialog: {
      title: 'היית פעם בלונדון?', partner: 'Mike',
      lines: [
        ['them', 'Have you ever been to London?', 'היית פעם בלונדון?'],
        ['me', 'No, never. Have you?', 'לא, אף פעם. ואתה?'],
        ['them', 'Yes, I\'ve been there twice.', 'כן, הייתי שם פעמיים.'],
        ['me', 'Really? Tell me more.', 'באמת? ספר לי עוד.'],
        ['them', 'It was a great experience. The city is amazing.', 'זו הייתה חוויה מעולה. העיר מדהימה.'],
        ['me', 'Have you ever tried English food?', 'ניסית פעם אוכל אנגלי?'],
        ['them', 'Yes! Fish and chips. You have to try it!', 'כן! פיש אנד צ\'יפס. אתה חייב לנסות!'],
        ['me', 'One day I want to go there.', 'יום אחד אני רוצה לנסוע לשם.']
      ]
    },
    story: {
      title: 'פעם אחת בחיים',
      lines: [
        ['Have you ever done something crazy?', 'עשית פעם משהו מטורף?'],
        ['I have! Five years ago, I jumped out of a plane!', 'אני כן. לפני חמש שנים, קפצתי ממטוס!'],
        ['It was my birthday gift.', 'זו הייתה מתנת יום ההולדת שלי.'],
        ['Before the jump, I was so scared.', 'לפני הקפיצה, כל כך פחדתי.'],
        ['My heart was beating very fast.', 'הלב שלי דפק מאוד מהר.'],
        ['Then, one, two, three, jump!', 'ואז, אחת, שתיים, שלוש, קפיצה!'],
        ['The view was amazing.', 'הנוף היה מדהים.'],
        ['I\'ve never felt like that before.', 'אף פעם לא הרגשתי ככה קודם.'],
        ['Would I do it again? Maybe!', 'הייתי עושה את זה שוב? אולי!'],
        ['And you? What\'s your dream?', 'ואתה? מה החלום שלך?']
      ]
    }
  },
  // ---------- שבוע 25 ----------
  {
    title: 'מספרים סיפור', en: 'Telling a story',
    goal: 'לספר סיפור קצר מההתחלה עד הסוף, ולהגיב כשמספרים לך',
    tip: {
      title: 'מילות חיבור',
      body: 'כדי לספר סיפור: First (קודם), Then (אחר כך), After that (אחרי זה), Suddenly (פתאום), In the end (בסוף). ו-I was driving = הייתי באמצע לנסוע.'
    },
    lessons: [
      [
        ['Let me tell you a story.', 'תן לי לספר לך סיפור.', 'לט מי טל יו א סטורי'],
        ['First, I woke up late.', 'קודם, קמתי מאוחר.', 'פרסט, איי ווק אפ לייט'],
        ['Then I missed the bus.', 'אחר כך פספסתי את האוטובוס.', 'דן איי מיסט דה באס'],
        ['After that, it started to rain.', 'אחרי זה התחיל לרדת גשם.', 'אפטר דאט, איט סטארטד טו ריין'],
        ['Suddenly, I saw my friend.', 'פתאום ראיתי את החבר שלי.', 'סאדנלי, איי סו מאי פרנד'],
        ['In the end, everything was fine.', 'בסוף, הכל היה בסדר.', 'אין די אנד, אבריתינג ווז פיין']
      ],
      [
        ['I was driving home.', 'הייתי בדרך הביתה באוטו.', 'איי ווז דראייבינג הום'],
        ['I was sleeping when you called.', 'ישנתי כשהתקשרת.', 'איי ווז סליפינג ון יו קולד'],
        ['What were you doing?', 'מה עשית באותו רגע?', 'ווט ור יו דואינג?'],
        ['It was raining all day.', 'ירד גשם כל היום.', 'איט ווז ריינינג אול דיי'],
        ['We were talking about you.', 'דיברנו עליך.', 'ווי ור טוקינג אבאוט יו'],
        ['The phone was ringing.', 'הטלפון צלצל.', 'דה פון ווז רינגינג']
      ],
      [
        ['You won\'t believe what happened!', 'לא תאמין מה קרה!', 'יו וונט בליב ווט הפנד'],
        ['And then?', 'ואז?', 'אנד דן?'],
        ['What did he say?', 'מה הוא אמר?', 'ווט דיד הי סיי?'],
        ['He said it was OK.', 'הוא אמר שזה בסדר.', 'הי סד איט ווז או-קיי'],
        ['I couldn\'t believe it.', 'לא האמנתי.', 'איי קודנט בליב איט'],
        ['That\'s crazy!', 'זה מטורף!', 'דאטס קרייזי']
      ],
      [
        ['A long time ago.', 'לפני הרבה זמן.', 'א לונג טיים אגו'],
        ['When I was young, I loved football.', 'כשהייתי צעיר אהבתי כדורגל.', 'ון איי ווז יאנג, איי לאבד פוטבול'],
        ['One day, something funny happened.', 'יום אחד קרה משהו מצחיק.', 'וואן דיי, סאמת\'ינג פאני הפנד'],
        ['Everybody was laughing.', 'כולם צחקו.', 'אבריבודי ווז לאפינג'],
        ['It\'s a true story.', 'זה סיפור אמיתי.', 'איטס א טרו סטורי'],
        ['That\'s the end of the story.', 'וזה סוף הסיפור.', 'דאטס די אנד אוף דה סטורי']
      ]
    ],
    words: [
      ['suddenly', 'פתאום', 'סאדנלי', 'Suddenly, the lights went out.', 'פתאום, האורות כבו.'],
      ['finally', 'סוף סוף, לבסוף', 'פיינלי', 'Finally, we found it.', 'סוף סוף, מצאנו את זה.'],
      ['middle', 'אמצע', 'מידל', 'In the middle of the night.', 'באמצע הלילה.'],
      ['top', 'למעלה, ראש', 'טופ', 'It\'s on the top shelf.', 'זה על המדף העליון.'],
      ['bottom', 'תחתית, למטה', 'בוטום', 'It\'s at the bottom of the bag.', 'זה בתחתית התיק.'],
      ['catch', 'לתפוס', 'קאץ\'', 'Catch the ball!', 'תתפוס את הכדור!'],
      ['carry', 'לסחוב, לשאת', 'קארי', 'Can you help me carry this?', 'אתה יכול לעזור לי לסחוב את זה?'],
      ['hurry', 'למהר', 'הארי', 'Hurry up, we\'re late!', 'תמהר, אנחנו מאחרים!'],
      ['nobody', 'אף אחד', 'נובודי', 'Nobody was home.', 'אף אחד לא היה בבית.'],
      ['noise', 'רעש', 'נויז', 'What was that noise?', 'מה היה הרעש הזה?']
    ],
    dialog: {
      title: 'בוקר אחד מטורף', partner: 'Sarah',
      lines: [
        ['me', 'You won\'t believe what happened!', 'לא תאמיני מה קרה!'],
        ['them', 'What happened?', 'מה קרה?'],
        ['me', 'First, I woke up late. Then I missed the bus.', 'קודם, קמתי מאוחר. אחר כך פספסתי את האוטובוס.'],
        ['them', 'Oh no! And then?', 'אוי לא! ואז?'],
        ['me', 'After that, it started to rain.', 'אחרי זה התחיל לרדת גשם.'],
        ['them', 'That\'s crazy! What did you do?', 'זה מטורף! מה עשית?'],
        ['me', 'Suddenly, I saw my friend. He was driving to work.', 'פתאום ראיתי את החבר שלי. הוא נסע לעבודה.'],
        ['them', 'Lucky you!', 'איזה מזל יש לך!']
      ]
    },
    story: {
      title: 'רעש באמצע הלילה',
      lines: [
        ['It was the middle of the night.', 'זה היה באמצע הלילה.'],
        ['Everybody was asleep.', 'כולם ישנו.'],
        ['Suddenly, I heard a loud noise in the kitchen.', 'פתאום, שמעתי רעש חזק במטבח.'],
        ['I got up and walked slowly to the kitchen.', 'קמתי והלכתי לאט למטבח.'],
        ['It was dark, and I was a little scared.', 'היה חשוך, וקצת פחדתי.'],
        ['I turned on the light.', 'הדלקתי את האור.'],
        ['And then I saw it.', 'ואז ראיתי את זה.'],
        ['It was our cat, on top of the fridge!', 'זה היה החתול שלנו, על המקרר!'],
        ['There was a broken glass on the floor.', 'על הרצפה הייתה כוס שבורה.'],
        ['I laughed, cleaned up, and went back to bed.', 'צחקתי, ניקיתי, וחזרתי לישון.']
      ]
    }
  },
  // ---------- שבוע 26 ----------
  {
    title: 'הסיפור שלי', en: 'My story',
    goal: 'לדבר על עצמך כמה דקות ברצף: מי אתה, איך החיים שלך, ומה הלאה',
    tip: {
      title: 'חצי שנה!',
      body: 'עכשיו מחברים הכל: מי אתה, מה אתה עושה, מה היה ומה יהיה. הסוד: משפטים קצרים ופשוטים. עדיף חמישה משפטים פשוטים ונכונים ממשפט אחד ארוך ומבולבל.'
    },
    lessons: [
      [
        ['Let me introduce myself.', 'אני אציג את עצמי.', 'לט מי אינטרודיוס מייסלף'],
        ['I\'m Netanel, and I\'m from Israel.', 'אני נתנאל, ואני מישראל.', 'איים נתנאל, אנד איים פרום איזראל'],
        ['I\'m married, and I love my family.', 'אני נשוי, ואני אוהב את המשפחה שלי.', 'איים מריד, אנד איי לאב מאי פמילי'],
        ['I work as an electrician.', 'אני עובד כחשמלאי.', 'איי וורק אז אן אילקטרישן'],
        ['I fix and install electrical systems.', 'אני מתקן ומתקין מערכות חשמל.', 'איי פיקס אנד אינסטול אילקטריקל סיסטמז'],
        ['I really like my job.', 'אני ממש אוהב את העבודה שלי.', 'איי רילי לייק מאי ג\'וב']
      ],
      [
        ['During the week, I work hard.', 'באמצע השבוע אני עובד קשה.', 'דיורינג דה וויק, איי וורק הארד'],
        ['On the weekend I spend time with my family.', 'בסוף השבוע אני מבלה עם המשפחה.', 'און דה וויקנד איי ספנד טיים וית\' מאי פמילי'],
        ['I like to go to the beach.', 'אני אוהב ללכת לים.', 'איי לייק טו גו טו דה ביץ\''],
        ['My favorite food is my wife\'s cooking.', 'האוכל האהוב עליי זה הבישול של אשתי.', 'מאי פייבוריט פוד איז מאי וואייפס קוקינג'],
        ['I don\'t have a lot of free time.', 'אין לי הרבה זמן פנוי.', 'איי דונט הב א לוט אוף פרי טיים'],
        ['But I always find time for English.', 'אבל אני תמיד מוצא זמן לאנגלית.', 'באט איי אולווייז פיינד טיים פור אינגליש']
      ],
      [
        ['Six months ago I didn\'t speak English.', 'לפני חצי שנה לא דיברתי אנגלית.', 'סיקס מאנת\'ס אגו איי דידנט ספיק אינגליש'],
        ['I practiced every day.', 'תרגלתי כל יום.', 'איי פרקטיסט אברי דיי'],
        ['Now I can have a conversation.', 'עכשיו אני יכול לנהל שיחה.', 'נאו איי קן הב א קונברסיישן'],
        ['I still make mistakes.', 'אני עדיין עושה טעויות.', 'איי סטיל מייק מיסטייקס'],
        ['But that\'s OK.', 'אבל זה בסדר.', 'באט דאטס או-קיי'],
        ['I\'m proud of myself.', 'אני גאה בעצמי.', 'איים פראוד אוף מייסלף']
      ],
      [
        ['Now I want to watch movies in English.', 'עכשיו אני רוצה לראות סרטים באנגלית.', 'נאו איי וונט טו ווטץ\' מוביז אין אינגליש'],
        ['I want to travel and talk to people.', 'אני רוצה לטייל ולדבר עם אנשים.', 'איי וונט טו טראבל אנד טוק טו פיפל'],
        ['I\'m going to keep practicing.', 'אני הולך להמשיך לתרגל.', 'איים גואינג טו קיפ פרקטיסינג'],
        ['English is not so hard anymore.', 'אנגלית כבר לא כל כך קשה.', 'אינגליש איז נוט סו הארד אנימור'],
        ['Thank you for listening.', 'תודה שהקשבת.', 'ת\'נק יו פור ליסנינג'],
        ['Let\'s keep talking!', 'בוא נמשיך לדבר!', 'לטס קיפ טוקינג']
      ]
    ],
    words: [
      ['grandfather', 'סבא', 'גרנדפאדר', 'My grandfather came from Morocco.', 'סבא שלי הגיע ממרוקו.'],
      ['grandmother', 'סבתא', 'גרנדמאדר', 'My grandmother makes great food.', 'סבתא שלי מכינה אוכל מעולה.'],
      ['proud', 'גאה', 'פראוד', 'I\'m proud of you.', 'אני גאה בך.'],
      ['childhood', 'ילדות', 'צ\'יילדהוד', 'I had a happy childhood.', 'הייתה לי ילדות מאושרת.'],
      ['since', 'מאז', 'סינס', 'I\'ve been an electrician since 2015.', 'אני חשמלאי מאז 2015.'],
      ['still', 'עדיין', 'סטיל', 'I still live in the same city.', 'אני עדיין גר באותה עיר.'],
      ['become', 'להפוך ל..., להיות', 'ביקאם', 'I became a father at thirty.', 'נהייתי אבא בגיל שלושים.'],
      ['own', 'משלי, להחזיק', 'און', 'I have my own business.', 'יש לי עסק משלי.'],
      ['hard work', 'עבודה קשה', 'הרד וורק', 'It was a lot of hard work.', 'זו הייתה הרבה עבודה קשה.'],
      ['thankful', 'אסיר תודה', 'ת\'נקפול', 'I\'m thankful for my family.', 'אני אסיר תודה על המשפחה שלי.']
    ],
    dialog: {
      title: 'ספר לי על עצמך', partner: 'Sarah',
      lines: [
        ['them', 'Tell me about yourself.', 'ספר לי על עצמך.'],
        ['me', 'I\'m Netanel, and I\'m from Israel. I work as an electrician.', 'אני נתנאל, ואני מישראל. אני עובד כחשמלאי.'],
        ['them', 'Nice! Do you like your job?', 'נחמד! אתה אוהב את העבודה שלך?'],
        ['me', 'Yes, I really like my job.', 'כן, אני ממש אוהב את העבודה שלי.'],
        ['them', 'Your English is very good. How did you learn?', 'האנגלית שלך טובה מאוד. איך למדת?'],
        ['me', 'I practiced every day. Six months ago I didn\'t speak English.', 'תרגלתי כל יום. לפני חצי שנה לא דיברתי אנגלית.'],
        ['them', 'Wow! What\'s next?', 'וואו! מה הלאה?'],
        ['me', 'I\'m going to keep practicing. Let\'s keep talking!', 'אני הולך להמשיך לתרגל. בוא נמשיך לדבר!']
      ]
    },
    story: {
      title: 'הסיפור של דן',
      lines: [
        ['My name is Dan, and this is my story.', 'קוראים לי דן, וזה הסיפור שלי.'],
        ['I grew up in a small town.', 'גדלתי בעיירה קטנה.'],
        ['My father was an electrician too.', 'גם אבא שלי היה חשמלאי.'],
        ['When I was a boy, I helped him at work.', 'כשהייתי ילד, עזרתי לו בעבודה.'],
        ['After the army, I studied electricity.', 'אחרי הצבא, למדתי חשמל.'],
        ['Ten years ago, I opened my own business.', 'לפני עשר שנים, פתחתי עסק משלי.'],
        ['It was hard work, but I never gave up.', 'זו הייתה עבודה קשה, אבל אף פעם לא ויתרתי.'],
        ['Today I have a family, a home and a good business.', 'היום יש לי משפחה, בית ועסק טוב.'],
        ['And now, I can tell my story in English!', 'ועכשיו, אני יכול לספר את הסיפור שלי באנגלית!'],
        ['I\'m proud of myself.', 'אני גאה בעצמי.']
      ]
    }
  }
];
