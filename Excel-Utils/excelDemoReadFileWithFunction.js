const ExcelJS = require('exceljs');
async function excelTest(){
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile('C:\\Users\\SIVASHANKARI\\Documents\\playwright_javascript\\Excel-Utils\\download_new.xlsx');
    const worksheet = workbook.getWorksheet('Sheet1');
    worksheet.eachRow((row,rowNumber) => 
        { row.eachCell((cell, colNumber) => {
            console.log(`Row ${rowNumber}, Column ${colNumber}: ${cell.value}`);
        })
    })
}

excelTest();