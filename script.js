// =========================
// ELEMENTLER
// =========================

const welcome = document.getElementById("welcome");
const cards = document.getElementById("cards");
const viewer = document.getElementById("viewer");
const finalPage = document.getElementById("final");
const ending = document.getElementById("ending");

const startBtn = document.getElementById("startBtn");
const closeBtn = document.getElementById("closeBtn");
const continueBtn = document.getElementById("continueBtn");

const photo = document.getElementById("photo");

const cardList = document.querySelectorAll(".card");

const hearts = document.getElementById("hearts");
const stars = document.getElementById("stars");

// =========================
// DEĞİŞKENLER
// =========================

let current = 0;

// =========================
// BAŞLAT
// =========================

startBtn.onclick = () => {

    welcome.classList.add("hidden");

    cards.classList.remove("hidden");

}

// =========================
// KARTLARI AYARLA
// =========================

cardList.forEach((card,index)=>{

    if(index!==0){

        card.style.opacity=".35";

        card.style.pointerEvents="none";

    }

    card.onclick=()=>{

        if(index!==current) return;

        photo.src=card.dataset.image;

        viewer.classList.remove("hidden");

    }

});

// =========================
// DEVAM ET
// =========================

closeBtn.onclick=()=>{

    viewer.classList.add("hidden");

    cardList[current].style.opacity=".4";

    cardList[current].style.transform="scale(.95)";

    cardList[current].style.pointerEvents="none";

    current++;

    if(current<cardList.length){

        cardList[current].style.pointerEvents="auto";

        cardList[current].style.opacity="1";

    }

    else{

        setTimeout(()=>{

            cards.classList.add("hidden");

            finalPage.classList.remove("hidden");

        },400);

    }

}

// =========================
// FİNAL
// =========================

continueBtn.onclick=()=>{

    finalPage.classList.add("hidden");

    ending.classList.remove("hidden");

}

// =========================
// KALP
// =========================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heartFloat";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(15+Math.random()*30)+"px";

    heart.style.animationDuration=(5+Math.random()*4)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,250);

// =========================
// YILDIZ
// =========================

function createStar(){

    const star=document.createElement("div");

    star.className="star";

    star.innerHTML="✦";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.fontSize=(6+Math.random()*8)+"px";

    stars.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },3000);

}

setInterval(createStar,300);

// =========================
// FOTOĞRAF ZOOM
// =========================

photo.onload=()=>{

    photo.animate(

        [

            {

                transform:"scale(.8)",

                opacity:0

            },

            {

                transform:"scale(1)",

                opacity:1

            }

        ],

        {

            duration:500,

            easing:"ease"

        }

    );

}

// =========================
// ENDING EFEKTİ
// =========================

ending.addEventListener("mousemove",(e)=>{

    const imgs=document.querySelectorAll(".collage img");

    imgs.forEach(img=>{

        const x=(window.innerWidth/2-e.clientX)/80;

        const y=(window.innerHeight/2-e.clientY)/80;

        img.style.transform=`translate(${x}px,${y}px)`;

    });

});
