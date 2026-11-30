console.log("File script.js berhasil dijalankan!");

const namaLengkap = "Neng Siti Nurparidah";
const tagline = "Mahasiswa Pendidikan Ilmu Komputer";
const pesanSambutan = "Hallo, saya " + namaLengkap + ", mahasiswa " + tagline + ". Selamat datang di portofolio interaktif saya!";

const namaSaya = document.getElementById("namaSaya");
const taglineSaya = document.getElementById("taglineSaya");
const teksSambutan = document.getElementById("teksSambutan");

if (namaSaya) namaSaya.textContent = namaLengkap;
if (taglineSaya) taglineSaya.textContent = tagline;
if (teksSambutan) teksSambutan.textContent = pesanSambutan;

const navLinks = document.querySelectorAll("nav a[href^='#'], .footer-container a[href^='#']");
navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

const navUl = document.querySelector("header nav ul");
if (navUl) {
    const themeLi = document.createElement("li");
    const themeBtn = document.createElement("button");
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i> Tema';
    themeBtn.style.padding = "8px 14px";
    themeBtn.style.cursor = "pointer";
    themeBtn.style.borderRadius = "8px";
    themeBtn.style.border = "1px solid #D8BFC4";
    themeBtn.style.backgroundColor = "#6D2638";
    themeBtn.style.color = "white";
    themeBtn.style.fontWeight = "600";
    themeBtn.style.fontSize = "14px";
    themeBtn.style.display = "inline-flex";
    themeBtn.style.alignItems = "center";
    themeBtn.style.gap = "6px";
    themeBtn.style.lineHeight = "1";
    themeBtn.addEventListener("click", function() {
        document.body.classList.toggle("dark-theme");
        if (document.body.classList.contains("dark-theme")){
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i> Terang';
            themeBtn.style.backgroundColor = "#8FAFC4";
            themeBtn.style.color = "#30282A";
        }else{
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i> Tema';
            themeBtn.style.backgroundColor = "#6D2638";
            themeBtn.style.color = "white";
        }
    });
    themeLi.appendChild(themeBtn);
    navUl.appendChild(themeLi);
}
const foto = document.querySelector("#tentang img");
if (foto){
    foto.addEventListener("mouseover", function() {
        foto.style.transform = "scale(1.05)";
    });
    foto.addEventListener("mouseout", function() {
        foto.style.transform = "scale(1)";
    });
}
const imagesToZoom = document.querySelectorAll(".proyek-img-wrapper img, #tentang img");
imagesToZoom.forEach(img =>{
    img.style.cursor = "pointer";
    img.addEventListener("click", function(){
        const modal = document.createElement("div");
        modal.style.position = "fixed";
        modal.style.top = "0";
        modal.style.left = "0";
        modal.style.width = "100%";
        modal.style.height = "100%";
        modal.style.backgroundColor = "rgba(0, 0, 0, 0.85)";
        modal.style.display = "flex";
        modal.style.justifyContent = "center";
        modal.style.alignItems = "center";
        modal.style.zIndex = "1000";
        modal.style.cursor = "pointer";
        const bigImg = document.createElement("img");
        bigImg.src = this.src;
        bigImg.style.maxWidth = "85%";
        bigImg.style.maxHeight = "85%";
        bigImg.style.borderRadius = "8px";
        bigImg.style.boxShadow = "0 0 20px rgba(255,255,255,0.2)";

        modal.appendChild(bigImg);
        document.body.appendChild(modal);

        modal.addEventListener("click", function(){
            document.body.removeChild(modal);
        });
    });
});
const form = document.querySelector("#kontak form");
if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const pesan = document.getElementById("pesan").value.trim();
        if (nama === "" || email === "" || pesan === ""){
            alert("Harap lengkapi Nama, Email, dan Pesan kamu.");
        }else{
            alert("Terima kasih, " + nama + "! Pesan kamu berhasil dikirim.");
            form.reset();
        }
    });
}
const localVideoButtons = document.querySelectorAll(".btn-local-video");
localVideoButtons.forEach(button => {
    button.addEventListener("click", function(e) {
        e.preventDefault();
        const videoSrc = this.getAttribute("href");
        const modal = document.createElement("div");
        modal.style.position = "fixed";
        modal.style.top = "0";
        modal.style.left = "0";
        modal.style.width = "100%";
        modal.style.height = "100%";
        modal.style.backgroundColor = "rgba(0, 0, 0, 0.85)";
        modal.style.display = "flex";
        modal.style.justifyContent = "center";
        modal.style.alignItems = "center";
        modal.style.zIndex = "1000";
        modal.style.cursor = "pointer";
        const videoElem = document.createElement("video");
        videoElem.src = videoSrc;
        videoElem.controls = true;
        videoElem.autoplay = true;
        videoElem.style.maxWidth = "85%";
        videoElem.style.maxHeight = "85%";
        videoElem.style.borderRadius = "8px";
        videoElem.style.boxShadow = "0 0 20px rgba(255,255,255,0.2)";

        modal.appendChild(videoElem);
        document.body.appendChild(modal);

        modal.addEventListener("click", function(event){
            if (event.target === modal){
                document.body.removeChild(modal);
            }
        });
    });
});