 /**
  * replace and replaceAll methods
 * @retuns
 * The modified string value
 */

/**
 * Scenario:
 * 1. Get only the filename
 * 2. Rename the file extention from .pdf -> .txt
 * 3. Replace table_name with Accounts
 * 4. Convert the given date format to YYYY/MM/DD format
 */

let filename = "invoice_123.pdf";
let query_template = `SELECT * FROM {{table_name}}`
let dt = "2022-01-01";

// 1. Get only the filename
let onlyfilename = filename.replace(".pdf", "")
console.log(onlyfilename); // invoice_123

// 2. Rename the file extention from .pdf -> .txt
let txtfile =  filename.replace("pdf", "txt")
console.log(txtfile);

// 3. Replace table_name with Accounts
let actualQ = query_template.replace("{{table_name}}", "Account")
console.log(actualQ);

// Convert the given date format to YYYY/MM/DD format
let modifiedDt = dt.replace("-", "/")    // Use of replace method
console.log(modifiedDt);

let modifiedDt2 = dt.replaceAll("-","/") // Use of replaceAll method
console.log(modifiedDt2);

let modifiedDt3 = dt.replace(/-/g,"/") // Use of regexp to replace all values
console.log(modifiedDt3);