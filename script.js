let kesempatan = 1;

const wanitaList = [

    // ASIA
    {
        negara: "Indonesia 🇮🇩",
        foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
    },

    {
        negara: "Jepang 🇯🇵",
        foto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2"
    },

    {
        negara: "Korea Selatan 🇰🇷",
        foto: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
    },

    {
        negara: "Thailand 🇹🇭",
        foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
    },

    {
        negara: "China 🇨🇳",
        foto: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
    },

    {
        negara: "India 🇮🇳",
        foto: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df"
    },

    {
        negara: "Malaysia 🇲🇾",
        foto: "https://images.unsplash.com/photo-1494790108755-2616b612b786"
    },

    {
        negara: "Singapura 🇸🇬",
        foto: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
    },

    {
        negara: "Vietnam 🇻🇳",
        foto: "https://images.unsplash.com/photo-1517365830460-955ce3ccd263"
    },

    // EROPA
    {
        negara: "Prancis 🇫🇷",
        foto: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
    },

    {
        negara: "Italia 🇮🇹",
        foto: "https://images.unsplash.com/photo-1504593811423-6dd665756598"
    },

    {
        negara: "Jerman 🇩🇪",
        foto: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
    },

    {
        negara: "Turki 🇹🇷",
        foto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80"
    },

    {
        negara: "Inggris 🇬🇧",
        foto: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
    },

    {
        negara: "Rusia 🇷🇺",
        foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
    },

    // AMERIKA
    {
        negara: "Amerika Serikat 🇺🇸",
        foto: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
    },

    {
        negara: "Kanada 🇨🇦",
        foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
    },

    {
        negara: "Brazil 🇧🇷",
        foto: "https://images.unsplash.com/photo-1494790108755-2616b612b786"
    },

    {
        negara: "Argentina 🇦🇷",
        foto: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
    },

    // AFRIKA
    {
        negara: "Mesir 🇪🇬",
        foto: "https://images.unsplash.com/photo-1517365830460-955ce3ccd263"
    },

    {
        negara: "Afrika Selatan 🇿🇦",
        foto: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df"
    },

    // OSEANIA
    {
        negara: "Australia 🇦🇺",
        foto: "https://images.unsplash.com/photo-1504593811423-6dd665756598"
    },

    {
        negara: "Selandia Baru 🇳🇿",
        foto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2"
    }

];

/* MENUNGGU HTML SIAP */
window.onload = function () {

    document
    .getElementById('hitung')
    .addEventListener('click', hitungWanita);

};

function hitungWanita() {

    const nama =
    document.getElementById('nama').value.trim();

    if (nama === "") {

        alert("Silakan isi nama terlebih dahulu!");

        return;
    }

    if (kesempatan > 0) {

        const hasil =
        document.getElementById('hasil');

        hasil.innerHTML = `
        <div class="loading">
            Meramal wanita masa depan Anda... 🔍
        </div>
        `;

        setTimeout(() => {

            const random =
            wanitaList[Math.floor(Math.random() * wanitaList.length)];

            hasil.innerHTML = `
                <p style="
                margin-top:20px;
                font-size:18px;
                line-height:1.6;
                color:#333;
                ">
                    Halo <b>${nama}</b> 👋
                    <br><br>

                    Wanita masa depan Anda berasal dari
                    <b>${random.negara}</b> Selamat!✨
                </p>

                <img
                src="${random.foto}"
                style="
                width:240px;
                height:300px;
                object-fit:cover;
                border-radius:20px;
                margin-top:15px;
                border:4px solid #6c5ce7;
                box-shadow:0 10px 20px rgba(0,0,0,0.25);
                ">
            `;

        }, 2500);

        kesempatan--;

        document.getElementById('hitung').disabled = true;

        document.getElementById('hitung').style.background = '#ccc';

        document.getElementById('hitung').style.cursor = 'not-allowed';

    } else {

        alert('Kesempatan Anda telah habis!');

    }
}

const tombol = document.getElementById("hitung");

tombol.addEventListener("click", () => {

    // Mengaktifkan scroll
    document.body.classList.add("scrollAktif");

});