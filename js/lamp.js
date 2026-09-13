var rtd = document.createElement('div');
var pvd = document.createElement('div');
rtd.id = "chp";
pvd.id = "prt";

var lpd = document.createElement('i');
var cnr = document.createElement('h1');

rtd.classList.add("modal");
pvd.classList.add("modal-content");

cnr.classList.add("cftg");
cnr.style.color = "red";
cnr.innerHTML = "off";

lpd.classList.add("fa");
lpd.classList.add("fa-lightbulb-o");
lpd.classList.add("lamp");
lpd.style.fontSize = "150px";
lpd.style.marginTop = "1px";


pvd.appendChild(rch);
pvd.appendChild(lpd);
pvd.appendChild(cnr);

rtd.appendChild(pvd);
rtd.style.display = "block";
document.body.appendChild(rtd);