
//-------------------------------------------------------
var advs = document.createElement("script");
advs.src = "js/objection.js";
document.body.appendChild(advs);
//---------------------------------------------------------

var rch = document.createElement('span');
rch.classList.add("close");
rch.innerHTML = "&times;";


function cpld(ncl) {
    var avs = document.createElement("script");
    avs.id = "edc";
    document.body.appendChild(avs);
    const tdf = document.getElementById("edc");
    tdf.src = "js/"+ncl+".js";
    
    
}
rch.onclick = function() {
    rtd.style.display = "none"
    const tdr = document.getElementById("edc");
    const pnb = document.getElementById("chp");
    const cdw = document.getElementById("prt");
    tdr.parentNode.removeChild(tdr);
    pnb.parentNode.removeChild(pnb);
    cdw.parentNode.removeChild(cdw);
};

var news = document.createElement("script");
news.src = "js/new.js";
document.body.appendChild(news);

var adv = document.createElement("link");
adv.rel = "stylesheet";
adv.href = "style/pack.css";
document.head.appendChild(adv);

var advst = document.createElement("link");
advst.rel = "stylesheet";
advst.href = "style/modal.css";
document.head.appendChild(advst);