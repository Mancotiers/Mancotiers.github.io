/* ==========================
   RESET
========================== */

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

html{
    scroll-behavior:smooth;
}

body{

    font-family:'Poppins',sans-serif;

    background:#000;

    color:#fff;

    overflow:hidden;

}

/* ==========================
   BACKGROUND
========================== */

#background{

    position:fixed;

    inset:0;

    background:
    radial-gradient(circle at top,#202020,#000);

    z-index:-10;

}

#stars,
#hearts{

    position:absolute;

    inset:0;

    overflow:hidden;

}

/* ==========================
   SCREEN
========================== */

.screen{

    width:100vw;

    height:100vh;

    display:flex;

    justify-content:center;

    align-items:center;

    flex-direction:column;

}

.hidden{

    display:none;

}

/* ==========================
   GLASS
========================== */

.glass{

    width:min(90%,650px);

    padding:50px;

    border-radius:30px;

    background:rgba(255,255,255,.08);

    border:1px solid rgba(255,255,255,.15);

    backdrop-filter:blur(30px);

    box-shadow:
    0 20px 80px rgba(0,0,0,.6);

    text-align:center;

}

/* ==========================
   WELCOME
========================== */

#welcome{

    animation:fade 1s;

}

#welcome h1{

    font-size:90px;

}

#welcome h2{

    margin-top:15px;

    font-size:34px;

    font-weight:600;

}

#welcome p{

    margin-top:20px;

    color:#d8d8d8;

    font-size:18px;

    line-height:1.7;

}

#startBtn{

    margin-top:35px;

    width:240px;

    height:60px;

    border:none;

    border-radius:50px;

    background:#ff2d55;

    color:white;

    font-size:18px;

    cursor:pointer;

    transition:.35s;

}

#startBtn:hover{

    transform:scale(1.05);

    box-shadow:

    0 0 35px #ff2d55;

}

/* ==========================
   CARDS
========================== */

.title{

    margin-bottom:60px;

    font-size:45px;

}

.cardContainer{

    display:grid;

    grid-template-columns:repeat(5,180px);

    gap:25px;

}

.card{

    height:230px;

    border-radius:30px;

    display:flex;

    justify-content:center;

    align-items:center;

    background:rgba(255,255,255,.08);

    backdrop-filter:blur(25px);

    border:1px solid rgba(255,255,255,.15);

    cursor:pointer;

    transition:.35s;

    position:relative;

    overflow:hidden;

}

.card::before{

    content:"❤️";

    position:absolute;

    top:25px;

    font-size:45px;

}

.card span{

    font-size:28px;

    font-weight:600;

}

.card:hover{

    transform:

    translateY(-12px);

    background:#ff2d55;

    box-shadow:

    0 0 35px rgba(255,45,85,.5);

}

/* ==========================
   PHOTO VIEWER
========================== */

#viewer{

    position:fixed;

    inset:0;

    display:flex;

    justify-content:center;

    align-items:center;

    background:rgba(0,0,0,.95);

    backdrop-filter:blur(15px);

    z-index:999;

}

.viewerContent{

    text-align:center;

}

#photo{

    width:min(90vw,700px);

    border-radius:25px;

    box-shadow:

    0 20px 60px rgba(0,0,0,.7);

}

#closeBtn{

    margin-top:30px;

    width:220px;

    height:55px;

    border:none;

    border-radius:50px;

    background:#ff2d55;

    color:white;

    cursor:pointer;

    font-size:17px;

}

/* ==========================
   FINAL PAGE
========================== */

#final{

    position:fixed;
    inset:0;

    display:flex;
    justify-content:center;
    align-items:center;

    background:#000;

    z-index:900;

}

.finalBox{

    animation:fadeUp 1.2s ease;

}

.finalBox h1{

    font-size:50px;
    margin-bottom:25px;

}

.finalBox h2{

    margin-top:15px;
    font-size:32px;

}

.finalBox h3{

    margin-top:15px;

    color:#cccccc;

    font-weight:400;

}

.finalBox p{

    margin-top:25px;

    line-height:1.9;

    font-size:20px;

    color:#f3f3f3;

}

#continueBtn{

    margin-top:45px;

    width:240px;

    height:60px;

    border:none;

    border-radius:50px;

    background:#ff2d55;

    color:white;

    font-size:18px;

    cursor:pointer;

    transition:.35s;

}

#continueBtn:hover{

    transform:scale(1.08);

    box-shadow:0 0 40px #ff2d55;

}


/* ==========================
   ENDING
========================== */

#ending{

    position:fixed;

    inset:0;

    display:flex;

    justify-content:center;

    align-items:center;

    flex-direction:column;

    background:#000;

}

.collage{

    width:380px;

    height:380px;

    position:relative;

}

.collage img{

    width:150px;

    height:150px;

    object-fit:cover;

    border-radius:25px;

    position:absolute;

    box-shadow:0 10px 35px rgba(0,0,0,.5);

    transition:.5s;

}

/* Kalp Dizilimi */

.img1{

left:115px;
top:0;

}

.img2{

left:0;
top:110px;

}

.img3{

left:230px;
top:110px;

}

.img4{

left:60px;
top:230px;

}

.img5{

left:170px;
top:230px;

}

#ending h1{

    margin-top:60px;

    font-size:55px;

}

#ending p{

    margin-top:15px;

    color:#d7d7d7;

    font-size:22px;

}


/* ==========================
   HEARTS
========================== */

.heartFloat{

    position:absolute;

    bottom:-50px;

    animation:floatHeart linear forwards;

    opacity:.8;

}


/* ==========================
   STARS
========================== */

.star{

    position:absolute;

    color:white;

    animation:twinkle 2s infinite;

}


/* ==========================
   ANIMATIONS
========================== */

@keyframes fade{

from{

opacity:0;

}

to{

opacity:1;

}

}

@keyframes fadeUp{

from{

opacity:0;

transform:translateY(60px);

}

to{

opacity:1;

transform:translateY(0);

}

}

@keyframes floatHeart{

0%{

transform:translateY(0) scale(.5);

opacity:0;

}

15%{

opacity:1;

}

100%{

transform:translateY(-120vh) scale(2);

opacity:0;

}

}

@keyframes twinkle{

0%{

opacity:.2;

}

50%{

opacity:1;

}

100%{

opacity:.2;

}

}


/* ==========================
   MOBILE
========================== */

@media(max-width:900px){

.title{

font-size:30px;

}

.cardContainer{

grid-template-columns:1fr;

width:90%;

}

.card{

height:120px;

}

.card span{

font-size:24px;

}

.glass{

padding:30px;

}

.finalBox h1{

font-size:34px;

}

.finalBox h2{

font-size:24px;

}

.finalBox p{

font-size:18px;

}

.collage{

transform:scale(.75);

}

}
