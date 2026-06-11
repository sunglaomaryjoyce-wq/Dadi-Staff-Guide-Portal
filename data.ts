import { 
  MonitoringTool, 
  CampGuideSection, 
  VoiceQuestion, 
  PrepDocument, 
  StaticSchedule, 
  CommonMistake, 
  FAQItem 
} from './types';

export const monitoringTools: MonitoringTool[] = [
  {
    id: 'jr',
    name: 'Job Responsibility (JR)',
    purpose: 'To check if each department’s JR is updated monthly to reflect accurate divisions of labor and modern personnel matrices.',
    whoPrepares: 'Department OIC (Writes 1 JR per department)',
    whoChecks: 'Monitoring staff / Mary Joyce (on WeDrive)',
    schedule: 'Monthly checking on the 1st of each month. (OICs must update and upload to WeDrive by the 31st of each month)',
    requiredChecks: [
      'Check current JR date representation',
      'Verify accurate current employee count',
      'Identify and highlight retired or resigned employees in grey',
      'Confirm divisions of labor align with active roles'
    ],
    referenceSource: 'HR Department updated employee list and official division of labor framework.',
    reminder: 'CRITICAL: Resigned employees should NOT be deleted from the list. Instead, keep their names for administrative auditing and highlight their rows in grey.',
    fullGuide: 'Each department requires exactly one JR matrix document. It must be updated immediately upon special personnel occurrences such as staff resignations or new hires.'
  },
  {
    id: 'weekly-todo',
    name: 'Weekly To-Do List',
    purpose: 'To monitor whether employees are listing and updating their assigned tasks regularly on Smartsheet.',
    whoPrepares: 'OICs & Group Members (OICs list assigned weekly tasks on Smartsheet; members update dynamic columns)',
    whoChecks: 'Department OICs (checks members), OIC distributes in GC on Mondays',
    schedule: 'OICs list on Friday; Send list to GC on Monday; Daily updates by members; OIC audit, check and notify on Friday afternoon',
    requiredChecks: [
      'Confirm OICs list assigned tasks on Smartsheet every Friday',
      'Verify OICs distribute list to the group chat every Monday morning',
      'Ensure members log real-time progress updates & remarks daily',
      'Check OIC conducted list reviews on Friday afternoon to alert delayed updates'
    ],
    referenceSource: 'Active Weekly Smartsheet Boards and dynamic status logs.',
    reminder: 'OIC must proactively push and notify any group member who fails to edit their columns by Friday noon.',
    fullGuide: 'The Weekly To-Do list is a rolling operational plan. Friday afternoon is the cutoff for absolute OIC verification before weekly closure metrics are computed.'
  },
  {
    id: 'calendar',
    name: 'Work Calendar',
    purpose: 'To ensure employees are scheduling, executing, and logging their active hours daily.',
    whoPrepares: 'All individual employees',
    whoChecks: 'Department OICs reviews weekly (with comments); Mary Joyce conducts monthly random checks',
    schedule: 'Daily recording; OIC Checks weekly; Mary Joyce randomizes check once a month',
    requiredChecks: [
      'Verify employee fills out log entries daily',
      'Check for OIC weekly comment stamps and reviews every Friday',
      'Conduct monthly random checking of 1-2 employees per department'
    ],
    referenceSource: 'Personal digital calendar workspace and OIC audit comments.',
    reminder: 'Mary Joyce randomly selects 1 to 2 employees per department each month to inspect: dates, details, completeness, and whether the logs match actual work output.',
    fullGuide: 'Calendars must not be backfilled at the end of the week. Real-time logging is the key performance index tracked for calendar obedience.'
  },
  {
    id: 'work-plan',
    name: 'Work Plan (OGSA Format)',
    purpose: 'To document, review, and comment on new assignments, tasks, or distinct school projects.',
    whoPrepares: 'Individual Employees (for new tasks/projects); OICs provide review and suggestions',
    whoChecks: 'Mary Joyce checks on WeDrive by the 5th of each month',
    schedule: 'OICs review monthly by the 1st; Mary Joyce checks by the 5th of each month.',
    requiredChecks: [
      'Verify use of the qualitative & descriptive Objectives (O)',
      'Verify quantitative, measurable Goals (G) with targets, revenue, and outputs',
      'Ensure clear Strategies (S) mapped by phases, stages, or methodologies',
      'Ensure Action Plan (A) has a realistic, feasible layout with strict timelines',
      'Confirm draft length is restricted to 1-2 pages maximum'
    ],
    referenceSource: 'Active WeDrive project folders and OIC comment sections.',
    reminder: 'If an employee receives new feedback, adjustments, or supervisor requests, the Work Plan must be updated immediately and re-uploaded to WeDrive to replace old versions.',
    fullGuide: 'Work Plans are dynamic scripts. All projects must align actions directly back to objective qualitative indicators written by stages.'
  },
  {
    id: 'monthly-kpi',
    name: 'Monthly KPI Calculation',
    purpose: 'To systematically track performance indicators and analyze progress gradients.',
    whoPrepares: 'Each individual Employee submits by the 5th; Department OIC reviews and consolidates',
    whoChecks: 'Mary Joyce analyzes consolidated document and emails the COO and GM',
    schedule: 'Monthly. Employees hand in on the 5th of each month.',
    requiredChecks: [
      'Ensure data structures are fully complete with zero blank cells',
      'Check that "N/A" or "/" is used inside fields with no current numeric data',
      'Ensure number formats obey the total accumulate & monthly increase rule',
      'Verify resigned employees stay listed on the KPI sheets, highlighted in grey'
    ],
    referenceSource: 'Consolidated department KPI sheets.',
    reminder: 'Format rules are strict. Do not simply enter single absolute figures without indicating monthly progress change parameters.',
    fullGuide: 'KPI accuracy represents our core metrics to upper management. Mary Joyce compiles these across all departments and distributes directly to the GM and COO.'
  },
  {
    id: 'monthly-reflection',
    name: 'Monthly Work Reflection',
    purpose: 'To evaluate qualitative progress, roadblocks, lessons learned, and highlight monthly breakthroughs.',
    whoPrepares: 'All Employees submit by the 5th; Department OIC reviews and gives feedback',
    whoChecks: 'Mary Joyce forwards to the COO & GM via email',
    schedule: 'Monthly, by the 5th of each month.',
    requiredChecks: [
      'Verify each submission is specific, thorough, and exactly one page in length',
      'Confirm OIC reviewed and appended suggested improvements',
      'Mary Joyce checks compliance before direct forwarding to executive C-level suite'
    ],
    referenceSource: 'Individual WeDrive employee reflection portfolios.',
    reminder: 'General declarations of "everything went well" will be rejected. Reflection must name exact projects and quantitative failures/lessons.',
    fullGuide: 'The monthly reflection is an open bridge between staff and the COO/GM. It must combine critical introspection with strategic solutions for the next month.'
  },
  {
    id: 'perf-evaluation',
    name: 'Performance Evaluation',
    purpose: 'To conduct standardized structural reviews of employee outputs on a quarterly cycle.',
    whoPrepares: 'Employees & OICs (Form + One-on-one sessions)',
    whoChecks: 'OICs & HR Department',
    schedule: 'Quarterly. Assessment periods and completion deadlines include: Q1 (Jan-Mar) by April 10; Q2 (Apr-Jun) by July 10; Q3 (Jul-Sep) by October 10; Q4 (Oct-Dec) by January 10.',
    requiredChecks: [
      'Ensure Q1 evaluation forms are signed and processed by April 10',
      'Incorporate the mandatory 1-on-1 performance review meetings during June (Q2) and December (Q4) checkouts',
      'Document key feedback objectives and goals alignment progress targets'
    ],
    referenceSource: 'HR Performance files, review spreadsheets, and quarterly progress forms.',
    reminder: 'Q2 (July 10) and Q4 (January 10) require interactive face-to-face 1-on-1 reviews. Do not rely solely on digital checklists for these evaluation terms.',
    fullGuide: 'Quarterly reviews build professional trust. The alignment of forms with immediate manager commentary provides direct criteria for promotions and bonuses.'
  },
  {
    id: 'goal-link',
    name: 'Goal Link Portal',
    purpose: 'To keep business needs, company initiatives, and project leader progress indicators aligned.',
    whoPrepares: 'Relevant Personnel & Project Leaders (updates anytime based on active business needs)',
    whoChecks: 'Mary Joyce verifies tracking lists on Monday',
    schedule: 'Updates anytime; Project leaders update progress every Friday; Mary Joyce checks every Monday',
    requiredChecks: [
      'Ensure project leaders update progress columns on or before Friday afternoon close-of-business (COB)',
      'Ensure all related stakeholders populate status cells every Friday',
      'Conduct verification audits on Monday'
    ],
    referenceSource: 'Central company Goal Link platform entries.',
    reminder: 'Never allow Goal Link statuses to stay static for over two weeks. Changes must reflect current operational milestones.',
    fullGuide: 'Goal Link bridges long-term parameters with weekly milestones. Mary Joyce acts as the chief compliance officer monitoring alignment every Monday morning.'
  }
];

