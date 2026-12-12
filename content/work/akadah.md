# Your whole school, one simple portal

Akadah is a school management platform for Nigerian secondary schools. I designed and built it end to end: computer-based tests, CAs and exams reviewed by HODs before results go out, report cards with suggested comments, lesson notes, attendance, fees with online payment, timetables, boarding, buses, the library, staff payroll and a portal for parents. Each school gets its own web address, its own branding and its own private database.

![](/work/akadah/01.jpg)

![](/work/akadah/02.jpg)

#### The problem

## Results reach parents before anyone checks them

In most Nigerian secondary schools, a term's work lives in exercise books, Excel files and WhatsApp groups. Teachers type scores into spreadsheets, someone compiles them into report cards at the end of term, and errors (a missing CA, a score typed into the wrong column, an exam that was never moderated) are often found by parents, not by the school.

Fees are tracked in a separate ledger, lesson notes are handed in on paper and rarely checked, and boarding houses keep their own registers. School leaders have no single view of how the term is going.

### Design goal

Put the whole school in one place, build the school's own checks into the workflow so mistakes are caught before a parent sees them, and keep every screen simple enough for staff who are not confident with computers.

#### Who it's for

## Nine roles, each seeing only what they need

A school is a hierarchy. Getting the permissions right was as much a design problem as a technical one: every role gets its own navigation, built from what that person actually does in a week.

#### Leadership

### Admin, principal & VP

Set up the session, see the school at a glance, approve exams and payroll, and publish results when every class is ready.

#### Oversight

### Heads of department

Review exam questions and lesson notes for their subjects, and send them back with comments when something is wrong.

#### Classroom

### Teachers

Set CAs and CBTs, enter scores, submit weekly lesson notes and take the class register. Many are also parents at the school.

#### Finance

### Bursar

Raise invoices, record payments, follow up on debts and run the monthly staff payroll for the admin to approve.

#### Boarding

### House parents

Manage rooms and beds, sign exeats and take the evening bed check.

#### Learners

### Students

Take tests on a computer or phone, see released scores, timetables and report cards. Sign in with their admission number.

#### Home

### Parents

See every child in one place: results, attendance, fees, bus and hostel. Pay fees online and get alerts by email and SMS.

#### Owner

### Proprietor

Owns several schools and sees fees, results and attendance across all of them from one dashboard.

#### Part one

## UI/UX design

Turning a school's paper processes, and the checks that usually get skipped, into calm, role-based screens that work on a laptop in the staff room and a phone at home.

#### The core flow

## From test to parent, with a check at every step

The most important journey in the product is a score's path from the classroom to a report card. I mapped how schools are supposed to work (HOD moderation, VP sign-off) and made each step a real gate in the software rather than a rule people remember.

- Teacher setsA CA or exam, as a CBT or a paper test

- HOD reviewsApproves the questions or sends them back with notes

- Students sit itCBTs are marked automatically; paper scores are entered

- School checksA readiness screen flags missing scores and CAs that don't add up

- Parents see itOnly after results are published, class by class

### Tell leaders what needs attention today

- Six numbers answer "how is the term going?": students, lesson notes submitted, exams approved, results published, fees collected and attendance.

- Below them, plain-language alerts say what to do next: "3 class registers not taken today", "Only 10% of this term's fees collected".

- Each role gets its own home: a teacher sees their classes, a student sees tests open now, a parent sees each child.

![School admin dashboard with six stat cards (students, lesson notes, exams approved, results published, fees collected, attendance) and alerts about lesson notes waiting for review, registers not taken and fees collected](/work/akadah/03.jpg)

*School admin dashboard*

### Make "is this class ready?" a single screen

- Before publishing, the readiness tab lists every subject with its teacher, CAs, exam approval and missing scores.

- Problems are written as sentences next to the subject ("CAs add up to 20 of 40 marks", "1 student has no exam score"), not as error codes.

- If a score changes after processing, a warning asks the admin to process again before parents can see a stale result.

![Results readiness screen for JSS1 A listing Basic Science, English and Mathematics with teacher, CAs, approved exam status, missing exam scores and notes, and a warning that scores changed after processing](/work/akadah/04.jpg)

*Results readiness and publishing*

### Write 40 comments in minutes, not evenings

- Form teachers and principals write a comment for every student each term. Akadah suggests one from the student's own results, mentioning the subject that needs most attention.

- Suggestions sit under each empty box; one click uses it, and teachers are free to edit. "Fill empty with suggestions" does a whole class at once.

- The finished report card follows the layout Nigerian schools already use: scores, grades, positions, class averages, behaviour and skills ratings, in the school's colours.

