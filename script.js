const rooms = [

`🛋 LIVING ROOM

A house becomes beautiful when it is filled with laughter.

And some people become the reason behind that happiness. ❤️`,

`🌸 GARDEN

Some flowers bloom for a season.

Some people stay in your heart forever. 🌸`,

`☕ BALCONY

Late night thoughts.

Peaceful talks.

And moments that feel warm forever. ❤️`,

`🌙 ROOFTOP

Some stars remain in the sky.

Some become part of our lives and continue shining. ✨`,

`❤️ FINAL ROOM

Home is not always a place.

Sometimes it is simply one person.

And that is what makes this house complete. ❤️`
];

function openRoom(index){

document.getElementById("messageBox").innerHTML =
rooms[index];

for(let i=0;i<20;i++){
createEffect();
}

}

function createEffect(){

const item =
document.createElement("div");

item.classList.add("float");

item.innerHTML =
["❤️","🏠","✨","🌸","🌙"][Math.floor(Math.random()*5)];

item.style.left =
Math.random()*100 + "vw";

item.style.animationDuration =
(Math.random()*3+4)+"s";

document.body.appendChild(item);

setTimeout(()=>{
item.remove();
},7000);

}