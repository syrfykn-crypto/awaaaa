// Kumpulan kata-kata romantis LDR
const kataKata = [
    "Jarak hanya angka, hati kita tetap dekat 💞",
    "Walau ribuan kilometer memisahkan, cintaku tetap utuh untukmu 💖",
    "Setiap bintang yang kulihat malam ini mengingatkanku padamu 🌌",
    "Rindu ini hanya bisa terobati saat kita bertemu lagi 💕",
    "Cintaku melintasi waktu dan jarak, untukmu selalu ❤️"
];

// Puisi romantis
const puisiRomantis = `
Di balik jarak yang memanjang<br>
Namamu berbisik di setiap detak jantung<br>
Rindu menari di antara bintang<br>
Hanya untukmu, kasih yang kurindukan
`;

document.getElementById("kataRomantis").innerHTML =
    kataKata[Math.floor(Math.random()*kataKata.length)];
document.getElementById("puisi").innerHTML = puisiRomantis;

function updateName(){
    const name = document.getElementById("nameInput").value;
    if(name.trim() !== ""){
        document.getElementById("pacarName").innerText = name;
    }
}
