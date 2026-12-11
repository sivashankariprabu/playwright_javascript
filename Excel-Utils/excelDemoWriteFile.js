const ExcelJS = require('exceljs');
async function excelTest(){
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile('C:\\Users\\SIVASHANKARI\\Documents\\playwright_javascript\\Excel-Utils\\download_new.xlsx');
    const worksheet = workbook.getWorksheet('Sheet1');
    worksheet.eachRow((row,rownumber) =>{
        row.eachCell((cell,colnumber) => {
            if(cell.value === "Apple"){
                console.log(`Roww ${rownumber}, Column ${colnumber};`)
            }
        })
    const cell1 = worksheet.getCell(3,2);
        cell1.value = "IPhone";
        workbook.xlsx.writeFile('C:\\Users\\SIVASHANKARI\\Documents\\playwright_javascript\\Excel-Utils\\download_new.xlsx');

    })
        
}

excelTest();