export const campGuideSections: CampGuideSection[] = [
  {
    id: 'overview',
    title: 'Camp Overview & Positioning',
    purpose: 'Establish camp fundamentals, target student demographics, and why Clark operates as the optimal camp hub.',
    coordinatorRole: 'Coordinators, OICs, and Sales Reps must convey this unified message to parents and international partner agencies.',
    details: {
      profile: [
        { label: 'Families with Young Children', desc: 'Seeking a highly escorted, protective, and warm first educational trip overseas.' },
        { label: 'First-time English Learners', desc: 'Needing low-pressure dialogs, friendly teacher vibes, and confidence-building activities.' },
        { label: 'Non-English Speakers', desc: 'Requiring constant immersion inside class, restaurants, hotels, and shopping malls.' },
        { label: 'Schools & Sending Agencies', desc: 'Seeking a comprehensive, fully-packaged Manila-to-Clark tour with clear safety standards.' }
      ],
      clarkAdvantages: [
        { title: 'Less Crowded Environment', value: 'Much cleaner air, spacious roads, and less noise stress than congested metropolitan Manila.' },
        { title: 'Manila Gateway Access', value: 'Comfortable 2 to 2.5-hour transfer via private shuttle buses or structured P2P networks.' },
        { title: 'Family Convenience', value: 'Malls (SM City Clark), medical facilities, restaurants, and schools clustered in close proximity.' },
        { title: 'EPI High Proficiency', value: 'Clark, Pampanga has remarkable English interactions in tourism, dining, and daily hospitality.' }
      ]
    }
  },
  {
    id: 'pre-arrival',
    title: 'Pre-Arrival Communication Plan',
    purpose: 'Address parents’ anxiety before departure and ensure full preparation of administrative materials.',
    coordinatorRole: 'Customer Support and Camp OICs must share these assets 3 to 14 days before flight departure.',
    details: [
      { item: 'Welcome Letter', timing: '7-14 Days Before', note: 'Introduces the host coordinators, contact info, and welcome greetings.' },
      { item: 'Full Itinerary Map', timing: '7-14 Days Before', note: 'Outlines daily class timetables, excursions, shopping blocks, and hotel checkouts.' },
      { item: 'Escorted Packing Guide', timing: '7-10 Days Before', note: 'Specifies appropriate clothing, adapters, school gear, mosquito sprays.' },
      { item: 'Airport Arrival Signage', timing: '3-5 Days Before', note: 'Explains exactly where to meet and provides the OIC pickup name logo description.' },
      { item: 'Local Currency Strategy', timing: '3-5 Days Before', note: 'Instructs on peso standards and advise not to exchange large cash at the airport.' }
    ]
  },
  {
    id: 'airport-reception',
    title: 'Airport Reception Procedures',
    purpose: 'Ensure safe welcome, secure baggage consolidation, and warm initial greetings at NAIA Manila.',
    coordinatorRole: 'Airport Reception Staff and Tour Leaders.',
    details: [
      'Monitor incoming flight status before leaving for NAIA Terminal terminals.',
      'Arrive early at designated arrivals holding sectors; prepare high-visibility welcome signs.',
      'Check current guest names roster and count children vs adults.',
      'Greet parents with a warm, caring smile. Introduce the coordinator team.',
      'Coordinate luggage consolidation; double-check tags and bags count.',
      'Perform absolute headcount tracking before guiding families to vehicle ports.',
      'Hand out cold bottled water and basic arrival comfort packs.',
      'Explain the first-day target route and transfer timelines briefly.'
    ]
  },
  {
    id: 'transfer',
    title: 'Manila-to-Clark Transfer Coordination',
    purpose: 'Guarantee a safe, comfortable, and controlled journey to the Clark base hotel.',
    coordinatorRole: 'Transportation Coordinators and Bus Escorts.',
    details: {
      essentials: [
        'Organized Parent-Child groups must always check into pre-arranged private vans or coasters.',
        'Never rely on public bus networks for families carrying bulky suitcases and traveling with small children.',
        'Provide drivers with exact address details, backup maps, and hotel registration cards.',
        'Carry emergency relief kits: pediatric medicines, tissue, wet wipes, and motion sickness bags.'
      ],
      backups: 'NAIA Terminal 3 P2P bus remains available purely for backup instances, but is not recommended for heavy group operations.'
    }
  },
  {
    id: 'arrival-decision',
    title: 'Arrival-Day Route Decision Matrix',
    purpose: 'Select the best first-day itinerary based on flight arrivals, group stamina, and weather conditions.',
    coordinatorRole: 'Lead Operations OIC.',
    details: [
      {
        scenario: 'Flight arrives early morning (Guests energetic)',
        decision: 'Option A: Light SM Mall of Asia (MoA) stopover. Enjoy lunch, rest, catch Manila Bay view photos, and then direct transfer to Clark.'
      },
      {
        scenario: 'Guests are interested in history (Stamina high)',
        decision: 'Option B: Historic Cultural Route. Intramuros and Fort Santiago historic walk, quick lunch, then transfer to Clark.'
      },
      {
        scenario: 'Families want indoor activities for children',
        decision: 'Option C: Manila Ocean Park. Undergo child-friendly marine exhibits, quick seafood dining, and then drive to Clark.'
      },
      {
        scenario: 'Flight arrives late afternoon / evening or storms are active',
        decision: 'DIRECT TO CLARK ROUTE. Skip tours completely. Transition straight to Clark hotel check-in. Rest up and postpone welcome briefing to Day 2 morning.'
      }
    ]
  },
  {
    id: 'souvenir',
    title: 'Souvenir & Shopping Guide',
    purpose: 'Steer families towards safe, high-quality, lightweight, and legally-permissible Filipino gifts.',
    coordinatorRole: 'Tour leaders, Shopping escorts, and Hotel team.',
    details: {
      food: [
        { name: 'Dried Mangoes', scale: 'High', tip: 'Choose sealed, commercial packs only.' },
        { name: 'Banana Chips', scale: 'Medium', tip: 'Affordable, crunchy, popular with classroom peers.' },
        { name: 'Polvoron', scale: 'Medium', tip: 'Philippine milk-crumb treat. Choose individually boxed sets.' },
        { name: 'Pampanga Delicacies', scale: 'Medium', tip: 'San Nicolas cookies, local cashew nuts, and tarts.' }
      ],
      nonFood: [
        { name: 'Jeepney Keychains', scale: 'High', tip: 'Highly iconic, lightweight, perfect for kids\' friends.' },
        { name: 'Tote Bags & Pouches', scale: 'Medium', tip: 'Rattan bags, woven purses. Great for female guests.' },
        { name: 'Pearl Accessories', scale: 'Premium', tip: 'High cultural value. Advise on verified Kultura stores only.' }
      ],
      customsRules: 'CRITICAL Reminder to Parents: Avoid fresh meats, unpackaged seafood, fresh fruits, or fragile glass jars. Ensure everything packed in luggage is professionally sealed and travel-labeled.'
    }
  },
  {
    id: 'currency',
    title: 'Currency Exchange Guidance',
    purpose: 'Guide families to safe, state-verified exchange channels to avoid fraud or bad rates.',
    coordinatorRole: 'OICs, Guest relations staff.',
    details: [
      { step: 'Small Airport Exchange', text: 'Exchange $50–$100 maximum only upon NAIA landing for tiny cash needs.' },
      { step: 'Major Exchange Sector', text: 'Recommend SM Store Forex (inside SM City Clark) or local banks during stable daytime hours.' },
      { step: 'Document Identification', text: 'Remind parents to bring their original Passport to fulfill store KYC requirements.' },
      { step: 'Bill Standards', text: 'Inspect and clean dirty bills. Creased, torn, or ink-stained currency will be rejected by local tellers.' },
      { step: 'Check & Count', text: 'Tell parents to count their Peso bills directly in front of the window before leaving.' }
    ]
  },
  {
    id: 'safety',
    title: 'Service Standards & Safety protocols',
    purpose: 'Set rules for children protection, group coordination, and emergency readiness.',
    coordinatorRole: 'All cooperative staff members.',
    details: {
      standards: [
        'Coordinators must carry a fully stocked emergency pediatric medication kit.',
        'Never allow children to wander out of sight. Keep student badges on at all times.',
        'Ensure clean, bottled table water is served during all meals.',
        'Keep drivers updated on speed limits and prevent tailing.'
      ]
    }
  }
];

