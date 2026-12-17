// Edit this file as the quarter progresses. Every artifact card is generated
// from the data below, so you do not need to change index.html.
window.PORTFOLIO_DATA = {
  profile: {
    name: "Alex",
    github: "https://github.com/adouk04",
    intro:
      "I’m Alex, a software developer interested in mobile products, practical AI, and systems that make complicated decisions easier to understand.",
    about:
      "My favorite projects turn messy, real-world information into a clear next step. I have worked on mobile experiences spanning safer navigation and financial decision-making, and I care about the backend logic that makes those experiences reliable.",
    interests: [
      "Mobile products",
      "Explainable AI",
      "Civic tech",
      "Fintech",
      "Human-centered systems",
    ],
    facts: [
      { label: "Focus", value: "Practical, understandable software" },
      { label: "Current mode", value: "Learning by shipping" },
      { label: "Based near", value: "University of Washington Tacoma" },
    ],
  },
  artifacts: [
    {
      number: "01",
      status: "Complete",
      kind: "Portfolio system",
      title: "Building in Public",
      summary:
        "A responsive portfolio that will hold all five TCSS 490 artifacts in one evolving, public record. It is intentionally data-driven so future cards can be updated without rebuilding the page.",
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      reflectionLabel: "What I learned",
      reflection:
        "I learned that a useful prompt is less about naming a visual style and more about defining the job the site needs to do. Separating the artifact content from the layout also made the portfolio easier to maintain for the rest of the quarter. I started the build with ChatGPT and later switched to Claude to make the design changes.",
      url: "https://github.com/adouk04/Personal-Portfolio",
    },
    {
      number: "02",
      status: "Complete",
      kind: "Something I will use",
      title: "NFL Game Simulator",
      summary:
        "Pick any two of the 32 NFL teams and play out a full game play by play to see the final score and player stats, or play 1,000 games to see each team's win odds. It runs from the command line and as a web page.",
      tags: ["Python", "Pyodide", "GitHub Actions", "GitHub Pages"],
      reflectionLabel: "What I learned",
      reflection:
        "It was impressive how much AI could find and pull together, like team stats and starting lineups from so many different sources. I also learned that it can't do everything in one prompt unless the prompt is very detailed, so I got better results by building in steps and checking each one.",
      url: "https://github.com/adouk04/artifact-2-repo",
    },
    {
      number: "03",
      status: "Complete",
      kind: "AI inside it",
      title: "Spending Sorter",
      summary:
        "A terminal tool that sorts a bank export into spending categories. Claude labels each transaction from its description only, never the amounts or dates. Plain code reads the file, checks every label, flags anything unsure or inconsistent with whether money came in or went out, computes all totals in cents, and verifies the output before saving it. It also reports a weekly spending pace and heads-up flags, and an optional summary written by Claude is rejected if it uses any number the code did not compute.",
      tags: ["Node.js", "Claude Code (claude -p)", "Structured output", "Fintech"],
      reflectionLabel: "What I learned",
      reflection:
        "For this artifact, I wanted to create something practical that could help people better understand their spending habits. I decided to build a Spending Sorter that takes transactions from a CSV file, organizes them into categories, and identifies spending patterns. One thing I found interesting was how AI could handle categorizing transactions while regular code handled the calculations and verified the results. I also wanted to go beyond just sorting transactions by adding weekly spending estimates and flags for unusual charges. This project helped me better understand how AI can be combined with traditional programming to create something useful while still keeping accuracy and privacy in mind. One limitation I learned about is that AI can misclassify transactions, so having checks in place is important.",
      url: "https://github.com/adouk04/Personal-Portfolio/tree/main/spending-sorter",
    },
    {
      number: "04",
      status: "Complete",
      kind: "For someone else",
      title: "Resume Builder",
      summary:
        "A web app where a user sets up their resume once as a template, keeps a library of projects, work experience and education, and builds several tailored resumes by dragging entries onto a fixed US Letter page. It warns and highlights the entries that don't fit when content runs past one page, and it exports a PDF that matches the screen. Built with a teammate for a classmate who is job hunting. View website opens the live app (try Continue as guest); View artifact opens the team repo with the code, plan and log. I built login (email, Google and guest mode), the Supabase database with row-level security, the entry library, template setup, a live resume preview and the UI design. My teammate built the drag-and-drop resume page, the overflow check, PDF export and saved resumes.",
      tags: ["Next.js", "TypeScript", "Supabase", "dnd-kit", "Tailwind", "Vercel"],
      reflectionLabel: "What I learned",
      reflection:
        "The hard part of building with a teammate was keeping two AI agents from colliding. A shared PLAN.md, CLAUDE.md and LOG.md gave both agents the same facts, folder ownership kept us out of each other's files, and pull requests let us review each other's work. We still hit merge conflicts when we both edited the resume toolbar, and resolving them by reading both sides taught me to log changes to shared files right away. I also learned that slow navigation can have simple causes: seeding sample data one row at a time and an extra network call on every page load. Batching the inserts and checking the session locally fixed most of it. Because I didn't own the team repo, I forked it so I could deploy on Vercel's free tier.",
      url: "https://github.com/alexalt9924/artifact4",
      siteUrl: "https://artifact4.vercel.app",
    },
    {
      number: "05",
      status: "In progress",
      kind: "The moonshot",
      title: "BusinessOS",
      summary:
        "A web platform for owners of small appointment-based businesses (barbershops, salons, auto detailing, cleaning). It pairs everyday management (customers, services, appointments, sales, expenses and a dashboard) with growth tools: spotting customers who are overdue to return, simulating a price change before making it, running growth experiments, and keeping a log of business decisions. Every number comes from tested code, never from AI, and each business's data is kept private from every other with database row-level security. Status at submission (Dec 13): the full MVP is built and tested. The management half covers sign-up, business setup, services, customers, appointments, sales and expenses (with delete after confirmation), and a dashboard. The growth half has four tools: Opportunities lists repeat customers who are overdue against their own visit pattern and explains each one; the Decision Simulator shows what a price change could do under three demand scenarios, labeled as hypothetical; Experiments records what the owner expects from a change and compares it with what happened, with a reminder that a before and after change does not prove cause; and Business Memory keeps a log of decisions and their results. A Settings page, a script that fills a clearly labeled demo business with made-up data, a security review and a test report round it out. 172 unit and database tests pass, and the browser tests run on desktop and mobile. It is not deployed yet; that is the next step after the course.",
      tags: ["Next.js", "TypeScript", "Supabase", "Tailwind", "Vitest", "Playwright"],
      reflectionLabel: "What I'm learning",
      reflection:
        "I am building BusinessOS to help small business owners run their day-to-day work and make better decisions about growing, instead of only recording what already happened. It is also a step toward something I want to learn more about: how real businesses operate. Throughout development I plan to reach out to local businesses to try the product and review it, so their feedback shapes what I build instead of me guessing what owners need. My longer-term hope is to bring a more agentic, AI-assisted approach to how these businesses work, and I am starting with a foundation owners can trust: the owner stays in control, nothing contacts customers automatically, and every number comes from tested code, with AI only explaining results later. So far the biggest lesson is how much planning pays off. Before building features I had Claude write a product spec, an architecture doc, a roadmap, a decision log and a CLAUDE.md with working rules, so every new session starts with the same facts. Writing tests early caught real problems: my first landing-page buttons were exposed to screen readers as buttons instead of links, and the database tests proved that one business cannot read or change another's data. The hard part ahead is scope, so if time runs short I will cut features, not correctness. This week the lessons were about details that are easy to get wrong. My free database paused after a week without use, which taught me to check the environment before blaming the code. Appointment times have to be read in the business's own timezone, so I added tests for the daylight saving changes, including the hour that does not exist in spring. I also learned to put rules in more than one place: the database now refuses a sale that names a different customer than its appointment, even if the app has a bug. Finishing the dashboard taught me that a number can look right and still be wrong: my first totals were added up from a list that only showed the latest entries, and the database service also stops at 1000 rows per request, so totals now page through every record. Writing the browser test with totals I calculated by hand is what made me trust the dashboard. I also learned that charts need more than nice colors: I checked the chart colors for color-blind readers and contrast in light and dark mode, and added a table view so the numbers never depend on color alone. This week I moved into the growth tools, and the lesson was that a prediction is only useful if the owner can see why it was made. Opportunities explains every customer it flags, for example that they usually return every 21 days and it has been 40, and I wrote tests for the edge cases first: two appointments on the same day count as one visit, and a customer who already has a booking is never flagged. For the price simulator I kept all the math in whole cents and rounded only once at the end, so the numbers add up exactly, and I learned that a table that reads well on a laptop can be unreadable on a phone, so I rebuilt its mobile layout after checking screenshots. I also hit a limit of my free database: running the full browser test suite creates many test accounts and trips its sign-up limit, which taught me to tell an environment failure apart from a real bug before changing code. In the final week I finished Experiments and the decision log and spent most of my time checking rather than building. A browser test caught a real bug: the framework keeps recently visited pages loaded but hidden, so a form label could point at a hidden copy of an earlier form, and fixing it made the forms more accessible. A security review updated outdated dependencies and added missing security headers. My biggest takeaway from the quarter is that the AI wrote most of the code quickly, but what made the project trustworthy was the written rules, the tests, and checking the results myself.",
      url: "https://github.com/adouk04/businessos-moonshot",
      videoUrl: "https://github.com/adouk04/businessos-moonshot/blob/master/demo/businessos-demo.mp4",
    },
    {
      number: "06",
      status: "Complete",
      kind: "Extra artifact",
      title: "GitJobs Resume Tailor",
      summary:
        "A Discord bot that tailors a resume to a job posting. A user runs /tailor_resume with a PDF resume and a job link. The bot pulls the text out of the PDF, asks an OpenAI model to rewrite the resume into a fixed one-page LaTeX template using the job's keywords, cleans up the model's output, compiles it with pdflatex, and replies with a tailored PDF. It reports each step as it goes and times the PDF extraction, the model call and the compile. It runs in Docker with a small health-check server so it can be hosted on Google Cloud. Built with a teammate in October 2025, before this quarter; included here as an extra artifact.",
      tags: ["Python", "discord.py", "OpenAI API", "LaTeX", "Docker", "Google Cloud"],
      reflectionLabel: "What I learned",
      reflection:
        "The AI call turned out to be the easy part of this project. The model's answer could not be trusted to compile, so most of the code is built around it: stripping markdown fences, fixing stray blank lines, wrapping a fragment in a minimal LaTeX document, and printing the LaTeX error log when pdflatex fails. Adding timers for each step showed me where the waiting actually happens. Much of my commit history is about getting the container to run on Google Cloud, which taught me that deploying a bot is a separate problem from writing one.",
      url: "https://github.com/adouk04/GitJobs",
    },
    {
      number: "07",
      status: "In progress",
      kind: "Extra artifact",
      title: "Pakistan JobScope",
      summary:
        "Research tooling built with a professor at my university to study gender-based employment discrimination in Pakistan. It collects public job ads from Rozee.pk across every industry category, removes duplicates by URL, and stores them in a Supabase database. The goal is a dataset of 50,000 to 100,000 ads with fields such as explicit gender preference, gendered language, salary, seniority and firm type. A scraper walks the industry list, resumes after interruptions and saves in batches so a crash loses little. A Flask API and React dashboard let researchers search, filter, inspect and export the data to CSV or Excel, with separate admin and read-only viewer accounts. This repository is a code-only copy: the collected data and credentials are never included.",
      tags: ["Python", "Selenium", "Supabase", "Flask", "React", "Research"],
      reflectionLabel: "What I'm learning",
      reflection:
        "Research code has different requirements from class code. The dataset has to be trustworthy and repeatable, so the scraper removes duplicates by URL, only marks a job as seen after the database accepts it, and can resume after a crash or run from two machines. I also had to think about who else would run it, so I wrote a setup script and a check tool that explains each problem and its fix, and the dashboard has read-only accounts so viewers cannot start scrapes. Working with a professor made me careful about what I publish. Before sharing the code I audited the whole git history and removed everything that could leak: scraped pages, credentials, personal paths and screenshots of my browser. The published copy starts a fresh history, and the data stays out of Git.",
      url: "https://github.com/adouk04/jobscope-research-scraper",
    },
    {
      number: "08",
      status: "In progress",
      kind: "Extra artifact",
      title: "Roblox Trends",
      summary:
        "A dashboard for Roblox's top games, in the style of Rotrends and Creator Exchange. A table ranks games by players, visits, like percentage and genre. A trending page shows who is rising or falling, each game has a page with a player-count chart, and a genres page breaks down the platform. A collector runs every 15 minutes in GitHub Actions, reads Roblox's public endpoints and saves snapshots to a Supabase database, so the history builds up over time. Roblox does not publish revenue, so the site does not show it. A demo mode renders from saved real data, so the site works before a database is connected. Built and tested locally (21 unit tests and database tests pass); not deployed yet.",
      tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "GitHub Actions", "Vitest"],
      reflectionLabel: "What I'm learning",
      reflection:
        "I started by studying Rotrends and Creator Exchange to see what they show and where the data comes from. That showed me some of what they display, like revenue, is not something Roblox publishes, so I left it out instead of guessing. Before building, I checked what the public endpoints really return. One rejects more than about 50 game IDs per request, not the 100 I assumed, and the ranked lists include sponsored games that have to be filtered out. Roblox also does not give history, so trend charts only fill in after the collector has been running for a while. The first version handles that with a clear not-enough-history message and a demo mode instead of empty charts. I used AI agents to build the scaffold, and I re-ran the tests and lint myself and swept the repo for secrets before pushing.",
      url: "https://github.com/adouk04/roblox-trends",
    },
  ],
};
