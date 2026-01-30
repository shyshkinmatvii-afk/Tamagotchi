
let b = 5
let t = document.getElementById("time2")
let y1 = document.getElementById("t1")
let y2 = document.getElementById("t2")
let inp = document.getElementById("inp")
let mon1 = document.getElementById("mon")
let shkala2 = document.getElementById("shkala2")
let a1 = Math.random()*b
let a2 = Math.floor(a1)
let b1 = Math.random()*b
let b2 = Math.floor(b1)
let time = 0
let mon = 0
let vid = 50
setInterval(function(){
time = time+1
t.textContent = time
vid = vid-1
shkala2.style.width =  vid+"%"
shkala2.textContent = vid+"%"
if (vid==0){
    location.reload()
}
},1000) 
y1.textContent = a2
y2.textContent = b2
mon1.textContent = mon
function rr(){
    let r1 = Number(inp.value)
    if ((b2+a2)==r1){
        mon = mon+35
        mon1.textContent = mon

    }
    else{
        alert("неправильно")
        mon = mon-5
        mon1.textContent = mon
    }
    a1 = Math.random()*b
    a2 = Math.floor(a1)
    b1 = Math.random()*b
    b2 = Math.floor(b1)
    y1.textContent = a2
    y2.textContent = b2
}
function ki(){
    if (mon>=100){
        mon = mon-100
        mon1.textContent = mon
        vid=vid+25
        if (vid>100){
            vid=100
        }
    }
    else{
        alert("в тебе невистачає грошей")
    }
}
function ko(){
    if (mon>=200){
        mon = mon-200
        mon1.textContent = mon
        vid=vid+50
            if (vid>100){
            vid=100
        }
    }
        else{
        alert("в тебе невистачає грошей")
    }
}
function m(){
    if (mon>=300){
        mon = mon-300
        mon1.textContent = mon
        vid=100
    }
        else{
        alert("в тебе невистачає грошей")
    }
}
function bbb1(){
    b=10
}
function bbb2(){
    b=100
}
function bbb3(){
    b=500
}