export const voiceQuestions: VoiceQuestion[] = [
  { id: 1, category: 'Airport Arrival', english: 'Where is the meeting point?', chinese: '集合地點在哪裡？' },
  { id: 2, category: 'Airport Arrival', english: 'Where is the baggage claim area?', chinese: '行李提領區在哪裡？' },
  { id: 3, category: 'Airport Arrival', english: 'Where is the restroom?', chinese: '洗手間在哪裡？' },
  { id: 4, category: 'Airport Arrival', english: 'Where can we exchange money?', chinese: '我們可以在哪裡兌換貨幣？' },
  { id: 5, category: 'Airport Arrival', english: 'Where can we buy a local SIM card?', chinese: '我們可以在哪裡購買當地的 SIM 卡？' },
  { id: 6, category: 'Airport Arrival', english: 'Can you help us contact our coordinator?', chinese: '可以幫我們聯絡我們的協調員嗎？' },
  
  { id: 7, category: 'Transportation', english: 'Are you our assigned driver?', chinese: '請問您是我們安排的司機嗎？' },
  { id: 8, category: 'Transportation', english: 'Are we going to this hotel address?', chinese: '我們是要去這個飯店地址嗎？' },
  { id: 9, category: 'Transportation', english: 'Can we stop at a restroom?', chinese: '可以停一下讓我們上洗手間嗎？' },
  { id: 10, category: 'Transportation', english: 'Can you lower the air-conditioning?', chinese: '可以把冷氣調小一點嗎？' },
  { id: 11, category: 'Transportation', english: 'What time will the driver pick us up tomorrow?', chinese: '明天司機幾點來接我們？' },
  
  { id: 12, category: 'Hotel', english: 'Can we check in now?', chinese: '我們現在可以辦理入住嗎？' },
  { id: 13, category: 'Hotel', english: 'Is our room ready?', chinese: '我們的房間準備好了嗎？' },
  { id: 14, category: 'Hotel', english: 'What time is breakfast?', chinese: '早餐是幾點？' },
  { id: 15, category: 'Hotel', english: 'What is the Wi-Fi password?', chinese: 'Wi-Fi 密碼是什麼？' },
  { id: 16, category: 'Hotel', english: 'Can someone help us with the room?', chinese: '可以請人協助我們處理房間問題嗎？' },
  
  { id: 17, category: 'Restaurant and Food', english: 'Do you have food for children?', chinese: '你們有適合孩子的餐點嗎？' },
  { id: 18, category: 'Restaurant and Food', english: 'Is this food spicy?', chinese: '這道菜會辣嗎？' },
  { id: 19, category: 'Restaurant and Food', english: 'Can you make it not spicy?', chinese: '可以做成不辣嗎？' },
  { id: 20, category: 'Restaurant and Food', english: 'Does this food have seafood or peanuts?', chinese: '這道菜有海鮮或花生嗎？' },
  
  { id: 21, category: 'Shopping and Souvenirs', english: 'How much is this?', chinese: '這個多少錢？' },
  { id: 22, category: 'Shopping and Souvenirs', english: 'Is this food allowed for international travel?', chinese: '這個食品可以帶出國嗎？' },
  { id: 23, category: 'Shopping and Souvenirs', english: 'Is this already sealed?', chinese: '這個已經密封包裝了嗎？' },
  { id: 24, category: 'Shopping and Souvenirs', english: 'Can we have a receipt?', chinese: '可以給我們收據嗎？' },
  
  { id: 25, category: 'Currency Exchange', english: 'What is the exchange rate today?', chinese: '今天的匯率是多少？' },
  { id: 26, category: 'Currency Exchange', english: 'How much Philippine peso will we receive?', chinese: '我們會收到多少菲律賓披索？' },
  { id: 27, category: 'Currency Exchange', english: 'Is there a service charge?', chinese: '有手續費嗎？' },
  
  { id: 28, category: 'Parent-Child Camp', english: 'Where is the camp meeting area?', chinese: '營隊集合地點在哪裡？' },
  { id: 29, category: 'Parent-Child Camp', english: 'What time does the class start?', chinese: '課程幾點開始？' },
  { id: 30, category: 'Parent-Child Camp', english: 'What time does the class finish?', chinese: '課程幾點結束？' },
  { id: 31, category: 'Parent-Child Camp', english: 'Where should parents wait during class?', chinese: '上課期間家長應該在哪裡等候？' },
  { id: 32, category: 'Parent-Child Camp', english: 'Can parents observe the class?', chinese: '家長可以觀課嗎？' },
  { id: 33, category: 'Parent-Child Camp', english: 'Can you update me about my child’s progress?', chinese: '可以告訴我孩子的學習進展嗎？' },
  
  { id: 34, category: 'Departure', english: 'What time should we leave for the airport?', chinese: '我們幾點應該出發去機場？' },
  { id: 35, category: 'Departure', english: 'Where should we meet the driver?', chinese: '我們應該在哪裡跟司機會合？' },
  { id: 36, category: 'Departure', english: 'Where is the check-in counter?', chinese: '登機報到櫃台在哪裡？' },
  { id: 37, category: 'Departure', english: 'Is this item allowed on the plane?', chinese: '這個物品可以帶上飛機嗎？' }
];

