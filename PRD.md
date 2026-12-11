# INTRACTUP --- Product Requirements Document (PRD)

**Product:** INTRACTUP\
**Document type:** Product Requirements Document\
**Version:** 1.0\
**Status:** Draft based on the public repository and live website\
**Repository:** https://github.com/tarangvaghasiya/INTRACTUP\
**Live website:** https://intractup-frontend.vercel.app/

------------------------------------------------------------------------

## 1. Product Overview

INTRACTUP is a student-focused community and development platform
designed to help students build confidence, communication skills,
professional relationships and leadership abilities.

The platform brings together public-speaking practice, peer-support
circles, student initiatives, professional networking, events, learning
resources and university immersion programs in one digital experience.

**Product positioning:** Speak • Connect • Build • Rise.

## 2. Problem Statement

Students may have access to academic learning but lack a supportive and
organized environment to practise communication, overcome stage fear,
build meaningful peer relationships and discover practical development
opportunities.

Community activities and registrations can also be spread across
separate channels and forms, making it harder for students to understand
available programs and take the next step.

INTRACTUP aims to make these opportunities easier to discover and access
through a unified student-facing platform.

## 3. Product Vision

Build an accessible student ecosystem where learners can practise
speaking, connect with supportive peers, participate in initiatives and
develop practical leadership and career skills.

## 4. Goals and Objectives

-   Make student programs and initiatives easy to discover.
-   Encourage regular public-speaking and impromptu-speaking practice.
-   Provide access to supportive peer and wellness communities.
-   Help students connect with peers, mentors and professional networks.
-   Present events, applications and university immersion opportunities
    clearly.
-   Encourage consistent participation and recognize progress.
-   Keep core student community access free, as represented on the
    current website.

## 5. Target Users

### Primary users

-   College and university students.
-   Students who want to improve public speaking and communication.
-   Students looking for peer communities and networking.
-   Students interested in leadership, entrepreneurship and practical
    skills.

### Secondary users

-   Mentors and program facilitators.
-   Student community leaders and moderators.
-   Colleges and universities interested in immersion programs or
    partnerships.
-   Professionals and founders participating in networking initiatives.

## 6. Core Product Areas

The following areas are represented on the current public website. Their
presence on the website does not by itself confirm that every area has a
complete backend workflow.

### 6.1 Home and Discovery

-   Introduce the INTRACTUP mission and ecosystem.
-   Highlight key pillars and initiatives.
-   Direct visitors to programs, applications and community channels.
-   Present frequently asked questions and participation information.

### 6.2 Public Speaking and Debate

-   30-second impromptu speaking challenge.
-   Speaking prompts and practice activities.
-   Fluency coaching information.
-   Mock press and debate activities.

### 6.3 Wellness and Peer Communities

-   Connect Circle wellness mixers.
-   Peer listening and support.
-   Community participation information.
-   Links to official community channels.

### 6.4 Initiatives and Programs

The website presents initiatives including: - Certified Fluency
Coaching. - Connect Circle Mixer. - Mock Press and Debate Battles. -
Blueprint Syndicate Partners. - Mind Nutrients Peer Network. - Weirdo
Theatre Collective. - Professionals Groups for MBA/CA and non-MBA
participants.

### 6.5 Study Planner

-   A dedicated Study Planner entry is present in the website
    navigation.
-   Detailed planner workflows and data requirements need product
    confirmation.

### 6.6 Events and Gallery

-   A dedicated Events and Gallery area is present in the navigation.
-   Event discovery, details and registration workflows should be
    defined and verified.

### 6.7 Member Profile

-   A Profile entry is present in the navigation.
-   Profile fields, account management and saved progress workflows need
    confirmation.

### 6.8 University Immersion

The current website describes New Delhi immersion programs: - Flexible
duration of 2--7 days. - Minimum cohort size of 20 students. - Published
reference price of ₹3,000 per student per day. - Market and negotiation
sprints. - Strategic mind games and case simulations. - Behavioural and
leadership observation reports. - A cohort investment estimator and
proposal contact route.

These are website-published program details and should be reconfirmed by
the program organizers before being treated as contractual commitments.

### 6.9 Application and Contact

-   Centralized links to program registration forms.
-   Official WhatsApp community entry.
-   Contact routes for student participation and institutional
    partnerships.

