import * as fs from 'fs'
import { parse } from 'csv-parse/sync'
import * as xlsx from 'xlsx'

export class dataProvider{

    static readJson(filepath:string){
        const data = fs.readFileSync(filepath, 'utf8')
        return JSON.parse(data)
    }

    static readCsv(filepath:string){
        const data = fs.readFileSync(filepath)
        return parse(data,{columns: true, skip_empty_lines: true})
    }

   static readExcel(filepath:string){
    const workbook = xlsx.readFile(filepath)
    const sheetName = workbook.SheetNames[0]
    const workSheet = workbook.Sheets[sheetName]

    return xlsx.utils.sheet_to_json(workSheet,{header:1})
   }
}