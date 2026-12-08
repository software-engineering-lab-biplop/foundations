import { Expense } from "./types.js";
import { displayChoice } from "./index.js";
import { askQuestion, getExpenseInput } from "./cli.js";
import { saveExpense, loadExpense } from "./storage.js";
import { error } from "node:console";


const expenseData: Expense[] = []




 async function createExpense() {
   try{
    expenseData.push(await getExpenseInput())
    console.log('Expense added successfully');
    saveExpense(expenseData)
   }
   catch(err){
    console.log('An error occured', err);
   }
    finally{
         console.log('\n What would you like to do next?');
    console.log('1. Create an expense');
    console.log('2. View all expenses');
    console.log('3. Delete an expense');
    console.log('4. View total expenditure');
    console.log('5. Exit');

    displayChoice()
    }
}
 async function  ViewAllExpense() {
    try{
        const allExpenses = await loadExpense();
        allExpenses.map((expense, key) => {
            console.log(`\n${key+1}. \t Title: ${expense.title}\n\tCategory: ${expense.category} \n\tAmount: ${expense.amount}\n`);
        })
    }
    catch(err){
        throw new Error()
    }
    finally{
         console.log('\n What would you like to do next?');
    console.log('1. Create an expense');
    console.log('2. View all expenses');
    console.log('3. Delete an expense');
    console.log('4. View total expenditure');
    console.log('5. Exit');

    displayChoice()
    }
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