// function addRow() {
//   var table = document.getElementById("itemRows");
//   var row = table.insertRow();

//   // var cell1 = row.insertCell(0);
//   // var cell2 = row.insertCell(1);
//   // var cell3 = row.insertCell(2);
//   // var cell4 = row.insertCell(3);

//   // cell1.innerHTML = '<input type="text" class="item" placeholder="Item name">';
//   // cell2.innerHTML = '<input type="number" class="qty" value="1">';
//   // cell3.innerHTML = '<input type="number" class="price" value="0">';
//   // cell4.innerHTML = '<span class="lineTotal">0</span>';
// }

function calculateTotal() {
  var qtyInputs = document.getElementsByClassName("qty");
  var priceInputs = document.getElementsByClassName("price");
  var lineTotals = document.getElementsByClassName("lineTotal");
  var total = 0;

  for (var i = 0; i < qtyInputs.length; i++) {
    var qty = parseFloat(qtyInputs[i].value) || 0;
    var price = parseFloat(priceInputs[i].value) || 0;
    var line = qty * price;
    lineTotals[i].innerText = line.toFixed(2);
    total += line;
  }

  document.getElementById("totalAmount").innerText = total.toFixed(2);

  var paid = parseFloat(document.getElementById("paidAmount").value) || 0;
  var remain = paid - total;

  if (remain < 0) {
    document.getElementById("remainAmount").innerText = "Remaining: " + Math.abs(remain).toFixed(2) + " Rupees Due";
  } else {
    document.getElementById("remainAmount").innerText = "Return: " + remain.toFixed(2) + " Rupees";
  }
}