# Day 1 — Continuation Notes

## Current progress
- Initialized the TypeScript project.
- Established the basic project structure.
- Created the shared `Expense` interface.
- Set up terminal input using `readline/promises`.
- Started implementing the expense creation controller.
- Generated unique expense IDs using `randomUUID()`.
- Added date generation using `toISOString()`.

## Next session — Day 2
- Implenet creation and listing of expense
### Notes for Next Session - Day 3

#### 1. Terminal UI and Screen Management
**Planned:**
* Clear the terminal when entering a selected mode.
* Display the name of the current mode at the top.
* Keep only the relevant prompts and information visible.
* Preserve error messages when asking users to retry input.
* Display a success message after completing an operation.

> **Important UX Detail:** Don't clear the screen immediately after displaying a success message. Give the user an opportunity to read it before returning to the main menu.

---

#### 2. Navigation and Cancellation
**Planned:**
Implement a consistent way to return to the main menu from anywhere:
* Allow the user to type `back` at input prompts.
* Allow cancellation during **Create**, **Update**, and **Delete** operations.
* If an operation is cancelled, don't save partially collected information.
* Return the user to the main menu gracefully.

> **Important Consideration:** Make cancellation behavior consistent across all modes.

---

#### 3. Confirmation Before Destructive Operations
**Planned:**

**Update Expense**
Before saving changes:
* Display the existing expense.
* Display the proposed changes.
* Ask whether the user wants to confirm.
* Save only if they confirm; otherwise, discard the proposed changes.

**Delete Expense**
Before deleting:
* Display the selected expense.
* Ask for confirmation.
* Delete only if confirmed; otherwise, retain the expense.

> **Tip:** You can eventually create a reusable confirmation function instead of duplicating confirmation logic. Technically, this should be structured as a **confirmation helper** or **confirmation step** rather than middleware in your CLI application.

---

#### 4. Fix Existing Bugs
**From your demonstration:**
* Correct the incorrect `Delete` prompt inside `Update Expense`.
* Review all error messages to ensure they correspond to the current operation.
* Verify invalid serial numbers don't modify anything.
* Verify cancellation doesn't accidentally save changes.

---

#### 5. Final Regression Testing
After implementing everything, repeat your CRUD tests. Pay particular attention to:
* Cancelling an update halfway through.
* Cancelling a deletion.
* Entering `back` during invalid input retries.
* Confirming and rejecting updates.
* Confirming and rejecting deletions.
* Restarting the application to verify persistence.

> **Important:** Understand each implementation before moving forward. Do not rush into persistence or database integration yet.
