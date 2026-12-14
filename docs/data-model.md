# FateWeavers Wiki — Domain Data Model

**Version:** 0.1  
**Status:** Initial conceptual domain model

## 1. Overview

FateWeavers organizes campaign information into independently managed but interconnected entities.

The domain model is independent of the application's user interface and persistent storage implementation.

## 2. Core Entities

| Entity               | Responsibility                                                |
| -------------------- | ------------------------------------------------------------- |
| User                 | Represents an application account                             |
| Campaign             | Represents an independent tabletop RPG campaign               |
| Campaign Membership  | Associates users with campaigns and roles                     |
| Article              | Represents a wiki entry                                       |
| Article Relationship | Connects related articles                                     |
| Article Contribution | Represents a note, theory, observation, question, or reminder |
| Private Section      | Stores GM-only information associated with an article         |
| Article Revision     | Represents a historical version of article content            |
| Timeline Event       | Represents an occurrence within the fictional world           |
| World Date           | Represents a date within a campaign's fictional calendar      |

## 3. Wiki Articles

### Common Properties

- Unique identifier
- Campaign identifier
- Category
- Title
- Summary
- Markdown content
- Optional primary image
- Tags
- Visibility
- Original creator
- Creation timestamp
- Most recent editor
- Modification timestamp
- Soft deletion metadata

### Article Categories

| Category             | Category-Specific Fields                                                    |
| -------------------- | --------------------------------------------------------------------------- |
| Player Character     | Player, ancestry or species, class or profession, status, affiliations      |
| Non-Player Character | Ancestry or species, occupation, status, location, affiliations             |
| Location             | Location type, parent location, controlling organizations                   |
| Organization         | Organization type, leaders, headquarters, status                            |
| Quest                | Status, quest giver, related locations, deadline                            |
| Item & Artifact      | Item type, current holder, origin, status                                   |
| Session Log          | Session number, real-world date, in-world start and end dates, participants |
| World Lore           | Lore type, related locations, related organizations                         |
| Miscellaneous        | No additional predefined fields                                             |

Most category-specific properties are optional.

Empty structured fields are hidden by default when viewing articles.

Custom article categories and templates are future enhancements.

### Quest Statuses

- Not started
- In progress
- Completed
- Failed
- Abandoned

## 4. Article Relationships

Articles may reference other articles through:

- Structured category-specific references.
- Inline links within Markdown content.
- Explicit article relationships.

Explicit relationships support built-in relationship types and optional custom labels.

Potential relationship types include:

- Member of
- Located in
- Leads
- Ally of
- Enemy of
- Possesses
- Appears in
- Related to

References use permanent article identifiers rather than article titles.

Relationships must remain within the same campaign and respect content visibility and deletion status.

Automatic backlinks and visual relationship graphs are potential enhancements.

## 5. Notes & Theories

Article contributions are stored independently of the article's main content.

### Properties

- Unique identifier
- Campaign identifier
- Associated article identifier
- Author identifier
- Markdown content
- Contribution type
- Optional theory confidence
- Creation timestamp
- Modification timestamp
- Soft deletion metadata

### Contribution Types

- Observation
- Theory
- Question
- Reminder
- General note

### Theory Confidence

- Speculative
- Low confidence
- Medium confidence
- High confidence

Confidence represents the author's belief rather than objective correctness.

Contributions retain individual authorship and follow the permissions defined in `permissions.md`.

The future Investigation Board will aggregate existing contributions across authorized campaign articles without duplicating records.

## 6. Timeline Events

Timeline events are independent entities representing occurrences within the fictional campaign world.

### Properties

- Unique identifier
- Campaign identifier
- Title
- Markdown description
- Event type
- Start date
- Optional end date
- Associated article identifiers
- Visibility
- Creator identifier
- Creation timestamp
- Modification timestamp

### Event Types

- Historical event
- Party milestone
- Quest event
- Character event
- World event
- Session event
- Other

Events may exist without associated articles.

An event may reference multiple articles, and an article may be associated with multiple events.

Event visibility and associated article references must respect campaign authorization.

## 7. World Dates

In-world dates are distinct from real-world application timestamps.

The initial world date model supports:

- Year
- Optional month
- Optional day

The model supports partially known historical dates.

Each campaign maintains a current in-world date.

Past, current, and future event classifications should be derived from event dates and the current campaign date.

Partially known dates require explicit handling when their chronological classification is uncertain.

The date model should accommodate future customizable calendar systems without relying on Gregorian calendar assumptions.

## 8. Private Content and Revisions

Private articles and private sections must be stored and authorized separately from shared content wherever required.

Article revisions must preserve applicable visibility restrictions.

Private content publishing, deletion, restoration, and ownership rules are defined in `permissions.md`.

## 9. Data Integrity Requirements

- Entity identifiers remain stable across edits and renaming.
- Campaign resources must not reference resources from unauthorized campaigns.
- Original ownership and authorship must be preserved.
- Deleted articles must retain associated contributions and revision history for recovery.
- Private content must not be exposed through references, search, revisions, timelines, or aggregate views.
- Derived information should not be duplicated unnecessarily.

## 10. Implementation Notes

This document defines the conceptual domain model rather than final TypeScript interfaces or Firestore collection structures.

Implementation details will be established during application architecture and backend development.

The initial local prototype will use fictional mock data and must not include private campaign information or unauthorized copyrighted assets.
