import type { ExamTrack, MockTest, Question } from '../types';

export const EXAM_TRACKS: ExamTrack[] = [
  { id: 'all', label: 'All Exams', shortLabel: 'All' },
  { id: 'upsc', label: 'UPSC CSE', shortLabel: 'UPSC' },
  { id: 'ssc', label: 'SSC & Banking', shortLabel: 'SSC' },
  { id: 'jee', label: 'JEE & NEET', shortLabel: 'JEE/NEET' },
  { id: 'state', label: 'State PSC', shortLabel: 'State PSC' },
];

export const DAILY_POLITY_MOCK: MockTest = {
  id: 'daily-polity-ca',
  title: 'Daily Current Affairs & Polity Sprint',
  shortTitle: 'Daily Polity & CA Sprint',
  track: 'upsc',
  trackLabel: 'UPSC · STATE PSC',
  description:
    'Bilingual test covering Union Budget highlights, Article 280 Finance Commission, and ISRO missions.',
  totalQuestionsMeta: 8,
  durationMins: 12,
  positiveMarks: 2.0,
  negativeMarks: 0.66,
  bilingual: true,
  isDaily: true,
  questions: [
    {
      id: 'dp-1',
      subject: 'Indian Polity',
      tag: 'INDIAN POLITY · PYQ 2023',
      avgTimeSec: 42,
      correctOption: 'A',
      en: {
        intro: 'Consider the following statements regarding the Finance Commission of India:',
        statements: [
          'It is a quasi-judicial body constituted under Article 280 of the Constitution.',
          'Its recommendations are strictly binding on the Union Government.',
        ],
        ask: 'Which of the statements given above is/are correct?',
        options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
        explanation:
          'Under Article 280, the President constitutes the Finance Commission every five years as a quasi-judicial body. Its recommendations are strictly advisory in nature, not binding on the government.',
      },
      hi: {
        intro: 'भारत के वित्त आयोग के संबंध में निम्नलिखित कथनों पर विचार कीजिए:',
        statements: [
          'यह संविधान के अनुच्छेद 280 के तहत गठित एक अर्ध-न्यायिक निकाय है।',
          'इसकी सिफारिशें केंद्र सरकार पर पूरी तरह बाध्यकारी होती हैं।',
        ],
        ask: 'उपर्युक्त में से कौन-सा/से कथन सही है/हैं?',
        options: ['केवल 1', 'केवल 2', '1 और 2 दोनों', 'न तो 1, न ही 2'],
        explanation:
          'अनुच्छेद 280 के अंतर्गत राष्ट्रपति प्रत्येक पाँच वर्ष में एक अर्ध-न्यायिक निकाय के रूप में वित्त आयोग का गठन करते हैं। इसकी सिफारिशें केवल सलाहकारी होती हैं, सरकार पर बाध्यकारी नहीं।',
      },
    },
    {
      id: 'dp-2',
      subject: 'Union Budget',
      tag: 'INDIAN ECONOMY · BUDGET',
      avgTimeSec: 48,
      correctOption: 'B',
      en: {
        intro: 'In the Constitution of India, the Annual Financial Statement (Union Budget) is directly dealt with under which Article?',
        options: ['Article 110', 'Article 112', 'Article 114', 'Article 266'],
        explanation:
          'Article 112 refers to the Annual Financial Statement showing estimated receipts and expenditure of the Government of India for a financial year. Article 110 defines Money Bills.',
      },
      hi: {
        intro: 'भारत के संविधान में वार्षिक वित्तीय विवरण (केंद्रीय बजट) का उल्लेख किस अनुच्छेद में किया गया है?',
        options: ['अनुच्छेद 110', 'अनुच्छेद 112', 'अनुच्छेद 114', 'अनुच्छेद 266'],
        explanation:
          'अनुच्छेद 112 वार्षिक वित्तीय विवरण से संबंधित है जिसमें भारत सरकार की अनुमानित प्राप्तियों और व्यय का ब्यौरा होता है। अनुच्छेद 110 धन विधेयक को परिभाषित करता है।',
      },
    },
    {
      id: 'dp-3',
      subject: 'Science & Space',
      tag: 'ISRO MISSIONS · CA',
      avgTimeSec: 36,
      correctOption: 'C',
      en: {
        intro: 'India’s solar observatory mission Aditya-L1 is placed in a halo orbit around which point in the Sun–Earth system?',
        options: ['Geostationary Orbit', 'Low Earth Orbit (LEO)', 'Lagrange Point 1 (L1)', 'Lagrange Point 2 (L2)'],
        explanation:
          'Aditya-L1 orbits around the Sun–Earth Lagrange Point 1 (L1), located roughly 1.5 million km from Earth, giving an uninterrupted view of the Sun without occultation or eclipses.',
      },
      hi: {
        intro: 'भारत का सौर वेधशाला मिशन आदित्य-L1 सूर्य-पृथ्वी प्रणाली के किस बिंदु के चारों ओर हेलो कक्षा में स्थापित किया गया है?',
        options: ['भू-स्थिर कक्षा', 'निम्न पृथ्वी कक्षा (LEO)', 'लैग्रेंज बिंदु 1 (L1)', 'लैग्रेंज बिंदु 2 (L2)'],
        explanation:
          'आदित्य-L1 पृथ्वी से लगभग 15 लाख किलोमीटर दूर लैग्रेंज बिंदु 1 (L1) के परितः परिक्रमा करता है, जिससे बिना किसी ग्रहण के सूर्य का निरंतर अवलोकन संभव होता है।',
      },
    },
    {
      id: 'dp-4',
      subject: 'Indian Polity',
      tag: 'FUNDAMENTAL RIGHTS · PYQ',
      avgTimeSec: 44,
      correctOption: 'C',
      en: {
        intro: 'Consider the following writs issued by the Supreme Court and High Courts:',
        statements: [
          'Habeas Corpus protects against unlawful detention by both public and private authorities.',
          'Mandamus can be issued to compel a public official to perform a statutory duty.',
        ],
        ask: 'Which of the statements given above is/are correct?',
        options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
        explanation:
          'Both statements are correct. Habeas Corpus lies against both state and private individuals, while Mandamus directs public officials, lower courts, or tribunals to fulfill their public duty.',
      },
      hi: {
        intro: 'सर्वोच्च न्यायालय एवं उच्च न्यायालयों द्वारा जारी निम्नलिखित रिटों पर विचार कीजिए:',
        statements: [
          'बंदी प्रत्यक्षीकरण (Habeas Corpus) सार्वजनिक और निजी दोनों प्राधिकरणों द्वारा अवैध निरोध के विरुद्ध संरक्षण देता है।',
          'परमादेश (Mandamus) किसी लोक अधिकारी को उसका वैधानिक कर्तव्य निभाने के लिए जारी किया जा सकता है।',
        ],
        ask: 'उपर्युक्त में से कौन-सा/से कथन सही है/हैं?',
        options: ['केवल 1', 'केवल 2', '1 और 2 दोनों', 'न तो 1, न ही 2'],
        explanation:
          'दोनों कथन सही हैं। बंदी प्रत्यक्षीकरण राज्य तथा निजी व्यक्तियों दोनों के विरुद्ध जारी किया जा सकता है, जबकि परमादेश लोक अधिकारियों को उनके सार्वजनिक कर्तव्य पालन हेतु निर्देशित करता है।',
      },
    },
    {
      id: 'dp-5',
      subject: 'Constitutional Bodies',
      tag: 'INDIAN POLITY · REVISED',
      avgTimeSec: 39,
      correctOption: 'D',
      en: {
        intro: 'Which of the following is NOT a Constitutional Body in India?',
        options: [
          'Election Commission of India',
          'Comptroller and Auditor General',
          'Union Public Service Commission',
          'NITI Aayog',
        ],
        explanation:
          'NITI Aayog was created by an executive resolution of the Union Cabinet in 2015. The other three are established directly by the Constitution under Articles 324, 148, and 315 respectively.',
      },
      hi: {
        intro: 'निम्नलिखित में से कौन भारत में एक संवैधानिक निकाय नहीं है?',
        options: [
          'भारत निर्वाचन आयोग',
          'नियंत्रक एवं महालेखा परीक्षक',
          'संघ लोक सेवा आयोग',
          'नीति आयोग',
        ],
        explanation:
          'नीति आयोग का गठन वर्ष 2015 में केंद्रीय मंत्रिमंडल के कार्यकारी प्रस्ताव द्वारा किया गया था। अन्य तीनों क्रमशः अनुच्छेद 324, 148 और 315 के अंतर्गत संवैधानिक निकाय हैं।',
      },
    },
    {
      id: 'dp-6',
      subject: 'Economy & Polity',
      tag: 'FISCAL FEDERALISM · CA',
      avgTimeSec: 46,
      correctOption: 'A',
      en: {
        intro: 'Who chairs the Goods and Services Tax (GST) Council constituted under Article 279A?',
        options: [
          'Union Finance Minister',
          'Prime Minister of India',
          'Governor of the Reserve Bank of India',
          'Union Minister of Commerce',
        ],
        explanation:
          'Under Article 279A(2), the Union Finance Minister is the Chairperson of the GST Council, while the Union Minister of State in charge of Revenue/Finance and state finance ministers are members.',
      },
      hi: {
        intro: 'अनुच्छेद 279A के अंतर्गत गठित वस्तु एवं सेवा कर (GST) परिषद की अध्यक्षता कौन करता है?',
        options: [
          'केंद्रीय वित्त मंत्री',
          'भारत के प्रधानमंत्री',
          'भारतीय रिज़र्व बैंक के गवर्नर',
          'केंद्रीय वाणिज्य मंत्री',
        ],
        explanation:
          'अनुच्छेद 279A(2) के अनुसार केंद्रीय वित्त मंत्री जीएसटी परिषद के अध्यक्ष होते हैं, तथा राज्यों के वित्त मंत्री इसके सदस्य होते हैं।',
      },
    },
    {
      id: 'dp-7',
      subject: 'Indian Polity',
      tag: 'PARLIAMENT · PYQ',
      avgTimeSec: 41,
      correctOption: 'B',
      en: {
        intro: 'A Money Bill in the Parliament of India can be delayed by the Rajya Sabha for a maximum period of:',
        options: ['7 days', '14 days', '30 days', '6 months'],
        explanation:
          'Under Article 109, the Rajya Sabha must return a Money Bill with or without recommendations within 14 days. It cannot reject or amend the bill directly.',
      },
      hi: {
        intro: 'भारत की संसद में राज्यसभा किसी धन विधेयक को अधिकतम कितने समय के लिए रोक सकती है?',
        options: ['7 दिन', '14 दिन', '30 दिन', '6 माह'],
        explanation:
          'अनुच्छेद 109 के तहत राज्यसभा को धन विधेयक 14 दिनों के भीतर सिफारिशों सहित या बिना लौटाना होता है। वह इसे अस्वीकार या संशोधित नहीं कर सकती।',
      },
    },
    {
      id: 'dp-8',
      subject: 'Space & Defence',
      tag: 'CURRENT AFFAIRS · 2025',
      avgTimeSec: 34,
      correctOption: 'A',
      en: {
        intro: 'Which ISRO launch vehicle successfully placed the Chandrayaan-3 spacecraft into its initial Earth parking orbit?',
        options: ['LVM3-M4', 'PSLV-C57', 'GSLV-F12', 'SSLV-D3'],
        explanation:
          'Launch Vehicle Mark-3 (LVM3-M4) launched Chandrayaan-3 from Satish Dhawan Space Centre, Sriharikota, leading to India’s historic soft landing near the lunar south pole.',
      },
      hi: {
        intro: 'चंद्रयान-3 अंतरिक्ष यान को पृथ्वी की प्रारंभिक कक्षा में स्थापित करने वाला इसरो का प्रक्षेपण यान कौन-सा था?',
        options: ['LVM3-M4', 'PSLV-C57', 'GSLV-F12', 'SSLV-D3'],
        explanation:
          'LVM3-M4 प्रक्षेपण यान द्वारा श्रीहरिकोटा से चंद्रयान-3 को प्रक्षेपित किया गया, जिसने चंद्रमा के दक्षिणी ध्रुव के निकट ऐतिहासिक सॉफ्ट लैंडिंग की।',
      },
    },
  ],
};

