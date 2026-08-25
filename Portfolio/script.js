const t="Full Stack Developer";
let i=0;
function type(){
    if(i<t.length){
        typing.textContent+=t[i++];
        setTimeout(type,80)
    }
}type();

theme.onclick = () => { document.body.classList.toggle("dark"); theme.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙"; }
function toggleTheme(){
document.body.classList.toggle("dark");
}

const observer = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
},{threshold:0.2});

document.querySelectorAll(".hidden").forEach(el=>{
observer.observe(el);
});