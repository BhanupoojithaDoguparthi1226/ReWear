import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const historyList = document.getElementById("historyList");

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    historyList.innerHTML = "<p>Loading...</p>";

    const q = query(
        collection(db, "pickups"),
        where("userId", "==", user.uid)
    );

    const querySnapshot = await getDocs(q);

    historyList.innerHTML = "";

    if (querySnapshot.empty) {
        historyList.innerHTML = "<h3>No pickup requests found.</h3>";
        return;
    }

    querySnapshot.forEach((doc) => {

        const pickup = doc.data();

        const card = document.createElement("div");
        card.className = "card";

        const statusClass =
            pickup.status === "Completed"
                ? "completed"
                : "pending";

        card.innerHTML = `
            <h3>${pickup.customerName}</h3>

            <p><strong>Fabric:</strong> ${pickup.fabric}</p>

            <p><strong>Weight:</strong> ${pickup.weight} kg</p>

            <p><strong>Address:</strong> ${pickup.address}</p>

            <p><strong>Status:</strong>
                <span class="${statusClass}">
                    ${pickup.status}
                </span>
            </p>

            <p><strong>Date:</strong>
                ${pickup.date || "Not Available"}
            </p>
        `;

        historyList.appendChild(card);

    });

});