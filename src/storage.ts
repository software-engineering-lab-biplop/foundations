import path from "node:path";
import { Expense } from "./types.js";
import { readFile, writeFile, mkdir } from "node:fs/promises";


const dataDirectory = path.join(process.cwd(), 'data');
const filePath = path.join(dataDirectory, 'expenses.json');

export async function saveExpense(expenses: Expense[]): Promise<void> {
    let expenseData = JSON.stringify(expenses)
    await mkdir(dataDirectory, { recursive: true });
await writeFile(filePath, expenseData, 'utf-8');
    
}

export async function loadExpense(): Promise<Expense[]> {
    
  try{
      let fileData = await readFile(filePath, 'utf-8')
    if(fileData == ''){
        console.log('There aren\'t any expenses recorded yet!. Please add an expense to view them.');
        return []
      }
    else{
        let expenseData: Expense[] = JSON.parse(fileData)
        return expenseData
    }
  }
  catch(err){
    console.log('An error occurred in File Handling Process', err);
    return []
  }
}