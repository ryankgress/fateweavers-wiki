# FateWeavers Wiki — Product Requirements

**Version:** 0.1  
**Status:** Initial MVP requirements

## 1. Product Vision

FateWeavers is a collaborative tabletop RPG campaign wiki that enables game masters and players to document, organize, connect, and rediscover information about their shared adventures.

The application should distinguish between established campaign knowledge, player speculation, and undiscovered GM-only information.

## 2. Guiding Principles

- **Collaborative:** Campaign members can actively contribute to their shared knowledge base.
- **Interconnected:** Articles can reference other articles and campaign events.
- **System-independent:** The application is not tied to a particular tabletop RPG system.
- **Reusable:** Multiple campaigns can use the application without requiring code changes.
- **Accessible:** The application supports desktop, mobile, keyboard navigation, and assistive technologies.
- **Secure:** Private information is protected through backend authorization.

## 3. Campaigns and Membership

- Campaigns are private and invitation-only.
- Users may participate in multiple campaigns.
- Permissions are assigned per campaign.
- Initial roles are Game Master and Player.
- All campaign members can create and edit shared wiki articles.
- Game Masters can manage campaign membership and settings.

## 4. Wiki Articles

Articles use a hybrid structure consisting of category-specific structured fields and freeform Markdown content.

The application supports:

- Built-in article categories.
- Article directories and individual article pages.
- Internal links between articles.
- Search across authorized campaign content.
- Markdown editing with a rendered preview.
- Manual article creation.
- Image attachments.
- Basic revision history and recovery.

## 5. GM-Only Content

Game Masters can:

- Create entirely private articles.
- Create private sections associated with shared articles.
- Publish private articles to campaign members.
- Reveal individual private sections when appropriate.

Private information must not be delivered to unauthorized clients. Shared and private content must be separated at the data storage and authorization layers.

## 6. Notes & Theories

Every wiki article supports a separate area for individually authored player and GM contributions.

### Contribution Types

- Observation
- Theory
- Question
- Reminder
- General note

### Theory Confidence Levels

- Speculative
- Low confidence
- Medium confidence
- High confidence

Confidence is optional and represents the author's belief, not the objective correctness of a theory.

### Functional Requirements

- Display contribution authors and timestamps.
- Allow campaign members to create contributions.
- Allow authors to edit their own contributions.
- Allow GMs to moderate contributions.
- Filter contributions by type.
- Keep contributions separate from established article content.
- Make all contributions visible to campaign members.

Private personal notes are outside the initial scope.

## 7. Campaign Chronology

The application supports a timeline representing significant in-world events.

Timeline functionality includes:

- Historical, current, and upcoming events.
- A campaign's current in-world date.
- Associations between events and wiki articles.
- Shared and GM-only events.
- Chronological ordering of events.

In-world dates must be distinct from real-world application timestamps. The underlying date model should accommodate future custom fantasy calendars.

## 8. First Functional Prototype

The initial prototype uses fictional mock data and does not require backend connectivity.

- Campaign homepage.
- Application layout and navigation.
- Article directories.
- Individual hybrid wiki articles.
- Markdown rendering.
- Internal article links.
- Basic search.
- Notes & Theories interface.
- Demonstration of GM-only content presentation.
- Campaign timeline.

## 9. First Usable Release

The first usable release expands the prototype with:

- Firebase authentication and persistent storage.
- Campaign membership and invitations.
- GM and player authorization.
- Article creation and editing.
- Secure private content and publishing.
- Basic article revision history.
- Player-created notes and theories.
- Image uploads.
- Timeline event management.

## 10. Future Enhancements

The following features are intentionally excluded from the initial MVP:

- Customizable world calendars.
- Custom article categories and templates.
- Private personal notes.
- Threaded discussions and replies.
- Contribution reactions and voting.
- Theory resolution tracking.
- Interactive world maps.
- Visual relationship graphs.
- Campaign-specific themes.
- Bulk content importing.

### Campaign Investigation Board

A centralized page that aggregates Notes & Theories contributions across all authorized articles within a campaign.

Planned functionality includes:

- Display all campaign contributions in a single interface.
- Link each contribution to its originating wiki article.
- Filter by contribution type, article category, author, and confidence level.
- Search contribution content.
- Sort by creation or modification date.
- Track open, resolved, and abandoned threads.
- Allow players to revisit outstanding questions, theories, and observations between sessions.
- Respect existing campaign membership and content visibility permissions.

The Investigation Board should reuse existing article contribution data rather than maintain separate records.

## 11. Engineering Requirements

- Maintainable, reusable React components.
- Type-safe application and domain models.
- Responsive and accessible interfaces.
- Automated validation and testing.
- Meaningful version control history.
- Secure backend authorization.
- No private campaign information, credentials, or unauthorized copyrighted assets in the public source repository.
