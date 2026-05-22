/* // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC-tgFZqKQC8AeQ8bMyfHnDfBY7SNjoqoY",
  authDomain: "drinko-855bb.firebaseapp.com",
  databaseURL: "https://drinko-855bb-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "drinko-855bb",
  storageBucket: "drinko-855bb.firebasestorage.app",
  messagingSenderId: "605173424607",
  appId: "1:605173424607:web:45a844535cdc28bf57e46a",
  measurementId: "G-KER82NWLWJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app); */


  var firebaseConfig = {
	apiKey: "AIzaSyC-tgFZqKQC8AeQ8bMyfHnDfBY7SNjoqoY",
	authDomain: "drinko-855bb.firebaseapp.com",
	databaseURL: "https://drinko-855bb-default-rtdb.europe-west1.firebasedatabase.app",
	projectId: "drinko-855bb",
	storageBucket: "drinko-855bb.appspot.com",
	messagingSenderId: "605173424607",
	appId: "1:605173424607:web:09fb3d5feb3ba3b757e46a",
	measurementId: "G-5M9XPX0LRZ"
  };

  firebase.initializeApp(firebaseConfig);

var yourJob;

function update() {
yourJob = [		"RECITE SVOJE IME UNAZAD, SPORIJA OSOBA PIJE.", "TKO SE ZADNJI UHVATI ZA STVAR CRVENE BOJE PIJE.",
				"JEDNOSTAVNO NAZDRAVITE, KO JEBE PRAVILA.", "RECITE IME OSOBE S VAŠE LIJEVE STRANE, SPORIJI PIJE.",
				"ZAPJEVAJTE PJESMU PO ŽELJI, LOŠIJI PIJE. A NARAVNO NAŠ CIJENJENI ISKUSNI ŽIRI ĆE ODLUČITI POBJEDNIKA.", "JEDNOSTAVNO, TKO PRVI TREPNE PIJE. IGRA KREĆE SAD.",
				"ISPRIČAJTE VIC, GUBINIK NARAVNO PIJE.", "OSOBA S KRAĆIM IMENOM PIJE. (AKO SU IMENA ISTE DUŽINE, TADA OBOJE PIJETE)",
				"OSOBA S DUŽIM NOSOM PIJE.", "NAPRAVITE KOKTEL, GUBITNIK PIJE OBA KOKTELA. A NARAVNO NAŠ CIJENJENI ŽIRI ĆE ODLUČITI POBJEDNIKA.",
				"POGLEDAJTE U NOVČANIKE, ONAJ SA VIŠE KEŠA PIJE (NEKAD JE DOBRO BITI BEZ PARA).","ZATVORITE OČI, TKO IH PRVI OTVORI DO KRAJA IGRE PIJE. IGRA KREĆE SAD.",
				"STANITE NA SEKUNDU, RAZMISLITE GDJE STE I S KIM STE. NAZDRAVIMO SVI SKUPA 🥂.","STOP!!!, PRAVILO VRIJEDI ZA SVIH. TKO NIJE AUTOR IGRE PIJE (SRY).",
				"POGLEDAJTE OKO SEBE, UVATITE SE ZA PREDMET ČIJI NAZIV ZAPOČINJE SLOVOM K. SPORIJI PIJE.",`${name1}, NEKA OSOBA S TVOJE DESNE STRANE ZADA ZAGONETKU. ${name1} I ${name2} POGAĐAJTE, A GUBITNIK PIJE.`,
				"KADA JE BIO NAJNEUGODNIJI TRENUTAK U VAŠEM ŽIVOTU? LOŠIJA PRIČA GUBI.","SJETITE SE KADA STE ZADNJI PUT IŠLI NA WC, ONAJ SA LOŠIJIM MJEHUROM PIJE.",
				"ISPRIČAJTE SMIJEŠNU PRIČU IZ DJETINSTVA, LOŠIJA PRIČA GUBI.",`ZAIGRAJMO ZEMLJOPIS, NEKA ${name2} KAŽE BILO KOJU DRŽAVU, DOK ${name1} MORA NASTAVITI NIZ TAKO DA KAŽE DRŽAVU NA ISTO SLOVO. ODIGRAJTE DVOBOJ U NABRAJANJU I NARAVNO, GUBITNIK PIJE.`,
				"NABRAJAJITE TELEFONSKE BROJEVE NAPAMET, ONAJ S MANJE MEMORIJE PIJE.","ZAPJEVAJTE HIMNU (LOGIČNO NAŠU), TKO NEZNA PIJE.",
				"VRIJEDI ZA SVE, JEDNA GORI, JEDNA DOLI. TKO ZADNJI SHVATI PIJE.", "NEKA SVAKOME OD VAS IGRAČ S LIJEVE STRANE SMISLI POJAM ZA PANTOMIMU (NE BUDITE PIZDE NEGO IZABERITE NEŠTO TEŽE). SVATKO IMA 60 SEKUNDI ZA OBJASNIT. UKOLIKO NITKO NE POGODI PIJETE (IGRAČ KOJI JE ZADAO POJAM NE IGRA).",
				`${name2}, NEKA OSOBA S TVOJE LIJEVE STRANE ZADA STIH IZ PIJESME PO ŽELJI. ${name1} I ${name2}, IMATE 60 SEKUNDI ZA PREPOZNATI O KOJOJ JE PJESMI RIJEČ. TKO SE NE SIJETI PIJE.`,"ČESTITAM, OD SADA STE VLASNICI WC-A, TKO GOD ŽELI NA WC MORA PITATI VAS. NARAVNO, NEDAJTE TU MOĆ BESPLATNO NEK VAM KORISNIK WC-A NAPRAVI NEŠTO ZA UZVRAT. I E DA SKORO SAM ZABORAVIO. NAZDRAVITE🥂. (PRAVILO VRIJEDI DOK NETKO DRUGI NE DOBIJE ISTU PRIVILEGIJU)",
				"DAJTE SI MEĐUSOBNO NEKI NADIMAK. TKO GOD VAS TIJEKOM IGRE NAZOVE DRUGIM IMENOM, PIJE. I E DA NAZDRAVITE.","MALO MATEMATIKE, ZBROJITE SVE ZNAMENKE DANAŠNJEG DATUMA (NPR 13.12.1999.). SPORIJI MATEMATIČAR PIJE.",
				"ČESTITAM, OD SADA STE OBOJE VIKINZI, ZAVESLAJTE TIJEKOM IGRE I TKO VAS ZADNJI BUDE PRATIO PIJE. (VRIJEDI DO PONOVNOG IZVLAČENJA ISTE PRIVILEGIJE)","TKO IMA MANJE U ČAŠI? ONAJ S VIŠE PIĆA PIJE.",
				"VRIJEDI ZA SVE. OSOBE S 4 SLOVA U IMENU PIJU. (U SLUČAJU IZJEDNAČENOG REZULTATA PIJETE OBOJE)",`NEKA ${name1} ZAMISLI NEKI POJAM U PROSTORIJI GDJE SE SADA NALAZITE, ${name2} IMA 60 SEKUNDI ZA POGODITI. GUBITNIK PIJE.`,
				`NEKA ${name1} ZAPOČNE VODOPAD, TEK KADA TI SPUSTIŠ ČAŠU, TO MOGU NAPRAVITI I DRUGI.`,"PODIJELITE NEKOME 3 GUCA (MOŽETE I JEDNO DRUGOME).",
				`NEKA ${name2} ZADA RIJEČ, KRENITE U SMJERU KAZALJKE NA SATU I SVAKA OSOBA MORA REĆI RIJEČ KOJA SE RIMUJE SA PRETHODNOM. TKO PRVI FALIJE PIJE. (NIJE LAKO BITI UJEVIĆ AA?)`,"USTANITE I STANITE NA JEDNU NOGU. BALANSIRANIJA OSOBA POBJEĐUJE.",
				"BACITE KOVANICU. AKO JE PISMO, PIJETE VI. AKO JE GLAVA PIJU SVI OSTALI.","JEDNOSTAVNO, NIŽA OSOBA PIJE.",
				"BRAVO!!! POSTALI STE 'DRINKO' GAZDE. IMATE PRAVO TIJEKOM IGRE U BILO KOJEM TRENU REĆI RIJEČ 'DRINKO', TADA OSOBE S VAŠE LIJEVE I DESNE STRANE PIJU. (IMATE PRAVO ISKORISTIT 2 PUTA, A PRIVILEGIJA VRIJEDI DO POJAVE DRUGOG GAZDE).","TKO JE LUĐI VOZAČ? NEKA CIJENJENI ŽIRI IZABERE LUĐEG VOZAČA. 'FAST AND FURIOUS' PIJE.",
				"AKO STE SLOBODNI PIJETE, A AKO NISTE VAŠA BOLJA POLOVICA PIJE ZA VAS.","HE-HE OD SADA DRŽITE JEDNU RUKU NA ČELU, TKO PRVI SPUSTI PIJE.",
				`NEKA ${name2} POKRENE GLUHI TELEFON, ONAJ TKO ZAJEBE PIJE.`,"TKO IMA VIŠE MODNIH DODATAKA NA SEBI? MODNI MAČAK PIJE.",
				"A SAD JEDAN TOP ZADATAK. ODIGRAJTE PAR/NEPAR, TKO DOBIJE MOŽE IZMISLITI SVOJE PRAVILO.","BRAVO. PIJU SVI OSIM VAS.",
				"AMO NA NOGE. TKO NE USPIJE DOTAKNUTI NOŽNE PRSTE ISPRUŽENIH NOGU PIJE.","ODIGRAJTE KAMEN, ŠKARE, PAPIR. GUBITNIK GUBI PRAVO GOVORA, UKOLIKO PROGOVORI PIJE.",
				"POKUŠAJTE MEĐUSOBNO POGODITI BOJU MUDANATA DRUGE OSOBE, TKO FALIJE PIJE.","BRZO!!!, ZATVORITE OČI. NEKA SUPARNIK POKUŠA POGODITI BOJU VAŠIH OČIJU. TKO FALIJE PIJE.",
				"POKUŠAJTE MEĐUSOBNO POGODITI DAN ROĐENJA VAŠEG SUPARNIKA. ALI PAZITE, POGAĐATE DAN U TJEDNU KADA JE OSOBA ROĐENA. TKO FALIJE PIJE.","IZMJERITE SI PULS. MR. NERVOZA PIJE. (AKO TKO NEZNA, PULS SE MJERI KAO BROJ OTKUCAJA SRCA U 60 SEKUNDI)",
				"POPIJTE OBOJE PO GUC.","ODABERITE SVOG 'DRINKO' PARTNERA I POPIJTE ZAJEDNO PO GUC",
				"VRIJEDI ZA SVE. TKO PIJE VINO? ONAJ TKO PIJE NEKA PIJE HE-HE.","VRIJEDI ZA SVE. PREZIMENA SA 5 SLOVA NE PIJU, OSTALI PIJU.",
				"KOJA JE NAJNEUGODNIJA LOKACIJA GDJE STE SE POSRALI? LOŠIJA PRIČA GUBI.","ODLUČITE, HOĆEMO LI UKINUTI PRAVILA ILI ĆEMO SVI NAZDRAVITI🥂.",
				`ISTINA-IZAZOV. ${name1} PITA, A ${name2} ODGOVARA. ODIGRAJTE I E NARAVNO, NAZDRAVITE🥂.`, `${name1}, OD SADA VAS ${name2} MORA ZVATI "GORAN". ${name2}, OD SADA VAS ${name1} MORA ZVATI "ZORAN". TKO ZAJEBE PIJE. (PRAVILO VRIJEDI DO KRAJA IGRE ILI DO PONOVNOG IZVLAČENJA ISTOG IZAZOVA)`,
				"MENI JE LEDENO? HM...GURNITE GLAVU U ŠKRINJU NA 10 MINUTA. TKO NE IZDRŽI PIJE.","NEKA VAM OSOBA S VAŠE DESNE STRANE SMISLI POJAM ZA PICTIONARY. AKO NITKO NE POGODI PIJETE, IMATE 60 SEKUNDI ZA OBJAŠNJAVANJE. (OSOBE KOJE SU SMISLILE POJAM NE IGRAJU)",
				"AMOO. NATJECANJE U TRBUŠNJACIMA, GYM MASTER NE PIJE.", "AJME AJME PAZI SAD OVO. NATJECANJE U DRŽANJU DAHA. ONAJ SA LOŠIJIM PLUĆIMA PIJE.",
				"TKO JE JAČI? JEDAN JE NAČIN DA SAZNAMO. ODIGRAJTE OBARANJE RUKE. SLABIJI PIJE.", "JESTE ZA PLES? ZAPLEŠITE, POKAŽITE SVOJE PLESNE VJEŠTINE. CIJENJENI ŽIRI ĆE ODLUČIT POBJEDNIKA. NARAVNO, LOŠIJI PIJE.",
				`NEKA ${name1} IZJAVI ČINJENICU O SEBI, DOK ${name2} POGAĐA DA LI JE IZJAVA ISTINA ILI LAŽ. AKO FALIJE PIJE.`, "VRIJEME JE DRAGOCIJENO. NEKAD PROLAZI SPORO, NEKAD BRZO, ALI SVE OVISI O PERCEPCIJI. KAKVI STE U PROCIJENI? POKUŠAJTE POGODITI KADA SMO ZAPOČELI IGRATI OVU IGRU, ONAJ BLIŽE TOČNOM ODGOVORU NE PIJE.",
				"POMIRIŠITE SVIH I ODLUČITE TKO NAJLJEPŠE MIRIŠE, TA OSOBA DODJELJUJE GUC NEKOM OD PREOSTALIH IGRAČA.",`OPA OPA OPA. ŠTO LI JE SAD OVO? PA TO JE JEDNO VELIKO NIŠTA HA-HA. MOŽDA STE SAD ZBUNJENI PA DOPUSTITE DA OBJASNIM. NEMAM INSPIRACIJE ZA NOVI IZAZOV PA HAJDE DA MALO OKRENEMO SITUACIJU, SADA STE VI SASTAVLJAČI IZAZOVA. MEĐUSOBNO SE DOGOVORITE ŠTO ĆETE KAO ZADATAK DATI IZVUČENOM PARU. ${name1} I ${name2} NE SUDJELUJU U DOGOVORU OKO DAVANJA NOVOG IZAZOVA.`,
				`MISLITE LI DA MOŽETE ČITATI TUĐE MISLI? DA LI STE MEĐUSOBNO MENTALNO POVEZANI? NEKA ${name1} ZAMISLI BROJ OD 1-5, ${name2} POGAĐA TE AKO FALIJE PIJE.`, "KAŽU DA LJUBAV IDE KROZ ŽELUDAC. TKO JE BOLJI KUHAR, ODNOSNO TKO IMA VIŠE LJUBAVI ZA PONUDITI? GORI KUHAR PIJE.",
				`JESTE LI ZA KARAOKE? NEKA ${name2} ZADA BILO KOJU PJESMU, A ${name1} MORA ZAPJEVATI. ${name2} PROCIJENJUJE DA LI JE IZVEDBA DOBRA TE AKO NIJE, ${name1} PIJE.`,`${name2}, RECITE JEDNU ŽIVOTINJU. NEKA SE ${name1} SLJEDEĆIH 5 KRUGOVA PONAŠA KAO TA ŽIVOTINJA, UKOLIKO IZVEDBA NE BUDE UVJERLJIVA MORA NAZDRAVIT.`
			]
		}
		
