TECHNICAL INTERVIEW Q&A - KAMLAKANT KUMAR (Full Stack / SDE Fresher)
Built from your resume. Answers are written as model answers. For project and
experience questions, replace the bracketed parts with what you actually built.
Only claim what you can defend, because interviewers go deep on resume items.

=====================================================
SECTION 1: INTRODUCTION AND HR-TECHNICAL
=====================================================

Q1. Tell me about yourself.
"I'm Kamlakant, a final-year B.Tech CSE student at Parul University, Vadodara. I'm a
full stack developer working mainly with the MERN stack and Prisma, and I'm strong in
Java, DSA and OOP. I've built a portfolio site and an AI college helpdesk chatbot with
JWT auth and an admin dashboard, and I recently did an AI Web Development internship at
InAmigos Foundation. I practise daily on LeetCode in Java and I'm looking for an SDE
role where I can build reliable, well-tested software."

Q2. Which project are you most proud of and why?
"The College Helpdesk Chatbot. It was full stack: React chat UI, Express/Node REST
APIs, MongoDB for tickets, NLP intent recognition, and JWT role-based access with an
admin dashboard. It solved a real problem, answering repetitive student queries about
admissions, fees and exams, and it taught me end-to-end design."

Q3. Why should we hire you?
"I have solid CS fundamentals plus hands-on full stack experience. I've shipped
projects end to end, I write validated, secure APIs, and I keep improving through
daily problem solving. I learn fast and I'm comfortable owning a feature from database
to UI."

Q4. What are your strengths and weaknesses?
Strength: consistent problem-solving and the ability to pick up new tools quickly.
Weakness: "My backend experience is mostly MERN/Prisma and my MySQL is basic, so I'm
actively practising advanced SQL, indexing and query optimization."

=====================================================
SECTION 2: JAVA AND OOP
=====================================================

Q5. What are the four pillars of OOP? Explain with examples.
Encapsulation: bundling data and methods and hiding data with private fields and getters/setters.
Inheritance: a child class reuses the parent's behaviour (class Dog extends Animal).
Polymorphism: one interface, many forms. Compile-time via overloading, runtime via overriding.
Abstraction: exposing only essentials through abstract classes and interfaces.

Q6. Method overloading vs overriding?
Overloading: same method name, different parameters, same class, resolved at compile time.
Overriding: a subclass redefines a parent method with the same signature, resolved at runtime.

Q7. Abstract class vs interface?
An abstract class can have state, constructors and both abstract and concrete methods, and a class extends only one.
An interface defines a contract (it can also have default/static methods), and a class can implement many.
Use an abstract class for shared state and behaviour, and an interface for capabilities.

Q8. == vs equals()?
== compares references for objects (values for primitives). equals() compares logical
content when overridden, as in String. If you override equals() you must override hashCode().

Q9. Why is String immutable in Java?
For security, thread safety, caching in the String pool, and safe use as HashMap keys.
Use StringBuilder (not thread-safe) or StringBuffer (thread-safe) for mutation.

Q10. ArrayList vs LinkedList? HashMap vs Hashtable?
ArrayList: O(1) random access, O(n) middle insert. LinkedList: O(1) insert/delete at a known node, O(n) access.
HashMap: not synchronized, allows one null key. Hashtable: synchronized, no nulls, legacy.
For concurrency use ConcurrentHashMap.

Q11. How does HashMap work internally?
It uses an array of buckets. The key's hashCode() is hashed to a bucket index, and
collisions form a linked list. Since Java 8, a bucket converts to a balanced tree once
it reaches 8 entries, giving O(log n) worst case. The default load factor is 0.75, and
the table resizes (doubles) when exceeded.

Q12. Checked vs unchecked exceptions? final vs finally vs finalize?
Checked exceptions are verified at compile time (IOException). Unchecked are runtime
exceptions (NullPointerException).
final: a constant, non-overridable method, or non-inheritable class. finally: a block
that always runs after try/catch. finalize: a deprecated GC hook, so avoid it.

Q13. What is the JVM, JRE and JDK? What is garbage collection?
JVM runs bytecode, JRE = JVM + libraries, JDK = JRE + dev tools (javac). The garbage
collector automatically reclaims memory of objects that are no longer referenced.

