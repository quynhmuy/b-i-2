var arr = [];

function save() {

    var a = {
        name: document.getElementById("name").value,
        id: document.getElementById("id").value,
        prname: document.getElementById("prname").value,
        qty: parseFloat(document.getElementById("qty").value),
        price: parseFloat(document.getElementById("price").value)
    };

    arr.push(a);

    alert("Đã lưu dữ liệu!");
}

function show() {

    var html = "";

    for (var i = 0; i < arr.length; i++) {

        var amount = arr[i].qty * arr[i].price;
        var discount = amount * 0.15;   
        var total = amount - discount;

        html += "<tr>";
        html += "<td>" + (i + 1) + "</td>";
        html += "<td>" + arr[i].name + "</td>";
        html += "<td>" + arr[i].id + "</td>";
        html += "<td>" + arr[i].prname + "</td>";
        html += "<td>" + arr[i].qty + "</td>";
        html += "<td>" + arr[i].price + "</td>";
        html += "<td>" + discount.toFixed(1) + "</td>";
        html += "<td>" + amount + "</td>";
        html += "<td>" + total.toFixed(1) + "</td>";
        html += "</tr>";
    }

    document.getElementById("tbl").innerHTML = html;
}

function resetForm() {

    document.getElementById("name").value = "";
    document.getElementById("id").value = "";
    document.getElementById("prname").value = "";
    document.getElementById("qty").value = "";
    document.getElementById("price").value = "";
}