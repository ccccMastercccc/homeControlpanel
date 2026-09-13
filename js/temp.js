var rtd = document.createElement('div');
var pvd = document.createElement('div');
rtd.id = "chp";
pvd.id = "prt";

rtd.classList.add("modal");
pvd.classList.add("modal-content");

var lpd2 = document.createElement('img');
var cnr2 = document.createElement('h1');

cnr2.classList.add("cftg");
cnr2.style.color = "green";
cnr2.innerHTML = "32";

lpd2.classList.add("temp");
lpd2.src = "image/temp.png";

pvd.appendChild(rch);
pvd.appendChild(lpd2);
pvd.appendChild(cnr2);

rtd.appendChild(pvd);
rtd.style.display = "block";
document.body.appendChild(rtd);