Q14. What is multithreading? How do you create a thread?
Running multiple threads concurrently in a process. Extend Thread, implement Runnable
(preferred), or use ExecutorService. Use synchronized or locks to avoid race
conditions.

=====================================================
SECTION 3: DATA STRUCTURES AND ALGORITHMS
(you highlight LeetCode, so expect live coding)
=====================================================

Q15. Reverse a string in Java.
String rev = new StringBuilder(s).reverse().toString();
// or two pointers: swap chars at i and j while i < j  -> O(n) time, O(1) extra space for char[]

Q16. Two Sum (HashMap approach).
Map<Integer,Integer> map = new HashMap<>();
for (int i = 0; i < nums.length; i++) {
    int need = target - nums[i];
    if (map.containsKey(need)) return new int[]{map.get(need), i};
    map.put(nums[i], i);
}
Time O(n), space O(n).

Q17. Check for a palindrome / valid parentheses.
Palindrome: two pointers from both ends. Valid parentheses: use a Stack, push opening
brackets and pop and match on closing brackets. The string is valid if the stack is
empty at the end.

Q18. Detect a cycle in a linked list.
Floyd's algorithm: a slow pointer moves 1 step and a fast pointer moves 2. If they meet
there is a cycle. O(n) time, O(1) space.

Q19. Binary search: explain and give complexity.
Works on a sorted array. Compare the mid element and discard half each step.
O(log n) time. Use mid = low + (high - low) / 2 to avoid overflow.

Q20. Time complexity of common sorts?
Bubble/Insertion/Selection: O(n^2). Merge sort: O(n log n) always, O(n) space.
Quick sort: O(n log n) average, O(n^2) worst. Heap sort: O(n log n).

Q21. Stack vs Queue? BFS vs DFS?
Stack is LIFO, Queue is FIFO. BFS uses a queue and explores level by level (shortest
path in an unweighted graph). DFS uses a stack/recursion and goes deep first.

Q22. What is dynamic programming? Example.
Solving problems by breaking them into overlapping subproblems and storing results
(memoization or tabulation). Example: Fibonacci in O(n) instead of O(2^n), plus
climbing stairs and 0/1 knapsack.

Q23. Find the first non-repeating character in a string.
Count frequencies using an int[26] or HashMap, then scan the string again and return
the first char with count 1. O(n).

Q24. Merge two sorted arrays / find the Kth largest element.
Merge: two pointers. Kth largest: min-heap of size k (O(n log k)) or QuickSelect
(O(n) average).

=====================================================
SECTION 4: JAVASCRIPT (ES6+)
=====================================================

Q25. var vs let vs const?
var: function-scoped, hoisted and initialized as undefined. let/const: block-scoped,
hoisted but in the temporal dead zone until declared. const can't be reassigned (an
object's contents can still be mutated).

Q26. What is a closure? Give a use case.
A function that remembers variables from its outer scope even after the outer function
has returned.
function counter() { let c = 0; return () => ++c; }
Uses: data privacy, memoization, debouncing.

Q27. Explain the event loop, call stack, microtasks and macrotasks.
JS is single-threaded. The call stack runs synchronous code. Async callbacks wait in
queues. The event loop pushes tasks onto the stack when it's empty. Microtasks
(Promise .then, queueMicrotask) run before macrotasks (setTimeout, I/O).

Q28. Promise vs async/await? How do you handle errors?
async/await is syntactic sugar over Promises that reads like synchronous code. Use
try/catch with await, or .catch() on promises. Promise.all runs in parallel and fails
fast. Promise.allSettled waits for all.

Q29. == vs ===? null vs undefined?
== coerces types, === is strict (use it). undefined means a declared variable with no
value, null is an intentional empty value.

Q30. What is this in JavaScript? How do arrow functions differ?
this depends on how a function is called. Arrow functions don't have their own this;
they inherit it lexically, so they are good for callbacks. They can't be used as
constructors.

Q31. map vs filter vs reduce vs forEach?
map returns a transformed array, filter returns a subset, reduce folds to a single
value, forEach just iterates and returns undefined.

Q32. Shallow vs deep copy? Spread operator?
Spread {...obj} and Object.assign make shallow copies, so nested objects are still
shared. Use structuredClone(obj) for a deep copy.

