const envelope=document.getElementById("envelope");
const music=document.getElementById("music");
const noBtn=document.getElementById("no");
const yesBtn=document.getElementById("yes");
const message=document.getElementById("message");
const tulips=document.getElementById("tulips");

/* FLOATING HEARTS */
for(let i=0;i<30;i++){
  const heart=document.createElement("div");
  heart.className="heart";
  heart.style.left=Math.random()*100+"vw";
  heart.style.animationDuration=5+Math.random()*5+"s";
  heart.style.background=Math.random()>0.5?"#ff9acb":"#a1bde6";
  document.body.appendChild(heart);
}

/* OPEN ENVELOPE + MUSIC */
envelope.addEventListener("click",()=>{
  envelope.classList.add("open");
  // Play music after first click safely
  music.play().catch(()=>console.log("Click to enable music"));
});

/* NO BUTTON RUNS */
noBtn.addEventListener("mouseover",()=>{
  noBtn.style.transform=`translate(${Math.random()*120-60}px,${Math.random()*120-60}px)`;
});

/* YES BUTTON */
yesBtn.addEventListener("click",()=>{
  message.style.display="block";
  tulips.style.display="block"; // show tulips
});
