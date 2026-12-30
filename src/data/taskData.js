/**
 * Task Notebook Curriculum Data — Linked with Portfolio Daily Tasks
 * Source: https://protfolio-mern.vercel.app/#daily-tasks
 * ---------------------------------------------------------------------------
 * HOW TO ADD YOUR DAILY TASKS (Everything updates automatically!):
 *   1. To add a task under an existing topic (e.g. Backend React JS):
 *      Find that subject in `rawSubjects` below and add a new object inside `tasks: [ ... ]`:
 *      {
 *        dayLabel: "Day 10",
 *        title: "Your Task Title",
 *        description: "Short summary of what you built.",
 *        difficulty: "Intermediate",
 *        status: "Completed",
 *        taskType: "Practical",
 *        liveUrl: `${BASE_LIVE}/tasks/be/react/day10/index.html`,
 *        sourceUrl: "https://github.com/Dhineshk0430/...",
 *      }
 *
 *   2. To add a brand-new topic (e.g. Node.js, Express.js, MongoDB):
 *      Add a new subject object in `rawSubjects` with `section: "backend"`
 *      (or `"frontend"`) and `sectionLabel: "Backend (MERN)"` (or `"Frontend"`).
 *
 *   Total task counts, Frontend/Backend counts, Index topics, and all page
 *   numbers (1..N) recalculate automatically without editing any UI files.
 */

const BASE_LIVE = "https://protfolio-mern.vercel.app";

