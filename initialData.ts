import { MonthSchedule, BrainstormIdea } from './types';

export const INITIAL_MONTHS: MonthSchedule[] = [
  {
    id: 'meeting-may-28',
    monthName: 'May 28',
    year: 2026,
    issueType: 'meeting',
    issueEdition: 'Intranet Introductions Meeting · 11:30 AM EST',
    contentFocus: 'Global team kick-off, training on standard asset structures, and editorial workspace integration',
    sendDate: 'May 28 · 11:30 AM EST',
    submissionDeadline: '—',
    status: 'scheduled',
    tasks: [
      { id: 'm1', text: 'Confirm Google Meet calendar invite link and distribute', completed: true },
      { id: 'm3', text: 'Distribute workspace digital handbook for Mayra & regional partners', completed: false }
    ]
  },
  {
    id: 'stories-june-13',
    monthName: 'June 13',
    year: 2026,
    issueType: 'stories',
    issueEdition: 'Stories from the Field deadline · July issue',
    contentFocus: 'Regional gathering & submission cutoff for the July Thread Issue (Edition 01)',
    sendDate: 'June 13',
    submissionDeadline: 'June 13',
    status: 'in-progress',
    tasks: [
      { id: 'sj1', text: 'Gather regional camp & leadership testimonies from local chapter directors', completed: false }
    ]
  },
  {
    id: 'month-july-2026',
    monthName: 'July 15',
    year: 2026,
    issueType: 'thread',
    issueEdition: 'The Thread Edition 01',
    contentFocus: 'Youth Leadership Stories & Summer Camps Outreach',
    sendDate: 'July 15',
    submissionDeadline: 'June 13',
    status: 'upcoming',
    tasks: [
      { id: 't1', text: 'Gather leadership interviews from local clubs', completed: true },
      { id: 't2', text: 'Draft community outreach spotlight section', completed: false },
      { id: 't3', text: 'Review final proofs with Mayra', completed: false }
    ],
    newsletterHeroTitle1: "A NEW",
    newsletterHeroTitle2: "CHAPTER",
    newsletterIntroText: "Welcome to the first edition of our monthly newsletter. As we move forward together, we are excited to share stories of impact, prayer needs, and opportunities to connect across our diverse region.",
    prayerFocus1Title: "Wisdom",
    prayerFocus1Desc: "For national directors navigating leadership transitions across the region.",
    prayerFocus2Title: "Protection",
    prayerFocus2Desc: "For staff traveling to remote communities throughout the Americas.",
    prayerFocus3Title: "Fruitfulness",
    prayerFocus3Desc: "For upcoming youth camps launching across the Caribbean.",
    scriptureQuote: "Make every effort to keep the unity of the Spirit through the bond of peace.",
    scripturePassage: "Ephesians 4:3",
    scriptureDescr: "Across languages, cultures, and borders, we are one body. The work of communication is not just logistics — it is a ministry of unity. We pray that every story shared here would bind us more closely to one another and to Christ.",
    featStoryTitle: "TRANSFORM LIVES THROUGH YOUTH MINISTRY",
    featStoryDesc: "Meet Maria from Colombia — she found hope and purpose through her local YFC chapter. Her journey from despair to leading a youth group is inspiring communities across the Americas.",
    fieldVoiceQuote: "The training I received last month has completely changed how I approach mentorship in my local community. I feel empowered to lead with heart.",
    fieldVoiceAuthor: "Maria, Youth Leader",
    fieldVoiceRegion: "Colombia",
    update1Title: "LEADERSHIP SUMMIT 2026",
    update1Desc: "Registration is now open for our upcoming summit in Panama City. We are bringing together national directors from across the region for three days of vision, prayer, and strategy.",
    update2Title: "TRAINING ROLLING OUT",
    update2Desc: "New digital evangelism training modules are being deployed across 12 countries, equipping local chapters to reach young people where they are.",
    celebrations: [
      "1,240 young leaders trained this quarter across the region.",
      "Three new ministry sites launched in the Caribbean.",
      "Successful cross-border collaboration between US and Mexico teams."
    ]
  },
  {
    id: 'stories-august-2026',
    monthName: 'Aug 14',
    year: 2026,
    issueType: 'stories',
    issueEdition: 'Stories from the Field deadline · September issue',
    contentFocus: 'Regional gathering & submission cutoff for the September Issue (Edition 02)',
    sendDate: 'August 14',
    submissionDeadline: 'August 14',
    status: 'planning',
    tasks: [
      { id: 's1', text: 'Gather regional stories from local YFC chapter leaders', completed: false }
    ]
  },
  {
    id: 'month-september-2026',
    monthName: 'Sept 15',
    year: 2026,
    issueType: 'thread',
    issueEdition: 'The Thread Edition 02',
    contentFocus: 'Back to School Ministry Launch & Youth Stories',
    sendDate: 'September 15',
    submissionDeadline: 'August 14',
    status: 'planning',
    tasks: [
      { id: 't5', text: 'Reach out to YFC chapter leaders for regional stories', completed: false },
      { id: 't5-proofs', text: 'Review final proofs with Mayra', completed: false }
    ],
    newsletterHeroTitle1: "BACK TO",
    newsletterHeroTitle2: "SCHOOL",
    newsletterIntroText: "As classrooms reopen from Canada to Chile, we highlight how YFC leaders are showing up on campuses, creating safe environments, and sharing Christ's hope with the next generation.",
    prayerFocus1Title: "Campus Reach",
    prayerFocus1Desc: "For school club launches and permissions from local school administrations.",
    prayerFocus2Title: "Volunteer Strength",
    prayerFocus2Desc: "For the thousands of volunteer mentors dedicating their afternoons to local students.",
    prayerFocus3Title: "Student Faith",
    prayerFocus3Desc: "For courage among Christian students seeking to live out their faith in the classroom.",
    scriptureQuote: "Start children off on the way they should go, and even when they are old they will not turn from it.",
    scripturePassage: "Proverbs 22:6",
    scriptureDescr: "Our schools are strategic frontlines of youth ministry. Reaching a student during their formative years leaves an indelible stamp on their future path and sets off ripples of eternal impact.",
    featStoryTitle: "REACHING HEARTS IN MONTEVIDEO",
    featStoryDesc: "Daniel struggled with social anxiety until a YFC school club offered him safe acceptance. Today, he helps run the program to welcome new classmates.",
    fieldVoiceQuote: "I never thought school could be a place of healing until the YFC team came. They didn't just teach after-school crafts, they listened to our lives.",
    fieldVoiceAuthor: "Daniel, Student",
    fieldVoiceRegion: "Uruguay",
    update1Title: "BACK-TO-SCHOOL DRIVE",
    update1Desc: "Over 500 local backpacks stocked with study guides and encouragement letters were distributed across five urban chapters in Central America last week.",
    update2Title: "DIGITAL LITERACY KITS",
    update2Desc: "Our regional resource team designed and shipped interactive lesson plans to support community classes starting this fall.",
    celebrations: [
      "500 school-ready packages distributed to underprivileged children.",
      "14 school districts approved standard after-school Bible-club access.",
      "78 new student leaders commissioned for public school witness."
    ]
  },
  {
    id: 'stories-october-2026',
    monthName: 'Oct 9',
    year: 2026,
    issueType: 'stories',
    issueEdition: 'Stories from the Field deadline · November issue',
    contentFocus: 'Regional gathering & submission cutoff for the November Issue (Edition 03)',
    sendDate: 'October 9',
    submissionDeadline: 'October 9',
    status: 'planning',
    tasks: [
      { id: 's3', text: 'Gather regional stories from local YFC chapter leaders', completed: false }
    ]
  },
  {
    id: 'month-november-2026',
    monthName: 'Nov 10',
    year: 2026,
    issueType: 'thread',
    issueEdition: 'The Thread Edition 03',
    contentFocus: 'Thanksgiving & Impact of Donor Campaigns',
    sendDate: 'November 10',
    submissionDeadline: 'October 9',
    status: 'planning',
    tasks: [
      { id: 't7', text: 'Compile annual donation stats and story highlights', completed: false },
      { id: 't7-proofs', text: 'Review final proofs with Mayra', completed: false }
    ],
    newsletterHeroTitle1: "GRATEFUL",
    newsletterHeroTitle2: "HEARTS",
    newsletterIntroText: "This Thanksgiving, we stand in absolute awe of God's provision. We take this opportunity to thank the champions, donors, and prayer warriors who sustain YFC ministry.",
    prayerFocus1Title: "Donor Joy",
    prayerFocus1Desc: "For the spiritual and personal prosperity of supporters partnering in regional campaigns.",
    prayerFocus2Title: "Stewardship",
    prayerFocus2Desc: "For perfect integrity and efficiency in utilizing every dollar to transform young lives.",
    prayerFocus3Title: "New Partners",
    prayerFocus3Desc: "For raising fresh legacy supporters to seal funding gaps heading into 2027.",
    scriptureQuote: "Give thanks to the Lord, for he is good; his love endures forever.",
    scripturePassage: "Psalm 107:1",
    scriptureDescr: "Every resource given is a seed planted in the soil of eternity. Our donors are not merely funding an organization—they are equal partners in the harvest, sending workers where we cannot walk.",
    featStoryTitle: "A LEGACY OF FAITH AND GENEROSITY",
    featStoryDesc: "When the Trinidad team needed a permanent center, a local family donated land that had been in their name for generations. Now, it stands as a bustling home for weekly youth programs.",
    fieldVoiceQuote: "Partnering with YFC has given our family's giving a direct connection to eternal results. Seeing these young leaders emerge is our greatest reward.",
    fieldVoiceAuthor: "The Roberts Family",
    fieldVoiceRegion: "Trinidad & Tobago",
    update1Title: "ANNUAL FINANCIAL TRANSCLUSENCY",
    update1Desc: "Our regional board is releasing the complete 2026 audited reports, verifying that over 84% of collected capital goes straight to frontline youth workers.",
    update2Title: "LEGACY CAMPAIGN SEALED",
    update2Desc: "The special matching fund was successfully fully redeemed and matched, raising over $45,000 to jumpstart our 2027 initiative.",
    celebrations: [
      "matching donor target successfully unlocked ahead of schedule.",
      "Audited accounts cleared with perfect transparent evaluations.",
      "12 regional coordinator budgets finalized with positive buffers."
    ]
  },
  {
    id: 'stories-november-2026',
    monthName: 'Nov 20',
    year: 2026,
    issueType: 'stories',
    issueEdition: 'Stories from the Field deadline · Christmas issue',
    contentFocus: 'Regional gathering & submission cutoff for the Christmas Issue (Edition 04)',
    sendDate: 'November 20',
    submissionDeadline: 'November 20',
    status: 'planning',
    tasks: [
      { id: 's5', text: 'Gather regional stories from local YFC chapter leaders', completed: false }
    ]
  },
  {
    id: 'month-december-word-2026',
    monthName: 'Dec 2',
    year: 2026,
    issueType: 'word',
    issueEdition: 'Word of the Month Launch',
    contentFocus: 'Introductory promotional and devotional launch campaign • Begins the monthly reflection series into 2027',
    sendDate: 'December 2',
    submissionDeadline: 'November 3, 2026',
    status: 'planning',
    tasks: [
      { id: 'w2', text: 'Draft launching spiritual reflection text with Luis & Jaci', completed: false }
    ],
    newsletterHeroTitle1: "WORD OF",
    newsletterHeroTitle2: "THE MONTH",
    newsletterIntroText: "Introducing our monthly spiritual grounding series starting this December. Separate from the detailed Thread news, this brief monthly reflection focuses on a single biblical anchor word to align our hearts heading into the new year.",
    prayerFocus1Title: "Aligned Hearts",
    prayerFocus1Desc: "For unity and spiritual alignment across all staff members inside YFC Americas.",
    prayerFocus2Title: "First Tuesday Reach",
    prayerFocus2Desc: "That this devotional would reach regional leaders early on each month to steady their gaze.",
    prayerFocus3Title: "New Collaborations",
    prayerFocus3Desc: "For diverse authors stepping forward to write the upcoming 2027 devotional segments.",
    scriptureQuote: "Your word is a lamp for my feet, a light on my path.",
    scripturePassage: "Psalm 119:105",
    scriptureDescr: "Introducing the monthly Word of the Month devotional series, beginning on the first Tuesday of December. Out of our busy routines, we carve out a simple focus area for structural and spiritual alignment.",
    featStoryTitle: "DEVOTIONAL LAUNCH PIECE",
    featStoryDesc: "Carving out moments of focus keeps our frontline ministry grounded. Setting aside this first Tuesday of the month gives space for our personal walk with God to nourish our collective labor.",
    fieldVoiceQuote: "Having a dedicated Word of the Month gives us an operational rhythm of prayer that keeps our local chapters grounded in spiritual depth.",
    fieldVoiceAuthor: "Luis Mercado",
    fieldVoiceRegion: "YFC Americas Team Office",
    update1Title: "WORD DEVOTIONAL ARCHIVE",
    update1Desc: "All monthly spiritual words will be permanently hosted on our regional intranet platform starting on public launch day.",
    update2Title: "SUBMIT ANCHOR SUGGESTIONS",
    update2Desc: "Suggestions are now open for our twelve anchor words of 2027. Coordinate through Mayra or post suggestions directly in the sandbox board.",
    celebrations: [
      "Inaugural monthly focus structure approved by the Area Council.",
      "Devotional layout proof finished and converted into Mailchimp-friendly elements.",
      "12 potential contributors pre-selected from diverse countries to contribute in 2027."
    ]
  },
  {
    id: 'month-december-thread-2026',
    monthName: 'Dec 16',
    year: 2026,
    issueType: 'thread',
    issueEdition: 'The Thread Edition 04 · Christmas',
    contentFocus: 'Christmas · Year Reflection & Inspirational Mercy Stories',
    sendDate: 'December 16',
    submissionDeadline: 'November 20, 2026',
    status: 'planning',
    tasks: [
      { id: 't9', text: 'Coordinate Christmas message from Luis & Jaci Mercado', completed: false },
      { id: 't10', text: 'Review final proofs with Mayra', completed: false }
    ],
    newsletterHeroTitle1: "GLAD",
    newsletterHeroTitle2: "TIDINGS",
    newsletterIntroText: "Incarnate grace entered our world to bring lasting peace. This Christmas, Luis and Jaci Mercado send warm, regional greetings, celebrating the light of Christ in every community.",
    prayerFocus1Title: "Hope Renewed",
    prayerFocus1Desc: "For youth spending holidays in difficult circumstances, in shelters, or separated from family.",
    prayerFocus2Title: "Staff Restoration",
    prayerFocus2Desc: "For deep rest, spiritual replenishment, and physical safety for our team over the holidays.",
    prayerFocus3Title: "Christmas Outreach",
    prayerFocus3Desc: "For Christmas programs and pageants that will invite neighborhood families to chapel.",
    scriptureQuote: "The Word became flesh and made his dwelling among us. We have seen his glory.",
    scripturePassage: "John 1:14",
    scriptureDescr: "The story of Christmas is God drawing near. He did not lead from distance; He took our skin, breathed our air, and carried our sorrows. We celebrate this ultimate communication of love.",
    featStoryTitle: "LIGHT SHINES IN SAN JOSÉ CHOMPING GAPS",
    featStoryDesc: "Our street-outreach team hosted a special Christmas Eve community diner where over 150 street-connected young people received clean coats, warm meals, and the message of Emmanuel.",
    fieldVoiceQuote: "Going to the YFC Christmas dinner made me feel like I belonged to a real family. It was the first time I felt human in years.",
    fieldVoiceAuthor: "Esteban, Street Leader",
    fieldVoiceRegion: "Costa Rica",
    update1Title: "REGIONAL CHRISTMAS CARD",
    update1Desc: "The communication team has designed an elegant, print-ready digital holiday card that you can send directly to your local boards and partner organizations.",
    update2Title: "NEW OFFICE ADDRESS IN EFFECT",
    update2Desc: "Please note that regional paper mailings should now be addressed to our physical hub in San Jose, Costa Rica.",
    celebrations: [
      "150 neighborhood street youth welcomed for Christmas fellowships.",
      "75,000 regional Christmas cards distributed to corporate sponsors.",
      "Over $12,000 in physical winter donation coats distributed."
    ]
  }
];

