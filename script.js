/* ==========================================================
   VithoTech — script.js
   No libraries. English text lives in the HTML (good for SEO);
   Marathi and Hindi are swapped in from the dictionaries below.
   ========================================================== */
(function () {
  'use strict';

  const WHATSAPP = '917447769553';
  const EMAIL = 'vithotech@gmail.com';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------------- Translations ---------------- */
  const META = {
    en: { title: 'VithoTech | Custom Software, ERP, Websites & Apps in Pune',
          desc: 'VithoTech builds custom business software, ERP, billing and inventory systems, websites, mobile apps and AI tools for businesses in Pune and across Maharashtra. Available in Marathi, Hindi and English.' },
    mr: { title: 'VithoTech | पुण्यातील कस्टम सॉफ्टवेअर, ERP, वेबसाइट्स व अ‍ॅप्स',
          desc: 'VithoTech पुणे व महाराष्ट्रातील व्यवसायांसाठी कस्टम सॉफ्टवेअर, ERP, बिलिंग व इन्व्हेंटरी सिस्टम, वेबसाइट्स, मोबाइल अ‍ॅप्स आणि AI टूल्स बनवते. मराठी, हिंदी व इंग्रजीत.' },
    hi: { title: 'VithoTech | पुणे में कस्टम सॉफ्टवेयर, ERP, वेबसाइट और ऐप्स',
          desc: 'VithoTech पुणे और महाराष्ट्र के बिज़नेस के लिए कस्टम सॉफ्टवेयर, ERP, बिलिंग और इन्वेंटरी सिस्टम, वेबसाइट, मोबाइल ऐप्स और AI टूल्स बनाता है। मराठी, हिंदी और अंग्रेज़ी में।' }
  };

  const T = {
    mr: {
      'skip': 'मुख्य मजकुराकडे जा',
      'nav.software': 'व्यवसाय सॉफ्टवेअर', 'nav.projects': 'प्रकल्प', 'nav.services': 'सेवा', 'nav.process': 'कार्यपद्धती', 'nav.faq': 'प्रश्नोत्तरे', 'nav.cta': 'मोफत कोटेशन मिळवा',
      'theme.label': 'थीम', 'th.ink': 'इंक', 'th.day': 'डेलाइट', 'th.peacock': 'मोरपंखी', 'th.lotus': 'कमळ',
      'hero.badge': 'पुणे, महाराष्ट्रातून नवीन प्रकल्प स्वीकारत आहोत',
      'hero.title': 'तुमचा व्यवसाय जसा चालतो, तसेच बनवलेले सॉफ्टवेअर.',
      'hero.sub': 'VithoTech महाराष्ट्रातील व्यवसायांसाठी ERP, बिलिंग व इन्व्हेंटरी सिस्टम, मोबाइल अ‍ॅप्स आणि AI टूल्स बनवते. तुमचे काम कसे चालते ते सांगा, आम्ही त्यानुसार सॉफ्टवेअर बनवू.',
      'hero.cta1': 'मोफत कोटेशन मिळवा', 'hero.cta2': 'आमचे प्रकल्प पहा',
      'hero.f1': 'मराठी, हिंदी व इंग्रजी इंटरफेस', 'hero.f2': 'GST-तयार बिलिंग', 'hero.f3': 'तुमचा डेटा, तुमचा सर्व्हर', 'hero.f4': 'लॉन्चनंतरही सपोर्ट',
      'dash.title': 'आजचा आढावा', 'dash.m1': 'डॅशबोर्ड', 'dash.m2': 'ऑर्डर्स', 'dash.m3': 'इन्व्हेंटरी', 'dash.m4': 'बिलिंग', 'dash.m5': 'कर्मचारी', 'dash.m6': 'अहवाल',
      'dash.sales': 'आजची विक्री', 'dash.orders': 'प्रलंबित ऑर्डर्स', 'dash.stock': 'कमी स्टॉक', 'dash.chart': 'या आठवड्याची विक्री', 'dash.recent': 'अलीकडील इनव्हॉइस',
      'dash.today': 'आज 5', 'dash.items': 'वस्तू', 'dash.paid': 'भरले', 'dash.pending': 'बाकी', 'dash.toast': 'इनव्हॉइस #1042 WhatsApp वर पाठवले', 'dash.toast2': '₹12,480 मिळाले',
      'strip.label': 'या व्यवसायांसाठी बनवलेले',
      'ind.1': 'रोपवाटिका व शेती', 'ind.2': 'उत्पादन उद्योग', 'ind.3': 'किरकोळ व घाऊक', 'ind.4': 'शाळा व क्लासेस', 'ind.5': 'दवाखाने', 'ind.6': 'रेस्टॉरंट्स', 'ind.7': 'मीडिया व OTT',
      'sw.title': 'तुमच्या व्यवसायासाठीच बनवलेले सॉफ्टवेअर',
      'sw.sub': 'रेडीमेड सॉफ्टवेअरसाठी तुम्हाला कामाची पद्धत बदलावी लागते. कस्टम सॉफ्टवेअर तुमची पद्धत, तुमची भाषा आणि तुमची कागदपत्रे यांनुसार चालते. आम्ही सहसा काय बनवतो ते पाहण्यासाठी उद्योग निवडा.',
      'sw.modules': 'नेहमीचे मॉड्यूल्स', 'sw.cta': 'तुमच्या सॉफ्टवेअरबद्दल बोलूया',
      'why.1t': 'तुमच्या पद्धतीनुसार', 'why.1d': 'कधीही न वापरल्या जाणाऱ्या १०० फीचर्ससाठी पैसे नाहीत, आणि हवे असलेले फीचर गायब नाही.',
      'why.2t': 'तुमच्या भाषेत', 'why.2d': 'स्क्रीन, इनव्हॉइस आणि SMS मराठी, हिंदी किंवा इंग्रजीत, तुमच्या कर्मचाऱ्यांना जे सोपे वाटेल ते.',
      'why.3t': 'मालकी तुमची', 'why.3d': 'सोर्स कोड आणि डेटा तुमच्याकडेच. दरवर्षी वाढणारे प्रति-युजर लायसन्स नाही.',
      'pr.title': 'आम्ही बनवलेले प्रकल्प', 'pr.sub': 'खऱ्या व्यवसायांमध्ये चालणाऱ्या खऱ्या सिस्टम्स, रोपवाटिका ERP पासून व्हिडिओ स्ट्रीमिंग प्लॅटफॉर्मपर्यंत.',
      'pr.f.all': 'सर्व', 'pr.f.erp': 'ERP व व्यवसाय', 'pr.f.media': 'मीडिया व OTT', 'pr.f.agri': 'ॲग्रीटेक', 'pr.f.hr': 'HR',
      'p1.cat': 'रोपवाटिका ERP', 'p1.title': 'Zeggo रोपवाटिका व्यवस्थापन ERP',
      'p1.desc': 'रोपवाटिकेसाठी एकच सिस्टम: अनेक ग्रीनहाऊसमधील स्टॉक, घाऊक व किरकोळ ऑर्डर्स, GST बिलिंग, कर्मचारी शिफ्ट आणि डिलिव्हरी. कर्मचारी काउंटरवर मराठीत वापरतात; मालक मोबाइलवर अहवाल पाहतात.',
      'p1.l1': 'जात, आकार व ठिकाणानुसार रोपांचा साठा', 'p1.l2': 'WhatsApp वर शेअर होणारी GST इनव्हॉइस', 'p1.l3': 'ग्रीनहाऊस तापमान व आर्द्रता नोंदी', 'p1.l4': 'कर्मचाऱ्यांसाठी भूमिकेनुसार प्रवेश',
      'p2.cat': 'OTT प्लॅटफॉर्म', 'p2.title': 'OTT व्हिडिओ स्ट्रीमिंग प्लॅटफॉर्म',
      'p2.desc': 'वेब व मोबाइल अ‍ॅप्ससह सबस्क्रिप्शन स्ट्रीमिंग प्लॅटफॉर्म: इंटरनेट स्पीडनुसार व्हिडिओ, प्लॅन्स व पेमेंट, पाहण्याचा इतिहास आणि कंटेंट अपलोडसाठी ॲडमिन पॅनल.',
      'p2.l1': 'ॲडॅप्टिव्ह HLS स्ट्रीमिंग', 'p2.l2': 'Razorpay सह सबस्क्रिप्शन प्लॅन्स', 'p2.l3': 'पुढे पाहणे व वॉचलिस्ट', 'p2.l4': 'कंटेंट व युजर ॲडमिन पॅनल',
      'p3.cat': 'ॲग्रीटेक', 'p3.title': 'फार्म इन्व्हेंटरी सिस्टम', 'p3.desc': 'बियाणे, खते, उपकरणे आणि उत्पादनाचा हिशोब, कमी स्टॉकच्या सूचनांसह.',
      'p4.cat': 'व्यवसाय सॉफ्टवेअर', 'p4.title': 'ऑर्डर व्यवस्थापन प्लॅटफॉर्म', 'p4.desc': 'फोन, WhatsApp व वेबवरून येणाऱ्या ऑर्डर्स एकाच रांगेत, डिस्पॅच व इनव्हॉइसपर्यंत.',
      'p5.cat': 'ॲग्रीटेक व IoT', 'p5.title': 'QR रोप ट्रॅकिंग', 'p5.desc': 'रोपाचा QR टॅग स्कॅन करा आणि पूर्ण इतिहास पहा: लागवड, पाणी, उपचार आणि विक्री.',
      'p6.cat': 'HR', 'p6.title': 'कर्मचारी हजेरी व पगार', 'p6.desc': 'फेस रेकग्निशन चेक-इन, फील्ड स्टाफसाठी GPS जिओ-फेन्स, रजा आणि आपोआप पगार हिशोब.',
      'pr.more': 'याशिवाय बनवलेले: शाळा व्यवस्थापन, दवाखाना अपॉइंटमेंट, रिअल-इस्टेट CRM आणि ई-लर्निंग पोर्टल्स.',
      'sv.title': 'आम्ही काय करतो', 'sv.sub': 'मोफत कॉलनंतर निश्चित कोटेशन. खालील किंमती सुरुवातीच्या आहेत; अंतिम कोटेशन फीचर्सवर अवलंबून असते.',
      'sv1.t': 'कस्टम व्यवसाय सॉफ्टवेअर (ERP, CRM, बिलिंग)', 'sv1.d': 'तुमच्या कामाच्या पद्धतीनुसार, अहवाल, भूमिका व GST सह.', 'sv1.p': 'कस्टम कोटेशन',
      'sv2.t': 'वेबसाइट्स व वेब अ‍ॅप्स', 'sv2.d': 'जलद, मोबाइल-फ्रेंडली आणि Google वर सहज सापडणाऱ्या.', 'sv2.p': '₹15,000 पासून',
      'sv3.t': 'मोबाइल अ‍ॅप्स (Android व iOS)', 'sv3.d': 'एकाच कोडबेसमधून दोन्ही प्लॅटफॉर्म, Play Store व App Store वर प्रकाशनासह.', 'sv3.p': '₹25,000 पासून',
      'sv4.t': 'AI इंटिग्रेशन', 'sv4.d': 'चॅटबॉट्स, कागदपत्रांतून माहिती काढणे आणि रोजच्या कामांचे ऑटोमेशन.', 'sv4.p': '₹20,000 पासून',
      'sv5.t': 'ई-कॉमर्स स्टोअर्स', 'sv5.d': 'Razorpay, स्टॉक आणि ऑर्डर व्यवस्थापनासह ऑनलाइन दुकान.', 'sv5.p': '₹18,000 पासून',
      'sv6.t': 'क्लाउड, होस्टिंग व DevOps', 'sv6.d': 'AWS, Azure किंवा DigitalOcean वर सुरक्षित सेटअप, बॅकअप आणि मॉनिटरिंग.', 'sv6.p': '₹12,000 पासून',
      'sv7.t': 'देखभाल व सपोर्ट', 'sv7.d': 'सुरक्षा अपडेट्स, बग फिक्स आणि नवीन फीचर्स, दरमहा.', 'sv7.p': '₹5,000/महिना पासून',
      'tech.label': 'आम्ही वापरतो ती टूल्स',
      'ps.title': 'प्रकल्प कसा चालतो', 'ps.sub': 'कोणतेही आश्चर्य नाही: सुरुवात करण्याआधीच तुम्हाला खर्च, वेळ आणि काय मिळणार हे माहीत असते.',
      'ps1.t': 'मोफत चर्चा कॉल', 'ps1.d': 'तुमचा व्यवसाय, सध्याची पद्धत आणि बजेट समजून घेण्यासाठी ३० मिनिटे.',
      'ps2.t': 'डिझाइन व कोटेशन', 'ps2.d': 'कोड लिहिण्याआधी क्लिक करता येणाऱ्या स्क्रीन्स आणि निश्चित कोटेशन.',
      'ps3.t': 'आठवड्या-आठवड्याने काम', 'ps3.d': 'दर आठवड्याला चालणारे सॉफ्टवेअर पहा आणि लगेच अभिप्राय द्या.',
      'ps4.t': 'लॉन्च व सपोर्ट', 'ps4.d': 'आम्ही डिप्लॉय करतो, तुमच्या कर्मचाऱ्यांना प्रशिक्षण देतो आणि ३ महिने मोफत सपोर्ट देतो.',
      'te.title': 'ग्राहक काय म्हणतात',
      't1': 'VithoTech ने आमची रोपवाटिका व्यवस्थापन सिस्टम फक्त ६ आठवड्यांत दिली. गुणवत्ता उत्कृष्ट होती आणि गरज पडेल तेव्हा ते WhatsApp वर उपलब्ध असायचे.',
      't2': 'त्यांनी बनवलेल्या हजेरी सिस्टममुळे दर महिन्याला १० तासांपेक्षा जास्त हाताचे काम वाचते. फील्ड स्टाफसाठीही फेस रेकग्निशन व्यवस्थित चालते.',
      't3': 'ऑर्डर प्लॅटफॉर्म नव्याने बनवल्यानंतर आमची ऑनलाइन विक्री ४०% वाढली. चेकआउट सोपे आहे आणि ॲडमिन डॅशबोर्ड आम्हाला हवा तसाच आहे.',
      't1.r': 'मालक, Green Roots Nursery, पुणे', 't2.r': 'HR व्यवस्थापक, AgriCorp India', 't3.r': 'संस्थापक, FreshFarm Exports',
      'faq.title': 'नेहमीचे प्रश्न',
      'q1': 'कस्टम सॉफ्टवेअरला किती खर्च येतो?', 'a1': 'छोटी टूल्स साधारण ₹15,000 पासून सुरू होतात; पूर्ण ERP चा खर्च मॉड्यूल्स आणि युजर्सच्या संख्येवर अवलंबून असतो. मोफत कॉलनंतर आम्ही निश्चित कोटेशन देतो, त्यामुळे नंतर कोणतेही आश्चर्य नाही.',
      'q2': 'किती वेळ लागतो?', 'a2': 'वेबसाइटसाठी १-२ आठवडे. व्यवसाय सिस्टमसाठी साधारण ४-१० आठवडे, दर आठवड्याला चालणाऱ्या टप्प्यांत.',
      'q3': 'सॉफ्टवेअर मराठी किंवा हिंदीत असू शकते का?', 'a3': 'हो. आम्ही इंटरफेस, इनव्हॉइस आणि मेसेजेस मराठी, हिंदी व इंग्रजीत बनवतो, आणि कर्मचारी स्वतः भाषा बदलू शकतात.',
      'q4': 'कोड आणि डेटाची मालकी कोणाची?', 'a4': 'तुमची. आम्ही सोर्स कोड तुमच्याकडे सुपूर्द करतो आणि तुमचा डेटा तुमच्या स्वतःच्या सर्व्हर किंवा क्लाउड अकाउंटवर राहतो.',
      'q5': 'तुम्ही पुण्याबाहेरील व्यवसायांसोबत काम करता का?', 'a5': 'हो. आम्ही पुण्यात आहोत आणि कॉल, WhatsApp व स्क्रीन शेअरिंगद्वारे संपूर्ण महाराष्ट्र व भारतातील ग्राहकांसोबत काम करतो.',
      'cta.title': 'तुमचा व्यवसाय अजूनही रजिस्टर आणि Excel शीट्सवर चालतो का?', 'cta.sub': 'चला, त्याचे असे सॉफ्टवेअर बनवूया जे तुमच्या टीमला वापरायला आवडेल.', 'cta.btn': 'मोफत कॉल बुक करा',
      'ct.title': 'तुम्हाला काय बनवायचे आहे ते सांगा', 'ct.sub': 'थोडी माहिती भरा, आणि फॉर्म तुमचा मेसेज तयार करून WhatsApp उघडेल. आम्ही सहसा काही तासांत उत्तर देतो.',
      'ct.call': 'कॉल', 'ct.email': 'ईमेल', 'ct.wa': 'WhatsApp', 'ct.loc': 'ठिकाण', 'ct.locv': 'पुणे, महाराष्ट्र, भारत',
      'f.name': 'तुमचे नाव', 'f.phone': 'फोन नंबर', 'f.email': 'ईमेल (ऐच्छिक)', 'f.business': 'व्यवसायाचे नाव', 'f.service': 'तुम्हाला काय हवे आहे?', 'f.budget': 'बजेट',
      'f.msg': 'तुमच्या प्रकल्पाबद्दल', 'f.msg.ph': 'तुमचा व्यवसाय काय करतो, आणि सॉफ्टवेअरने कोणती कामे करावीत?',
      'opt.select': 'एक निवडा', 'opt.1': 'व्यवसाय सॉफ्टवेअर (ERP/CRM/बिलिंग)', 'opt.2': 'वेबसाइट', 'opt.3': 'मोबाइल अ‍ॅप', 'opt.4': 'AI इंटिग्रेशन', 'opt.5': 'ई-कॉमर्स स्टोअर', 'opt.6': 'OTT / स्ट्रीमिंग प्लॅटफॉर्म', 'opt.7': 'इतर',
      'b.1': '₹25,000 पेक्षा कमी', 'b.2': '₹25,000 – ₹1,00,000', 'b.3': '₹1,00,000 – ₹3,00,000', 'b.4': '₹3,00,000 पेक्षा जास्त', 'b.5': 'अजून ठरवले नाही',
      'f.send': 'WhatsApp वर पाठवा', 'f.mail': 'त्याऐवजी ईमेलने पाठवा',
      'f.err': 'कृपया तुमचे नाव, फोन नंबर आणि प्रकल्पाबद्दल थोडक्यात माहिती भरा.', 'f.ok': 'तुमच्या मेसेजसह WhatsApp उघडले आहे. आमच्यापर्यंत पोहोचण्यासाठी Send दाबा.',
      'ft.tag': 'पुणे व संपूर्ण भारतातील व्यवसायांसाठी कस्टम सॉफ्टवेअर, वेबसाइट्स, मोबाइल अ‍ॅप्स आणि AI.', 'ft.company': 'कंपनी', 'ft.contact': 'संपर्क', 'ft.rights': 'सर्व हक्क राखीव.', 'ft.made': 'पुण्यात बनवले'
    },

    hi: {
      'skip': 'मुख्य सामग्री पर जाएं',
      'nav.software': 'बिज़नेस सॉफ्टवेयर', 'nav.projects': 'प्रोजेक्ट्स', 'nav.services': 'सेवाएं', 'nav.process': 'प्रक्रिया', 'nav.faq': 'सवाल-जवाब', 'nav.cta': 'मुफ़्त कोटेशन पाएं',
      'theme.label': 'थीम', 'th.ink': 'इंक', 'th.day': 'डेलाइट', 'th.peacock': 'मोरपंखी', 'th.lotus': 'कमल',
      'hero.badge': 'पुणे, महाराष्ट्र से नए प्रोजेक्ट्स ले रहे हैं',
      'hero.title': 'आपका बिज़नेस जैसे चलता है, वैसे ही बना सॉफ्टवेयर।',
      'hero.sub': 'VithoTech महाराष्ट्र के बिज़नेस के लिए ERP, बिलिंग और इन्वेंटरी सिस्टम, मोबाइल ऐप्स और AI टूल्स बनाता है। आप बताइए आपका काम कैसे चलता है, हम उसी के हिसाब से सॉफ्टवेयर बनाएंगे।',
      'hero.cta1': 'मुफ़्त कोटेशन पाएं', 'hero.cta2': 'हमारे प्रोजेक्ट्स देखें',
      'hero.f1': 'मराठी, हिंदी और अंग्रेज़ी इंटरफ़ेस', 'hero.f2': 'GST-तैयार बिलिंग', 'hero.f3': 'आपका डेटा, आपका सर्वर', 'hero.f4': 'लॉन्च के बाद भी सपोर्ट',
      'dash.title': 'आज का सारांश', 'dash.m1': 'डैशबोर्ड', 'dash.m2': 'ऑर्डर्स', 'dash.m3': 'इन्वेंटरी', 'dash.m4': 'बिलिंग', 'dash.m5': 'स्टाफ', 'dash.m6': 'रिपोर्ट्स',
      'dash.sales': 'आज की बिक्री', 'dash.orders': 'बाकी ऑर्डर्स', 'dash.stock': 'कम स्टॉक', 'dash.chart': 'इस हफ़्ते की बिक्री', 'dash.recent': 'हाल के इनवॉइस',
      'dash.today': 'आज 5', 'dash.items': 'आइटम', 'dash.paid': 'भुगतान हुआ', 'dash.pending': 'बाकी', 'dash.toast': 'इनवॉइस #1042 WhatsApp पर भेजा गया', 'dash.toast2': '₹12,480 प्राप्त हुए',
      'strip.label': 'इन बिज़नेस के लिए बनाया गया',
      'ind.1': 'नर्सरी और खेती', 'ind.2': 'मैन्युफैक्चरिंग', 'ind.3': 'रिटेल और होलसेल', 'ind.4': 'स्कूल और कोचिंग', 'ind.5': 'क्लिनिक', 'ind.6': 'रेस्टोरेंट', 'ind.7': 'मीडिया और OTT',
      'sw.title': 'आपके बिज़नेस के लिए ही बना सॉफ्टवेयर',
      'sw.sub': 'रेडीमेड सॉफ्टवेयर के लिए आपको अपना काम करने का तरीका बदलना पड़ता है। कस्टम सॉफ्टवेयर आपके तरीके, आपकी भाषा और आपके कागज़ात के हिसाब से चलता है। हम आमतौर पर क्या बनाते हैं, यह देखने के लिए उद्योग चुनें।',
      'sw.modules': 'आम मॉड्यूल्स', 'sw.cta': 'अपने सॉफ्टवेयर पर बात करें',
      'why.1t': 'आपके तरीके के मुताबिक', 'why.1d': 'कभी इस्तेमाल न होने वाले 100 फ़ीचर्स के पैसे नहीं, और ज़रूरी फ़ीचर गायब नहीं।',
      'why.2t': 'आपकी भाषा में', 'why.2d': 'स्क्रीन, इनवॉइस और SMS मराठी, हिंदी या अंग्रेज़ी में, जो आपके स्टाफ के लिए आसान हो।',
      'why.3t': 'मालिकाना हक़ आपका', 'why.3d': 'सोर्स कोड और डेटा आपके पास। हर साल बढ़ने वाला प्रति-यूज़र लाइसेंस नहीं।',
      'pr.title': 'हमारे बनाए प्रोजेक्ट्स', 'pr.sub': 'असली बिज़नेस में चल रहे असली सिस्टम, नर्सरी ERP से लेकर वीडियो स्ट्रीमिंग प्लेटफ़ॉर्म तक।',
      'pr.f.all': 'सभी', 'pr.f.erp': 'ERP और बिज़नेस', 'pr.f.media': 'मीडिया और OTT', 'pr.f.agri': 'एग्रीटेक', 'pr.f.hr': 'HR',
      'p1.cat': 'नर्सरी ERP', 'p1.title': 'Zeggo नर्सरी मैनेजमेंट ERP',
      'p1.desc': 'नर्सरी के लिए एक ही सिस्टम: कई ग्रीनहाउस का स्टॉक, थोक और खुदरा ऑर्डर, GST बिलिंग, स्टाफ शिफ्ट और डिलीवरी। स्टाफ काउंटर पर मराठी में इस्तेमाल करता है; मालिक मोबाइल पर रिपोर्ट देखते हैं।',
      'p1.l1': 'किस्म, आकार और जगह के अनुसार पौधों का स्टॉक', 'p1.l2': 'WhatsApp पर शेयर होने वाले GST इनवॉइस', 'p1.l3': 'ग्रीनहाउस तापमान और नमी रिकॉर्ड', 'p1.l4': 'स्टाफ के लिए भूमिका के अनुसार एक्सेस',
      'p2.cat': 'OTT प्लेटफ़ॉर्म', 'p2.title': 'OTT वीडियो स्ट्रीमिंग प्लेटफ़ॉर्म',
      'p2.desc': 'वेब और मोबाइल ऐप्स के साथ सब्सक्रिप्शन स्ट्रीमिंग प्लेटफ़ॉर्म: इंटरनेट स्पीड के अनुसार वीडियो, प्लान और पेमेंट, देखने का इतिहास और कंटेंट अपलोड के लिए एडमिन पैनल।',
      'p2.l1': 'एडैप्टिव HLS स्ट्रीमिंग', 'p2.l2': 'Razorpay के साथ सब्सक्रिप्शन प्लान', 'p2.l3': 'आगे देखें और वॉचलिस्ट', 'p2.l4': 'कंटेंट और यूज़र एडमिन पैनल',
      'p3.cat': 'एग्रीटेक', 'p3.title': 'फ़ार्म इन्वेंटरी सिस्टम', 'p3.desc': 'बीज, खाद, उपकरण और पैदावार का हिसाब, कम स्टॉक अलर्ट के साथ।',
      'p4.cat': 'बिज़नेस सॉफ्टवेयर', 'p4.title': 'ऑर्डर मैनेजमेंट प्लेटफ़ॉर्म', 'p4.desc': 'फ़ोन, WhatsApp और वेब से आने वाले ऑर्डर एक ही कतार में, डिस्पैच और इनवॉइस तक।',
      'p5.cat': 'एग्रीटेक और IoT', 'p5.title': 'QR पौधा ट्रैकिंग', 'p5.desc': 'पौधे का QR टैग स्कैन करें और पूरा इतिहास देखें: रोपाई, सिंचाई, उपचार और बिक्री।',
      'p6.cat': 'HR', 'p6.title': 'कर्मचारी उपस्थिति और पेरोल', 'p6.desc': 'फेस रिकग्निशन चेक-इन, फ़ील्ड स्टाफ के लिए GPS जियो-फ़ेंस, छुट्टियां और अपने आप वेतन गणना।',
      'pr.more': 'इसके अलावा बनाए: स्कूल मैनेजमेंट, क्लिनिक अपॉइंटमेंट, रियल-एस्टेट CRM और ई-लर्निंग पोर्टल।',
      'sv.title': 'हम क्या करते हैं', 'sv.sub': 'मुफ़्त कॉल के बाद तय कोटेशन। नीचे दी गई कीमतें शुरुआती हैं; अंतिम कोटेशन फ़ीचर्स पर निर्भर करता है।',
      'sv1.t': 'कस्टम बिज़नेस सॉफ्टवेयर (ERP, CRM, बिलिंग)', 'sv1.d': 'आपके काम के तरीके पर आधारित, रिपोर्ट्स, भूमिकाओं और GST के साथ।', 'sv1.p': 'कस्टम कोटेशन',
      'sv2.t': 'वेबसाइट और वेब ऐप्स', 'sv2.d': 'तेज़, मोबाइल-फ्रेंडली और Google पर आसानी से मिलने वाली।', 'sv2.p': '₹15,000 से शुरू',
      'sv3.t': 'मोबाइल ऐप्स (Android और iOS)', 'sv3.d': 'एक ही कोडबेस से दोनों प्लेटफ़ॉर्म, Play Store और App Store पर पब्लिशिंग के साथ।', 'sv3.p': '₹25,000 से शुरू',
      'sv4.t': 'AI इंटीग्रेशन', 'sv4.d': 'चैटबॉट, दस्तावेज़ों से जानकारी निकालना और रोज़मर्रा के कामों का ऑटोमेशन।', 'sv4.p': '₹20,000 से शुरू',
      'sv5.t': 'ई-कॉमर्स स्टोर', 'sv5.d': 'Razorpay, स्टॉक और ऑर्डर मैनेजमेंट के साथ ऑनलाइन दुकान।', 'sv5.p': '₹18,000 से शुरू',
      'sv6.t': 'क्लाउड, होस्टिंग और DevOps', 'sv6.d': 'AWS, Azure या DigitalOcean पर सुरक्षित सेटअप, बैकअप और मॉनिटरिंग।', 'sv6.p': '₹12,000 से शुरू',
      'sv7.t': 'मेंटेनेंस और सपोर्ट', 'sv7.d': 'सिक्योरिटी अपडेट, बग फ़िक्स और नए फ़ीचर्स, हर महीने।', 'sv7.p': '₹5,000/माह से शुरू',
      'tech.label': 'हम इन टूल्स के साथ काम करते हैं',
      'ps.title': 'प्रोजेक्ट कैसे चलता है', 'ps.sub': 'कोई सरप्राइज़ नहीं: शुरू करने से पहले ही आपको लागत, समय और क्या मिलेगा, सब पता होता है।',
      'ps1.t': 'मुफ़्त डिस्कवरी कॉल', 'ps1.d': 'आपका बिज़नेस, मौजूदा प्रक्रिया और बजट समझने के लिए 30 मिनट।',
      'ps2.t': 'डिज़ाइन और कोटेशन', 'ps2.d': 'कोड लिखने से पहले क्लिक करने लायक स्क्रीन और तय कोटेशन।',
      'ps3.t': 'हर हफ़्ते काम', 'ps3.d': 'हर हफ़्ते चलता हुआ सॉफ्टवेयर देखें और साथ-साथ फ़ीडबैक दें।',
      'ps4.t': 'लॉन्च और सपोर्ट', 'ps4.d': 'हम डिप्लॉय करते हैं, आपके स्टाफ को ट्रेनिंग देते हैं और 3 महीने मुफ़्त सपोर्ट देते हैं।',
      'te.title': 'क्लाइंट्स क्या कहते हैं',
      't1': 'VithoTech ने हमारा नर्सरी मैनेजमेंट सिस्टम सिर्फ़ 6 हफ़्तों में दे दिया। क्वालिटी शानदार थी और ज़रूरत पड़ने पर वे WhatsApp पर हमेशा उपलब्ध रहते थे।',
      't2': 'उनके बनाए अटेंडेंस सिस्टम से हर महीने 10 घंटे से ज़्यादा का हाथ का काम बचता है। फ़ील्ड स्टाफ के लिए भी फेस रिकग्निशन ठीक से चलता है।',
      't3': 'ऑर्डर प्लेटफ़ॉर्म दोबारा बनने के बाद हमारी ऑनलाइन बिक्री 40% बढ़ गई। चेकआउट आसान है और एडमिन डैशबोर्ड बिल्कुल वैसा है जैसा हमें चाहिए था।',
      't1.r': 'मालिक, Green Roots Nursery, पुणे', 't2.r': 'HR मैनेजर, AgriCorp India', 't3.r': 'संस्थापक, FreshFarm Exports',
      'faq.title': 'आम सवाल',
      'q1': 'कस्टम सॉफ्टवेयर में कितना खर्च आता है?', 'a1': 'छोटे टूल्स लगभग ₹15,000 से शुरू होते हैं; पूरे ERP का खर्च मॉड्यूल्स और यूज़र्स की संख्या पर निर्भर करता है। मुफ़्त कॉल के बाद हम तय कोटेशन देते हैं, ताकि बाद में कोई सरप्राइज़ न हो।',
      'q2': 'कितना समय लगता है?', 'a2': 'वेबसाइट में 1-2 हफ़्ते। बिज़नेस सिस्टम में आमतौर पर 4-10 हफ़्ते, हर हफ़्ते चलने वाले चरणों में।',
      'q3': 'क्या सॉफ्टवेयर मराठी या हिंदी में हो सकता है?', 'a3': 'हां। हम इंटरफ़ेस, इनवॉइस और मैसेज मराठी, हिंदी और अंग्रेज़ी में बनाते हैं, और स्टाफ ख़ुद भाषा बदल सकता है।',
      'q4': 'कोड और डेटा का मालिक कौन होता है?', 'a4': 'आप। हम सोर्स कोड आपको सौंपते हैं और आपका डेटा आपके अपने सर्वर या क्लाउड अकाउंट पर रहता है।',
      'q5': 'क्या आप पुणे के बाहर के बिज़नेस के साथ काम करते हैं?', 'a5': 'हां। हम पुणे में हैं और कॉल, WhatsApp और स्क्रीन शेयरिंग से पूरे महाराष्ट्र और भारत के क्लाइंट्स के साथ काम करते हैं।',
      'cta.title': 'क्या आपका बिज़नेस अब भी रजिस्टर और Excel शीट्स पर चलता है?', 'cta.sub': 'आइए, उसे ऐसे सॉफ्टवेयर में बदलें जिसे आपकी टीम इस्तेमाल करना पसंद करे।', 'cta.btn': 'मुफ़्त कॉल बुक करें',
      'ct.title': 'बताइए आप क्या बनाना चाहते हैं', 'ct.sub': 'थोड़ी जानकारी भरें, और फ़ॉर्म आपका मैसेज तैयार करके WhatsApp खोल देगा। हम आमतौर पर कुछ घंटों में जवाब देते हैं।',
      'ct.call': 'कॉल', 'ct.email': 'ईमेल', 'ct.wa': 'WhatsApp', 'ct.loc': 'पता', 'ct.locv': 'पुणे, महाराष्ट्र, भारत',
      'f.name': 'आपका नाम', 'f.phone': 'फ़ोन नंबर', 'f.email': 'ईमेल (वैकल्पिक)', 'f.business': 'बिज़नेस का नाम', 'f.service': 'आपको क्या चाहिए?', 'f.budget': 'बजट',
      'f.msg': 'आपके प्रोजेक्ट के बारे में', 'f.msg.ph': 'आपका बिज़नेस क्या करता है, और सॉफ्टवेयर को कौन से काम संभालने चाहिए?',
      'opt.select': 'एक चुनें', 'opt.1': 'बिज़नेस सॉफ्टवेयर (ERP/CRM/बिलिंग)', 'opt.2': 'वेबसाइट', 'opt.3': 'मोबाइल ऐप', 'opt.4': 'AI इंटीग्रेशन', 'opt.5': 'ई-कॉमर्स स्टोर', 'opt.6': 'OTT / स्ट्रीमिंग प्लेटफ़ॉर्म', 'opt.7': 'अन्य',
      'b.1': '₹25,000 से कम', 'b.2': '₹25,000 – ₹1,00,000', 'b.3': '₹1,00,000 – ₹3,00,000', 'b.4': '₹3,00,000 से ज़्यादा', 'b.5': 'अभी तय नहीं',
      'f.send': 'WhatsApp पर भेजें', 'f.mail': 'इसके बजाय ईमेल से भेजें',
      'f.err': 'कृपया अपना नाम, फ़ोन नंबर और प्रोजेक्ट के बारे में थोड़ा विवरण भरें।', 'f.ok': 'आपके मैसेज के साथ WhatsApp खुल गया है। हम तक पहुंचने के लिए Send दबाएं।',
      'ft.tag': 'पुणे और पूरे भारत के बिज़नेस के लिए कस्टम सॉफ्टवेयर, वेबसाइट, मोबाइल ऐप्स और AI।', 'ft.company': 'कंपनी', 'ft.contact': 'संपर्क', 'ft.rights': 'सर्वाधिकार सुरक्षित।', 'ft.made': 'पुणे में बना'
    }
  };
  // Form messages aren't in the DOM, so English needs its own copy
  const EN_EXTRA = {
    'f.err': 'Please add your name, phone number and a short description of your project.',
    'f.ok': 'WhatsApp opened with your message. Tap send to reach us.'
  };

  /* ---------------- Industry modules ---------------- */
  const INDUSTRIES = {
    nursery: {
      en: { s: 'Everything from potting to delivery in one place.', m: ['Plant stock by variety & size', 'Wholesale & retail orders', 'GST billing & WhatsApp invoices', 'Greenhouse monitoring', 'Delivery & vehicle tracking', 'Staff shifts & wages'] },
      mr: { s: 'कुंडीत लावण्यापासून डिलिव्हरीपर्यंत सर्व काही एकाच ठिकाणी.', m: ['जात व आकारानुसार रोपांचा साठा', 'घाऊक व किरकोळ ऑर्डर', 'GST बिलिंग व WhatsApp इनव्हॉइस', 'ग्रीनहाऊस मॉनिटरिंग', 'डिलिव्हरी व वाहन ट्रॅकिंग', 'कर्मचारी शिफ्ट व पगार'] },
      hi: { s: 'गमले में लगाने से डिलीवरी तक सब कुछ एक जगह।', m: ['किस्म और आकार के अनुसार पौधों का स्टॉक', 'थोक और खुदरा ऑर्डर', 'GST बिलिंग और WhatsApp इनवॉइस', 'ग्रीनहाउस मॉनिटरिंग', 'डिलीवरी और वाहन ट्रैकिंग', 'स्टाफ शिफ्ट और वेतन'] }
    },
    manufacturing: {
      en: { s: 'Track material, production and dispatch without spreadsheets.', m: ['Raw material inventory', 'Production planning', 'Job cards & work orders', 'Quality checks', 'Dispatch & e-way bills', 'Machine maintenance logs'] },
      mr: { s: 'स्प्रेडशीटशिवाय कच्चा माल, उत्पादन आणि डिस्पॅचचा हिशोब.', m: ['कच्च्या मालाची इन्व्हेंटरी', 'उत्पादन नियोजन', 'जॉब कार्ड व वर्क ऑर्डर', 'गुणवत्ता तपासणी', 'डिस्पॅच व ई-वे बिल', 'मशीन देखभाल नोंदी'] },
      hi: { s: 'स्प्रेडशीट के बिना कच्चा माल, उत्पादन और डिस्पैच का हिसाब।', m: ['कच्चे माल की इन्वेंटरी', 'उत्पादन योजना', 'जॉब कार्ड और वर्क ऑर्डर', 'गुणवत्ता जांच', 'डिस्पैच और ई-वे बिल', 'मशीन रखरखाव रिकॉर्ड'] }
    },
    retail: {
      en: { s: 'Faster billing, and stock you can trust across every shop.', m: ['Billing & barcode POS', 'Multi-shop stock', 'Purchases & supplier dues', 'Customer credit (udhaar) ledger', 'Offers & loyalty points', 'Daily sales reports'] },
      mr: { s: 'जलद बिलिंग आणि सर्व दुकानांचा अचूक स्टॉक.', m: ['बिलिंग व बारकोड POS', 'अनेक दुकानांचा स्टॉक', 'खरेदी व पुरवठादार देणी', 'ग्राहक उधारी खाते', 'ऑफर्स व लॉयल्टी पॉइंट्स', 'दैनिक विक्री अहवाल'] },
      hi: { s: 'तेज़ बिलिंग और सभी दुकानों का सही स्टॉक।', m: ['बिलिंग और बारकोड POS', 'कई दुकानों का स्टॉक', 'खरीद और सप्लायर बकाया', 'ग्राहक उधार खाता', 'ऑफ़र और लॉयल्टी पॉइंट्स', 'दैनिक बिक्री रिपोर्ट'] }
    },
    school: {
      en: { s: 'Fees, attendance and results, with parents kept informed.', m: ['Admissions & student records', 'Fee collection & reminders', 'Attendance alerts on SMS/WhatsApp', 'Timetable & exams', 'Results & report cards', 'Parent app'] },
      mr: { s: 'फी, हजेरी आणि निकाल, पालकांनाही वेळोवेळी माहिती.', m: ['प्रवेश व विद्यार्थी नोंदी', 'फी वसुली व रिमाइंडर', 'SMS/WhatsApp द्वारे हजेरी सूचना', 'वेळापत्रक व परीक्षा', 'निकाल व प्रगतिपत्रक', 'पालकांसाठी अ‍ॅप'] },
      hi: { s: 'फीस, उपस्थिति और परिणाम, अभिभावकों को भी लगातार जानकारी।', m: ['प्रवेश और छात्र रिकॉर्ड', 'फीस वसूली और रिमाइंडर', 'SMS/WhatsApp पर उपस्थिति अलर्ट', 'समय-सारणी और परीक्षा', 'परिणाम और रिपोर्ट कार्ड', 'अभिभावकों के लिए ऐप'] }
    },
    clinic: {
      en: { s: 'Less paperwork at the front desk, better follow-up for patients.', m: ['Appointments & queue', 'Patient records', 'Prescriptions in local language', 'Pharmacy stock', 'Billing & insurance', 'Follow-up reminders'] },
      mr: { s: 'रिसेप्शनवर कमी कागदपत्रे, रुग्णांचा चांगला फॉलो-अप.', m: ['अपॉइंटमेंट व रांग व्यवस्थापन', 'रुग्णांच्या नोंदी', 'स्थानिक भाषेत प्रिस्क्रिप्शन', 'फार्मसी स्टॉक', 'बिलिंग व विमा', 'फॉलो-अप रिमाइंडर'] },
      hi: { s: 'रिसेप्शन पर कम कागज़ी काम, मरीज़ों का बेहतर फॉलो-अप।', m: ['अपॉइंटमेंट और कतार प्रबंधन', 'मरीज़ों के रिकॉर्ड', 'स्थानीय भाषा में प्रिस्क्रिप्शन', 'फार्मेसी स्टॉक', 'बिलिंग और बीमा', 'फॉलो-अप रिमाइंडर'] }
    },
    restaurant: {
      en: { s: 'From order to kitchen to cash counter, all tracked.', m: ['Table & takeaway orders', 'Kitchen display', 'Online order integration', 'Recipe-wise stock', 'Staff & shifts', 'Daily profit report'] },
      mr: { s: 'ऑर्डरपासून किचन आणि कॅश काउंटरपर्यंत सर्व नोंद.', m: ['टेबल व टेकअवे ऑर्डर', 'किचन डिस्प्ले', 'ऑनलाइन ऑर्डर जोडणी', 'रेसिपीनुसार स्टॉक', 'कर्मचारी व शिफ्ट', 'दैनिक नफा अहवाल'] },
      hi: { s: 'ऑर्डर से किचन और कैश काउंटर तक सब कुछ दर्ज।', m: ['टेबल और टेकअवे ऑर्डर', 'किचन डिस्प्ले', 'ऑनलाइन ऑर्डर इंटीग्रेशन', 'रेसिपी के अनुसार स्टॉक', 'स्टाफ और शिफ्ट', 'दैनिक लाभ रिपोर्ट'] }
    }
  };

  /* ---------------- i18n engine ---------------- */
  const EN = {};
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (!(k in EN)) EN[k] = el.innerHTML; });
  $$('[data-i18n-ph]').forEach(el => { EN[el.dataset.i18nPh] = el.getAttribute('placeholder'); });
  Object.assign(EN, EN_EXTRA);

  let lang = document.documentElement.lang || 'en';
  let industry = 'nursery';
  const t = (k) => (lang !== 'en' && T[lang] && T[lang][k]) || EN[k] || k;

  function applyLang(next, save) {
    lang = ['en', 'mr', 'hi'].includes(next) ? next : 'en';
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(el => el.setAttribute('placeholder', t(el.dataset.i18nPh)));
    document.title = META[lang].title;
    const md = $('meta[name="description"]'); if (md) md.setAttribute('content', META[lang].desc);
    $('#langSelect').value = lang;
    renderIndustry(false);
    if (save) {
      store.set('vt-lang', lang);
      const u = new URL(location.href);
      if (lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang);
      history.replaceState(null, '', u);
    }
  }
  $('#langSelect').addEventListener('change', e => applyLang(e.target.value, true));

  /* ---------------- Theme ---------------- */
  const themeBtn = $('#themeBtn'), themeMenu = $('#themeMenu');
  const THEME_COLORS = { ink: '#0E1330', daylight: '#F6F7FB', peacock: '#06262A', lotus: '#FFF7F9' };
  function setTheme(name, save) {
    if (!THEME_COLORS[name]) name = 'ink';
    document.documentElement.setAttribute('data-theme', name);
    $$('[data-theme-pick]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.themePick === name)));
    const mc = $('meta[name="theme-color"]'); if (mc) mc.setAttribute('content', THEME_COLORS[name]);
    if (save) store.set('vt-theme', name);
  }
  function toggleThemeMenu(open) {
    themeMenu.hidden = !open;
    themeBtn.setAttribute('aria-expanded', String(open));
    if (open) (themeMenu.querySelector('[aria-checked="true"]') || themeMenu.querySelector('button')).focus();
  }
  themeBtn.addEventListener('click', () => toggleThemeMenu(themeMenu.hidden));
  $$('[data-theme-pick]').forEach(b => b.addEventListener('click', () => { setTheme(b.dataset.themePick, true); toggleThemeMenu(false); themeBtn.focus(); }));
  document.addEventListener('click', e => { if (!themeMenu.hidden && !e.target.closest('.theme')) toggleThemeMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!themeMenu.hidden) { toggleThemeMenu(false); themeBtn.focus(); } closeMenu(); }
  });
  setTheme(document.documentElement.getAttribute('data-theme'), false);

  /* ---------------- Nav ---------------- */
  const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { menu.classList.remove('open'); nav.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open); nav.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('#menu a').forEach(a => a.addEventListener('click', closeMenu));

  // Highlight current section in the menu
  if ('IntersectionObserver' in window) {
    const links = $$('#menu a');
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('section[id]').forEach(s => io.observe(s));
  }

  /* ---------------- Industry tabs ---------------- */
  const tabs = $$('.tabs [role="tab"]');
  function renderIndustry(animate) {
    const d = INDUSTRIES[industry][lang] || INDUSTRIES[industry].en;
    $('#indSummary').textContent = d.s;
    const ul = $('#indModules');
    ul.innerHTML = d.m.map(x => `<li>${x}</li>`).join('');
    if (animate) { ul.classList.remove('swap'); void ul.offsetWidth; ul.classList.add('swap'); }
  }
  function selectTab(btn, focus) {
    tabs.forEach(b => { const on = b === btn; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    industry = btn.dataset.ind;
    $('#indPanel').setAttribute('aria-labelledby', btn.id || '');
    renderIndustry(true);
    if (focus) btn.focus();
  }
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => selectTab(b));
    b.addEventListener('keydown', e => {
      const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (dir) { e.preventDefault(); selectTab(tabs[(i + dir + tabs.length) % tabs.length], true); }
    });
  });

  /* ---------------- Project filters ---------------- */
  $$('.chip').forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    $$('.chip').forEach(c => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
    $$('.case').forEach(card => { card.hidden = !(f === 'all' || card.dataset.cat.split(' ').includes(f)); });
    const grid = $('.case-grid');
    grid.hidden = !$$('.case-sm', grid).some(c => !c.hidden);
  }));

  /* ---------------- Hero counters (runs once) ---------------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    const fmt = new Intl.NumberFormat('en-IN');
    $$('.count').forEach(el => {
      const to = +el.dataset.to, start = performance.now() + 500, dur = 1400;
      el.textContent = '0';
      const tick = now => {
        const p = Math.min(Math.max((now - start) / dur, 0), 1);
        el.textContent = fmt.format(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---------------- Contact form ---------------- */
  const form = $('#contactForm'), note = $('#formNote');
  function collect() {
    const v = id => $(id).value.trim();
    const optText = id => { const s = $(id); return s.value ? s.options[s.selectedIndex].text : ''; };
    return { name: v('#fName'), phone: v('#fPhone'), email: v('#fEmail'), business: v('#fBiz'),
             service: optText('#fService'), budget: optText('#fBudget'), message: v('#fMsg') };
  }
  function validate(d) {
    const bad = [];
    if (!d.name) bad.push('#fName');
    if (d.phone.replace(/\D/g, '').length < 10) bad.push('#fPhone');
    if (d.message.length < 5) bad.push('#fMsg');
    $$('.form .invalid').forEach(el => el.classList.remove('invalid'));
    bad.forEach(id => $(id).classList.add('invalid'));
    if (bad.length) { note.className = 'form-note err'; note.textContent = t('f.err'); $(bad[0]).focus(); return false; }
    return true;
  }
  function compose(d) {
    const details = [
      `Name: ${d.name}`,
      d.business ? `Business: ${d.business}` : null,
      `Phone: ${d.phone}`,
      d.email ? `Email: ${d.email}` : null,
      d.service ? `Need: ${d.service}` : null,
      d.budget ? `Budget: ${d.budget}` : null
    ].filter(Boolean);
    return ['Hi VithoTech, I have a project enquiry.', '', ...details, '', d.message].join('\n');
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = collect(); if (!validate(d)) return;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(compose(d))}`, '_blank', 'noopener');
    note.className = 'form-note ok'; note.textContent = t('f.ok');
  });
  $('#sendMail').addEventListener('click', () => {
    const d = collect(); if (!validate(d)) return;
    const subject = `Project enquiry from ${d.name}${d.business ? ' (' + d.business + ')' : ''}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose(d))}`;
  });
  $$('.form input, .form textarea').forEach(el => el.addEventListener('input', () => el.classList.remove('invalid')));

  /* ---------------- Init ---------------- */
  $('#year').textContent = new Date().getFullYear();
  applyLang(lang, false);
})();