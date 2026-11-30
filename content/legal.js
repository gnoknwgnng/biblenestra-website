// LEGAL: Terms of Service, Privacy Policy and the account-deletion page, as ONE editable source.
//
// !! DRAFT — A QUALIFIED LAWYER MUST REVIEW THIS TEXT BEFORE LAUNCH. !!
// It was written from a survey of the code (November 2026) to describe what the app actually does, but it is
// not legal advice. Check especially: the company details, governing law, the legal bases, the age rules for
// each country you launch in, Nigeria NDPA registration / DPO duties, and the retention periods.
// (This note is a source comment only — it is never shown on the public pages.)
//
// Served by the Worker at GET /terms, /privacy and /delete-account (routes/legal.js). The same text is exported
// to Markdown for review with renderMarkdown() (see scratch/legal/*.md).
//
// Placeholders are filled from Worker vars when set, otherwise the bracketed placeholder is shown:
//   {{COMPANY}}   LEGAL_COMPANY_NAME     [COMPANY LEGAL NAME]
//   {{ADDRESS}}   LEGAL_ADDRESS          [REGISTERED ADDRESS]
//   {{EMAIL}}     LEGAL_CONTACT_EMAIL    [CONTACT EMAIL]
//   {{LAW}}       LEGAL_GOVERNING_LAW    [GOVERNING LAW COUNTRY]
//   {{EFFECTIVE}} LEGAL_EFFECTIVE_DATE   [EFFECTIVE DATE]
//
// Mini markup used below: a string is a paragraph; { h3 }, { ul: [...] }, { note } (highlighted box) and
// { table: [[head…], [row…]…] }. Inline: **bold** and [text](url). Keep it plain English.

export const LEGAL_LAST_UPDATED = '30 November 2026';

export const PLACEHOLDERS = {
  COMPANY: { env: 'LEGAL_COMPANY_NAME', label: '[COMPANY LEGAL NAME]' },
  ADDRESS: { env: 'LEGAL_ADDRESS', label: '[REGISTERED ADDRESS]' },
  EMAIL: { env: 'LEGAL_CONTACT_EMAIL', label: '[CONTACT EMAIL]' },
  LAW: { env: 'LEGAL_GOVERNING_LAW', label: '[GOVERNING LAW COUNTRY]' },
  EFFECTIVE: { env: 'LEGAL_EFFECTIVE_DATE', label: '[EFFECTIVE DATE]' },
};