export const prepDocuments: PrepDocument[] = [
  { id: 1, priority: 1, name: 'Dadi Logo File', whyNeeded: 'Prerequisite for high-fidelity branding on standard website header sections and informational sheets.', status: 'Completed' },
  { id: 2, priority: 2, name: 'Website Color & Style Guide', whyNeeded: 'Essential to establish cohesive and professional Dadi corporate branding across components.', status: 'Completed' },
  { id: 3, priority: 3, name: 'Final List of Pages & Router Sitemap', whyNeeded: 'Bypasses repetitive site re-structures on Vercel preview environments.', status: 'Completed' },
  { id: 4, priority: 4, name: 'Final Monitoring Checklists per Tool', whyNeeded: 'Prescribes precise metrics checklists for JRs, To-Do lists, and Calendars directly on WeDrive.', status: 'Completed' },
  { id: 5, priority: 5, name: 'Sample Correct vs. Incorrect Formats', whyNeeded: 'Extremely critical as visual training guides to eliminate invalid inputs immediately.', status: 'In Progress' },
  { id: 6, priority: 6, name: 'Final Template Files (Word/Excel formats)', whyNeeded: 'Provides downloadable templates (JR, Work Plan, KPI sheets, Monthly Reflection) for direct use.', status: 'Pending' },
  { id: 7, priority: 7, name: 'Staff Access & Security Rules Agreement', whyNeeded: 'Controls data safety levels (public, simple password, or SSO authentication constraints).', status: 'In Progress' },
  { id: 8, priority: 8, name: 'Updated HR Department Division of Labor', whyNeeded: 'Supplies real directory pairs to verify against active JR rosters on WeDrive.', status: 'Pending' },
  { id: 9, priority: 9, name: 'Parent-Child English Camp Photos & Media Core', whyNeeded: 'Adds immersive visual aids showing tourist segments can improve partner marketing conversions.', status: 'Pending' },
  { id: 10, priority: 10, name: 'Internal Guide Disclaimer Notice', whyNeeded: 'Protects proprietary corporate knowledge. ("Internal Use Only. For staff operational reference.")', status: 'Completed' }
];

