// תוכנית הלימוד: 12 שבועות, יחידה לכל שבוע.
// בכל יחידה: 4 שיעורים של 6 ביטויים, ושיעור חמישי של שיחה.
// כל ביטוי: [אנגלית, תרגום, איך מבטאים בעברית].
// בשיחה: ['them' | 'me', אנגלית, תרגום].
window.COURSE = [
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
    }
  },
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
    }
  },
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
    }
  },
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
    }
  },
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
        ['My bag is lost.', 'התיק שלי אבד.', 'מאי בג איז לוסט']
      ]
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
    }
  },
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
    }
  },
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
    }
  },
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
    }
  },
  {
    title: 'בעבודה: לקוחות ותקלות', en: 'Work: clients and problems',
    goal: 'לענות ללקוח, להבין מה התקלה ולהסביר מה אתה עושה',
    tip: {
      title: 'יכול וצריך',
      body: 'I can = אני יכול, ואחריו פועל בלי to: I can come. I need to = אני צריך ל...: I need to check. שני הביטויים האלה לבד מכסים חצי משיחה עם לקוח.'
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
        ['I can install a new light.', 'אני יכול להתקין מנורה חדשה.', 'איי קן אינסטול א ניו לייט'],
        ['Where do you want the outlet?', 'איפה אתה רוצה את השקע?', 'וור דו יו וונט די אאוטלט?'],
        ['It will take about two hours.', 'זה ייקח בערך שעתיים.', 'איט וויל טייק אבאוט טו אוורז'],
        ['Everything works now.', 'הכל עובד עכשיו.', 'אבריתינג וורקס נאו'],
        ['Please try it.', 'בבקשה תנסה.', 'פליז טראי איט'],
        ['Call me if there\'s a problem.', 'תתקשר אליי אם יש בעיה.', 'קול מי איף דרז א פרובלם']
      ]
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
    }
  },
  {
    title: 'בעבודה: מחיר, תיאום ותשלום', en: 'Work: price, schedule and payment',
    goal: 'לתת מחיר, לקבוע מועד ולסגור תשלום',
    tip: {
      title: 'I\'ll = אני אעשה',
      body: 'I\'ll (איל) זה קיצור של I will, והוא אומר "אני אעשה" כהבטחה: I\'ll send, I\'ll fix, I\'ll call. זה הביטוי הכי חשוב בשירות לקוחות.'
    },
    lessons: [
      [
        ['The price is three hundred shekels.', 'המחיר שלוש מאות שקל.', 'דה פרייס איז ת\'רי האנדרד שקלז'],
        ['It includes the parts.', 'זה כולל את החלקים.', 'איט אינקלודז דה פארטס'],
        ['I\'ll send you a price quote.', 'אני אשלח לך הצעת מחיר.', 'איל סנד יו א פרייס קווט'],
        ['The price depends on the work.', 'המחיר תלוי בעבודה.', 'דה פרייס דיפנדז און דה וורק'],
        ['That\'s a fair price.', 'זה מחיר הוגן.', 'דאטס א פייר פרייס'],
        ['Including VAT.', 'כולל מע"מ.', 'אינקלודינג וי-איי-טי']
      ],
      [
        ['When are you available?', 'מתי אתה פנוי?', 'ון אר יו אוויילבל?'],
        ['Is tomorrow morning OK?', 'מחר בבוקר מתאים?', 'איז טומורו מורנינג או-קיי?'],
        ['I\'m busy on Monday.', 'אני תפוס ביום שני.', 'איים ביזי און מאנדיי'],
        ['How about Tuesday at nine?', 'מה דעתך על שלישי בתשע?', 'האו אבאוט טיוזדיי את ניין?'],
        ['I\'m running late.', 'אני מאחר קצת.', 'איים ראנינג לייט'],
        ['I\'m on my way.', 'אני בדרך.', 'איים און מאי וויי']
      ],
      [
        ['How would you like to pay?', 'איך תרצה לשלם?', 'האו וווד יו לייק טו פיי?'],
        ['You can pay by bank transfer.', 'אפשר לשלם בהעברה בנקאית.', 'יו קן פיי באי בנק טרנספר'],
        ['I\'ll send you an invoice.', 'אני אשלח לך חשבונית.', 'איל סנד יו אן אינווייס'],
        ['Please pay after the work.', 'בבקשה לשלם אחרי העבודה.', 'פליז פיי אפטר דה וורק'],
        ['There is a one-year warranty.', 'יש אחריות לשנה.', 'דר איז א וואן-יר וורנטי'],
        ['Thank you for choosing us.', 'תודה שבחרת בנו.', 'ת\'נק יו פור צ\'וזינג אס']
      ],
      [
        ['Sorry for the delay.', 'סליחה על העיכוב.', 'סורי פור דה דילי'],
        ['Don\'t worry, I\'ll fix it.', 'אל תדאג, אני אתקן את זה.', 'דונט וורי, איל פיקס איט'],
        ['Do you have any questions?', 'יש לך שאלות?', 'דו יו הב אני קווסצ\'נז?'],
        ['Let me check and call you back.', 'תן לי לבדוק ואחזור אליך.', 'לט מי צ\'ק אנד קול יו בק'],
        ['Can you send me a photo?', 'אתה יכול לשלוח לי תמונה?', 'קן יו סנד מי א פוטו?'],
        ['I\'ll send you a message on WhatsApp.', 'אני אשלח לך הודעה בוואטסאפ.', 'איל סנד יו א מסג\' און ווטסאפ']
      ]
    ],
    dialog: {
      title: 'סוגרים עבודה', partner: 'Client',
      lines: [
        ['them', 'How much will it cost?', 'כמה זה יעלה?'],
        ['me', 'The price is three hundred shekels. It includes the parts.', 'המחיר שלוש מאות שקל. זה כולל את החלקים.'],
        ['them', 'OK, that\'s a fair price. When are you available?', 'בסדר, זה מחיר הוגן. מתי אתה פנוי?'],
        ['me', 'Is tomorrow morning OK?', 'מחר בבוקר מתאים?'],
        ['them', 'Tomorrow I\'m busy. How about Tuesday?', 'מחר אני עסוק. מה דעתך על שלישי?'],
        ['me', 'Tuesday at nine is great.', 'שלישי בתשע מצוין.'],
        ['them', 'How can I pay?', 'איך אפשר לשלם?'],
        ['me', 'You can pay by bank transfer. I\'ll send you an invoice.', 'אפשר לשלם בהעברה בנקאית. אני אשלח לך חשבונית.']
      ]
    }
  },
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
        ['Last week I fixed a big panel.', 'בשבוע שעבר תיקנתי לוח גדול.', 'לאסט וויק איי פיקסט א ביג פאנל'],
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
    }
  },
  {
    title: 'תוכניות, דעות ורגשות', en: 'Plans, opinions and feelings',
    goal: 'לספר מה אתה מתכנן, להגיד מה אתה חושב ולהחזיק שיחה',
    tip: {
      title: 'להחזיק שיחה',
      body: 'עתיד קרוב: I\'m going to + פועל = אני הולך ל... (תוכנית). I think = אני חושב ש... (בלי that). והכי חשוב: מילים קטנות שמשאירות את השיחה חיה: Really? Tell me more. What about you?'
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
        ['Really?', 'באמת?', 'רילי?'],
        ['Tell me more.', 'ספר לי עוד.', 'טל מי מור'],
        ['That\'s interesting.', 'זה מעניין.', 'דאטס אינטרסטינג'],
        ['What about you?', 'ומה איתך?', 'ווט אבאוט יו?'],
        ['Let me think.', 'תן לי לחשוב.', 'לט מי ת\'ינק'],
        ['It was nice talking to you.', 'היה נחמד לדבר איתך.', 'איט ווז נייס טוקינג טו יו']
      ]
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
    }
  }
];
