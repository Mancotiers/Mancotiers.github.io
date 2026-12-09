// ===============================
// SURPRISE WEBSITE
// ===============================

const welcome = document.getElementById("welcome");
const cards = document.getElementById("cards");
const viewer = document.getElementById("viewer");
const photo = document.getElementById("photo");
const closeBtn = document.getElementById("closeBtn");
const finalPage = document.getElementById("final");
const startBtn = document.getElementById("startBtn");

const cardList = document.querySelectorAll(".card");

let openedCards = 0;

// Açılış butonu
startBtn.addEventListener("click", () => {

welcome.style.display = "none";

cards.classList.remove("hidden");

});

// Kartlara tıklayınca

cardList.forEach(card=>{

card.addEventListener("click",()=>{

photo.src = card.dataset.image;

viewer.classList.remove("hidden");

card.style.pointerEvents="none";

openedCards++;

});

});

// Fotoğrafı kapat

closeBtn.addEventListener("click",()=>{

viewer.classList.add("hidden");

if(openedCards===5){

cards.style.display="none";

finalPage.classList.remove("hidden");

createHearts();

}

});

// ===========================
// HEART ANIMATION
// ===========================

function createHearts(){

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heartFloat";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*30)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

document.getElementById("hearts").appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

},250);

}
// ===============================
// KARTLARI SIRAYLA AÇTIR
// ===============================

let currentCard = 0;

cardList.forEach((card, index) => {

    if(index !== 0){
        card.style.opacity = "0.4";
        card.style.pointerEvents = "none";
    }

    card.addEventListener("click", () => {

        if(index !== currentCard) return;

        photo.src = card.dataset.image;

        viewer.classList.remove("hidden");

    });

});

closeBtn.addEventListener("click", () => {

    viewer.classList.add("hidden");

    if(currentCard < cardList.length){

        cardList[currentCard].style.opacity = "0.5";
        cardList[currentCard].style.transform = "scale(.95)";

    }

    currentCard++;

    if(currentCard < cardList.length){

        cardList[currentCard].style.pointerEvents = "auto";
        cardList[currentCard].style.opacity = "1";

    }

    if(currentCard === cardList.length){

        setTimeout(() => {

            cards.style.display = "none";
            finalPage.classList.remove("hidden");

            createHearts();

            createStars();

        },500);

    }

});


// ===============================
// YILDIZ EFEKTİ
// ===============================

function createStars(){

    setInterval(()=>{

        const star=document.createElement("div");

        star.innerHTML="✦";

        star.style.position="absolute";
        star.style.left=Math.random()*100+"vw";
        star.style.top=Math.random()*100+"vh";
        star.style.color="white";
        star.style.opacity=Math.random();
        star.style.fontSize=(8+Math.random()*10)+"px";
        star.style.animation="fade 2s";

        finalPage.appendChild(star);

        setTimeout(()=>{

            star.remove();

        },2000);

    },300);

}


// ===============================
// FİNAL TIKLAMA
// ===============================

continueBtn.addEventListener("click", () => {

    finalPage.style.display = "none";

    document.getElementById("ending").classList.remove("hidden");

});
