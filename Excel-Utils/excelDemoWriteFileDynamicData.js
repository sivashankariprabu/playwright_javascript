const ExcelJS = require('exceljs');
async function writeExcelTest(searchText, replaceText, change,filePath){
    
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet, searchText);
    console.log(`Row ${output.row}, Column ${output.col}`);

    const cell = worksheet.getCell(output.row, output.col+change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);

}

async function readExcel(worksheet,searchText
    
){
    let output = {row:-1, col: -1};
 worksheet.eachRow((row,rownumber) =>{
        row .eachCell((cell,colnumber) => {
            if(cell.value === searchText){
                    output.row = rownumber;
                    output.col = colnumber;
            }
        })
    })
    return output;
}
writeExcelTest("Banganapalli",350,{rowChange:0,colChange:2}, "C:\\Users\\SIVASHANKARI\\Documents\\playwright_javascript\\Excel-Utils\\download_new.xlsx");
