// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB3w1F3MqXdxVCa9uNrIGWkBbrjMx9-wi0",
  authDomain: "client-weba.firebaseapp.com",
  databaseURL: "https://client-weba-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "client-weba",
  storageBucket: "client-weba.firebasestorage.app",
  messagingSenderId: "931248680187",
  appId: "1:931248680187:web:d83c9eefce02ec79d8d45e",
  measurementId: "G-DFHZ9BEBC1"
};

// ✅ Initialize Firebase only once
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

var auth = firebase.auth();
var database = firebase.database();

console.log("✅ Firebase Connected Successfully!");

// 🛒 Add to Cart Function
function addInCart(btn) {
  var card = btn.closest(".card");
  var title = card.querySelector(".card-title").innerText;
  var desc = card.querySelector(".card-text").innerText;

  var product_obj = {
    prodTitle: title,
    productDesc: desc
  };

  console.log("Adding to database:", product_obj);

  firebase.database().ref("cart/").push(product_obj)
    .then(() => {
      alert("✅ Product added successfully!");
      console.log("Product saved in database!");
    })
    .catch((error) => {
      console.error("❌ Error:", error);
      alert("Error adding product. Check console!");
    });
}

// 🔐 LOGIN FUNCTION (ES5)
function login() {
  var email = document.getElementById("email").value.trim();
  var password = document.getElementById("password").value.trim();

  auth.signInWithEmailAndPassword(email, password)
    .then(function(userCredential) {
      var user = userCredential.user;
      database.ref("users/" + user.uid).update({
        lastLogin: new Date().toLocaleString()
      });

      alert("✅ Login successful!");
      window.location.href = "index.html"; // Redirect
    })
    .catch(function(error) {
      alert("❌ Error: " + error.message);
      console.error(error);
    });
}
