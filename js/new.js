var stdr = document.createElement('div');
var gkt = document.createElement('div');
var tvz = document.createElement('h1');
var swr = document.createElement('select');
var bmt = document.createElement('input');
var brtg = document.createElement('br');
var adsb = document.createElement('button');

stdr.classList.add("modal");
gkt.classList.add("modal-content");
gkt.style.height = "190px";

var lds = document.createElement('span');
lds.classList.add("close");
lds.innerHTML = "&times;";

tvz.style.textAlign = "center";
tvz.innerHTML = "add new";

swr.classList.add("newl");
swr.id = "Outputs";

var option = ['lamp','temp'];

for (i in option) {
    var crtp = document.createElement("option");
    crtp.text = option[i];
    crtp.value = option[i];
    swr.add(crtp,null);
}

bmt.classList.add("inputnew");
bmt.placeholder = "name";

adsb.classList.add("addnew");
adsb.innerHTML = "Add";
adsb.onclick = function() {addvd()};

gkt.appendChild(lds);
gkt.appendChild(tvz);
gkt.appendChild(swr);
gkt.appendChild(bmt);
gkt.appendChild(brtg);
gkt.appendChild(adsb);

stdr.appendChild(gkt);
document.body.appendChild(stdr);

function newpack() {
    stdr.style.display = "block";
}
lds.onclick = function() {
    stdr.style.display = "none";
};

function isOdd(number) {
    return number % 2 !== 0;
}

function addvd() {
    if (bmt.value != '') {
       var xhttp = new XMLHttpRequest();
       //xhttp.onreadystatechange = function() {};
       xhttp.onreadystatechange = function() {
         if (this.readyState == 4 && this.status == 200) {
           var gkr = this.responseText;
           var resfp = JSON.parse(gkr);
           //location.href = "/"+resfp.pg;
           stdr.style.display = "none";
           packnw(resfp.value,resfp.name,isOdd(resfp.isodd));
         }
       };
       var mbc = localStorage.getItem("localID");
       xhttp.open("GET", "../newhome/php/add.php?usr="+mbc+"&ad="+swr.value+"&nma="+bmt.value);
       xhttp.send(); 
    }else{
        alert('type name!...')
    }
    
}

function packnw(val,namex,odd) {
    var spb = document.createElement('span');
    var iav = document.createElement('i');
    var pav = document.createElement('img');
    var txtobj = document.createElement('p');
    var dsconn = document.createElement('span');
    var crt4 = document.createElement("br");
    spb.onclick = function() {
        cpld(val);
    };
    
    spb.classList.add("listg");
    
    if (val == "lamp" || val == "tv") {
     iav.classList.add("fa");
     iav.classList.add("fa-lightbulb-o");
     iav.classList.add(val);
     spb.appendChild(iav);
    }else {
     pav.src = "image/"+val+".png";
     pav.alt = "Avatar";
     pav.classList.add(val);
     spb.appendChild(pav);
    }
    
    
    
    txtobj.classList.add("spn");
    txtobj.innerHTML = namex;
    
    dsconn.classList.add("cnlst");
    dsconn.id = '';
    spb.appendChild(txtobj);
    spb.appendChild(dsconn);
    document.body.appendChild(spb);
    if (odd == true) {
        document.body.appendChild(crt4);
    }
}

