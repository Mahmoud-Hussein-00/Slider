let slider_img=Array.from(document.querySelectorAll(".slider img"));

let slider_count=slider_img.length;

let num=document.querySelector(".num");

let next_btn=document.querySelector(".next");
let prev_btn=document.querySelector(".prev");

let x=1;

//create numbers....

let number=document.querySelector(".number");

let ul=document.createElement("ul");
ul.setAttribute("id","all");

for(let i=1 ; i<=slider_count ; i++){

    let li=document.createElement("li");
    li.setAttribute("data-set",i);

    let text=document.createTextNode(i);

    li.appendChild(text);

    ul.appendChild(li);
}
number.appendChild(ul);



//create BTN next and previous

next_btn.onclick=next;
prev_btn.onclick=prev;

function next(){
    if(x===slider_count){
        return false;
    }else{
    x++;
    checker()
}
}
function prev(){
    if(x===1){
        return false;
    }else{
    x--;
    checker()
    }
}


let all=document.getElementById("all");
let info=Array.from(document.querySelectorAll("#all li"));

//create li click

for(i=0 ; i<info.length ; i++){
    info[i].onclick=function(){
        x = Number(this.getAttribute("data-set"));
        checker();
    }
}

checker();
//create checker function

function checker(){

    remove();

    num.innerHTML=`Slider #${x} of ${slider_count}`;

    slider_img[x-1].classList.add("active");

    all.children[x-1].classList.add("active");

    if(x===1){
        prev_btn.classList.add("display");
    }else{
        prev_btn.classList.remove("display");
    }

    if(x===slider_count){
        next_btn.classList.add("display");
    }else{
        next_btn.classList.remove("display");
    }
}

//create remove function

function remove(){
    slider_img.forEach(function (img){
        img.classList.remove("active");
    });
    
    info.forEach(function(e){
        e.classList.remove("active");
    });
}