const rawSubjects = [
  // =========================================================================
  // SECTION 1: FRONTEND (57 Tasks)
  // =========================================================================
  {
    id: "fe-html",
    name: "HTML",
    tag: "HTML5",
    section: "frontend",
    sectionLabel: "Frontend",
    accentColor: "#b45309",
    repoUrl:
      "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML",
    summary:
      "Semantic tags, forms, tables, multimedia, and fullflow HTML5 capstone.",
    tasks: [
      {
        dayLabel: "Day 01",
        title: "HTML Basics — Story & Literary Page",
        description:
          "Also includes Murder in Shades of Love & Class Notes PDF. Built foundational HTML5 page structure with headings, paragraphs, text formatting, and clean document flow.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/DAY-1/Story.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/DAY-1",
        requirements: [
          "Set up valid HTML5 document boilerplate",
          "Structure story chapters using semantic headings and paragraphs",
          "Format emphasis and literary quotes cleanly",
        ],
        expectedOutput: "Rendered Story.html page deployed in portfolio tasks",
      },
      {
        dayLabel: "Day 01 (Notes)",
        title: "HTML5 Basic Notes Portal PDF",
        description:
          "Comprehensive HTML5 reference notes PDF covering document structure, core tags, attributes, and syntax fundamentals.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Notes / PDF",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/DAY-1/HTML_5-basic_note_portal.pdf`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/DAY-1",
        requirements: [
          "Document core HTML5 tags and tag anatomy",
          "Include syntax rules and nesting guidelines",
          "Export clean study portal PDF reference",
        ],
        expectedOutput: "Accessible HTML5 Basic Notes Portal PDF",
      },
      {
        dayLabel: "Day 02",
        title: "HTML5 Rules, Syntax & Tags Practice",
        description:
          "Applied HTML5 syntax conventions, attributes, typography elements, and structured markup inside Murder_in_shades_of_love.html.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/DAY-2/Murder_in_shades_of_love.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/DAY-2",
        requirements: [
          "Follow HTML5 lowercase tag and attribute rules",
          "Practice text formatting, links, and breaks",
          "Maintain valid tag nesting throughout",
        ],
        expectedOutput: "Deployed HTML5 story & syntax practice page",
      },
      {
        dayLabel: "Day 03",
        title: "Block, Inline, Semantic & Non-Semantic Elements",
        description:
          "Demonstrated block-level vs inline element behavior alongside semantic landmarks vs generic non-semantic containers.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/DAY-3/Task-1.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/DAY-3",
        requirements: [
          "Compare block and inline rendering behavior",
          "Use semantic tags like header, main, section, and footer",
          "Contrast semantic markup with div/span usage",
        ],
        expectedOutput: "Interactive Task-1.html showcasing element categories",
      },
      {
        dayLabel: "Day 04",
        title: "Student Profile, Personal Website & Product Page",
        description:
          "Built multi-section student profile, personal showcase, and product layout pages using clean HTML5 structure.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/DAY-4/Student_profile_task-1/profile.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/DAY-4",
        requirements: [
          "Create structured student profile with bio and skills",
          "Organize personal and product sections with lists and images",
          "Link sub-pages cleanly using relative paths",
        ],
        expectedOutput: "Working Student Profile HTML page",
      },
      {
        dayLabel: "Day 05",
        title: "HTML Forms — Student Registration & Mini Product",
        description:
          "Implemented student registration forms with text, email, radio, checkbox, select dropdowns, and submission controls.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/DAY-5/Student_registration_task-2/student_registration.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/DAY-5",
        requirements: [
          "Bind labels and input fields clearly",
          "Use proper input types and required constraints",
          "Structure registration sections cleanly",
        ],
        expectedOutput: "Deployed student_registration.html form page",
      },
      {
        dayLabel: "Day 06",
        title: "Tables + Forms Combined Layouts (Tasks 1–5)",
        description:
          "Combined HTML tables and form controls across five structured layout exercises including alignment and cell spanning.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/DAY-6/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/DAY-6",
        requirements: [
          "Build data tables with thead, tbody, rowspan, and colspan",
          "Integrate form inputs cleanly inside structured layouts",
          "Organize Tasks 1–5 from index.html",
        ],
        expectedOutput: "Combined Tables & Forms index page",
      },
      {
        dayLabel: "Day 07",
        title: "HTML Full Document Revision",
        description:
          "Comprehensive revision bringing together semantic layout, media, lists, tables, and forms in one complete HTML5 document.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Revision",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/DAY-7/full_revision.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/DAY-7",
        requirements: [
          "Review all core HTML5 structural and interactive elements",
          "Ensure clean indentation and semantic clarity",
          "Test internal anchor navigation",
        ],
        expectedOutput: "Complete full_revision.html showcase",
      },
      {
        dayLabel: "Day 08",
        title: "Fullflow Complete HTML5 Website Project",
        description:
          "End-to-end multi-section HTML5 website capstone demonstrating full page flow without external frameworks.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Capstone",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/fullflow/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/fullflow",
        requirements: [
          "Design full navigation flow across sections/pages",
          "Embed media, tables, and contact forms",
          "Verify links and asset paths across the project",
        ],
        expectedOutput: "Complete HTML5 Fullflow website",
      },
      {
        dayLabel: "Day 09",
        title: "HTML Assessment Test Paper (Aug 29)",
        description:
          "Completed HTML5 assessment test paper covering semantic tags, forms, tables, and markup fundamentals.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Assessment",
        liveUrl: `${BASE_LIVE}/tasks/fe/html/Test/Aug-29-2026-HTML-Test.pdf`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/HTML/Test",
        requirements: [
          "Answer HTML5 semantic and structural questions",
          "Complete form and table coding prompts",
          "Archive graded test PDF",
        ],
        expectedOutput: "HTML Assessment Test PDF",
      },
    ],
  },

  {
    id: "fe-css",
    name: "CSS",
    tag: "CSS3",
    section: "frontend",
    sectionLabel: "Frontend",
    accentColor: "#1d4ed8",
    repoUrl:
      "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/CSS",
    summary:
      "Selectors, Box Model, Flexbox, Positioning, Grid, Units, and iLovePDF UI clone.",
    tasks: [
      {
        dayLabel: "Day 01",
        title: "CSS Selectors & Specificity",
        description:
          "Practiced element, class, ID, descendant, and attribute selectors along with CSS cascade and specificity rules.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/css/Day2/class/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/CSS/Day2",
        requirements: [
          "Apply class, ID, and combinator selectors",
          "Resolve specificity conflicts cleanly",
          "Style typography and color palettes",
        ],
        expectedOutput: "Styled CSS selectors demo page",
      },
      {
        dayLabel: "Day 02",
        title: "CSS Box Model & Background Styling",
        description:
          "Explored padding, border, margin, box-sizing, and layered background colors/images.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/css/DAY3/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/CSS/DAY3",
        requirements: [
          "Configure border-box sizing and spacing",
          "Style backgrounds, borders, and rounded corners",
          "Balance card spacing cleanly",
        ],
        expectedOutput: "Box Model & background layout page",
      },
      {
        dayLabel: "Day 03",
        title: "Display Properties — Block, Inline & Flexbox ID Card",
        description:
          "Built a structured ID card layout contrasting display block/inline/inline-block with Flexbox alignment.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/css/DAY4/Task/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/CSS/DAY4",
        requirements: [
          "Compare block, inline, and inline-block boxes",
          "Center and align ID card items with Flexbox",
          "Add polished card shadows and badges",
        ],
        expectedOutput: "Flexbox ID Card task page",
      },
      {
        dayLabel: "Day 04",
        title: "CSS Positioning — Relative, Absolute, Fixed & Sticky",
        description:
          "Implemented overlapping badges, sticky headers, and fixed controls using CSS position properties and z-index.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/css/DAY5/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/CSS/DAY5",
        requirements: [
          "Anchor absolute children inside relative containers",
          "Implement sticky navigation and fixed floating elements",
          "Control stacking order with z-index",
        ],
        expectedOutput: "CSS Positioning interactive demo",
      },
      {
        dayLabel: "Day 05",
        title: "Pseudo-Classes & Pseudo-Elements",
        description:
          "Enhanced buttons, forms, and decorative badges using :hover, :focus, :nth-child, ::before, and ::after.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/css/DAY6/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/CSS/DAY6",
        requirements: [
          "Style interactive hover and focus states",
          "Insert decorative content via ::before and ::after",
          "Target list rows with structural pseudo-classes",
        ],
        expectedOutput: "Interactive pseudo-class/element showcase",
      },
      {
        dayLabel: "Day 06",
        title: "CSS Grid Layout Properties",
        description:
          "Created multi-column responsive grid layouts using grid-template-columns, gap, and span tracks.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/css/Day7/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/CSS/Day7",
        requirements: [
          "Define explicit column/row tracks with fr units",
          "Span items across multiple columns and rows",
          "Align grid cells cleanly",
        ],
        expectedOutput: "CSS Grid multi-panel layout",
      },
      {
        dayLabel: "Day 07",
        title: "Units, Cascading & Responsive Header",
        description:
          "Built a responsive header bar using rem, em, %, vw/vh units alongside media queries.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/css/Day8/task/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/CSS/Day8",
        requirements: [
          "Use relative units (rem, %, vw) for fluid scaling",
          "Build a clean responsive header navigation",
          "Test breakpoints across mobile and desktop",
        ],
        expectedOutput: "Responsive header task page",
      },
      {
        dayLabel: "Day 08",
        title: "Final CSS Capstone — iLovePDF Website Clone",
        description:
          "Recreated the iLovePDF landing page UI featuring tool cards grid, hero header, badges, and responsive layout in pure CSS.",
        difficulty: "Advanced",
        status: "Completed",
        taskType: "Capstone",
        liveUrl: `${BASE_LIVE}/tasks/fe/css/Day9/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/CSS/Day9",
        requirements: [
          "Replicate multi-card PDF tool grid accurately",
          "Style brand colors, hover elevations, and navbar",
          "Ensure responsive adaptation on smaller screens",
        ],
        expectedOutput: "Full iLovePDF UI Clone in CSS3",
        marginNote: "CSS Capstone Project!",
      },
    ],
  },

  {
    id: "fe-bootstrap",
    name: "Bootstrap",
    tag: "BS5",
    section: "frontend",
    sectionLabel: "Frontend",
    accentColor: "#6d28d9",
    repoUrl:
      "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/BS",
    summary:
      "Utility classes, responsive grid, navbars, carousels, and forms.",
    tasks: [
      {
        dayLabel: "Day 01",
        title: "Bootstrap Setup & Grid Fundamentals",
        description:
          "Configured Bootstrap 5 CDN/utilities and built responsive multi-column containers, rows, and spacing helpers.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/bs/Day1/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/BS/Day1",
        requirements: [
          "Configure Bootstrap 5 container and 12-column grid",
          "Apply spacing, typography, and color utilities",
          "Verify column stacking across sm/md/lg breakpoints",
        ],
        expectedOutput: "Responsive Bootstrap grid page",
      },
      {
        dayLabel: "Day 02",
        title: "Responsive Website — Navbar, Carousel & Forms",
        description:
          "Built a full responsive Bootstrap 5 website combining collapsible navbar, image carousel, cards, and contact forms.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/bs/Day2/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/BS/Day2",
        requirements: [
          "Wire collapsible Bootstrap navbar toggler",
          "Configure auto-sliding carousel with controls",
          "Style card decks and responsive form controls",
        ],
        expectedOutput: "Complete Bootstrap 5 responsive website",
      },
    ],
  },

  {
    id: "fe-tailwind",
    name: "Tailwind CSS",
    tag: "TW",
    section: "frontend",
    sectionLabel: "Frontend",
    accentColor: "#0284c7",
    repoUrl:
      "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Tailwind",
    summary:
      "Utility-first styling, responsive cards, e-commerce layout & modern components.",
    tasks: [
      {
        dayLabel: "Day 01",
        title: "Tailwind CSS Storefront & Component Layout",
        description:
          "Created a utility-first e-commerce storefront with responsive product cards, badges, hover states, and grid layout.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/tailwind/Day1/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Tailwind/Day1",
        requirements: [
          "Compose product cards with Tailwind flex/grid utilities",
          "Apply responsive prefixes and hover transitions",
          "Keep layout crisp across mobile and desktop",
        ],
        expectedOutput: "Tailwind CSS Storefront live build",
      },
    ],
  },

  {
    id: "fe-javascript",
    name: "JavaScript",
    tag: "JS",
    section: "frontend",
    sectionLabel: "Frontend",
    accentColor: "#ca8a04",
    repoUrl:
      "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js",
    summary:
      "18 days of JS fundamentals, loops, arrays, ES6+, callbacks, DOM, auth & closures.",
    tasks: [
      {
        dayLabel: "Day 01",
        title: "JS Introduction — Data Types, Numbers & Console",
        description:
          "Explored primitive data types, arithmetic operators, typeof checks, and console debugging basics.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day1/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day1",
        requirements: [
          "Practice string, number, boolean, null, and undefined",
          "Run console expressions and arithmetic checks",
        ],
        expectedOutput: "JS Day 1 console & browser exercises",
      },
      {
        dayLabel: "Day 02",
        title: "Variable Declarations — 30 var/let/const Tasks",
        description:
          "Solved 30 variable scoping, hoisting, reassignment, and block-scope exercises comparing var, let, and const.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day2/Task1/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day2",
        requirements: [
          "Compare var function scope vs let/const block scope",
          "Verify const immutability rules",
        ],
        expectedOutput: "30 variable declaration tasks completed",
      },
      {
        dayLabel: "Day 03",
        title: "String Methods & Manipulation",
        description:
          "Implemented string slicing, trimming, case transforms, split/join, and substring search tasks.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day3/task-1/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day3",
        requirements: [
          "Use slice, substring, replace, split, and includes",
          "Format and normalize user string inputs",
        ],
        expectedOutput: "Interactive String Methods task page",
      },
      {
        dayLabel: "Day 04",
        title: "Conditions & Loops (Tasks 1–5)",
        description:
          "Solved conditional branching (if/else, switch) and iterative loop problems across 5 practical tasks.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day4/task1/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day4",
        requirements: [
          "Write clean if/else-if and switch conditions",
          "Solve iteration problems with for and while loops",
        ],
        expectedOutput: "Conditions & Loops Tasks 1–5",
      },
      {
        dayLabel: "Day 05",
        title: "Loop Operations Practice (Tasks 1–10)",
        description:
          "Completed 10 loop logic challenges covering number patterns, sums, factorials, and range filtering.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day5/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day5",
        requirements: [
          "Implement nested loops and accumulator variables",
          "Handle edge cases cleanly in all 10 tasks",
        ],
        expectedOutput: "10 Loop Operations exercises",
      },
      {
        dayLabel: "Day 06",
        title: "Arrays, Objects & Array of Objects",
        description:
          "Practiced array indexing, object properties, and iterating arrays of structured objects.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day6/task/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day6",
        requirements: [
          "Create and mutate arrays and object records",
          "Filter and display arrays of objects dynamically",
        ],
        expectedOutput: "Arrays & Objects practice output",
      },
      {
        dayLabel: "Day 07",
        title: "Fibonacci Series & Problem Solving (1–10)",
        description:
          "Implemented Fibonacci sequence generation alongside 10 core algorithmic problem-solving exercises.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day7/Task/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day7",
        requirements: [
          "Generate Fibonacci terms accurately",
          "Solve numeric and sequence logic tasks 1–10",
        ],
        expectedOutput: "Fibonacci & problem solving suite",
      },
      {
        dayLabel: "Day 08",
        title: "Fibonacci Series with Functions",
        description:
          "Refactored Fibonacci sequence logic into reusable parameterized JavaScript functions with return values.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day8/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day8",
        requirements: [
          "Encapsulate Fibonacci logic in pure functions",
          "Validate N-term bounds before computing",
        ],
        expectedOutput: "Functional Fibonacci generator",
      },
      {
        dayLabel: "Test 01",
        title: "JS Assessment Paper (Oct 3)",
        description:
          "JavaScript fundamentals assessment covering variables, loops, arrays, strings, and functions.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Assessment",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Test-03-oct/JS-Test-3Oct.pdf`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Test-03-oct",
        requirements: [
          "Solve core JavaScript assessment questions",
          "Document clean code solutions in PDF",
        ],
        expectedOutput: "JS Assessment Paper PDF (Oct 3)",
      },
      {
        dayLabel: "Day 09",
        title: "Functions & Pattern Practice (Tasks 1–5)",
        description:
          "Practiced function declarations, expressions, arrow functions, and pattern printing exercises.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day9/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day9",
        requirements: [
          "Write reusable pattern and helper functions",
          "Compare function declaration vs arrow syntax",
        ],
        expectedOutput: "Functions & Pattern tasks 1–5",
      },
      {
        dayLabel: "Day 10",
        title: "ES6+ Features Practice (Tasks 1–10)",
        description:
          "Implemented ES6+ destructuring, template literals, default parameters, spread/rest, and arrow functions.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day10/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day10",
        requirements: [
          "Use destructuring and spread/rest operators",
          "Replace string concatenation with template literals",
        ],
        expectedOutput: "10 ES6+ feature implementations",
      },
      {
        dayLabel: "Day 11",
        title: "ES6+ Callbacks & Higher-Order Functions",
        description:
          "Mastered callbacks and higher-order array methods including map, filter, reduce, and forEach.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day11/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day11",
        requirements: [
          "Pass callback functions into higher-order utilities",
          "Transform and aggregate datasets with map/filter/reduce",
        ],
        expectedOutput: "Callbacks & Higher-Order Functions page",
        marginNote: "Key foundation for React!",
      },
      {
        dayLabel: "Day 12",
        title: "DOM Introduction & Element Selection",
        description:
          "Selected and updated DOM nodes dynamically using getElementById, querySelector, querySelectorAll, and textContent.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day12/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day12",
        requirements: [
          "Query single and multiple DOM nodes cleanly",
          "Modify classes, styles, and text safely",
        ],
        expectedOutput: "Interactive DOM selection showcase",
      },
      {
        dayLabel: "Day 13",
        title: "DOM Events & Interactive Functions",
        description:
          "Wired click, input, and hover event listeners to trigger interactive DOM updates and UI feedback.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day13/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day13",
        requirements: [
          "Attach addEventListener handlers without inline JS",
          "Update DOM state cleanly on user interaction",
        ],
        expectedOutput: "Event-driven interactive DOM page",
      },
      {
        dayLabel: "Day 14",
        title: "Form Handling & DOM Processing Part 1",
        description:
          "Handled form submission, preventDefault(), input validation, and live DOM output rendering.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day14/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day14",
        requirements: [
          "Read form input values cleanly on submit",
          "Validate required fields and display feedback",
        ],
        expectedOutput: "DOM Form Handling Part 1 page",
      },
      {
        dayLabel: "Day 15",
        title: "Form Handling & DOM Processing Part 2",
        description:
          "Extended DOM form workflows with dynamic list/table rendering, validation cues, and state reset.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day15/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day15",
        requirements: [
          "Append validated form entries dynamically to the DOM",
          "Clear and reset fields after submission",
        ],
        expectedOutput: "DOM Form Handling Part 2 page",
      },
      {
        dayLabel: "Day 16",
        title: "Interactive Website Handling with DOM",
        description:
          "Combined multi-section interactive UI controls, toggles, and dynamic state rendering using vanilla DOM APIs.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day16/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day16",
        requirements: [
          "Coordinate multiple interactive DOM components",
          "Keep event handlers modular and responsive",
        ],
        expectedOutput: "Interactive DOM website showcase",
      },
      {
        dayLabel: "Day 17",
        title: "DOM Login, Register & Auth Storage",
        description:
          "Built client-side registration and login pages storing user credentials and session state in browser Web Storage.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day17/tasks/register.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day17",
        requirements: [
          "Save registered users safely in localStorage",
          "Authenticate login attempts and redirect on success",
        ],
        expectedOutput: "Working Register/Login flow in vanilla JS",
      },
      {
        dayLabel: "Day 18",
        title: "Closures & Lexical Scope Practice",
        description:
          "Implemented closure-based factories preserving private lexical variables across returned inner functions.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/js/Day18/tasks/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Js/Day18",
        requirements: [
          "Encapsulate private state inside outer functions",
          "Invoke returned inner functions retaining outer scope",
        ],
        expectedOutput: "Closures & Lexical Scope demo",
      },
    ],
  },

  {
    id: "fe-react",
    name: "React JS",
    tag: "REACT",
    section: "frontend",
    sectionLabel: "Frontend",
    accentColor: "#0369a1",
    repoUrl: "https://github.com/Dhineshk0430/Sla_React",
    summary:
      "Vite setup, routing, primitive/non-primitive rendering, useState, forms, useEffect & auth.",
    tasks: [
      {
        dayLabel: "Day 01",
        title: "React & Vite Setup Verification",
        description:
          "Scaffolded initial React + Vite workspace and verified local dev build rendering.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Setup / Verification",
        liveUrl: `${BASE_LIVE}/tasks/fe/react-fe/Day1/tasks/react4vite.png`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/React/Day1",
        requirements: [
          "Initialize React project with Vite",
          "Verify HMR dev server and clean entry mount",
        ],
        expectedOutput: "Verified React + Vite setup screenshot",
      },
      {
        dayLabel: "Day 02",
        title: "Component Composition & Tripyfy Navbar",
        description:
          "Created modular React components including the Tripyfy travel brand navigation bar and hero section.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/projects/tripyfy/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/React/Day2/tripyfyapp",
        requirements: [
          "Split header, navbar, and page sections into JSX components",
          "Style responsive travel brand UI",
        ],
        expectedOutput: "Deployed Tripyfy React app",
      },
      {
        dayLabel: "Day 03",
        title: "React Portfolio v1 Preview",
        description:
          "Early React portfolio layout prototype organizing hero, projects, and personal intro components.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Preview",
        liveUrl: `${BASE_LIVE}/tasks/fe/react-fe/Day3/Screenshot%202026-10-24%20143800.png`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/React/Day3",
        requirements: [
          "Build multi-section React portfolio prototype",
          "Capture UI preview snapshot",
        ],
        expectedOutput: "React Portfolio v1 preview",
      },
      {
        dayLabel: "Day 06",
        title: "React Router Multi-Page Navigation",
        description:
          "Configured React Router routes and Link navigation across multiple views without full browser reloads.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/react/day6/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Sla_React/tree/main/Day-6/myapp",
        requirements: [
          "Wrap app in BrowserRouter / HashRouter",
          "Define Routes and Link navigation bar",
        ],
        expectedOutput: "Multi-page React Router app",
      },
      {
        dayLabel: "Day 07",
        title: "Primitive Rendering (String, Number, Boolean, Falsy)",
        description:
          "Demonstrated JSX rendering rules for strings, numbers, booleans, null, undefined, and conditional expressions.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/react/day7/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Sla_React/tree/main/Day7/taskapp",
        requirements: [
          "Render primitive types safely inside JSX",
          "Handle boolean and falsy values explicitly",
        ],
        expectedOutput: "Primitive rendering React demo",
      },
      {
        dayLabel: "Day 08",
        title: "Non-Primitive Rendering & Product Cards",
        description:
          "Rendered arrays and nested object lists using .map() with stable keys to display product card grids.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/react/day8/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Sla_React/tree/main/Day8/tasknonprimitiverenduring",
        requirements: [
          "Map arrays of product objects into JSX cards",
          "Provide unique key props for every card",
        ],
        expectedOutput: "Product cards React app",
      },
      {
        dayLabel: "Day 09",
        title: "Counter App with useState Hook",
        description:
          "Built an interactive counter application managing state increments, decrements, and resets with useState.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/react/day9/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Sla_React/tree/main/Day9/taskapp",
        requirements: [
          "Initialize counter state using useState",
          "Update state cleanly on button clicks",
        ],
        expectedOutput: "Interactive useState Counter app",
      },
      {
        dayLabel: "Day 10",
        title: "Controlled Form Handling in React",
        description:
          "Implemented controlled React inputs, state-bound form submission, and live preview of submitted data.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/react/day10/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Sla_React/tree/main/Day10/formhandlingapp",
        requirements: [
          "Bind form inputs via value and onChange",
          "Handle onSubmit cleanly without page refresh",
        ],
        expectedOutput: "Controlled React form app",
      },
      {
        dayLabel: "Day 11",
        title: "useEffect Lifecycle & Registration",
        description:
          "Combined useEffect side-effects and dependency arrays with user registration workflows.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/react/day11/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Sla_React/tree/main/Day11/useeffectapp",
        requirements: [
          "Run side effects cleanly with useEffect",
          "Synchronize registration state with storage",
        ],
        expectedOutput: "useEffect Registration React app",
      },
      {
        dayLabel: "Day 12",
        title: "Login, Register & Dashboard Auth Flow",
        description:
          "Built a complete React Login, Register, and protected Dashboard routing workflow.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/react/day12/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Sla_React/tree/main/Day12/loginregister",
        requirements: [
          "Validate registration and login credentials",
          "Navigate authenticated users to Dashboard",
        ],
        expectedOutput: "React Auth & Dashboard flow",
      },
    ],
  },

  {
    id: "fe-sql",
    name: "SQL",
    tag: "SQL",
    section: "frontend",
    sectionLabel: "Frontend",
    accentColor: "#7c2d12",
    repoUrl:
      "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Sql",
    summary:
      "SQL fundamentals: table creation, DDL, DML, DQL & combined query practice.",
    tasks: [
      {
        dayLabel: "Day 01",
        title: "SQL Table Creation — Warehouse Schema",
        description:
          "Designed Warehouse SQL schema using CREATE TABLE with primary keys, data types, and column constraints.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "SQL Script",
        liveUrl: `${BASE_LIVE}/tasks/fe/sql/Day1/Warehouse.sql`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Sql/Day1",
        requirements: [
          "Create Warehouse tables with proper column types",
          "Apply PRIMARY KEY and NOT NULL constraints",
        ],
        expectedOutput: "Warehouse.sql DDL script",
      },
      {
        dayLabel: "Day 02",
        title: "DDL & DML Operations (Alter, Insert, Update)",
        description:
          "Executed ALTER TABLE modifications along with INSERT, UPDATE, and DELETE DML statements.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "SQL Script",
        liveUrl: `${BASE_LIVE}/tasks/fe/sql/Day2/day2.sql`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Sql/Day2",
        requirements: [
          "Alter existing table columns cleanly",
          "Insert, update, and remove sample rows safely",
        ],
        expectedOutput: "day2.sql DDL & DML script",
      },
      {
        dayLabel: "Day 03",
        title: "DQL Queries, Filtering & Aggregations",
        description:
          "Queried tables using SELECT, WHERE, ORDER BY, GROUP BY, and aggregate functions.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "SQL Script",
        liveUrl: `${BASE_LIVE}/tasks/fe/sql/Day3/day3.sql`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Sql/Day3",
        requirements: [
          "Filter datasets using WHERE and pattern operators",
          "Summarize records with COUNT, SUM, AVG, and GROUP BY",
        ],
        expectedOutput: "day3.sql DQL queries",
      },
      {
        dayLabel: "Day 04",
        title: "Combined SQL DDL/DML/DQL Practice",
        description:
          "Combined schema creation, data seeding, updates, and analytical SELECT queries in one script.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "SQL Script",
        liveUrl: `${BASE_LIVE}/tasks/fe/sql/Day4/day4.sql`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Sql/Day4",
        requirements: [
          "Combine DDL, DML, and DQL seamlessly",
          "Verify output rows across query blocks",
        ],
        expectedOutput: "day4.sql combined practice script",
      },
      {
        dayLabel: "Day 06",
        title: "Advanced SQL Practice Queries",
        description:
          "Practiced multi-condition queries, sorting, joins, and analytical reporting statements.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "SQL Script",
        liveUrl: `${BASE_LIVE}/tasks/fe/sql/day6/practice.sql`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Sql",
        requirements: [
          "Write structured multi-clause SQL queries",
          "Validate result ordering and groupings",
        ],
        expectedOutput: "practice.sql advanced query file",
      },
    ],
  },

  {
    id: "fe-basics",
    name: "Web Basics",
    tag: "WEB",
    section: "frontend",
    sectionLabel: "Frontend",
    accentColor: "#0f766e",
    repoUrl:
      "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Basics",
    summary: "Foundational web evolution & architecture notes.",
    tasks: [
      {
        dayLabel: "Day 01",
        title: "Web & Internet Foundations PDF",
        description:
          "Study notes covering how browsers, HTTP, DNS, servers, and web pages work together.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Notes / PDF",
        liveUrl: `${BASE_LIVE}/tasks/fe/basics/Day_1/Day_1.pdf`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Basics/Day_1",
        requirements: [
          "Summarize client-server request/response flow",
          "Document URL, DNS, and browser rendering basics",
        ],
        expectedOutput: "Day_1.pdf foundations notes",
      },
      {
        dayLabel: "Day 02",
        title: "Evolution of Websites Showcase",
        description:
          "Interactive HTML showcase tracing Web 1.0 static pages through Web 2.0 dynamic apps to modern architectures.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/fe/basics/Day_2/Evolution_of_website.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhinesh7265_frontend_12-2/tree/main/Basics/Day_2",
        requirements: [
          "Compare Web 1.0, Web 2.0, and modern SPA eras",
          "Present timeline clearly in HTML",
        ],
        expectedOutput: "Evolution_of_website.html page",
      },
    ],
  },

  // =========================================================================
  // SECTION 2: BACKEND / MERN BATCH (20 Tasks)
  // =========================================================================
  {
    id: "be-javascript",
    name: "JavaScript",
    tag: "JS",
    section: "backend",
    sectionLabel: "Backend (MERN)",
    accentColor: "#9f1239",
    repoUrl: "https://github.com/Dhineshk0430/Mern_backend_dhineshkumar",
    summary:
      "MERN batch JS logic building: array algorithms, closures, bank account state & callbacks.",
    tasks: [
      {
        dayLabel: "Day 01",
        title: "MERN JS Foundations & Script Exercises",
        description:
          "Started MERN backend track with core JavaScript logic building, expressions, and output verification.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/js/Day1/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Mern_backend_dhineshkumar/tree/main/Day1",
        requirements: [
          "Set up MERN JS workspace exercises",
          "Verify core algorithmic outputs cleanly",
        ],
        expectedOutput: "MERN JS Day 1 live exercises",
      },
      {
        dayLabel: "Day 02",
        title: "Array Traversal & Second Smallest Logic",
        description:
          "Implemented array traversal algorithms to find minimum and second-smallest elements without built-in sort.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Algorithm",
        liveUrl: `${BASE_LIVE}/tasks/be/js/Day2/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Mern_backend_dhineshkumar/tree/main/Day2",
        requirements: [
          "Track smallest and second-smallest in one pass",
          "Handle duplicate minimum values properly",
        ],
        expectedOutput: "Second-smallest array traversal output",
      },
      {
        dayLabel: "Day 03",
        title: "Loop & Array Problem Solving",
        description:
          "Solved iterative array processing and numeric logic problems using clean loops.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Algorithm",
        liveUrl: `${BASE_LIVE}/tasks/be/js/Day3/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Mern_backend_dhineshkumar/tree/main/Day3",
        requirements: [
          "Iterate arrays with index and value checks",
          "Verify results across multiple test cases",
        ],
        expectedOutput: "Loop & array problem solutions",
      },
      {
        dayLabel: "Day 04",
        title: "Positive / Negative / Zero Array Classifier",
        description:
          "Classified and counted positive, negative, and zero elements inside input arrays.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Algorithm",
        liveUrl: `${BASE_LIVE}/tasks/be/js/Day4/Day4.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Mern_backend_dhineshkumar/tree/main/Day4",
        requirements: [
          "Count positive, negative, and zero elements accurately",
          "Render classification totals in browser",
        ],
        expectedOutput: "Day4.html classifier results",
      },
      {
        dayLabel: "Day 06",
        title: "Array Frequency & Filtering Practice",
        description:
          "Computed element frequencies and filtered arrays based on dynamic criteria.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Algorithm",
        liveUrl: `${BASE_LIVE}/tasks/be/js/Day6/Day4.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Mern_backend_dhineshkumar/tree/main/Day6",
        requirements: [
          "Count element occurrences cleanly",
          "Filter matching elements without mutating input",
        ],
        expectedOutput: "Array frequency & filtering output",
      },
      {
        dayLabel: "Day 07",
        title: "Bank Account Closure (Deposit & Withdraw)",
        description:
          "Built a closure-encapsulated Bank Account module supporting private balance, deposit, withdraw, and balance check.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/js/Day7/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Mern_backend_dhineshkumar/tree/main/Day7",
        requirements: [
          "Keep balance private inside closure scope",
          "Guard withdrawals against insufficient balance",
        ],
        expectedOutput: "Bank Account Closure interactive task",
        marginNote: "Real-world closure pattern!",
      },
      {
        dayLabel: "Day 08",
        title: "Callbacks & Counter Closure Factory",
        description:
          "Combined callback execution patterns with reusable counter closure factories.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/js/Day8/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Mern_backend_dhineshkumar/tree/main/Day8",
        requirements: [
          "Invoke callback handlers inside factory functions",
          "Maintain independent counter instances",
        ],
        expectedOutput: "Callbacks & counter closure factory",
      },
      {
        dayLabel: "Day 09",
        title: "Manual Array Deduplication Algorithm",
        description:
          "Removed duplicate values from arrays manually without Set, preserving original element order.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Algorithm",
        liveUrl: `${BASE_LIVE}/tasks/be/js/Day9/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Mern_backend_dhineshkumar/tree/main/Day9",
        requirements: [
          "Check uniqueness manually during traversal",
          "Return deduplicated array preserving first occurrence",
        ],
        expectedOutput: "Manual deduplication algorithm output",
      },
    ],
  },

  {
    id: "be-react",
    name: "React JS",
    tag: "REACT",
    section: "backend",
    sectionLabel: "Backend (MERN)",
    accentColor: "#7e22ce",
    repoUrl:
      "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar",
    summary:
      "MERN batch React JS daily tasks: components, props, routing, hooks, state & forms.",
    tasks: [
      {
        dayLabel: "Day 02",
        title: "Component Architecture — Navbar, Welcome, Student, Footer",
        description:
          "Structured a modular React app composed of Navbar, Welcome, Student, and Footer components.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day2/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day2/day2app",
        requirements: [
          "Create dedicated JSX files per UI section",
          "Compose layout cleanly in App.jsx",
        ],
        expectedOutput: "MERN React Day 2 component app",
      },
      {
        dayLabel: "Day 03",
        title: "Props & Reusable Card / ActionButton Components",
        description:
          "Built reusable Card and ActionButton components configured dynamically via React props.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day3/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day3/propsapp",
        requirements: [
          "Pass title, metadata, and callbacks via props",
          "Reuse Card and ActionButton across multiple entries",
        ],
        expectedOutput: "Props-driven reusable components app",
      },
      {
        dayLabel: "Day 04",
        title: "React Router Multi-Page App & Dashboard Routes",
        description:
          "Configured multi-page navigation and nested dashboard routes using React Router.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day4-task1/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day4/task1",
        requirements: [
          "Define top-level and dashboard route views",
          "Highlight active navigation links",
        ],
        expectedOutput: "React Router Dashboard app",
      },
      {
        dayLabel: "Day 05",
        title: "Hooks & Nested Routing Workflow",
        description:
          "Practiced React hooks combined with nested route layouts and dynamic route views.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day5/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day5/hooksprocess",
        requirements: [
          "Render nested child routes inside parent layout",
          "Manage interactive hook state across views",
        ],
        expectedOutput: "Hooks & Nested Routing app",
      },
      {
        dayLabel: "Day 06",
        title: "Interactive Counter & Conditional Rendering",
        description:
          "Implemented stateful counter interactions paired with conditional UI rendering states.",
        difficulty: "Beginner",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day6/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day6/counter",
        requirements: [
          "Toggle UI badges conditionally based on count",
          "Prevent invalid negative states if constrained",
        ],
        expectedOutput: "Counter & Conditional Rendering app",
      },
      {
        dayLabel: "Day 07",
        title: "Dynamic State Array Updates (Add & Render)",
        description:
          "Updated React array state immutably to add new items and render updated lists immediately.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day7-update/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day7/update",
        requirements: [
          "Append entries with spread operator [...prev, item]",
          "Render updated items cleanly with keys",
        ],
        expectedOutput: "Dynamic array state update app",
      },
      {
        dayLabel: "Day 08",
        title: "Controlled Input & Dynamic List Builder",
        description:
          "Built a controlled input workflow capturing user text into a live dynamic list.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day8/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day8/input",
        requirements: [
          "Bind controlled input value to useState",
          "Validate non-empty submissions and clear input",
        ],
        expectedOutput: "Controlled Input List Builder",
      },
      {
        dayLabel: "Day 09",
        title: "Multi-Field Form Handling & Table State",
        description:
          "Managed multi-field React form state and rendered submitted records inside a dynamic table.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day9/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day9/formhandling",
        requirements: [
          "Handle multiple form fields in unified state object",
          "Append submitted rows into a live React table",
        ],
        expectedOutput: "Multi-field Form & Table React app",
      },
      {
        dayLabel: "Day 10",
        title: "Controlled Inputs & Add Task Records (Router Pages)",
        description:
          "Built a two-page React Router app with reusable form components: Task 1 manages controlled userData inputs via spread updates, and Task 2 creates timestamped records in arr state with alert feedback.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day10/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day10/taskapp",
        requirements: [
          "Bind userName, userEmail, and userAge inputs to userData state",
          "Update only the changed field using e.target.name and spread operator",
          "Append records with id: Date.now(), reset inputs, and trigger alert on Add Task",
        ],
        expectedOutput: "Two-page React app linking Task 1 and Task 2",
      },
      {
        dayLabel: "Day 11",
        title: "Register, Login Validation & LocalStorage Dashboard",
        description:
          "Combined React Router navigation, user registration persisted in localStorage, credential validation with .find(), and a Dashboard reading the logged-in user via JSON.parse().",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day11/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day11/authapp",
        requirements: [
          "Collect userName, userEmail, and userPassword and persist array in localStorage",
          "Validate Login credentials against stored array using .find()",
          "Read and parse stored user with localStorage.getItem() & JSON.parse() on Dashboard",
        ],
        expectedOutput: "Working Register, Login & Dashboard auth flow",
      },
      {
        dayLabel: "Day 12",
        title: "useEffect Dependency Array, Timers & Cleanup (Tasks 1–5)",
        description:
          "Built 5 interactive React useEffect exercises: dependency array count logging, effect without dependency array, setInterval timer with clearInterval cleanup, setTimeout 3s one-time log with clearTimeout cleanup, and combined counter + interval cleanup.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Practical",
        liveUrl: `${BASE_LIVE}/tasks/be/react/day12/index.html`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/Day12/taskapp",
        requirements: [
          "Task 1 & 2: Log count with [count] dependency array vs unconditional render effect",
          "Task 3: Run 1000ms setInterval counter and clean up with clearInterval(timerId)",
          "Task 4: Run 3000ms setTimeout message and cancel with clearTimeout(timeoutId) on unmount",
          "Task 5: Combine [count] logger useEffect and [] interval timer cleanup in one component",
        ],
        expectedOutput: "Interactive 5-Task useEffect & Cleanup Lab",
      },
      {
        dayLabel: "Test",
        title: "MERN React Assessment Paper (Dec 12)",
        description:
          "Completed MERN batch React JS assessment paper covering components, props, hooks, and routing.",
        difficulty: "Intermediate",
        status: "Completed",
        taskType: "Assessment",
        liveUrl: `${BASE_LIVE}/tasks/be/react/test/React_Test_12_12_26.pdf`,
        sourceUrl:
          "https://github.com/Dhineshk0430/Dhineshk0430-Mern_backend_React_Dhineshkumar/tree/main/test",
        requirements: [
          "Complete React practical & theory questions",
          "Archive graded Dec 12 React assessment PDF",
        ],
        expectedOutput: "React_Test_12_12_26.pdf",
      },
    ],
  },
];

