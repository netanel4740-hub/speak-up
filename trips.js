// משחק "טיולים": 6 טיולים שנפתחים לפי השבוע בקורס.
// בכל תחנה: who = הדמות, he = פתיחה, v = פרטים שמוגרלים בכל משחק [אנגלית, עברית, סכום לתשלום]
// תור: ['s', הדמות אומרת, תרגום, מה אתה צריך להגיד, [תשובות נכונות]]  (שורה ריקה = אתה מתחיל)
//      ['h', הדמות אומרת, תרגום, שאלת הבנה, שם הפרט המוגרל]
//      ['p', כמו h, ובסוף משלמים את הסכום]
// {x} בטקסט באנגלית = הפרט באנגלית, ובטקסט בעברית = הפרט בעברית
window.TRIPS = [
  {
    k: 'london', t: 'יום אחד בלונדון', s: 'שדה תעופה, מונית, מלון, בית קפה וחנות', unit: 1, cur: '£', money: 100,
    st: [
      { t: 'שדה התעופה', who: 'שוטר בביקורת הגבולות', he: 'נחתת בלונדון. הדבר הראשון: ביקורת הגבולות.',
        v: { days: [['five days', '5 ימים'], ['one week', 'שבוע'], ['ten days', '10 ימים']] },
        q: [
          ['s', 'Hello. Passport, please.', 'שלום. דרכון, בבקשה.', 'תן לו את הדרכון, ותגיד: הנה, בבקשה.', ['Here you are.', 'Here it is.', 'Here is my passport.', 'Here you go.']],
          ['s', "What's the purpose of your visit?", 'מה מטרת הביקור שלך?', 'תגיד שאתה כאן בחופשה.', ["I'm here on vacation.", 'I am on vacation.', 'For vacation.', "I'm on holiday.", 'Vacation.']],
          ['s', 'How long are you staying?', 'כמה זמן אתה נשאר?', 'תגיד שאתה נשאר {days}.', ['{days}.', 'For {days}.', "I'm staying for {days}.", "I'm staying {days}."]],
          ['s', 'Enjoy your stay!', 'תהנה מהשהות!', 'תגיד תודה רבה.', ['Thank you very much.', 'Thank you so much.', 'Thank you.', 'Thanks a lot.']]
        ] },
      { t: 'מונית', who: 'נהג מונית', he: 'יצאת מהשדה ועלית למונית.',
        v: { min: [['ten minutes', '10 דקות'], ['twenty minutes', '20 דקות'], ['forty minutes', '40 דקות']], price: [['twenty pounds', '20 פאונד', 20], ['thirty pounds', '30 פאונד', 30], ['fifteen pounds', '15 פאונד', 15]] },
        q: [
          ['s', 'Hi! Where to?', 'היי! לאן?', 'תגיד: למלון, בבקשה.', ['To the hotel, please.', 'The hotel, please.', 'To my hotel, please.', 'Hotel, please.']],
          ['h', "OK. It's gonna take about {min}.", 'בסדר. זה ייקח בערך {min}.', 'כמה זמן תיקח הנסיעה?', 'min'],
          ['p', "Here we are. That's {price}, please.", 'הגענו. זה {price}, בבקשה.', 'כמה צריך לשלם לנהג?', 'price'],
          ['s', 'Thank you. Have a nice day!', 'תודה. יום נעים!', 'תגיד: גם לך.', ['You too.', 'Same to you.', 'Thanks, you too.']]
        ] },
      { t: 'המלון', who: 'פקידת קבלה', he: 'הגעת למלון. ניגשים לדלפק הקבלה.',
        v: { nights: [['two nights', '2 לילות'], ['three nights', '3 לילות'], ['four nights', '4 לילות']], room: [['two-oh-four', '204'], ['three-ten', '310'], ['five-twelve', '512']], bf: [['seven to ten', '7 עד 10'], ['six to nine', '6 עד 9'], ['eight to eleven', '8 עד 11']] },
        q: [
          ['s', 'Good afternoon! Can I help you?', 'צהריים טובים! אפשר לעזור לך?', 'תגיד שיש לך הזמנה.', ['I have a reservation.', 'I have a booking.', 'I have a reservation, please.']],
          ['s', "What's your name, please?", 'מה השם שלך, בבקשה?', 'תגיד את השם שלך.', ['My name is Netanel.', "I'm Netanel.", 'Netanel.']],
          ['s', 'How many nights?', 'כמה לילות?', 'תגיד: {nights}.', ['{nights}.', 'For {nights}.', '{nights}, please.']],
          ['h', 'Your room is {room}. Breakfast is from {bf}.', 'החדר שלך הוא {room}. ארוחת בוקר מ-{bf}.', 'מה מספר החדר שלך?', 'room'],
          ['s', 'Anything else?', 'עוד משהו?', 'תשאל איפה המעלית.', ['Where is the elevator?', "Where's the elevator?", 'Where is the lift?']]
        ] },
      { t: 'בית קפה', who: 'מלצרית', he: 'יצאת לטייל, ונכנסת לבית קפה.',
        v: { cake: [['chocolate cake', 'עוגת שוקולד'], ['cheesecake', 'עוגת גבינה'], ['apple pie', 'פאי תפוחים']], price: [['six pounds fifty', '6.50 פאונד', 6.5], ['eight pounds', '8 פאונד', 8], ['seven pounds twenty', '7.20 פאונד', 7.2]] },
        q: [
          ['s', 'Hi! What can I get you?', 'היי! מה להביא לך?', 'תזמין קפה, בבקשה.', ["I'd like a coffee, please.", 'A coffee, please.', 'Can I have a coffee, please?', 'Coffee, please.', 'I want a coffee, please.']],
          ['h', 'Sure. We also have {cake} today.', 'בטח. יש לנו היום גם {cake}.', 'איזו עוגה יש היום?', 'cake'],
          ['s', 'Would you like a piece?', 'תרצה חתיכה?', 'תגיד: כן, בבקשה.', ['Yes, please.', 'Sure.', 'Yes, I would.']],
          ['s', 'For here or to go?', 'לשבת כאן או לקחת?', 'תגיד: לשבת כאן, בבקשה.', ['For here, please.', 'For here.', 'Here, please.']],
          ['p', "That's {price}, please.", 'זה {price}, בבקשה.', 'כמה זה עולה?', 'price']
        ] },
      { t: 'ברחוב', who: 'אישה ברחוב', he: 'רצית ללכת לנהר, אבל הלכת לאיבוד. אתה עוצר אישה ברחוב.',
        v: { way: [['Go straight, then turn left', 'ישר, ואז שמאלה'], ['Turn right, then go straight', 'ימינה, ואז ישר'], ['Go straight, then turn right', 'ישר, ואז ימינה']], dist: [['five minutes', '5 דקות'], ['ten minutes', '10 דקות'], ['two minutes', '2 דקות']] },
        q: [
          ['s', '', '', 'תפנה אליה: סליחה, איך מגיעים לנהר?', ['Excuse me, how do I get to the river?', 'Excuse me, where is the river?', 'How do I get to the river?']],
          ['h', 'The river? {way}.', 'הנהר? {way}.', 'איך מגיעים לנהר?', 'way'],
          ['h', "It's about {dist} on foot.", 'זה בערך {dist} ברגל.', 'כמה זמן ההליכה?', 'dist'],
          ['s', '', '', 'תגיד לה תודה רבה.', ['Thank you very much.', 'Thank you so much.', 'Thanks a lot.', 'Thank you.']]
        ] },
      { t: 'חנות מתנות', who: 'מוכר', he: 'לפני שחוזרים למלון, קונים מתנה לאשתך.',
        v: { price: [['twelve pounds', '12 פאונד', 12], ['fifteen pounds', '15 פאונד', 15], ['ten pounds', '10 פאונד', 10]] },
        q: [
          ['s', 'Hello! Are you looking for something?', 'שלום! מחפש משהו?', 'תגיד שאתה מחפש מתנה לאשתך.', ["I'm looking for a gift for my wife.", "I'm looking for a present for my wife.", 'A gift for my wife.', 'I want a gift for my wife.']],
          ['s', 'How about this scarf?', 'מה דעתך על הצעיף הזה?', 'תשאל כמה זה עולה.', ['How much is it?', 'How much does it cost?', 'How much is this?', "What's the price?"]],
          ['p', "It's {price}.", 'זה {price}.', 'כמה עולה הצעיף?', 'price'],
          ['s', 'Would you like a bag?', 'תרצה שקית?', 'תגיד: לא, תודה.', ['No, thank you.', 'No, thanks.']]
        ] }
    ]
  },
  {
    k: 'ny', t: 'קניות בניו יורק', s: 'חנות בגדים, קופה, מסעדה, החזרת מוצר ורכבת תחתית', unit: 3, cur: '$', money: 150,
    st: [
      { t: 'חנות בגדים', who: 'מוכרת', he: 'נכנסת לחנות בגדים בשדרה החמישית.',
        v: { size: [['medium', 'מדיום (M)'], ['large', 'לארג׳ (L)'], ['small', 'סמול (S)']] },
        q: [
          ['s', 'Hi! Can I help you?', 'היי! אפשר לעזור?', 'תגיד שאתה מחפש חולצה.', ["I'm looking for a shirt.", 'I need a shirt.', 'I want a shirt.', 'A shirt, please.']],
          ['s', 'What size are you?', 'איזו מידה אתה?', 'תגיד: מידה {size}.', ['{size}.', "I'm a {size}.", 'Size {size}.', '{size}, please.']],
          ['s', 'Here you go. Do you want to try it on?', 'הנה. רוצה למדוד?', 'תגיד: כן, איפה חדר ההלבשה?', ['Yes, where is the fitting room?', 'Where is the fitting room?', 'Yes, where can I try it on?']],
          ['s', 'How is it?', 'איך זה?', 'תגיד שזה קטן מדי.', ["It's too small.", 'It is too small.', 'Too small.']],
          ['s', 'No problem. Here is a bigger one.', 'אין בעיה. הנה אחת גדולה יותר.', 'תגיד: מושלם, אני לוקח אותה.', ["Perfect, I'll take it.", "I'll take it.", 'Perfect.']]
        ] },
      { t: 'בקופה', who: 'קופאי', he: 'ניגשים לקופה לשלם.',
        v: { price: [['twenty-five dollars', '25 דולר', 25], ['thirty dollars', '30 דולר', 30], ['nineteen ninety-nine', '19.99 דולר', 19.99]] },
        q: [
          ['p', 'Okay, that comes to {price}.', 'בסדר, זה יוצא {price}.', 'כמה לשלם?', 'price'],
          ['s', 'Cash or card?', 'מזומן או כרטיס?', 'תגיד: בכרטיס, בבקשה.', ['Card, please.', 'By card, please.', 'Credit card.', 'Card.']],
          ['s', 'Do you want the receipt?', 'רוצה את הקבלה?', 'תגיד: כן, בבקשה.', ['Yes, please.', 'Sure.', 'Yes, I do.']]
        ] },
      { t: 'מסעדה', who: 'מלצר', he: 'הגיע הזמן לאכול. נכנסת למסעדה עם חבר.',
        v: { dish: [['the chicken', 'העוף'], ['the fish', 'הדג'], ['the pasta', 'הפסטה']] },
        q: [
          ['s', 'Hi, a table for how many?', 'היי, שולחן לכמה?', 'תגיד: לשניים, בבקשה.', ['For two, please.', 'Two, please.', 'A table for two, please.']],
          ['h', "Today's special is {dish}.", 'המנה המיוחדת היום היא {dish}.', 'מה המנה המיוחדת היום?', 'dish'],
          ['s', 'What would you like?', 'מה תרצה?', 'תזמין את ההמבורגר.', ["I'd like the burger, please.", 'The burger, please.', 'Can I have the burger, please?', 'A burger, please.']],
          ['s', 'Anything to drink?', 'משהו לשתות?', 'תזמין מים.', ['Water, please.', 'Just water, please.', 'A glass of water, please.', "I'd like some water, please."]],
          ['s', 'How is everything?', 'איך הכל?', 'תגיד שזה טעים מאוד.', ["It's delicious.", "It's very good.", 'Very good, thank you.', 'Everything is great.']]
        ] },
      { t: 'החזרת מוצר', who: 'נציג שירות', he: 'קנית אוזניות אתמול, והן לא עובדות. חוזרים לחנות.',
        v: { opt: [['get a new one', 'לקבל חדשות'], ['get store credit', 'לקבל זיכוי לחנות'], ['choose something else', 'לבחור משהו אחר']] },
        q: [
          ['s', 'Hi, how can I help you?', 'היי, איך אפשר לעזור?', 'תגיד שאתה רוצה להחזיר את זה.', ["I'd like to return this.", 'I want to return this.', 'I want to return this, please.']],
          ['s', "What's wrong with it?", 'מה הבעיה בזה?', 'תגיד שזה לא עובד.', ["It doesn't work.", 'It does not work.', "It's broken."]],
          ['s', 'Do you have the receipt?', 'יש לך את הקבלה?', 'תגיד: כן, הנה.', ['Yes, here it is.', 'Yes, here you are.', 'Yes, here.']],
          ['h', 'OK. You can get your money back, or {opt}.', 'בסדר. אפשר לקבל את הכסף בחזרה, או {opt}.', 'מה עוד הוא מציע?', 'opt'],
          ['s', 'What would you like?', 'מה תרצה?', 'תבקש את הכסף בחזרה.', ['My money back, please.', 'I want my money back.', "I'd like my money back, please."]]
        ] },
      { t: 'רכבת תחתית', who: 'אישה בתחנה', he: 'אתה רוצה להגיע לסנטרל פארק ברכבת התחתית.',
        v: { line: [['the A train', 'רכבת A'], ['the C train', 'רכבת C'], ['the number 2 train', 'רכבת מספר 2']], stops: [['three stops', '3 תחנות'], ['five stops', '5 תחנות'], ['two stops', '2 תחנות']] },
        q: [
          ['s', '', '', 'תשאל: סליחה, איזו רכבת נוסעת לסנטרל פארק?', ['Excuse me, which train goes to Central Park?', 'Which train goes to Central Park?', 'Excuse me, how do I get to Central Park?']],
          ['h', 'Take {line}.', 'קח את {line}.', 'איזו רכבת לקחת?', 'line'],
          ['h', "It's {stops} from here.", 'זה {stops} מכאן.', 'כמה תחנות?', 'stops'],
          ['s', '', '', 'תגיד לה תודה, ושיהיה לה יום טוב.', ['Thank you, have a nice day.', 'Thanks, have a good day.', 'Thank you, have a great day.']]
        ] },
      { t: 'דוכן מזכרות', who: 'מוכר בדוכן', he: 'בפארק יש דוכן עם כובעים.',
        v: { price: [['ten dollars', '10 דולר', 10], ['twelve dollars', '12 דולר', 12], ['eight dollars', '8 דולר', 8]] },
        q: [
          ['s', '', '', 'תשאל כמה עולה הכובע.', ['How much is the hat?', 'How much is this hat?', 'How much does the hat cost?']],
          ['p', "It's {price}.", 'זה {price}.', 'כמה עולה הכובע?', 'price'],
          ['s', '', '', 'תשאל אם אפשר לקבל הנחה.', ['Can I get a discount?', 'Is there a discount?', 'Can you give me a discount?']],
          ['s', 'OK, for you: two hats for the price of one!', 'בסדר, בשבילך: שני כובעים במחיר של אחד!', 'תגיד: מעולה, אני לוקח.', ["Great, I'll take them.", "I'll take them.", "Great, I'll take it."]]
        ] }
    ]
  },
  {
    k: 'doctor', t: 'אצל רופא בחו"ל', s: 'קובעים תור, רופאה, בית מרקחת ומלון', unit: 6, cur: '$', money: 100,
    st: [
      { t: 'קובעים תור', who: 'מזכירת המרפאה', he: 'בבוקר קמת עם כאב בטן. מתקשרים למרפאה.',
        v: { time: [['ten thirty', '10:30'], ['four fifteen', '16:15'], ['nine o\'clock', '9:00']] },
        q: [
          ['s', 'Good morning, City Clinic.', 'בוקר טוב, מרפאת העיר.', 'תגיד שאתה צריך תור לרופא.', ["I'd like an appointment, please.", 'I need an appointment, please.', 'I need to see a doctor.', 'I want to make an appointment.']],
          ['s', "What's the problem?", 'מה הבעיה?', 'תגיד שכואבת לך הבטן.', ['My stomach hurts.', 'I have a stomachache.', 'I have a stomach ache.']],
          ['h', 'The doctor can see you today at {time}.', 'הרופא יכול לראות אותך היום ב-{time}.', 'באיזו שעה התור?', 'time'],
          ['s', 'Is that OK?', 'זה בסדר?', 'תגיד: כן, מצוין. תודה.', ['Yes, great. Thank you.', 'Yes, perfect, thank you.', 'Yes, thank you.']]
        ] },
      { t: 'אצל הרופאה', who: 'רופאה', he: 'הגעת למרפאה, ונכנסת לרופאה.',
        v: { times: [['three times a day', '3 פעמים ביום'], ['twice a day', 'פעמיים ביום'], ['once a day', 'פעם ביום']] },
        q: [
          ['s', 'Hello. How can I help you?', 'שלום. איך אפשר לעזור?', 'תגיד שכואבת לך הבטן, וזה התחיל אתמול.', ['My stomach hurts. It started yesterday.', 'My stomach hurts, it started yesterday.', 'My stomach started hurting yesterday.']],
          ['s', 'Do you have a fever?', 'יש לך חום?', 'תגיד: לא, אין לי חום.', ["No, I don't have a fever.", 'No, I do not have a fever.', 'No fever.']],
          ['s', 'Did you eat anything strange?', 'אכלת משהו מוזר?', 'תגיד שאכלת אוכל רחוב אתמול.', ['I ate street food yesterday.', 'Yesterday I ate street food.', 'I ate some street food yesterday.']],
          ['h', 'Take this medicine {times}.', 'קח את התרופה הזאת {times}.', 'כמה פעמים לקחת את התרופה?', 'times'],
          ['s', '', '', 'תשאל: אני צריך לחזור?', ['Do I need to come back?', 'Should I come back?', 'Do I have to come back?']]
        ] },
      { t: 'בית מרקחת', who: 'רוקח', he: 'עם המרשם הולכים לבית המרקחת.',
        v: { food: [['before you eat', 'לפני האוכל'], ['after you eat', 'אחרי האוכל'], ['with food', 'עם האוכל']], price: [['twelve dollars', '12 דולר', 12], ['nine dollars', '9 דולר', 9], ['fifteen dollars', '15 דולר', 15]] },
        q: [
          ['s', 'Hi. Do you have a prescription?', 'היי. יש לך מרשם?', 'תגיד: כן, הנה.', ['Yes, here it is.', 'Yes, here you are.', 'Yes, here.']],
          ['h', 'Take one pill {food}.', 'קח כדור אחד {food}.', 'מתי לקחת את הכדור?', 'food'],
          ['p', "That's {price}.", 'זה {price}.', 'כמה זה עולה?', 'price'],
          ['s', '', '', 'תשאל אם יש לו גם משהו לכאב ראש.', ['Do you have something for a headache?', 'Do you also have something for a headache?', 'I need something for a headache.']]
        ] },
      { t: 'במלון', who: 'הקבלה במלון', he: 'חזרת למלון, ואתה עדיין לא מרגיש טוב. מתקשרים לקבלה.',
        v: { min: [['five minutes', '5 דקות'], ['ten minutes', '10 דקות'], ['fifteen minutes', '15 דקות']] },
        q: [
          ['s', 'Front desk, how can I help?', 'קבלה, איך אפשר לעזור?', 'תגיד שאתה לא מרגיש טוב.', ["I don't feel well.", "I'm not feeling well.", 'I do not feel well.', 'I feel sick.']],
          ['s', 'Oh no. What do you need?', 'אוי לא. מה אתה צריך?', 'תבקש תה חם.', ['Can I have some hot tea, please?', 'Hot tea, please.', 'Can you bring me some hot tea?', "I'd like some hot tea, please."]],
          ['h', "Sure, it'll be there in {min}.", 'בטח, זה יגיע תוך {min}.', 'מתי התה יגיע?', 'min'],
          ['s', 'Feel better!', 'תרגיש טוב!', 'תגיד תודה רבה.', ['Thank you very much.', 'Thank you so much.', 'Thanks a lot.', 'Thank you.']]
        ] },
      { t: 'שיחה עם חבר', who: 'חבר בטלפון', he: 'קבעת לצאת הערב עם חבר. הוא מתקשר.',
        v: { day: [['on Thursday', 'ביום חמישי'], ['on Saturday', 'בשבת'], ['next week', 'בשבוע הבא']] },
        q: [
          ['s', 'Hey! Are we still meeting tonight?', 'היי! אנחנו עדיין נפגשים הערב?', 'תגיד: מצטער, אני חולה.', ["Sorry, I'm sick.", "I'm sorry, I'm sick.", "Sorry, I'm not feeling well."]],
          ['s', 'Oh no! What happened?', 'אוי לא! מה קרה?', 'תגיד שכואבת לך הבטן.', ['My stomach hurts.', 'I have a stomachache.', 'I have a stomach ache.']],
          ['h', "No problem. Let's meet {day}.", 'אין בעיה. ניפגש {day}.', 'מתי נפגשים במקום?', 'day'],
          ['s', '', '', 'תגיד: נשמע טוב, להתראות.', ['Sounds good, bye.', 'Sounds good, see you.', 'Sounds good, see you then.']]
        ] }
    ]
  },
  {
    k: 'car', t: 'טיול ברכב שכור', s: 'השכרת רכב, דלק, הולכים לאיבוד ופנצ׳ר', unit: 9, cur: '$', money: 300,
    st: [
      { t: 'השכרת רכב', who: 'פקיד בהשכרה', he: 'נחתת בקליפורניה. הולכים לשכור רכב.',
        v: { days: [['three days', '3 ימים'], ['five days', '5 ימים'], ['a week', 'שבוע']], price: [['ninety dollars', '90 דולר', 90], ['a hundred and twenty dollars', '120 דולר', 120], ['eighty dollars', '80 דולר', 80]], spot: [['twelve', '12'], ['twenty', '20'], ['eight', '8']] },
        q: [
          ['s', 'Hi, do you have a reservation?', 'היי, יש לך הזמנה?', 'תגיד: כן, על השם נתנאל.', ['Yes, under Netanel.', 'Yes, my name is Netanel.', 'Yes, the name is Netanel.']],
          ['s', 'For how many days?', 'לכמה ימים?', 'תגיד: ל{days}.', ['For {days}.', '{days}.']],
          ['p', "That's {price} in total.", 'זה {price} בסך הכל.', 'כמה עולה ההשכרה?', 'price'],
          ['s', 'Do you want insurance?', 'אתה רוצה ביטוח?', 'תגיד: כן, ביטוח מלא, בבקשה.', ['Yes, full insurance, please.', 'Full insurance, please.', 'Yes, please. Full insurance.']],
          ['h', 'The car is in parking spot {spot}.', 'הרכב בחניה מספר {spot}.', 'באיזו חניה הרכב?', 'spot']
        ] },
      { t: 'תחנת דלק', who: 'עובד בתחנה', he: 'אחרי שעה של נסיעה, עוצרים לתדלק.',
        v: { pump: [['pump number four', 'משאבה 4'], ['pump number six', 'משאבה 6'], ['pump number one', 'משאבה 1']], price: [['fifty dollars', '50 דולר', 50], ['forty-five dollars', '45 דולר', 45], ['sixty dollars', '60 דולר', 60]] },
        q: [
          ['s', '', '', 'תשאל איפה משלמים.', ['Where can I pay?', 'Where do I pay?', 'Excuse me, where can I pay?']],
          ['h', 'Inside, at the counter. You are at {pump}, right?', 'בפנים, בדלפק. אתה ב{pump}, נכון?', 'באיזו משאבה אתה?', 'pump'],
          ['p', "That's {price}.", 'זה {price}.', 'כמה עלה הדלק?', 'price'],
          ['s', '', '', 'תשאל איפה השירותים.', ['Where is the bathroom?', "Where's the bathroom?", 'Where is the restroom?', 'Where is the toilet?']]
        ] },
      { t: 'הלכנו לאיבוד', who: 'שוטר', he: 'ה-GPS הפסיק לעבוד, ואתה לא יודע איפה אתה. עוצרים ליד שוטר.',
        v: { way: [['Take the second exit', 'לצאת ביציאה השנייה'], ['Turn left at the lights', 'לפנות שמאלה ברמזור'], ['Go straight for two miles', 'לנסוע ישר שני מייל']] },
        q: [
          ['s', '', '', 'תגיד: סליחה, הלכתי לאיבוד.', ["Excuse me, I'm lost.", 'Excuse me, I am lost.', "Sorry, I'm lost."]],
          ['s', 'Where are you going?', 'לאן אתה נוסע?', 'תגיד שאתה נוסע לחוף.', ["I'm going to the beach.", 'To the beach.', 'I want to go to the beach.']],
          ['h', 'OK. {way}.', 'בסדר. צריך {way}.', 'מה צריך לעשות?', 'way'],
          ['s', '', '', 'תבקש שיגיד את זה שוב, לאט.', ['Can you say that again slowly?', 'Can you repeat that slowly, please?', 'Can you speak more slowly, please?']]
        ] },
      { t: 'פנצ׳ר', who: 'שירותי דרך', he: 'בדרך לחוף, פנצ׳ר בגלגל. מתקשרים לשירותי הדרך.',
        v: { time: [['in thirty minutes', 'בעוד חצי שעה'], ['in an hour', 'בעוד שעה'], ['in twenty minutes', 'בעוד 20 דקות']], price: [['eighty dollars', '80 דולר', 80], ['sixty dollars', '60 דולר', 60], ['seventy dollars', '70 דולר', 70]] },
        q: [
          ['s', 'Road service, what happened?', 'שירותי דרך, מה קרה?', 'תגיד שיש לך פנצ׳ר.', ['I have a flat tire.', 'I got a flat tire.', 'My tire is flat.']],
          ['s', 'Where are you?', 'איפה אתה?', 'תגיד שאתה ליד תחנת הדלק.', ["I'm near the gas station.", 'Near the gas station.', "I'm next to the gas station."]],
          ['h', "We'll be there {time}.", 'נגיע {time}.', 'מתי הם יגיעו?', 'time'],
          ['p', "All done. That's {price}.", 'סיימנו. זה {price}.', 'כמה זה עלה?', 'price']
        ] },
      { t: 'מחזירים את הרכב', who: 'פקידה בהשכרה', he: 'הטיול נגמר. מחזירים את הרכב.',
        v: {},
        q: [
          ['s', 'Hi! How was the car?', 'היי! איך היה הרכב?', 'תגיד שהיה מעולה, אבל היה פנצ׳ר.', ['It was great, but I had a flat tire.', 'It was great, but we had a flat tire.', 'Great, but I had a flat tire.']],
          ['s', 'Oh, sorry about that! Did you fill the tank?', 'אוי, מצטערת! מילאת את המיכל?', 'תגיד: כן, המיכל מלא.', ["Yes, it's full.", 'Yes, the tank is full.', 'Yes, it is full.']],
          ['s', 'Great. Here is your receipt. Have a safe flight!', 'מעולה. הנה הקבלה. טיסה בטוחה!', 'תגיד תודה, ושיהיה לה יום טוב.', ['Thank you, have a nice day.', 'Thanks, have a good day.', 'Thank you, have a great day.']]
        ] }
    ]
  },
  {
    k: 'family', t: 'סוף שבוע אצל משפחה אמריקאית', s: 'מכירים, ארוחת ערב, הילדים ותוכניות', unit: 13, cur: '$', money: 50,
    st: [
      { t: 'מגיעים', who: 'מייק, החבר האמריקאי', he: 'מייק, חבר מהעבודה, הזמין אותך לסוף שבוע אצלו בבית.',
        v: {},
        q: [
          ['s', 'Hey! Welcome! How was your flight?', 'היי! ברוך הבא! איך הייתה הטיסה?', 'תגיד שהיא הייתה ארוכה, אבל טובה.', ['It was long, but good.', 'Long, but good.', 'It was long but it was good.']],
          ['s', 'This is my wife, Emma.', 'זאת אשתי, אמה.', 'תגיד לה: נעים מאוד להכיר.', ['Nice to meet you.', 'Nice to meet you, Emma.', 'Very nice to meet you.']],
          ['s', 'Come in! Can I get you something to drink?', 'תיכנס! להביא לך משהו לשתות?', 'תבקש כוס מים.', ['A glass of water, please.', 'Water, please.', 'Just water, please.', 'Can I have a glass of water?']]
        ] },
      { t: 'ארוחת ערב', who: 'אמה', he: 'כולם יושבים לארוחת ערב.',
        v: { food: [['lasagna', 'לזניה'], ['roast chicken', 'עוף בתנור'], ['steak', 'סטייק']] },
        q: [
          ['h', 'Dinner is ready! I made {food}.', 'ארוחת הערב מוכנה! הכנתי {food}.', 'מה היא הכינה?', 'food'],
          ['s', 'Do you like it?', 'אתה אוהב?', 'תגיד שזה טעים מאוד.', ["It's delicious.", "It's really good.", 'It is very good.']],
          ['s', 'Would you like some more?', 'תרצה עוד?', 'תגיד: כן, בבקשה, רק קצת.', ['Yes, please, just a little.', 'Just a little, please.', 'Yes please, just a little.']],
          ['s', 'So, tell us about your family.', 'אז ספר לנו על המשפחה שלך.', 'תגיד שאתה נשוי, ויש לך ילדים.', ["I'm married, and I have kids.", 'I am married and I have children.', "I'm married with kids."]]
        ] },
      { t: 'הילדים', who: 'ג׳ק, הבן של מייק', he: 'ג׳ק, הבן של מייק, בן 8, סקרן מאוד.',
        v: {},
        q: [
          ['s', 'What do you do?', 'במה אתה עובד?', 'תגיד שאתה חשמלאי.', ["I'm an electrician.", 'I am an electrician.', 'I work as an electrician.']],
          ['s', 'Cool! Do you like your job?', 'מגניב! אתה אוהב את העבודה שלך?', 'תגיד: כן, מאוד.', ['Yes, very much.', 'Yes, I love it.', 'Yes, I really like it.']],
          ['s', 'Do you want to play a game with me?', 'רוצה לשחק איתי משחק?', 'תגיד: בטח! איזה משחק?', ['Sure! What game?', 'Sure, which game?', 'Of course! What game?']]
        ] },
      { t: 'התוכניות למחר', who: 'מייק', he: 'אחרי הארוחה, מדברים על מחר.',
        v: { plan: [['go to the lake', 'לנסוע לאגם'], ['watch a baseball game', 'לראות משחק בייסבול'], ['have a barbecue', 'לעשות על האש']], time: [['at nine', 'בתשע'], ['at ten', 'בעשר'], ['at eight', 'בשמונה']] },
        q: [
          ['h', "Tomorrow we're gonna {plan}.", 'מחר אנחנו הולכים {plan}.', 'מה התוכנית למחר?', 'plan'],
          ['h', "Let's leave {time}.", 'בוא נצא {time}.', 'מתי יוצאים?', 'time'],
          ['s', 'Sounds good?', 'נשמע טוב?', 'תגיד: נשמע מעולה!', ['Sounds great!', 'Sounds good!', 'That sounds great.']],
          ['s', 'Good night! Sleep well.', 'לילה טוב! תישן טוב.', 'תגיד: לילה טוב, תודה על הכל.', ['Good night, thank you for everything.', 'Good night, thanks for everything.']]
        ] },
      { t: 'נפרדים', who: 'מייק ואמה', he: 'סוף השבוע נגמר. נפרדים.',
        v: {},
        q: [
          ['s', 'We had so much fun with you!', 'היה לנו כל כך כיף איתך!', 'תגיד שגם לך היה כיף.', ['I had a great time too.', 'Me too!', 'I had fun too.']],
          ['s', 'You have to come back next year!', 'אתה חייב לחזור בשנה הבאה!', 'תזמין אותם לבקר אותך בישראל.', ['You have to visit me in Israel.', 'Come visit me in Israel!', 'You should come to Israel.']],
          ['s', 'We will! Have a safe trip.', 'נבוא! נסיעה טובה.', 'תגיד: תודה, להתראות.', ['Thank you, bye.', 'Thanks, see you.', 'Thank you, goodbye.']]
        ] }
    ]
  },
  {
    k: 'neighbor', t: 'השכן צריך חשמלאי', s: 'שכן חדש דובר אנגלית, תקלה בחשמל, ותיקון', unit: 18, cur: '$', money: 20,
    st: [
      { t: 'דפיקה בדלת', who: 'ג׳ון, השכן החדש', he: 'ערב רגיל בבית. מישהו דופק בדלת.',
        v: {},
        q: [
          ['s', "Hi! Sorry to bother you. I'm your new neighbor, John.", 'היי! סליחה שאני מפריע. אני השכן החדש שלך, ג׳ון.', 'תגיד: נעים להכיר, אני נתנאל.', ["Nice to meet you, I'm Netanel.", 'Nice to meet you, my name is Netanel.']],
          ['s', 'I have a problem. The lights in my kitchen went out.', 'יש לי בעיה. האורות במטבח שלי כבו.', 'תגיד: אין בעיה, אני חשמלאי.', ["No problem, I'm an electrician.", 'No problem. I am an electrician.', "Don't worry, I'm an electrician."]],
          ['s', 'Really? Can you take a look?', 'באמת? אתה יכול להעיף מבט?', 'תגיד: בטח, בוא נלך.', ["Sure, let's go.", "Of course, let's go."]]
        ] },
      { t: 'בודקים', who: 'ג׳ון', he: 'אתם במטבח של ג׳ון.',
        v: { when: [['this morning', 'הבוקר'], ['last night', 'אתמול בלילה'], ['an hour ago', 'לפני שעה']] },
        q: [
          ['s', '', '', 'תשאל: מתי זה התחיל?', ['When did it start?', 'When did this start?', 'When did it happen?']],
          ['h', 'It started {when}.', 'זה התחיל {when}.', 'מתי זה התחיל?', 'when'],
          ['s', '', '', 'תשאל איפה לוח החשמל.', ['Where is the electrical panel?', 'Where is the breaker box?', 'Where is the panel?']],
          ['s', "It's in the hallway.", 'הוא במסדרון.', 'תגיד: מצאתי את הבעיה, המפסק נפל.', ['I found the problem. The breaker tripped.', 'I found the problem, the breaker tripped.', 'The breaker tripped.']]
        ] },
      { t: 'מסבירים', who: 'ג׳ון', he: 'ג׳ון רוצה להבין מה קרה.',
        v: {},
        q: [
          ['s', 'Is it dangerous?', 'זה מסוכן?', 'תגיד: לא, אבל צריך להחליף שקע אחד.', ['No, but I need to replace one outlet.', 'No, but we need to replace one outlet.', 'No. But one outlet needs to be replaced.']],
          ['s', 'How much will it cost?', 'כמה זה יעלה?', 'תגיד: בשבילך, רק החלק.', ['For you, just the part.', 'For you, only the part.', 'Just the part, for you.']],
          ['s', "You're the best! When can you do it?", 'אתה הכי טוב! מתי תוכל לעשות את זה?', 'תגיד: מחר בבוקר.', ['Tomorrow morning.', 'I can do it tomorrow morning.', 'Tomorrow morning is good.']]
        ] },
      { t: 'למחרת', who: 'ג׳ון', he: 'בוקר. אתה מגיע עם שקע חדש.',
        v: { time: [['at eight', 'בשמונה'], ['at nine', 'בתשע'], ['at seven thirty', 'בשבע וחצי']] },
        q: [
          ['h', "Good morning! I'll be home until {time}.", 'בוקר טוב! אני אהיה בבית עד {time}.', 'עד מתי ג׳ון בבית?', 'time'],
          ['s', '', '', 'תגיד שסיימת, והכל עובד.', ["I'm done. Everything works.", 'I finished. Everything works.', 'All done, everything is working.']],
          ['s', 'Thank you so much! Can I pay you something?', 'תודה רבה! אפשר לשלם לך משהו?', 'תגיד: לא צריך, אנחנו שכנים.', ["No need, we're neighbors.", 'No need. We are neighbors.', "It's okay, we're neighbors."]]
        ] },
      { t: 'הזמנה', who: 'ג׳ון', he: 'ג׳ון רוצה להגיד תודה.',
        v: { day: [['on Friday', 'ביום שישי'], ['on Sunday', 'ביום ראשון'], ['tomorrow night', 'מחר בערב']] },
        q: [
          ['h', 'Then come for dinner {day}!', 'אז בוא לארוחת ערב {day}!', 'מתי הארוחה?', 'day'],
          ['s', '', '', 'תגיד: בשמחה, אני אביא את אשתי.', ["With pleasure, I'll bring my wife.", "I'd love to. I'll bring my wife.", "Great, I'll bring my wife."]],
          ['s', 'Perfect. See you then!', 'מושלם. נתראה!', 'תגיד: נתראה!', ['See you!', 'See you then!', 'See you soon!']]
        ] }
    ]
  }
];
