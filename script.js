function loadStep(page) {
  fetch(page)
    .then(response => response.text())
    .then(html => {
      document.getElementById('main-content').innerHTML = html;
      updateActiveLink(page);
      bindStepButtons();
    });
}

function updateActiveLink(activePage) {
  document.querySelectorAll('[data-step]').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-step') === activePage);
  });
}

function bindSidebarLinks() {
  document.querySelectorAll('[data-step]').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const page = this.getAttribute('data-step');
      loadStep(page);

      const offcanvasElement = document.querySelector('.offcanvas.show');
      if (offcanvasElement) {
        const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
        bsOffcanvas.hide();
      }
    });
  });
}

function bindStepButtons() {
  document.querySelectorAll('#main-content [data-step]').forEach(btn => {
    btn.addEventListener('click', function () {
      const target = this.getAttribute('data-step');
      loadStep(target);
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  loadStep('Home.html');
  bindSidebarLinks();
});


// t-shirt consumption start

function calculate() {
    var body_length = parseFloat(document.getElementById('body_length').value);
    var chest = parseFloat(document.getElementById('chest').value);
    var sleeve_length = parseFloat(document.getElementById('sleeve_length').value);
    var gsm = parseFloat(document.getElementById('gsm').value);
    var wastage = parseFloat(document.getElementById('wastage').value);
  
    var result = (((body_length + sleeve_length + 6) * (chest + 4) * gsm * 2 / 10000000) * 12) * (1 + wastage / 100);
  
    // Round the result to two decimal places
    var roundedResult = result.toFixed(2);
  
    // Display result
    document.getElementById('output').innerText = roundedResult + ' / Kgs Fabric';
  
    // Store the input values and result in the hidden textarea
    document.getElementById('hiddenResult').value = `Body_length: ${body_length}\nChest: ${chest}\nSleeve_length: ${sleeve_length}\nGsm: ${gsm}\nWastage: ${wastage}\nBody Consumption Per Dozen: ${roundedResult}`;
  }
  
  function saveResult() {
    // Retrieve the result with input values from the hidden textarea
    var resultToSave = document.getElementById('hiddenResult').value;
  
    // Prompt the user for a file name
    var fileName = prompt("Enter file name:", "result.txt");
  
    if (fileName) {
        // Create a Blob containing the result
        var blob = new Blob([resultToSave], { type: 'text/plain' });
  
        // Create a link element
        var link = document.createElement('a');
  
        // Set the href attribute with the object URL of the Blob
        link.href = window.URL.createObjectURL(blob);
  
        // Set the download attribute with the desired file name
        link.download = fileName;
  
        // Append the link to the document
        document.body.appendChild(link);
  
        // Programmatically click the link to trigger the download
        link.click();
  
        // Remove the link from the document
        document.body.removeChild(link);
    }
  }
  
  function clearInputs() {
    // Clear the value of the input fields
    document.getElementById('body_length').value = '';
    document.getElementById('chest').value = '';
    document.getElementById('sleeve_length').value = '';
    document.getElementById('gsm').value = '';
    document.getElementById('wastage').value = '';
  
  
    // Clear the result
    document.getElementById('output').innerText = ' ';
  }

  // t-shirt consumption end

  //neck rib co start

  function calculate1() {
    var neck_width = parseFloat(document.getElementById('neck_width').value);
     var front_neckdrop = parseFloat(document.getElementById('front_neckdrop').value);
    
    var rib_height = parseFloat(document.getElementById('rib_height').value);
    var gsm1 = parseFloat(document.getElementById('gsm1').value);
    var wastage1 = parseFloat(document.getElementById('wastage1').value);
  
    var result = (((((neck_width * 2) + 4 + front_neckdrop) * ((rib_height * 2) + 2) * gsm1) / 10000000) * 12) * (1 + wastage1 / 100);
  
    // Round the result to two decimal places
    var roundedResult = result.toFixed(2);
  
    // Display result
    document.getElementById('output1').innerText = roundedResult +  ' / Kgs Rib';
  
    // Store the input values and result in the hidden textarea
    document.getElementById('hiddenResult1').value = `Neck_width: ${neck_width}\nFront_neckdrop: ${front_neckdrop}\nRib_height: ${rib_height}\nGsm: ${gsm1}\nWastage %: ${wastage1}\nNeck Rib Consumption Per Dozen: ${roundedResult}`;
  }
  
  function saveResult1() {
    // Retrieve the result with input values from the hidden textarea
    var resultToSave = document.getElementById('hiddenResult1').value;
  
    // Prompt the user for a file name
    var fileName = prompt("Enter file name:", "result.txt");
  
    if (fileName) {
        // Create a Blob containing the result
        var blob = new Blob([resultToSave], { type: 'text/plain' });
  
        // Create a link element
        var link = document.createElement('a');
  
        // Set the href attribute with the object URL of the Blob
        link.href = window.URL.createObjectURL(blob);
  
        // Set the download attribute with the desired file name
        link.download = fileName;
  
        // Append the link to the document
        document.body.appendChild(link);
  
        // Programmatically click the link to trigger the download
        link.click();
  
        // Remove the link from the document
        document.body.removeChild(link);
    }
  }
  
  function clearInputs1() {
    // Clear the value of the input fields
    document.getElementById('neck_width').value = '';
    document.getElementById('front_neckdrop').value = '';
    document.getElementById('rib_height').value = '';
    document.getElementById('gsm1').value = '';
    document.getElementById('wastage1').value = '';
  
  
    // Clear the result
    document.getElementById('output1').innerText = '';
  }
//neck rib con end  

// TROUSER/LEGGING CON START 

function calculate3() {
    var front_rise = parseFloat(document.getElementById('front_rise').value);
    var back_rise = parseFloat(document.getElementById('back_rise').value);
    var inseam_length = parseFloat(document.getElementById('inseam_length').value);
    var thai = parseFloat(document.getElementById('thai').value);
    var gsm2 = parseFloat(document.getElementById('gsm2').value);
    var waistBandHeight = parseFloat(document.getElementById('waistBandHeight').value);
    var wastage2 = parseFloat(document.getElementById('wastage2').value);
    


   

    //var result = (front_rise + back_rise + inseam_length + thai + gsm2 + wastage2 + waistBandHeight);

    var result = (((((front_rise + back_rise ) / 2) + 4 + (inseam_length + (waistBandHeight * 2) + 6)) * ((thai + 4) * 4) * gsm2 / 10000000) * 12) * (1 + wastage2 / 100);

    // Round the result to two decimal places
    var roundedResult = result.toFixed(2);

    // Display result
    document.getElementById('output3').innerText =  roundedResult + '/ Kgs Fabric';

    // Store the input values and result in the hidden textarea
    document.getElementById('hiddenResult').value = `Front_Rise: ${front_rise}\nBack_Rise: ${back_rise}\nInseam_Length: ${inseam_length}\nWaistBandHeight: ${waistBandHeight}\nThai: ${thai}\nGsm: ${gsm2}\nWastage: ${wastage2}\nBody Consumption Per Dozen: ${roundedResult}`;
}

function saveResult3() {
    // Retrieve the result with input values from the hidden textarea
    var resultToSave = document.getElementById('hiddenResult').value;

    

    // Prompt the user for a file name
    var fileName = prompt("Enter file name:", "result.txt");

    if (fileName) {
        // Create a Blob containing the result
        var blob = new Blob([resultToSave], { type: 'text/plain' });

        // Create a link element
        var link = document.createElement('a');

        // Set the href attribute with the object URL of the Blob
        link.href = window.URL.createObjectURL(blob);

        // Set the download attribute with the desired file name
        link.download = fileName;

        // Append the link to the document
        document.body.appendChild(link);

        // Programmatically click the link to trigger the download
        link.click();

        // Remove the link from the document
        document.body.removeChild(link);
    }


    // Function to create a table from the textarea content
    function createTableFromTextarea() {
        // Get the textarea content
        var textareaContent = document.getElementById('hiddenResult').value;
  
        // Split the content into rows
        var rows = textareaContent.split('\n');
  
        // Create the table element
        var table = document.getElementById('dynamicTable');
  
        // Create rows and cells based on textarea content
        rows.forEach(function(rowContent, rowIndex) {
          var cells = rowContent.split(',');
  
          // Create a new row
          var row = table.insertRow(rowIndex);
  
          // Create cells and populate them with content
          cells.forEach(function(cellContent, cellIndex) {
            var cell = row.insertCell(cellIndex);
            cell.textContent = cellContent.trim();
          });
        });
      }
  
      // Call the function to create the table (you can trigger this based on some event)
      createTableFromTextarea();
}






function clearInputs3() {
    // Clear the value of the input fields
    document.getElementById('front_rise').value = '';
    document.getElementById('back_rise').value = '';
    document.getElementById('inseam_length').value = '';
    document.getElementById('thai').value = '';
    document.getElementById('gsm2').value = '';
    document.getElementById('wastage2').value = '';
    document.getElementById('waistBandHeight').value = '';
   
   

    // Clear the result
    document.getElementById('output3').innerText = ' ';
}


//TROUSER/LEGGING CON END


//trouser Back pocket as like polo shirt start

function calculate8() {
    var pocket_width = parseFloat(document.getElementById('pocket_width').value);
    var pocket_height = parseFloat(document.getElementById('pocket_height').value);
    var gsm8 = parseFloat(document.getElementById('gsm8').value);
    var wastage8 = parseFloat(document.getElementById('wastage8').value);

    var result = (((pocket_width + 4) * (pocket_height + 4) * gsm8 / 10000000) * 12) * (1 + wastage8 / 100);

    // Round the result to two decimal places
    var roundedResult = result.toFixed(2);

    // Display result
    document.getElementById('output8').innerText = roundedResult + '/ Kgs Fabric';

    // Store the input values and result in the hidden textarea
    document.getElementById('hiddenResult').value = `Pocket Width: ${pocket_width}\nPocket Height: ${pocket_height}\nGsm: ${gsm8}\nWastage: ${wastage8}\nPocket Consumption Per Dozen: ${roundedResult}`;
}

function saveResult8() {
    // Retrieve the result with input values from the hidden textarea
    var resultToSave = document.getElementById('hiddenResult').value;

    // Prompt the user for a file name
    var fileName = prompt("Enter file name:", "result.txt");

    if (fileName) {
        // Create a Blob containing the result
        var blob = new Blob([resultToSave], { type: 'text/plain' });

        // Create a link element
        var link = document.createElement('a');

        // Set the href attribute with the object URL of the Blob
        link.href = window.URL.createObjectURL(blob);

        // Set the download attribute with the desired file name
        link.download = fileName;

        // Append the link to the document
        document.body.appendChild(link);

        // Programmatically click the link to trigger the download
        link.click();

        // Remove the link from the document
        document.body.removeChild(link);
    }

    
}

function clearInputs8() {
    // Clear the value of the input fields
    document.getElementById('pocket_width').value = '';
    document.getElementById('pocket_height').value = '';
    document.getElementById('gsm8').value = '';
    document.getElementById('wastage8').value = '';


    // Clear the result
    document.getElementById('output8').innerText = '';
}

//trouser Back pocket as like polo shirt end



//collar consumption start

function calculate9() {
    var collarLength = parseFloat(document.getElementById('collarLength').value);
    var collarHeight = parseFloat(document.getElementById('collarHeight').value);
    var wastage9 = parseFloat(document.getElementById('wastage9').value);
    

    var result = (((collarLength + 1)*(collarHeight + 1)*0.00009090*12))*(1 + wastage9 / 100);

    // Round the result to two decimal places
    var roundedResult = result.toFixed(2);

    // Display result
    document.getElementById('output9').innerText = roundedResult + '/ Kgs Fabric';

    // Store the input values and result in the hidden textarea
    document.getElementById('hiddenResult').value = `Collar Length: ${collarLength}\nCollar Height: ${collarHeight}\nWastage %: ${wastage9}\nCollar Consumption Per Dozen: ${roundedResult}`;
}

function saveResult9() {
    // Retrieve the result with input values from the hidden textarea
    var resultToSave = document.getElementById('hiddenResult').value;

    

    // Prompt the user for a file name
    var fileName = prompt("Enter file name:", "result.txt");

    if (fileName) {
        // Create a Blob containing the result
        var blob = new Blob([resultToSave], { type: 'text/plain' });

        // Create a link element
        var link = document.createElement('a');

        // Set the href attribute with the object URL of the Blob
        link.href = window.URL.createObjectURL(blob);

        // Set the download attribute with the desired file name
        link.download = fileName;

        // Append the link to the document
        document.body.appendChild(link);

        // Programmatically click the link to trigger the download
        link.click();

        // Remove the link from the document
        document.body.removeChild(link);
    }


    // Function to create a table from the textarea content
    function createTableFromTextarea() {
        // Get the textarea content
        var textareaContent = document.getElementById('hiddenResult').value;
  
        // Split the content into rows
        var rows = textareaContent.split('\n');
  
        // Create the table element
        var table = document.getElementById('dynamicTable');
  
        // Create rows and cells based on textarea content
        rows.forEach(function(rowContent, rowIndex) {
          var cells = rowContent.split(',');
  
          // Create a new row
          var row = table.insertRow(rowIndex);
  
          // Create cells and populate them with content
          cells.forEach(function(cellContent, cellIndex) {
            var cell = row.insertCell(cellIndex);
            cell.textContent = cellContent.trim();
          });
        });
      }
  
      // Call the function to create the table (you can trigger this based on some event)
      createTableFromTextarea();
}






function clearInputs9() {
    // Clear the value of the input fields
    document.getElementById('collarLength').value = '';
    document.getElementById('collarHeight').value = '';
    document.getElementById('wastage9').value = '';
   


    // Clear the result
    document.getElementById('output9').innerText = '';
}


//collar consumption end



//cuff consumption start

function calculate10() {
    var sleeveOpening = parseFloat(document.getElementById('sleeveOpening').value);
    var cuffHeight = parseFloat(document.getElementById('cuffHeight').value);
    var wastage10 = parseFloat(document.getElementById('wastage10').value);
    

    var result = (((((sleeveOpening * 2) + 2) * (cuffHeight + 2) * 2) * 0.00009090*12))*(1 + wastage10 / 100);

    // Round the result to two decimal places
    var roundedResult = result.toFixed(2);

    // Display result
    document.getElementById('output10').innerText = roundedResult + ' / Kgs Fabric';

    // Store the input values and result in the hidden textarea
    document.getElementById('hiddenResult').value = `Sleeve Opening: ${sleeveOpening}\nCuff Height: ${cuffHeight}\nWastage %: ${wastage10}\nCuff Consumption Per Dozen: ${roundedResult}`;
}

function saveResult10() {
    // Retrieve the result with input values from the hidden textarea
    var resultToSave = document.getElementById('hiddenResult').value;

    

    // Prompt the user for a file name
    var fileName = prompt("Enter file name:", "result.txt");

    if (fileName) {
        // Create a Blob containing the result
        var blob = new Blob([resultToSave], { type: 'text/plain' });

        // Create a link element
        var link = document.createElement('a');

        // Set the href attribute with the object URL of the Blob
        link.href = window.URL.createObjectURL(blob);

        // Set the download attribute with the desired file name
        link.download = fileName;

        // Append the link to the document
        document.body.appendChild(link);

        // Programmatically click the link to trigger the download
        link.click();

        // Remove the link from the document
        document.body.removeChild(link);
    }


    // Function to create a table from the textarea content
    function createTableFromTextarea() {
        // Get the textarea content
        var textareaContent = document.getElementById('hiddenResult').value;
  
        // Split the content into rows
        var rows = textareaContent.split('\n');
  
        // Create the table element
        var table = document.getElementById('dynamicTable');
  
        // Create rows and cells based on textarea content
        rows.forEach(function(rowContent, rowIndex) {
          var cells = rowContent.split(',');
  
          // Create a new row
          var row = table.insertRow(rowIndex);
  
          // Create cells and populate them with content
          cells.forEach(function(cellContent, cellIndex) {
            var cell = row.insertCell(cellIndex);
            cell.textContent = cellContent.trim();
          });
        });
      }
  
      // Call the function to create the table (you can trigger this based on some event)
      createTableFromTextarea();
}






function clearInputs10() {
    // Clear the value of the input fields
    document.getElementById('sleeveOpening').value = '';
    document.getElementById('cuffHeight').value = '';
    document.getElementById('wastage10').value = '';
   


    // Clear the result
    document.getElementById('output10').innerText = '';
}


//cuff consumption end

//cm start



function calculate6() {
    var quantityOfMachines = parseFloat(document.getElementById('quantityOfMachines').value);
    var productionQuantity = parseFloat(document.getElementById('productionQuantity').value);
    var costPerMachine = parseFloat(document.getElementById('costPerMachine').value);
    

    var result = (((quantityOfMachines * costPerMachine) / productionQuantity) * 12 );

    // Round the result to two decimal places
    var roundedResult = result.toFixed(2);

    // Display result
    document.getElementById('output6').innerText = '$' + roundedResult;

    // Store the input values and result in the hidden textarea
    document.getElementById('hiddenResult').value = `Quantity Of Machines: ${quantityOfMachines}\nProduction Quantity: ${productionQuantity}\nCost Per Machine: ${costPerMachine}\nC.M Per Dozen: ${roundedResult}`;
}

function saveResult6() {
    // Retrieve the result with input values from the hidden textarea
    var resultToSave = document.getElementById('hiddenResult').value;

    

    // Prompt the user for a file name
    var fileName = prompt("Enter file name:", "result.txt");

    if (fileName) {
        // Create a Blob containing the result
        var blob = new Blob([resultToSave], { type: 'text/plain' });

        // Create a link element
        var link = document.createElement('a');

        // Set the href attribute with the object URL of the Blob
        link.href = window.URL.createObjectURL(blob);

        // Set the download attribute with the desired file name
        link.download = fileName;

        // Append the link to the document
        document.body.appendChild(link);

        // Programmatically click the link to trigger the download
        link.click();

        // Remove the link from the document
        document.body.removeChild(link);
    }


    // Function to create a table from the textarea content
    function createTableFromTextarea() {
        // Get the textarea content
        var textareaContent = document.getElementById('hiddenResult').value;
  
        // Split the content into rows
        var rows = textareaContent.split('\n');
  
        // Create the table element
        var table = document.getElementById('dynamicTable');
  
        // Create rows and cells based on textarea content
        rows.forEach(function(rowContent, rowIndex) {
          var cells = rowContent.split(',');
  
          // Create a new row
          var row = table.insertRow(rowIndex);
  
          // Create cells and populate them with content
          cells.forEach(function(cellContent, cellIndex) {
            var cell = row.insertCell(cellIndex);
            cell.textContent = cellContent.trim();
          });
        });
      }
  
      // Call the function to create the table (you can trigger this based on some event)
      createTableFromTextarea();
}


function clearInputs6() {
    // Clear the value of the input fields
    document.getElementById('quantityOfMachines').value = '';
    document.getElementById('productionQuantity').value = '';
    document.getElementById('costPerMachine').value = '';
   


    // Clear the result
    document.getElementById('output6').innerText = '';
}


//cm end
//cm2 START
function calculate15() {
    var A = parseFloat(document.getElementById('A').value);
    var B = parseFloat(document.getElementById('B').value);
    var C = parseFloat(document.getElementById('C').value);
    var D = parseFloat(document.getElementById('D').value);
    var E = parseFloat(document.getElementById('E').value);
    var F = parseFloat(document.getElementById('F').value);
    

    var result = (((A / E) / B) * C) / (D * F) * 12;


    // Round the result to two decimal places
    var roundedResult = result.toFixed(2);

    // Display result
    document.getElementById('output15').innerText = '$' + roundedResult;

    // Store the input values and result in the hidden textarea
    document.getElementById('hiddenResult').value = `Total monthly expenses: ${A}\nTotal number of machines used for production: ${B}\nNumber of machines used per layout: ${C}\nProduction target per hour: ${D}\nWorking days in a month: ${E}\nWorking hours per day: ${F}\nC.M Per Dozen: ${roundedResult}`;
}

function saveResult15() {
    // Retrieve the result with input values from the hidden textarea
    var resultToSave = document.getElementById('hiddenResult').value;

    

    // Prompt the user for a file name
    var fileName = prompt("Enter file name:", "result.txt");

    if (fileName) {
        // Create a Blob containing the result
        var blob = new Blob([resultToSave], { type: 'text/plain' });

        // Create a link element
        var link = document.createElement('a');

        // Set the href attribute with the object URL of the Blob
        link.href = window.URL.createObjectURL(blob);

        // Set the download attribute with the desired file name
        link.download = fileName;

        // Append the link to the document
        document.body.appendChild(link);

        // Programmatically click the link to trigger the download
        link.click();

        // Remove the link from the document
        document.body.removeChild(link);
    }


    // Function to create a table from the textarea content
    function createTableFromTextarea() {
        // Get the textarea content
        var textareaContent = document.getElementById('hiddenResult').value;
  
        // Split the content into rows
        var rows = textareaContent.split('\n');
  
        // Create the table element
        var table = document.getElementById('dynamicTable');
  
        // Create rows and cells based on textarea content
        rows.forEach(function(rowContent, rowIndex) {
          var cells = rowContent.split(',');
  
          // Create a new row
          var row = table.insertRow(rowIndex);
  
          // Create cells and populate them with content
          cells.forEach(function(cellContent, cellIndex) {
            var cell = row.insertCell(cellIndex);
            cell.textContent = cellContent.trim();
          });
        });
      }
  
      // Call the function to create the table (you can trigger this based on some event)
      createTableFromTextarea();
}


function clearInputs15() {
    // Clear the value of the input fields
    document.getElementById('A').value = '';
    document.getElementById('B').value = '';
    document.getElementById('C').value = '';
    document.getElementById('D').value = '';
    document.getElementById('E').value = '';
    document.getElementById('F').value = '';
   


    // Clear the result
    document.getElementById('output15').innerText = '';
}


//cm2 end

//costing start
  
function calculate7() {
    var consumption = parseFloat(document.getElementById('consumption').value);
    var spandex = parseFloat(document.getElementById('spandex').value);
    var yarnPrice = parseFloat(document.getElementById('yarnPrice').value);
    var spandexPrice = parseFloat(document.getElementById('spandexPrice').value);
    var knittingPrice = parseFloat(document.getElementById('knittingPrice').value);
    var dyeingPrice = parseFloat(document.getElementById('dyeingPrice').value);
    var alloverPrintPrice = parseFloat(document.getElementById('alloverPrintPrice').value);
    var chestPrintPrice = parseFloat(document.getElementById('chestPrintPrice').value);
    var accessoriesPrice = parseFloat(document.getElementById('accessoriesPrice').value);
    var costOfMaking = parseFloat(document.getElementById('costOfMaking').value);
    var commercialCharges = parseFloat(document.getElementById('commercialCharges').value);
    var handlingCharge = parseFloat(document.getElementById('handlingCharge').value);



    

    var result = (((( consumption * yarnPrice) + (spandex * spandexPrice) + (consumption * knittingPrice) + (consumption * dyeingPrice)) + alloverPrintPrice + chestPrintPrice + accessoriesPrice + costOfMaking) * (1 + (commercialCharges + handlingCharge) / 100)) / 12;

    // Round the result to two decimal places
    var roundedResult = result.toFixed(2);

    // Display result
    document.getElementById('output7').innerText = '$' + roundedResult;

    // Store the input values and result in the hidden textarea
    document.getElementById('hiddenResult').value = `Consumption: ${consumption}\nSpandex: ${spandex}\nYarn Price: ${yarnPrice}\nSpandex Price: ${spandexPrice}\nKnitting Price: ${knittingPrice}\nDyeing Price: ${dyeingPrice}\nAllover Print Price: ${alloverPrintPrice}\nChest Print Price: ${chestPrintPrice}\nAccessories Price: ${accessoriesPrice}\nCost Of Making: ${costOfMaking}\nCommercial Charges: ${commercialCharges}\nHandling Charge: ${handlingCharge}\nPrice Per Piece: ${roundedResult}`;
}

function saveResult7() {
    // Retrieve the result with input values from the hidden textarea
    var resultToSave = document.getElementById('hiddenResult').value;

    

    // Prompt the user for a file name
    var fileName = prompt("Enter file name:", "result.txt");

    if (fileName) {
        // Create a Blob containing the result
        var blob = new Blob([resultToSave], { type: 'text/plain' });

        // Create a link element
        var link = document.createElement('a');

        // Set the href attribute with the object URL of the Blob
        link.href = window.URL.createObjectURL(blob);

        // Set the download attribute with the desired file name
        link.download = fileName;

        // Append the link to the document
        document.body.appendChild(link);

        // Programmatically click the link to trigger the download
        link.click();

        // Remove the link from the document
        document.body.removeChild(link);
    }


    // Function to create a table from the textarea content
    function createTableFromTextarea() {
        // Get the textarea content
        var textareaContent = document.getElementById('hiddenResult').value;
  
        // Split the content into rows
        var rows = textareaContent.split('\n');
  
        // Create the table element
        var table = document.getElementById('dynamicTable');
  
        // Create rows and cells based on textarea content
        rows.forEach(function(rowContent, rowIndex) {
          var cells = rowContent.split(',');
  
          // Create a new row
          var row = table.insertRow(rowIndex);
  
          // Create cells and populate them with content
          cells.forEach(function(cellContent, cellIndex) {
            var cell = row.insertCell(cellIndex);
            cell.textContent = cellContent.trim();
          });
        });
      }
  
      // Call the function to create the table (you can trigger this based on some event)
      createTableFromTextarea();
}






function clearInputs7() {
    // Clear the value of the input fields
    document.getElementById('consumption').value = '';
    document.getElementById('spandex').value = '';
    document.getElementById('yarnPrice').value = '';
    document.getElementById('spandexPrice').value = '';
    document.getElementById('knittingPrice').value = '';
    document.getElementById('dyeingPrice').value = '';
    document.getElementById('chestPrintPrice').value = '';
    document.getElementById('alloverPrintPrice').value = '';
    document.getElementById('accessoriesPrice').value = '';
    document.getElementById('costOfMaking').value = '';
    document.getElementById('commercialCharges').value = '';
    document.getElementById('handlingCharge').value = '';
   


    // Clear the result
    document.getElementById('output7').innerText = '';
}


//costing end

//yarn count start

// --- Yarn Count Calculator Logic (from previous response) ---

document.addEventListener("DOMContentLoaded", function () {
    initializeYarnCountCalculator();
});

const calculateYarnCount = (gsm, fabricType) => {
    const multipliers = {
        fleece: 7200,
        sj: 4320,
        terry: 6240,
        interlock: 7200,
        pique: 5200,
        lacost: 5500,
        "lycra-fleece": 7200,
        "lycra-sj": 4320,
        "lycra-terry": 6240,
        "lycra-interlock": 7200,
        "lycra-pique": 5200,
        "lycra-lacost": 5200,
        "rib-1x1": 6000,
        "rib-2x1": 6250,
        "lycra-rib-1x1": 6000,
        "lycra-rib-2x1": 6250,
    };

    const multiplier = multipliers[fabricType] || 4320; // Default to sj multiplier if type not found
    const adjustedGsm = fabricType.includes("lycra") && !fabricType.includes("rib") ? gsm - 50 : gsm;

    if (adjustedGsm <= 0) {
        return "Invalid GSM for selected fabric type";
    }

    return (multiplier / adjustedGsm).toFixed(2);
};

function initializeYarnCountCalculator() {
    const calculateButton = document.getElementById("calculate-yarn-count-btn");
    const fabricTypeSelect = document.getElementById("fabric-type");
    const gsmInput = document.getElementById("yarn-gsm");
    const resultDisplay = document.getElementById("yarn-count-result");

    // Only proceed if all elements are found (they should be if loaded correctly)
    if (calculateButton && fabricTypeSelect && gsmInput && resultDisplay) {
        calculateButton.addEventListener("click", () => {
            const fabricType = fabricTypeSelect.value;
            const gsm = parseFloat(gsmInput.value);

            if (isNaN(gsm) || gsm <= 0) {
                resultDisplay.textContent = "Please enter a valid GSM.";
                resultDisplay.style.color = "red";
                return;
            }

            if (!fabricType) {
                resultDisplay.textContent = "Please select a fabric type.";
                resultDisplay.style.color = "red";
                return;
            }

            const result = calculateYarnCount(gsm, fabricType);
            resultDisplay.textContent = result;
            resultDisplay.style.color = "#007bff";
        });

        // Optional: Clear error message when inputs change
        fabricTypeSelect.addEventListener('change', () => {
            resultDisplay.textContent = "Select fabric type and enter GSM";
            resultDisplay.style.color = "#007bff";
        });
        gsmInput.addEventListener('input', () => {
            resultDisplay.textContent = "Select fabric type and enter GSM";
            resultDisplay.style.color = "#007bff";
        });

    } else {
        console.warn("Yarn Count Calculator elements not found in the DOM for initialization.");
    }
}


//yarn count end


//cm2 end
function formatDate(date) {
  if (!(date instanceof Date) || isNaN(date)) return '';
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${d}/${m}/${y}`;
}

function generateTNA() {
  const orderDateInput = document.getElementById("orderConfirmDate").value;
  const shipDateInput = document.getElementById("shipmentDate").value;
  const qty = parseInt(document.getElementById("orderQty").value);

  const orderDate = new Date(orderDateInput);
  const shipDate = new Date(shipDateInput);

  if (!orderDateInput || !shipDateInput || isNaN(qty)) {
    alert("Please fill all fields correctly.");
    return;
  }

  const addDays = (date, days) => {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return formatDate(d);
  };

  // Determine production offset based on quantity
  let productionOffset;
  if (qty > 50000) productionOffset = 30;
  else if (qty > 20000) productionOffset = 20;
  else if (qty > 10000) productionOffset = 15;
  else productionOffset = 10;

  // Calculate production start and other dependent dates
  const productionStartDate = new Date(shipDate);
  productionStartDate.setDate(productionStartDate.getDate() - productionOffset);

const fitSampleSubmissionDate = new Date(productionStartDate);
  fitSampleSubmissionDate.setDate(fitSampleSubmissionDate.getDate() - 40);

const fitSampleApprovalDate = new Date(productionStartDate);
  fitSampleApprovalDate.setDate(fitSampleApprovalDate.getDate() - 30);


 const labDipSubmissionDate = new Date(productionStartDate);
  labDipSubmissionDate.setDate(labDipSubmissionDate.getDate() - 45);

 const labDipApprovalDate = new Date(productionStartDate);
  labDipApprovalDate.setDate(labDipApprovalDate.getDate() - 35);

  const ppSampleSubmissionDate = new Date(productionStartDate);
  ppSampleSubmissionDate.setDate(ppSampleSubmissionDate.getDate() - 25);

  const ppSampleApprovalDate = new Date(productionStartDate);
  ppSampleApprovalDate.setDate(ppSampleApprovalDate.getDate() - 15);

  const fabricInHouseDate = new Date(productionStartDate);
  fabricInHouseDate.setDate(fabricInHouseDate.getDate() - 10);

  const trimsInHouseDate = new Date(productionStartDate);
  trimsInHouseDate.setDate(trimsInHouseDate.getDate() - 7);

  // Display dates in the table
  document.getElementById("fabricBooking").textContent = addDays(orderDate, 3);
  document.getElementById("trimsBooking").textContent = addDays(orderDate, 3);
  document.getElementById("fitSampleSubmission").textContent = formatDate(fitSampleSubmissionDate);
  document.getElementById("fitSampleApproval").textContent = formatDate(fitSampleApprovalDate);
  document.getElementById("labDipSubmission").textContent = formatDate(labDipSubmissionDate);
  document.getElementById("labDipApproval").textContent = formatDate(labDipApprovalDate);
  document.getElementById("ppSampleSubmission").textContent = formatDate(ppSampleSubmissionDate);
  document.getElementById("ppSampleApproval").textContent = formatDate(ppSampleApprovalDate);
  document.getElementById("fabricInHouse").textContent = formatDate(fabricInHouseDate);
  document.getElementById("trimsInHouse").textContent = formatDate(trimsInHouseDate);
  document.getElementById("productionStart").textContent = formatDate(productionStartDate);
  document.getElementById("shipmentDateDisplay").textContent = formatDate(shipDate);
}

function downloadPDF() {
  const element = document.getElementById("tnaSection");

  // Scroll to top to prevent blank first page
  window.scrollTo(0, 0);

  // Temporarily adjust styles to prevent blank page in PDF
  const main = document.querySelector("main");
  const originalMarginTop = main.style.marginTop;
  const originalPaddingTop = main.style.paddingTop;

  main.style.marginTop = "0px";
  main.style.paddingTop = "10px";

  // Hide all elements with class="no-print"
  const elementsToHide = document.querySelectorAll('.no-print');
  elementsToHide.forEach(el => el.style.display = 'none');

  const opt = {
    margin: [0.2, 0.2, 0.2, 0.2],
    filename: 'TNA-Calendar.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      scrollY: 0,
      windowWidth: document.body.scrollWidth,
      windowHeight: document.body.scrollHeight
    },
    jsPDF: {
      unit: 'in',
      format: 'a4',
      orientation: 'portrait'
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  html2pdf().set(opt).from(element).save().then(() => {
    // Restore visibility and styles after PDF generation
    elementsToHide.forEach(el => el.style.display = '');
    main.style.marginTop = originalMarginTop;
    main.style.paddingTop = originalPaddingTop;
  });
}

function clearAll() {
  document.getElementById("orderConfirmDate").value = "";
  document.getElementById("shipmentDate").value = "";
  document.getElementById("orderQty").value = "";

  const fields = [
    "fabricBooking", "trimsBooking", "fitSampleSubmission", "fitSampleApproval",
    "labDipSubmission", "labDipApproval", "ppSampleSubmission", "ppSampleApproval",
    "fabricInHouse", "trimsInHouse", "productionStart", "shipmentDateDisplay"
  ];
  fields.forEach(id => document.getElementById(id).textContent = "");
}