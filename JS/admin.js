import { auth } from "./firebase.js";
import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    if (user.email !== "bhanupoojitha00@gmail.com") {
        alert("Access Denied!");
        window.location.href = "home.html";
    }

});

import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const pickupList = document.getElementById("pickupList");

async function loadPickups() {

    pickupList.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "pickups"));

    querySnapshot.forEach((pickupDoc) => {

        const pickup = pickupDoc.data();

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${pickup.customerName}</h3>
            <p><strong>Fabric:</strong> ${pickup.fabric}</p>
            <p><strong>Weight:</strong> ${pickup.weight} kg</p>
            <p><strong>Address:</strong> ${pickup.address}</p>
            <p><strong>Status:</strong> ${pickup.status}</p>

            ${
                pickup.status === "Pending"
                ? `<button onclick="completePickup('${pickupDoc.id}','${pickup.userId}',${pickup.weight})">
                        Complete Pickup
                   </button>`
                : `<button disabled>Completed</button>`
            }
        `;

        pickupList.appendChild(card);
    });

}

window.completePickup = async function (pickupId, userId, weight) {

    // Update pickup status
    await updateDoc(doc(db, "pickups", pickupId), {
        status: "Completed"
    });

    // Get user data
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {

        const user = userSnap.data();

        const totalClothes = (user.clothesSubmitted || 0) + weight;
        const totalPickups = (user.completedPickups || 0) + 1;

        const rewards = Math.floor(totalClothes / 5) * 100;

        await updateDoc(userRef, {
            clothesSubmitted: totalClothes,
            completedPickups: totalPickups,
            rewards: rewards
        });

    }

    alert("Pickup marked as Completed!");

    loadPickups();
};

loadPickups();