/**
 * Automatically groups Frontend subjects first, then Backend subjects,
 * and assigns sequential page numbers (1..N) so adding, removing, or
 * reordering tasks updates every count, Index entry, and page range cleanly.
 */
function buildNumberedSubjects(list) {
  const ordered = [
    ...list.filter((s) => s.section === "frontend"),
    ...list.filter((s) => s.section !== "frontend"),
  ];
  let cursor = 1;
  return ordered.map((subj) => {
    const numberedTasks = subj.tasks.map((task, idx) => {
      const page = cursor++;
      return {
        ...task,
        id: `${subj.id}-p${page}`,
        day: idx + 1,
        dayLabel: task.dayLabel || `Day ${String(idx + 1).padStart(2, "0")}`,
        page,
      };
    });
    return {
      ...subj,
      tasks: numberedTasks,
    };
  });
}

export const subjects = buildNumberedSubjects(rawSubjects);

/**
 * Automatically computes Index Table of Contents entries and page ranges
 * directly from the subjects and tasks array, grouped with section info.
 */
export function getIndexEntries(subjectList = subjects) {
  return subjectList.map((subject) => {
    const pages = subject.tasks.map((t) => t.page);
    const startPage = pages.length > 0 ? Math.min(...pages) : 0;
    const endPage = pages.length > 0 ? Math.max(...pages) : 0;
    return {
      id: subject.id,
      name: subject.name,
      tag: subject.tag,
      section: subject.section,
      sectionLabel: subject.sectionLabel,
      accentColor: subject.accentColor,
      repoUrl: subject.repoUrl,
      startPage,
      endPage,
      taskCount: subject.tasks.length,
    };
  });
}