## 7. Functional Requirements

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-01                   Visitors can browse the Must
                          platform and understand 
                          its purpose.            

  FR-02                   Visitors can explore    Must
                          initiatives and program 
                          descriptions.           

  FR-03                   Visitors can access the Must
                          relevant application or 
                          contact route for a     
                          program.                

  FR-04                   Visitors can access the Must
                          official community      
                          link.                   

  FR-05                   Visitors can use the    Should
                          speaking challenge      
                          interface presented on  
                          the website.            

  FR-06                   Visitors can explore    Should
                          the Study Planner       
                          section.                

  FR-07                   Visitors can view event Should
                          and gallery             
                          information.            

  FR-08                   Members can access a    Should
                          profile area.           

  FR-09                   Visitors can view       Should
                          university immersion    
                          information and         
                          estimate cohort costs.  

  FR-10                   Administrators can      Future; requires
                          manage programs, events confirmation
                          and applications.       
  -----------------------------------------------------------------------

## 8. Non-Functional Requirements

-   Responsive experience across desktop, tablet and mobile.
-   Clear and consistent navigation.
-   Accessible text contrast, labels and keyboard navigation.
-   Reasonable page loading performance.
-   Reliable links to external registration and community services.
-   User data must be protected if account or personal-data features are
    introduced.
-   Forms should communicate validation errors and submission status
    clearly.
-   Maintainable frontend structure and reusable interface components.

## 9. User Journeys

### Journey A --- Discover a program

1.  A student opens the INTRACTUP website.
2.  The student understands the platform and its pillars.
3.  The student browses initiatives.
4.  The student selects a relevant program.
5.  The student follows the application or contact link.

### Journey B --- Practise speaking

1.  A student opens the speaking challenge.
2.  The student starts a 30-second challenge.
3.  A topic is presented.
4.  The student practises speaking.
5.  Any displayed diagnostic feedback is reviewed.

The exact audio-processing and scoring implementation needs technical
verification.

### Journey C --- Join the community

1.  A student discovers a peer or wellness initiative.
2.  The student reviews its purpose and participation details.
3.  The student opens the relevant registration form or official
    WhatsApp link.
4.  The student follows the organizer's joining process.

### Journey D --- Explore university immersion

1.  A college representative opens the immersion section.
2.  The representative reviews duration, cohort size and activities.
3.  The representative enters cohort details in the estimator.
4.  The representative reviews the displayed estimate.
5.  The representative contacts the team for a proposal.

## 10. Success Metrics

Metrics should be instrumented before setting numerical targets.

-   Unique website visitors.
-   Program detail views.
-   Application-link clicks.
-   Completed registrations, where data is available.
-   WhatsApp community join clicks.
-   Speaking challenge starts and completions.
-   Study Planner usage.
-   Event detail views and registrations.
-   Institutional immersion enquiries.
-   Mobile usability and page performance.

## 11. Scope Boundaries

### In scope

-   Student-facing discovery and information.
-   Program and initiative listings.
-   Speaking practice entry point.
-   Community and application links.
-   Study Planner, events and profile areas as product sections.
-   Immersion information and estimate interface.

### Not yet confirmed

-   Fully functional authentication and account management.
-   Persistent member profiles and progress tracking.
-   Real-time chat or community messaging.
-   Backend storage for planner, events or applications.
-   Automated certificate issuance and verification.
-   AI-based speaking evaluation.
-   Admin dashboard and role-based permissions.
-   Payment processing.

These items must not be considered implemented until verified in the
codebase and deployed application.

## 12. Risks and Dependencies

-   External forms and WhatsApp groups are managed outside the platform.
-   Program schedules and published details may change.
-   User accounts and personal data require secure handling if
    introduced.
-   Speaking diagnostics need clear accuracy limitations.
-   Community safety requires moderation and reporting processes.
-   Product owners must confirm the operational workflows behind each
    initiative.

## 13. Open Questions

1.  Which sections require user login?
2.  Should applications remain external forms or move into the platform?
3.  Who manages initiatives, events and member records?
4.  Should the Study Planner save data between visits or devices?
5.  What data should a member profile contain?
6.  Is speaking feedback rule-based, AI-assisted or only a practice
    interface?
7.  How should certificates be issued and verified?
8.  What moderation and privacy policies should apply to community
    spaces?

## 14. Document Notes

This PRD is a working draft derived from the publicly accessible
INTRACTUP repository overview and live website. The repository currently
exposes `assets`, `css`, `js` and `pages` folders plus `index.html` and
`README.md`. Detailed source-level implementation and backend behavior
have not been independently established here.

Product owners should review the open questions and confirm requirements
before treating this document as final.
