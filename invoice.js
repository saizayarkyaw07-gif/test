let basket = [];
let activeEdit = -1;
const savedBasket =
    JSON.parse(localStorage.getItem("invoiceData"));

if (savedBasket) {
    basket = savedBasket;
}

function processItem() {
    const name = document.getElementById('pName').value;
    const qty = parseFloat(document.getElementById('pQty').value);
    const price = parseFloat(document.getElementById('pPrice').value);

    if (!name || isNaN(qty) || isNaN(price)) return alert("Please fill all the information!!");

    // Customer Info & DateTime Update
    document.getElementById('vName').innerText = document.getElementById('inName').value || '---';
    document.getElementById('vAddr').innerText = document.getElementById('inAddr').value || '---';
    document.getElementById('vPhone').innerText = document.getElementById('inPhone').value || '---';

    // Date နဲ့ Time ကို ယူပေးတဲ့အပိုင်း
    const now = new Date();
    document.getElementById('vDate').innerText = now.toLocaleDateString(); // ဥပမာ - 5/23/2026
    document.getElementById('vTime').innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); // ဥပမာ - 11:18 PM

    const entry = { name, qty, price, sum: qty * price };

    if (activeEdit === -1) {
        basket.push(entry);
    } else {
        basket[activeEdit] = entry;
        activeEdit = -1;
        document.getElementById('addBtn').innerText = "Add To Invoice";
        document.getElementById('addBtn').style.background = "var(--primary-green)";
    }

    clearInputs();
    refreshTable();
}

function refreshTable() {
    const tbody = document.getElementById('itemBody');
    tbody.innerHTML = "";
    let totalSum = 0;

    basket.forEach((item, i) => {
        totalSum += item.sum;
        tbody.innerHTML += `
                <tr class="row-item">
                    <td class="del-btn" onclick="removeEntry(${i})">×</td>
                    <td class="clickable-cell" onclick="editEntry(${i})">${i + 1}</td>
                    <td class="clickable-cell" onclick="editEntry(${i})" style="text-align:left;">${item.name}</td>
                    <td class="clickable-cell" onclick="editEntry(${i})">${item.qty}</td>
                    <td class="clickable-cell" onclick="editEntry(${i})">${item.price.toLocaleString()}</td>
                    <td class="clickable-cell" onclick="editEntry(${i})">${item.sum.toLocaleString()}</td>
                </tr>
          `  ;
    });
    if (basket.length > 0) {
        document.getElementById('tableFooter').style.display = "table-footer-group";
        document.getElementById('finalTotal').innerText = totalSum.toLocaleString() + ".00";
    } else {
        document.getElementById('tableFooter').style.display = "none";
    }
    localStorage.setItem(
        "invoiceData",
        JSON.stringify(basket)
    );
}

function editEntry(i) {
    const item = basket[i];
    document.getElementById('pName').value = item.name;
    document.getElementById('pQty').value = item.qty;
    document.getElementById('pPrice').value = item.price;
    activeEdit = i;
    document.getElementById('addBtn').innerText = "Update Item #" + (i + 1);
    document.getElementById('addBtn').style.background = "#fb8c00";
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function removeEntry(i) {
    if (confirm("Are you sure want to delete this?")) {
        basket.splice(i, 1);
        if (activeEdit === i) activeEdit = -1;
        refreshTable();
    }
}

function clearInputs() {
    document.getElementById('pName').value = "";
    document.getElementById('pQty').value = "";
    document.getElementById('pPrice').value = "";
}

function resetForm() {
    if (confirm("Do you want to reset?")) {
        basket = [];
        localStorage.removeItem("invoiceData");
        document.getElementById('inName').value = "";
        document.getElementById('inAddr').value = "";
        document.getElementById('inPhone').value = "";
        document.getElementById('vName').innerText = "---";
        document.getElementById('vAddr').innerText = "---";
        document.getElementById('vPhone').innerText = "---";
        document.getElementById('vDate').innerText = "---";
        document.getElementById('vTime').innerText = "---";
        refreshTable();
    }
}