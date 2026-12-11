const { test } = require('@playwright/test');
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
//update Mango price to 350 in the excel file
//writeExcelTest("Mango",350,{rowChange:0,colChange:2}, "C:\\Users\\SIVASHANKARI\\Documents\\playwright_javascript\\Excel-Utils\\download_new.xlsx");
test('Upload download excel file', async ({ page }) => {
    const textSearch = "Mango";
    const updateValue = 350;
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    await downloadPromise;
    writeExcelTest(textSearch, updateValue, {rowChange:0,colChange:2}, "C:\\Users\\SIVASHANKARI\\Downloads\\download(1).xlsx");
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("C:\\Users\\SIVASHANKARI\\Downloads\\download(1).xlsx");
    const textlocator = page.locator(textSearch);
    const desiredRow = await page.getByRole('row').filter({ has: textlocator });
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);    

})