# FateWeavers Wiki — Roles and Permissions

**Version:** 0.1  
**Status:** Initial MVP authorization model

## 1. Authorization Model

FateWeavers uses role-based access control (RBAC) combined with campaign membership and resource ownership.

Roles are assigned per campaign membership rather than globally to a user account.

A user may participate in multiple campaigns with different roles.

## 2. Campaign Roles

### Game Master (GM)

Responsible for campaign administration, private content, content moderation, membership management, and world progression.

A campaign may have multiple Game Masters but must always retain at least one.

### Player

A campaign participant who can view and contribute to shared campaign information.

### Non-Members

Unauthenticated users and authenticated users without campaign membership cannot access private campaign resources.

## 3. Wiki Article Permissions

| Action                           | GM  | Player |
| -------------------------------- | --- | ------ |
| View shared articles             | Yes | Yes    |
| Create shared articles           | Yes | Yes    |
| Edit any shared article          | Yes | Yes    |
| Delete own articles              | Yes | Yes    |
| Delete another member's articles | Yes | No     |
| Restore deleted articles         | Yes | No     |
| View shared revision history     | Yes | Yes    |
| Restore shared article revisions | Yes | No     |
| View private articles            | Yes | No     |
| Create and edit private articles | Yes | No     |
| Create and edit private sections | Yes | No     |
| Publish private content          | Yes | No     |

Article ownership refers to the original creator and is not changed by subsequent edits.

Articles use soft deletion to prevent accidental loss of collaborative content.

## 4. Notes & Theories Permissions

| Action                                | GM  | Player |
| ------------------------------------- | --- | ------ |
| View authorized contributions         | Yes | Yes    |
| Create contributions                  | Yes | Yes    |
| Edit own contributions                | Yes | Yes    |
| Delete own contributions              | Yes | Yes    |
| Edit another member's contributions   | No  | No     |
| Delete another member's contributions | Yes | No     |
| Restore deleted contributions         | Yes | No     |

Contributions are individually authored and must retain their original authorship.

Deleted contributions use soft deletion and are recoverable by GMs.

All contributions associated with shared articles are visible to campaign members. Contributions must never expose the contents or existence of unauthorized private articles.

Private personal notes are outside the initial MVP scope.

## 5. Campaign Chronology Permissions

| Action                            | GM  | Player |
| --------------------------------- | --- | ------ |
| View shared events                | Yes | Yes    |
| Create shared events              | Yes | Yes    |
| Edit own shared events            | Yes | Yes    |
| Edit another member's events      | Yes | No     |
| Delete timeline events            | Yes | No     |
| Manage private events             | Yes | No     |
| Publish private events            | Yes | No     |
| Advance the current in-world date | Yes | No     |

## 6. Campaign Administration

| Action                   | GM  | Player |
| ------------------------ | --- | ------ |
| Invite members           | Yes | No     |
| Remove members           | Yes | No     |
| Assign campaign roles    | Yes | No     |
| Manage campaign settings | Yes | No     |

The final GM of a campaign cannot be removed, demoted, or voluntarily leave without first assigning another GM.

Members cannot independently elevate their own permissions.

## 7. Publishing Private Content

Game Masters may reveal entire private articles or individual private sections.

Publishing moves the selected content into shared storage rather than retaining a duplicate private copy.

Publishing operations must be atomic.

Unpublished content must remain inaccessible to unauthorized members, including through search, revision history, linked articles, and aggregated contribution views.

## 8. Soft Deletion

Soft-deleted articles and contributions are retained in persistent storage but excluded from ordinary application views.

Deletion metadata records:

- The date and time of deletion.
- The user responsible for deletion.

Game Masters may access and restore deleted resources.

Associated article contributions and revision history should be preserved when an article is deleted.

## 9. Security Requirements

- Backend authorization is the authoritative permission enforcement mechanism.
- Frontend permission checks are used to improve the user experience.
- Shared and private content must be stored separately where required for secure access.
- Users cannot access resources belonging to unauthorized campaigns.
- Resource ownership and authorship cannot be arbitrarily reassigned by clients.
- Deleted resources must remain inaccessible to unauthorized users.
- Search and aggregate views must respect resource visibility and deletion status.
- Automated security tests must verify campaign isolation, role enforcement, ownership restrictions, and private content protection.

The local prototype may simulate roles using fictional mock data. This simulation is not a substitute for production authorization.
