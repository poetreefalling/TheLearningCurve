---
product: sap-successfactors-learning
checked: 2026-12-24
sources:
  - title: "SAP SuccessFactors Learning pricing"
    url: "https://www.sap.com/australia/products/hcm/corporate-lms/pricing.html"
  - title: "Navigating the User Interface (SAP Learning)"
    url: "https://learning.sap.com/courses/sap-successfactors-learning-academy/navigating-the-user-interface_b98b2c3c-8c36-4261-924a-84ffe1b7d063"
  - title: "Assigning Learning Automatically (SAP Learning)"
    url: "https://learning.sap.com/courses/sap-successfactors-learning-administration/assigning-learning-automatically_f8e34dba-f796-4ba4-9c3c-504038bc7832"
  - title: "Utilizing the Import Content Tool (SAP Learning)"
    url: "https://learning.sap.com/courses/sap-successfactors-learning-academy/utilizing-the-import-content-tool_bc9d536d-280f-4d3b-9234-e5ef2f3f59df"
  - title: "Creating Exams (SAP Learning)"
    url: "https://learning.sap.com/courses/sap-successfactors-learning-administration/creating-exams_a9c6a409-63db-485e-93e7-dbff91953204"
  - title: "Creating Quizzes (SAP Learning)"
    url: "https://learning.sap.com/courses/sap-successfactors-learning-administration/creating-quizzes-1"
  - title: "Using Period-based Settings (SAP Learning)"
    url: "https://learning.sap.com/courses/sap-successfactors-learning-administration/using-period-based-settings_f7496999-874d-4ac5-8553-2618b2882cf3"
  - title: "Creating Task-based Checklist Items (SAP Learning)"
    url: "https://learning.sap.com/courses/sap-successfactors-learning-administration/creating-task-based-checklist-items_adda7ccd-dd5e-48d9-8f73-9dcba605ecc8"
  - title: "Integrating CDP and LMS (SAP Learning)"
    url: "https://learning.sap.com/courses/sap-successfactors-career-development-planning-administration/integrating-cdp-and-lms"
  - title: "Enabling AI Services for SAP SuccessFactors Learning (SAP Learning)"
    url: "https://learning.sap.com/courses/sap-successfactors-learning-academy/enabling-ai-services-for-sap-successfactors-learning"
  - title: "SAP SuccessFactors Learning, personalised learning recommendations"
    url: "https://www.sap.com/products/hcm/successfactors-learning-personalized-learning-recommendations.html"
  - title: "Learning Assignment Agent"
    url: "https://www.sap.com/estonia/products/hcm/learning-assignment-agent.html"
  - title: "Learning Assistant (SAP Business AI use case)"
    url: "https://www.sap.com/use-cases/joule-assistant/learning-ai"
---

## What you get in practice

SAP SuccessFactors Learning is the learning module of SAP's SuccessFactors HR suite, aimed at large employers and public bodies that run their people data in SAP. The system knows each employee's country, location, organisation and security domain, and most learning reaches people because those records say it should. Pricing is by quote only: SAP's [pricing page](https://www.sap.com/australia/products/hcm/corporate-lms/pricing.html) lists no editions, prices or trial.

