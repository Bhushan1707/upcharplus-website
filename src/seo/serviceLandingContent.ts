/**
 * English long-form copy for the service landing pages.
 *
 * Rules for editing:
 * - State only services, equipment and credentials the clinic has confirmed.
 * - Keep explanations general. No diagnosis, treatment promises or preparation rules
 *   that differ by patient (fasting hours, medicine changes).
 * - Changes to medical wording need review by a qualified clinician.
 */
export interface ServiceLandingCopy {
  about: { heading: string; paragraphs: string[] };
  referral: { heading: string; intro: string; items: string[] };
  coordination: { heading: string; paragraphs: string[] };
  faqs: Array<{ question: string; answer: string }>;
}

export const SERVICE_LANDING_COPY: Record<string, ServiceLandingCopy> = {
  'general-medicine': {
    about: {
      heading: 'What a general medicine consultation covers',
      paragraphs: [
        'General medicine, also called internal medicine, is the branch of medicine that looks after the health of adults as a whole. A physician is often the first doctor to see when you feel unwell and are not sure which specialist you need.',
        'A consultation at Upchar PLUS starts with your history: what you are feeling, since when, your past illnesses and the medicines you take. The physician then examines you, suggests investigations only where they would help, and explains the next steps.',
      ],
    },
    referral: {
      heading: 'When people usually see a physician',
      intro: 'Common reasons for booking a general medicine visit include:',
      items: [
        'Fever, cough, infections or an illness that is not settling',
        'Tiredness, weakness or body ache without a clear cause',
        'Follow-up of diabetes, blood pressure or thyroid conditions',
        'Acidity, stomach complaints or changes in digestion',
        'Discussing test reports or planning a preventive check-up',
      ],
    },
    coordination: {
      heading: 'How your visit is coordinated',
      paragraphs: [
        'Consultation and diagnostic support are planned under one roof, so the doctor who advises a blood test or an ECG can review the result along with your history rather than in isolation.',
        'For long-term conditions, follow-up visits are used to compare reports over time and adjust the plan. Please bring earlier prescriptions and reports, even if they are from another clinic.',
      ],
    },
    faqs: [
      {
        question: 'Which doctor sees general medicine patients at Upchar PLUS?',
        answer:
          'Dr. Vinit Chandrakant Malgave, MBBS, MD (General Medicine), is the consultant physician and founder of Upchar PLUS. Consultation times are confirmed by the clinic when you request an appointment.',
      },
      {
        question: 'Do I need a referral to see a physician?',
        answer:
          'You can request a physician consultation directly through the appointment form. If another doctor has referred you, please bring the referral note.',
      },
      {
        question: 'Can I come here in a medical emergency?',
        answer:
          'No. Upchar PLUS does not run an emergency department or ICU. For severe chest pain, breathing difficulty, stroke symptoms or serious injury, go to the nearest emergency hospital immediately.',
      },
    ],
  },

  'diabetes-care': {
    about: {
      heading: 'Diabetes care is about the long term',
      paragraphs: [
        'Diabetes means blood sugar stays higher than it should over time. Many people feel well in the early years, which is why regular review matters as much as treatment on the day.',
        'At Upchar PLUS, a diabetes consultation looks at more than one sugar reading. The physician reviews your readings and HbA1c, blood pressure, weight, medicines and daily routine, and then discusses a plan that suits you.',
      ],
    },
    referral: {
      heading: 'Who should consider a diabetes consultation',
      intro: 'A visit may be useful if you:',
      items: [
        'Have been told your blood sugar or HbA1c is raised',
        'Already take diabetes medicines and are due for a review',
        'Find that your readings are not staying in the range your doctor advised',
        'Have diabetes together with high blood pressure, kidney or cholesterol concerns',
        'Have a close family history of diabetes and want to be assessed',
      ],
    },
    coordination: {
      heading: 'Consultation and tests, reviewed together',
      paragraphs: [
        'Laboratory investigations listed at the centre include fasting, post-meal and random blood sugar, HbA1c, kidney function and lipid profile. Your physician decides which of these you need and how often.',
        'Bring your home sugar readings, if you keep them, and your current medicines. Do not stop or change diabetes medicines before a test unless your doctor has told you to.',
      ],
    },
    faqs: [
      {
        question: 'What is the difference between a blood sugar test and HbA1c?',
        answer:
          'A blood sugar test shows the level at one moment. HbA1c reflects the average over roughly the past two to three months. Doctors often use both, because they answer different questions.',
      },
      {
        question: 'Do I need to fast before my diabetes appointment?',
        answer:
          'Not for the consultation itself. Some blood tests need fasting and others do not, so confirm the instructions for your specific tests when booking.',
      },
      {
        question: 'Is there a diabetes health check-up package?',
        answer:
          'A Diabetes Health Check-up is one of the packages listed on our health check-up page. Its final test list and price will be published once confirmed by the clinic.',
      },
    ],
  },

  hypertension: {
    about: {
      heading: 'Why blood pressure needs a proper review',
      paragraphs: [
        'Hypertension, or high blood pressure, usually causes no symptoms. It is often found during a routine check, and a single high reading does not always mean you have it. Readings can rise with stress, pain, caffeine or a rushed visit.',
        'The physician looks at repeated readings, your general health and your cardiovascular risk before deciding what is needed. For some people that is lifestyle advice and monitoring; others need medicines.',
      ],
    },
    referral: {
      heading: 'When to book a blood pressure consultation',
      intro: 'Consider seeing a physician if you:',
      items: [
        'Have had more than one high reading at home, a pharmacy or a health camp',
        'Take blood pressure medicines and have not had a recent review',
        'Still have high readings although you take your medicines regularly',
        'Also have diabetes, raised cholesterol or kidney concerns',
        'Have a family history of high blood pressure, heart disease or stroke',
      ],
    },
    coordination: {
      heading: 'Looking at the heart, kidneys and risk factors',
      paragraphs: [
        'Blood pressure is linked to the heart and kidneys, so the physician may suggest an ECG, kidney function tests or a lipid profile where appropriate. A 2D Echo is considered only when there is a clinical reason for it.',
        'If you measure your pressure at home, note the date, time and reading for a week before your visit. A pattern tells the doctor more than one number.',
      ],
    },
    faqs: [
      {
        question: 'Can I stop my tablets once my blood pressure is normal?',
        answer:
          'Please do not stop on your own. A normal reading may mean the treatment is working. Discuss any change with your doctor first.',
      },
      {
        question: 'What should I bring to the appointment?',
        answer:
          'Bring your current medicines or prescription, a record of recent readings and any earlier ECG, echo, blood or urine reports.',
      },
      {
        question: 'What if my blood pressure is very high and I feel unwell?',
        answer:
          'High blood pressure with chest pain, breathlessness, weakness on one side, confusion or a sudden severe headache is an emergency. Go to an emergency hospital; do not wait for a clinic appointment.',
      },
    ],
  },

  ultrasonography: {
    about: {
      heading: 'What is an ultrasound scan?',
      paragraphs: [
        'Ultrasonography, commonly called sonography or USG, uses sound waves to create live images of organs and soft tissue. It does not use X-ray radiation.',
        'A gel is applied to the skin and a small handheld probe is moved over the area being examined. Your doctor uses the findings along with your symptoms, examination and other reports.',
      ],
    },
    referral: {
      heading: 'Why a doctor may advise an ultrasound',
      intro: 'An ultrasound may be requested to help assess:',
      items: [
        'Abdominal or pelvic pain',
        'Liver, gallbladder, kidney or urinary bladder concerns',
        'Thyroid swelling or a lump under the skin',
        'Gynecological symptoms',
        'Pregnancy, as advised by the treating obstetrician',
      ],
    },
    coordination: {
      heading: 'Availability and legal requirements',
      paragraphs: [
        'Ultrasound services are subject to statutory registration and regulatory approval. Please confirm with the clinic that the examination you need is currently being performed before you travel.',
        'Prenatal sex determination is illegal in India under the PCPNDT Act. Upchar PLUS does not offer it and such requests are refused.',
      ],
    },
    faqs: [
      {
        question: 'Is ultrasound safe?',
        answer:
          'Ultrasound does not use ionising radiation and is widely used in medicine, including in pregnancy, when there is a clinical reason for it.',
      },
      {
        question: 'Do I need a full bladder or an empty stomach?',
        answer:
          'It depends on the part being examined. Ask for the instructions for your specific scan when you book, because they are different for abdominal, pelvic and thyroid scans.',
      },
      {
        question: 'Should I bring a doctor’s prescription?',
        answer:
          'Yes, please bring the referral or prescription and any earlier scan reports, so the examination can answer the question your doctor has asked.',
      },
    ],
  },

  'x-ray': {
    about: {
      heading: 'What an X-ray shows',
      paragraphs: [
        'An X-ray is a quick imaging test that uses a small amount of radiation to produce a picture of the inside of the body. Bones show up clearly, and a chest X-ray also gives useful information about the lungs and the outline of the heart.',
        'The image is one part of the assessment. Your doctor reads it together with your symptoms and examination.',
      ],
    },
    referral: {
      heading: 'Common reasons for an X-ray',
      intro: 'Doctors may request an X-ray for:',
      items: [
        'A suspected fracture or injury to a bone or joint',
        'Persistent cough, fever or breathing complaints',
        'Long-standing joint pain or stiffness',
        'Neck or back pain, where imaging is clinically indicated',
        'Checking progress after an earlier bone or chest problem',
      ],
    },
    coordination: {
      heading: 'Before you visit for an X-ray',
      paragraphs: [
        'X-ray services depend on clinical indication and regulatory approval. Please confirm availability with the clinic before visiting.',
        'Tell the staff before the examination if you are or could be pregnant. You may be asked to remove metal items such as jewellery or belts from the area being examined.',
      ],
    },
    faqs: [
      {
        question: 'Can I get an X-ray without a prescription?',
        answer:
          'X-rays use radiation, so they should be done only when a doctor considers them necessary. Please bring your doctor’s referral.',
      },
      {
        question: 'Do I need to fast before an X-ray?',
        answer:
          'Routine chest and bone X-rays usually need no fasting. Follow the instructions given for the examination you have been advised.',
      },
      {
        question: 'Should I bring old X-rays?',
        answer:
          'Yes. Comparing a new image with an older one often helps the doctor see whether something has changed.',
      },
    ],
  },

  'pathology-lab': {
    about: {
      heading: 'How laboratory tests support your care',
      paragraphs: [
        'Pathology tests examine blood, urine or other samples. They can help find a cause for symptoms, show how well treatment is working, or pick up changes before you notice anything.',
        'A result just outside the printed range does not always mean illness, and a normal result does not always rule it out. That is why reports should be read by a doctor who knows your history.',
      ],
    },
    referral: {
      heading: 'When blood or urine tests are advised',
      intro: 'Your doctor may ask for laboratory tests to:',
      items: [
        'Look into fever, weakness, weight change or infection',
        'Check for or monitor diabetes, including HbA1c',
        'Review thyroid, kidney or liver function',
        'Assess cholesterol and cardiovascular risk',
        'Complete a preventive health check-up',
      ],
    },
    coordination: {
      heading: 'From sample to follow-up',
      paragraphs: [
        'Test availability and reporting time depend on the investigation. The reception desk confirms both at the time of booking or registration.',
        'Carry your prescription so the right tests are done, and share your current medicines with the staff. Once your report is ready, a follow-up consultation can put the numbers in context.',
      ],
    },
    faqs: [
      {
        question: 'Which blood tests need fasting?',
        answer:
          'Some tests, such as fasting blood sugar, need it, while many others do not. Confirm the exact instructions for your tests with the clinic before you come.',
      },
      {
        question: 'Can I drink water before a fasting test?',
        answer:
          'Plain water is usually allowed, but check the instructions given for your specific test.',
      },
      {
        question: 'When will I get my report?',
        answer:
          'It depends on the test. Ask at the reception desk for the expected collection time when your sample is registered.',
      },
    ],
  },

  ecg: {
    about: {
      heading: 'What is an ECG?',
      paragraphs: [
        'An ECG, or electrocardiogram, records the electrical signals that make the heart beat. Small electrodes are placed on the chest, arms and legs while you lie still. The recording is painless, and no current is passed into the body.',
        'It shows the heart’s rate and rhythm at the time of the test and can point to abnormalities that need further assessment.',
      ],
    },
    referral: {
      heading: 'When an ECG may be advised',
      intro: 'A physician may suggest an ECG if you have:',
      items: [
        'Palpitations or an irregular pulse',
        'Unexplained breathlessness, dizziness or fainting',
        'High blood pressure, diabetes or other cardiovascular risk factors',
        'A heart condition that is being followed up',
        'A planned procedure for which an ECG has been requested',
      ],
    },
    coordination: {
      heading: 'Reading the result in context',
      paragraphs: [
        'An ECG captures a short moment. A normal tracing does not exclude every heart problem, and a minor change is not always serious. The physician considers it with your symptoms, blood pressure and history.',
        'If more information about the heart’s structure is needed, a 2D Echocardiogram may be discussed.',
      ],
    },
    faqs: [
      {
        question: 'How should I prepare for an ECG?',
        answer:
          'Usually no fasting is needed. Wear clothing that opens easily at the chest, avoid lotion or oil on the skin that day, and bring earlier ECGs if you have them.',
      },
      {
        question: 'What is the difference between an ECG and a 2D Echo?',
        answer:
          'An ECG records electrical activity. A 2D Echo uses ultrasound to show the chambers, valves and pumping of the heart. One does not replace the other.',
      },
      {
        question: 'I have chest pain now. Should I come for an ECG?',
        answer:
          'No. New or severe chest pain needs emergency care. Go to the nearest hospital with an emergency department immediately.',
      },
    ],
  },

  '2d-echocardiography': {
    about: {
      heading: 'What a 2D Echo looks at',
      paragraphs: [
        '2D Echocardiography is an ultrasound examination of the heart. It shows moving images of the heart’s chambers and valves, and how well the heart muscle is contracting.',
        'One of the values reported is the ejection fraction, which describes how much blood the main pumping chamber pushes out with each beat. The test does not use X-ray radiation.',
      ],
    },
    referral: {
      heading: 'Why your doctor may request an echo',
      intro: 'An echo may be considered for:',
      items: [
        'Breathlessness or swelling of the feet that needs evaluation',
        'A heart murmur heard during examination',
        'An abnormal ECG',
        'Long-standing high blood pressure',
        'Follow-up of a known valve or heart muscle condition',
      ],
    },
    coordination: {
      heading: 'Scheduling at Upchar PLUS',
      paragraphs: [
        'A 2D Echo depends on specialist availability and applicable approvals, so it is arranged by appointment rather than as a walk-in test. Please confirm the current status with the clinic.',
        'Keep your ECG and earlier echo reports ready. Changes from one study to the next are often more useful than a single report.',
      ],
    },
    faqs: [
      {
        question: 'Is a 2D Echo painful?',
        answer:
          'No. Gel is applied and a probe is moved over the chest. You may feel light pressure and be asked to turn to one side.',
      },
      {
        question: 'Do I need to fast before a 2D Echo?',
        answer:
          'A routine 2D Echo done over the chest generally needs no fasting. Follow any specific instructions you are given.',
      },
      {
        question: 'Can a 2D Echo detect blockages in the arteries?',
        answer:
          'It does not show the coronary arteries directly. It can show how the heart muscle is moving, which may lead your doctor to advise other tests.',
      },
    ],
  },

  'pulmonary-function-test': {
    about: {
      heading: 'What a lung function test measures',
      paragraphs: [
        'A pulmonary function test, or PFT, measures how much air your lungs can hold and how quickly you can blow it out. The usual method is spirometry, in which you breathe through a mouthpiece connected to a machine.',
        'You will be asked to take a deep breath and blow out hard and fast, usually several times. The technician guides you, since a good effort is what makes the result reliable.',
      ],
    },
    referral: {
      heading: 'When a PFT is helpful',
      intro: 'A doctor may advise lung function testing for:',
      items: [
        'Cough or wheezing that keeps coming back',
        'Breathlessness on activity',
        'Diagnosis or monitoring of asthma',
        'Assessment of COPD, particularly in people who smoke or have smoked',
        'Checking how the lungs respond to treatment',
      ],
    },
    coordination: {
      heading: 'Getting a useful result',
      paragraphs: [
        'Inhalers and some medicines can affect the test. Ask the clinic or your doctor whether to take them as usual beforehand, and do not stop them on your own.',
        'Tell the staff about recent surgery, chest pain, a heart problem or a current chest infection when booking. The test may need to be postponed.',
      ],
    },
    faqs: [
      {
        question: 'Is a PFT difficult to do?',
        answer:
          'It takes effort but is not painful. Some people feel briefly light-headed after blowing hard. You can rest between attempts.',
      },
      {
        question: 'Can I eat before the test?',
        answer:
          'A heavy meal just before the test can make deep breathing uncomfortable. Follow the instructions shared with your appointment.',
      },
      {
        question: 'Does a PFT replace a chest X-ray?',
        answer:
          'No. An X-ray shows structure, while a PFT shows how the lungs are working. Your doctor may need one or both.',
      },
    ],
  },

  pharmacy: {
    about: {
      heading: 'A planned pharmacy within the centre',
      paragraphs: [
        'Upchar PLUS plans to have a pharmacy on site, so that patients can collect prescribed medicines close to the consultation room.',
        'The pharmacy is not yet confirmed as open. It will start subject to licensing and operational readiness, and this page will be updated when it does.',
      ],
    },
    referral: {
      heading: 'What the pharmacy is intended to provide',
      intro: 'Once open, it is planned to help with:',
      items: [
        'Prescription medicines, against a valid prescription',
        'Commonly prescribed medicines for ongoing conditions',
        'Selected everyday healthcare products',
      ],
    },
    coordination: {
      heading: 'Using medicines safely',
      paragraphs: [
        'Tell your doctor about all the medicines you take, including ayurvedic, homeopathic and over-the-counter products, and about any allergies.',
        'Keep prescriptions together and bring them to each visit. If a medicine causes a problem, contact your doctor before you stop or replace it.',
      ],
    },
    faqs: [
      {
        question: 'Is the pharmacy open now?',
        answer:
          'It is a planned facility. Please contact the clinic for the current status before visiting for medicines.',
      },
      {
        question: 'Will I need a prescription?',
        answer:
          'Yes, prescription medicines will be dispensed only against a valid medical prescription.',
      },
    ],
  },

  daycare: {
    about: {
      heading: 'What medical day-care means',
      paragraphs: [
        'Day-care is for patients who need a short period of observation or a brief treatment, and who can go home the same day. It is a medical service, not a child-care or elderly-care centre.',
        'At Upchar PLUS it is a planned facility. It will be offered according to clinical suitability and operational readiness.',
      ],
    },
    referral: {
      heading: 'Who it is planned for',
      intro: 'After a consultation, a physician may consider day-care for:',
      items: [
        'Short observation when a patient is stable but needs monitoring',
        'Brief, physician-advised treatment that does not need admission',
        'Patients who can safely return home the same day',
      ],
    },
    coordination: {
      heading: 'What day-care does not include',
      paragraphs: [
        'Upchar PLUS does not provide inpatient admission, an ICU, an emergency department or 24-hour monitoring. Patients who need these are advised to go to a hospital.',
        'Day-care is decided by the physician after assessment. It cannot be booked directly without a consultation.',
      ],
    },
    faqs: [
      {
        question: 'Is the day-care facility operating now?',
        answer:
          'It is a planned facility. Please contact the clinic to confirm its current status.',
      },
      {
        question: 'Can I stay overnight?',
        answer: 'No. The planned facility is for same-day care only.',
      },
    ],
  },
};
