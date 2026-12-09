import { askQuestion, closeCLI } from './cli.js';
import expenseControllers from './expense.js';

function displayWelcome(): void {
    console.log('\n================================');
    console.log('       EXPENSE TRACKER');
    console.log('================================');

    console.log('\nWelcome! Manage your expenses here.\n');

    console.log('1. Create an expense');
    console.log('2. View all expenses');
    console.log('3. Update an expense');
    console.log('4. Delete an expense');
    console.log('5. Calculate total expenditure');
    console.log('6. Exit');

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
               await expenseControllers.UpdateExpense()
               return false
            case '4':
               await expenseControllers.DeleteExpense()
               return false
            case '5':
                await expenseControllers.ViewTotalExpenditure()
                return false;
            case '6':
                console.log('\nThank you for using the app :)\nPress CTRL+C to terminate this shell');
                closeCLI()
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

    } catch (error) {
        console.error('An unexpected error occurred:', error);
    } 
}

main();