A learner's home page, also called the learning plan, is sorted by who assigned what. [SAP's own training course](https://learning.sap.com/courses/sap-successfactors-learning-academy/navigating-the-user-interface_b98b2c3c-8c36-4261-924a-84ffe1b7d063) describes sections for Required Learning (assigned by an administrator or manager, sorted by due date), Important Learning (optional assignments), Requests for Me (observation requests and approvals), Invest in Myself (learning the person chose), and suggestions from colleagues or from SAP's AI services.

Behind that page, administrators work with items, curricula, programs and libraries. [Assignment profiles](https://learning.sap.com/courses/sap-successfactors-learning-administration/assigning-learning-automatically_f8e34dba-f796-4ba4-9c3c-504038bc7832) match people by user attributes and assign or recommend learning, with a scheduled process that re-syncs assignments when someone's attributes change. Curricula can also be tied to job codes. Online content arrives through an [import tool](https://learning.sap.com/courses/sap-successfactors-learning-academy/utilizing-the-import-content-tool_bc9d536d-280f-4d3b-9234-e5ef2f3f59df) that takes AICC or SCORM packages as zip files, so most course content is built in a separate authoring tool.

## How it supports learning design

**Exams built from question pools.** Exam questions sit in a shared Question Library, grouped by objective, and an [exam](https://learning.sap.com/courses/sap-successfactors-learning-administration/creating-exams_a9c6a409-63db-485e-93e7-dbff91953204) can draw a set number of questions at random from an objective, shuffle answer order, cap attempts and set a pass mark per exam and per objective. Question types are limited to true/false, single and multiple answer, ordering and fill-in-the-blank. Random draws from objective-tagged pools are what make repeated [retrieval practice](/library/retrieval-practice/) workable, because a second attempt meets different questions. But the item types lean towards recognition, so the quality rests on how the questions are written; our guide to [writing multiple-choice questions](/guides/writing-multiple-choice-questions/) covers that.

**Quizzes for lighter checks.** [Quizzes](https://learning.sap.com/courses/sap-successfactors-learning-administration/creating-quizzes-1) sit inside a course, support question-level feedback and configurable attempts, but can't use the Question Library or objectives. They suit a quick [formative check](/library/formative-assessment/) partway through a course, provided someone writes feedback that explains, not just "incorrect".

**Curricula and retraining.** This is where the platform is strongest, and where designers should be most careful. [Period-based settings](https://learning.sap.com/courses/sap-successfactors-learning-administration/using-period-based-settings_f7496999-874d-4ac5-8553-2618b2882cf3) give each curriculum item an initial due date (a set time after assignment or hire, or a fixed calendar date) and a retraining period, counted either from the last completion or to the end of the next calendar period. The system checks past history when it assigns, and an effective date lets a changed curriculum leave people complete until a cut-off. That is careful compliance plumbing, but it is not [spaced practice](/library/spaced-repetition-scheduler/). A yearly retraining interval asks people to sit the whole item again; spacing means short, effortful recall at widening gaps, which a designer has to build in separately. A completed curriculum shows that someone finished on time, not that they can do the job.

**Observed practice.** [Task-based checklist items](https://learning.sap.com/courses/sap-successfactors-learning-administration/creating-task-based-checklist-items_adda7ccd-dd5e-48d9-8f73-9dcba605ecc8) let an observer, set by an administrator or requested by the learner, tick off each task of a real job step, comment per task and mark a pass or fail, with a minimum number of tasks that must succeed. There is no rating scale, so the comments carry the [feedback](/library/effective-feedback/). In our reading, for safety-critical tasks this says more than an online test, if observers know what good looks like.

**Links to development and skills.** Where Career Development Planning is also licensed, [learning activities can link to development goals](https://learning.sap.com/courses/sap-successfactors-career-development-planning-administration/integrating-cdp-and-lms), so learning sits alongside what a person is working towards. Tying learning to someone's own goals supports the sense of autonomy that [self-determination theory](/library/self-determination-theory/) links to motivation, but only if managers actually discuss those goals.

**AI features.** SAP's training course lists [three AI services](https://learning.sap.com/courses/sap-successfactors-learning-academy/enabling-ai-services-for-sap-successfactors-learning): inferring skills for learning items and programs, matching skills on imported third-party content (early adopters only), and generating images for items, curricula and banners. All need an AI Units licence and the Talent Intelligence Hub. [Personalised recommendations](https://www.sap.com/products/hcm/successfactors-learning-personalized-learning-recommendations.html) suggest learning from a person's skills, role and activity. A [Learning Assignment Agent](https://www.sap.com/estonia/products/hcm/learning-assignment-agent.html) turns a plain-language request into an assignment profile and previews who it will reach before an administrator approves it; it is limited to an early adoption program. Inferred skills and recommendations are guesses from data and need human checking before anyone treats them as a skills record.

## What to watch

- **The suite is the point.** Many of the useful connections, such as development goals and skills, need other SuccessFactors modules or the Talent Intelligence Hub. In our reading, buying Learning alone gives up much of the reason to choose it.
- **AI is metered.** Every AI feature we found requires AI Units, priced by consumption, and SAP's [Learning Assistant page](https://www.sap.com/use-cases/joule-assistant/learning-ai) describes further agents (compliance reminders, skills gaps, learning journeys) without saying which are generally available.
- **Standards.** The import tool documents AICC and SCORM only; we found no current SAP page confirming xAPI or LTI support.
- **Checklist constraints.** Task checklists attach only to items classified as "Other", and observers can't formally decline a request.

## Who it suits, and who should look elsewhere

It suits large, often regulated organisations already on SuccessFactors, where training must follow job, location and organisation changes automatically and auditors want retraining records. A team that wants to build engaging courses inside the platform, or that isn't on SAP HR, will find it heavy. Organisations on Workday may look at [Workday Learning](/discover/workday-learning/); for a standalone enterprise LMS, compare [Cornerstone](/discover/cornerstone-learning/), [Docebo](/discover/docebo/) and [Absorb LMS](/discover/absorb-lms/).

## Questions to ask before you buy

- Which of the features we demoed need other SuccessFactors modules, the Talent Intelligence Hub or AI Units?
- How many AI Units does each AI feature use, and which agents are generally available rather than early adoption?
- Which content standards are supported, by version, and is xAPI or LTI supported today?
- How often does the assignment sync run in our tenant, and what happens to someone's history when they change job?
- Can our observers use task checklists on mobile, and can we add a rating scale?
- Which data centre will host our tenant, and which accessibility report covers the Learning module specifically?
