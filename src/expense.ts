import { Expense } from "./types.js";
import { displayChoice } from "./index.js";
import { askQuestion, getExpenseInput } from "./cli.js";
import { saveExpense, loadExpense } from "./storage.js";
import { error } from "node:console";




async function askUserAgain() {
    console.log('\n What would you like to do next?');
    console.log('1. Create an expense');
    console.log('2. View all expenses');
    console.log('3. Update an expense');
    console.log('4. Delete an expense');
    console.log('5. View total expenditure');
    console.log('6. Exit');

    displayChoice()
}

async function listExpense(existingExpense: Expense[]) {
   try{
     
        existingExpense.map((expense, key) => {
            console.log(`\n${key+1}. \t Title: ${expense.title}\n\tCategory: ${expense.category} \n\tAmount: ${expense.amount}\n`);
        })
        
   }
   catch(err){
    console.log('An error occured!', err);
   }
    
}
 async function createExpense() {
   try{
    const expenseData = await loadExpense() || []
    expenseData.push(await getExpenseInput())
    console.log('Expense added successfully');
    await saveExpense(expenseData)
    askUserAgain()
   }
   catch(err){
    console.log('An error occured', err);
   }
    
}
 async function  ViewAllExpense() {
    try{
        const expenseData = await loadExpense()
        await listExpense(expenseData)
        askUserAgain()
    }
    catch(err){
        throw new Error()
    }
  
}
 async function UpdateExpense() {
   try{
    const existingExpense = await loadExpense()
    await listExpense(existingExpense)
   
        let expenseIdInput = Number(await askQuestion('Enter the serial number of the expense that you want to update: '))
    while(
        !Number.isInteger(expenseIdInput) ||
        expenseIdInput < 1 ||
        expenseIdInput > existingExpense.length
    ){
        {
      console.log('Error. Please enter a valid existing serial number!');
      expenseIdInput = Number(
        await askQuestion('Enter the serial number of the expense that you want to delete: ')
      );
    }
    }
    
   
        const updatedExpenseData = await getExpenseInput()
        existingExpense[expenseIdInput-1] = updatedExpenseData;
        await saveExpense(existingExpense);
        console.log("The expense was updated successfully!")
       await listExpense(await loadExpense())
       await askUserAgain()
    
   
   }
   catch(err){
    console.log('An error occured!: ', err);
   }

    
}
 async function DeleteExpense() {
    try{
    const existingExpense = await loadExpense()
    await listExpense(existingExpense)
    let expenseIdInput = Number(await askQuestion('Enter the serial number of the expense that you want to delete: '))
   
    while(
        !Number.isInteger(expenseIdInput) ||
        expenseIdInput < 1 ||
        expenseIdInput > existingExpense.length
    ){
        {
      console.log('Error. Please enter a valid existing serial number!');
      expenseIdInput = Number(
        await askQuestion('Enter the serial number of the expense that you want to delete: ')
      );
    }
    }
   
        
        existingExpense.splice(expenseIdInput-1,1)
        await saveExpense(existingExpense);
        console.log("The expense was deleted successfully!")
        await listExpense(await loadExpense())
        askUserAgain()
    
   
   }
   catch(err){
    console.log('An error occured!: ', err);
   }
}
 async function ViewTotalExpenditure() {
    try {
        const expenseData = await loadExpense()
        let totalExpenditure: number = 0;
        for (let i=0; i<expenseData.length; i++){
            totalExpenditure += expenseData[i]?.amount!
        }
        console.log(`Your total expenditure comes out to be ${totalExpenditure}`);
        askUserAgain()
    } catch (err) {
         console.log('An error occured!: ', err);
    }
}

export default {
    createExpense,
    ViewAllExpense,
    UpdateExpense,
    DeleteExpense,
    ViewTotalExpenditure
}