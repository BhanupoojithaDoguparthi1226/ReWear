import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Input fields
const name = document.getElementById("name");
const email = document.getElementById("email");
const gender = document.getElementById("gender");
const mobile = document.getElementById("mobile");
const address = document.getElementById("address");

// Rewards
const rewards = document.getElementById("rewards");
const clothes = document.getElementById("clothes");
const pickups = document.getElementById("pickups");

// Button
const editBtn = document.getElementById("editBtn");

// Check if user is logged in
onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {

        const data = docSnap.data();

        name.value = data.fullName || "";
        email.value = data.email || "";
        gender.value = data.gender || "";
        mobile.value = data.mobile || "";
        address.value = data.address || "";

        rewards.innerText = "₹" + (data.rewards || 0);
        clothes.innerText = (data.clothesSubmitted || 0) + " kg";
        pickups.innerText = data.completedPickups || 0;
    }
});

// Edit / Save Profile
window.editProfile = async function () {

    if (editBtn.innerText === "Edit Profile") {

        name.disabled = false;
        gender.disabled = false;
        mobile.disabled = false;
        address.disabled = false;

        // Email should not be editable
        email.disabled = true;

        editBtn.innerText = "Save Changes";

    } else {

        const user = auth.currentUser;

        await updateDoc(doc(db, "users", user.uid), {
            fullName: name.value,
            gender: gender.value,
            mobile: mobile.value,
            address: address.value
        });

        name.disabled = true;
        gender.disabled = true;
        mobile.disabled = true;
        address.disabled = true;

        editBtn.innerText = "Edit Profile";

        alert("Profile updated successfully!");
    }
};