Q33. What is debouncing vs throttling?
Debounce: run only after the user stops triggering for N ms (search input).
Throttle: run at most once every N ms (scroll/resize).

=====================================================
SECTION 5: REACT.JS
=====================================================

Q34. What is the virtual DOM and reconciliation?
React keeps a lightweight in-memory copy of the UI. On a state change it builds a new
virtual tree, diffs it against the old one (reconciliation), and updates only the
changed real DOM nodes. Keys help it identify list items.

Q35. useState vs useReducer? useEffect and its dependency array?
useState suits simple state. useReducer suits complex, related state transitions.
useEffect runs side effects after render. [] runs once on mount, [x] runs when x
changes, and no array runs every render. Return a cleanup function for
subscriptions/timers.

Q36. useMemo vs useCallback vs React.memo?
useMemo caches a computed value, useCallback caches a function reference, and
React.memo skips re-rendering a component if its props are unchanged. Use them
only after measuring, since overuse adds overhead.

Q37. Why do we need keys in lists?
Stable, unique keys let React match elements between renders. Using the array index
can cause bugs when items are reordered or deleted.

Q38. Controlled vs uncontrolled components?
Controlled: form value lives in React state. Uncontrolled: the DOM holds the value and
you read it via a ref. React Hook Form (on your resume) uses uncontrolled inputs for
fewer re-renders.

Q39. You used Zustand and Redux (basic). When would you pick which?
Zustand: minimal boilerplate and a small hook-based global store, good for small and
medium apps. Redux (Toolkit): structured, predictable state with middleware and
devtools, good for large teams and complex flows. For simple cases, Context or local
state is enough.

Q40. What does TanStack Query give you?
It manages server state: fetching, caching, background refetching, deduplication,
retries, loading/error states and pagination. This avoids hand-written
useEffect + useState fetching.

Q41. How did you optimize performance in React / the web?
Code splitting with React.lazy and Suspense, memoization where measured, list
virtualization for big lists, image optimization and lazy loading, Vite's fast
bundling, and debouncing inputs. Check results with Lighthouse and React DevTools
Profiler.

Q42. Why Vite over Webpack?
Vite uses native ES modules and esbuild in dev, giving near-instant server start and
HMR. It uses Rollup for optimized production builds. Webpack bundles everything
first, so it is slower in dev.

Q43. How did you implement the persistent light/dark theme in your portfolio?
[Adjust to your code] I stored the theme in localStorage, applied it via a class or
data-attribute on the root element, and read the saved value (or the system
preference through prefers-color-scheme) on load so there is no flash. Tailwind's dark
variant handled the styling.

=====================================================
SECTION 6: NODE.JS AND EXPRESS
=====================================================

Q44. What is Node.js? Why is it fast for I/O?
A JavaScript runtime built on V8. It uses a single-threaded, non-blocking,
event-driven model with libuv handling async I/O, so it handles many concurrent
connections without a thread per request. It is not ideal for CPU-heavy work (use
worker threads).

Q45. What is middleware in Express? Give examples.
Functions with (req, res, next) that run in the request pipeline: logging, body
parsing (express.json()), CORS, authentication (verify the JWT), validation, and
error handling (a 4-argument error middleware).

Q46. Explain REST principles and HTTP status codes.
Stateless, resource-based URLs, proper verbs (GET read, POST create, PUT/PATCH update,
DELETE remove), and consistent JSON.
Codes: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized,
403 Forbidden, 404 Not Found, 409 Conflict, 422 Unprocessable, 500 Server Error.

Q47. PUT vs PATCH? Idempotency?
PUT replaces the entire resource, PATCH updates part of it. An idempotent method
gives the same result when called repeatedly (GET, PUT, DELETE are idempotent, POST
is not).

Q48. How do you handle errors in Express?
Use try/catch (or an async wrapper) in handlers, pass errors with next(err), and
define a central error middleware that returns a consistent JSON shape and the right
status code, without leaking stack traces in production.

Q49. How do you secure a REST API?
Hash passwords (bcrypt), JWT with short expiry plus refresh tokens, HTTPS, input
validation (Zod), rate limiting, helmet for headers, restricted CORS, parameterized
queries/ORM to prevent injection, and secrets in environment variables.