// =============================================================================================
// PRIVACY POLICY
// =============================================================================================
const PRIVACY = {
  slug: 'privacy',
  title: 'Privacy Policy',
  intro: [
    'This policy explains what information BibleNestra collects, why, who we share it with and the choices you have. We have tried to write it in plain language. If anything is unclear, contact us at {{EMAIL}}.',
  ],
  sections: [
    {
      id: 'who', h: 'Who we are',
      body: [
        'BibleNestra (the "app") is provided by **{{COMPANY}}**, {{ADDRESS}} ("we", "us"). We are the data controller for the personal information described here. You can reach us, including about data protection, at **{{EMAIL}}**.',
      ],
    },
    {
      id: 'summary', h: 'The short version',
      body: [{ ul: [
        'We collect what you give us (your profile, posts, prayers, messages and uploads) and a small amount of technical information needed to run the app.',
        'Your Bible reading, notes and many settings are stored on your phone. When you sign in, some of it is synced to our servers so it follows you to a new phone.',
        'Some features use AI run by our hosting provider, Cloudflare. AI answers can be wrong and are not pastoral, medical or professional advice.',
        'Ads are shown by Google AdMob, with AppLovin as a backup network. The app asks AdMob for **non-personalised** ads only.',
        'Payments are handled by **Paystack**, and BibleNestra Plus is billed by **Google Play** or the **App Store**. We never see or store your card details.',
        'If you receive money through BibleNestra (donations, gift earnings, membership income or commissions), we ask for an identity number and bank details before paying you.',
        'Find Love is optional and only for adults. It has its own profile, separate from your main one.',
        'We do not sell your personal information.',
        'You can delete your account and its data at any time from the app, or by asking us. See [Delete your account](/delete-account).',
      ] }],
    },
    {
      id: 'collect', h: 'Information we collect',
      body: [
        { h3: 'Account and sign-in' },
        'You sign in with an email code, an email and password, Google or Apple. Sign-in is handled by our provider **Clerk**, which stores your email address, your name and profile photo (if your Google or Apple account shares them) and, if you choose a password, a securely hashed version of it. We receive a Clerk account ID and, when your account is first created, your name and profile photo. We also keep your verified email address, so that your account can be recognised if you sign in a different way (for example with Google instead of an email code) and so payment receipts can reach you. From Google or Apple we receive only your name, email address and profile photo; we use them only to create and secure your account, and we do not access anything else in your Google or Apple account.',
        { h3: 'Your profile' },
        'Display name, @handle, profile photo and banner, headline, bio, church, denomination, country and city (typed by you), the interests you pick, preferred Bible translation, chat availability and last-seen setting. Your device time zone offset is sent with each request so "today" matches your local day. If you joined through someone\'s invite link, we record who invited you.',
        { h3: 'Content you create' },
        'Posts, photos and videos, comments, reactions and saves; prayer requests (public, church-only, private or anonymous), prayer updates, "I am praying" and candles; event, community and group content; contest registrations, answers, submissions and votes; comments on videos; job posts and bids; member websites you submit; audio, music and books you upload to the media library; memberships you create or join, their lessons, answers to joining questions and reviews; My Scripture Journey goals, reading progress and community goals; fundraisers and their supporting documents; and anything else you choose to post. When you add a YouTube or Facebook video to a post, we store the link, its title and its preview picture, not the video itself. Most of this is visible to other people, according to the audience you pick.',
        { h3: 'Messages and chats' },
        'Direct and group messages, including text, photos, videos, voice notes, files, reactions, replies, pins and forwarded messages, plus read status, typing indicators and online / last-seen status (you can hide last seen in chat settings). Chats started through the Care network ("Talk to a Priest", "Talk to an Apostle") are ordinary chats. **Messages are encrypted in transit but are not end-to-end encrypted**: they are stored on our servers so they sync across your devices. When you send a web link in a chat, our server visits that link to build a preview card (title, description, picture); the website sees a request from our server, not from you.',
        { h3: 'Sermon Studio recordings' },
        'If you record or upload a sermon, we store the audio, and our AI provider transcribes it and writes notes (summary, main points, scriptures). The microphone is used only while you are recording.',
        { h3: 'Scripture Companion and other AI features' },
        'When you use Scripture Companion, the message you write about your situation is sent to our server and processed by AI models to choose scriptures and write explanations, encouragement and a prayer. **We do not store your message itself.** We do store, linked to your account: the themes and a short AI-generated summary of your situation, whether a crisis signal was detected, the scriptures chosen and the text the AI wrote (so a reply can be reopened), and the last ~50 verses you were given (so we don\'t repeat them). If a crisis signal is detected, we use the country in your profile, or else the country our network provider derives from your connection, to show the right helplines. Your Companion history is also kept on your phone. One-tap exegesis and Bible study tools send only the Bible passage, not personal information.',
        { h3: 'Bible study and activity' },
        'Notes, highlights, bookmarks, reading-plan progress, daily rhythm and streaks, game and quiz scores, course and devotional progress, media-library listening position and reminders. Some of these stay only on your phone; others are synced when you are signed in.',
        { h3: 'Find Love (optional dating profile)' },
        'Find Love is only for people aged 18 or over, and you choose whether to join. If you do, we collect a separate profile: first name, date of birth (other members see your age, never the date), gender and who you are interested in, city and country (typed by you; we never collect your precise location), denomination, church involvement, what you are looking for, a short bio and prompt answers, your photos and your preferences. We also record likes, passes, matches, message requests, blocks and reports, and the coins and boosts you use. New photos are checked automatically by an AI model for nudity, violence, minors and whether a face is visible; anything unclear is reviewed by a person. If you ask for the **Verified** badge, you send a live selfie and a photo of a government ID. An AI model gives our staff an advisory comparison and a staff member decides. **Both images are deleted as soon as the decision is made.** Where our identity-check provider is switched on, you may instead be offered a check of your selfie against your BVN or NIN record; we keep only the ID type, its last 4 digits and the result.',
        { h3: 'Coins, wallets, gifts and rewards' },
        'Your wallet balances and a ledger of everything earned, bought, spent, received and withdrawn: Kingdom Coins (welcome coins, rewarded ads, games, bids, contest prizes), coins you buy (for gifts and Find Love), Fund Me credits, and gift earnings. We also record gifts you send and receive, feature unlocks, chat passes and a daily count of rewarded ads you watched.',
        { h3: 'Purchases, subscriptions and donations' },
        'When you buy coins or credits, join a paid membership, pay for a creator plan or a Find Love plan, or donate to a fundraiser, the payment is taken by **Paystack**. We record what you bought, the amount and currency, the email address for the receipt, the payment reference and its status. For donations we also record the name you give (or "anonymous") and an optional message. Card and bank details are entered on Paystack\'s page and are **never received or stored by us**. For donations made without signing in, we keep a scrambled (hashed) form of your IP address for a short time to stop abuse.',
        '**BibleNestra Plus** is bought through Google Play or the App Store. The store handles the payment and tells us which plan you have, whether you are in a free trial, when it renews or ends and a purchase reference. We do not receive your card details or your store account password.',
        { h3: 'Payouts and identity checks' },
        'Before we pay money out to you (Fund Me donations, gift earnings, membership income, or Partner and Portfolio Manager commissions), we ask for: the type and number of an identity document (BVN, NIN or another national ID), your legal name, and your bank, account number and account name. Identity and account numbers are stored encrypted, and staff see only the last 4 digits unless they need the full number to make a payment. We check the account name with the bank through Paystack, and a staff member reviews every submission. Where our identity-check provider (Dojah) is switched on, the name on your BVN or NIN record is compared with the name you gave; the record itself is not stored.',
        { h3: 'Invitations, Partner and Portfolio Managers' },
        'If you join the Partner Manager or Portfolio Manager programme we keep your application answers, your invitation and landing-page links, the people who joined or paid through you, and your commissions and withdrawals.',
        { h3: 'Device and technical information' },
        { ul: [
          'A push notification token and your device platform (Android / iOS), so we can send notifications.',
          'Your IP address and basic request information, which our hosting provider (Cloudflare) processes to deliver the app, protect it from attacks and keep short-lived error logs.',
          'When you were last active (updated at most every 10 minutes) and whether you are online in chat.',
          'Daily counts of ad events per account (requested, shown, clicked), kept for 14 days to prevent abuse. Ad statistics for our dashboard are added up across all users and contain no personal information.',
          'Which posts and videos you viewed (to count views fairly) and how often the subscription page was shown to you.',
        ] },
        { h3: 'How your feed is ordered' },
        'The "For you" feed is ordered using your activity inside BibleNestra: who you follow and chat with, your Find Love matches, the prayers you join, what you read and the interests you chose. This is done automatically, has no legal or similar effect on you, and uses no information from outside the app.',
        { h3: 'Phone permissions' },
        'The app asks for: **camera** and **photos** (to share pictures and videos), **microphone** (to record sermons and voice notes) and **notifications**. Each is used only when you use the related feature, and you can turn them off in your phone settings. The app does **not** access your location, contacts or call logs. Your country comes from your profile or, for helplines only, from your network connection.',
        { h3: 'Safety and moderation records' },
        'Reports you make or that others make about content or accounts, blocks, group bans, and the actions our moderators take (for example removing content or suspending an account).',
        { h3: 'Information from other people' },
        'Other users may mention you, invite you, add you to a group, report you or send you messages and gifts.',
        { h3: 'Information kept only on your phone' },
        'Bible Chat history, Scripture Companion history, child profiles in Family mode, many preferences and downloaded Bible texts are stored on your device. We cannot see them unless a feature says it syncs them. Erasing app data or uninstalling removes them.',
      ],
    },
    {
      id: 'use', h: 'How we use your information and our legal bases',
      body: [
        'We use personal information only for the purposes below. Where the law requires a "legal basis" (for example the EU/UK GDPR, Nigeria\'s Data Protection Act 2023, Kenya\'s Data Protection Act 2019, Ghana\'s Data Protection Act 2012 or South Africa\'s POPIA), we rely on the basis shown.',
        { table: [
          ['Purpose', 'Legal basis'],
          ['Create and run your account, sync your data, show your posts, deliver your messages and notifications', 'Performing our contract with you (these Terms)'],
          ['AI features you choose to use (Scripture Companion, sermon notes, exegesis, quiz drafts for contest organisers)', 'Contract; and your explicit consent for any sensitive information you choose to share'],
          ['Showing crisis helplines when a message suggests you may be in danger', 'Your vital interests and our legitimate interest in keeping people safe'],
          ['Safety, moderation, preventing spam, fraud and abuse, enforcing our Terms', 'Legitimate interests (keeping the community safe); legal obligation where it applies'],
          ['Find Love: showing your dating profile to other adult members, matching, photo checks and the Verified badge', 'Your explicit consent (you choose to join and can pause or delete the profile); legitimate interests in keeping members safe'],
          ['Showing ads that fund the free app, and counting ad rewards', 'Legitimate interests; consent where local law requires it for ads on your device'],
          ['Processing purchases, subscriptions, donations, payouts and commissions', 'Contract; legal obligations (tax, accounting)'],
          ['Checking identity and bank details before paying money out', 'Legal obligation and our legitimate interest in preventing fraud and money laundering'],
          ['Ordering your feed and suggestions using your activity in the app', 'Legitimate interests (showing relevant content)'],
          ['Improving the app using aggregated usage counts', 'Legitimate interests'],
          ['Complying with law and responding to lawful requests', 'Legal obligation'],
        ] },
        { h3: 'Sensitive information' },
        'Because BibleNestra is a faith community, much of what you share reveals your religious beliefs, and you may choose to share things about your health, family or emotional state (for example in prayers or Scripture Companion). Many laws treat this as "sensitive" or "special category" data. We process it only to provide the features you choose to use, on the basis of your explicit consent (which you give by choosing to share it, and can withdraw by deleting the content or your account) or, for content you deliberately make public, because you have made it public. We never use it for advertising.',
      ],
    },
    {
      id: 'ai', h: 'AI features',
      body: [
        'Scripture Companion, sermon transcripts and notes, one-tap exegesis, AI quiz drafts and the Find Love photo checks use AI models (Meta Llama text and vision models, OpenAI Whisper and BAAI embedding models) run on **Cloudflare Workers AI**, our hosting provider. When Scripture Companion reads a reply aloud, the speech is produced on your phone. Your input is sent to those models only to produce your answer. We do not use your messages to train AI models, and the models run on Cloudflare under Cloudflare\'s customer terms (see Cloudflare\'s privacy policy for how it handles data it processes for us).',
        'AI output can be inaccurate, incomplete or unsuitable. It is **not** pastoral, medical, psychological, legal or financial advice, and it is not a substitute for your church, a doctor or a counsellor. If you are in danger or thinking about harming yourself, contact your local emergency number or a helpline straight away — the app shows helplines when it detects this, but it may not always detect it.',
      ],
    },
    {
      id: 'share', h: 'Who we share information with',
      body: [
        { h3: 'Other users' },
        'Your profile and anything you post publicly can be seen by other users, and some content (such as approved fundraiser pages, contest certificates and invite pages) can be seen on the web by anyone with the link. Prayers marked anonymous do not show your name to other users. Chat messages are seen by the people in that chat. Your Find Love profile is shown only to other Find Love members who fit both people\'s preferences, never to people you have blocked. Gifts you receive can appear on your profile\'s gifts wall, membership reviews show your name, and community reading goals show your progress to the group unless you hide your numbers. If you run a membership or a fundraiser, you can see the people who joined or gave (donors can choose to be anonymous).',
        { h3: 'Service providers (processors)' },
        'We use these companies to run the app. They process data on our instructions and under contracts that protect it:',
        { ul: [
          '**Cloudflare, Inc.**: hosting of our servers (Workers), real-time chat delivery, storage of photos, videos, audio and files (R2), AI processing (Workers AI), network security and error logs.',
          '**Neon**: our Postgres database, which stores your account, content and messages.',
          '**Clerk, Inc.**: sign-in, account security, email codes and password resets.',
          '**Expo** (650 Industries, Inc.): sending push notifications to your device.',
          '**Google** (Google LLC / Google Ireland): Firebase Cloud Messaging delivers notifications on Android; Google Sign-In if you choose it; Google Play distributes the app and bills BibleNestra Plus on Android.',
          '**Apple**: Sign in with Apple if you choose it, push delivery on iPhone, and App Store billing for BibleNestra Plus on iPhone.',
          '**Paystack**: takes payments for coins, credits, memberships, creator plans, Find Love plans and donations, confirms bank account names, and sends payouts.',
          '**Dojah**: identity checks against BVN or NIN records, only where this is switched on.',
          '**Google AdMob** and **AppLovin**: show ads in the app (see "Ads" below).',
          '**YouTube** (Google) and **Facebook** (Meta): videos and live services are played with their embedded players, and our server checks YouTube for live broadcasts on channels we feature and reads the public title and picture of a video link you share.',
        ] },
        { h3: 'Content services your phone talks to directly' },
        'To show Bible texts, commentaries and word studies, the app downloads them from public services such as the Free Use Bible API (bible.helloao.org) and bolls.life. These services receive your IP address and the passage requested, like any website. Books in the Christian Books Library come from public collections such as Project Gutenberg and the Christian Classics Ethereal Library. Videos you play from YouTube or Facebook, websites opened in the in-app browser and links to opportunities or helplines are run by those third parties under their own privacy policies.',
        { h3: 'Legal and safety reasons' },
        'We may share information if the law requires it, to respond to valid legal requests, or where we believe in good faith it is needed to protect someone\'s life or safety, to prevent fraud or abuse, or to protect our rights and users.',
        { h3: 'Business changes' },
        'If we are involved in a merger, acquisition or sale of assets, information may be transferred as part of that deal. We will tell you before your information becomes subject to a different privacy policy.',
        'We **do not sell** your personal information, and we do not share it for cross-context behavioural advertising.',
      ],
    },
    {
      id: 'ads', h: 'Ads',
      body: [
        'BibleNestra is free to use and is supported by ads from **Google AdMob**, with **AppLovin MAX** as a backup network for full-screen ads when AdMob has none to show. We also show our own notices about BibleNestra features. The app requests **non-personalised ads only** from AdMob, so those ads are not chosen based on your profile or activity in other apps. Even for non-personalised ads, the ad networks may use your device\'s advertising ID, IP address and similar information to limit how often you see an ad, measure performance and fight fraud. You can reset or delete your advertising ID in your phone\'s settings. Learn more in [Google\'s privacy policy](https://policies.google.com/privacy), [how Google uses information from apps that use its services](https://policies.google.com/technologies/partner-sites) and [AppLovin\'s privacy policy](https://www.applovin.com/privacy/).',
        'We never give ad networks your prayers, messages, Find Love profile, identity details or anything else you write in the app.',
        'When you choose to watch a rewarded ad (for example to earn coins or unlock a feature), Google tells our server that the ad was completed so we can give you the reward.',
      ],
    },
    {
      id: 'transfers', h: 'International transfers',
      body: [
        'Our providers operate around the world, so your information may be stored and processed in countries other than yours, including the United States and the European Union. Where the law requires it (for example the GDPR, Nigeria\'s NDPA, Kenya\'s DPA or POPIA), we rely on adequacy decisions, standard contractual clauses or other approved safeguards offered by our providers, and we only use providers that commit to protecting personal information.',
      ],
    },
    {
      id: 'retention', h: 'How long we keep information',
      body: [{ ul: [
        '**Account, profile, content and messages**: for as long as you keep your account. When you delete your account, they are erased (see [Delete your account](/delete-account)).',
        '**Posts you delete** are hidden from everyone straight away; the stored copy is erased when you delete your account. **Messages you delete for everyone** have their text and attachment link removed at once.',
        '**Scripture Companion records** (themes, AI summary, chosen verses and AI replies): kept with your account until you delete it; the list of recently given verses is limited to about 50.',
        '**Ad abuse counters**: 14 days. **Unfinished video uploads**: cleaned up after about a day.',
        '**Server and error logs**: a short period set by our hosting provider.',
        '**Find Love verification images** (selfie and ID photo): deleted as soon as a staff member approves or rejects the request. Messages in closed or declined Find Love conversations are removed after a set period.',
        '**Identity and bank details for payouts**: kept while you can receive payouts, and erased with your account.',
        '**Records we must keep by law** (for example payment, payout and tax records) and **moderation records** needed to keep the community safe may be kept longer, but only as long as needed. Paystack, Google Play and the App Store keep their own records of your payments under their own policies.',
        'Copies in our providers\' backups are overwritten on their normal backup cycle.',
      ] }],
    },
    {
      id: 'security', h: 'Security',
      body: [
        'We use encryption in transit (HTTPS) for all connections, encrypted storage at our providers, signed and expiring links for private files, access controls on admin tools, and server checks on who can see each piece of content. No system is perfectly secure, so please use a strong password or a trusted Google / Apple account, and tell us at {{EMAIL}} if you notice anything wrong. If a breach is likely to put you at risk, we will tell you and the relevant regulator as the law requires.',
      ],
    },
    {
      id: 'rights', h: 'Your rights and choices',
      body: [
        'Depending on where you live, you may have the right to: **access** your information; **correct** it; **delete** it; **restrict** or **object** to some uses; **data portability** (a copy in a usable format); **withdraw consent** at any time (this does not affect what we did before); and **not be subject to decisions based solely on automated processing** that have legal or similarly significant effects (we do not make such decisions).',
        { h3: 'How to use them' },
        { ul: [
          'Edit your profile at any time in the app (Profile → Edit).',
          'Export your on-device notes, highlights and plans from Profile → Privacy → Export my data.',
          'Delete posts, prayers, messages and uploads yourself, or delete your whole account from Profile → Account → Delete my account.',
          'Turn off notifications, hide your last seen, block or report people, and leave groups at any time.',
          'For anything else, including a full copy of the data on our servers, email **{{EMAIL}}**. We may need to confirm your identity, and we will reply within the time the law allows (usually within one month).',
        ] },
        { h3: 'Nigeria (NDPA 2023)' },
        'You have the rights above under the Nigeria Data Protection Act 2023. If you are not satisfied with our answer, you can complain to the **Nigeria Data Protection Commission (NDPC)**.',
        { h3: 'Ghana, Kenya and South Africa' },
        'In **Ghana** (Data Protection Act 2012) you can complain to the Data Protection Commission; in **Kenya** (Data Protection Act 2019) to the Office of the Data Protection Commissioner; in **South Africa** (POPIA) to the Information Regulator. We process information lawfully, only for the purposes above, and keep it accurate and secure, as these laws require.',
        { h3: 'European Union and United Kingdom' },
        'You have the rights above under the EU or UK GDPR and can complain to your local data protection authority (in the UK, the Information Commissioner\'s Office).',
        { h3: 'United States' },
        'Residents of some US states (such as California) have rights to know, access, correct and delete personal information and to opt out of its "sale" or "sharing". We do not sell or share personal information in that sense. We will not treat you differently for using your rights.',
      ],
    },
    {
      id: 'children', h: 'Children',
      body: [
        'BibleNestra is not intended for children under **13**, and we do not knowingly allow them to create an account. In the European Union and the UK, if you are under the age at which you can consent to online services in your country (up to 16), you need a parent\'s or guardian\'s permission. Users under 18 should use the app with a parent\'s or guardian\'s involvement. **Find Love, and receiving payouts or commissions, are only for people aged 18 or over**; Find Love checks your date of birth every time the profile is saved. The Family mode in the app keeps child profiles on the parent\'s device only; children should not have their own account. If you believe a child under 13 has given us personal information, contact {{EMAIL}} and we will delete it.',
      ],
    },
    {
      id: 'delete', h: 'Deleting your account',
      body: [
        'You can delete your account at any time in the app (**Profile → Account → Delete my account**). This permanently erases your profile, posts, prayers, comments, messages you sent, uploads, recordings, Find Love profile and photos, wallet balances, identity and bank details and other data linked to your account from our database and storage, and deletes your sign-in account at Clerk. Deleting your account does **not** cancel a BibleNestra Plus subscription billed by Google Play or the App Store: cancel it in your store account first. If you own a fundraiser that has received donations, contact us so the money is handled properly before the account is removed. If you can\'t use the app, email {{EMAIL}} from the address you signed in with. Full details are on our [account deletion page](/delete-account).',
      ],
    },
    {
      id: 'links', h: 'Other websites and services',
      body: [
        'The app can open YouTube and Facebook videos, Paystack\'s payment page, member websites, opportunity listings, Bible resources and helpline directories. Member websites open in an in-app browser but are run by their owners, not by us. Those sites may use cookies and collect information under their own privacy policies, which we do not control.',
      ],
    },
    {
      id: 'changes', h: 'Changes to this policy',
      body: [
        'We may update this policy as the app changes. We will change the "last updated" date and, for important changes, tell you in the app before they take effect.',
      ],
    },
    {
      id: 'contact', h: 'Contact us',
      body: [
        '**{{COMPANY}}**, {{ADDRESS}}. Email: **{{EMAIL}}**.',
      ],
    },
  ],
};