export const staticSchedule: StaticSchedule = {
  frequency: 'Daily',
  items: [
    { toolOrActivity: 'Employee Work Calendars', whoChecks: 'All Employees self-record daily; OICs check weekly', action: 'Update schedules with detailed descriptions directly reflecting completed tasks.' },
    { toolOrActivity: 'Weekly tasks list on Smartsheet', whoChecks: 'OICs add tasks Friday; distribute link Monday GC; members update daily', action: 'Input real-time remarks, accomplishment dates, or pending challenges.' },
    { toolOrActivity: 'Department Job Responsibility (JR)', whoChecks: 'OIC writes 1 document; Mary Joyce checks on the 1st of each month', action: 'Verify numbers, highlight resigned in grey, and save as WeDrive PDF.' },
    { toolOrActivity: 'Work Plan (OGSA layout)', whoChecks: 'All Employees; OICs check by 1st; Mary Joyce reviews WeDrive on the 5th', action: 'Draft new project plans using quantitative targets and stage actions (1-2 pages).' },
    { toolOrActivity: 'Monthly KPI Computation', whoChecks: 'Employees fill by 5th; OICs consolidate; MJ compiles and emails GM/COO', action: 'Populate KPI spreadsheet with running totals and positive monthly delta additions.' },
    { toolOrActivity: 'Monthly Work Reflection', whoChecks: 'Individual staff; OIC edits; Mary Joyce emails to COO/GM on the 5th', action: 'Write exactly 1-page structured breakdown showing project hurdles and solutions.' },
    { toolOrActivity: 'Performance Evaluation', whoChecks: 'HR & Department Managers; completed quarterly', action: 'Track evaluations on April 10, July 10, Oct 10, and Jan 10 (Q2/Q4 include 1-on-1 sessions).' },
    { toolOrActivity: 'Goal Link Updates', whoChecks: 'Project leaders on Friday; Mary Joyce verifies check on Mondays', action: 'Provide progress increments matching long-term tactical enterprise directives.' }
  ]
};

