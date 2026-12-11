# INTRACTUP --- Minimum Viable Product (MVP)

**Product:** INTRACTUP\
**Document type:** MVP Scope and Release Plan\
**Version:** 1.0\
**Status:** Proposed scope based on the public website\
**Repository:** https://github.com/tarangvaghasiya/INTRACTUP\
**Live website:** https://intractup-frontend.vercel.app/

------------------------------------------------------------------------

## 1. MVP Purpose

The first usable release of INTRACTUP should help a student understand
the ecosystem, discover a relevant initiative and successfully take an
action to participate.

The MVP should prioritize a reliable student journey over building every
possible community, account or administration feature at once.

## 2. Primary MVP User

A college student who wants to: - Improve public speaking and
confidence. - Find supportive student communities. - Discover
skill-building programs and events. - Join an initiative without
confusion.

A secondary MVP audience is a college representative who wants to
understand the university immersion offering and contact the team.

## 3. MVP Value Proposition

**One place to discover student initiatives, practise communication and
connect with opportunities for personal and professional growth.**

## 4. Must-Have Features

  -----------------------------------------------------------------------
  Feature                 MVP requirement         Priority
  ----------------------- ----------------------- -----------------------
  Home page               Explain INTRACTUP and   P0
                          provide clear           
                          navigation.             

  Initiative directory    Show available programs P0
                          with descriptions.      

  Program details         Explain eligibility,    P0
                          format and next steps.  

  Apply / Join links      Direct users to the     P0
                          correct registration or 
                          community channel.      

  Contact information     Provide a reliable way  P0
                          to contact the team.    

  Responsive layout       Work on mobile, tablet  P0
                          and desktop.            

  FAQ                     Answer common           P1
                          participation           
                          questions.              

  Speaking challenge      Allow a user to start a P1
                          short impromptu prompt  
                          challenge.              

  Immersion information   Present the program and P1
                          contact route for       
                          institutions.           
  -----------------------------------------------------------------------

## 5. Features to Defer

The following features may be valuable but should be postponed until
their requirements and implementation are confirmed:

-   Full authentication and member account system.
-   Persistent member profiles.
-   Real-time messaging and private chat.
-   Complex recommendation or matching algorithms.
-   Automated AI speaking evaluation.
-   Certificate generation and verification platform.
-   Full event-management and ticketing system.
-   Admin dashboard and advanced analytics.
-   Native mobile applications.
-   Payment and subscription functionality.

## 6. Core MVP User Flows

### Flow 1 --- Discover and join an initiative

1.  Open the home page.
2.  Read the platform introduction.
3.  Browse initiatives.
4.  Open a program description.
5.  Select Apply or Join.
6.  Complete the external form or join through the official channel.

**Acceptance criteria** - Every listed initiative has a clear
description. - Every active program has a working next-step link. -
Broken or outdated links are identified and corrected. - The user can
navigate back to the initiative directory.

### Flow 2 --- Try the speaking challenge

1.  Open the speaking challenge.
2.  Start the challenge.
3.  Receive an impromptu topic.
4.  Practise speaking for the displayed duration.
5.  Finish or try another topic.

**Acceptance criteria** - The start action works. - A topic is
displayed. - The duration is clear. - The user can request another
topic. - Any diagnostic score is labelled accurately and is not
presented as a certified assessment unless validated.

### Flow 3 --- Explore university immersion

1.  Open the immersion section.
2.  Review activities and program details.
3.  Enter duration and cohort size if the estimator is available.
4.  Review the calculated estimate.
5.  Contact the team for confirmation.

**Acceptance criteria** - Pricing assumptions are visible. - The
estimate updates when inputs change. - The displayed estimate is clearly
indicative. - A contact route is available.

## 7. MVP Screens / Sections

1.  Home
2.  About INTRACTUP
3.  Initiatives and Programs
4.  Program details
5.  Speaking Challenge
6.  Study Planner entry section
7.  Events and Gallery entry section
8.  University Immersion
9.  Contact and Apply
10. FAQ

The Study Planner and Events sections should initially provide only the
workflows that are confirmed and ready. Do not imply persistent planning
or event registration if those capabilities are not implemented.

## 8. Release Priorities

### P0 --- Launch foundation

-   Responsive home page.
-   Clear navigation.
-   Initiative directory and descriptions.
-   Working registration and community links.
-   Contact details.
-   Basic accessibility and error handling.

### P1 --- Engagement

-   Speaking challenge.
-   FAQ improvements.
-   Immersion information and estimator.
-   Study Planner and Events entry points.

### P2 --- Growth

-   Member accounts and profiles.
-   Saved progress and personalized planner.
-   Event registration and reminders.
-   Community management tools.
-   Verified certificates.
-   Administrative tools and analytics.

## 9. MVP Success Metrics

Track these events where analytics and consent arrangements permit:

-   `page_view`
-   `initiative_view`
-   `apply_link_click`
-   `whatsapp_join_click`
-   `speaker_challenge_start`
-   `speaker_challenge_complete`
-   `immersion_enquiry_click`

Review: - Visitor-to-initiative-view rate. -
Initiative-view-to-application-click rate. - Speaking challenge
completion rate. - Mobile navigation success. - Broken-link rate. -
Number of genuine program enquiries.

Set numeric targets after collecting a baseline.

## 10. Definition of Done

The MVP is ready for release when:

-   [ ] Main navigation works on supported screen sizes.
-   [ ] Every P0 page or section is complete.
-   [ ] Initiative information is reviewed by the project owner.
-   [ ] Registration and community links are tested.
-   [ ] Contact route is working.
-   [ ] Forms and interactive controls show useful feedback.
-   [ ] No major layout or console errors remain.
-   [ ] Keyboard navigation and basic accessibility are checked.
-   [ ] The deployed version is tested on mobile and desktop.
-   [ ] Privacy and consent requirements are reviewed for any data
    collection.

## 11. Assumptions and Limitations

-   This MVP plan is a proposed product scope, not proof that all listed
    features are already implemented.
-   The live website currently presents many initiatives and interactive
    sections.
-   External forms and WhatsApp are treated as participation channels in
    the initial scope.
-   Authentication, persistence, backend services and administrative
    workflows require confirmation.
-   Published program details and pricing should be verified by the
    organizers before release.

## 12. Next Steps

1.  Confirm the target users and MVP priorities with the project owner.
2.  Audit each existing page and JavaScript interaction.
3.  Mark each feature as working, partially working or not implemented.
4.  Verify every external registration and contact link.
5.  Complete P0 functionality and test on mobile.
6.  Add analytics for the agreed success metrics.
7.  Release, collect feedback and prioritize P1 improvements.

## 13. Document Notes

This document is a proposed MVP plan based on the public INTRACTUP
website and visible repository structure. It should be updated after a
complete source-code and backend audit.
