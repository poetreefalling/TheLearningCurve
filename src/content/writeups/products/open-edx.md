---
product: open-edx
checked: 2026-12-24
sources:
  - title: "The Open edX platform"
    url: "https://openedx.org/platform/"
  - title: "What is the Open edX platform and how does it work?"
    url: "https://openedx.org/faq/what-is-the-open-edx-platform-and-how-does-it-work/"
  - title: "Get started: installation options"
    url: "https://openedx.org/installation-options"
  - title: "Open edX platform releases"
    url: "https://docs.openedx.org/en/ulmo/site_ops/install_configure_run_guide/platform_releases/index.html"
  - title: "Open edX Verawood release"
    url: "https://docs.openedx.org/en/latest/community/release_notes/verawood.html"
  - title: "Willow release delay (Open edX discussion forum)"
    url: "https://discuss.openedx.org/t/willow-release-delay/19461"
  - title: "Guide to problem settings"
    url: "https://docs.openedx.org/en/ulmo/educators/references/course_development/problem_settings.html"
  - title: "Add a problem bank to your course for randomization"
    url: "https://docs.openedx.org/en/ulmo/educators/how-tos/course_development/add_a_problem_bank_to_your_course.html"
  - title: "Randomized content blocks"
    url: "https://docs.openedx.org/en/ulmo/educators/concepts/exercise_tools/randomized_content.html"
  - title: "Create an open response assessment assignment"
    url: "https://docs.openedx.org/en/ulmo/educators/how-tos/course_development/exercise_tools/CreateORAAssignment.html"
  - title: "Open response assessments (documentation source)"
    url: "https://docs.openedx.org/en/latest/_sources/educators/concepts/exercise_tools/about_OpenResponseAssessments.rst"
  - title: "About learner cohorts"
    url: "https://docs.openedx.org/en/ulmo/educators/concepts/advanced_features/about_cohorts.html"
  - title: "About content groups"
    url: "https://docs.openedx.org/en/ulmo/educators/concepts/advanced_features/about_content_groups.html"
  - title: "Offering different content to different learner groups"
    url: "https://docs.openedx.org/en/ulmo/educators/concepts/advanced_features/offering_differentiated_content.html"
  - title: "About content experiments"
    url: "https://docs.openedx.org/en/ulmo/educators/concepts/advanced_features/about_content_experiments.html"
  - title: "Best practices for configuring course discussions"
    url: "https://docs.openedx.org/en/ulmo/educators/concepts/communication/best_practices_configuring_discussions.html"
  - title: "Configure certificate availability and timing"
    url: "https://docs.openedx.org/en/ulmo/educators/how-tos/configure_certificate_timing.html"
---

## What you get, and who runs it

