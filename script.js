window.onscroll = function() {
    let btn = document.getElementById("topo");
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

document.getElementById("topo").onclick = function() {
    window.scrollTo({top: 0, behavior: "smooth"});
};
