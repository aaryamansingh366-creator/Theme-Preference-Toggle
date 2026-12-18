function setDarkOrLight(){
    if (window.matchMedia(("(prefers-color-scheme: dark)")).matches){
        document.querySelector("body").classList.add("dark");
        document.querySelector("body").classList.remove("light");
        document.querySelector("#themeText").textContent = "Theme : Dark"
    }

    else{
        document.querySelector("body").classList.add("light");
        document.querySelector("body").classList.remove("dark");
        document.querySelector("#themeText").textContent = "Theme : Light"
    }
}
let btn = document.querySelector("#themeToggle");

let lastSaved = localStorage.getItem("theme");
if (lastSaved){
    document.querySelector("body").classList.add(localStorage.getItem("theme"));
    document.querySelector("body").classList.remove(lastSaved==="dark" ? "light" : "dark");
    document.querySelector("#themeText").textContent =
        lastSaved === "dark" ? "Theme : Dark" : "Theme : Light";   
}
else{
    setDarkOrLight();
}

    
btn.addEventListener("click", function(){

    if(document.body.classList.contains("dark")){
        document.body.classList.add("light");
        document.body.classList.remove("dark");
        document.querySelector("#themeText").textContent = "Theme : Light";
        localStorage.setItem("theme", "light");
    }
    else{
        document.body.classList.add("dark");
        document.body.classList.remove("light");
        document.querySelector("#themeText").textContent = "Theme : Dark";
        localStorage.setItem("theme", "dark");
    }

});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change" , function(){
    if(!localStorage.getItem("theme")){
        setDarkOrLight();
    }
});