// =============================================================================================
// TERMS OF SERVICE
// =============================================================================================
const TERMS = {
  slug: 'terms',
  title: 'Terms of Service',
  intro: [
    'These terms are an agreement between you and **{{COMPANY}}** ("we", "us") about your use of BibleNestra. Please read them together with our [Privacy Policy](/privacy). By creating an account or using the app you agree to them. If you do not agree, please do not use BibleNestra.',
  ],
  sections: [
    {
      id: 'service', h: 'What BibleNestra is',
      body: [
        'BibleNestra is a Christian app for reading and studying the Bible, prayer, encouragement and community. It includes Bible reading and study tools, AI-assisted features, a social feed with videos and music, a prayer wall, chats and groups, a Care network, live services, a media library and Christian books, training videos, contests and games, a jobs and opportunities board, member websites, paid memberships run by churches and creators, Find Love (optional Christian dating for adults), coins and gifts, Fund Me fundraising, Partner and Portfolio Manager programmes, and the BibleNestra Plus subscription. Features may change, be added or be removed over time.',
      ],
    },
    {
      id: 'eligibility', h: 'Who can use BibleNestra',
      body: [{ ul: [
        'You must be at least **13 years old** to create an account.',
        'If you are under 18, or under the age of digital consent in your country (up to 16 in parts of the EU), you may only use BibleNestra with the permission and involvement of a parent or guardian, who accepts these terms for you.',
        'You must be **18 or over** to use Find Love, to run a paid membership or fundraiser, or to receive payouts or commissions.',
        'You may not use BibleNestra if we have previously banned you, or if the law forbids you from using it.',
      ] }],
    },
    {
      id: 'account', h: 'Your account',
      body: [
        'Give accurate information, keep your sign-in details safe and do not share your account. You are responsible for what happens under your account. Do not pretend to be someone else, including a church, ministry, priest or public figure. Tell us at {{EMAIL}} if you think your account has been misused.',
      ],
    },
    {
      id: 'community', h: 'Community rules',
      body: [
        'BibleNestra is a faith-based community. We want it to be a safe, kind and honest place for believers and seekers from every church tradition. When you use it, you agree **not** to:',
        { ul: [
          'harass, bully, threaten, shame or intimidate anyone, or encourage others to;',
          'post hate speech or attack people for their race, ethnicity, nationality, tribe, sex, disability, or for their church, denomination or faith;',
          'post sexual or pornographic content, or anything that sexualises children (we report child sexual abuse material to the authorities);',
          'post violent, graphic or self-harm content, or promote terrorism or criminal activity;',
          'scam, defraud or mislead people, including fake fundraisers, fake job offers, "seed offering" or miracle-for-money schemes, investment or crypto schemes, or requests for money in private messages;',
          'spam, send chain messages, or use bots or automated means to use the app;',
          'share someone else\'s private information, or photos or recordings of them, without permission;',
          'impersonate others or falsely claim to be a verified priest, pastor or ministry;',
          'upload content you do not have the right to share (for example copyrighted sermons, songs, books or videos without permission). Videos from YouTube or Facebook are shared as links that play in their own players; do not download and re-upload other people\'s videos;',
          'interfere with, hack, scrape or overload the app, or get around our limits or safety features.',
        ] },
        'Respectful discussion of different beliefs and traditions is welcome. Please disagree graciously.',
      ],
    },
    {
      id: 'content', h: 'Your content',
      body: [
        'You own what you post. To run the app, you give us a **worldwide, non-exclusive, royalty-free licence** to host, store, copy, process, adapt (for example compress videos or create previews), display and distribute your content within BibleNestra and its public web pages (such as shared fundraiser or invite pages), for as long as it is on the service. This licence ends when you delete the content or your account, except where others have already shared it, or where we must keep it for legal or safety reasons.',
        'You are responsible for your content and promise that you have the rights to post it and that it follows these terms and the law. Public posts can be seen, shared and quoted by other users.',
      ],
    },
    {
      id: 'moderation', h: 'Reports, moderation and enforcement',
      body: [
        'You can report posts, comments, prayers, profiles, jobs, chats and other content in the app, and you can block people. Our moderators review reports and may remove content, limit features, remove you from groups, or suspend or ban accounts that break these terms, without notice where needed to protect others. Group owners and admins can also remove and ban people from their groups. We do not review everything before it is posted and are not responsible for what users post, but we act on reports. If you think we made a mistake, contact {{EMAIL}}.',
      ],
    },
    {
      id: 'ai', h: 'AI features',
      body: [
        'Scripture Companion, sermon notes and transcripts, exegesis and other AI features generate text automatically. **AI output may be wrong, incomplete or out of context.** Always read the Scripture itself and test what you read. AI output is not the teaching of any church and is not pastoral, medical, psychological, legal or financial advice. Do not rely on it for decisions about your health, safety, money or legal matters. Organisers who use AI to draft contest questions must review them before use.',
      ],
    },
    {
      id: 'crisis', h: 'Not an emergency service',
      body: [
        { note: 'BibleNestra is not a crisis or emergency service. If you or someone else is in danger, call your local emergency number now, or contact a crisis helpline. The app may show helplines for your country, but it cannot always detect when someone needs help, and nobody monitors messages in real time.' },
        'Chats with priests, the Apostle or other members of the Care network are conversations between people. We check priest applications before listing them, but we cannot guarantee anyone\'s identity, qualifications or advice.',
      ],
    },
    {
      id: 'jobs', h: 'Jobs, bids and opportunities',
      body: [
        'The jobs board lets members post work and send bids, and the opportunities section lists jobs, scholarships, grants and events gathered from other websites. **We are not an employer, recruiter or agent, and we are not a party to any agreement between members.** We do not check, endorse or guarantee any job, person, payment or outcome. Opportunity listings link to their original source, whose own terms apply. Be careful: never pay to apply for a job, and never share bank details, passwords or ID documents in chat. Placing a bid may cost coins; these are not refunded if a bid is not accepted.',
      ],
    },
    {
      id: 'contests', h: 'Contests, battles and games',
      body: [
        'Each contest has its own rules, eligibility, judging criteria and prizes, shown on the contest page; those rules form part of these terms for that contest. Organisers are responsible for their contests and for any non-coin prizes they promise. We may disqualify entries, withhold prizes or cancel contests in cases of cheating, multiple accounts, automated play or broken rules. Coin prizes follow the coin rules below.',
      ],
    },
    {
      id: 'coins', h: 'Coins, gifts and rewards',
      body: [{ ul: [
        'Coins, credits, gifts, flames, badges, boosts and other virtual items are a **limited, non-transferable licence** to use features inside BibleNestra. They are **not money, have no cash value**, cannot be exchanged for cash, and cannot be sold or traded outside the app. The only exception is **gift earnings**, described below.',
        'You may earn Kingdom Coins (for example welcome coins, rewarded ads, games and contests) and spend them (for example on bids, feature unlocks or chat passes). You may buy other coins and credits (for gifts, Find Love features and publishing fundraisers) at the price shown in the app.',
        'When you send a gift, BibleNestra keeps a commission and the rest is credited to the person who received it as gift earnings, as shown in the app. Gift earnings can be withdrawn as money only where the app offers withdrawals, after we approve you for the creator programme, after your identity and bank details pass our checks, and subject to the minimum amounts and waiting periods shown in the app.',
        'We may change how coins are earned or priced, set limits, and correct mistakes. Coins may be removed if obtained by cheating, abuse or error, and are lost if your account is deleted or banned.',
      ] }],
    },
    {
      id: 'payments', h: 'Subscriptions, purchases and payments',
      body: [
        { h3: 'BibleNestra Plus' },
        '**BibleNestra Plus** is sold only through **Google Play** and the **App Store**, as a weekly, monthly or yearly plan. Where a free trial is offered (currently 3 days for new subscribers), you are charged when the trial ends unless you cancel before then. Plus renews automatically at the end of each period until you cancel in your store account; deleting the app or your BibleNestra account does not cancel it. Prices can differ by country and are shown before you buy. Billing, cancellation and refunds are handled by the store under its own terms.',
        { h3: 'Everything else' },
        'Coin and credit packs, paid memberships, creator plans, Find Love plans and Fund Me donations are paid through **Paystack**, our payment provider, on its secure page. The price, currency and any fee are shown before you pay. Plans that renew (memberships, creator plans, Find Love plans) renew at the end of each period until you turn renewal off in the app; when you do, you keep access until the period you paid for ends.',
        { h3: 'Refunds' },
        'Coins, credits, boosts and other digital items are delivered at once and are **not refundable** once used, except where the law gives you a right to a refund or the payment was made in error. If something went wrong with a payment, contact {{EMAIL}} with the payment reference and we will look into it. For BibleNestra Plus, ask Google Play or the App Store.',
        { h3: 'Free use' },
        'You do not have to buy anything to use BibleNestra. Free accounts see ads, including in chats and connections, and have limits on some features (for example the number of new chats). The app may show the subscription page from time to time, including when you return to the app.',
      ],
    },
    {
      id: 'memberships', h: 'Memberships and creators',
      body: [
        'Churches, ministries and creators can run memberships with lessons, groups and other content, free or paid. **The creator, not BibleNestra, is responsible for what a membership offers and delivers.** Read the description before you join. If you cancel, renewal stops and you keep access until the end of the period you paid for.',
        'If you run a membership: you must have the right to everything you publish, describe it honestly and deliver what you promise. You choose a creator plan (Free, Standard or Premium), which sets the fee taken when you withdraw your income; the current fees are shown in the app. Withdrawals need approved identity and bank details and may be refused or delayed where we suspect fraud, chargebacks or a breach of these terms. A membership with paying members cannot simply be deleted; contact us. You are responsible for any tax on what you earn.',
      ],
    },
    {
      id: 'findlove', h: 'Find Love',
      body: [{ ul: [
        'Find Love is optional and only for people aged **18 or over** who are free to enter a relationship. Give your real first name, age and photos of yourself.',
        'We check photos and act on reports, and a **Verified** badge means a person passed our photo and ID check on the day it was done. **We do not run background checks** and cannot guarantee anyone\'s identity, intentions, marital status or behaviour.',
        'Stay safe: keep conversations in the app until you trust someone, meet in public places, tell a friend, and **never send money, bank details or intimate images** to someone you met here. Report anyone who asks.',
        'Likes, boosts, extra swipes, message bundles and similar features cost coins and are used up when you use them. They change who sees you first, but never override another member\'s preferences or blocks. We do not promise matches or replies.',
        'We may hide, pause or ban a dating profile that breaks these terms, without refund of coins already used.',
      ] }],
    },
    {
      id: 'fundme', h: 'Fund Me fundraisers',
      body: [
        'Fundraisers are reviewed before they go live, but **we do not verify every claim and do not guarantee how donations are used.** Fundraiser owners must tell the truth, use donations only for the stated purpose and follow the law, including tax and charity rules where they live. Donors give at their own risk and should only give to people and causes they trust. We may pause, remove or refuse any fundraiser.',
        'Publishing a fundraiser may cost Fund Me credits. A BibleNestra fee and the payment provider\'s processing fee are taken from each donation (or added, if the donor chooses to cover them); both are shown before the donor pays. Donations are held for a short period before they can be paid out, and are paid only to a bank account in the organiser\'s own legal name after identity checks. We may refund donors, hold or reverse a payout where we suspect fraud, a chargeback or a breach of these terms.',
      ],
    },
    {
      id: 'partners', h: 'Partner and Portfolio Managers',
      body: [
        'Partner Managers and Portfolio Managers are invited members who promote BibleNestra and earn commission on qualifying payments by the people they bring in. The commission rates are set by BibleNestra, shown in your dashboard, and may be changed for future payments. Commission is not earned on payments that are refunded, reversed or fraudulent. Withdrawals need approved identity and bank details. You are an independent promoter, **not our employee or agent**, must not make misleading claims or spam, and are responsible for your own taxes. We may end your participation at any time.',
      ],
    },
    {
      id: 'ads', h: 'Ads',
      body: [
        'BibleNestra is free to use because it shows ads, from Google AdMob and AppLovin and from BibleNestra itself. We try to keep ads appropriate for a Christian audience, but we do not control every ad and do not endorse advertisers. Rewarded ads give the rewards shown in the app only when the ad network confirms the ad was completed.',
      ],
    },
    {
      id: 'thirdparty', h: 'Third-party content, websites and videos',
      body: [
        'BibleNestra shows content from others: Bible translations, commentaries and books from public sources, YouTube and Facebook videos and live streams played in their own players, member websites opened in the in-app browser, and links to opportunities and helplines. These belong to their owners and are governed by their own terms (for example [YouTube\'s Terms of Service](https://www.youtube.com/t/terms)). We do not control them and are not responsible for them. Approval of a member website means it met our basic checks, not that we endorse it.',
      ],
    },
    {
      id: 'ip', h: 'Our app and intellectual property',
      body: [
        'The BibleNestra app, name, logo, design and our own content belong to us or our licensors. You may use the app for personal, non-commercial use under these terms. Do not copy, modify, reverse engineer or resell it except where the law allows. Bible texts are public domain or used under their licences. If you send us feedback or ideas, we may use them without obligation to you. To report content that infringes your copyright, email {{EMAIL}} with the details.',
      ],
    },
    {
      id: 'ending', h: 'Ending your use',
      body: [
        'You can stop using BibleNestra and delete your account at any time (Profile → Account → Delete my account, or see [Delete your account](/delete-account)). We may suspend or end your access if you break these terms, if the law requires it, or if we stop offering the service. Where reasonable, we will tell you and give you a chance to save your content. Sections that by their nature should continue (such as ownership, disclaimers, limits of liability and governing law) survive.',
      ],
    },
    {
      id: 'disclaimers', h: 'Disclaimers',
      body: [
        'We work hard to keep BibleNestra useful and safe, but it is provided **"as is" and "as available"**. To the fullest extent the law allows, we make no promises that it will always be available, error-free or secure, or that content (including AI output, user posts, Bible resources, listings and fundraisers) is accurate or reliable. Nothing in these terms limits rights you have as a consumer that cannot be limited by law.',
      ],
    },
    {
      id: 'liability', h: 'Limitation of liability',
      body: [
        'To the fullest extent the law allows, we are not liable for indirect, incidental, special or consequential losses, or for loss of data, profits, goodwill or opportunity, arising from your use of BibleNestra, from other users\' content or conduct, or from third-party services. Our total liability to you for any claim is limited to the greater of the amount you paid us in the 12 months before the claim or 50 US dollars (or the equivalent in your currency). We do not exclude liability for death or personal injury caused by our negligence, for fraud, or for anything else that cannot be excluded by law.',
      ],
    },
    {
      id: 'indemnity', h: 'Your responsibility to us',
      body: [
        'If you break these terms or the law, or your content infringes someone\'s rights, and this causes a claim against us, you agree to cover our reasonable losses and costs, to the extent the law allows.',
      ],
    },
    {
      id: 'law', h: 'Governing law and disputes',
      body: [
        'These terms are governed by the laws of **{{LAW}}**. Please contact us first at {{EMAIL}} so we can try to resolve any problem informally. If we cannot, disputes will be decided by the courts of {{LAW}}, unless the law of the country where you live gives you the right to bring a claim in your local courts or under your local law.',
      ],
    },
    {
      id: 'changes', h: 'Changes to these terms',
      body: [
        'We may update these terms. We will change the "last updated" date and, for important changes, tell you in the app before they take effect. If you keep using BibleNestra after that, you accept the new terms; if you do not agree, please stop using it and delete your account.',
      ],
    },
    {
      id: 'general', h: 'General',
      body: [
        'If any part of these terms cannot be enforced, the rest still applies. If we do not enforce a term straight away, we can still enforce it later. You may not transfer your rights under these terms; we may transfer ours to a company that takes over BibleNestra. These terms, the Privacy Policy and any feature-specific rules (such as contest rules) are the whole agreement between us about BibleNestra.',
      ],
    },
    {
      id: 'contact', h: 'Contact',
      body: [
        '**{{COMPANY}}**, {{ADDRESS}}. Email: **{{EMAIL}}**.',
      ],
    },
  ],
};