export const commonMistakes: CommonMistake[] = [
  {
    id: 'm1',
    tool: 'Job Responsibility (JR)',
    mistake: 'Removing resigned employees entirely from the Excel rows to keep tables brief.',
    correctWay: 'Retain resigned personnel records for statutory audits; highlight their rows in grey.'
  },
  {
    id: 'm2',
    tool: 'Weekly To-Do List',
    mistake: 'Waiting until Friday evening to fill out task statuses and log completion columns.',
    correctWay: 'Update task progress and custom feedback indicators daily. Friday noon is the checking cutoff.'
  },
  {
    id: 'm3',
    tool: 'Monthly KPI Calculation',
    mistake: 'Reporting raw absolute figures only (e.g., entering "30" for February without referencing January).',
    correctWay: 'Show running total plus net monthly growth in parentheses, such as: "30 (+10)". Use "N/A" or "/" for zero records.'
  },
  {
    id: 'm4',
    tool: 'Work Plan (OGSA)',
    mistake: 'Writing qualitative descriptions in numerical Goals, or listing giant 5-page blueprints.',
    correctWay: 'Objectives must be qualitative description, Goals must be quantitative measure. Limit target to 1–2 pages maximum.'
  },
  {
    id: 'm5',
    tool: 'Work Calendars',
    mistake: 'Leaving description lines empty or writing generic logs like "worked on projects".',
    correctWay: 'Input precise, authentic, daily action records representing the real completed labor.'
  }
];

