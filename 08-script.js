
/*increase in cart items function*/
let cartCount = 0;
function addToCart() {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;
    alert("Item added!😊");
}

/*function for sending a message of order placine or fill details*/
function placeOrder() {
    const name = document.getElementById("name").value;
    const contact = document.getElementById("contact").value;
    const address = document.getElementById("address").value;

    if (name === "" || contact === "" || address === "") {
        alert("Please fill all details!!!!");
        return;
    }
    alert("🌷 Your order is placed! 🌷");
    document.getElementById("name").value = "";
    document.getElementById("contact").value = "";
    document.getElementById("address").value = "";
    document.getElementById("total-items").innerText = 0;
}

/*function for sending an inquiry and recieve a message of message sent*/
const contactForm = document.getElementById('bakeryForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('🌷 Thank you! Your message has been sent. Tulip Bakery will contact you soon! 🌷');
        contactForm.reset();
    });
}