export const DEFAULT_BRAINSTORM_IDEAS: BrainstormIdea[] = [
  {
    id: 'idea-1',
    text: 'Interview local youth leaders about post-camp conversion statistics.',
    category: 'The Thread',
    createdAt: '2026-05-21'
  },
  {
    id: 'idea-2',
    text: 'A visual newsletter sidebar showing the map of Central/South America growth.',
    category: 'Interactive',
    createdAt: '25-05-2026'
  },
  {
    id: 'idea-3',
    text: '"One Word" testimonies from 10 students across Americas.',
    category: 'Word of Month',
    createdAt: '2026-05-21'
  },
  {
    id: 'idea-4',
    text: 'Special donor spotlight honoring our local community foundations.',
    category: 'Donor Focus',
    createdAt: '2026-05-21'
  }
];

export const INSPIRATIONAL_QUOTES = [
  "You cannot use up creativity. The more you use, the more you have. — Maya Angelou",
  "Design is not just what it looks like and feels like. Design is how it works. — Steve Jobs",
  "Collaboration is the key to unlocking extraordinary ideas and building shared momentum.",
  "Great storytelling builds bridges. Your words connect donors, staff, and youth across the Americas.",
  "Simplicity is the ultimate sophistication. — Leonardo da Vinci"
];