// =============================================================================================
// ACCOUNT DELETION PAGE (Google Play "delete account" web link)
// =============================================================================================
const DELETE = {
  slug: 'delete-account',
  title: 'Delete your BibleNestra account',
  intro: [
    'You can delete your BibleNestra account and its data at any time. This page explains how, what is deleted and what may be kept.',
  ],
  sections: [
    {
      id: 'in-app', h: 'Delete it in the app (fastest)',
      body: [{ ul: [
        'Open BibleNestra and sign in.',
        'Tap your profile picture, then open the **Account** tab.',
        'Tap **Delete my account**, type DELETE to confirm, and tap **Delete forever**.',
      ] }, 'Your account is deleted straight away and you are signed out.'],
    },
    {
      id: 'email', h: 'Can\'t use the app?',
      body: [
        'Email **{{EMAIL}}** from the email address you use to sign in, with the subject "Delete my account". Include your @handle if you know it. We may ask you to confirm the request from that address. We will delete your account within 30 days and confirm by email.',
      ],
    },
    {
      id: 'deleted', h: 'What is deleted',
      body: [{ ul: [
        'Your profile (name, @handle, photo, banner, bio, church, country) and your sign-in account at our login provider (Clerk).',
        'Your posts, photos, videos, comments, reactions, prayers and prayer updates, events, wishes and member websites.',
        'Messages you sent in chats and groups, including photos, voice notes and files, and your group memberships.',
        'Sermon recordings, transcripts and notes; media-library uploads; fundraisers and their documents.',
        'Bible notes, highlights, bookmarks, plan progress, reminders and streaks synced to our servers.',
        'Scripture Companion records, coins and coin history, gifts, contest entries, job posts and bids, notifications and push tokens.',
        'Your Find Love profile, photos, likes and matches.',
        'Your wallet balances, memberships you joined, and the identity and bank details you gave for payouts. **Unused coins, credits and earnings that have not been withdrawn are lost**, so withdraw what you can first.',
      ] }],
    },
    {
      id: 'before', h: 'Before you delete',
      body: [{ ul: [
        '**BibleNestra Plus**: deleting your account does not cancel a subscription billed by Google Play or the App Store. Cancel it in your store account first (Play Store → Payments and subscriptions, or iPhone Settings → your name → Subscriptions).',
        '**Fundraisers that have received donations** and **memberships with paying members**: email us instead, so donors, members and payouts are handled properly.',
      ] }],
    },
    {
      id: 'kept', h: 'What may be kept',
      body: [{ ul: [
        'Information on **your phone** (Bible Chat and Companion history, offline notes, settings) stays until you erase it in the app (Profile → Account → Reset local data) or uninstall BibleNestra.',
        'A deletion record with the date and outcome, but **no personal details**, so we can show that the request was completed.',
        'Reports about you, and moderators\' records of actions taken against content or accounts, where needed to keep the community safe or to meet legal duties.',
        'Payment, payout and tax records that the law requires us to keep, and the records Paystack, Google Play and the App Store hold about your payments under their own policies.',
        'Donations you gave to other people\'s fundraisers stay in their totals, without your account attached.',
        'Copies in our providers\' backups, until they are overwritten on their normal backup cycle.',
        'Content other people already shared or saved outside BibleNestra (for example screenshots).',
      ] }],
    },
    {
      id: 'more', h: 'More information',
      body: [
        'See our [Privacy Policy](/privacy) and [Terms of Service](/terms). Questions: **{{EMAIL}}**.',
      ],
    },
  ],
};