Q50. What is CORS and why does it occur?
A browser security rule that blocks cross-origin requests unless the server allows
them via Access-Control-Allow-Origin headers. Fix it on the server with the cors
middleware and a whitelist of origins.

=====================================================
SECTION 7: AUTHENTICATION (JWT)
=====================================================

Q51. How does JWT authentication work?
On login the server verifies the credentials and signs a token (header.payload.
signature) containing the user id and role. The client sends it in the Authorization:
Bearer header. Middleware verifies the signature and expiry, then attaches the user to
req. It is stateless, so no server session is stored.

Q52. Where should you store a JWT on the client?
localStorage is easy but exposed to XSS. An httpOnly, secure, SameSite cookie is safer
against XSS (but needs CSRF protection). Many apps use a short-lived access token
plus an httpOnly refresh token cookie.

Q53. How did you implement role-based access in your chatbot's admin dashboard?
[Adjust to your code] The JWT payload carries the role (user/admin). An authorize
middleware checks req.user.role against the allowed roles for that route and returns
403 if it doesn't match. The frontend also hides admin routes, but the real
enforcement is on the server.

Q54. Authentication vs authorization?
Authentication verifies who you are (login). Authorization decides what you are
allowed to do (roles/permissions).

=====================================================
SECTION 8: MONGODB AND MONGOOSE
=====================================================

Q55. SQL vs NoSQL: when would you choose MongoDB?
MongoDB suits flexible, evolving schemas and document-shaped data (ticket records,
chat logs) and horizontal scaling. SQL suits strongly relational data, complex joins
and strict ACID needs.

Q56. What is Mongoose and why use it?
An ODM for MongoDB that adds schemas, validation, middleware (hooks), virtuals,
population and a cleaner query API.

Q57. Embedding vs referencing in MongoDB?
Embed when data is read together and is small and bounded (e.g. messages in a ticket,
if limited). Reference when data is large, shared, or grows without bound, and use
populate() to join.

Q58. What are indexes in MongoDB? Why important?
They avoid full collection scans. Single, compound, unique and text indexes exist.
Index the fields used in filters and sorts, e.g. status and createdAt for tickets.
Check queries with explain().

