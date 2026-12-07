import { askQuestion, closeCLI } from './cli.js';
import expenseControllers from './expense.js';

function displayWelcome(): void {
    console.log('\n================================');
    console.log('       EXPENSE TRACKER');
    console.log('================================');

    console.log('\nWelcome! Manage your expenses here.\n');

    console.log('1. Create an expense');
    console.log('2. View all expenses');
    console.log('3. Delete an expense');
    console.log('4. View total expenditure');
    console.log('5. Exit');

    console.log('================================');
}

export async function displayChoice() : Promise<boolean> {
    const choice = await askQuestion('\nChoose an option: ');
        
        console.log(`\nYou selected option ${choice}`);
        switch (choice){
            case '1':
               await expenseControllers.createExpense()
               return false
            case '2':
               await expenseControllers.ViewAllExpense()
               return false
            case '3':
               await expenseControllers.DeleteExpenseById()
               return false
            case '4':
               await expenseControllers.ViewTotalExpenditure()
               return false
            case '5':
                return false;
            default: 
                console.log('Invalid Response. Please try again')
                return true
                
        }
}
async function main(): Promise<void> {
    try {
        displayWelcome();
        let isRunning = true

        while(isRunning){
           isRunning = await displayChoice()
        }

        
        // TODO: Handle the user's choice here.

    } catch (error) {
        console.error('An unexpected error occurred:', error);
    } 
}

main();