export const MOCK_TESTS: MockTest[] = [
  {
    id: 'ssc-cgl-14',
    title: 'SSC CGL Tier-1 Full Mock #14',
    shortTitle: 'SSC CGL Tier-1 #14',
    track: 'ssc',
    trackLabel: 'SSC · BANKING',
    description:
      'Quantitative aptitude, general intelligence, English comprehension, and static GK practice set.',
    totalQuestionsMeta: 6,
    durationMins: 10,
    positiveMarks: 2.0,
    negativeMarks: 0.5,
    bilingual: true,
    questions: [
      {
        id: 'ssc-1',
        subject: 'Quantitative Aptitude',
        tag: 'PERCENTAGES · SSC CGL',
        avgTimeSec: 35,
        correctOption: 'C',
        en: {
          intro: 'If the price of sugar increases by 25%, by what percentage must a household reduce consumption to keep expenditure unchanged?',
          options: ['15%', '18%', '20%', '25%'],
          explanation:
            'Required reduction = [r / (100 + r)] × 100 = (25 / 125) × 100 = 20%.',
        },
        hi: {
          intro: 'यदि चीनी के मूल्य में 25% की वृद्धि हो जाती है, तो व्यय को समान रखने के लिए एक परिवार को खपत में कितने प्रतिशत की कमी करनी चाहिए?',
          options: ['15%', '18%', '20%', '25%'],
          explanation:
            'आवश्यक कमी = [r / (100 + r)] × 100 = (25 / 125) × 100 = 20%।',
        },
      },
      {
        id: 'ssc-2',
        subject: 'Reasoning',
        tag: 'NUMBER SERIES · TIER-1',
        avgTimeSec: 30,
        correctOption: 'B',
        en: {
          intro: 'Find the next number in the following series: 3, 7, 15, 31, 63, ?',
          options: ['125', '127', '129', '131'],
          explanation:
            'Each term follows the pattern (previous term × 2) + 1. Thus, (63 × 2) + 1 = 127.',
        },
        hi: {
          intro: 'निम्नलिखित श्रृंखला में अगली संख्या ज्ञात कीजिए: 3, 7, 15, 31, 63, ?',
          options: ['125', '127', '129', '131'],
          explanation:
            'प्रत्येक पद (पिछला पद × 2) + 1 के नियम का पालन करता है। इसलिए (63 × 2) + 1 = 127।',
        },
      },
      {
        id: 'ssc-3',
        subject: 'Static GK',
        tag: 'GEOGRAPHY · SSC',
        avgTimeSec: 25,
        correctOption: 'A',
        en: {
          intro: 'Which river is famously known as the "Dakshin Ganga" (Ganga of the South)?',
          options: ['Godavari', 'Krishna', 'Kaveri', 'Narmada'],
          explanation:
            'The Godavari is India’s second-longest river and the largest Peninsular river, earning it the title Dakshin Ganga.',
        },
        hi: {
          intro: 'किस नदी को "दक्षिण गंगा" के नाम से जाना जाता है?',
          options: ['गोदावरी', 'कृष्णा', 'कावेरी', 'नर्मदा'],
          explanation:
            'गोदावरी भारत की दूसरी सबसे लंबी नदी और प्रायद्वीपीय भारत की सबसे बड़ी नदी है, इसलिए इसे दक्षिण गंगा कहा जाता है।',
        },
      },
      {
        id: 'ssc-4',
        subject: 'Quantitative Aptitude',
        tag: 'TIME & WORK · TIER-1',
        avgTimeSec: 45,
        correctOption: 'B',
        en: {
          intro: 'A can finish a piece of work in 12 days and B can do it in 18 days. Working together, in how many days will they finish the work?',
          options: ['6.8 days', '7.2 days', '7.5 days', '8.0 days'],
          explanation:
            'Combined 1-day work = 1/12 + 1/18 = 5/36. Time required = 36/5 = 7.2 days.',
        },
        hi: {
          intro: 'A एक कार्य को 12 दिनों में और B उसे 18 दिनों में पूरा कर सकता है। दोनों मिलकर उसे कितने दिनों में पूरा करेंगे?',
          options: ['6.8 दिन', '7.2 दिन', '7.5 दिन', '8.0 दिन'],
          explanation:
            'दोनों का 1 दिन का कार्य = 1/12 + 1/18 = 5/36। कुल समय = 36/5 = 7.2 दिन।',
        },
      },
      {
        id: 'ssc-5',
        subject: 'General Awareness',
        tag: 'HISTORY · SSC CGL',
        avgTimeSec: 28,
        correctOption: 'D',
        en: {
          intro: 'The First Battle of Panipat (1526) was fought between Babur and which ruler?',
          options: ['Rana Sanga', 'Sher Shah Suri', 'Hemu', 'Ibrahim Lodi'],
          explanation:
            'Babur defeated Ibrahim Lodi in April 1526, laying the foundation of the Mughal Empire in India.',
        },
        hi: {
          intro: 'पानीपत का प्रथम युद्ध (1526) बाबर और किस शासक के बीच लड़ा गया था?',
          options: ['राणा सांगा', 'शेर शाह सूरी', 'हेमू', 'इब्राहिम लोदी'],
          explanation:
            'अप्रैल 1526 में बाबर ने इब्राहिम लोदी को हराकर भारत में मुगल साम्राज्य की नींव रखी।',
        },
      },
      {
        id: 'ssc-6',
        subject: 'Quantitative Aptitude',
        tag: 'PROFIT & LOSS · SSC',
        avgTimeSec: 40,
        correctOption: 'A',
        en: {
          intro: 'An article is sold at ₹720 after allowing a discount of 20% on its marked price. What is the marked price?',
          options: ['₹900', '₹880', '₹864', '₹920'],
          explanation:
            'Selling Price = 80% of Marked Price. Therefore, MP = 720 / 0.8 = ₹900.',
        },
        hi: {
          intro: 'एक वस्तु को उसके अंकित मूल्य पर 20% की छूट देने के बाद ₹720 में बेचा जाता है। वस्तु का अंकित मूल्य क्या है?',
          options: ['₹900', '₹880', '₹864', '₹920'],
          explanation:
            'विक्रय मूल्य = अंकित मूल्य का 80%। अतः अंकित मूल्य = 720 / 0.8 = ₹900।',
        },
      },
    ],
  },
  {
    id: 'jee-phys-2025',
    title: 'JEE Main 2025 Shift-1 Physics PYQ',
    shortTitle: 'JEE Main Physics PYQ',
    track: 'jee',
    trackLabel: 'JEE · NEET',
    description:
      'High-yield mechanics, optics, electrostatics, and modern physics questions with +4 / -1 marking.',
    totalQuestionsMeta: 6,
    durationMins: 12,
    positiveMarks: 4.0,
    negativeMarks: 1.0,
    bilingual: true,
    questions: [
      {
        id: 'jee-1',
        subject: 'Physics',
        tag: 'MODERN PHYSICS · PYQ',
        avgTimeSec: 55,
        correctOption: 'B',
        en: {
          intro: 'If the kinetic energy of a moving particle is increased to 4 times its initial value, its de Broglie wavelength becomes:',
          options: ['Double', 'Half', 'One-fourth', 'Unchanged'],
          explanation:
            'λ = h / √(2mK). When kinetic energy K becomes 4K, √(4K) = 2√K, so the wavelength becomes half (λ/2).',
        },
        hi: {
          intro: 'यदि किसी गतिशील कण की गतिज ऊर्जा प्रारंभिक मान से 4 गुनी कर दी जाए, तो उसकी डी-ब्रॉग्ली तरंगदैर्ध्य हो जाएगी:',
          options: ['दोगुनी', 'आधी', 'एक-चौथाई', 'अपरिवर्तित'],
          explanation:
            'λ = h / √(2mK)। जब गतिज ऊर्जा 4K होती है, तो हर दोगुना हो जाता है, अतः तरंगदैर्ध्य आधी (λ/2) हो जाती है।',
        },
      },
      {
        id: 'jee-2',
        subject: 'Physics',
        tag: 'RAY OPTICS · NCERT XII',
        avgTimeSec: 45,
        correctOption: 'C',
        en: {
          intro: 'When a thin convex lens made of glass (n = 1.5) is immersed in water (n = 1.33), its focal length:',
          options: ['Remains unchanged', 'Decreases', 'Increases', 'Becomes negative'],
          explanation:
            'By the Lens Maker’s formula, 1/f ∝ (n_lens / n_medium − 1). Since the relative refractive index decreases in water, focal length f increases.',
        },
        hi: {
          intro: 'जब काँच (n = 1.5) से बने एक पतले उत्तल लेंस को जल (n = 1.33) में डुबोया जाता है, तो उसकी फोकस दूरी:',
          options: ['अपरिवर्तित रहती है', 'घटती है', 'बढ़ती है', 'ऋणात्मक हो जाती है'],
          explanation:
            'लेंस निर्माता सूत्र के अनुसार 1/f ∝ (n_lens / n_medium − 1)। जल में सापेक्ष अपवर्तनांक घटने के कारण फोकस दूरी बढ़ जाती है।',
        },
      },
      {
        id: 'jee-3',
        subject: 'Physics',
        tag: 'ELECTROSTATICS · JEE',
        avgTimeSec: 50,
        correctOption: 'A',
        en: {
          intro: 'The electric field inside a hollow uniformly charged conducting sphere in electrostatic equilibrium is:',
          options: ['Zero everywhere inside', 'Constant and non-zero', 'Proportional to radius r', 'Inversely proportional to r²'],
          explanation:
            'By Gauss’s Law, since no net charge is enclosed inside a hollow conducting shell, the electric field inside is identically zero.',
        },
        hi: {
          intro: 'स्थिरवैद्युत संतुलन में एक खोखले समान रूप से आवेशित चालक गोले के भीतर विद्युत क्षेत्र होता है:',
          options: ['अंदर प्रत्येक बिंदु पर शून्य', 'नियत एवं अशून्य', 'त्रिज्या r के समानुपाती', 'r² के व्युत्क्रमानुपाती'],
          explanation:
            'गॉस के नियम के अनुसार खोखले चालक गोले के भीतर कोई नेट आवेश नहीं होता, अतः विद्युत क्षेत्र शून्य होता है।',
        },
      },
      {
        id: 'jee-4',
        subject: 'Physics',
        tag: 'MECHANICS · PYQ',
        avgTimeSec: 52,
        correctOption: 'C',
        en: {
          intro: 'At what angle of projection does a projectile achieve its maximum horizontal range on level ground (ignoring air resistance)?',
          options: ['30°', '60°', '45°', '90°'],
          explanation:
            'Range R = (u² sin 2θ) / g. It is maximum when sin 2θ = 1, which corresponds to 2θ = 90° or θ = 45°.',
        },
        hi: {
          intro: 'वायु प्रतिरोध को नगण्य मानते हुए, किस प्रक्षेपण कोण पर किसी प्रक्षेप्य की क्षैतिज परास अधिकतम होती है?',
          options: ['30°', '60°', '45°', '90°'],
          explanation:
            'परास R = (u² sin 2θ) / g। अधिकतम मान तब प्राप्त होता है जब sin 2θ = 1 हो, अर्थात् θ = 45°।',
        },
      },
      {
        id: 'jee-5',
        subject: 'Physics',
        tag: 'THERMODYNAMICS · JEE',
        avgTimeSec: 48,
        correctOption: 'B',
        en: {
          intro: 'In an isothermal process involving an ideal gas, which quantity remains constant?',
          options: ['Pressure', 'Internal energy', 'Volume', 'Entropy'],
          explanation:
            'Internal energy of an ideal gas depends solely on absolute temperature (U = nC_vT). At constant temperature, ΔU = 0.',
        },
        hi: {
          intro: 'एक आदर्श गैस की समतापी (isothermal) प्रक्रिया में निम्नलिखित में से कौन-सी राशि नियत रहती है?',
          options: ['दाब', 'आंतरिक ऊर्जा', 'आयतन', 'एन्ट्रॉपी'],
          explanation:
            'आदर्श गैस की आंतरिक ऊर्जा केवल परम ताप पर निर्भर करती है। ताप नियत रहने पर ΔU = 0 होता है।',
        },
      },
      {
        id: 'jee-6',
        subject: 'Physics',
        tag: 'MAGNETISM · NCERT XII',
        avgTimeSec: 40,
        correctOption: 'D',
        en: {
          intro: 'What is the SI unit of magnetic flux?',
          options: ['Tesla', 'Henry', 'Ampere per metre', 'Weber'],
          explanation:
            'Magnetic flux (Φ = B·A) is measured in Weber (Wb), which equals 1 Tesla·m². Tesla is the unit of magnetic flux density.',
        },
        hi: {
          intro: 'चुंबकीय फ्लक्स (Magnetic Flux) का SI मात्रक क्या है?',
          options: ['टेस्ला', 'हेनरी', 'ऐम्पियर प्रति मीटर', 'वेबर'],
          explanation:
            'चुंबकीय फ्लक्स का SI मात्रक वेबर (Wb) है, जो 1 टेस्ला·मी² के बराबर होता है।',
        },
      },
    ],
  },
  {
    id: 'state-gk-paper1',
    title: 'UPPSC & BPSC State GK Paper-I',
    shortTitle: 'State GK Paper-I',
    track: 'state',
    trackLabel: 'STATE PSC',
    description:
      'Regional geography, modern history, Buddhist councils, and administrative structure in Hindi & English.',
    totalQuestionsMeta: 5,
    durationMins: 8,
    positiveMarks: 2.0,
    negativeMarks: 0.66,
    bilingual: true,
    questions: [
      {
        id: 'st-1',
        subject: 'Ancient History',
        tag: 'BPSC · ANCIENT INDIA',
        avgTimeSec: 32,
        correctOption: 'C',
        en: {
          intro: 'The First Buddhist Council was convened shortly after the Mahaparinirvana of Gautama Buddha at:',
          options: ['Vaishali', 'Pataliputra', 'Rajagriha', 'Kundalvana'],
          explanation:
            'Presided over by Mahakassapa under the patronage of King Ajatashatru, the First Buddhist Council took place at Sattapanni cave in Rajagriha.',
        },
        hi: {
          intro: 'गौतम बुद्ध के महापरिनिर्वाण के तुरंत बाद प्रथम बौद्ध संगीति का आयोजन कहाँ हुआ था?',
          options: ['वैशाली', 'पाटलिपुत्र', 'राजगृह', 'कुंडलवन'],
          explanation:
            'प्रथम बौद्ध संगीति राजा अजातशत्रु के संरक्षण में तथा महाकश्यप की अध्यक्षता में राजगृह की सप्तपर्णी गुफा में आयोजित हुई थी।',
        },
      },
      {
        id: 'st-2',
        subject: 'Modern History',
        tag: 'UPPSC · 1857 REVOLT',
        avgTimeSec: 34,
        correctOption: 'A',
        en: {
          intro: 'Who led the Revolt of 1857 in Lucknow (Awadh)?',
          options: ['Begum Hazrat Mahal', 'Kunwar Singh', 'Tantia Tope', 'Nana Saheb'],
          explanation:
            'Begum Hazrat Mahal led the uprising in Lucknow in support of her minor son Birjis Qadr. Kunwar Singh led in Jagdishpur (Bihar).',
        },
        hi: {
          intro: '1857 के विद्रोह में लखनऊ (अवध) का नेतृत्व किसने किया था?',
          options: ['बेगम हज़रत महल', 'कुँवर सिंह', 'तात्या टोपे', 'नाना साहेब'],
          explanation:
            'लखनऊ में बेगम हज़रत महल ने अपने अल्पायु पुत्र बिरजिस कादर के लिए विद्रोह का नेतृत्व किया था।',
        },
      },
      {
        id: 'st-3',
        subject: 'Geography',
        tag: 'UPPSC · ENVIRONMENT',
        avgTimeSec: 30,
        correctOption: 'B',
        en: {
          intro: 'Dudhwa National Park, known for the Swamp Deer (Barasingha), is located in which district of Uttar Pradesh?',
          options: ['Pilibhit', 'Lakhimpur Kheri', 'Bahraich', 'Sonbhadra'],
          explanation:
            'Dudhwa National Park lies in the Terai belt of Lakhimpur Kheri district along the Indo-Nepal border.',
        },
        hi: {
          intro: 'बारहसिंगा के लिए प्रसिद्ध दुधवा राष्ट्रीय उद्यान उत्तर प्रदेश के किस जिले में स्थित है?',
          options: ['पीलीभीत', 'लखीमपुर खीरी', 'बहराइच', 'सोनभद्र'],
          explanation:
            'दुधवा राष्ट्रीय उद्यान भारत-नेपाल सीमा पर लखीमपुर खीरी जिले के तराई क्षेत्र में स्थित है।',
        },
      },
      {
        id: 'st-4',
        subject: 'Polity & Panchayats',
        tag: 'STATE PSC · POLITY',
        avgTimeSec: 38,
        correctOption: 'C',
        en: {
          intro: 'Which Constitutional Amendment granted constitutional status to Panchayati Raj Institutions in India?',
          options: ['42nd Amendment', '61st Amendment', '73rd Amendment', '74th Amendment'],
          explanation:
            'The 73rd Constitutional Amendment Act, 1992 added Part IX and the Eleventh Schedule dealing with Panchayats.',
        },
        hi: {
          intro: 'किस संविधान संशोधन द्वारा भारत में पंचायती राज संस्थाओं को संवैधानिक दर्जा प्रदान किया गया?',
          options: ['42वाँ संशोधन', '61वाँ संशोधन', '73वाँ संशोधन', '74वाँ संशोधन'],
          explanation:
            '73वें संविधान संशोधन अधिनियम, 1992 द्वारा भाग IX तथा ग्यारहवीं अनुसूची को संविधान में जोड़ा गया।',
        },
      },
      {
        id: 'st-5',
        subject: 'Modern History',
        tag: 'BPSC · FREEDOM STRUGGLE',
        avgTimeSec: 29,
        correctOption: 'D',
        en: {
          intro: 'Mahatma Gandhi’s first major Satyagraha in India (1917) was launched at Champaran to address the grievances of:',
          options: ['Cotton mill workers', 'Salt producers', 'Forest dwellers', 'Indigo farmers'],
          explanation:
            'At the request of Rajkumar Shukla, Gandhi visited Champaran in 1917 to challenge the oppressive tinkathia indigo cultivation system.',
        },
        hi: {
          intro: 'महात्मा गांधी का भारत में प्रथम सत्याग्रह (1917) चंपारण में किस समस्या के समाधान हेतु प्रारंभ किया गया था?',
          options: ['सूती मिल मज़दूर', 'नमक उत्पादक', 'वनवासी समुदाय', 'नील की खेती करने वाले किसान'],
          explanation:
            'राजकुमार शुक्ल के आग्रह पर गांधीजी 1917 में तीनकठिया नील प्रणाली के विरोध में चंपारण पहुँचे थे।',
        },
      },
    ],
  },
  {
    id: 'upsc-csat-set',
    title: 'UPSC Prelims CSAT Reasoning Set',
    shortTitle: 'UPSC CSAT Reasoning',
    track: 'upsc',
    trackLabel: 'UPSC CSE',
    description:
      'Analytical reasoning, reading logic, and number system questions with official +2.5 / -0.83 marking.',
    totalQuestionsMeta: 5,
    durationMins: 10,
    positiveMarks: 2.5,
    negativeMarks: 0.83,
    bilingual: true,
    questions: [
      {
        id: 'csat-1',
        subject: 'Number System',
        tag: 'UPSC CSAT · PYQ',
        avgTimeSec: 55,
        correctOption: 'B',
        en: {
          intro: 'What is the unit digit of the product 7²⁰²⁵?',
          options: ['1', '7', '9', '3'],
          explanation:
            'The unit digit cycle of powers of 7 repeats every 4: 7, 9, 3, 1. Since 2025 = 4×506 + 1, the unit digit matches 7¹ = 7.',
        },
        hi: {
          intro: '7²⁰²⁵ के गुणनफल का इकाई अंक क्या होगा?',
          options: ['1', '7', '9', '3'],
          explanation:
            '7 की घातों के इकाई अंक का चक्र 4 के बाद दोहराता है: 7, 9, 3, 1। चूँकि 2025 = 4×506 + 1 है, अतः इकाई अंक 7 होगा।',
        },
      },
      {
        id: 'csat-2',
        subject: 'Clock & Calendar',
        tag: 'UPSC CSAT · REASONING',
        avgTimeSec: 50,
        correctOption: 'A',
        en: {
          intro: 'If 1st January of a non-leap year is a Monday, what day of the week is 31st December of the same year?',
          options: ['Monday', 'Tuesday', 'Wednesday', 'Sunday'],
          explanation:
            'An ordinary (non-leap) year has 365 days = 52 weeks + 1 day, so it starts and ends on the exact same day of the week.',
        },
        hi: {
          intro: 'यदि किसी सामान्य वर्ष (गैर-लीप वर्ष) की 1 जनवरी को सोमवार है, तो उसी वर्ष 31 दिसंबर को कौन-सा दिन होगा?',
          options: ['सोमवार', 'मंगलवार', 'बुधवार', 'रविवार'],
          explanation:
            'एक सामान्य वर्ष में 365 दिन अर्थात् 52 सप्ताह + 1 दिन होते हैं, इसलिए वर्ष का पहला और अंतिम दिन एक समान होता है।',
        },
      },
      {
        id: 'csat-3',
        subject: 'Ratio & Proportion',
        tag: 'UPSC CSAT · QUANT',
        avgTimeSec: 48,
        correctOption: 'C',
        en: {
          intro: 'A sum of money is divided among A, B, and C in the ratio 2 : 3 : 5. If C gets ₹1,500 more than A, what is the total sum?',
          options: ['₹3,500', '₹4,000', '₹5,000', '₹6,000'],
          explanation:
            'Difference between C and A = 5 − 2 = 3 parts = ₹1,500, so 1 part = ₹500. Total parts = 2 + 3 + 5 = 10 parts = ₹5,000.',
        },
        hi: {
          intro: 'एक धनराशि A, B और C में 2 : 3 : 5 के अनुपात में बाँटी जाती है। यदि C को A से ₹1,500 अधिक मिलते हैं, तो कुल राशि कितनी है?',
          options: ['₹3,500', '₹4,000', '₹5,000', '₹6,000'],
          explanation:
            'C और A का अंतर = 5 − 2 = 3 भाग = ₹1,500, अतः 1 भाग = ₹500। कुल 10 भाग = ₹5,000।',
        },
      },
      {
        id: 'csat-4',
        subject: 'Logical Deduction',
        tag: 'UPSC CSAT · SYLLOGISM',
        avgTimeSec: 44,
        correctOption: 'D',
        en: {
          intro: 'Consider the statements: "All rivers are sacred." and "Some sacred things are forests." Which conclusion logically follows?',
          options: [
            'All rivers are forests',
            'All forests are sacred',
            'No river is a forest',
            'None of the above necessarily follows',
          ],
          explanation:
            'Because "sacred" is the middle term and is not distributed in either statement, no definite overlap between rivers and forests can be guaranteed.',
        },
        hi: {
          intro: 'कथन: "सभी नदियाँ पवित्र हैं।" और "कुछ पवित्र वस्तुएँ वन हैं।" कौन-सा निष्कर्ष तार्किक रूप से निकलता है?',
          options: [
            'सभी नदियाँ वन हैं',
            'सभी वन पवित्र हैं',
            'कोई भी नदी वन नहीं है',
            'उपर्युक्त में से कोई भी निश्चित रूप से नहीं निकलता',
          ],
          explanation:
            'चूँकि मध्य पद "पवित्र" दोनों कथनों में व्यापक नहीं है, इसलिए नदियों और वनों के बीच कोई निश्चित संबंध स्थापित नहीं किया जा सकता।',
        },
      },
      {
        id: 'csat-5',
        subject: 'Data Sufficiency',
        tag: 'UPSC CSAT · PYQ',
        avgTimeSec: 46,
        correctOption: 'A',
        en: {
          intro: 'In a row of 30 students facing North, Meera is 12th from the left end. What is her position from the right end?',
          options: ['19th', '18th', '20th', '17th'],
          explanation:
            'Position from right = (Total − Position from left) + 1 = (30 − 12) + 1 = 19th.',
        },
        hi: {
          intro: 'उत्तर की ओर मुख करके बैठे 30 छात्रों की पंक्ति में मीरा बाएँ छोर से 12वें स्थान पर है। दाएँ छोर से उसका स्थान क्या है?',
          options: ['19वाँ', '18वाँ', '20वाँ', '17वाँ'],
          explanation:
            'दाएँ से स्थान = (कुल − बाएँ से स्थान) + 1 = (30 − 12) + 1 = 19वाँ।',
        },
      },
    ],
  },
];

export const ALL_MOCK_TESTS: MockTest[] = [DAILY_POLITY_MOCK, ...MOCK_TESTS];

export const ALL_QUESTIONS_MAP: Record<string, { question: Question; mockId: string; mockTitle: string }> =
  ALL_MOCK_TESTS.reduce(
    (acc, mock) => {
      for (const q of mock.questions) {
        acc[q.id] = { question: q, mockId: mock.id, mockTitle: mock.shortTitle };
      }
      return acc;
    },
    {} as Record<string, { question: Question; mockId: string; mockTitle: string }>
  );