![Report card comments screen with a suggested comment under each student's form teacher and principal comment boxes](/work/akadah/05.jpg)

*Suggested comments*

![Printed report card for Fatima Sule with subject scores, grades, positions, attendance, grading key, affective and psychomotor ratings, and comments](/work/akadah/06.jpg)

*The report card PDF, in the school's colours*

### A test screen that can't lose an answer

- One question at a time with large tap targets, a question map on the side and a timer that stays visible.

- "All answers saved" in the header reassures students on unreliable connections; answers are saved as they're chosen, so a dropped connection or a refresh loses nothing.

- For schools with poor internet, the same screens run from one lab computer with no internet at all (see the engineering story).

![Computer-based test screen with a question, four options, previous and next buttons, a question map and a 19:59 timer](/work/akadah/07.jpg)

*Computer-based test*

### Designed for the phone first

- Most parents will only ever use Akadah on a phone, so the parent home is a card per child with the outstanding fees and one bold action: "Pay school fees".

- Everything else about the child is one tap away as a row of plain-word buttons: Report cards, Scores, Attendance, Timetable, Hostel, School bus.

- Parents sign in with their phone number and students with their admission number, because many don't have an email address they check.

![Parent home on a phone showing two children, each with fees outstanding, a Pay school fees button and links to report cards, scores, attendance, timetable, fees, bus or hostel and library](/work/akadah/08.jpg)

*Parent*

![Student home on a phone with tests open now, scores released, fees outstanding and a Mathematics CA ready to start](/work/akadah/09.jpg)

*Student*

### Optional modules that feel native

- Schools switch on only what they need. Boarding, transport, the library and payroll appear in the menu only when switched on, so a day school never sees hostel screens.

- The evening bed check is one row per boarder with four buttons. Boarders on an approved exeat are marked automatically, and nothing saves until every boarder is accounted for.

- Payroll mirrors how bursars already work: a draft month to check, PAYE and pension worked out under the 2026 tax bands, then admin approval and a bank schedule to upload.

![Bed check for Livingstone House listing four boarders with In bed, Absent, Exeat and Sick bay buttons; one is marked exeat automatically](/work/akadah/10.jpg)

*Evening bed check*

![Draft payroll for November 2026 with totals for staff, gross pay, net pay and employer pension, and a row per staff member with PAYE, pension, deductions, net pay and bank](/work/akadah/11.jpg)

*Monthly payroll draft*

#### Visual system

## Akadah stays in the background; the school is the brand

Schools in Nigeria are proud of their identity, so each school's portal shows its own name, logo and colour on every screen, report card, receipt and email. Akadah appears only as a small "Powered by Akadah" line. The interface is built from neutral greys and one school colour, so any brand colour a school picks still looks right.

### One colour, generated into a full scale

A school picks a single brand colour. The app generates the lighter and darker shades it needs for buttons, highlights and selected states, and checks that white text on it stays readable.

### Plain words over jargon

Buttons say what happens ("Save bed check", "Pay school fees"), statuses are words ("Approved", "Draft"), and empty states explain what will appear there. No acronyms the staff room wouldn't use.

### Status colours carry meaning

Green is done, amber needs attention, red is a problem, blue is information. The same rule runs across results, fees, attendance and bed checks, so staff learn it once.

### Dark mode for late nights

Teachers enter scores at night. Every screen has a dark theme that follows the phone's setting, built from the same colour tokens.

#### Part two

## Full-stack development

A multi-tenant Laravel API and React app where every school's data lives in its own Postgres schema, permissions are enforced on the server, and money is never a floating-point number.

#### Stack

## Boring, proven tools, used carefully

- Laravel 13 (PHP)

- React 19

- TypeScript

- Vite

- Tailwind CSS

- PostgreSQL

- stancl/tenancy

- Redis

- Laravel queues & scheduler

- Paystack & Flutterwave

- PDF generation

- Node.js (exam centre)

- PHPUnit

- Playwright

#### In the browser

### One React app, every school

- The school is worked out from the web address, then its name, colour, logo and switched-on modules load first

- Navigation is built per role and per module

- Works the same on desktop and phone

#### The API

### Rules live on the server

- Each request is tied to one school's database schema

- Role and module middleware on every route

- Workflow gates (review, approval, publishing) enforced in services, not in the UI

#### In the background

### Jobs & schedules

- Email and SMS sent from a queue in each school's name

- Scheduled reminders (registers, lesson notes, bed checks) run per school

- Payment webhooks verified and matched to invoices

#### Hard problems

## What I had to solve

### No school can ever see another school's data

Schema-per-tenant isolation

Each school has its own Postgres schema, and the API switches to it from the request's domain before any controller runs. Queued jobs and scheduled commands loop over schools and run inside each one, so an SMS or reminder can never pick up another school's records. Uploaded files and the cache are separated per school too.

### Exams in schools without reliable internet

Offline exam centre

I built a small Node.js server, packaged as a Windows installer, that runs on one lab computer. It downloads upcoming tests and class lists while online, but never the correct answers. Students take tests over the lab network on the same React screens, and finished attempts upload when the internet returns, where the main server marks them. If a student also sat the test online, the online attempt wins.

### Money that always adds up

Integer kobo arithmetic

Every amount (fees, part payments, discounts, PAYE, pension) is stored and calculated in kobo as integers through a single Money helper. Payroll applies the 2026 Nigeria Tax Act bands to annual taxable income and rounds once, so payslips, totals and the bank schedule always agree to the kobo.

### Workflows people can't skip

Server-side state machines

Exams move from draft to submitted to approved; results move from processed to published; payroll moves from draft to approved to paid. Each change is checked on the server against the user's role and the current state, so hiding a button is never the only protection. Editing a score after processing marks the class as stale until it's processed again.

### Modules that switch on per school

Feature gating end to end

Boarding, transport, library, payroll and the exam centre are optional. A module must be included in the school's plan and switched on by the school; route middleware enforces both, and the API tells the React app which modules are live so menus, dashboards and notifications adapt without separate builds.

### Notifications that reach parents

Queued email and SMS

Events like published results, fee receipts, absences and a missing boarder at bed check go out through one notifier. Each school chooses which events send email, SMS or both, messages go out in the school's name, and duplicate alerts are suppressed with a per-event key.

#### Where it stands

## Built, tested and ready for its first schools

The platform runs end to end with a full demo school, a marketing site and a proposal for schools. The next steps are about real classrooms.

- Pilot schoolsOnboard the first schools, import their students and staff, and train each role.

- Watch a full termFollow one term from first CA to published report cards and measure where staff get stuck.

- Mobile appsWrap the parent and student experience as installable apps with push notifications.

What I learned

> The best feature in a school system isn't a screen, it's a check. Designing the approval steps the school already believes in, and making the software enforce them, did more for trust than any dashboard.