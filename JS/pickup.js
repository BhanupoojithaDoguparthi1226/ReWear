import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const form = document.getElementById("pickupForm");

onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        try {

            await addDoc(collection(db, "pickups"), {

                userId: user.uid,
                customerName: document.getElementById("customerName").value,
                fabric: document.getElementById("fabricSelect").value,
                weight: Number(document.getElementById("weight").value),
                address: document.getElementById("address").value,
                notes: document.getElementById("notes").value,

                status: "Pending",
                createdAt: serverTimestamp()

            });

            document.getElementById("popup").style.display = "flex";
            form.reset();

        } catch (error) {

            alert(error.message);

        }

    });

});

window.closePopup = function () {
    document.getElementById("popup").style.display = "none";
};