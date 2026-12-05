import type { Question, TrackId } from '../types/placement';

export const TRACK_META: Record<
  TrackId,
  {
    label: string;
    shortLabel: string;
    description: string;
    topics: string[];
  }
> = {
  aptitude: {
    label: 'Quantitative Aptitude',
    shortLabel: 'Quant',
    description: 'Percentages, Profit & Loss, Ratio, Time & Work, Probability, Number System',
    topics: [
      'Percentages',
      'Profit & Loss',
      'Ratio & Proportion',
      'Time & Work',
      'Probability',
      'Number System',
    ],
  },
  logical: {
    label: 'Logical Reasoning',
    shortLabel: 'Logical',
    description: 'Syllogisms, Blood Relations, Seating Arrangement, Series, Data Sufficiency',
    topics: [
      'Syllogisms',
      'Seating & Blood Relations',
      'Number & Letter Series',
      'Data Sufficiency',
    ],
  },
  verbal: {
    label: 'Verbal Ability',
    shortLabel: 'Verbal',
    description: 'Grammar, Error Spotting, Reading Inference, Sentence Ordering',
    topics: [
      'Grammar & Error Spotting',
      'Reading & Inference',
      'Para Jumbles & Vocabulary',
    ],
  },
  'core-cs': {
    label: 'Core CS & Engineering',
    shortLabel: 'Core CS',
    description: 'DSA, OOP, DBMS, SQL, Operating Systems, Computer Networks',
    topics: ['DSA', 'OOP', 'DBMS', 'SQL', 'OS', 'Computer Networks'],
  },
  coding: {
    label: 'Coding & Debugging',
    shortLabel: 'Coding',
    description: 'Code Output Prediction, Bug Fixing, Complexity & Edge Cases',
    topics: ['Output Prediction', 'Bug Fixing', 'Time Complexity & Edge Cases'],
  },
};