var job1=[];
var i;
var nameone;
var nametwo;
var name1;
var name2;
var flag=0;
let number1;
var index;
var n;
update();


	function ispis(){
		//i =firstName.length;
		document.querySelector('.nameT').innerHTML = '';
			for (var x = 0; x < i; x++) {
				document.querySelector('.nameT').innerHTML += firstName[x] + '<br>';
			}
			document.querySelector('.nameT').innerHTML += '<br>';
			document.querySelector('.nameT').innerHTML += 'UPIŠI IME SUDIONIKA, ZATIM KLIKNI GUMB UNESI' + '<br>';
		}


	//let sum;
	let firstName=[];
var numberRef = firebase.database().ref().child("sum");
numberRef.on('value', function(snapshot) {
	i = snapshot.val();
	if(i==0){
		document.querySelector('.nameT').innerHTML += 'IZBRISALI STE SVE SUDIONIKE' + '<br>';
		document.querySelector('.nameT').innerHTML += 'UPIŠI IME SUDIONIKA, ZATIM KLIKNI GUMB UNESI' + '<br>';
		var database1 = firebase.database();
		for(var b=0;b<n;b++){
			database1.ref((b+1).toString()).remove()
		} 
	}
	for (let x=0; x<i; x++){
		var numberRef1 = firebase.database().ref().child(x+1);
		numberRef1.on('value', function(snapshot) {
			firstName[x] = snapshot.val();
			if((x+1)==i){
			ispis();
			}
	});
}
}); 




