import{P1}from'./p/a.js';import{P2}from'./p/b.js';import{P3}from'./p/c.js';import{P4}from'./p/d.js';import{P5}from'./p/e.js';import{P6}from'./p/f.js';
// Länder: [Name, Ort, lat, lon, Starthaltung 0-100]
export const LANDS={
us:['USA','Washington',38.9,-77,70],ve:['Venezuela','Caracas',10.5,-66.9,28],ir:['Iran','Teheran',35.7,51.4,12],iq:['Irak','Bagdad',33.3,44.4,42],ng:['Nigeria','Abuja',9.1,7.4,44],kz:['Kasachstan','Astana',51.2,71.4,36],
de:['Deutschland','Berlin',52.5,13.4,58],fr:['Frankreich','Paris',48.9,2.4,50],gb:['Großbritannien','London',51.5,-.1,72],ru:['Russland','Moskau',55.8,37.6,10],cn:['China','Peking',39.9,116.4,15],tr:['Türkei','Ankara',39.9,32.9,45],
sa:['Saudi-Arabien','Riad',24.7,46.7,55],ae:['Emirate','Dubai',25.2,55.3,58],eg:['Ägypten','Kairo',30,31.2,50],et:['Äthiopien','Addis Abeba',9,38.8,45],za:['Südafrika','Pretoria',-25.7,28.2,42],cd:['Kongo','Kinshasa',-4.3,15.3,38],
br:['Brasilien','Brasília',-15.8,-47.9,46],co:['Kolumbien','Bogotá',4.7,-74.1,52],mx:['Mexiko','Mexiko-Stadt',19.4,-99.1,50],pa:['Panama','Panama-Stadt',9,-79.5,60],cu:['Kuba','Havanna',23.1,-82.4,15],at:['Österreich','Wien',48.2,16.4,55],
pl:['Polen','Warschau',52.2,21,65],ge:['Georgien','Tiflis',41.7,44.8,52],in:['Indien','Neu-Delhi',28.6,77.2,50],pk:['Pakistan','Islamabad',33.7,73,40],id:['Indonesien','Jakarta',-6.2,106.8,48],ph:['Philippinen','Manila',14.6,121,58],
jp:['Japan','Tokio',35.7,139.7,66],ch:['Schweiz','Zürich',47.4,8.5,54],cy:['Zypern','Nikosia',35.2,33.4,52],lb:['Libanon','Beirut',33.9,35.5,40],rs:['Serbien','Belgrad',44.8,20.5,38],ma:['Marokko','Rabat',34,-6.8,54],
ca:['Kanada','Ottawa',45.4,-75.7,68],gl:['Grönland','Nuuk',64.2,-51.7,60],kr:['Südkorea','Seoul',37.6,127,70],au:['Australien','Canberra',-35.3,149.1,72],ua:['Ukraine','Kiew',50.5,30.5,62],es:['Spanien','Madrid',40.4,-3.7,60],it:['Italien','Rom',41.9,12.5,58],se:['Schweden','Stockholm',59.3,18.1,62],no:['Norwegen','Oslo',59.9,10.8,64],nl:['Niederlande','Den Haag',52.1,4.3,64],gr:['Griechenland','Athen',38,23.7,55],il:['Israel','Jerusalem',31.8,35.2,70],sy:['Syrien','Damaskus',33.5,36.3,12],af:['Afghanistan','Kabul',34.5,69.2,15],qa:['Katar','Doha',25.3,51.5,55],kp:['Nordkorea','Pjöngjang',39,125.8,5],tw:['Taiwan','Taipeh',25,121.6,70],vn:['Vietnam','Hanoi',21,105.8,42],th:['Thailand','Bangkok',13.8,100.5,52],my:['Malaysia','Kuala Lumpur',3.1,101.7,50],gh:['Ghana','Accra',5.6,-0.2,55],ke:['Kenia','Nairobi',-1.3,36.8,56],ly:['Libyen','Tripolis',32.9,13.2,30],dz:['Algerien','Algier',36.8,3.1,35],sd:['Sudan','Khartum',15.6,32.5,25],ml:['Mali','Bamako',12.6,-8,30],ao:['Angola','Luanda',-8.8,13.2,40],ar:['Argentinien','Buenos Aires',-34.6,-58.4,50],cl:['Chile','Santiago',-33.4,-70.7,58],pe:['Peru','Lima',-12,-77,52]};
export const OIL=['ve','ir','iq','ng','kz'];
export const PARTIES={H:['Heimatblock','rechts',22],B:['Bürgerforum','konservativ',28],S:['Sozialer Aufbruch','links',25],K:['Klimabund','ökologisch-liberal',18]};
// Personen: Name, Amt, Land, Loyalität, Macht, Geschlecht, Fakten (* = erpressbar)
export const PERSONS={
lavigne:['Jessa Lavigne','Influencerin, 41 Millionen Follower','us',50,6,'f',['*Ihr Lifestyle-Kanal wird von einer Firma aus Abu Dhabi bezahlt.','Ein Video von ihr bewegt mehr Wähler als ein Senator.','Sie sucht verzweifelt nach einem Thema, das sie ernst erscheinen lässt.']],
okafor:['Tunde Okafor','Influencer, Nachrichtenkanal','ng',45,5,'m',['*Er hat für Geld Videos gegen den Armeechef gedreht.','Halb Lagos glaubt ihm mehr als dem Fernsehen.','Er will nach London ziehen und braucht ein Visum.']],
kessel:['Lena Kessel','Influencerin, politische Streams','de',40,6,'f',['*Ihr Kanal wurde mit russischem Geld groß.','Sie kann eine Partei in einer Woche um zwei Punkte bewegen.','Sie fürchtet nichts so sehr wie Bedeutungslosigkeit.']],
rocha:['Bia Rocha','Influencerin, Umweltkanal','br',45,5,'f',['*Sie besitzt über Strohleute Weideland im Amazonas.','Ihre Videos über Brände werden in vierzig Ländern gesehen.','Sie verhandelt mit einem chinesischen Konzern über Werbung.']],
holm:['Darius Holm','Gründer von Holm Orbital, Tech-Milliardär','us',45,9,'m',['*Seine Satelliten liefern Bilder an jeden, der zahlt, auch an Peking.','Ohne seine Raketen fliegt das Militär nichts ins All.','Er hält sich für klüger als jede Regierung und sagt es.']],
raman:['Priya Raman','Gründerin von Lattice AI','us',55,8,'f',['*Ihr System hat Daten aus Regierungsnetzen trainiert, ohne Erlaubnis.','Ihre Software entscheidet bei drei Behörden, wer überprüft wird.','Sie will in die Politik und sucht Verbündete.']],
wei:['Wei Jiahao','Gründer einer Messenger-App','cn',30,8,'m',['*Jede Nachricht auf seiner App landet in einem Rechenzentrum in Guiyang.','Eine Milliarde Menschen benutzen seine App.','Er möchte heimlich in die Schweiz auswandern.']],
orlik:['Konstantin Orlik','Krypto-Milliardär','cy',40,6,'m',['*Über seine Börse fließt Geld russischer Generäle.','Er kann Geld in Minuten unsichtbar machen.','Er hat Angst vor den Leuten, die ihn reich gemacht haben.']],
amira:['Amira Haddad','Medienunternehmerin','ae',50,7,'f',['*Sie bezahlt Influencer in zwölf Ländern für Botschaften aus dem Palast.','Ihr Sender läuft in jedem Café zwischen Kairo und Bagdad.','Sie hasst Teheran persönlich.']],
marlow:['Felix Marlow','Gründer einer Überwachungsfirma','gb',50,7,'m',['*Seine Software steckt in den Telefonen von Journalisten auf vier Kontinenten.','Er verkauft an jeden Staat, der zahlt.','Er hat eine Liste aller Kunden, gut versteckt.']],
larrazo:['Esteban Larrazo','Ölminister','ve',20,9,'m',['*Seine Töchter leben unter falschem Namen in Madrid.','Er führt ein zweites Auftragsbuch für Peking.','Er will den Präsidenten im Frühjahr ablösen.']],
quintero:['Inés Quintero Maza','Oppositionsführerin','ve',55,6,'f',['*Ihr Wahlkampf läuft über eine Bank in Panama.','Sie traut ihrem eigenen Sicherheitschef nicht.','Sie würde für Asyl jede Aussage unterschreiben.']],
berrendo:['Tulio Berrendo','General','ve',30,7,'m',['*Er hat Treibstoff der Armee privat verkauft.','Zwei Brigaden folgen ihm, nicht dem Präsidenten.','Er ist schwer krank und verschweigt es.']],
moazzen:['Farhad Moazzen','Vizeminister für Öl','ir',15,7,'m',['*Er hält Anteile an einer Reederei in Dubai.','Sein Sohn wurde bei Protesten verhaftet.','Er schreibt nachts an einem Brief, den er nie abschickt.']],
sohrabian:['Leila Sohrabian','Zentralbankerin','ir',30,8,'f',['*Sie hat Devisenreserven falsch gemeldet.','Sie hält den Ausstieg aus dem Dollar für Selbstmord.','Sie trifft in Wien regelmäßig einen Diplomaten.']],
kavehpour:['Dariush Kavehpour','Brigadegeneral','ir',5,8,'m',['*Sein Stellvertreter zweigt Geld für Waffen ab, mit seinem Wissen.','Er jagt einen Maulwurf in seinem Stab.','Er verlässt Teheran nie ohne dieselben drei Männer.']],
rubaidi:['Samir al-Rubaidi','Bankier','iq',45,7,'m',['*Er wäscht Geld für drei verfeindete Parteien.','Er besitzt ein Haus in Virginia auf fremden Namen.','Er führt Buch über jede Zahlung seit 2009.']],
hakkar:['Nadia Hakkar','Abgeordnete','iq',40,5,'f',['*Ihr Bruder arbeitet für eine Miliz.','Sie sammelt Unterschriften gegen den Ölvertrag.','Sie hat einen Anschlag überlebt und kennt den Auftraggeber.']],
munaf:['Talib Munaf','Stammesführer','iq',35,7,'m',['*Er hat Pipelines angezapft und beide Seiten bezahlt.','Viertausend Bewaffnete hören auf ihn.','Er will seinen Enkel in den USA operieren lassen.']],
akintola:['Bode Akintola','Armeechef','ng',40,9,'m',['*Er hat hohe Spielschulden in Dubai.','Er plant selbst einen Putsch.','Er hört auf niemanden außer seiner Schwester.']],
bassey:['Ngozi Bassey-Udo','Finanzministerin','ng',45,7,'f',['*Ein Staatskredit ging an die Firma ihres Mannes.','Sie will den Dollar behalten, braucht aber einen Vorwand.','Sie wird abgehört, aber nicht von uns.']],
oduwale:['Femi Oduwale','Ölhändler','ng',50,5,'m',['*Seine Tanker fahren unter drei Flaggen.','Er verkauft jede Information zweimal.','Er hat Angst vor dem Armeechef.']],
dzhaksyb:['Arman Dzhaksylov','Energieminister','kz',30,9,'m',['*Er besitzt ein Konto auf Zypern mit 4,2 Millionen.','Moskau hat Aufnahmen von ihm.','Sein Fahrer ist käuflich.']],
tulegen:['Aigerim Tulegen','Journalistin','kz',35,4,'f',['*Ihre Quelle im Ministerium ist ihr Ehemann.','Sie weiß, wer den letzten Minister vergiftet hat.','Sie wird das Land verlassen, sobald sie kann.']],
hallgart:['Ruprecht Hallgart','Spitzenkandidat Heimatblock','de',30,6,'m',['*Seine Partei nahm Geld aus Belgrad an.','Er verachtet seine eigenen Wähler.','Er hat einen Redenschreiber, der ihn verlassen will.']],
vossberg:['Henrike Vossberg','Spitzenkandidatin Bürgerforum','de',55,7,'f',['*Sie hat eine Doktorarbeit kaufen lassen.','Sie hat dem Verteidigungshaushalt heimlich zugesagt.','Sie misstraut jedem, der ihr zustimmt.']],
wendland:['Tarik Wendland','Spitzenkandidat Sozialer Aufbruch','de',35,6,'m',['*Er war als Student in einer überwachten Gruppe.','Er will alle US-Stützpunkte schließen.','Er schläft seit Wochen kaum.']],
osterkam:['Mira Osterkam','Spitzenkandidatin Klimabund','de',45,5,'f',['*Ihr Mann hält Aktien eines Kohlekonzerns.','Sie würde mit jedem regieren außer dem Heimatblock.','Sie hat interne Umfragen gefälscht.']],
siebold:['Albrecht Siebold','Geheimdienstchef','de',60,6,'m',['*Er hat eine Überwachung ohne Gericht genehmigt.','Er weiß mehr über uns, als er sagt.','Er will vor der Pension noch einen großen Fall.']],
rottmar:['Gesine Rottmar','Stahlunternehmerin','de',50,5,'f',['*Ihr Werk liefert über Umwege nach Russland.','Sie finanziert zwei Parteien gleichzeitig.','Sie sucht einen Käufer, ohne dass es jemand weiß.']],
vauquel:['Claire Vauquel','Investigativreporterin','fr',15,6,'f',['*Sie hat eine Quelle in deinem Dienst.','Ihr Bruder sitzt in Marokko in Haft.','Sie hat Kopien an drei Anwälte verteilt.']],
penhall:['Alistair Penhall','Geheimdienstkoordinator','gb',65,6,'m',['*Er hat eine Operation seines Landes an uns verraten.','Er hält dich für einen Übergang.','Er trinkt, seit seine Frau gestorben ist.']],
tarrant:['Imogen Tarrant','Fondsmanagerin','gb',45,5,'f',['*Sie wettet mit Insiderwissen gegen Währungen.','Ihr größter Kunde sitzt in Riad.','Sie hat eine Versicherung gegen uns hinterlegt.']],
strugan:['Oleg Strugan','Generaloberst','ru',5,8,'m',['*Seine Familie lebt in Limassol.','Er hält den eigenen Präsidenten für schwach.','Er hat jemanden in Washington.']],
perelyg:['Maxim Perelyg','Oligarch','ru',25,6,'m',['*Seine Yacht gehört auf dem Papier einem Toten.','Er will die Seiten wechseln, bevor es andere tun.','Er bezahlt einen Chemiker in Belgrad.']],
liang:['Liang Zhiwen','Handelsvizeminister','cn',10,8,'m',['*Seine Geliebte ist Agentin eines dritten Landes.','Er verantwortet die neuen Ölverträge persönlich.','Ein Fehlschlag würde ihn das Amt kosten.']],
shen:['Shen Muyao','Auslandsspionage','cn',5,8,'f',['*Sie hat einen Bericht an ihre Führung gefälscht.','Sie kennt den Namen deines besten Spitzels.','Sie schickt dir jedes Jahr eine leere Postkarte.']],
yurdag:['Cemal Yurdag','Sicherheitsberater','tr',40,6,'m',['*Er verkauft Drohnen an beide Seiten.','Er will einen Sitz bei Verhandlungen, egal bei welchen.','Er zeichnet jedes Gespräch auf.']],
nawwar:['Fahd bin Nawwar','Prinz','sa',50,8,'m',['*Er plant, den Thronfolger zu umgehen.','Er besitzt Anteile an Ironvale.','Er vergisst keine Beleidigung.']],
haddad:['Yusuf Haddadin','Finanzvermittler','ae',45,5,'m',['*Er hat Kundengelder verloren und verschweigt es.','Er hat für uns, Moskau und Teheran gearbeitet.','Er kann in zwölf Stunden verschwinden.']],
amsler:['Urs Amsler','Privatbankier','ch',55,5,'m',['*Er führt Konten für tote Kunden.','Er hat den Schlüssel zu unseren eigenen Konten kopiert.','Er will, dass seine Tochter nichts davon erfährt.']],
kralik:['Theodor Kralik','Konferenzdiplomat','at',50,5,'m',['*Er verkauft Sitzordnungen und Mitschriften.','Er hat den Ölstaaten den Gipfel organisiert.','Er hält sich für unentbehrlich.']],
ioannou:['Despina Ioannou','Anwältin','cy',40,4,'f',['*Sie hat 300 Briefkastenfirmen auf ihre Haushälterin angemeldet.','Sie kennt die Eigentümer unserer Tarnfirmen.','Sie verhandelt mit einer Journalistin.']],
calloway:['Ruth Calloway','Senatorin, Geheimdienstausschuss','us',40,8,'f',['*Ihr Sohn wurde durch eine Intervention nicht angeklagt.','Sie hat deinen Vorgänger zum Rücktritt gezwungen.','Sie will Präsidentin werden.']],
hutchens:['Dale Hutchens','Abgeordneter','us',35,5,'m',['*Er hat Wahlkampfgeld verspielt.','Er bekommt Dossiers aus unbekannter Quelle.','Er glaubt wirklich, was er sagt.']],
thayer:['Marcus Thayer','Stabschef im Weißen Haus','us',60,7,'m',['*Er hat eine Anweisung des Präsidenten vernichtet.','Er sucht bereits deinen Nachfolger.','Er schuldet Ellery seine Karriere.']],
ellery:['Graham Ellery','Vorstand Meridian Oil','us',55,7,'m',['*Er hat Bohrdaten gefälscht.','Er bezahlt Minister in vier Ländern.','Er will einen Krieg, aber einen kurzen.']],
lockhart:['Judith Lockhart','Vorstand Ironvale','us',50,6,'f',['*Ihre Raketen versagten im Test.','Sie liefert auch an unsere Gegner.','Sie hat ein Essen mit Senatorin Calloway verschwiegen.']],
crewe:['Nathan Crewe','Gründer Helix','us',45,7,'m',['*Helix verkauft Standortdaten an Peking.','Er hat eine Hintertür, die wir nicht kennen.','Er plant, in die Politik zu gehen.']],
praeger:['Owen Praeger','Analyst im Dienst','us',60,4,'m',['*Er hat Akten mit nach Hause genommen.','Er schläft nicht mehr.','Er hat Dana Whitlock zweimal angerufen.']],
whitlock:['Dana Whitlock','Reporterin','us',15,6,'f',['*Eine ihrer Quellen war erfunden.','Sie hat ein Bild von dir.','Ihr Verlag steht vor dem Verkauf.']],
arboleda:['Mateo Arboleda','Oppositionsführer','co',30,7,'m',['*Seine Leibwächter kommen aus einem Kartell.','Er will die US-Basis schließen.','Er glaubt, er werde nicht alt.']],
fontoura:['Beatriz Fontoura','Außenministerin','br',45,6,'f',['*Sie hat einen Gipfel abgehört.','Sie vermittelt zwischen den Ölstaaten.','Sie lässt sich nicht drohen.']],
barragan:['Ulises Barragán','Polizeichef','mx',35,5,'m',['*Er hat zwei Gehälter, eines davon in bar.','Er hat einen unserer Männer verschwinden lassen.','Er will in das Schutzprogramm.']],
sandoval:['Ricardo Pym','Kanaldirektor','pa',55,5,'m',['*Er hat Schiffe ungeprüft durchgelassen.','Er verhandelt mit einem chinesischen Hafenbetreiber.','Er hat einen Generalschlüssel zu allem.']],
mbuyi:['Joseph Mbuyi','Rebellenkommandeur','cd',30,6,'m',['*Seine Minen beliefern Helix.','Er nimmt Waffen von jedem.','Er war früher Lehrer.']],
tessema:['Selam Tessema','Vermittlerin','et',50,5,'f',['*Sie hat ein Abkommen im Namen Toter unterschrieben.','Sie kennt jeden Rebellenchef beim Vornamen.','Sie hat sich uns nie ganz angeboten.']],
minakawa:['Haruto Minakawa','Reeder','jp',50,4,'m',['*Seine Schiffe schalten vor Iran den Sender ab.','Er verliert jeden Monat Millionen.','Er sucht einen Staat, der ihn rettet.']]};
export const SPIES0=[['Viper','iq',75],['Libelle','ng',70],['Kranich','kz',60],['Rabe','co',70]];
export const SPYNAMES=['Falter','Marder','Otter','Habicht','Sperling','Natter','Luchs','Reiher','Dachs','Iltis','Schwalbe','Hecht'];
export const ROLES={L:'Leitung',M:'Militär',S:'Spionage und Medien'};
export const RANKS=['Anwärter','Offizier','Abteilungsleiter','Direktor','Schattendirektor'];
export const RANKXP=[0,40,130,300,650];
// Aktionen: n Name, st Stufe, c Kosten, d Tage, r Risiko 1-3, role, a Freigabe, t Ziel p/l, k Beschreibung, ch Grundchance, bl Schwarzgeld
export const ACTS={
watch:{n:'Überwachen',st:1,c:6,d:3,r:1,role:'S',t:'p',k:'Deckt eine Information in der Akte auf',ch:85},
gossip:{n:'Gerücht streuen',st:1,c:8,d:4,r:1,role:'S',t:'p',k:'Schwächt den Einfluss der Person',ch:75},
dipl:{n:'Diplomaten schicken',st:1,c:10,d:5,r:1,role:'L',t:'l',k:'Verbessert langsam die Haltung des Landes',ch:80},
recruit:{n:'Spitzel anwerben',st:1,c:20,d:5,r:1,role:'S',t:'l',k:'Neuer Spitzel vor Ort',ch:75},
aid:{n:'Hilfsgelder zahlen',st:1,c:30,d:6,r:1,role:'L',t:'l',k:'Teuer, offiziell und unauffällig',ch:92},
drill:{n:'Manöver abhalten',st:1,c:22,d:5,r:1,role:'M',t:'l',k:'Einschüchterung vor der Küste',ch:75},
bribe:{n:'Bestechen',st:2,c:40,d:4,r:2,role:'S',t:'p',k:'Macht die Person gefügig, vorerst',ch:70,bl:1},
black:{n:'Erpressen',st:2,c:5,d:3,r:2,role:'S',t:'p',k:'Braucht belastendes Material',ch:78},
smear:{n:'Verleumden',st:2,c:18,d:6,r:2,role:'S',t:'p',k:'Zerstört den Ruf über die Medien',ch:72},
front:{n:'Tarnfirma gründen',st:1,c:25,d:6,r:1,role:'L',t:'l',k:'Baut die Tarnfirmen im Land eine Stufe aus',ch:82},
tap:{n:'Regierung abhören',st:2,c:25,d:5,r:2,role:'S',a:1,t:'l',k:'Deckt Akten auf, heikel bei Verbündeten',ch:72},
press:{n:'Presse lenken',st:2,c:20,d:5,r:1,role:'S',t:'l',k:'Stellt Geheimhaltung wieder her',ch:78},
train:{n:'Ausbilder entsenden',st:2,c:30,d:8,r:2,role:'M',t:'l',k:'Bindet die Armee des Landes an euch',ch:74},
elect:{n:'Wahl beeinflussen',st:3,c:60,d:12,r:3,role:'S',a:1,t:'l',k:'Verschiebt die Macht dauerhaft',ch:62,bl:1},
strike:{n:'Streik finanzieren',st:3,c:35,d:8,r:2,role:'L',t:'l',k:'Legt die Wirtschaft lahm',ch:70,bl:1},
curr:{n:'Währung angreifen',st:3,c:55,d:6,r:2,role:'L',a:1,t:'l',k:'Zwingt das Land an den Verhandlungstisch',ch:66},
sabo:{n:'Sabotage',st:3,c:30,d:5,r:3,role:'M',t:'l',k:'Anlagen fallen aus, Ölpreis steigt',ch:68},
kidnap:{n:'Entführen',st:3,c:35,d:4,r:3,role:'M',a:1,t:'p',k:'Die Person verschwindet und redet',ch:60,bl:1},
arm:{n:'Opposition bewaffnen',st:3,c:50,d:10,r:3,role:'M',a:1,t:'l',k:'Druck auf die Regierung, kaum kontrollierbar',ch:64,bl:1},
kill:{n:'Ausschalten: offener Anschlag',st:4,c:25,d:3,r:3,role:'M',a:1,t:'p',k:'Schnell und billig. Jeder wird fragen, wer es war.',ch:66,bl:1},
killa:{n:'Ausschalten: Unfall',st:4,c:45,d:6,r:3,role:'M',a:1,t:'p',k:'Teuer und langsam. Wenig Verdacht.',ch:58,bl:1},
killk:{n:'Ausschalten: Krankheit',st:4,c:60,d:10,r:3,role:'S',a:1,t:'p',k:'Sehr teuer, sehr langsam. Fast kein Verdacht.',ch:54,bl:1},
killv:{n:'Ausschalten: Verschwinden',st:4,c:30,d:4,r:3,role:'M',a:1,t:'p',k:'Die Person ist weg. Die Fragen bleiben.',ch:62,bl:1},
elprom:{n:'Kandidat fördern',st:1,c:25,d:6,r:1,role:'L',t:'p',k:'Geld, Berater und gute Presse für einen Kandidaten',ch:76},
eldon:{n:'Spender lenken',st:2,c:30,d:5,r:1,role:'L',t:'p',k:'Große Spender wechseln zu diesem Kandidaten',ch:70,bl:1},
elscan:{n:'Skandal streuen',st:2,c:15,d:4,r:2,role:'S',t:'p',k:'Belastendes über diesen Kandidaten in Umlauf bringen',ch:66},
elpoll:{n:'Umfragen fälschen',st:2,c:12,d:3,r:2,role:'S',t:'p',k:'Gefälschte Umfragen erzeugen einen Sog für diesen Kandidaten',ch:72},
inflp:{n:'Influencer: Stimmung für',st:1,c:6,d:3,r:1,role:'S',t:'p',k:'Unsere Influencer werben für diesen Kandidaten',ch:80},
inflc:{n:'Influencer: Stimmung gegen',st:1,c:6,d:3,r:1,role:'S',t:'p',k:'Unsere Influencer machen gegen diesen Kandidaten Stimmung',ch:78},
coup:{n:'Putsch',st:4,c:120,d:14,r:3,role:'M',a:1,t:'l',k:'Neue Regierung, hoher Preis bei Scheitern',ch:48,bl:1},
crisis:{n:'Krise inszenieren',st:4,c:70,d:8,r:3,role:'S',a:1,t:'l',k:'Ein Vorwand für alles Weitere',ch:60,bl:1},
raid:{n:'Militärschlag',st:4,c:90,d:3,r:3,role:'M',a:1,t:'l',k:'Offen, schnell, unumkehrbar',ch:72},
hunt:{n:'Fremdes Netz aufrollen',st:2,c:20,d:5,r:2,role:'S',t:'l',k:'Schwächt das Netz eines Gegners im Land',ch:70},
expel:{n:'Fremde Agenten ausweisen lassen',st:1,c:10,d:4,r:1,role:'L',t:'l',k:'Die Regierung weist Leute eines Gegners aus',ch:66},
hit:{n:'Stützpunkt zerschlagen',st:3,c:35,d:3,r:3,role:'M',a:1,t:'l',k:'Zerschlägt das Netz eines Gegners, laut und teuer',ch:64},
war:{n:'Krieg anzetteln',st:4,c:150,d:20,r:3,role:'M',a:1,t:'l',k:'Verändert eine Region für Jahre',ch:55,bl:1}};
export const UPS={slots:{n:'Einsatzzentrale',k:'Eine weitere Aktion gleichzeitig',max:3,c:[60,110,180]},net:{n:'Spitzelnetz',k:'Mehr Spitzel, treuer',max:3,c:[40,80,140]},tech:{n:'Technik',k:'Bessere Erfolgschancen, schaltet Abhören frei',max:3,c:[50,100,170]},shell:{n:'Briefkästen',k:'Mehr Schwarzgeld, weniger Spuren',max:3,c:[50,90,150]}};
// Geheimaufträge: [Text, Typ, Ziel, Anzahl]
export const SECRETS={
L:[['Sorge dafür, dass Hilfsgelder fließen. Dein Name soll in drei Hauptstädten gut klingen.','act','aid',2],['Der Stabschef will Ergebnisse ohne Blut. Lehne zwei Freigaben ab.','deny','',2],['Halte die Kasse über 250 Millionen.','bud','',250],['Schicke Diplomaten nach Riad. Frag nicht, warum.','actl','dipl:sa',1],['Gründe zwei Tarnfirmen. Eine davon wird einmal dir gehören.','act','front',2],['Bringe Großbritannien dazu, uns blind zu vertrauen.','att','gb',85],['Sammle alles über Senatorin Calloway.','know','calloway',2],['Sorge für ruhige Monate. Geheimhaltung über 85.','secr','',85],['Gib drei Freigaben. Alle sollen in deiner Schuld stehen.','grant','',3],['Bringe den Einfluss auf 60.','infl','',60]],
M:[['Zeige Stärke. Zwei Manöver, egal wo.','act','drill',2],['Ironvale braucht einen Beweis. Führe eine Sabotage durch.','act','sabo',1],['Bilde eine fremde Armee aus. Sie wird sich erinnern.','act','train',2],['Finde heraus, was General Strugan verbirgt.','know','strugan',2],['Lass niemanden über dich bestimmen. Nutze einen Freigabecode.','code','',1],['Polen soll ohne Zögern folgen.','att','pl',82],['Halte den Dienst im Rücken. Ansehen des Militärs über 75.','stand','M',75],['Verweigere eine Freigabe, die du für falsch hältst.','deny','',1],['Finde heraus, was Judith Lockhart verschweigt.','know','lockhart',2],['Bringe Schwarzgeld auf 80 Millionen.','blk','',80]],
S:[['Fülle die Archive. Vier Überwachungen.','act','watch',4],['Wirb zwei neue Spitzel an. Die anderen müssen ihre Namen nicht kennen.','act','recruit',2],['Finde heraus, was Claire Vauquel weiß.','know','vauquel',2],['Bring eine Regierung zum Schweigen: Lenke zweimal die Presse.','act','press',2],['Höre einen Verbündeten ab: Deutschland.','actl','tap:de',1],['Halte deine Quellen zusammen. Ansehen der Spionage über 75.','stand','S',75],['Sammle alles über Nathan Crewe.','know','crewe',3],['Erpresse jemanden, nur um zu wissen, dass du es kannst.','act','black',1],['Österreich soll wegsehen, wenn wir arbeiten.','att','at',70],['Streue drei Gerüchte.','act','gossip',3]]};
// Kapitelvorlagen nach Kapitel 2
export const CHAPS=[
{id:'wahl',n:'Die Wahl in {L}',k:'{L} wählt. Sorgt dafür, dass die nächste Regierung auf euch hört.',days:150,lands:['br','pl','in','co','ph','fr','mx','za'],g:'att',min:68},
{id:'rohstoff',n:'Das Metall',k:'In {L} liegt, was jede Batterie der Welt braucht. Der Vertrag darf nicht nach Peking gehen.',days:140,lands:['cd','id','kz','za','ma'],g:'att',min:64},
{id:'verrat',n:'Der Maulwurf',k:'Jemand verkauft unsere Akten. Überwacht, hört ab, bis der Kreis klein genug ist.',days:90,lands:['us'],g:'prog',acts:['watch','tap','black','press'],need:9},
{id:'wkrieg',n:'Der leise Krieg',k:'{L} greift unsere Konzerne an. Antwortet mit Streiks, Sabotage und Währungsangriffen, bis es einlenkt.',days:150,lands:['cn','ru','tr','ve','ir'],g:'prog',acts:['strike','sabo','curr','smear','bribe'],need:7,at:1},
{id:'stell',n:'Fremder Boden',k:'In {L} kämpfen andere für uns und andere gegen uns. Unsere Seite muss halten.',days:160,lands:['cd','lb','et','pk','ge'],g:'prog',acts:['train','arm','aid','raid','drill','recruit'],need:7,at:1},
{id:'leak',n:'Das Leck',k:'Tausende Seiten sind draußen. Bringt die Geheimhaltung bis zum Stichtag über 75.',days:100,lands:['us'],g:'secr',min:75,hit:-30}];

Object.assign(PERSONS,P1,P2,P3,P4,P5,P6);
// Kategorie: P Politik, M Militär und Sicherheit, W Wirtschaft, I Medien und Influencer, J Justiz
export const CATS={P:'Politik',M:'Militär und Sicherheit',W:'Wirtschaft',I:'Medien und Influencer',J:'Justiz'};
export function catOf(k){const p=PERSONS[k];if(p[7])return p[7];const r=p[1];
 if(/Influencer|Reporter|Journalist|Medien|Sender|Moderator/.test(r))return'I';
 if(/Anwalt|Anwältin|Richter|Staatsanwalt/.test(r))return'J';
 if(/General|Armee|Admiral|Oberst|Geheimdienst|Spionage|Polizei|Analyst|Rebellen|Sicherheitsberater|Brigade/.test(r))return'M';
 if(/Minister|Senator|Abgeordnete|Stabschef|Oppositions|Spitzenkandidat|Präsident|Prinz|Diplomat|Vermittlerin|Stammesführer|Kanzler/.test(r))return'P';
 return'W'}