export const LEGAL_DOCS = { terms: TERMS, privacy: PRIVACY, 'delete-account': DELETE };

// =============================================================================================
// Rendering
// =============================================================================================
const esc = (v) => String(v === null || v === undefined ? '' : v)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Values for each placeholder: the env var when set, else null (the bracketed placeholder is shown). */
export function legalValues(env = {}) {
  const out = {};
  for (const [k, p] of Object.entries(PLACEHOLDERS)) {
    const v = env && typeof env[p.env] === 'string' ? env[p.env].trim() : '';
    out[k] = v ? v.slice(0, 300) : null;
  }
  return out;
}

const SAFE_URL = /^(https:\/\/[^\s()]+|\/[a-z0-9\-/#]*|#[a-z0-9-]+)$/i;

// Inline markup → HTML. Text is escaped FIRST, then **bold** / [text](url) / {{PLACEHOLDER}} are applied.
function inlineHtml(text, vals) {
  let s = esc(text);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
    const u = url.replace(/&amp;/g, '&');
    if (!SAFE_URL.test(u)) return label;
    const ext = u.startsWith('https://');
    return `<a href="${esc(u)}"${ext ? ' rel="noopener noreferrer" target="_blank"' : ''}>${label}</a>`;
  });
  s = s.replace(/\{\{([A-Z]+)\}\}/g, (m, k) => {
    const p = PLACEHOLDERS[k];
    if (!p) return m;
    const v = vals[k];
    if (!v) return `<span class="ph">${esc(p.label)}</span>`;
    if (k === 'EMAIL' && /^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(v)) return `<a href="mailto:${esc(v)}">${esc(v)}</a>`;
    return esc(v);
  });
  return s;
}

