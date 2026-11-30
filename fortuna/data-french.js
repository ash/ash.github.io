// Leerwoorden Frans, transcribed from the "Apprendre" boxes of the French book (Unité 2, pp. 81–85; photos of 2026-11-09 and 2026-11-30).
// Same line format as data.js:  french [note] = meaning | sense 2 {italic remark}
// Lessons marked phrases: true hold whole sentences: they are checked as one answer and left out of the Woordenboek.
// Lessons marked forms: true hold verb forms: the Dutch pronoun counts (ik weet ≠ jij weet) and they are left out of the Woordenboek.
// A chapter in two parts gives each part a `short` name for its chip.
// French punctuation keeps its space before ? and !, written as a no-break space ( ).

// Gender is given as a [note] where the article does not show it (l’…, les …).
const FRENCH_LESSONS_RAW = [
{ id: "1", chapter: 1, kind: "les", title: "Apprendre 1 – Vocabulaire thématique", subtitle: "Vocabulaire thématique", words: `
déménager = verhuizen
la langue maternelle = de moedertaal
la langue étrangère = de buitenlandse taal
la compréhension = het begrip
l’étranger [m] = het buitenland
francophone = Franstalig
la nationalité = de nationaliteit
parler couramment = vloeiend spreken
la communication = de communicatie
apprendre = leren
mondial(e) = wereld-
international(e) = internationaal
européen, européenne = Europees
l’échange [m] = de uitwisseling
la profession = het beroep
la filière = het profiel
choisir = kiezen
l’option [f] = het keuzevak
le bac = het eindexamen
les études [f pl] = de studie
faire des études = studeren
la formation = de opleiding
l’entreprise [f] = de onderneming
l’économie [f] = de economie
le commerce = de handel
`},
{ id: "2", chapter: 2, kind: "les", title: "Apprendre 2 – Lire – vocabulaire", subtitle: "Lire · vocabulaire", words: `
le boulot = het werk
le rêve = de droom
devenir = worden
le monde entier = de hele wereld
depuis = sinds
ainé = oudste
se rappeler = zich herinneren
l’assiette [f] = het bord
vers = naar
recevoir [reçu] = ontvangen
être bouleversé = van streek zijn
l’expérience [f] = de ervaring
inoubliable = onvergetelijk
le spectateur = de toeschouwer
comme = omdat {aan het begin van de zin}
souvent = vaak
un étranger, une étrangère = een buitenlander, een buitenlandse
de plus en plus = steeds meer
supplémentaire = extra
malgré = ondanks
de mieux en mieux = steeds beter
ressembler à = lijken op
rendre = maken, teruggeven
incertain(e) = onzeker
la persévérance = het doorzettingsvermogen
`},
{ id: "3", chapter: 3, kind: "les", short: "Savoir", title: "Apprendre 3 – Grammaire I – savoir", subtitle: "Grammaire · savoir", forms: true, words: `
savoir = weten, kunnen {iets geleerd hebben}
je sais = ik weet
tu sais = jij weet
il/elle/on sait = hij/zij/men weet
nous savons = wij weten
vous savez = jullie weten, u weet
ils/elles savent = zij weten
je savais [imparfait] = ik wist
tu savais [imparfait] = jij wist
il/elle/on savait [imparfait] = hij/zij/men wist
nous savions [imparfait] = wij wisten
vous saviez [imparfait] = jullie wisten, u wist
ils/elles savaient [imparfait] = zij wisten
j’ai su [passé composé] = ik heb geweten
tu as su [passé composé] = jij hebt geweten
il/elle/on a su [passé composé] = hij/zij/men heeft geweten
nous avons su [passé composé] = wij hebben geweten
vous avez su [passé composé] = jullie hebben geweten, u heeft geweten
ils/elles ont su [passé composé] = zij hebben geweten
`},
{ id: "3Z", chapter: 3, kind: "les", short: "Zinnen", title: "Apprendre 3 – Grammaire I – zinnen met savoir", subtitle: "Grammaire · zinnen", phrases: true, words: `
Je sais que ça ne va pas être facile. = Ik weet dat het niet makkelijk zal zijn.
Il n’a jamais su que Luc avait une sœur. = Hij heeft nooit geweten dat Luc een zus had.
Elles savaient que j’avais seize ans. = Zij wisten dat ik zestien jaar was.
Alex, tu sais nager ? = Alex, kun jij zwemmen?
Ma sœur sait conduire une voiture. = Mijn zus kan autorijden.
`},
{ id: "4", chapter: 4, kind: "les", title: "Apprendre 4 – Écouter – vocabulaire", subtitle: "Écouter · vocabulaire", words: `
se débrouiller = zich redden
prendre la parole = het woord nemen
bienvenue = welkom
aider = helpen
lentement = langzaam
le passeport = het paspoort
la carte de crédit = de creditcard
se trouver = zich bevinden
la clé = de sleutel
l’ascenseur [m] = de lift
au fond de = aan het eind van
le couloir = de gang
complètement = compleet
servir = serveren
le séjour = het verblijf
il y a un an = een jaar geleden
ouvrir = openen
le changement = de verandering
certainement = zeker
semblable = vergelijkbaar
la récré(ation) = de pauze
au début = in het begin
seulement = alleen maar
ça ne suffit pas = dat is niet genoeg
se faire des amis = vrienden maken
`},
{ id: "5", chapter: 5, kind: "les", short: "Futur", title: "Apprendre 5 – Grammaire II – futur en futur du passé", subtitle: "Grammaire · futur", forms: true, words: `
je partirai = ik zal vertrekken
tu partiras = jij zult vertrekken
il/elle/on partira = hij/zij/men zal vertrekken
nous partirons = wij zullen vertrekken
vous partirez = jullie zullen vertrekken, u zult vertrekken
ils/elles partiront = zij zullen vertrekken
je vendrai = ik zal verkopen {vendre: de -e vervalt}
je partirais = ik zou vertrekken
tu partirais = jij zou vertrekken
il/elle/on partirait = hij/zij/men zou vertrekken
nous partirions = wij zouden vertrekken
vous partiriez = jullie zouden vertrekken, u zou vertrekken
ils/elles partiraient = zij zouden vertrekken
je serai [être] = ik zal zijn
j’aurai [avoir] = ik zal hebben
je ferai [faire] = ik zal doen, ik zal maken
j’irai [aller] = ik zal gaan
je voudrai [vouloir] = ik zal willen
je pourrai [pouvoir] = ik zal kunnen
je viendrai [venir] = ik zal komen
je serais [être] = ik zou zijn
j’aurais [avoir] = ik zou hebben
je ferais [faire] = ik zou doen, ik zou maken
j’irais [aller] = ik zou gaan
je voudrais [vouloir] = ik zou willen
je pourrais [pouvoir] = ik zou kunnen
je viendrais [venir] = ik zou komen
`},
{ id: "5Z", chapter: 5, kind: "les", short: "Zinnen", title: "Apprendre 5 – Grammaire II – zinnen", subtitle: "Grammaire · zinnen", phrases: true, words: `
Lara déménagera l’année prochaine. = Lara zal volgend jaar verhuizen.
Mes parents ne parleront jamais français. = Mijn ouders zullen nooit Frans spreken.
Je voudrais l’addition, s’il vous plaît. = Ik zou graag de rekening willen, alstublieft.
J’aimerais devenir prof. = Ik zou het leuk vinden om leraar te worden.
`},
{ id: "6", chapter: 6, kind: "les", title: "Apprendre 6 – Parler – vocabulaire", subtitle: "Parler · vocabulaire", words: `
tout = alles
le/la camarade de classe = de klasgenoot
le cours = de les
donc = dus
si = jawel
la journée scolaire = de schooldag
longtemps = lang {van tijd}
à midi = om twaalf uur ’s middags
oser = durven
l’erreur [f] = de fout, de vergissing
sociable = sociaal
quelque temps = een tijdje
retourner = teruggaan
passer en = overgaan naar
la société = de maatschappij
scientifique = wetenschappelijk
à côté de = naast
une langue ancienne = een klassieke taal
le grec = Grieks
le latin = Latijn
suivre = volgen
la décision = de beslissing
le choix = de keuze
réfléchir = nadenken
l’avenir [m] = de toekomst
`},
{ id: "7", chapter: 7, kind: "les", title: "Apprendre 7 – Parler – phrases", subtitle: "Parler · phrases", phrases: true, words: `
Tu trouves ça difficile de parler une langue étrangère ? = Vind je het moeilijk om een buitenlandse taal te spreken?
Je ne comprends pas très bien parce qu’il parle très vite. = Ik begrijp het niet zo goed omdat hij erg snel praat.
C’est super de vivre quelque temps dans un autre pays. = Het is geweldig om een tijdje in een ander land te wonen.
Maintenant, je me débrouille bien en français. = Ik red me nu goed in het Frans.
Cette année, je dois choisir une filière. = Dit jaar moet ik een profiel kiezen.
Je ne sais pas encore, j’hésite entre NT et NG. = Ik weet het nog niet, ik twijfel tussen NT en NG.
Je suis fort(e) en langues, mais faible en géographie. = Ik ben goed in talen, maar slecht in aardrijkskunde.
Je laisse tomber l’allemand, car c’est trop difficile. = Ik laat Duits vallen, want het is te moeilijk.
Tu veux faire des études d’histoire ? = Wil je een studie geschiedenis doen?
Je voudrais devenir architecte. = Ik zou graag architect willen worden.
`},
{ id: "8", chapter: 8, kind: "les", title: "Apprendre 8 – Écrire – vocabulaire", subtitle: "Écrire · vocabulaire", words: `
le programme d’échange = het uitwisselingsprogramma
proposer = voorstellen
cher, chère = beste {aanhef mail}
entre = tussen
avoir lieu = plaatsvinden
au mois de = in de maand
content = blij, tevreden
auparavant = eerder
la famille d’accueil = het gastgezin
les coordonnées [f pl] = de persoonsgegevens
se présenter = zich voorstellen
environ = ongeveer
le cuir = het leer
ancien, ancienne = oud
vivre = leven, wonen
jouer aux jeux vidéo = gamen
plus tard = later
parce que = omdat
améliorer = verbeteren
le mot = het woord
se demander = zich afvragen
plein de = volop
ensemble = samen
s’entendre avec = met elkaar kunnen opschieten
vite = snel
amitiés = groetjes
`},
{ id: "9", chapter: 9, kind: "les", title: "Apprendre 9 – Écrire – phrases", subtitle: "Écrire · phrases", phrases: true, words: `
Elle participera à un programme d’échange. = Ze zal meedoen aan een uitwisselingsprogramma.
L’échange aura lieu au mois de septembre. = De uitwisseling zal plaatsvinden in de maand september.
J’écris ce mail pour me présenter. = Ik schrijf deze e-mail om me voor te stellen.
Au collège, j’ai français depuis trois ans. = Op school heb ik sinds drie jaar Frans.
Je voudrais améliorer mon niveau d’anglais. = Ik zou graag mijn niveau van het Engels willen verbeteren.
Tu peux me parler de tes camarades de classe ? = Kun je me vertellen over je klasgenoten?
Ce n’est pas la première fois que je vais à l’étranger. = Het is niet de eerste keer dat ik naar het buitenland ga.
J’adore voyager. = Ik ben dol op reizen.
J’ai très envie de te montrer mon pays. = Ik heb veel zin om je mijn land te laten zien.
J’espère qu’on s’entendra bien. = Ik hoop dat wij het goed met elkaar zullen kunnen vinden.
`},
{ id: "10", chapter: 10, kind: "les", title: "Apprendre 10 – Grammaire lexicale – vraagzinnen", subtitle: "Vraagzinnen", phrases: true, words: `
Tu vas au concert demain ? = Ga jij morgen naar het concert? {intonatie}
Est-ce que tu vas au concert demain ? = Ga jij morgen naar het concert? {met est-ce que}
Quand est-ce que tu vas au concert ? = Wanneer ga jij naar het concert? {met est-ce que}
Vas-tu au concert demain ? = Ga jij morgen naar het concert? {inversie}
`},
];
