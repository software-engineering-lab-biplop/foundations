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

### 1. Fix architecture
- Remove the circular dependency between `expense.ts` and `index.ts`.
- Keep application navigation and menu control inside `index.ts`.
- Let expense controllers handle expense-related operations only.

### 2. Complete createExpense()
- Fix the object literal syntax.
- Validate title and category.
- Validate amount: reject empty, non-numeric, zero, and negative values.
- Add the completed expense to `expenseData`.
- Display a confirmation after successful creation.

### 3. Implement remaining operations
- View all expenses.
- Delete an expense using its ID.
- Calculate total expenditure.

### 4. Test
- Test valid and invalid inputs.
- Test creating multiple expenses.
- Test deleting an existing and nonexistent expense.
- Test total expenditure calculations.

**Important:** Understand each implementation before moving forward. Do not rush into persistence or database integration yet.