export const faqItems: FAQItem[] = [
  {
    category: 'Monitoring',
    q: 'When does Mary Joyce check completed Job Responsibilities (JRs)?',
    a: 'Mary Joyce checks WeDrive files on the 1st of each month. OICs must complete all departmental updates on WeDrive by the 31st.'
  },
  {
    category: 'Monitoring',
    q: 'What should we do if there is no data to record on the monthly KPI sheet?',
    a: 'Do not leave the column block completely empty. Use "N/A" or "/" to maintain table hygiene.'
  },
  {
    category: 'English Camp',
    q: 'Why do coordinator teams avoid public buses for NAIA to Clark passenger transfers?',
    a: 'Parents and children travel with multiple large suitcases and may suffer flight exhaustion; private coordinated vans are much safer and represent a premium service.'
  },
  {
    category: 'English Camp',
    q: 'Which souvenir places are recommended for families staying in Clark?',
    a: 'SM City Clark is the main venue; Kultura Filipino (inside SM Clark) offers premium cultural items and verified currency exchange counters.'
  },
  {
    category: 'Access & Platform',
    q: 'Can we apply password protection directly on Vercel?',
    a: 'Yes! Vercel provides Deployment Protection (Vercel Authentication or custom passwords) within site settings. Check your Vercel tier to confirm availability.'
  }
];
