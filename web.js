var productprice = +prompt("Enter product price")
var country = prompt("Enter your country").toLowerCase()
var city = prompt("Enter your city").toLowerCase()
var dis = prompt("Enter discount voucher")
var taxStatus = prompt("Enter filer or non filer")

function checkout(productprice, dis, country, city, taxStatus) {

    var shippingcharges = 0
    var discountAmount = productprice
    var tax = 0

    // Discount
    if (dis === "kw20") {
        discountAmount = productprice - (productprice * 40 / 100)
    }

    // Shipping
    if (country === "pakistan" && city === "karachi") {
        shippingcharges = 100
    } else {
        alert("Write correct city or country")
        return;
    }

    // Tax
    if (taxStatus === "filer") {
        tax = discountAmount * 15 / 100
    } else {
        tax = discountAmount * 30 / 100
    }

    var total = discountAmount + shippingcharges + tax
    return total
}

var total = checkout(productprice, dis, country, city, taxStatus)
console.log("Total Amount:", total)