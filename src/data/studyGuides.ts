import type { StudyGuide } from '../types/placement';

export const STUDY_GUIDES: StudyGuide[] = [
  // ==================== QUANTITATIVE APTITUDE ====================
  {
    id: 'guide-quant-percentages',
    track: 'aptitude',
    topic: 'Percentages',
    title: 'Percentages: Multipliers & Successive Change',
    summary:
      'Build percentage intuition from fractions up to multipliers so you solve multi-step campus screening problems without messy equations.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'A percentage simply means "out of 100" — it is a standardized way to compare ratios with different denominators. In campus tests (TCS NQT, Infosys, Accenture), percentages appear directly in pass/fail gaps, salary hikes, data interpretation tables, and indirectly inside Profit & Loss and Compound Interest. Instead of computing x% and adding/subtracting it as two steps, think in terms of scaling multipliers: increasing by 20% means multiplying by 1.20 (or 6/5), and decreasing by 20% means multiplying by 0.80 (or 4/5).',
    stepByStepExplanation: [
      'Start with the anchor: 100% of any quantity is 1x, 50% is 1/2, 25% is 1/4, 10% is 1/10, and 1% is 1/100. Break awkward percentages into easy chunks (e.g., 15% = 10% + 5%, 12.5% = 1/8).',
      'Convert every "increase by r%" into a single multiplier (1 + r/100) and every "decrease by r%" into (1 - r/100). This chains cleanly across multiple steps: final = initial * m1 * m2.',
      'Spot when the base changes! If A is 25% more than B (A = 1.25 B), going back from A to B divides by 1.25 (= 5/4), meaning B = 4/5 of A — which is 20% less, NOT 25% less.',
      'For exam pass/fail word problems, draw a number line around the passing threshold: the percentage gap between two candidates equals the sum of how far one failed below and the other scored above.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Fraction-to-Percent Equivalents',
        detail:
          '1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.67%, 1/8 = 12.5%, 1/12 = 8.33%.',
      },
      {
        label: 'Successive % Change',
        detail:
          'Two sequential changes of a% and b% yield net change = a + b + (a * b) / 100.',
      },
      {
        label: 'Base-Shift Rule',
        detail:
          'If A is x% more than B, then B is [x / (100 + x)] * 100% less than A.',
      },
    ],
    shortcutsOrTraps: [
      'Mistake: Adding +25% and -20% directly as +5%. The second change applies to the NEW value, so 25 - 20 - (25*20)/100 = 0%.',
      'Mistake: Dividing by the new number instead of the original base when computing percentage change: % change = (New - Old) / Old * 100.',
      'Shortcut: Use 100 as an assumed starting value whenever no absolute unit (rupees, marks, liters) is given.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: A laptop price of ₹40,000 increases by 10% in June and decreases by 10% in July. Find the final price.',
        steps: [
          'Convert changes to multipliers: +10% => * 1.10, -10% => * 0.90.',
          'Net multiplier = 1.10 * 0.90 = 0.99 (a 1% net decrease).',
          'Final price = 40,000 * 0.99 = ₹39,600.',
        ],
        answer: '₹39,600 (1% decrease)',
      },
      {
        problem:
          'Placement Level: A candidate gets 32% and fails by 18 marks; another gets 44% and scores 30 marks above passing. Find maximum marks.',
        steps: [
          'Percentage difference = 44% - 32% = 12%.',
          'Marks span around pass mark = 30 - (-18) = 48 marks.',
          '12% of Total = 48 => 1% = 4 => Total = 400.',
        ],
        answer: '400 maximum marks',
      },
    ],
    videoLectures: [
      {
        id: 'vid-quant-pct-1',
        title: 'Percentage — Shortcuts, Multipliers & Exam Tricks',
        channel: 'CareerRide',
        duration: '28 mins',
        focusArea: 'Fraction equivalents, successive change, and pass/fail problems',
        watchUrl: 'https://www.youtube.com/watch?v=RWdNhJWwzSs',
        embedUrl: 'https://www.youtube-nocookie.com/embed/RWdNhJWwzSs',
      },
      {
        id: 'vid-quant-pct-2',
        title: 'Quantitative Aptitude Full Placement Playlist',
        channel: 'CareerRide',
        duration: 'Series',
        focusArea: 'Complete arithmetic progression from basics to TCS/Infosys PYQs',
        watchUrl: 'https://www.youtube.com/results?search_query=CareerRide+Percentage+Aptitude',
      },
    ],
  },
  {
    id: 'guide-quant-profit-loss',
    track: 'aptitude',
    topic: 'Profit & Loss',
    title: 'Profit, Loss, Markup & Discount',
    summary:
      'Learn from scratch how Cost Price, Marked Price, and Selling Price connect so discount and profit percentages never get mixed up.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Every Profit & Loss problem has up to three prices: Cost Price (CP, what the seller pays), Marked Price (MP, the sticker tag), and Selling Price (SP, what the buyer pays). Think of it as a two-hop chain: CP moves up by Markup% to MP, then MP moves down by Discount% to SP. Profit or Loss always compares the final SP back to the original CP.',
    stepByStepExplanation: [
      'Anchor every word problem by labeling the three boxes: CP -> MP -> SP. Profit/Loss% lives on the CP-to-SP bridge; Discount% lives exclusively on the MP-to-SP bridge.',
      'Write SP in two ways when both profit and discount are given: SP = CP * (1 + P/100) AND SP = MP * (1 - D/100). Equating these gives the exact CP/MP ratio immediately.',
      'When no rupee value is given, set CP = 100. Apply markup to get MP, apply discount on MP to get SP, and subtract 100 to read off Profit%.',
      'For "CP of m items = SP of n items", remember: if you recover the cost of 18 items by selling only 15, the remaining 3 items are pure profit on a base of 15 sold => 3/15 = 20%.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Core Profit & Discount Bases',
        detail:
          'Profit% = [(SP - CP) / CP] * 100 (always on CP). Discount% = [(MP - SP) / MP] * 100 (always on MP).',
      },
      {
        label: 'Markup + Discount Net Margin',
        detail:
          'If marked up by M% and discounted by D%, Profit% = M - D - (M * D) / 100.',
      },
      {
        label: 'Quantity Equivalence Shortcut',
        detail:
          'If CP of m items = SP of n items, then SP / CP = m / n, so Gain/Loss% = [(m - n) / n] * 100.',
      },
    ],
    shortcutsOrTraps: [
      'Common mistake: Applying the discount percentage directly to Cost Price instead of Marked Price.',
      'Trap: Selling two items at the SAME SP with +x% profit on one and -x% loss on the other does NOT break even — it ALWAYS yields a net loss of (x^2 / 100)%.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: A dealer marks hardware 50% above CP and gives a 20% discount. Find the profit percentage.',
        steps: [
          'Let CP = 100 => MP = 100 * 1.50 = 150.',
          'Apply 20% discount on MP: SP = 150 * 0.80 = 120.',
          'Profit = 120 - 100 = 20 on CP 100 => 20%.',
        ],
        answer: '20% profit',
      },
      {
        problem:
          'Placement Level: A shopkeeper sells two routers for ₹2,400 each — gaining 20% on the first and losing 20% on the second. Find overall gain/loss%.',
        steps: [
          'CP1 = 2400 / 1.20 = ₹2,000; CP2 = 2400 / 0.80 = ₹3,000.',
          'Total CP = 5,000; Total SP = 4,800 => Net Loss = ₹200.',
          'Loss% = (200 / 5000) * 100 = 4% (matches shortcut x^2/100 = 400/100 = 4%).',
        ],
        answer: '4% net loss',
      },
    ],
    videoLectures: [
      {
        id: 'vid-quant-pl-1',
        title: 'Profit and Loss — Concepts, Markup & Discount Tricks',
        channel: 'CareerRide',
        duration: '26 mins',
        focusArea: 'CP/MP/SP relationships and quantity-equivalence shortcuts',
        watchUrl: 'https://www.youtube.com/watch?v=T2odvmxqi1I',
        embedUrl: 'https://www.youtube-nocookie.com/embed/T2odvmxqi1I',
      },
      {
        id: 'vid-quant-pl-2',
        title: 'Profit and Loss Lesson 1: Introduction & Basics',
        channel: 'Feel Free to Learn',
        duration: '22 mins',
        focusArea: 'Step-by-step foundations for beginners',
        watchUrl: 'https://www.youtube.com/watch?v=-R2U-fak9ws',
        embedUrl: 'https://www.youtube-nocookie.com/embed/-R2U-fak9ws',
      },
    ],
  },
  {
    id: 'guide-quant-ratio',
    track: 'aptitude',
    topic: 'Ratio & Proportion',
    title: 'Ratios, Mixtures & Constant Quantities',
    summary:
      'Understand ratio scaling from first principles and solve mixture, dilution, and partnership problems cleanly.',
    estimatedReadMinutes: 4,
    overviewAndIntuition:
      'A ratio A : B = 3 : 4 does not tell you A is 3 and B is 4 — it tells you A = 3k and B = 4k for some shared scale factor k. Whenever a problem modifies only ONE component of a mixture (say, adding water to milk+water), the OTHER component (milk) keeps the exact same absolute amount. Locking onto that invariant lets you align the before and after ratios in seconds.',
    stepByStepExplanation: [
      'Translate any ratio A:B into concrete parts 3x and 4x only when adding/subtracting absolute amounts; otherwise work with pure parts.',
      'To merge two ratios A:B and B:C, scale each ratio so the bridging variable B has the same number in both (LCM of the two B values).',
      'In mixture problems, identify which ingredient stays untouched, compute its exact liters/grams initially, and match that to its parts in the target ratio.',
      'For repeated draw-and-replace problems ("remove R liters of mixture and refill with water n times"), track the fraction of pure substance remaining after each step: (1 - R/V)^n.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Linking Two Ratios',
        detail:
          'Given A:B and B:C, scale both so the shared B term matches LCM(B1, B2) to get A:B:C.',
      },
      {
        label: 'Constant-Component Mixture Rule',
        detail:
          'If only water is added to a milk-water mix, milk quantity stays identical before and after — scale the new ratio to match milk units.',
      },
      {
        label: 'Repeated Replacement Formula',
        detail:
          'From V liters of pure liquid, replacing R liters with water n times leaves pure liquid = V * (1 - R/V)^n.',
      },
    ],
    shortcutsOrTraps: [
      'Common mistake: Adding raw ratio parts across two different bases (e.g., 2:1 and 1:2) without normalizing to equal quantities first.',
      'Read labels carefully: "ratio of milk to total mixture" vs "ratio of milk to water".',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: If A:B = 2:3 and B:C = 4:5, find A:B:C.',
        steps: [
          'Shared term is B (values 3 and 4); LCM(3, 4) = 12.',
          'Scale A:B by 4 => 8:12. Scale B:C by 3 => 12:15.',
          'Combine directly: A:B:C = 8:12:15.',
        ],
        answer: '8 : 12 : 15',
      },
      {
        problem:
          'Placement Level: A 45L mixture has milk:water = 5:4. How much water must be added to make milk:water = 5:7?',
        steps: [
          'Initial total = 5 + 4 = 9 parts = 45L => 1 part = 5L.',
          'Milk = 25L (unchanged), initial water = 20L.',
          'Target ratio 5:7 keeps milk = 5 parts = 25L, so water must be 7 parts = 35L => Add 35 - 20 = 15L.',
        ],
        answer: '15 liters of water',
      },
    ],
    videoLectures: [
      {
        id: 'vid-quant-ratio-1',
        title: 'Ratio and Proportion — Concepts & Mixture Shortcuts',
        channel: 'CareerRide',
        duration: '24 mins',
        focusArea: 'Merging ratios, partnerships, and mixture problems',
        watchUrl: 'https://www.youtube.com/watch?v=jfoJBivWlnQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/jfoJBivWlnQ',
      },
    ],
  },
  {
    id: 'guide-quant-time-work',
    track: 'aptitude',
    topic: 'Time & Work',
    title: 'Time, Work & Pipes via LCM Units',
    summary:
      'Replace awkward fraction arithmetic (1/A + 1/B) with an intuitive whole-number unit-of-work model.',
    estimatedReadMinutes: 4,
    overviewAndIntuition:
      'Why do Time & Work questions feel slow with fractions? Because adding 1/12 + 1/18 requires finding a common denominator at the end. Instead, pick a convenient total workload upfront—specifically the LCM of the given days (like 36 widgets). Suddenly, "A takes 12 days" simply means A builds 3 widgets/day, and "B takes 18 days" means B builds 2 widgets/day. Working together is just adding 3 + 2 = 5 widgets/day!',
    stepByStepExplanation: [
      'Pick Total Work W = LCM of all individual completion times given in the question.',
      'Compute each person’s (or pipe’s) hourly/daily rate: Rate = W / Time. Mark outlet/drain pipes with a minus sign.',
      'Simulate the timeline phase by phase: multiply combined rate by days worked in Phase 1, subtract from W to get Remaining Work, then divide by the active rate in Phase 2.',
      'For group workforce scaling ("10 engineers build X in 6 days..."), use Work = Workers * Days * Hours * Efficiency.',
    ],
    keyFormulasOrRules: [
      {
        label: 'LCM Total-Work Method',
        detail:
          'Set Total Work W = LCM(t1, t2, ...). Daily efficiency of worker i = W / ti units/day.',
      },
      {
        label: 'Man-Days Equivalence',
        detail:
          '(M1 * D1 * H1) / W1 = (M2 * D2 * H2) / W2 when worker efficiency is uniform.',
      },
      {
        label: 'Pipes & Drain Cisterns',
        detail:
          'Treat inlet pipes as positive rates (+units/hr) and outlet/leak pipes as negative rates (-units/hr).',
      },
    ],
    shortcutsOrTraps: [
      'Common mistake: Averaging times directly — if A takes 10 days and B takes 20 days, together is NOT 15 days; it is 6.67 days!',
      'In alternating-day problems, compute work per 2-day cycle up to just below Total Work, then finish the final day carefully.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Pipe P fills a tank in 10 hrs, Q in 15 hrs, and drain R empties it in 12 hrs. Time to fill if all three open?',
        steps: [
          'Assume tank capacity = LCM(10, 15, 12) = 60 units.',
          'Rates: P = +6/hr, Q = +4/hr, R = -5/hr.',
          'Net rate = 6 + 4 - 5 = +5 units/hr => Time = 60 / 5 = 12 hours.',
        ],
        answer: '12 hours',
      },
      {
        problem:
          'Placement Level: A takes 10 days and B takes 15 days. Together for 3 days, then A leaves. How many more days for B?',
        steps: [
          'Total Work = LCM(10, 15) = 30 units => A = 3/day, B = 2/day.',
          'In 3 days together: 3 * (3 + 2) = 15 units completed.',
          'Remaining = 15 units => B alone needs 15 / 2 = 7.5 days.',
        ],
        answer: '7.5 more days',
      },
    ],
    videoLectures: [
      {
        id: 'vid-quant-tw-1',
        title: 'Time and Work — LCM Shortcut Method',
        channel: 'CareerRide',
        duration: '25 mins',
        focusArea: 'LCM work units, leaving mid-way, and pipes/cisterns',
        watchUrl: 'https://www.youtube.com/watch?v=KE7tQf9spPg',
        embedUrl: 'https://www.youtube-nocookie.com/embed/KE7tQf9spPg',
      },
      {
        id: 'vid-quant-tw-2',
        title: 'Time and Work Step-by-Step Series',
        channel: 'Feel Free to Learn',
        duration: '30 mins',
        focusArea: 'Efficiency ratios and alternating work days',
        watchUrl: 'https://www.youtube.com/watch?v=viKaYznFJbw',
        embedUrl: 'https://www.youtube-nocookie.com/embed/viKaYznFJbw',
      },
    ],
  },
  {
    id: 'guide-quant-probability',
    track: 'aptitude',
    topic: 'Probability',
    title: 'Probability, Dice & Without-Replacement Draws',
    summary:
      'Count sample spaces cleanly, decide when order matters, and use the "1 minus opposite" shortcut.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Probability is simply a fraction: (Number of outcomes you want) / (Total equally likely outcomes). Most errors happen because candidates miscount the denominator—especially forgetting whether items are replaced after picking, or treating two dice rolls like (4,6) and (6,4) as the same outcome when they are physically distinct.',
    stepByStepExplanation: [
      'Define the exact experiment first: rolling two dice has 6 * 6 = 36 ordered outcomes; flipping n coins has 2^n outcomes.',
      'When picking k items at once (or one by one without replacement) and order doesn’t matter, count using Combinations C(n, k) = n! / [k! (n - k)!].',
      'Watch for "at least one" phrasing: listing 1, 2, 3... successes is slow; instead compute 1 - P(none).',
      'Always sanity-check your final probability: it MUST lie between 0 and 1 inclusive.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Complement Shortcut',
        detail:
          'P(at least one success) = 1 - P(zero successes) — vastly faster for multi-draw or multi-coin questions.',
      },
      {
        label: 'Without-Replacement Combinations',
        detail:
          'Choosing k items from n without order: C(n, k) = n! / [k! * (n - k)!].',
      },
      {
        label: 'Two-Dice Sample Space',
        detail:
          '36 ordered pairs (a, b). Sum 10 has 3 ways, sum 11 has 2 ways, sum 12 has 1 way (total 6/36 = 1/6 for sum >= 10).',
      },
    ],
    shortcutsOrTraps: [
      'Common mistake: Multiplying (5/12) * (5/12) when drawing WITHOUT replacement — the second draw must drop both numerator and denominator to (4/11).',
      'For two dice, (5, 6) and (6, 5) are TWO distinct pairs out of 36.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Two fair dice are rolled. Probability that the sum is at least 10?',
        steps: [
          'Total ordered outcomes = 6 * 6 = 36.',
          'Favorable pairs: (4,6), (5,5), (6,4) [10]; (5,6), (6,5) [11]; (6,6) [12] = 6 pairs.',
          'Probability = 6 / 36 = 1 / 6.',
        ],
        answer: '1/6',
      },
      {
        problem:
          'Placement Level: From 4 red, 5 blue, and 3 green chips, 2 are drawn without replacement. Probability both are blue?',
        steps: [
          'Total chips = 12. Ways to pick 2 = C(12, 2) = (12 * 11)/2 = 66.',
          'Ways to pick 2 blue = C(5, 2) = (5 * 4)/2 = 10.',
          'Probability = 10 / 66 = 5 / 33 (or (5/12) * (4/11) = 20/132 = 5/33).',
        ],
        answer: '5/33',
      },
    ],
    videoLectures: [
      {
        id: 'vid-quant-prob-1',
        title: 'Probability — Dice, Cards, Coins & Selection Tricks',
        channel: 'CareerRide',
        duration: '27 mins',
        focusArea: 'Combinations, complement rule, and without-replacement draws',
        watchUrl: 'https://www.youtube.com/watch?v=sNUx4NQR3k0',
        embedUrl: 'https://www.youtube-nocookie.com/embed/sNUx4NQR3k0',
      },
    ],
  },
  {
    id: 'guide-quant-number-system',
    track: 'aptitude',
    topic: 'Number System',
    title: 'Number System: Remainders, Cyclicity & Factorials',
    summary:
      'Replace brute-force exponentiation with modular remainders, last-digit cycles, and prime power counting.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Campus tests love asking questions like "What is the remainder of 7^100 divided by 6?" or "How many trailing zeros are in 100!?". Obviously you cannot compute 7^100 by hand. The core intuition is that remainders and unit digits repeat in short predictable loops (cycles) and obey addition/multiplication rules just like normal integers.',
    stepByStepExplanation: [
      'For remainders of a^n mod m, first reduce the base `a` modulo `m`. Look for `a mod m = +1` or `-1` (e.g., 7 ≡ 1 mod 6, so 7^100 ≡ 1^100 = 1).',
      'For the last (unit) digit of a^n, track only the unit digit of `a` and divide exponent `n` by 4 (the max cycle length). If `n mod 4 == 0`, use power 4.',
      'For trailing zeros in `n!`, a trailing zero comes from 10 = 2 * 5. Since factors of 2 are plentiful, simply count how many multiples of 5, 25, 125... fit inside `n`.',
      'Recall core divisibility shortcuts: 3 & 9 (digit sum), 4 (last 2 digits), 8 (last 3 digits), 11 (alternating digit sum difference divisible by 11).',
    ],
    keyFormulasOrRules: [
      {
        label: 'Unit Digit Cyclicity',
        detail:
          'Digits 0, 1, 5, 6 always repeat; 4 & 9 have cycle 2; 2, 3, 7, 8 have cycle 4 (check exponent mod 4, treating mod 0 as power 4).',
      },
      {
        label: 'Modular Remainder Rule',
        detail:
          '(a * b) mod m = ((a mod m) * (b mod m)) mod m. Negative remainders like -1 become m - 1 at the end.',
      },
      {
        label: 'Trailing Zeros in n!',
        detail:
          'Exponent of 5 in n! = floor(n/5) + floor(n/25) + floor(n/125) + ...',
      },
    ],
    shortcutsOrTraps: [
      'Trap: Treating remainder `0` when dividing exponent by 4 as power 0 (anything^0 = 1, wrong!). Power 4 must be used when exponent is a multiple of 4 (e.g. 2^4 ends in 6, not 1).',
      'Fact check: 1 is neither prime nor composite; 2 is the smallest and only even prime.',
    ],
    workedExamples: [
      {
        problem: 'Foundational: Find the remainder when 9^51 is divided by 8, and trailing zeros in 50!.',
        steps: [
          '9 ≡ 1 (mod 8) => 9^51 ≡ 1^51 = 1 (mod 8).',
          'Trailing zeros in 50! = floor(50/5) + floor(50/25) = 10 + 2 = 12.',
        ],
        answer: 'Remainder 1; 12 trailing zeros',
      },
      {
        problem: 'Placement Level: Find the unit digit of 3^2026.',
        steps: [
          'Cycle of 3 is {3, 9, 7, 1} (length 4).',
          '2026 mod 4 = 2 (since 2024 is divisible by 4).',
          'Take the 2nd item in the cycle: 3^2 = 9.',
        ],
        answer: '9',
      },
    ],
    videoLectures: [
      {
        id: 'vid-quant-ns-1',
        title: 'Number System — Divisibility, Remainders & Unit Digits',
        channel: 'CareerRide',
        duration: '32 mins',
        focusArea: 'Unit digit cyclicity, remainder theorem, and factorials',
        watchUrl: 'https://www.youtube.com/watch?v=39Hbzfik_zw',
        embedUrl: 'https://www.youtube-nocookie.com/embed/39Hbzfik_zw',
      },
    ],
  },

  // ==================== LOGICAL REASONING ====================
  {
    id: 'guide-log-syllogisms',
    track: 'logical',
    topic: 'Syllogisms',
    title: 'Syllogisms: Minimal-Overlap Venn Framework',
    summary:
      'Learn how to draw minimal Venn diagrams from scratch so you never mark a "possible" conclusion as "definitely true".',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Syllogisms test pure deductive rigor: given 2 or 3 premises, which conclusion MUST hold true no matter how the sets are arranged? The golden rule is simple: a conclusion is DEFINITELY TRUE only if there is ZERO way to draw a counter-example diagram that obeys the premises while breaking the conclusion.',
    stepByStepExplanation: [
      'Ignore real-world meanings ("All roses are trees" is treated purely as Set A inside Set B).',
      'Draw the "minimal-overlap" base diagram first: put A inside B for "All A are B", touch only the edges for "Some", and keep circles separate for "No".',
      'Test each conclusion against this minimal diagram. If a conclusion fails even once, it is NOT a definite conclusion.',
      'If BOTH conclusions fail individually, check for an Either-Or pair: same subject & predicate + complementary pair ("Some A are B" & "No A are B", or "All A are B" & "Some A are not B").',
    ],
    keyFormulasOrRules: [
      {
        label: 'Definite Conclusion Rule',
        detail:
          'A definite conclusion follows ONLY if it holds true in EVERY valid Venn diagram, including minimal-overlap cases.',
      },
      {
        label: '"Some A are B" Semantics',
        detail:
          'In placement logic, "Some" means at least one — it does NOT guarantee "Some are not", and does NOT rule out "All".',
      },
      {
        label: 'Either-Or Complementary Pair',
        detail:
          'Same subject & predicate + both individually false + ("Some + No" or "All + Some not") => Either I or II follows.',
      },
    ],
    shortcutsOrTraps: [
      'Classic trap: "All A are B; Some B are C" does NOT mean "Some A are C" — C can overlap only the outer ring of B.',
      'Reversal trap: "All A are B" implies "Some B are A", NOT "All B are A".',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Statements: All servers are machines. No machine is fragile. Conclusion: No server is fragile.',
        steps: [
          'Draw Servers inside Machines.',
          'Draw Fragile completely disjoint from Machines.',
          'Since Servers lie inside Machines, Fragile can never touch Servers.',
        ],
        answer: 'Conclusion definitely follows',
      },
      {
        problem:
          'Placement Level: Statements: All APIs are endpoints. Some endpoints are cached. Conclusions: (I) Some APIs are cached. (II) All cached are endpoints.',
        steps: [
          'Draw APIs inside Endpoints; let Cached touch only the outer edge of Endpoints.',
          'Here APIs and Cached do not touch => (I) fails.',
          'Cached extends outside Endpoints => (II) fails.',
        ],
        answer: 'Neither I nor II follows',
      },
    ],
    videoLectures: [
      {
        id: 'vid-log-syl-1',
        title: 'Syllogism Reasoning Tricks in One Shot',
        channel: 'Aptitude Masterclass',
        duration: '35 mins',
        focusArea: 'Venn diagrams, possibility cases, and Either-Or rules',
        watchUrl: 'https://www.youtube.com/watch?v=oEXykb8toZE',
        embedUrl: 'https://www.youtube-nocookie.com/embed/oEXykb8toZE',
      },
    ],
  },
  {
    id: 'guide-log-seating-blood',
    track: 'logical',
    topic: 'Seating & Blood Relations',
    title: 'Seating Puzzles & Blood Relation Trees',
    summary:
      'Replace mental juggling with clean family-tree symbols and anchor-first slot diagrams.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Seating and blood-relation puzzles are impossible to solve reliably in your head under a 60-second timer. Drawing a structured 2D diagram converts tangled text clues into visual geometry where gaps and contradictions pop out immediately.',
    stepByStepExplanation: [
      'For Blood Relations, sketch generation levels top-to-bottom: vertical lines for parent->child, `=` for married couples, horizontal dashes for siblings, and `(+)` / `(-)` for known genders.',
      'For "Pointing to a person, X says..." prompts, start decoding from the word "MY" inside the quote and walk one relation hop outward per phrase.',
      'For Seating (row or circle), draw empty numbered slots first and place fixed anchors ("C is in the middle", "E is at the right end").',
      'Next place direct neighbor clues ("A is immediate left of C"), and use negative clues ("B is not next to C") last to eliminate remaining empty slots.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Blood Relation Tree Notation',
        detail:
          '(+) male, (-) female, (=) spouse, horizontal line for siblings, vertical arrow for parent -> child.',
      },
      {
        label: 'Anchor-First Seating Strategy',
        detail:
          'Place fixed positions first, adjacent pairs second, and negative exclusions last.',
      },
      {
        label: 'Facing Direction Check',
        detail:
          'Circular facing center: Left = clockwise, Right = counter-clockwise. Linear facing South flips Left/Right relative to North.',
      },
    ],
    shortcutsOrTraps: [
      'Gender trap: Never infer gender from a name ("Kiran", "Sam") — only use explicit relationship words (mother, brother, daughter).',
      'Ambiguity trap: "A is to the left of B" means anywhere left, whereas "immediate left" means directly adjacent.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Pointing to a photo, Aarav says "He is the only son of my grandfather’s only daughter" (Aarav has no siblings). Who is in the photo?',
        steps: [
          'Start at "my": Aarav’s grandfather’s only daughter = Aarav’s mother.',
          'Her only son (with no siblings) = Aarav himself.',
        ],
        answer: 'Aarav himself',
      },
      {
        problem:
          'Placement Level: 5 friends A, B, C, D, E face North. C is center, A is immediate left of C, E is right end, B is not next to C. Who sits at extreme left?',
        steps: [
          'Slots 1..5: _ , _ , C , _ , E.',
          'A is immediate left of C => Slot 2 = A: _ , A , C , _ , E.',
          'Remaining slots 1 and 4; B cannot sit next to C (slot 4) => B = slot 1, D = slot 4.',
        ],
        answer: 'B sits at extreme left',
      },
    ],
    videoLectures: [
      {
        id: 'vid-log-seat-1',
        title: 'Seating Arrangement & Blood Relation Puzzles',
        channel: 'YouTube Placement Prep',
        duration: '25 mins',
        focusArea: 'Circular/linear seating anchors and family tree decoding',
        watchUrl: 'https://www.youtube.com/results?search_query=seating+arrangement+and+blood+relation+placement+tricks',
      },
    ],
  },
  {
    id: 'guide-log-series',
    track: 'logical',
    topic: 'Number & Letter Series',
    title: 'Number, Letter & Coding Series Patterns',
    summary:
      'Diagnose sequence rules in 20 seconds using difference tables, square/cube neighbors, and alphabet positions.',
    estimatedReadMinutes: 4,
    overviewAndIntuition:
      'Every number or letter series follows a concise generator rule. Rather than staring randomly at the numbers, follow a fixed diagnostic funnel: growth rate tells you immediately whether the rule is addition (slow growth), multiplication/powers (rapid growth), or two interleaved sequences (oscillating values).',
    stepByStepExplanation: [
      'Look at how fast the series grows: steady small jumps suggest +/- differences; doubling/tripling jumps suggest `*k ± c` or squares/cubes.',
      'Write the first differences between adjacent terms right beneath the gaps; if they aren’t constant, write the second differences.',
      'Check proximity to perfect squares (1, 4, 9, 16, 25, 36, 49...) and cubes (1, 8, 27, 64, 125...) — patterns like `n^2 - 1` or `n^3 + n` are very common.',
      'For letter/word coding, convert letters to numbers 1–26 using EJOTY (5, 10, 15, 20, 25) and compare shifts position by position (forward or reversed).',
    ],
    keyFormulasOrRules: [
      {
        label: '3-Check Number Series Scan',
        detail:
          '(1) First & second differences; (2) Ratios (*k ± c); (3) Square/cube offsets (n^2 ± k or n^3 ± k).',
      },
      {
        label: 'EJOTY Alphabet Anchor',
        detail:
          'E=5, J=10, O=15, T=20, Y=25. Opposite letter pairs always sum to 27 (A=1 <-> Z=26, C=3 <-> X=24).',
      },
      {
        label: 'Alternating Twin Series',
        detail:
          'If values rise and fall irregularly, separate odd positions (1st, 3rd, 5th) and even positions (2nd, 4th, 6th).',
      },
    ],
    shortcutsOrTraps: [
      'Trap: Missing reversed-word coding — always check if the code reverses the word before shifting letters.',
      'Check prime number gaps (2, 3, 5, 7, 11, 13) when differences skip 9.',
    ],
    workedExamples: [
      {
        problem: 'Foundational: Find the next term in 3, 8, 15, 24, 35, ?',
        steps: [
          'First differences: +5, +7, +9, +11.',
          'Next difference is +13 => 35 + 13 = 48 (also n^2 - 1 for n=2..7).',
        ],
        answer: '48',
      },
      {
        problem: 'Placement Level: If CLOUD -> DMPVE, how is STACK coded?',
        steps: [
          'Compare C->D (+1), L->M (+1), O->P (+1), U->V (+1), D->E (+1).',
          'Shift each letter of STACK by +1: S->T, T->U, A->B, C->D, K->L.',
        ],
        answer: 'TUBDL',
      },
    ],
    videoLectures: [
      {
        id: 'vid-log-ser-1',
        title: 'Number Series & Coding-Decoding Placement Tricks',
        channel: 'CareerRide',
        duration: '22 mins',
        focusArea: 'Difference layers, square/cube patterns, and letter shifts',
        watchUrl: 'https://www.youtube.com/results?search_query=CareerRide+number+series+and+coding+decoding',
      },
    ],
  },
  {
    id: 'guide-log-data-sufficiency',
    track: 'logical',
    topic: 'Data Sufficiency',
    title: 'Data Sufficiency: The Uniqueness Discipline',
    summary:
      'Master the strict isolation protocol so you never accidentally leak Statement I facts while evaluating Statement II.',
    estimatedReadMinutes: 4,
    overviewAndIntuition:
      'Data Sufficiency tests judgment rather than heavy calculation: "Do we have ENOUGH information to guarantee a single definite answer?" You don’t always have to finish the arithmetic—you just need to prove whether a unique answer exists or whether multiple conflicting possibilities remain.',
    stepByStepExplanation: [
      'Read the target question first and note what counts as a valid answer (a single unique number, OR a definite Yes / definite No).',
      'Cover Statement II completely and test Statement I alone. Try plugging in 2 different test values to see if you can get two different answers (if yes => Insufficient!).',
      'Now completely FORGET Statement I, cover it, and test Statement II alone using the same 2-value counterexample check.',
      'Only if NEITHER statement works alone, combine I + II together and test whether a single unique answer is forced.',
    ],
    keyFormulasOrRules: [
      {
        label: '4-Step Isolation Protocol',
        detail:
          'Test I alone -> Forget I and test II alone -> Combine only if both fail -> Check uniqueness.',
      },
      {
        label: 'Yes/No Sufficiency Rule',
        detail:
          'A definite "NO" is JUST as sufficient as a definite "YES". It is insufficient ONLY when both Yes and No are possible.',
      },
    ],
    shortcutsOrTraps: [
      'Uniqueness trap: "What is x?" given "x^2 = 16" is INSUFFICIENT because x could be +4 or -4.',
      'Carry-over trap: Subconsciously assuming x > 0 from Statement I while testing Statement II alone.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Is integer x divisible by 6? (I) x is divisible by 3. (II) x is even.',
        steps: [
          'Test I alone: x = 9 gives No, x = 6 gives Yes => Insufficient.',
          'Test II alone: x = 4 gives No, x = 6 gives Yes => Insufficient.',
          'Combine I + II: divisible by both coprime factors 2 and 3 => always divisible by 6 (definite Yes).',
        ],
        answer: 'Both statements together are sufficient',
      },
      {
        problem:
          'Placement Level: What is the value of integer x? (I) x^2 = 25. (II) x > 0.',
        steps: [
          'Test I alone: x = +5 or -5 (not unique => Insufficient).',
          'Test II alone: infinitely many positive integers => Insufficient.',
          'Combine I + II: x = +5 uniquely.',
        ],
        answer: 'Both statements together are sufficient',
      },
    ],
    videoLectures: [
      {
        id: 'vid-log-ds-1',
        title: 'Data Sufficiency — Concepts, Traps & Examples',
        channel: 'CareerRide',
        duration: '20 mins',
        focusArea: 'Statement isolation and Yes/No sufficiency rules',
        watchUrl: 'https://www.youtube.com/watch?v=TPa4N_73Ta0',
        embedUrl: 'https://www.youtube-nocookie.com/embed/TPa4N_73Ta0',
      },
    ],
  },

  // ==================== VERBAL ABILITY ====================
  {
    id: 'guide-verb-grammar',
    track: 'verbal',
    topic: 'Grammar & Error Spotting',
    title: 'Core Grammar Rules & High-Frequency Error Traps',
    summary:
      'Build a reliable grammar checklist covering subject-verb agreement, auxiliary verbs, and modifier errors tested in placement drives.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Campus verbal sections don’t test obscure linguistics—they repeat ~8 core structural patterns disguised inside long corporate or technical sentences. Once you learn to strip away distracting middle phrases ("along with...", "of the microservices..."), the true subject and verb sit right next to each other and errors become obvious.',
    stepByStepExplanation: [
      'Find the core Subject and main Verb first by mentally crossing out prepositional phrases ("of...", "along with...", "including...").',
      'Check Subject-Verb Agreement: singular subjects need singular verbs (`is/was/has/runs`), and for `Neither A nor B` / `Either A or B`, match the verb to the closer noun B.',
      'Check Auxiliary + Verb pairs: `did/does/do` always take base verb V1 (`did not run`); `has/have/had` take past participle V3 (`had run`).',
      'Verify Parallelism and Pronouns: items in a list (`designing, testing, and deploying`) must share grammatical form, and singular subjects (`Each`, `Everyone`) take singular pronouns (`its/his/her`, not `their` in formal placement tests).',
    ],
    keyFormulasOrRules: [
      {
        label: 'Proximity Rule (Neither...nor / Either...or)',
        detail:
          'The verb agrees with the subject CLOSER to the verb: "Neither the lead nor the interns WERE aware."',
      },
      {
        label: 'Did / Does / Do + Base Verb (V1)',
        detail:
          'Always follow "did not" with base V1 ("did not run", never "did not ran").',
      },
      {
        label: 'Singular Indefinite Pronouns',
        detail:
          'Each, Everyone, Somebody, Neither (alone), and "One of the [plural noun]" always take a SINGULAR verb.',
      },
    ],
    shortcutsOrTraps: [
      'Trap: "One of the servers ARE down" — wrong! The subject is "One", so it must be "IS down".',
      'Trap: "Along with / as well as / together with" does NOT create a plural subject ("The manager, along with two interns, IS attending").',
    ],
    workedExamples: [
      {
        problem: 'Foundational: Fix "The engineer did not ran the migration checks beforehand."',
        steps: [
          'Auxiliary "did" already marks past tense.',
          'Main verb must be base form V1 ("run").',
        ],
        answer: '"The engineer did not run the migration checks beforehand."',
      },
      {
        problem: 'Placement Level: Spot the error in "Each of the microservice containers have their own config."',
        steps: [
          'Strip "of the microservice containers" -> core subject is "Each" (singular).',
          'Replace plural verb "have" with "has" and "their" with "its".',
        ],
        answer: '"Each of the microservice containers has its own config."',
      },
    ],
    videoLectures: [
      {
        id: 'vid-verb-gram-1',
        title: 'Sentence Correction & Error Spotting Concepts + PYQs',
        channel: 'Yash Sir (Placement Verbal)',
        duration: '40 mins',
        focusArea: 'Subject-verb agreement, tenses, modifiers, and elimination',
        watchUrl: 'https://www.youtube.com/watch?v=Lg3DEyjTG-8',
        embedUrl: 'https://www.youtube-nocookie.com/embed/Lg3DEyjTG-8',
      },
      {
        id: 'vid-verb-gram-2',
        title: 'Complete Verbal Ability Masterclass for Placements',
        channel: 'Yash Sir (Placement Verbal)',
        duration: '1 hr+',
        focusArea: 'End-to-end verbal strategy for TCS, Infosys, Accenture & Wipro',
        watchUrl: 'https://www.youtube.com/watch?v=_dlVZRQE58c',
        embedUrl: 'https://www.youtube-nocookie.com/embed/_dlVZRQE58c',
      },
    ],
  },
  {
    id: 'guide-verb-reading',
    track: 'verbal',
    topic: 'Reading & Inference',
    title: 'Reading Comprehension & Inference Approach',
    summary:
      'Extract passage logic quickly and eliminate extreme, distorted, or unsupported options with precision.',
    estimatedReadMinutes: 4,
    overviewAndIntuition:
      'In Reading Comprehension (RC), wrong options are rarely absurd—they usually borrow exact buzzwords from the paragraph while subtly twisting the author’s claim into an extreme ("always", "never") or dragging in outside assumptions. Learning to spot contrast words ("While", "However", "Yet") unlocks the passage’s true thesis immediately.',
    stepByStepExplanation: [
      'Read the passage once for structure, circling contrast pivots ("While X helps..., premature use causes Y") — the author’s real point almost always follows the pivot.',
      'Summarize the paragraph in 1 short mental sentence before looking at the 4 options.',
      'Eliminate options containing absolute extremes ("always", "never", "eliminates completely") unless the text explicitly guarantees them.',
      'Verify the surviving choice strictly against what the text states — never pick an option just because it is true in real-world software engineering.',
    ],
    keyFormulasOrRules: [
      {
        label: '2-Step Active Reading Pass',
        detail:
          'Spot Topic + Contrast Pivot ("While", "However") first, then summarize the main trade-off before reading choices.',
      },
      {
        label: 'Inference = Strictly Supported Fact',
        detail:
          'An inference must be 100% backed by the passage without outside assumptions.',
      },
    ],
    shortcutsOrTraps: [
      'Extreme-word trap: "Microservices should NEVER be used" vs passage saying "premature splitting hurts small startups".',
      'Cause-reversal trap: Swapping cause and effect using identical words from the paragraph.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: "Adding rate limiting helped mitigate the traffic spike." Closest meaning of "mitigate"?',
        steps: [
          'Traffic spikes still hit the server, so rate limiting didn’t delete traffic.',
          '"Mitigate" means reduce severity => "alleviate" (not "eliminate completely").',
        ],
        answer: 'Alleviate',
      },
      {
        problem:
          'Placement Level: "While microservices help large teams deploy independently, premature splitting adds latency and debugging overhead for small startups." Inference?',
        steps: [
          'Contrast pivot "While... premature splitting..." shows conditional benefit.',
          'Therefore, architecture complexity should match team scale and maturity.',
        ],
        answer: 'Architectural complexity should match team scale and operational maturity',
      },
    ],
    videoLectures: [
      {
        id: 'vid-verb-rc-1',
        title: 'Verbal Ability & Reading Comprehension Practice Series',
        channel: 'Placement Verbal Prep',
        duration: '35 mins',
        focusArea: 'Passage skimming, inference traps, and time management',
        watchUrl: 'https://www.youtube.com/watch?v=x3_D-ZIX5ic',
        embedUrl: 'https://www.youtube-nocookie.com/embed/x3_D-ZIX5ic',
      },
    ],
  },
  {
    id: 'guide-verb-parajumbles',
    track: 'verbal',
    topic: 'Para Jumbles & Vocabulary',
    title: 'Para Jumbles & Contextual Vocabulary',
    summary:
      'Solve scrambled paragraphs by locking mandatory two-sentence pairs instead of testing every permutation.',
    estimatedReadMinutes: 4,
    overviewAndIntuition:
      'Four sentences have 24 possible orders, so testing combinations blindly wastes time. Instead, treat sentences like puzzle pieces with connectors: pronouns ("This", "They"), transitions ("Consequently", "However"), and Problem -> Diagnosis -> Fix -> Outcome storytelling create unbreakable 2-sentence pairs that immediately eliminate 3 out of 4 MCQ choices.',
    stepByStepExplanation: [
      'Scan for the Opening sentence: it introduces a noun/topic cleanly without starting with dangling pronouns ("This", "Such", "It") or transition words ("Therefore", "However").',
      'Pair Pronouns back to their Nouns (e.g., "An N+1 query..." -> "...replaced those loop queries").',
      'Arrange technical narratives chronologically: Problem -> Diagnosis -> Action/Fix -> Result ("Consequently...").',
      'Use the MCQ options to confirm your locked pairs instead of building from scratch.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Mandatory Pair Signals',
        detail:
          'Noun -> Pronoun, Full Name -> Acronym, Problem -> Diagnosis -> Fix -> Result ("Consequently").',
      },
      {
        label: 'Opening & Closing Clues',
        detail:
          'Openers have no dangling pronouns; closers often summarize impact using "Therefore", "Thus", or "Consequently".',
      },
    ],
    shortcutsOrTraps: [
      'Trap: Starting a paragraph with "However" or "Consequently" — those require a preceding contrast or cause.',
    ],
    workedExamples: [
      {
        problem:
          'Placement Level: Order: (P) Consequently, latency dropped 45%. (Q) Profiling showed an N+1 query. (R) API latency doubled after launch. (S) We replaced loop queries with a batched join.',
        steps: [
          'Opener introduces problem: R (latency doubled).',
          'Diagnosis follows problem: Q (profiling showed N+1).',
          'Fix follows diagnosis: S (batched join); Result closes: P (Consequently...).',
        ],
        answer: 'R-Q-S-P',
      },
    ],
    videoLectures: [
      {
        id: 'vid-verb-pj-1',
        title: 'Verbal Ability Complete Course (Para Jumbles + Vocab)',
        channel: 'Yash Sir (Placement Verbal)',
        duration: '1 hr+',
        focusArea: 'Mandatory pair techniques for Para Jumbles and contextual vocab',
        watchUrl: 'https://www.youtube.com/watch?v=_dlVZRQE58c',
        embedUrl: 'https://www.youtube-nocookie.com/embed/_dlVZRQE58c',
      },
    ],
  },

  // ==================== CORE CS & ENGINEERING ====================
  {
    id: 'guide-cs-dsa',
    track: 'core-cs',
    topic: 'DSA',
    title: 'DSA: Data Structures & Complexity Cheat Sheet',
    summary:
      'Build a mental map of how Arrays, Hash Maps, Stacks, Heaps, and Trees work under the hood and when to pick each.',
    estimatedReadMinutes: 6,
    overviewAndIntuition:
      'Data Structures & Algorithms is all about organizing data in memory to make the operations your program repeats most often as fast as possible. Arrays give instant index jumps but slow middle inserts; Hash Maps give O(1) average key lookup without ordering; Balanced Trees keep keys sorted at O(log n); Heaps give instant access to the min or max element.',
    stepByStepExplanation: [
      'Start from the operations you need: if you need key-value lookup, reach for a Hash Map; if you need sorted range queries or predecessor/successor, use a Balanced BST.',
      'Understand why trees degrade: inserting sorted keys `1, 2, 3, 4, 5` into a plain BST builds a straight chain of height n (O(n) search); self-balancing AVL/Red-Black trees rotate nodes to keep height O(log n).',
      'Connect tree traversals to use cases: Inorder (Left-Root-Right) visits BST keys in ascending order; BFS (Queue) finds shortest paths in unweighted graphs; DFS (Stack/Recursion) explores connected components and cycles.',
      'Distinguish average vs worst-case complexity (e.g., QuickSort O(n log n) avg vs O(n^2) worst; HashMap O(1) avg vs O(n) collision worst).',
    ],
    keyFormulasOrRules: [
      {
        label: 'Lookup & Update Complexities',
        detail:
          'Hash Map: O(1) avg, O(n) worst. Balanced BST (AVL/RB): O(log n) worst. Skewed BST: O(n) worst. Heap: O(1) peek, O(log n) push/pop, O(n) bottom-up build.',
      },
      {
        label: 'Binary Tree Traversals',
        detail:
          'Inorder (L-Root-R) on a BST outputs sorted keys. Preorder serializes structure. Level-order (BFS) finds shortest unweighted path.',
      },
      {
        label: 'Sorting Baselines',
        detail:
          'Merge Sort: O(n log n) worst, O(n) space, stable. Quick Sort: O(n log n) avg, O(n^2) worst, in-place.',
      },
    ],
    shortcutsOrTraps: [
      'Common mistake: Thinking bottom-up `buildHeap` (Floyd’s algorithm) takes O(n log n). Most nodes sit near the leaves and sift down 0–1 levels, summing to O(n).',
      'Auxiliary Min-Stack stores the running minimum alongside each push so `getMin()` stays O(1).',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Why does searching an unbalanced BST degrade to O(n), and what fixes it?',
        steps: [
          'Inserting already-sorted keys puts every new node as a right child, creating height = n.',
          'Self-balancing trees (AVL, Red-Black) perform O(1) rotations to maintain height O(log n).',
        ],
        answer: 'Height becomes n (skewed list); AVL/Red-Black balancing restores O(log n)',
      },
      {
        problem:
          'Placement Level: How do you design a Stack supporting push, pop, top, and getMin all in O(1)?',
        steps: [
          'Maintain a second stack `minStack` (or store `(val, currentMin)` pairs).',
          'On push(x), push `min(x, minStack.peek())` onto `minStack`; pop both together.',
        ],
        answer: 'Min-Stack using an auxiliary running-minimum stack',
      },
    ],
    videoLectures: [
      {
        id: 'vid-cs-dsa-1',
        title: 'Time and Space Complexity | Big-O Notation',
        channel: "Jenny's Lectures CS/IT",
        duration: '25 mins',
        focusArea: 'Asymptotic notation, loop analysis, and recurrence intuition',
        watchUrl: 'https://www.youtube.com/watch?v=5_Yh7uW0a3A',
        embedUrl: 'https://www.youtube-nocookie.com/embed/5_Yh7uW0a3A',
      },
      {
        id: 'vid-cs-dsa-2',
        title: 'Striver A2Z DSA Course Overview & Roadmap',
        channel: 'take U forward (Striver)',
        duration: '30 mins',
        focusArea: 'Complete placement DSA sequence from basics to trees & DP',
        watchUrl: 'https://www.youtube.com/watch?v=RRVYpIET_RU',
        embedUrl: 'https://www.youtube-nocookie.com/embed/RRVYpIET_RU',
      },
    ],
  },
  {
    id: 'guide-cs-oop',
    track: 'core-cs',
    topic: 'OOP',
    title: 'OOP Pillars, Dynamic Dispatch & SOLID',
    summary:
      'Understand objects, vtables, runtime polymorphism, and SOLID principles for both MCQs and technical interviews.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Object-Oriented Programming groups data and the methods that safely operate on it behind clear boundaries. Campus interviews test whether you truly understand HOW polymorphism works at runtime (not just textbook definitions): when a `Shape*` pointer points to a `Circle` object, how does the runtime know to call `Circle::draw()` instead of `Shape::draw()`?',
    stepByStepExplanation: [
      'Master the 4 Pillars cleanly: Encapsulation (hiding internal state behind controlled methods), Abstraction (exposing essential behavior without implementation noise), Inheritance (reusing/extending base contracts), and Polymorphism (same interface, different concrete behavior).',
      'Separate Compile-time Polymorphism (method/operator overloading resolved by parameter types at compile time) from Runtime Polymorphism (overridden virtual methods resolved via vtable pointer at runtime).',
      'Know Abstract Class vs Interface: abstract classes can hold state fields and shared constructors; interfaces define pure capability contracts.',
      'Connect OOP to SOLID: Liskov Substitution Principle (LSP) means any subclass must work cleanly wherever the parent class is expected without throwing surprises.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Compile-Time vs Runtime Polymorphism',
        detail:
          'Overloading = compile-time. Overriding = runtime dynamic dispatch via vtable (`virtual` in C++, non-static/non-final instance methods in Java).',
      },
      {
        label: 'Abstract Class vs Interface',
        detail:
          'Abstract class shares partial state/implementation ("is-a"); Interface defines capability contracts ("can-do") supporting multiple inheritance of behavior.',
      },
      {
        label: 'SOLID Essentials',
        detail:
          'SRP (one reason to change), OCP (extend without modifying), LSP (subtypes honor base contracts), ISP (focused interfaces), DIP (depend on abstractions).',
      },
    ],
    shortcutsOrTraps: [
      'C++ Trap: Missing `virtual` on a base-class destructor causes only the base destructor to run when deleting a derived object via base pointer (memory leak).',
      'Java Trap: `static` and `private` methods cannot be overridden — they use static/compile-time binding (method hiding).',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: `Base* ptr = new Derived(); ptr->show();` — which `show()` runs in C++ vs Java?',
        steps: [
          'In Java, instance methods are virtual by default => `Derived.show()` runs.',
          'In C++, `Derived::show()` runs ONLY if `Base::show()` is marked `virtual`; otherwise static binding runs `Base::show()`.',
        ],
        answer: 'Java: Derived; C++: Derived if `virtual`, else Base',
      },
      {
        problem:
          'Placement Level: Why does a `Square` subclass overriding `Rectangle.setWidth()` often violate Liskov Substitution (LSP)?',
        steps: [
          'Callers of `Rectangle` expect `setWidth(5)` and `setHeight(4)` to stay independent (area = 20).',
          'If `Square` forces height = width, area unexpectedly becomes 16, breaking the parent contract.',
        ],
        answer: 'Subclasses must preserve behavioral invariants expected of the base type',
      },
    ],
    videoLectures: [
      {
        id: 'vid-cs-oop-1',
        title: 'Java OOPs in One Shot (4 Pillars, Polymorphism & Interfaces)',
        channel: 'Apna College',
        duration: '1 hr 15 mins',
        focusArea: 'Encapsulation, inheritance, runtime polymorphism, and abstractions',
        watchUrl: 'https://www.youtube.com/watch?v=bSrm9RXwBaI',
        embedUrl: 'https://www.youtube-nocookie.com/embed/bSrm9RXwBaI',
      },
      {
        id: 'vid-cs-oop-2',
        title: 'C++ OOPs Tutorial in One Shot',
        channel: 'Apna College',
        duration: '1 hr',
        focusArea: 'Classes, constructors, virtual functions, and destructors in C++',
        watchUrl: 'https://www.youtube.com/watch?v=gwLyc-d_9ho',
        embedUrl: 'https://www.youtube-nocookie.com/embed/gwLyc-d_9ho',
      },
    ],
  },
  {
    id: 'guide-cs-dbms',
    track: 'core-cs',
    topic: 'DBMS',
    title: 'DBMS: ACID, Normalization & B-Tree Indexing',
    summary:
      'Learn how relational databases prevent data anomalies, survive crashes with ACID, and accelerate reads using B-Trees.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Databases exist to store shared data safely under concurrent users and sudden crashes while still answering queries fast. Normalization eliminates redundant copies that cause update anomalies; ACID transactions guarantee bank transfers never leave money half-moved; B-Tree indexes act like a sorted book index so queries don’t scan millions of rows one by one.',
    stepByStepExplanation: [
      'Understand anomalies first: if you store `(StudentID, Course, DeptPhone)` in one table, updating `DeptPhone` in 1 row but not others creates inconsistency. Normalization splits tables cleanly.',
      'Walk the Normal Form ladder: 1NF (atomic cells, no repeating lists) -> 2NF (no partial dependency on part of a composite key) -> 3NF (no transitive dependency `Key -> NonKey1 -> NonKey2`) -> BCNF (every determinant is a superkey).',
      'Memorize ACID by role: Atomicity (rollback on failure via Write-Ahead Log), Consistency (constraints stay valid), Isolation (concurrent transactions don’t leak dirty reads), Durability (committed data survives power loss).',
      'Understand B-Tree Indexing trade-offs: faster reads (`O(log n)` instead of `O(n)` table scan) at the cost of extra disk/RAM and slower writes (`INSERT/UPDATE/DELETE` must update the B-Tree too).',
    ],
    keyFormulasOrRules: [
      {
        label: 'ACID Properties',
        detail:
          'Atomicity (all-or-nothing via WAL), Consistency (valid invariants), Isolation (concurrency control), Durability (persisted on non-volatile disk).',
      },
      {
        label: 'Normalization Ladder',
        detail:
          '1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency between non-prime attributes. BCNF: every determinant is a superkey.',
      },
      {
        label: 'B-Tree Indexing Trade-off',
        detail:
          'Speeds up SELECT/WHERE/JOIN from O(n) scan to O(log n), but slows down INSERT/UPDATE/DELETE and consumes extra storage.',
      },
    ],
    shortcutsOrTraps: [
      'Leftmost Prefix Trap: A composite index on `(dept_id, salary)` speeds up `WHERE dept_id = 5` and `WHERE dept_id = 5 AND salary > 50000`, NOT `WHERE salary > 50000` alone.',
      '3NF vs BCNF: Every BCNF table is in 3NF, but not every 3NF table satisfies BCNF.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Relation R(A, B, C) is in 2NF and has functional dependencies A -> B and B -> C (with A as the sole candidate key). Is R in 3NF?',
        steps: [
          'C depends on non-prime attribute B, which depends on key A (transitive dependency A -> B -> C).',
          '3NF forbids transitive dependencies of non-prime attributes on candidate keys.',
        ],
        answer: 'No — R is in 2NF, not 3NF',
      },
      {
        problem:
          'Placement Level: Why shouldn’t you put an index on every column of a write-heavy `AuditLogs` table?',
        steps: [
          'Every `INSERT` must update every index’s B-Tree structure on disk.',
          'Write latency increases and storage bloats while rare reads gain little.',
        ],
        answer: 'Indexes accelerate reads at the expense of write amplification and storage overhead',
      },
    ],
    videoLectures: [
      {
        id: 'vid-cs-dbms-1',
        title: 'DBMS Complete Playlist (Normalization, ACID, Transactions & Indexing)',
        channel: 'Gate Smashers',
        duration: 'Full Playlist',
        focusArea: '1NF–BCNF normalization, ACID guarantees, and B-Tree indexing',
        watchUrl: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y',
        embedUrl:
          'https://www.youtube-nocookie.com/embed/videoseries?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y',
      },
    ],
  },
  {
    id: 'guide-cs-sql',
    track: 'core-cs',
    topic: 'SQL',
    title: 'SQL Execution Order, Joins & Aggregations',
    summary:
      'Trace any SQL query accurately by executing clauses in the database engine’s logical order rather than top-to-bottom.',
    estimatedReadMinutes: 4,
    overviewAndIntuition:
      'Beginners read SQL top-to-bottom starting at `SELECT`, which leads to classic bugs like using a `SELECT` alias inside `WHERE` or mixing up `WHERE` and `HAVING`. In reality, the SQL engine first gathers tables (`FROM/JOIN`), filters individual rows (`WHERE`), groups them into buckets (`GROUP BY`), filters whole buckets (`HAVING`), and ONLY THEN computes `SELECT`!',
    stepByStepExplanation: [
      'Memorize the real execution pipeline: `FROM/JOIN` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`.',
      'Use `WHERE` to drop unwanted rows BEFORE grouping (cheaper and forbids aggregates like `COUNT(*)`).',
      'Use `HAVING` AFTER `GROUP BY` to filter aggregated buckets (e.g., `HAVING COUNT(*) >= 3`).',
      'With `LEFT JOIN`, keep conditions on the right-hand table inside the `ON` clause; putting `right.col = 5` inside `WHERE` deletes NULL rows and turns it into an `INNER JOIN`.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Logical Execution Order',
        detail:
          'FROM / JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.',
      },
      {
        label: 'WHERE vs HAVING',
        detail:
          'WHERE filters rows BEFORE grouping; HAVING filters groups AFTER GROUP BY and supports aggregate functions.',
      },
      {
        label: 'INNER vs LEFT JOIN',
        detail:
          'LEFT JOIN keeps all left rows with NULLs on unmatched right columns; filtering right columns in WHERE silently converts it to INNER JOIN.',
      },
    ],
    shortcutsOrTraps: [
      'Trap: `COUNT(*)` counts all rows including NULLs; `COUNT(salary)` skips NULL values.',
      'Trap: Selecting non-grouped columns without an aggregate in `GROUP BY` causes an error in strict SQL.',
    ],
    workedExamples: [
      {
        problem:
          'Placement Level: Trace `SELECT dept_id, COUNT(*) FROM Employees WHERE salary > 50000 GROUP BY dept_id HAVING COUNT(*) >= 3;`',
        steps: [
          'FROM Employees: load all employee rows.',
          'WHERE salary > 50000: drop employees earning <= 50,000 first.',
          'GROUP BY dept_id: bucket remaining high earners by department.',
          'HAVING COUNT(*) >= 3: keep only departments with >= 3 such employees.',
        ],
        answer: 'Departments having at least 3 employees earning strictly > 50,000',
      },
    ],
    codeExample: {
      language: 'sql',
      snippet: `-- Logical execution order:
SELECT dept_id, COUNT(*) AS high_earners  -- 5. Project output
FROM Employees                            -- 1. Source table
WHERE salary > 50000                      -- 2. Filter rows
GROUP BY dept_id                          -- 3. Form buckets
HAVING COUNT(*) >= 3                      -- 4. Filter buckets
ORDER BY high_earners DESC;               -- 6. Sort result`,
      takeaway: 'Never put `COUNT(*)` in `WHERE` or a `SELECT` alias in `WHERE` — both run after `WHERE`.',
    },
    videoLectures: [
      {
        id: 'vid-cs-sql-1',
        title: 'SQL Complete Playlist (Joins, Group By, Having & Subqueries)',
        channel: 'Gate Smashers',
        duration: 'Full Playlist',
        focusArea: 'SQL query clauses, joins, aggregations, and interview queries',
        watchUrl: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiHqU4HKL7-SITyuSIcD93id',
        embedUrl:
          'https://www.youtube-nocookie.com/embed/videoseries?list=PLxCzCOWd7aiHqU4HKL7-SITyuSIcD93id',
      },
    ],
  },
  {
    id: 'guide-cs-os',
    track: 'core-cs',
    topic: 'OS',
    title: 'Operating Systems: Deadlocks, Scheduling & Paging',
    summary:
      'Understand processes vs threads, how deadlocks form and break, and why virtual memory thrashes under RAM pressure.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'An Operating System is the traffic controller for CPU cores, RAM, and I/O devices. Processes keep isolated virtual memory so one buggy app doesn’t crash another, while Threads inside one process share memory for fast collaboration. Deadlocks happen when two threads hold locks the other needs; Thrashing happens when active programs need more RAM pages than physical memory holds, causing constant disk swapping.',
    stepByStepExplanation: [
      'Compare Process vs Thread: a process owns its own virtual address space and file descriptors (expensive context switch); threads share heap/code/globals and only own separate stacks and CPU registers.',
      'Learn the 4 Coffman Deadlock Conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Break ANY ONE to prevent deadlock (e.g., always acquire locks in ascending ID order to break Circular Wait).',
      'Trace CPU Scheduling tradeoffs: FCFS (convoy effect), SJF (optimal avg wait time, risks starvation), Round Robin (fair time quantum, higher context-switch overhead if quantum is too small).',
      'Understand Virtual Memory Paging: logical pages map to physical frames via Page Tables (accelerated by TLB cache). Too many page faults lead to Thrashing.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Process vs Thread',
        detail:
          'Processes have isolated virtual address spaces. Threads share code, heap, and open files, keeping private stack & registers.',
      },
      {
        label: '4 Coffman Deadlock Conditions',
        detail:
          'Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait — ALL four must hold simultaneously for deadlock.',
      },
      {
        label: 'Virtual Memory & Thrashing',
        detail:
          'When active working sets exceed physical RAM frames, constant page faults force disk swapping, collapsing CPU utilization.',
      },
    ],
    shortcutsOrTraps: [
      'Trap: Listing "Preemption" as a deadlock condition — it is NO Preemption that causes deadlock!',
      'Trap: Assuming multi-threading automatically prevents race conditions — threads share heap memory and still require mutexes/atomics.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Thread 1 locks A then B; Thread 2 locks B then A. Why can this deadlock and how do you fix it?',
        steps: [
          'T1 holds A waiting for B; T2 holds B waiting for A => Circular Wait + Hold & Wait.',
          'Enforce global lock ordering: both threads must acquire A before B.',
        ],
        answer: 'Breaks Circular Wait so deadlock becomes impossible',
      },
      {
        problem:
          'Placement Level: Why does adding more concurrent processes past a threshold suddenly drop CPU utilization to near 0%?',
        steps: [
          'Combined working sets exceed available physical RAM frames.',
          'Every instruction triggers page faults; processes spend time waiting on disk swap (Thrashing).',
        ],
        answer: 'Thrashing due to insufficient physical frames for active working sets',
      },
    ],
    videoLectures: [
      {
        id: 'vid-cs-os-1',
        title: 'Operating Systems Playlist (Deadlocks, Scheduling & Paging)',
        channel: 'Gate Smashers',
        duration: 'Full Playlist',
        focusArea: 'Processes/threads, Coffman deadlock conditions, CPU scheduling, paging',
        watchUrl: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p',
        embedUrl:
          'https://www.youtube-nocookie.com/embed/videoseries?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p',
      },
    ],
  },
  {
    id: 'guide-cs-cn',
    track: 'core-cs',
    topic: 'Computer Networks',
    title: 'Computer Networks: TCP/UDP, HTTP & Subnetting',
    summary:
      'Trace what happens from typing a URL to transport packets, and calculate IPv4 CIDR subnets cleanly.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Networking works in layered envelopes: your browser builds an HTTP message (Application layer), hands it to TCP or UDP (Transport layer) to add port numbers and reliability, wraps it in an IP packet (Network layer) for global routing, and sends it over Ethernet/Wi-Fi MAC frames (Data Link layer). Understanding what each layer guarantees answers almost every CN placement MCQ.',
    stepByStepExplanation: [
      'Trace a web request end-to-end: DNS resolves hostname -> IP; TCP performs 3-way handshake (SYN -> SYN-ACK -> ACK); TLS secures the channel (HTTPS); HTTP GET/POST exchanges payloads.',
      'Contrast TCP vs UDP: TCP gives ordered, reliable delivery with ACKs, flow control, and congestion control (HTTP, SSH); UDP sends fast connectionless datagrams without guarantees (DNS, live video/gaming).',
      'Solve IPv4 CIDR subnetting in 2 lines: host bits `h = 32 - prefix_length`. Total addresses = `2^h`, usable host IPs = `2^h - 2` (reserving network ID and broadcast address).',
      'Review HTTP status codes & methods: 2xx Success, 3xx Redirect, 401 Unauthorized (not logged in) vs 403 Forbidden (no permission), 404 Not Found, 5xx Server Error.',
    ],
    keyFormulasOrRules: [
      {
        label: 'TCP vs UDP',
        detail:
          'TCP: connection-oriented (SYN -> SYN-ACK -> ACK), ordered, reliable byte stream. UDP: connectionless, low-overhead datagrams.',
      },
      {
        label: 'IPv4 CIDR Subnetting',
        detail:
          'For /p prefix, host bits h = 32 - p. Total IPs = 2^h; usable host IPs = 2^h - 2.',
      },
      {
        label: 'HTTP Essentials',
        detail:
          'GET/PUT/DELETE are idempotent; POST is not. 401 = unauthenticated; 403 = authenticated but lacks permission.',
      },
    ],
    shortcutsOrTraps: [
      'Subnetting Trap: Forgetting to subtract 2 for the network ID and broadcast address when asked for USABLE host IPs (e.g. /26 => 64 - 2 = 62).',
      'Protocol Trap: ARP resolves IP -> MAC on the local LAN, while DNS resolves Domain -> IP.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: How many usable host IPv4 addresses exist in a `/26` subnet (255.255.255.192)?',
        steps: [
          'Host bits h = 32 - 26 = 6 bits.',
          'Total addresses = 2^6 = 64.',
          'Subtract network and broadcast addresses: 64 - 2 = 62.',
        ],
        answer: '62 usable hosts',
      },
      {
        problem:
          'Placement Level: Why do video calls and DNS prefer UDP over TCP?',
        steps: [
          'TCP stalls later packets waiting to retransmit one dropped packet (head-of-line blocking) and adds 3-way handshake latency.',
          'Live audio/video tolerates a dropped frame better than delayed jitter; short DNS lookups fit in a single datagram.',
        ],
        answer: 'Lower latency and no head-of-line retransmission stalls',
      },
    ],
    videoLectures: [
      {
        id: 'vid-cs-cn-1',
        title: 'Computer Networks Complete Playlist (TCP/IP, OSI & Subnetting)',
        channel: 'Gate Smashers',
        duration: 'Full Playlist',
        focusArea: 'Transport protocols, 3-way handshake, HTTP, and IPv4 subnetting',
        watchUrl: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_',
        embedUrl:
          'https://www.youtube-nocookie.com/embed/videoseries?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_',
      },
    ],
  },

  // ==================== CODING & DEBUGGING ====================
  {
    id: 'guide-code-output',
    track: 'coding',
    topic: 'Output Prediction',
    title: 'Output Tracing: Pointers, Closures & Recursion',
    summary:
      'Trace C/C++, Python, and JavaScript snippets systematically using memory boxes and call trees instead of guessing.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Output-prediction questions are designed to exploit mental shortcuts. When a snippet mixes pointers (`*p++`), default arguments (`def f(x, arr=[])`), async callbacks (`var i`), or double recursion, reading fast leads straight into the trap. Drawing small variable boxes and a mini call stack makes the exact output mechanical and 100% predictable.',
    stepByStepExplanation: [
      'In C/C++ pointer puzzles, draw memory cells with addresses (e.g., `a[0]=10 @ 100, a[1]=20 @ 104`) and apply operator precedence strictly: postfix `++` binds tighter than `*`, so `*p++` reads `*p` first and moves `p` forward afterward.',
      'In Python, treat `def fn(a, bucket=[])` as executing the `[]` creation ONCE when `def` runs — every subsequent call without passing `bucket` mutates that same list.',
      'In JavaScript, distinguish `var` (one shared function-scoped variable) from `let` (new block-scoped variable per loop turn) whenever `setTimeout` or promises run after the loop finishes.',
      'In recursive output functions, draw a small binary/unary tree of calls showing Left-Print-Right order explicitly.',
    ],
    keyFormulasOrRules: [
      {
        label: 'C/C++ Operator Precedence',
        detail:
          'Postfix `++` binds tighter than unary `*`: `*p++` evaluates `*(p++)` (reads `*p`, then advances `p`); `(*p)++` increments the pointed value.',
      },
      {
        label: 'Python Mutable Default Trap',
        detail:
          'Default arguments (`def f(x, arr=[])`) evaluate ONCE at definition time. Always initialize with `arr=None` and `if arr is None: arr = []`.',
      },
      {
        label: 'JS `var` vs `let` in Async Loops',
        detail:
          '`var` shares one binding across iterations (`3, 3, 3`); `let` creates a fresh binding per iteration (`0, 1, 2`).',
      },
    ],
    shortcutsOrTraps: [
      'Trap: Guessing recursion output from memory. Tracing `fun(3)` on paper takes 15 seconds and eliminates off-by-one order errors.',
      'In C, passing an array to a function decays it to a pointer (`sizeof(arr)` inside the function gives pointer size 4/8 bytes, not array byte length!).',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);` — what logs?',
        steps: [
          'The `for` loop runs synchronously to completion first, leaving single `var i = 3`.',
          'All three queued callbacks read the same `i` => `3, 3, 3`.',
        ],
        answer: '3, 3, 3',
      },
      {
        problem:
          'Placement Level: Trace `fun(3)` where `fun(n)` checks `n <= 0`, calls `fun(n-1)`, prints `n`, calls `fun(n-2)`.',
        steps: [
          'fun(1) -> fun(0) [ret], print 1, fun(-1) [ret] => `1`.',
          'fun(2) -> fun(1) [`1`], print 2, fun(0) [ret] => `1 2`.',
          'fun(3) -> fun(2) [`1 2`], print 3, fun(1) [`1`] => `1 2 3 1`.',
        ],
        answer: '1 2 3 1',
      },
    ],
    codeExample: {
      language: 'c',
      snippet: `int a[] = {10, 20, 30};
int *p = a;
printf("%d ", *p++); // prints 10, advances p to &a[1]
printf("%d", *p);    // prints 20`,
      takeaway: 'Always separate side-effect timing (prefix vs postfix) from dereferencing.',
    },
    videoLectures: [
      {
        id: 'vid-code-out-1',
        title: 'C Coding Problems on Pointers & Output Tracing',
        channel: "Jenny's Lectures CS/IT",
        duration: '28 mins',
        focusArea: 'Pointer arithmetic, *p++ precedence, and hand-traced outputs',
        watchUrl: 'https://www.youtube.com/watch?v=eR1QpyQabEc',
        embedUrl: 'https://www.youtube-nocookie.com/embed/eR1QpyQabEc',
      },
    ],
  },
  {
    id: 'guide-code-bugfix',
    track: 'coding',
    topic: 'Bug Fixing',
    title: 'Systematic Debugging & Classic Language Bugs',
    summary:
      'Apply a repeatable 5-step debugging workflow and recognize integer overflow, iterator invalidation, and concurrency bugs.',
    estimatedReadMinutes: 5,
    overviewAndIntuition:
      'Debugging rounds and technical interviews measure how calmly you narrow down an unknown failure. Weak candidates randomly tweak lines hoping tests turn green; strong engineers form a clear hypothesis, bisect the state (logs, DevTools, small repro input), isolate the root cause, and verify that adjacent edge cases still pass.',
    stepByStepExplanation: [
      'Step 1 — Reproduce reliably: shrink the failing input to the smallest case that still triggers the bug.',
      'Step 2 — Bisect & Inspect: print or inspect intermediate values halfway through the flow (binary search the pipeline or commit history) to see where actual state diverges from expected.',
      'Step 3 — Spot classic runtime culprits: 32-bit integer overflow (`lo + hi`), mutating a container while iterating over it (`vector::erase`), off-by-one loop bounds, or async race conditions.',
      'Step 4 — Fix the root cause (not a symptom patch) and Step 5 — Add a regression check for that exact boundary.',
    ],
    keyFormulasOrRules: [
      {
        label: '5-Step Debugging Workflow',
        detail:
          '(1) Reproduce -> (2) Isolate layer/state -> (3) Compare expected vs actual -> (4) Fix root cause -> (5) Verify regression.',
      },
      {
        label: 'Binary Search Midpoint Overflow',
        detail:
          'Avoid `(lo + hi) / 2` in C++/Java; use `lo + (hi - lo) / 2` so large indices never overflow 32-bit signed int.',
      },
      {
        label: 'C++ Iterator Invalidation',
        detail:
          'Calling `nums.erase(it)` invalidates `it`; use `it = nums.erase(it)` and only increment `++it` in the `else` branch.',
      },
    ],
    shortcutsOrTraps: [
      'Java Trap: Comparing two `Integer` or `String` objects with `==` checks reference identity (fails outside -128..127 cache) — use `.equals()`.',
      'Frontend Async Trap: Fast double-clicks firing overlapping API calls can resolve out of order — cancel stale requests with `AbortController`.',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Why does `int mid = (lo + hi) / 2;` crash on huge Java arrays?',
        steps: [
          'When `lo + hi > 2,147,483,647`, 32-bit signed int wraps negative.',
          '`mid` becomes negative, throwing `ArrayIndexOutOfBoundsException`.',
          'Replace with `lo + (hi - lo) / 2`.',
        ],
        answer: 'Signed 32-bit integer overflow on `lo + hi`',
      },
      {
        problem:
          'Placement Level: Why does erasing inside `for (auto it = v.begin(); it != v.end(); ++it)` cause Undefined Behavior in C++?',
        steps: [
          '`v.erase(it)` invalidates `it` and shifts elements left.',
          'The loop header then executes `++it` on an invalidated iterator, skipping elements or crashing.',
        ],
        answer: 'Capture `it = v.erase(it)` and skip `++it` when erasing',
      },
    ],
    videoLectures: [
      {
        id: 'vid-code-bug-1',
        title: 'Binary Search Interview Questions & Boundary Debugging',
        channel: 'CodeHelp (Love Babbar)',
        duration: '45 mins',
        focusArea: 'Midpoint overflow, loop invariants, and off-by-one bounds',
        watchUrl: 'https://www.youtube.com/watch?v=zD2Jg3alZV8',
        embedUrl: 'https://www.youtube-nocookie.com/embed/zD2Jg3alZV8',
      },
      {
        id: 'vid-code-bug-2',
        title: 'Binary Search Edge Cases & Insert Position',
        channel: "Jenny's Lectures CS/IT",
        duration: '22 mins',
        focusArea: 'Duplicate bounds and avoiding infinite loops',
        watchUrl: 'https://www.youtube.com/watch?v=GeN70Yzk0pQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/GeN70Yzk0pQ',
      },
    ],
  },
  {
    id: 'guide-code-edgecases',
    track: 'coding',
    topic: 'Time Complexity & Edge Cases',
    title: 'Boundary Checklist & Tight Complexity Analysis',
    summary:
      'Bulletproof your coding solutions before hitting Submit by checking constraints, null guards, and tight complexity.',
    estimatedReadMinutes: 4,
    overviewAndIntuition:
      'In online coding assessments (HackerRank, Codility, CodeSignal), passing sample tests only covers the happy path. Hidden test suites specifically target empty inputs, single-element arrays, integer overflows, and worst-case `n = 10^5` inputs that time out O(n^2) loops. Running a 60-second boundary checklist before submitting catches 90% of hidden failures.',
    stepByStepExplanation: [
      'Translate constraint `n` into allowed complexity immediately: ~10^8 simple ops/sec means `n <= 10^5` demands `O(n)` or `O(n log n)`, NEVER nested `O(n^2)` loops.',
      'Walk the 5-item data boundary checklist: Empty/Null, Size 1, All Duplicates, Negatives/Zero, and Max Value Product (`10^9 * 10^9` requires 64-bit `long` / `long long`).',
      'Check pointer/index chains before dereferencing: write `while (fast != null && fast.next != null)` instead of assuming `fast.next` exists.',
      'Verify hidden complexity traps: string concatenation inside a loop in Java/Python can turn O(n) into O(n^2) — use `StringBuilder` or `"".join()`.',
    ],
    keyFormulasOrRules: [
      {
        label: 'Pre-Submit Boundary Checklist',
        detail:
          'Test: (1) Empty/null input, (2) Single element, (3) All duplicates/sorted, (4) Negative/zero values, (5) 64-bit overflow.',
      },
      {
        label: 'Pointer & Linked-List Safety',
        detail:
          'Before reading `fast.next.next`, guard BOTH `fast != null && fast.next != null`.',
      },
      {
        label: 'Constraint-to-Complexity Budget (~10^8 ops/sec)',
        detail:
          'n <= 20 => O(2^n); n <= 500 => O(n^3); n <= 5000 => O(n^2); n <= 10^5 => O(n log n); n <= 10^7 => O(n).',
      },
    ],
    shortcutsOrTraps: [
      'Trap: Assuming two nested loops always mean O(n^2) — in sliding window / two pointers where `left` only moves forward `<= n` times total, complexity is O(n).',
      'Trap: Leaving `int` multiplication in `a * b` before assigning to `long` (`long ans = (long) a * b;`).',
    ],
    workedExamples: [
      {
        problem:
          'Foundational: Why does Floyd’s cycle detection loop require `fast != null && fast.next != null`?',
        steps: [
          'Inside the loop we evaluate `fast = fast.next.next`.',
          'If list length is odd, `fast` lands on the last node (`fast.next == null`) — checking only `fast != null` would throw NullPointerException on `fast.next.next`.',
        ],
        answer: 'Guards both even-length (fast == null) and odd-length (fast.next == null) acyclic tails',
      },
      {
        problem:
          'Placement Level: A sliding window has `for (right = 0; right < n; right++) { while (sum > k) sum -= arr[left++]; }`. What is the time complexity?',
        steps: [
          '`right` increments exactly `n` times.',
          '`left` starts at 0 and only increments up to `n` across the ENTIRE run (never resets).',
          'Total inner iterations across the whole program <= n => O(2n) = O(n).',
        ],
        answer: 'O(n) amortized linear time',
      },
    ],
    videoLectures: [
      {
        id: 'vid-code-edge-1',
        title: 'Time Complexity & Asymptotic Analysis for Coding Rounds',
        channel: "Jenny's Lectures CS/IT",
        duration: '25 mins',
        focusArea: 'Analyzing nested loops, amortized bounds, and constraint limits',
        watchUrl: 'https://www.youtube.com/watch?v=5_Yh7uW0a3A',
        embedUrl: 'https://www.youtube-nocookie.com/embed/5_Yh7uW0a3A',
      },
      {
        id: 'vid-code-edge-2',
        title: 'Binary Search Bounds & Null/Overflow Edge Cases',
        channel: "Jenny's Lectures CS/IT",
        duration: '22 mins',
        focusArea: 'Safe loop conditions and boundary testing',
        watchUrl: 'https://www.youtube.com/watch?v=GeN70Yzk0pQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/GeN70Yzk0pQ',
      },
    ],
  },
];

