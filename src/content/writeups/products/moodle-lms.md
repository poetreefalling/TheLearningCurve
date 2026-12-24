---
product: moodle-lms
checked: 2026-12-24
sources:
  - title: "Quiz settings (Moodle 5.3 docs)"
    url: "https://docs.moodle.org/503/en/Quiz_settings"
  - title: "Random question type (Moodle 5.3 docs)"
    url: "https://docs.moodle.org/503/en/Random_question_type"
  - title: "Advanced grading methods (Moodle 5.3 docs)"
    url: "https://docs.moodle.org/503/en/Advanced_grading_methods"
  - title: "Activity completion settings (Moodle 5.3 docs)"
    url: "https://docs.moodle.org/503/en/Activity_completion_settings"
  - title: "Restrict access settings (Moodle 5.3 docs)"
    url: "https://docs.moodle.org/503/en/Restrict_access_settings"
  - title: "Competencies (Moodle 5.3 docs)"
    url: "https://docs.moodle.org/503/en/Competencies"
  - title: "Workshop activity (Moodle 5.3 docs)"
    url: "https://docs.moodle.org/503/en/Workshop_activity"
  - title: "Moodle app offline features (Moodle 5.3 docs)"
    url: "https://docs.moodle.org/503/en/Moodle_app_offline_features"
  - title: "Installing plugins (Moodle 5.3 docs)"
    url: "https://docs.moodle.org/503/en/Installing_plugins"
  - title: "Releases"
    url: "https://moodledev.io/general/releases"
  - title: "Accessibility"
    url: "https://moodledev.io/general/development/policies/accessibility"
  - title: "MoodleCloud standard plans"
    url: "https://www.moodlecloud.com/standard-plans/"
  - title: "Moodle hosting"
    url: "https://moodle.com/us/what-we-do/moodle-hosting"
---

## What you get, and where it runs

Moodle LMS is open-source software, so the first decision is not which plan to buy but who will run it. There are three routes. A team can download it and host it themselves, paying only for servers and the people who look after them. It can use MoodleCloud, Moodle's own hosted service, where [plans are billed annually in Australian dollars](https://www.moodlecloud.com/standard-plans/) and run from about USD 170 a year for 50 users and 2 GB of storage to about USD 2,150 for 750 users and 100 GB; a 28-day Starter trial needs no card. Or it can pay for [managed hosting by Moodle](https://moodle.com/us/what-we-do/moodle-hosting) or a partner, which adds approved plugins, integrations and a test environment for upgrades. That page publishes no prices.

The route decides what you can add: MoodleCloud does not allow plugins or integrations at all.

Every route gives a course builder sections holding activities (quizzes, assignments, forums, lessons, workshops) and resources, plus a gradebook, completion tracking and access rules. Moodle releases a major version [every six months, in April and October](https://moodledev.io/general/releases), with long-term support releases (currently 4.5 and 5.3) receiving security fixes for three years.

## How it supports learning design

**Retrieval and spacing.** The quiz is the main tool for [retrieval practice](/library/retrieval-practice/) (recalling information from memory rather than re-reading it). The [quiz settings](https://docs.moodle.org/503/en/Quiz_settings) allow multiple attempts, a choice of which attempt counts, and an enforced delay between attempts that can run from seconds to weeks. That delay is a crude way to space practice. [Random questions](https://docs.moodle.org/503/en/Random_question_type) draw from a question bank category, so each attempt is likely to show a new selection. The design work is the bank itself: a random draw only helps if the category holds enough good questions written to the same objective.

**Feedback.** Quiz "question behaviour" settings decide when learners hear how they did. "Interactive with multiple tries" gives feedback on each response and a chance to try again, with hints; "deferred feedback" behaves like a traditional exam. Review options control what a learner sees (marks, the right answer, feedback) and when, from during the attempt to after the quiz closes. Overall feedback can be tied to grade bands. For written work, [rubrics and marking guides](https://docs.moodle.org/503/en/Advanced_grading_methods) attach to assignments and forums, and learners can see the rubric before they submit. None of this writes useful comments for you; [effective feedback](/library/effective-feedback/) still depends on what goes in the boxes.

**Sequencing and scaffolding.** [Restrict access](https://docs.moodle.org/503/en/Restrict_access_settings) can hold back an activity or a whole section until a date, a grade, the completion of another activity, a group or a profile field is met, and conditions can be nested with all-or-any logic. Combined with [activity completion](https://docs.moodle.org/503/en/Activity_completion_settings) (a passing quiz grade, a submitted assignment, a number of forum posts), this lets a designer build a path where practice comes before the assessed task. It is a tool for [scaffolding](/library/scaffolding-in-education/), and it can just as easily over-gate a course.

**Outcomes first.** [Competencies](https://docs.moodle.org/503/en/Competencies) are on by default. Administrators build frameworks; teachers link competencies to courses and to individual activities, and an activity's completion can rate a competency automatically. The course competencies page shows which competencies no activity yet covers, which is a practical check for [backward design](/guides/backward-design/).

**Learning from peers.** The [Workshop activity](https://docs.moodle.org/503/en/Workshop_activity) runs structured peer assessment in phases: submission, assessment against criteria the teacher sets, then grading. Learners receive two grades, one for their work and one for the quality of their assessments of others, and can practise on example submissions first. That second grade gives learners a reason to take [learning from peers](/library/social-learning-theory/) seriously.

**Low connectivity.** The Moodle app lets learners [download courses and work offline](https://docs.moodle.org/503/en/Moodle_app_offline_features), syncing about every ten minutes when back online. Quizzes only work offline with deferred feedback, no time limit and sequential navigation, so a course built for [low-bandwidth learners](/guides/low-bandwidth-online-learning/) has to be set up for it on purpose.

## What to watch

In our reading, Moodle's flexibility and its cost of ownership come from the same place. Much depends on plugins, and Moodle's own documentation is plain that [plugin providers maintain their own plugins](https://docs.moodle.org/503/en/Installing_plugins), that a plugin "could introduce security issues" in rare cases, and that each one must be checked against your Moodle version before an upgrade. Every plugin adds a check to every upgrade.

Several design features also depend on site-level settings: restrict access must be enabled by an administrator, and completion conditions need completion tracking switched on.

Smaller details catch people out: Moodle adds random questions to a quiz worth one mark each by default. Offline activity is logged at sync time, not when it happened. Moodle [reports WCAG 2.2 AA accreditation](https://moodledev.io/general/development/policies/accessibility), most recently on 30 September 2026 for versions 5.3, 5.2.3, 5.1.7 and 4.5.14, and each accreditation expires after 12 months. In our reading it speaks for those core releases only, not for the theme, plugins or content a site adds.

## Who it suits

Moodle suits institutions with technical staff or a hosting partner, who want control over data location, integrations and course structure, and whose designers will use conditional release, question banks and competencies. Small teams on a budget can use MoodleCloud if they can live without plugins.

Teams without the staff to administer a site and its plugins should compare [Canvas](/discover/canvas-lms/), [D2L Brightspace](/discover/d2l-brightspace/) and [Open LMS](/discover/open-lms/).

## Questions to ask before you buy

- Which hosting route are we on, and does it allow the plugins our course design needs?
- Which Moodle version will we run, and when does its security support end?
- Who checks plugin compatibility and tests each upgrade?
- Are restrict access, completion tracking and competencies enabled on our site, and can course builders use them?
- Does the host's accessibility and security assurance cover our theme and plugins, or only core Moodle?
- If learners need offline access, have our quizzes been set up to work in the app?