function blocksHtml(blocks, vals) {
  return blocks.map((b) => {
    if (typeof b === 'string') return `<p>${inlineHtml(b, vals)}</p>`;
    if (b.h3) return `<h3>${inlineHtml(b.h3, vals)}</h3>`;
    if (b.ul) return `<ul>${b.ul.map((li) => `<li>${inlineHtml(li, vals)}</li>`).join('')}</ul>`;
    if (b.note) return `<div class="note">${inlineHtml(b.note, vals)}</div>`;
    if (b.table) {
      const [head, ...rows] = b.table;
      return `<div class="tbl"><table><thead><tr>${head.map((h) => `<th>${inlineHtml(h, vals)}</th>`).join('')}</tr></thead><tbody>${
        rows.map((r) => `<tr>${r.map((c) => `<td>${inlineHtml(c, vals)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    return '';
  }).join('\n');
}

const CSS = `
:root{--bg:#F6F2EA;--fg:#1C1915;--muted:#6B6257;--card:#fff;--line:#E7DFD1;--accent:#2E3A87;--gold:#A87A27;--note:rgba(184,58,58,.08);--noteline:#B83A3A;--ph:#FFF1C9}
@media (prefers-color-scheme:dark){:root{--bg:#14110E;--fg:#F1EBDF;--muted:#B3A895;--card:#1D1915;--line:#3A3229;--accent:#AEB8FF;--gold:#D9AE5F;--note:rgba(220,90,90,.14);--noteline:#E07A7A;--ph:#4A3B12}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
a{color:var(--accent)}
.wrap{max-width:720px;margin:0 auto;padding:0 16px 64px}
.top{display:flex;align-items:center;gap:10px;padding:16px 0 4px}
.brand{display:flex;align-items:center;gap:8px;font-family:Newsreader,Georgia,"Times New Roman",serif;font-weight:600;font-size:19px;color:var(--fg);text-decoration:none}
.brand i{display:inline-flex;width:30px;height:30px;border-radius:10px;background:#2E3A87;color:#fff;align-items:center;justify-content:center;font-style:normal;font-size:15px}
.eyebrow{font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--gold);margin-top:22px}
h1{font-family:Newsreader,Georgia,"Times New Roman",serif;font-weight:600;font-size:32px;line-height:1.15;letter-spacing:-.4px;margin:6px 0 6px}
h2{font-family:Newsreader,Georgia,"Times New Roman",serif;font-weight:600;font-size:22px;line-height:1.25;margin:34px 0 8px;scroll-margin-top:12px}
h3{font-size:16px;margin:20px 0 4px}
.meta{color:var(--muted);font-size:14px;margin:0 0 14px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 18px;margin:18px 0}
.toc{columns:2;column-gap:20px;margin:0;padding-left:18px;font-size:14.5px}
@media (max-width:520px){.toc{columns:1}}
.toc li{margin:3px 0;break-inside:avoid}
p,li{max-width:68ch}ul{padding-left:20px}li{margin:6px 0}
.note{background:var(--note);border-left:3px solid var(--noteline);border-radius:12px;padding:12px 14px;margin:12px 0;font-weight:500}
.ph{background:var(--ph);border-radius:4px;padding:0 3px;font-weight:600}
.tbl{overflow-x:auto;margin:12px 0}
table{border-collapse:collapse;width:100%;font-size:14.5px;background:var(--card);border-radius:12px;overflow:hidden}
th,td{border:1px solid var(--line);padding:9px 10px;text-align:left;vertical-align:top}
th{font-weight:700}
.foot{margin-top:40px;color:var(--muted);font-size:14px;border-top:1px solid var(--line);padding-top:16px}
.foot a{margin-right:14px}
`;

/** Full HTML page for 'terms' | 'privacy' | 'delete-account'. No scripts. */
export function renderLegalPage(slug, env = {}) {
  const doc = LEGAL_DOCS[slug];
  if (!doc) return null;
  const vals = legalValues(env);
  const effective = vals.EFFECTIVE ? esc(vals.EFFECTIVE) : `<span class="ph">${esc(PLACEHOLDERS.EFFECTIVE.label)}</span>`;
  const toc = doc.sections.length > 4
    ? `<nav class="card" aria-label="Contents"><ol class="toc">${doc.sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.h)}</a></li>`).join('')}</ol></nav>` : '';
  const sections = doc.sections.map((s) => `<section id="${esc(s.id)}"><h2>${inlineHtml(s.h, vals)}</h2>\n${blocksHtml(s.body, vals)}</section>`).join('\n');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#F6F2EA"><meta name="color-scheme" content="light dark">
<meta name="robots" content="index,follow">
<title>${esc(doc.title)} · BibleNestra</title><style>${CSS}</style></head>
<body><main class="wrap">
<header class="top"><span class="brand"><i>✦</i>BibleNestra</span></header>
<div class="eyebrow">Legal</div>
<h1>${esc(doc.title)}</h1>
<p class="meta">Effective ${effective} · Last updated ${esc(LEGAL_LAST_UPDATED)}</p>
${blocksHtml(doc.intro, vals)}
${toc}
${sections}
<footer class="foot"><a href="/terms">Terms of Service</a><a href="/privacy">Privacy Policy</a><a href="/delete-account">Delete your account</a></footer>
</main></body></html>`;
}

// ---------- Markdown (for review copies) ----------
function inlineMd(text, vals) {
  return String(text).replace(/\{\{([A-Z]+)\}\}/g, (m, k) => (PLACEHOLDERS[k] ? vals[k] || PLACEHOLDERS[k].label : m));
}

/** Markdown version of one document (links stay relative to the Worker unless `base` is given). */
export function renderMarkdown(slug, env = {}, { base = '' } = {}) {
  const doc = LEGAL_DOCS[slug];
  if (!doc) return null;
  const vals = legalValues(env);
  const fix = (t) => inlineMd(t, vals).replace(/\]\((\/[^)]*)\)/g, (m, p) => `](${base}${p})`);
  const blocks = (list) => list.map((b) => {
    if (typeof b === 'string') return fix(b);
    if (b.h3) return `### ${fix(b.h3)}`;
    if (b.ul) return b.ul.map((li) => `- ${fix(li)}`).join('\n');
    if (b.note) return `> ${fix(b.note)}`;
    if (b.table) {
      const [head, ...rows] = b.table;
      return [`| ${head.map(fix).join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(fix).join(' | ')} |`)].join('\n');
    }
    return '';
  }).join('\n\n');
  const out = [`# ${doc.title}`, `_Effective ${vals.EFFECTIVE || PLACEHOLDERS.EFFECTIVE.label} · Last updated ${LEGAL_LAST_UPDATED}_`, blocks(doc.intro)];
  for (const s of doc.sections) out.push(`## ${fix(s.h)}`, blocks(s.body));
  return out.join('\n\n') + '\n';
}