function getName() {
	while (1){
	name1=firstName[Math.floor(Math.random() * firstName.length)];
	name2=firstName[Math.floor(Math.random() * firstName.length)];
	if(name1==nameone || name1==nametwo || name2==nameone || name2==nametwo ||name1==name2){
		continue;
	}
	else{
		update();
		var randomName = name1 + ' I '+ name2;
		nameone=name1;
		nametwo=name2;
		return randomName;
	}
}
}

function getJob() {
	while(1){
	var job=Math.floor(Math.random() * yourJob.length);
	var o=yourJob.length/2;
	while(o>=0){
		if (job1[o]==job){
			var job=Math.floor(Math.random() * yourJob.length);
			o=yourJob.length/2;
			continue;
		}
		o--;
	}
	for(var r=yourJob.length/2; r>=0; r--){
		job1[r+1]=job1[r];
	}
		job1[0]=job;
		return yourJob[job];
	}}

function nameQty(){
if(i>=5){
	var userQty = document.querySelector('.qty').value;
	document.querySelector('.nameList').innerHTML = '';
	if (userQty > 2) {
		document.querySelector('.nameList').innerHTML = 'SAMO DVA PARA JE ISTOVREMENO MOGUĆE IZABRATI';
	}
	else if (userQty <= 0) {
		document.querySelector('.nameList').innerHTML = 'UNESITE POZITIVAN BROJ VEĆI OD 0';
	}
	else{
		for (var z = 0; z < userQty; z++) {
			document.querySelector('.nameList').innerHTML += getName() + '<br>';
		}
		document.querySelector('.nameList').innerHTML += '<br>';
		document.querySelector('.nameList').innerHTML += getJob() + '<br>';
		document.querySelector('.nameList').innerHTML += '<br>';
		//for(var o=0; o < yourJob.length/2; o++){
		//document.querySelector('.nameList').innerHTML += job1[o] + '<br>';
		//}
		//document.querySelector('.nameList').innerHTML += yourJob.length + '<br>';
		//document.querySelector('.nameList').innerHTML += job1.length + '<br>';
	}
}
else {
	document.querySelector('.nameList').innerHTML = 'ALOEE NEMOJ SE ZAJEBAVAT 🤪!?!?' + '<br>'+'PRAVILO IGRE JE MINIMALNO 5 SUDIONIKA. UNESI SUDIONIKE I KRENI S IGROM';
}}
	


