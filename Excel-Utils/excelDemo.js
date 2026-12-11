
const ExcelJS = require('exceljs');

const workbook = new ExcelJS.Workbook();

workbook.xlsx
  .readFile('C:\\Users\\SIVASHANKARI\\Documents\\playwright_javascript\\Excel-Utils\\download_new.xlsx')
  .then(() => {
    const worksheet = workbook.getWorksheet('Sheet1');

    worksheet.eachRow((row, rowNumber) => {
      row.eachCell((cell, colNumber) => {
        console.log(`Row ${rowNumber}, Column ${colNumber}: ${cell.value}`);
      });
    });
  })
  .catch(err => {
    console.log(err);
  });
/* Another way to read the excel file using async/await syntax is as follows:
async function excelTest() {
const workbook = new ExcelJS.Workbook();
await workbook.xlsx.readFile('C:\\Users\\SIVASHANKARI\\download.xlsx');
const worksheet = workbook.getWorksheet('Sheet1');
worksheet.eachRow((row,rowNumber) => 
    { row.eachCell((cell, colNumber) => {
        console.log(`Row ${rowNumber}, Column ${colNumber}: ${cell.value}`);
    })
})}
}

excelTest();


Another way to read the excel file using async/await syntax is as follows:
const ExcelJS = require('exceljs');
new ExcelJS.Workbook().xlsx.readFile('C:\\Users\\SIVASHANKARI\\download.xlsx').then(workbook => {
  const worksheet = workbook.getWorksheet('Sheet1');   
    worksheet.eachRow((row, rowNumber) => {
*/        