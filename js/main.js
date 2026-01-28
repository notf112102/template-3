// start latest event
let my_event=setInterval(() => {
    let date= Date.now(); 
    let event_date=new Date("03 28, 2026 17:1:1").getTime();
    let diff=event_date - date; 
    if(diff < 0) {
        clearInterval(my_event); 
    }
    else {
        t=diff; 
        t=Math.trunc(t/1000); 
        let d=Math.trunc(t/(24*60*60)); 
        t=t%(24*60*60); 
        let h=Math.trunc(t/(60*60)); 
        t=t%(60*60); 
        let m=Math.trunc(t/60); 
        t=t%60; 
        day.innerHTML=(d < 10)?`0${d}`:d;  
        houre.innerHTML=(h < 10)?`0${h}`:h; 
        minute.innerHTML=(m < 10)?`0${m}`:m; 
        second.innerHTML=(t < 10)?`0${t}`:t;
    }
}, 1000);
// end latest event
let skills=document.getElementsByClassName("skills")[0]; 
let spans=document.querySelectorAll("#res"); 
let stats=document.getElementsByClassName("stats")[0]; 
let h1s=stats.querySelectorAll(".container h1");
let start=false;
function awesome_state(e){
    let add=window.setInterval(() => {
        e.textContent++;  
        if(e.textContent == e.dataset.num){
            window.clearInterval(add); 
        }
    }, 2000 / e.dataset.num)
}
document.body.onscroll = () => {
    if(scrollY >= skills.offsetTop){
        spans.forEach((span) => {
            span.style.transition="0.3s";
            span.style.width=span.getAttribute("data-width"); 
        })
    }
    if(window.scrollY >= stats.offsetTop){
        if(!start){
            h1s.forEach(e => {
                awesome_state(e); 
            })
        }
        start=true;
    }
}
let scroll_div=document.getElementsByClassName('scroll-div')[0]; 
let bd=document.documentElement.scrollHeight; 
let client=document.documentElement.clientHeight; 
let height=bd - client; 
console.log(height);
console.log(client); 
window.addEventListener('scroll', () => {
    let top=document.documentElement.scrollTop;
    scroll_div.style.width=`${(top/height)*100}%`; 
})