function nameU(){
	flag=0;
	var userQty = document.querySelector('.peo').value;
	if(userQty!=''&&userQty!=' '&&userQty!='  '&& userQty!='   '&&userQty!='    '&&userQty!='     '){
			for (var y = 0; y <= i; y++) {
				if(userQty==firstName[y]){
					flag=1;
				}
			}
		if(flag!=1){
	document.querySelector('.nameT').innerHTML = '';
	//uvalit bazzu ovde
		var database = firebase.database();
		database.ref((i+1).toString()).set(userQty);
		database.ref("sum").set(i+1);
		
	
/* 	firstName[i]=userQty;
	for (var x = 0; x <= i; x++) {
	document.querySelector('.nameT').innerHTML += firstName[x] + '<br>';
} 
i++;*/
document.getElementById('mys').value = '';
}
else {
	document.getElementById('mys').value = '';
	document.querySelector('.nameT').innerHTML = '';
	for (var z = 0; z < i; z++) {
		document.querySelector('.nameT').innerHTML += firstName[z] + '<br>';
	}
	document.querySelector('.nameT').innerHTML += ''+'<br>';
	document.querySelector('.nameT').innerHTML += 'NEMOJ SE ZAJEBAVAT 🤪!?!?, UNESENO IME SE VEĆ KORISTI'+'<br>';

}
}}


function nameB(){
	document.querySelector('.nameT').innerHTML = '';
	//firstName.length = 0;
	var database1 = firebase.database();
  n=i;
	database1.ref("sum").set(0);
	//i=0;
}