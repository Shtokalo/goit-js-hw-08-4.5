// const keys = ["a", "s", "d", "f", "g", "h", "j", "k", "l", "q"];
// let currentKeyIndex = 0;

// const keyElement = document.getElementById("key");
// const newGameBtn = document.getElementById("new-game");

// function setNewKey() {
//     currentKeyIndex = Math.floor(Math.random() * keys.length);
//     keyElement.textContent = keys[currentKeyIndex];
// }

// setNewKey();

// document.addEventListener("keydown", function (event) {
//     const pressed = event.key.toLowerCase();

//     if (pressed === keys[currentKeyIndex]) {
//         PNotify.success({
//             text: "Правильно!",
//             delay: 800,
//         });
//         setNewKey();
//     } else {
//         PNotify.error({
//             text: `Невірно! Ти натиснув "${pressed}", а треба "${keys[currentKeyIndex]}"`,
//             delay: 1200,
//         });
//     }
// });

// newGameBtn.addEventListener("click", function () {
//     setNewKey();
//     PNotify.info({
//         text: "Гру перезапущено!",
//         delay: 1000,
//     });
// });