/**
 * Returns a flat ordered list of all tasks enriched with subject & section metadata.
 */
export function getAllTasks(subjectList = subjects) {
  const flat = [];
  for (const subject of subjectList) {
    for (const task of subject.tasks) {
      flat.push({
        ...task,
        subjectId: subject.id,
        subjectName: subject.name,
        subjectTag: subject.tag,
        subjectColor: subject.accentColor,
        section: subject.section,
        sectionLabel: subject.sectionLabel,
        repoUrl: subject.repoUrl,
      });
    }
  }
  return flat.sort((a, b) => a.page - b.page);
}

/**
 * Looks up a task by its physical page number.
 */
export function getTaskByPage(pageNumber, subjectList = subjects) {
  for (const subject of subjectList) {
    const found = subject.tasks.find((t) => t.page === pageNumber);
    if (found) {
      return {
        ...found,
        subjectId: subject.id,
        subjectName: subject.name,
        subjectTag: subject.tag,
        subjectColor: subject.accentColor,
        section: subject.section,
        sectionLabel: subject.sectionLabel,
        repoUrl: subject.repoUrl,
      };
    }
  }
  return null;
}

/**
 * Returns the highest page number across all subjects.
 */
export function getTotalTaskPages(subjectList = subjects) {
  const all = getAllTasks(subjectList);
  return all.length > 0 ? all[all.length - 1].page : 0;
}

