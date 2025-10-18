var arr = [
    { dp :"prince.jpg",
        story :"prince.jpg"
    },

     { dp :"https://images.unsplash.com/photo-1634836023845-eddbfe9937da?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
        story :"https://images.unsplash.com/photo-1634836023845-eddbfe9937da?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
    },

     { dp :"https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
        story :"https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
    },

     { dp :"https://plus.unsplash.com/premium_photo-1686730540277-c7e3a5571553?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
        story :"https://plus.unsplash.com/premium_photo-1686730540277-c7e3a5571553?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764"
    }
]
var instastory = document.querySelector("#instastory");
var clutter = "";
arr.forEach(function(elem, idx){
    clutter +=`<div class="story">
                   <img id="${idx}" src="${elem.dp}">
                </div>`;
}) 
instastory.innerHTML = clutter;

instastory.addEventListener("click",function(dets){
  document.querySelector("#full-screen").style.display ="block";
    document.querySelector("#full-screen").style.backgroundImage =`url(${arr[dets.target.id].story}) `;

    setTimeout(function(){
 document.querySelector("#full-screen").style.display ="none";
    },3000);
})