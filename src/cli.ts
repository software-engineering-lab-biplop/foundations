import * as readline from 'node:readline/promises'
import {stdin as input, stdout as output} from 'node:process'
import { Expense } from './types.js'
import { randomUUID } from 'node:crypto';


const rl = readline.createInterface({ input, output })
// Title: letters, numbers, spaces and common punctuation
const titleRegex = /^[a-zA-Z0-9\s.,'-]{2,50}$/;

// Category: letters and spaces only
const categoryRegex = /^[a-zA-Z\s]{2,30}$/;

// Amount: positive number, up to 2 decimal places
const amountRegex = /^\d+(\.\d{1,2})?$/;

export async function askQuestion(question: string): Promise<string> {

    return await rl.question(question)
    
}

export async function getExpenseInput() :Promise<Expense>{
  let title = ''
  let category = ''
  let amount = ''
  


  //validating input
  while(!titleRegex.test(title)){
    title = await askQuestion('Enter the title of the expense: ')
    if (!titleRegex.test(title)){
      console.log('Invalid title. Please try again!');
    }
  }
   while(!categoryRegex.test(category)){
    category = await askQuestion('Enter the category of the expense: ')
    if (!categoryRegex.test(category)){
      console.log('Invalid category. Please try again!');
    }
  } while(!amountRegex.test(amount)){
    amount = await askQuestion('Enter the amount of the expense: ')
    if (!amountRegex.test(amount)){
      console.log('Invalid amount. Please try again!');
    }
  }
  

  const  expenseItem: Expense = {
    id: randomUUID(),
    title,
    category,
    amount: Number(amount),
    date: new Date().toISOString().split('T')[0]!

  }
  return expenseItem
}

export function closeCLI() :void {
    rl.close()
}