import { Expense } from "./types.js";
import { displayChoice } from "./index.js";
import { askQuestion } from "./cli.js";
import { randomUUID } from "node:crypto";


const expenseData: Expense[] = []


 async function createExpense() {
    let expenseItem: Expense = {
        id: randomUUID(),
        title: await askQuestion('Enter the title of the expense: '),
        category: await askQuestion('Enter the category of the expense: '),
        amount: Number(await askQuestion('Enter the amount of the expense: ')),
        date: new Date().toISOString().split('T')[0];

    }
    console.log('\n What would you like to do next?');
    console.log('1. Create an expense');
    console.log('2. View all expenses');
    console.log('3. Delete an expense');
    console.log('4. View total expenditure');
    console.log('5. Exit');

    displayChoice()
}
 async function  ViewAllExpense() {
    
}
 async function DeleteExpenseById() {
    
}
 async function ViewTotalExpenditure() {
    
}

export default {
    createExpense,
    ViewAllExpense,
    DeleteExpenseById,
    ViewTotalExpenditure
}