/**
 * Builds physical double-sided book sheets (leaves):
 * - Sheet 0:
 *    front (Spread 0 Right): Full Task Area Intro Page
 *    back  (Spread 1 Left):  Index — Section 1: Frontend (i)
 * - Sheet 1:
 *    front (Spread 1 Right): Index — Section 2: Backend (ii)
 *    back  (Spread 2 Left):  Study Journal Notes (iii)
 * - Sheet s (s >= 2):
 *    front: Odd task page  ((s - 1) * 2 - 1) -> 1, 3, ..., 73
 *    back:  Even task page ((s - 1) * 2)     -> 2, 4, ..., 74
 */
export function buildPhysicalSheets(subjectList = subjects) {
  const totalPages = getTotalTaskPages(subjectList);
  const taskMap = new Map();
  getAllTasks(subjectList).forEach((task) => taskMap.set(task.page, task));

  const sheets = [
    {
      sheetIndex: 0,
      front: { kind: "intro", pageLabel: "Intro" },
      back: { kind: "index-frontend", pageLabel: "i" },
    },
    {
      sheetIndex: 1,
      front: { kind: "index-backend", pageLabel: "ii" },
      back: { kind: "preface", pageLabel: "iii" },
    },
  ];

  const taskSheets = Math.ceil(totalPages / 2);
  for (let i = 1; i <= taskSheets; i++) {
    const frontPageNum = i * 2 - 1;
    const backPageNum = i * 2;
    sheets.push({
      sheetIndex: i + 1,
      front: taskMap.has(frontPageNum)
        ? { kind: "task", pageNumber: frontPageNum, task: taskMap.get(frontPageNum) }
        : { kind: "blank", pageNumber: frontPageNum },
      back:
        backPageNum <= totalPages && taskMap.has(backPageNum)
          ? { kind: "task", pageNumber: backPageNum, task: taskMap.get(backPageNum) }
          : { kind: "endnotes", pageNumber: backPageNum },
    });
  }

  return sheets;
}

/**
 * Given a target anchor (0 = Intro, -1 = Frontend Index, -2 = Backend Index,
 * 1..74 = Task page) and mode ('double' | 'single'), returns the view index.
 */
export function getSpreadForPage(pageNumber, isSinglePage = false) {
  if (pageNumber === -1) return 1;
  if (pageNumber === -2) return isSinglePage ? 2 : 1;
  if (!pageNumber || pageNumber <= 0) return 0;

  if (isSinglePage) {
    // 0 = Intro, 1 = Frontend Index, 2 = Backend Index, 3 = Page 1, ..., 76 = Page 74
    return pageNumber + 2;
  }
  // Desktop double-page spread:
  // Spread 0: Inside Cover + Intro
  // Spread 1: Frontend Index (i) + Backend Index (ii)
  // Spread 2: Notes (iii) + Page 1
  if (pageNumber % 2 === 1) {
    return (pageNumber + 1) / 2 + 1;
  }
  return pageNumber / 2 + 2;
}
