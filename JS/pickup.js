import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    collection,
    addDoc,
    serverTimestamp,
    getDocs,
    query,
    where
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const form = document.getElementById("pickupForm");

async function getAvailablePickupDate() {

    const today = new Date();

    for (let i = 1; i <= 30; i++) {

        let date = new Date(today);
        date.setDate(today.getDate() + i);

        // Skip Sunday
        if (date.getDay() === 0) continue;

        const dateString = date.toISOString().split("T")[0];

        const q = query(
            collection(db, "pickups"),
            where("pickupDate", "==", dateString)
        );

        const snapshot = await getDocs(q);

        if (snapshot.size < 10) {

            return dateString;

        }
    }

    return null;
}

onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        try {

                const pickupDate = await getAvailablePickupDate();

                if (!pickupDate) {
                  alert("No pickup slots available.");
                    return;
}

            await addDoc(collection(db, "pickups"), {

                userId: user.uid,
                customerName: document.getElementById("customerName").value,
                fabric: document.getElementById("fabricSelect").value,
                weight: Number(document.getElementById("weight").value),
                address: document.getElementById("address").value,
                notes: document.getElementById("notes").value,

                status: "Pending",
                createdAt: serverTimestamp(),
                pickupDate:pickupDate

            });

           document.getElementById("popupMessage").innerHTML = `
             Your pickup request has been received successfully.<br><br
             strong>Pickup Date:</strong> ${pickupDate}<br><br>
             Our pickup executive will contact you before arriving.
            `;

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