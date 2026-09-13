//var packlist = ['lamp','lamp','lamp','temp','temp'];

var xhttp = new XMLHttpRequest();
//xhttp.onreadystatechange = function() {};
xhttp.onreadystatechange = function() {
  if (this.readyState == 4 && this.status == 200) {
    var gkr = this.responseText;
    var resfp = JSON.parse(gkr);
    if (resfp.length != 0) {
      setpk(resfp);
    }
    
  }
};
var mbcgh = localStorage.getItem("localID");
xhttp.open("GET", "../newhome/php/gpk.php?usr="+mbcgh);
xhttp.send();

function isOdd(number) {
    return number % 2 !== 0;
}

function setpk(arrt) {
   for (let lpf = 0; lpf < arrt.length; lpf++) {
      var spb = document.createElement('span');
      var iav = document.createElement('i');
      var pav = document.createElement('img');
      var txtobj = document.createElement('p');
      var dsconn = document.createElement('span');
      var crt4 = document.createElement("br");
      spb.onclick = function() {
         cpld(arrt[lpf].value);
      };
      
      spb.classList.add("listg");
      
      if (packlist[lpf] == "lamp") {
       iav.classList.add("fa");
       iav.classList.add("fa-lightbulb-o");
       iav.classList.add(arrt[lpf].value);
       spb.appendChild(iav);
      }else {
       pav.src = "image/"+arrt[lpf].value+".png";
       pav.alt = "Avatar";
       pav.classList.add(arrt[lpf].value);
       spb.appendChild(pav);
      }
      
      
      
      txtobj.classList.add("spn");
      txtobj.innerHTML = arrt[lpf].name;
      
      dsconn.classList.add("cnlst");
      dsconn.id = '';
      spb.appendChild(txtobj);
      spb.appendChild(dsconn);
      spb.style.marginLeft = "5px";
      document.body.appendChild(spb);
      if (isOdd(lpf) == true) {
         document.body.appendChild(crt4);
      }
   }
}


var adv = document.createElement("link");
adv.rel = "stylesheet";
adv.href = "style/packset2.css";
document.head.appendChild(adv);

var advs = document.createElement("script");
advs.src = "js/modal.js";
document.body.appendChild(advs);





