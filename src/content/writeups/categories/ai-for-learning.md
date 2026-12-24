---
category: ai-for-learning
checked: 2026-12-24
sources:
  - title: "Generative AI without guardrails can harm learning: Evidence from high school mathematics (Bastani, Bastani, Sungu, Ge, Kabakçı & Mariman, 2025)"
    url: "https://doi.org/10.1073/pnas.2422633122"
  - title: "AI tutoring outperforms in-class active learning: an RCT introducing a novel research-based design in an authentic educational setting (Kestin, Miller, Klales, Milbourne & Ponti, 2025)"
    url: "https://doi.org/10.1038/s41598-025-97652-6"
  - title: "The effects of course-integrated AI tutoring on student performance and engagement: A randomized university trial (Liu et al., 2026)"
    url: "https://edworkingpapers.com/ai26-1598"
  - title: "The Evidence Base on AI in K-12: A November 2026 Review (Walker, Fesler, Martinez Claeys, Agnew & Loeb, Stanford SCALE, 2026)"
    url: "https://scale.stanford.edu/ai/evidence-base-review/evidence-base-ai-k12-november-review"
---

## What this category covers

AI for Learning collects the tools that put a language model into teaching and study. They fall into three rough groups. AI tutors and study assistants talk to learners directly: [Khanmigo](/discover/khanmigo/) is built to coach rather than answer, and [NotebookLM](/discover/notebooklm/) answers from the sources you load into it. General assistants with education plans, such as [ChatGPT](/discover/chatgpt/) and [Gemini for Education](/discover/gemini-for-education/), can be set up as tutors but aren't one by default. Tools for teachers and course builders, such as [MagicSchool AI](/discover/magicschool-ai/) and [Wayground](/discover/wayground/), generate lessons, quizzes and resources for staff to check before learners see them. Assessment tools sit alongside: [Turnitin](/discover/turnitin/) adds AI writing detection and feedback to its integrity suite.

The same model can sit behind a careful tutor or a homework machine. What separates them is design and settings.

## Why the four comparison questions matter

The table at the top of this page asks every product the same four questions, with the vendor's own source for each answer. This is why we ask them.

- **Data privacy.** Learning depends on learners admitting what they don't know. A chat log is a record of exactly that, often from minors. Whether the vendor trains models on it, how long it's kept and who processes it decide whether a school or employer can let learners ask freely. In our view, a tool learners don't trust gets the safe questions, not the useful ones.
- **Learner oversight.** Minimum age, whether staff can review AI output before learners see it, set limits and read conversations. Oversight is how a teacher spots a learner who is outsourcing every answer, or an AI that is confidently wrong. It is also where regulation is heading: our piece on [AI guidance for schools](/trends/ai-guidance-for-schools/) sets out the EU rules that ban AI that infers emotions in education and treat AI that grades or proctors as high-risk from December 2027.
- **Pedagogy.** Whether the tool coaches or answers, whether it works from your course content, and whether it shows its sources. This is the question the research below speaks to most directly.
- **Output ownership.** Staff generate quizzes, slides and feedback with these tools, and learners produce work with them. Who owns that output decides whether you can reuse, adapt or sell it after a contract ends.

## The features that matter for learning design

Beyond the four questions, look for settings that let you shape how learners use the AI:

- **Attempt first, then hints, then the answer.** A tutor that asks for the learner's try before helping keeps the effort of [retrieval practice](/library/retrieval-practice/) in place. Check whether this is the default or a setting someone must switch on.
- **Support that steps back.** Hints should thin out as learners improve, the point of [scaffolding](/library/scaffolding-in-education/). An assistant that is always there and always helpful drifts into [over-scaffolding](/library/over-scaffolding-in-education/).
- **Answers grounded in your materials.** A tutor that draws on your course and cites it keeps explanations consistent with what you teach and lets learners check the source.
- **Feedback on the learner's work, not a replacement for it.** AI comments on a draft can scale [effective feedback](/library/effective-feedback/); an AI that rewrites the draft removes the learning.
- **Staff review of generated content.** Quizzes and resources made by AI need a human check before release, against the standards in our guide to [writing multiple-choice questions](/guides/writing-multiple-choice-questions/).

## What the evidence says: AI that answers versus AI that makes learners think

The best-known trial gave nearly a thousand Turkish high school maths students either a standard ChatGPT-style interface or a version prompted to tutor. With access during practice, grades rose 48% with the standard version and 127% with the tutor version. When access was removed, students who had used the standard version performed 17% worse than students who never had it; the tutor's safeguards largely mitigated that drop ([Bastani et al., 2025](https://doi.org/10.1073/pnas.2422633122)). The authors describe the unrestricted tool as a crutch.

Careful design can help. In a crossover trial with 194 students in a Harvard introductory physics course, a custom GPT-4 tutor that walked students through each part of a problem, managed cognitive load and worked from expert-written solutions produced more learning in less time than an in-class active learning lesson ([Kestin et al., 2025](https://doi.org/10.1038/s41598-025-97652-6)). The authors name the limits: one course at one institution, tests up to the level of analysis rather than synthesis, months of build time, and no measure of long-term retention.

Switching a tutor on without a plan can do harm. In a randomised trial with 2,379 University of Maryland undergraduates, sections with a course-integrated AI tutor ended with final grades 0.37 standard deviations lower than comparable sections of the same course, and much less activity in the course site, with larger losses for first-generation students ([Liu et al., 2026](https://edworkingpapers.com/ai26-1598)). It is a working paper, not yet peer reviewed; our report on [the AI tutor trial](/trends/online-learning-research-ai-tutor-trial/) covers how the tutor was set up.

## Feeling helped isn't the same as learning

Stanford's SCALE Initiative now counts 52 studies of AI in education that meet its bar for strong causal evidence, up from 20 in March 2026. Two of its conclusions matter for buyers. "AI tools can improve students' perceived learning experiences, even when they do not improve learning outcomes", and AI "appears to be better for learning when students use it for learning support than when they use it for producing work" ([Walker et al., 2026](https://scale.stanford.edu/ai/evidence-base-review/evidence-base-ai-k12-november-review)). Most of the new studies are with university students and many are preprints, so this is early evidence. Our piece on [AI in education](/trends/ai-in-education/) walks through the studies.

The practical upshot is that learner satisfaction won't tell you whether an AI feature works. A short AI-free [formative check](/library/formative-assessment/) a week later will.

## How to read these profiles

Each profile describes what the vendor documents, with a link to every page we used, and says what each feature means for course design. Profiles are not reviews: we score a product only after testing it hands-on against our [review method](/how-we-review/). "Research ongoing" means we are still confirming an answer, usually with the company.

## Questions to ask every vendor

- Does the tool coach with hints by default, or answer by default, and can we change that for our learners?
- Is customer data, including learner chats, used to train any model, and how long are chats kept?
- Can staff review AI-generated content before learners see it, and read learner conversations?
- Which AI models and processors sit behind the product, and where is the data stored?
- Who owns what the AI produces for our staff and our learners, during and after the contract?
- What evidence do you have that the product improves measured learning, not just satisfaction?