Open edX is free, open-source software stewarded by Axim Collaborative, a non-profit [founded by Harvard and MIT](https://openedx.org/faq/what-is-the-open-edx-platform-and-how-does-it-work/). It has two halves: the LMS, which learners see and which handles delivery, progress tracking and certificates, and Studio, where course teams build and reuse content. Each organisation runs its own copy.

That makes hosting the first decision. The project's [installation options](https://openedx.org/installation-options) are to install it yourself, with Tutor (the recommended distribution) or from the community source code, or to use a service provider who will customise, host and manage it. Self-hosting avoids licence fees, but "setup, maintenance, and infrastructure are entirely your responsibility". Providers set their own prices, so there is no list price for Open edX itself.

The software ships as named releases, in alphabetical order through the names of trees: Sumac, Teak, Ulmo, Verawood, Willow. The [releases page](https://docs.openedx.org/en/ulmo/site_ops/install_configure_run_guide/platform_releases/index.html) plans two a year. Dates slip: [Verawood](https://docs.openedx.org/en/latest/community/release_notes/verawood.html), the current release, came out on 30 July 2026, and the community has [moved Willow](https://discuss.openedx.org/t/willow-release-delay/19461) from December 2026 to a planned late-February 2027 release. Which release you run decides which features and documentation apply.

The [platform overview](https://openedx.org/platform/) lists higher education, government and corporate audiences. In our reading, much of the tooling below assumes large open courses, MOOCs (massive open online courses) included, with thousands of learners and a small staff.

## How it supports learning design

**Practice with controlled answers.** Every problem in Studio carries its own [problem settings](https://docs.openedx.org/en/ulmo/educators/references/course_development/problem_settings.html): attempts (left empty, they are unlimited), a time between attempts in seconds, hints, a reset button and a Show Answer rule with twelve options, from "Always" to "Never", including "After some number of attempts" and "Past due". These turn a problem into [retrieval practice](/library/retrieval-practice/) (recalling from memory rather than re-reading): showing the answer only after a real attempt keeps recall effortful, while "Always" invites learners to look first. The problem-level randomisation setting applies to problems with randomised variables, which change when a learner resets.

**Different questions for different learners.** A [problem bank](https://docs.openedx.org/en/ulmo/educators/how-tos/course_development/add_a_problem_bank_to_your_course.html) draws from a published content library and shows each learner a set number of its problems. That makes repeated low-stakes quizzing practical, but a random draw is only fair if every problem tests the same objective at the same difficulty. The documentation is in transition here: the concept page on [randomised content](https://docs.openedx.org/en/ulmo/educators/concepts/exercise_tools/randomized_content.html) still describes legacy libraries and is marked as needing an update for the new ones.

**Peer review with training wheels.** Open response assessment (ORA) is the tool for written and uploaded work. An [ORA assignment](https://docs.openedx.org/en/ulmo/educators/how-tos/course_development/exercise_tools/CreateORAAssignment.html) can combine learner training, peer, self and staff assessment against a rubric, and each rubric criterion can require written feedback. In learner training, learners score sample responses and [must match the course team's scores](https://docs.openedx.org/en/latest/_sources/educators/concepts/exercise_tools/about_OpenResponseAssessments.rst) on every criterion before they move on, which is calibration practice before they judge a peer. Peer scores are the median per criterion, and where peer and self assessment both run without a staff step, only the peer score counts. The documentation recommends a staff step only for smaller groups. In our reading, ORA is the best route to [effective feedback](/library/effective-feedback/) at MOOC scale, if the rubric is right first time: once published, its structure and points can't change.

**Groups, discussions and tailored paths.** [Cohorts](https://docs.openedx.org/en/ulmo/educators/concepts/advanced_features/about_cohorts.html) split a large course into smaller groups, assigned automatically at random, manually, or both; each learner is in exactly one. Divided discussion topics then show learners only posts from their own cohort, which keeps a discussion small enough to read. [Content groups](https://docs.openedx.org/en/ulmo/educators/concepts/advanced_features/about_content_groups.html) linked to cohorts restrict components to particular learners, and enrolment tracks can do the same, for example giving certificate and non-certificate learners [different exams](https://docs.openedx.org/en/ulmo/educators/concepts/advanced_features/offering_differentiated_content.html). [Discussions](https://docs.openedx.org/en/ulmo/educators/concepts/communication/best_practices_configuring_discussions.html) support community TA roles, pinned posts and endorsed answers. None of this makes [learning from peers](/library/social-learning-theory/) happen by itself; a prompt that asks learners to explain, compare or critique still has to be written.

**Testing your own design.** [Content experiments](https://docs.openedx.org/en/ulmo/educators/concepts/advanced_features/about_content_experiments.html) assign learners at random to groups who see different content, and the grade report records each learner's group. It lets a team check whether a change worked rather than assume it did; the mobile apps don't display experiments correctly.

## What to watch

**Certificates measure passing, not learning.** [Certificates](https://docs.openedx.org/en/ulmo/educators/how-tos/configure_certificate_timing.html) can be issued as soon as a learner passes the grade threshold, at the course end date or later, once an administrator has enabled them. A certificate is as meaningful as the graded work behind it.

**Completion is low in open courses.** Free MOOCs have low completion, and much of it is about who enrols and why; our guide to [online course completion rates](/guides/online-course-completion-rates/) sets out the evidence. A course team still has to decide what completion should mean for its learners.

**Operations.** In our reading, self-hosting is a standing commitment: each named release is an upgrade to plan and test. Some settings, such as certificates, need site-level switches before a course team can use them. Features listed in release notes, such as Verawood's AI extensions framework, depend on what your operator installs; any AI output needs human checking.

## Who it suits, and who should look elsewhere

In our reading, Open edX suits universities, governments and large organisations running open or high-enrolment courses, with either technical staff or a provider, and course teams who will use peer assessment, cohorts and problem banks. It is heavy for a single small cohort course.

Teams wanting an institutional LMS built around classes and terms should compare [Moodle](/discover/moodle-lms/), [Canvas](/discover/canvas-lms/) and [Sakai](/discover/sakai/).

## Questions to ask before you buy

- Will we self-host with Tutor or use a provider, and who pays for upgrades each release?
- Which named release will we run, and when will we move to the next one?
- Are the new content libraries and problem banks available on our instance, and does our provider's documentation match the release?
- Who writes and tests ORA rubrics before publication, given they can't be restructured afterwards?
- Will we use cohorts and divided discussions, and who moderates them?
- What do our certificates certify, and which graded work stands behind them?
