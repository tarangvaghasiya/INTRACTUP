# INTRACTUP --- Product Flowcharts

**Repository:** https://github.com/tarangvaghasiya/INTRACTUP\
**Document type:** Proposed product flowcharts\
**Format:** Mermaid diagrams\
**Status:** Draft --- validate against implemented application workflows
before treating as final.

------------------------------------------------------------------------

## 1. Main Website Navigation Flow

``` mermaid
flowchart TD
    A([Visitor opens INTRACTUP]) --> B[Home page]
    B --> C{Choose a section}
    C --> D[About / Mission]
    C --> E[Initiatives and Programs]
    C --> F[Speaking Challenge]
    C --> G[Study Planner]
    C --> H[Events and Gallery]
    C --> I[University Immersion]
    C --> J[Contact / FAQ]

    E --> K[View program details]
    K --> L{Interested?}
    L -->|Yes| M[Open application or join link]
    L -->|No| E
    M --> N([External form or community channel])

    I --> O[Review immersion details]
    O --> P[Estimate cohort cost]
    P --> Q[Contact INTRACTUP team]
```

## 2. Student Onboarding and Participation Flow

``` mermaid
flowchart TD
    A([Student visits website]) --> B[Understand INTRACTUP]
    B --> C[Explore initiatives]
    C --> D[Select an initiative]
    D --> E[Read program information]
    E --> F{Ready to participate?}
    F -->|No| C
    F -->|Yes| G[Select Apply / Join]
    G --> H[Open registration or community link]
    H --> I[Complete external joining process]
    I --> J([Participation request submitted])
```

## 3. Speaking Challenge Flow

``` mermaid
flowchart TD
    A([Open Speaking Challenge]) --> B[Start challenge]
    B --> C[Display speaking prompt]
    C --> D[Start 30-second practice]
    D --> E{Time completed?}
    E -->|No| D
    E -->|Yes| F[Show completion state]
    F --> G{Try another prompt?}
    G -->|Yes| C
    G -->|No| H([Exit challenge])
```

*This represents a proposed user journey. Timer, microphone, recording,
transcription and AI evaluation behavior must be checked in the actual
implementation.*

## 4. University Immersion Enquiry Flow

``` mermaid
flowchart TD
    A([College representative visits]) --> B[Open University Immersion]
    B --> C[Review program details]
    C --> D[Enter cohort size and duration]
    D --> E[Calculate indicative estimate]
    E --> F[Review estimate and assumptions]
    F --> G{Want to proceed?}
    G -->|No| D
    G -->|Yes| H[Contact INTRACTUP team]
    H --> I([Discuss proposal and confirmation])
```

## 5. High-Level System Context

``` mermaid
flowchart LR
    U[Student / Visitor] --> WEB[INTRACTUP Website]
    C[College Representative] --> WEB
    WEB --> P[Program and Initiative Information]
    WEB --> S[Speaking Challenge Interface]
    WEB --> I[Immersion Information / Estimator]
    WEB --> X[External Application Forms]
    WEB --> W[Official Community Channel]
    WEB --> CT[Contact Route]
```

## 6. MVP Release Flow

``` mermaid
flowchart TD
    A([Start MVP development]) --> B[Audit current repository]
    B --> C[Confirm requirements and content]
    C --> D[Build responsive home and navigation]
    D --> E[Build initiative directory and details]
    E --> F[Connect and test application links]
    F --> G[Add contact and FAQ]
    G --> H[Test mobile, tablet and desktop]
    H --> I{P0 acceptance criteria passed?}
    I -->|No| J[Fix issues]
    J --> H
    I -->|Yes| K[Deploy MVP]
    K --> L[Collect usage and feedback]
    L --> M[Prioritize P1 improvements]
    M --> N([Next release])
```

------------------------------------------------------------------------

## Notes

-   These are proposed product and user-flow diagrams based on the
    current PRD/MVP draft.
-   They describe intended user journeys, not verified backend
    architecture.
-   Do not infer that login, databases, AI evaluation, persistent
    planner data or admin workflows exist unless confirmed in the source
    code.
-   Update the diagrams when the actual implementation or approved
    product scope changes.