export const QUESTION_BANK: Question[] = [
  // ==================== QUANTITATIVE APTITUDE ====================
  {
    id: 'q-quant-1',
    track: 'aptitude',
    topic: 'Percentages',
    difficulty: 'easy',
    companyTag: 'TCS NQT',
    prompt:
      'A candidate scored 30% marks in a placement test and failed by 15 marks. Another candidate scored 42% marks and got 21 marks more than the minimum passing marks. What is the maximum score of the test?',
    options: ['250', '300', '350', '400'],
    correctIndex: 1,
    hint: 'The percentage difference (42% - 30%) equals the gap between failing by 15 and exceeding by 21.',
    explanation:
      'Difference in percentage = 42% - 30% = 12%. Difference in marks = 21 - (-15) = 36 marks. So 12% of Total = 36 => Total = (36 / 12) * 100 = 300.',
    estimatedSeconds: 50,
  },
  {
    id: 'q-quant-2',
    track: 'aptitude',
    topic: 'Percentages',
    difficulty: 'medium',
    companyTag: 'Infosys',
    prompt:
      'The server memory utilization increased by 25% in the first hour and then decreased by 20% in the second hour. What is the net percentage change in memory utilization?',
    options: ['5% increase', '5% decrease', '0% (No change)', '2.5% decrease'],
    correctIndex: 2,
    hint: 'Use successive percentage formula: a + b + (ab)/100.',
    explanation:
      'Assume initial utilization = 100. After +25%, it becomes 125. After -20% of 125 (which is -25), it becomes 100. Net change = 0%.',
    estimatedSeconds: 40,
  },
  {
    id: 'q-quant-3',
    track: 'aptitude',
    topic: 'Profit & Loss',
    difficulty: 'medium',
    companyTag: 'Accenture',
    prompt:
      'A vendor marks a router 40% above its cost price and offers a discount of 20% on the marked price. What is the vendor’s profit percentage?',
    options: ['12%', '15%', '20%', '8%'],
    correctIndex: 0,
    hint: 'Let CP = 100, compute Marked Price, then apply 20% discount to find Selling Price.',
    explanation:
      'Let CP = 100. Marked Price = 140. Selling Price after 20% discount = 140 * 0.8 = 112. Profit = 112 - 100 = 12, so Profit % = 12%.',
    estimatedSeconds: 45,
  },
  {
    id: 'q-quant-4',
    track: 'aptitude',
    topic: 'Profit & Loss',
    difficulty: 'hard',
    companyTag: 'Wipro',
    prompt:
      'If the cost price of 18 laptops equals the selling price of 15 laptops, find the gain percentage.',
    options: ['16.67%', '20%', '25%', '15%'],
    correctIndex: 1,
    hint: 'Set 18 * CP = 15 * SP and express SP/CP.',
    explanation:
      '18 * CP = 15 * SP => SP / CP = 18 / 15 = 6 / 5 = 1.2. Therefore gain = 0.2 of CP = 20%.',
    estimatedSeconds: 45,
  },
  {
    id: 'q-quant-5',
    track: 'aptitude',
    topic: 'Ratio & Proportion',
    difficulty: 'easy',
    companyTag: 'Cognizant',
    prompt:
      'In an engineering batch, the ratio of CSE to ECE students is 5 : 4. If 12 more ECE students join, the ratio becomes 5 : 6. How many CSE students are in the batch?',
    options: ['24', '30', '36', '40'],
    correctIndex: 1,
    hint: 'Since CSE count stays constant, compare the ECE parts directly: 4x to 6x.',
    explanation:
      'Let CSE = 5x and initial ECE = 4x. After 12 ECE students join: 5x / (4x + 12) = 5 / 6 => 6x = 4x + 12 => 2x = 12 => x = 6. CSE students = 5 * 6 = 30.',
    estimatedSeconds: 50,
  },
  {
    id: 'q-quant-6',
    track: 'aptitude',
    topic: 'Ratio & Proportion',
    difficulty: 'medium',
    companyTag: 'Capgemini',
    prompt:
      'A 60-liter mixture of milk and water contains milk and water in the ratio 2 : 1. How many liters of water must be added to make the ratio 1 : 2?',
    options: ['40 liters', '50 liters', '60 liters', '75 liters'],
    correctIndex: 2,
    hint: 'Find the initial quantity of milk (which stays unchanged) and set it equal to 1 part in the new ratio.',
    explanation:
      'Initial milk = (2/3) * 60 = 40 L; initial water = 20 L. To make milk:water = 1:2, water must be 2 * 40 = 80 L. Water to add = 80 - 20 = 60 liters.',
    estimatedSeconds: 55,
  },
  {
    id: 'q-quant-7',
    track: 'aptitude',
    topic: 'Time & Work',
    difficulty: 'medium',
    companyTag: 'TCS Digital',
    prompt:
      'Developer A can finish a module in 12 days, and Developer B can finish the same module in 18 days. They work together for 4 days, after which A leaves. How many more days will B take to complete the remaining work?',
    options: ['6 days', '8 days', '9 days', '10 days'],
    correctIndex: 1,
    hint: 'Assume total work = LCM(12, 18) = 36 units.',
    explanation:
      'Total work = 36 units. A’s rate = 3 units/day, B’s rate = 2 units/day. Together in 4 days they complete 4 * (3 + 2) = 20 units. Remaining = 16 units. B alone needs 16 / 2 = 8 more days.',
    estimatedSeconds: 60,
  },
  {
    id: 'q-quant-8',
    track: 'aptitude',
    topic: 'Time & Work',
    difficulty: 'hard',
    companyTag: 'Amazon',
    prompt:
      'Pipe P fills a cooling tank in 10 hours and Pipe Q fills it in 15 hours. A drain pipe R can empty the full tank in 12 hours. If all three pipes are opened simultaneously, in how many hours will the tank be completely full?',
    options: ['10 hours', '12 hours', '15 hours', '20 hours'],
    correctIndex: 1,
    hint: 'Use tank capacity = LCM(10, 15, 12) = 60 units.',
    explanation:
      'Let capacity = 60 units. P = +6/hr, Q = +4/hr, R = -5/hr. Net rate = 6 + 4 - 5 = 5 units/hr. Time to fill = 60 / 5 = 12 hours.',
    estimatedSeconds: 60,
  },
  {
    id: 'q-quant-9',
    track: 'aptitude',
    topic: 'Probability',
    difficulty: 'medium',
    companyTag: 'Goldman Sachs',
    prompt:
      'Two fair six-sided dice are rolled simultaneously. What is the probability that the sum of the numbers on the two faces is at least 10?',
    options: ['1/6', '1/9', '5/36', '1/12'],
    correctIndex: 0,
    hint: 'List ordered pairs (a, b) with a + b >= 10 out of 36 total outcomes.',
    explanation:
      'Favorable outcomes for sum >= 10: (4,6), (5,5), (6,4) [sum 10]; (5,6), (6,5) [sum 11]; (6,6) [sum 12]. Total = 6 out of 36 outcomes => 6/36 = 1/6.',
    estimatedSeconds: 50,
  },
  {
    id: 'q-quant-10',
    track: 'aptitude',
    topic: 'Probability',
    difficulty: 'medium',
    companyTag: 'Cisco',
    prompt:
      'A bag contains 4 red, 5 blue, and 3 green microcontrollers. If two microcontrollers are drawn at random without replacement, what is the probability that both are blue?',
    options: ['5/33', '25/144', '5/22', '10/66'],
    correctIndex: 0,
    hint: 'Compute C(5, 2) / C(12, 2).',
    explanation:
      'Total items = 12. Total ways to choose 2 = (12 * 11)/2 = 66. Ways to choose 2 blue = (5 * 4)/2 = 10. Probability = 10/66 = 5/33.',
    estimatedSeconds: 55,
  },
  {
    id: 'q-quant-11',
    track: 'aptitude',
    topic: 'Number System',
    difficulty: 'medium',
    companyTag: 'TCS NQT',
    prompt: 'What is the remainder when 7^100 is divided by 6?',
    options: ['0', '1', '3', '5'],
    correctIndex: 1,
    hint: 'Notice that 7 ≡ 1 (mod 6).',
    explanation:
      'Since 7 = 6 + 1, 7 ≡ 1 (mod 6). Raising both sides to the 100th power gives 7^100 ≡ 1^100 ≡ 1 (mod 6). Remainder is 1.',
    estimatedSeconds: 35,
  },
  {
    id: 'q-quant-12',
    track: 'aptitude',
    topic: 'Number System',
    difficulty: 'hard',
    companyTag: 'Infosys SP',
    prompt: 'How many trailing zeros are there in 100! (100 factorial)?',
    options: ['20', '22', '24', '25'],
    correctIndex: 2,
    hint: 'Count the exponent of prime factor 5 using floor(100/5) + floor(100/25).',
    explanation:
      'Trailing zeros depend on pairs of (2 * 5), limited by the count of 5s: floor(100/5) + floor(100/25) = 20 + 4 = 24 trailing zeros.',
    estimatedSeconds: 45,
  },

  // ==================== LOGICAL REASONING ====================
  {
    id: 'q-log-1',
    track: 'logical',
    topic: 'Syllogisms',
    difficulty: 'medium',
    companyTag: 'Wipro',
    prompt:
      'Statements: (1) All compilers are translators. (2) Some translators are interpreters. Conclusions: (I) Some compilers are interpreters. (II) All interpreters are translators.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both I and II follow',
      'Neither I nor II follows',
    ],
    correctIndex: 3,
    hint: 'Draw a Venn diagram where "compilers" is inside "translators", and "interpreters" overlaps only the outer part of "translators".',
    explanation:
      'Neither is guaranteed. Interpreters can overlap Translators without touching Compilers (so I fails), and "Some translators are interpreters" does not mean all interpreters are translators (so II fails).',
    estimatedSeconds: 50,
  },
  {
    id: 'q-log-2',
    track: 'logical',
    topic: 'Syllogisms',
    difficulty: 'easy',
    companyTag: 'Accenture',
    prompt:
      'Statements: (1) All servers are machines. (2) No machine is fragile. Which conclusion definitely follows?',
    options: [
      'Some servers are fragile',
      'No server is fragile',
      'All machines are servers',
      'Some fragile things are machines',
    ],
    correctIndex: 1,
    hint: 'Servers are a subset of machines, and machines are completely disjoint from fragile items.',
    explanation:
      'Since every server is a machine and no machine is fragile, it strictly follows that no server is fragile.',
    estimatedSeconds: 35,
  },
  {
    id: 'q-log-3',
    track: 'logical',
    topic: 'Seating & Blood Relations',
    difficulty: 'medium',
    companyTag: 'Cognizant',
    prompt:
      'Pointing to a photograph, Aarav said, "He is the only son of my grandfather’s only daughter." How is the person in the photograph related to Aarav (assuming Aarav has no siblings)?',
    options: ['Cousin', 'Uncle', 'Aarav himself', 'Brother-in-law'],
    correctIndex: 2,
    hint: 'Who is "my grandfather’s only daughter" if Aarav’s mother is that daughter?',
    explanation:
      'Aarav’s grandfather’s only daughter is Aarav’s mother. Her only son (since Aarav has no siblings) is Aarav himself.',
    estimatedSeconds: 45,
  },
  {
    id: 'q-log-4',
    track: 'logical',
    topic: 'Seating & Blood Relations',
    difficulty: 'hard',
    companyTag: 'TCS Digital',
    prompt:
      'Five friends A, B, C, D, and E sit in a row facing North. C is at the exact center. A sits to the immediate left of C. E is at the right end. B is not adjacent to C. Who sits at the extreme left end?',
    options: ['A', 'B', 'D', 'E'],
    correctIndex: 1,
    hint: 'Fill positions 1 to 5: position 3 is C, position 2 is A, position 5 is E.',
    explanation:
      'Positions: _ A C _ E. Remaining seats are 1 and 4 for B and D. Since B is not adjacent to C (seat 4 is adjacent to C), B must take seat 1 (extreme left) and D takes seat 4.',
    estimatedSeconds: 55,
  },
  {
    id: 'q-log-5',
    track: 'logical',
    topic: 'Number & Letter Series',
    difficulty: 'easy',
    companyTag: 'Infosys',
    prompt: 'Find the missing number in the series: 3, 8, 15, 24, 35, ?',
    options: ['46', '48', '49', '50'],
    correctIndex: 1,
    hint: 'Look at the differences between consecutive terms or compare each term to n^2 - 1.',
    explanation:
      'Differences are +5, +7, +9, +11, so the next difference is +13: 35 + 13 = 48. (Equivalently, n^2 - 1 for n = 2,3,4,5,6,7 => 7^2 - 1 = 48.)',
    estimatedSeconds: 35,
  },
  {
    id: 'q-log-6',
    track: 'logical',
    topic: 'Number & Letter Series',
    difficulty: 'medium',
    companyTag: 'Capgemini',
    prompt: 'If "CLOUD" is coded as "DMPVE", how is "STACK" coded using the same rule?',
    options: ['TUBDL', 'TUBCL', 'SUBDL', 'TVCEM'],
    correctIndex: 0,
    hint: 'Compare each letter of CLOUD with DMPVE (+1 shift).',
    explanation:
      'Each letter shifts forward by +1 in the alphabet: C->D, L->M, O->P, U->V, D->E. Applying +1 to STACK gives S->T, T->U, A->B, C->D, K->L => TUBDL.',
    estimatedSeconds: 35,
  },
  {
    id: 'q-log-7',
    track: 'logical',
    topic: 'Data Sufficiency',
    difficulty: 'medium',
    companyTag: 'Deloitte',
    prompt:
      'Question: Is integer x divisible by 6? Statement I: x is divisible by 3. Statement II: x is an even integer.',
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both statements together are necessary and sufficient',
      'Both together are still insufficient',
    ],
    correctIndex: 2,
    hint: 'A number is divisible by 6 iff it is divisible by both coprime factors 2 and 3.',
    explanation:
      'Statement I alone allows x=9 (not div by 6). Statement II alone allows x=4 (not div by 6). Combining both ensures x is divisible by both 2 and 3, hence by 6.',
    estimatedSeconds: 45,
  },

  // ==================== VERBAL ABILITY ====================
  {
    id: 'q-verb-1',
    track: 'verbal',
    topic: 'Grammar & Error Spotting',
    difficulty: 'easy',
    companyTag: 'TCS NQT',
    prompt:
      'Identify the grammatically correct sentence for a formal technical report:',
    options: [
      'Neither the backend lead nor the interns was aware of the outage.',
      'Neither the backend lead nor the interns were aware of the outage.',
      'Neither the backend lead or the interns were aware of the outage.',
      'Neither the backend lead nor the interns is aware of the outage.',
    ],
    correctIndex: 1,
    hint: 'With "neither...nor", the verb agrees with the closer subject ("interns").',
    explanation:
      'The correlative pair is "neither...nor", and by proximity rule the verb agrees with the plural noun "interns", requiring "were".',
    estimatedSeconds: 40,
  },
  {
    id: 'q-verb-2',
    track: 'verbal',
    topic: 'Grammar & Error Spotting',
    difficulty: 'medium',
    companyTag: 'Accenture',
    prompt:
      'Choose the best replacement for the bracketed phrase: "The deployment script failed because the engineer [did not ran] the migration checks beforehand."',
    options: [
      'did not run',
      'had not ran',
      'was not run',
      'No improvement needed',
    ],
    correctIndex: 0,
    hint: 'After the auxiliary "did", always use the base form of the verb.',
    explanation:
      '"Did" already carries past tense, so it must be followed by the base verb "run": "did not run".',
    estimatedSeconds: 30,
  },
  {
    id: 'q-verb-3',
    track: 'verbal',
    topic: 'Reading & Inference',
    difficulty: 'medium',
    companyTag: 'Infosys',
    prompt:
      'Passage: "While microservices improve independent deployability for large teams, premature splitting often introduces network latency, distributed tracing overhead, and eventual-consistency bugs that slow down small startups." What can be most reasonably inferred?',
    options: [
      'Microservices should never be used in production systems.',
      'Architectural complexity should match team scale and operational maturity.',
      'Monoliths always have lower latency than distributed systems regardless of workload.',
      'Distributed tracing eliminates eventual-consistency bugs.',
    ],
    correctIndex: 1,
    hint: 'Focus on the contrast between "large teams" and "premature splitting... slow down small startups".',
    explanation:
      'The passage highlights a trade-off: microservices help large teams but hurt small teams when adopted prematurely, implying architecture should fit team scale.',
    estimatedSeconds: 50,
  },
  {
    id: 'q-verb-4',
    track: 'verbal',
    topic: 'Reading & Inference',
    difficulty: 'medium',
    companyTag: 'Cognizant',
    prompt:
      'Choose the word closest in meaning to "MITIGATE" in the sentence: "Adding rate limiting helped mitigate the impact of the traffic spike."',
    options: ['Aggravate', 'Alleviate', 'Eliminate completely', 'Measure'],
    correctIndex: 1,
    hint: 'Does rate limiting remove traffic completely or reduce its severity?',
    explanation:
      '"Mitigate" means to make less severe or painful, which matches "alleviate" (unlike "eliminate completely").',
    estimatedSeconds: 30,
  },
  {
    id: 'q-verb-5',
    track: 'verbal',
    topic: 'Para Jumbles & Vocabulary',
    difficulty: 'medium',
    companyTag: 'Wipro',
    prompt:
      'Arrange the sentences into a coherent paragraph: (P) Consequently, response times dropped by 45%. (Q) Profiling revealed an N+1 query pattern on the dashboard endpoint. (R) Our API latency doubled after the recent feature launch. (S) We replaced the loop queries with a single batched SQL join.',
    options: ['R-Q-S-P', 'Q-R-S-P', 'R-S-Q-P', 'S-R-Q-P'],
    correctIndex: 0,
    hint: 'Follow Problem -> Diagnosis -> Fix -> Result.',
    explanation:
      'R introduces the problem (latency doubled), Q diagnoses it (N+1 query), S describes the fix (batched join), and P states the outcome (45% drop).',
    estimatedSeconds: 45,
  },

  // ==================== CORE CS & ENGINEERING ====================
  {
    id: 'q-cs-1',
    track: 'core-cs',
    topic: 'DSA',
    difficulty: 'easy',
    companyTag: 'Amazon',
    prompt:
      'Which data structure gives O(1) average-case lookup AND supports finding the minimum element in O(1) if you maintain an auxiliary structure alongside a standard stack?',
    options: [
      'A single queue',
      'Min-Stack (pair of stacks)',
      'Binary Search Tree',
      'Adjacency Matrix',
    ],
    correctIndex: 1,
    hint: 'Think of the classic LeetCode "Min Stack" design.',
    explanation:
      'A Min-Stack stores the running minimum alongside each pushed element (or in an auxiliary stack), giving O(1) push, pop, top, and getMin.',
    estimatedSeconds: 40,
  },
  {
    id: 'q-cs-2',
    track: 'core-cs',
    topic: 'DSA',
    difficulty: 'medium',
    companyTag: 'Cisco',
    prompt:
      'What is the worst-case time complexity of searching for an element in a balanced Binary Search Tree (such as an AVL tree) with n nodes, versus an unbalanced BST?',
    options: [
      'O(1) for AVL, O(log n) for unbalanced BST',
      'O(log n) for AVL, O(n) for unbalanced BST',
      'O(n) for AVL, O(n log n) for unbalanced BST',
      'O(log n) for both',
    ],
    correctIndex: 1,
    hint: 'Consider inserting sorted elements into a plain BST.',
    explanation:
      'An AVL tree enforces height balance so height stays O(log n). An unbalanced BST can degenerate into a skewed linked list of height n, giving O(n) worst-case search.',
    estimatedSeconds: 40,
  },
  {
    id: 'q-cs-3',
    track: 'core-cs',
    topic: 'DSA',
    difficulty: 'medium',
    companyTag: 'Microsoft',
    prompt:
      'Which traversal of a Binary Search Tree yields its keys in sorted ascending order?',
    options: [
      'Preorder (Root-Left-Right)',
      'Inorder (Left-Root-Right)',
      'Postorder (Left-Right-Root)',
      'Level-order (BFS)',
    ],
    correctIndex: 1,
    hint: 'All keys in the left subtree are smaller than root, and all keys in the right subtree are larger.',
    explanation:
      'Inorder traversal visits Left subtree, then Root, then Right subtree, producing keys in non-decreasing sorted order for any valid BST.',
    estimatedSeconds: 30,
  },
  {
    id: 'q-cs-4',
    track: 'core-cs',
    topic: 'OOP',
    difficulty: 'medium',
    companyTag: 'TCS Digital',
    prompt:
      'In C++ or Java, what happens when a base-class reference points to a derived-class object and calls an overridden method?',
    options: [
      'Compile-time (static) binding always invokes the base-class method.',
      'Runtime (dynamic) polymorphism invokes the derived-class implementation (assuming virtual/non-static/non-final method).',
      'The compiler throws a type-mismatch error.',
      'Both base and derived methods execute sequentially.',
    ],
    correctIndex: 1,
    hint: 'Think about dynamic method dispatch / vtable lookup.',
    explanation:
      'Overridden instance methods (marked `virtual` in C++, or non-static/non-private/non-final in Java) use dynamic dispatch at runtime based on the actual object type.',
    estimatedSeconds: 45,
  },
  {
    id: 'q-cs-5',
    track: 'core-cs',
    topic: 'OOP',
    difficulty: 'medium',
    companyTag: 'Infosys SP',
    prompt:
      'Which SOLID principle states that objects of a superclass should be replaceable with objects of its subclasses without breaking the correctness of the program?',
    options: [
      'Single Responsibility Principle',
      'Open-Closed Principle',
      'Liskov Substitution Principle',
      'Dependency Inversion Principle',
    ],
    correctIndex: 2,
    hint: 'Look at the "L" in SOLID.',
    explanation:
      'The Liskov Substitution Principle (LSP) ensures subtypes honor the behavioral contracts of their base types so callers aren’t surprised.',
    estimatedSeconds: 35,
  },
  {
    id: 'q-cs-6',
    track: 'core-cs',
    topic: 'DBMS',
    difficulty: 'medium',
    companyTag: 'Oracle',
    prompt:
      'A relation R is in Second Normal Form (2NF) and has no transitive functional dependencies between non-prime attributes. Which normal form does R satisfy?',
    options: ['1NF only', '2NF only', '3NF', 'BCNF necessarily'],
    correctIndex: 2,
    hint: 'Removing transitive dependencies on candidate keys defines which normal form?',
    explanation:
      'Third Normal Form (3NF) requires 2NF plus no transitive dependency of non-prime attributes on any candidate key. (BCNF is stricter and requires every determinant to be a superkey.)',
    estimatedSeconds: 45,
  },
  {
    id: 'q-cs-7',
    track: 'core-cs',
    topic: 'DBMS',
    difficulty: 'easy',
    companyTag: 'Accenture',
    prompt:
      'Which ACID property guarantees that once a database transaction is committed, its changes survive a power failure or crash?',
    options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
    correctIndex: 3,
    hint: 'Write-ahead logging (WAL) is primarily used to guarantee Atomicity and this property.',
    explanation:
      'Durability ensures committed transaction effects are persisted to non-volatile storage and survive system crashes.',
    estimatedSeconds: 30,
  },
  {
    id: 'q-cs-8',
    track: 'core-cs',
    topic: 'SQL',
    difficulty: 'medium',
    companyTag: 'Flipkart',
    prompt:
      'What is the key difference between WHERE and HAVING clauses in SQL?',
    options: [
      'WHERE filters groups after GROUP BY; HAVING filters individual rows before grouping.',
      'WHERE filters rows before grouping; HAVING filters groups after GROUP BY and can use aggregate functions.',
      'HAVING can only be used without GROUP BY.',
      'WHERE and HAVING are completely interchangeable.',
    ],
    correctIndex: 1,
    hint: 'Recall SQL logical execution order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT.',
    explanation:
      'WHERE filters individual rows prior to aggregation, whereas HAVING filters grouped rows produced by GROUP BY (e.g., HAVING COUNT(*) > 5).',
    estimatedSeconds: 40,
  },
  {
    id: 'q-cs-9',
    track: 'core-cs',
    topic: 'SQL',
    difficulty: 'hard',
    companyTag: 'SAP Labs',
    prompt:
      'Table `Employees(id, name, dept_id, salary)` has 100 rows. What does `SELECT dept_id, COUNT(*) FROM Employees WHERE salary > 50000 GROUP BY dept_id HAVING COUNT(*) >= 3;` return?',
    options: [
      'All departments, showing total headcount including employees earning <= 50000.',
      'Only departments that have at least 3 employees earning strictly more than 50000.',
      'A syntax error because COUNT(*) cannot appear in HAVING.',
      'Only the top 3 highest-paying departments.',
    ],
    correctIndex: 1,
    hint: 'Trace WHERE first, then GROUP BY dept_id, then HAVING COUNT(*) >= 3.',
    explanation:
      'WHERE filters rows to employees with salary > 50000 first; GROUP BY buckets those rows by dept_id; HAVING keeps only buckets with 3 or more such rows.',
    estimatedSeconds: 50,
  },
  {
    id: 'q-cs-10',
    track: 'core-cs',
    topic: 'OS',
    difficulty: 'medium',
    companyTag: 'Qualcomm',
    prompt:
      'Which of the following is NOT one of the four Coffman conditions necessary for a deadlock to occur?',
    options: [
      'Mutual Exclusion',
      'Hold and Wait',
      'Preemption',
      'Circular Wait',
    ],
    correctIndex: 2,
    hint: 'Deadlock requires resources NOT to be forcibly taken away.',
    explanation:
      'The four necessary conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Allowing Preemption actually breaks deadlock.',
    estimatedSeconds: 35,
  },
  {
    id: 'q-cs-11',
    track: 'core-cs',
    topic: 'OS',
    difficulty: 'medium',
    companyTag: 'VMware',
    prompt:
      'What causes "Thrashing" in a virtual memory operating system?',
    options: [
      'Too many CPU cores idling while waiting for network sockets.',
      'Processes spending more time paging (swapping pages between RAM and disk) than executing instructions due to insufficient physical frames.',
      'A thread calling fork() without exec().',
      'Overuse of L1 cache lines by a single loop.',
    ],
    correctIndex: 1,
    hint: 'Think about working set size exceeding available physical memory frames.',
    explanation:
      'When the combined working sets of active processes exceed physical RAM, constant page faults force the OS to swap continuously, collapsing CPU utilization.',
    estimatedSeconds: 45,
  },
  {
    id: 'q-cs-12',
    track: 'core-cs',
    topic: 'Computer Networks',
    difficulty: 'easy',
    companyTag: 'Cisco',
    prompt:
      'Which protocol operates at the Transport Layer and guarantees reliable, ordered, byte-stream delivery using sequence numbers and ACKs?',
    options: ['IP', 'UDP', 'TCP', 'ARP'],
    correctIndex: 2,
    hint: 'Compare connection-oriented vs connectionless transport protocols.',
    explanation:
      'TCP (Transmission Control Protocol) provides reliable, ordered delivery via a 3-way handshake, sequence/ACK numbers, flow control, and congestion control.',
    estimatedSeconds: 30,
  },
  {
    id: 'q-cs-13',
    track: 'core-cs',
    topic: 'Computer Networks',
    difficulty: 'medium',
    companyTag: 'Juniper',
    prompt:
      'In a /26 IPv4 subnet (subnet mask 255.255.255.192), how many usable host IP addresses are available?',
    options: ['64', '62', '30', '126'],
    correctIndex: 1,
    hint: '32 - 26 = 6 host bits. Subtract 2 for network and broadcast addresses.',
    explanation:
      'With 6 host bits, total addresses = 2^6 = 64. Subtracting the network ID and broadcast address leaves 64 - 2 = 62 usable host addresses.',
    estimatedSeconds: 45,
  },

  // ==================== CODING & DEBUGGING ====================
  {
    id: 'q-code-1',
    track: 'coding',
    topic: 'Output Prediction',
    difficulty: 'medium',
    companyTag: 'TCS Digital',
    prompt: 'What is the exact output of the following C snippet?',
    codeLanguage: 'c',
    codeSnippet: `#include <stdio.h>
int main() {
    int a[] = {10, 20, 30, 40};
    int *p = a;
    printf("%d ", *p++);
    printf("%d", *p);
    return 0;
}`,
    options: ['10 20', '20 20', '10 11', '11 20'],
    correctIndex: 0,
    hint: 'Postfix `++` binds tighter than `*`, so `*p++` is `*(p++)`.',
    explanation:
      'In C, postfix `++` has higher precedence than unary `*`. `*p++` returns the value at `a[0]` (10) and then increments pointer `p` to point to `a[1]`. The second `printf` prints `*p` = 20.',
    estimatedSeconds: 50,
  },
  {
    id: 'q-code-2',
    track: 'coding',
    topic: 'Output Prediction',
    difficulty: 'medium',
    companyTag: 'Infosys SP',
    prompt: 'What will this Python code print?',
    codeLanguage: 'python',
    codeSnippet: `def append_item(val, bucket=[]):
    bucket.append(val)
    return bucket

print(append_item(1))
print(append_item(2))`,
    options: [
      '[1] then [2]',
      '[1] then [1, 2]',
      '[1, 2] then [1, 2]',
      'TypeError at runtime',
    ],
    correctIndex: 1,
    hint: 'In Python, default mutable arguments are evaluated once at function definition time.',
    explanation:
      'Default argument `bucket=[]` is created once when `def append_item` is executed, not on every call. Call 1 mutates it to `[1]`; Call 2 mutates the same list to `[1, 2]`.',
    estimatedSeconds: 45,
  },
  {
    id: 'q-code-3',
    track: 'coding',
    topic: 'Output Prediction',
    difficulty: 'medium',
    companyTag: 'Atlassian',
    prompt: 'What does this JavaScript snippet log to the console?',
    codeLanguage: 'javascript',
    codeSnippet: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    options: ['0, 1, 2', '3, 3, 3', '0, 1, 3', 'undefined, undefined, undefined'],
    correctIndex: 1,
    hint: '`var` is function-scoped (not block-scoped like `let`), and `setTimeout` callbacks run after the loop finishes.',
    explanation:
      'Because `var i` shares a single binding across all iterations, the loop finishes with `i === 3` before the queued timer callbacks execute, logging `3, 3, 3`. Using `let` fixes this to `0, 1, 2`.',
    estimatedSeconds: 45,
  },
  {
    id: 'q-code-4',
    track: 'coding',
    topic: 'Output Prediction',
    difficulty: 'hard',
    companyTag: 'Adobe',
    prompt: 'What is the output of calling `fun(3)` in C++?',
    codeLanguage: 'cpp',
    codeSnippet: `void fun(int n) {
    if (n <= 0) return;
    fun(n - 1);
    cout << n << " ";
    fun(n - 2);
}`,
    options: ['1 2 3', '1 2 1 3 1', '1 2 3 1', '3 2 1 1'],
    correctIndex: 2,
    hint: 'Trace the recursion tree carefully: fun(3) -> fun(2), print 3, fun(1).',
    explanation:
      'fun(1) prints `1`. fun(2) calls fun(1) [prints 1], prints `2`, and calls fun(0) [returns] => `1 2`. fun(3) calls fun(2) [`1 2`], prints `3`, and calls fun(1) [`1`] => `1 2 3 1`.',
    estimatedSeconds: 70,
  },
  {
    id: 'q-code-5',
    track: 'coding',
    topic: 'Bug Fixing',
    difficulty: 'medium',
    companyTag: 'Amazon',
    prompt:
      'Spot the subtle bug in this binary search implementation for large arrays:',
    codeLanguage: 'java',
    codeSnippet: `int binarySearch(int[] arr, int target) {
    int lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    options: [
      'The loop condition should be `lo < hi` instead of `lo <= hi`.',
      '`(lo + hi) / 2` can overflow 32-bit signed integer when lo + hi > Integer.MAX_VALUE; use `lo + (hi - lo) / 2`.',
      '`hi = mid - 1` skips valid elements.',
      'It fails when target is at index 0.',
    ],
    correctIndex: 1,
    hint: 'What happens if `arr.length` is near 2 billion and `target` is in the upper half?',
    explanation:
      'In Java/C++, `lo + hi` can overflow 32-bit signed int, turning negative and causing `ArrayIndexOutOfBoundsException`. `lo + (hi - lo) / 2` prevents overflow.',
    estimatedSeconds: 45,
  },
  {
    id: 'q-code-6',
    track: 'coding',
    topic: 'Bug Fixing',
    difficulty: 'medium',
    companyTag: 'Microsoft',
    prompt:
      'Why does this C++ function cause Undefined Behavior when removing even numbers from a vector?',
    codeLanguage: 'cpp',
    codeSnippet: `for (auto it = nums.begin(); it != nums.end(); ++it) {
    if (*it % 2 == 0) {
        nums.erase(it);
    }
}`,
    options: [
      '`nums.erase(it)` invalidates `it`, so `++it` in the loop header increments an invalidated iterator and skips elements.',
      '`%` cannot be used on dereferenced iterators.',
      '`nums.end()` changes size so the loop never terminates.',
      'Vectors cannot be modified inside a loop under any circumstance.',
    ],
    correctIndex: 0,
    hint: 'What does `vector::erase` return in C++?',
    explanation:
      'Erasing invalidates `it` and subsequent iterators. You must capture the returned valid next iterator (`it = nums.erase(it);`) and only do `++it` in the `else` branch (or use `std::erase_if`).',
    estimatedSeconds: 50,
  },
  {
    id: 'q-code-7',
    track: 'coding',
    topic: 'Time Complexity & Edge Cases',
    difficulty: 'medium',
    companyTag: 'Google',
    prompt:
      'What is the time complexity of building a binary heap from an unsorted array of n elements using bottom-up heapify (Floyd’s algorithm)?',
    options: ['O(n log n)', 'O(n)', 'O(log n)', 'O(n^2)'],
    correctIndex: 1,
    hint: 'Most nodes are near the bottom of the tree and sift down very few levels.',
    explanation:
      'Bottom-up `buildHeap` runs sift-down from n/2 down to 1. Because half the nodes are leaves (0 swaps) and height-h nodes have count n/2^(h+1), the geometric series sums to O(n), not O(n log n).',
    estimatedSeconds: 45,
  },
  {
    id: 'q-code-8',
    track: 'coding',
    topic: 'Time Complexity & Edge Cases',
    difficulty: 'hard',
    companyTag: 'Flipkart',
    prompt:
      'You are checking if a singly linked list has a cycle using Floyd’s fast/slow pointers. Which edge-case guard MUST be in the `while` loop condition to avoid a null-pointer dereference?',
    options: [
      '`while (slow != null)`',
      '`while (fast != null && fast.next != null)`',
      '`while (slow != fast)`',
      '`while (head.next != null)`',
    ],
    correctIndex: 1,
    hint: '`fast` advances by two hops: `fast = fast.next.next`.',
    explanation:
      'Before reading `fast.next.next`, both `fast` and `fast.next` must be non-null; otherwise an odd- or even-length acyclic list will dereference null at the tail.',
    estimatedSeconds: 40,
  },
];