Q59. Explain the aggregation pipeline.
Stages such as $match, $group, $sort, $project, $lookup and $limit process documents
in sequence. Example: count unresolved tickets per category
db.tickets.aggregate([
  { $match: { status: "open" } },
  { $group: { _id: "$category", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
])

Q60. How did you manage tickets in your chatbot's MongoDB?
[Adjust] A Ticket schema with fields such as user, query, intent, status
(open/resolved), timestamps, and an admin reference. Admins filter by status, and
unresolved ones drive the dashboard metrics.

=====================================================
SECTION 9: PRISMA, SQL AND MYSQL (BASIC)
=====================================================

Q61. What is Prisma ORM? Benefits over raw SQL?
A type-safe ORM with a declarative schema (schema.prisma), auto-generated client,
migrations (prisma migrate), relation handling and good autocomplete. It reduces
boilerplate and SQL injection risk. You can still drop to $queryRaw when needed.

Q62. How do you define a one-to-many relation in Prisma?
model User { id Int @id @default(autoincrement())
             posts Post[] }
model Post { id Int @id @default(autoincrement())
             authorId Int
             author User @relation(fields: [authorId], references: [id]) }

Q63. What is the N+1 problem? How do you avoid it in Prisma?
Running one query for a list and then one extra query per item. Use include/select to
load relations in a single call, or batch queries.

Q64. SQL basics asked to freshers.
- 2nd highest salary:
  SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);
- Count per department with a filter:
  SELECT dept_id, COUNT(*) FROM employees GROUP BY dept_id HAVING COUNT(*) > 5;
- Join: SELECT e.name, d.dept_name FROM employees e JOIN departments d ON e.dept_id = d.dept_id;
- DELETE vs TRUNCATE vs DROP, primary vs foreign key, WHERE vs HAVING, INNER vs LEFT JOIN.

Q65. What are ACID properties and indexes in SQL?
Atomicity (all or nothing), Consistency (valid state), Isolation (concurrent
transactions don't interfere), Durability (committed data survives crashes).
Indexes speed up reads but slow writes.

Q66. Why SQLite in development and MySQL in production?
SQLite is a zero-config, file-based database, great for local dev and prototypes.
MySQL is a client-server database for concurrency, scale and production features.
Prisma lets you switch providers by changing the datasource and running migrations.

=====================================================
SECTION 10: SOCKET.IO, ZOD AND TESTING
=====================================================

Q67. How does Socket.io work? Where would it fit in your chatbot?
It enables real-time, bidirectional communication using WebSockets (with fallbacks).
The client and server emit and listen to events. It fits live chat messages, typing
indicators, or pushing new-ticket notifications to the admin dashboard in real time.
Rooms and namespaces group clients.

Q68. WebSocket vs HTTP?
HTTP is request/response and the client always initiates. WebSocket keeps a
persistent full-duplex connection so the server can push data at any time.

Q69. What is Zod and why use it?
A TypeScript-first schema validation library. You define a schema (z.object({ email:
z.string().email(), password: z.string().min(8) })) and call parse/safeParse to
validate request bodies and get clear errors, so only clean data reaches your
database.

Q70. How do you do unit testing? (resume lists Unit Testing)
Test small units in isolation with Jest/Vitest, using the arrange-act-assert
pattern, mocking external calls (DB, APIs), and covering edge cases. React components
can be tested with React Testing Library, and APIs with Supertest. [Mention what you
have actually used.]

=====================================================
SECTION 11: PROJECT DEEP-DIVE (EXPECT THESE)
=====================================================

COLLEGE HELPDESK CHATBOT

Q71. Explain the architecture.
React chat UI -> Express REST API -> NLP intent module -> MongoDB (tickets, users,
FAQs). JWT secures the routes, and an admin dashboard shows unresolved queries and
performance metrics.

Q72. How does the NLP intent recognition work?
[Be specific to what you used: a library such as natural / compromise, a Dialogflow or
LLM API, or keyword/TF-IDF matching.] The user message is preprocessed
(lowercase, tokenize, remove stop words), matched to an intent (admissions, fees,
exams), and the bot returns the mapped answer. If confidence is low, it creates a
ticket for human follow-up.

Q73. How did you get "~40% reduction in manual workload"? (Be ready for this)
Be honest and specific: "I estimated it from the share of common FAQ-type queries the
bot could answer automatically in testing versus queries that still needed a human.
It was an estimate from sample queries, not a production measurement." Never defend a
number you can't explain.

Q74. What would you improve?
Better intent accuracy with an LLM or embeddings, conversation context memory, rate
limiting, caching frequent answers, automated tests, and deployment with CI/CD and
monitoring.

Q75. How do you handle a query the bot can't answer?
Fall back gracefully, create a ticket, mark it unresolved, and surface it on the admin
dashboard so staff can answer it and the answer can be added to the knowledge base.

PERSONAL PORTFOLIO

Q76. How did you keep content separate from layout?
All the projects, skills and experience live in a data file (JSON/JS array) and the
components map over it. Updating the content needs no layout code changes.

Q77. How does EmailJS work and how did you validate the contact form?
EmailJS sends emails directly from the frontend through a template and service ID, so
no backend is needed. Validation checks required fields and the email format before
sending, with a loading state and success/error feedback. (Mention that the public key
is client-side, so use rate limiting or CAPTCHA to prevent abuse.)

Q78. What are Open Graph and Twitter meta tags?
Tags in the <head> (og:title, og:description, og:image, twitter:card) that control the
link preview shown when the site is shared on social platforms.

Q79. How did you make the site responsive and performant?
Mobile-first Tailwind breakpoints, flexible grid/flex layouts, optimized and
lazy-loaded images, minimal animation cost (transform/opacity), and Lighthouse checks.

=====================================================
SECTION 12: INTERNSHIP (InAmigos Foundation)
=====================================================

Q80. Describe your internship work.
"I built AI-powered web applications with React, Node.js and MongoDB for two months,
working across the full stack. I built responsive UIs and the server-side logic, and
integrated AI features to improve user interactions."

Q81. What AI features did you integrate? How?
[Be specific.] For example: calling an LLM/AI API from the Node backend (keeping the API
key server-side), streaming responses to the React UI, handling loading, error and
rate-limit states, and designing prompts for the feature.

Q82. What challenge did you face and how did you solve it?
Use the STAR format. Situation: the task. Task: your responsibility. Action: what you
did (debugging, reading docs, asking your mentor). Result: the measurable outcome.

Q83. How did you work in a team? (Agile/Scrum on resume)
Daily standups, sprint tasks, Git branches with pull requests and code reviews, and
tracking tasks on a board. Explain sprint, backlog and retrospective.

=====================================================
SECTION 13: GIT, DEVOPS AND CLOUD
=====================================================

Q84. Git: merge vs rebase? How do you resolve conflicts?
Merge preserves history with a merge commit. Rebase replays commits for a linear
history (don't rebase shared branches). For conflicts, open the marked files, pick the
right changes, git add, then commit/continue.

Q85. Common Git commands you use.
clone, branch, checkout/switch, add, commit, push, pull, fetch, stash, log, diff,
reset, revert, cherry-pick.

Q86. What is CI/CD? How did you deploy (Netlify)?
CI automatically builds and tests every push, and CD automatically deploys it.
Netlify connects to the GitHub repo and rebuilds and deploys on each push, with
environment variables set in its dashboard.

Q87. What did you learn in the AWS Cloud Practitioner and Cisco Cybersecurity courses?
AWS: core services (EC2, S3, RDS, IAM, Lambda), shared responsibility model, pricing
and regions. Cisco: the CIA triad, common threats (phishing, malware, SQL
injection, XSS), and basic defences. Tie it to your work: input validation, hashing,
least privilege.

Q88. What are XSS, CSRF and SQL injection and how do you prevent them?
XSS: injected scripts run in the victim's browser, so escape output, sanitize input
and use a CSP. CSRF: forged requests using the user's session, so use SameSite
cookies and CSRF tokens. SQL injection: malicious input alters queries, so use
parameterized queries or an ORM like Prisma.

=====================================================
SECTION 14: RAPID-FIRE
=====================================================
- Stack vs heap? Stack holds method frames and primitives, heap holds objects.
- Process vs thread? A process has its own memory, threads share it.
- Deadlock? Threads wait forever on each other's locks.
- Primary index vs secondary index? Index on the key vs on other columns.
- SSR vs CSR? Server renders HTML vs the browser renders it with JS.
- localStorage vs sessionStorage vs cookies? Persistent / per tab / sent with every request.
- Hoisting? Declarations are moved to the top of their scope at compile time.
- Event bubbling vs capturing? Events travel up from the target vs down to it.
- Prop drilling? Passing props through many levels, solved with Context/Zustand.
- Lazy loading? Load resources or components only when needed.
- Pure function? Same input, same output, no side effects.
- Singleton pattern? Only one instance of a class.
- Big-O of HashMap get/put? O(1) average.
- What happens when you type a URL in a browser? DNS -> TCP/TLS -> HTTP request ->
  server response -> parse HTML/CSS -> render.

=====================================================
SECTION 15: QUESTIONS YOU CAN ASK THE INTERVIEWER
=====================================================
1. What does the onboarding and training look like for freshers?
2. What tech stack and engineering practices (code review, testing, CI/CD) does the team use?
3. What would success look like in my first 6 months?
4. How are projects and technologies assigned to new joiners?

=====================================================
PREPARATION TIPS
=====================================================
- Be able to explain every line of both projects: the architecture diagram, one bug
  you fixed, one trade-off you made, and what you would change.
- Remove or be ready to justify any skill you can't discuss (for example "Redux
  (basic)", "MySQL (basic)", "Figma (basic)": the "basic" label sets expectations
  correctly, so keep your answers at that level and be honest).
- Practise 2 to 3 LeetCode problems daily in Java: arrays, strings, hashing, two
  pointers, linked lists, trees, stacks and queues, binary search, basic DP.
- Practise SQL: 2nd highest salary, joins, GROUP BY/HAVING, window functions.
- Prepare a 60-second intro, a 2-minute project pitch for each project, and 2 STAR
  stories (a challenge and a teamwork example).
- Keep the numbers on your resume (like ~40%) defensible: know how you measured them.