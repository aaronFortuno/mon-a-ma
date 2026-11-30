window.quaderns ??= [];
window.variantsMaterials ??= {};

{
  const p = text => ({ type: 'paragraph', text });
  const passos = (...items) => ({ type: 'steps', items });
  const repte = (title, text) => ({ type: 'note', kind: 'prova', title, text });
  const taula = (headers, rows, rowHeadingWidth) => ({ type: 'table', headers, rows, rowHeadingWidth });
  const sabers = ['XTEC · Sabers de Medi de 3r i 4t', 'https://xtec.gencat.cat/web/.content/curriculum/primaria/curriculum-175-2022/Coneixement-del-Medi-Natural-Social-i-Cultural.pdf#page=18'];

  function apartat(id, title, essencial, lectura, suport = [], relatedFigureIds = []) {
    return {
      id, title, suport,
      blocks: [{ ...p(essencial), core: true }, ...lectura],
      ...(relatedFigureIds.length ? { relatedFigureIds } : {}),
    };
  }

  function fitxa({ code, id, title, theme, description, intro, curriculum, sources = [], apartats, ampliacio, coverFigure, figures, figureStyles }) {
    const sections = apartats.map(({ suport, ...section }) => section);
    window.quaderns.push({
      code, id, title, theme, description, lang: 'ca', subject: 'Medi', cycle: 'p2',
      status: 'en-desenvolupament', difficulty: 'Intermèdia',
      curriculum: curriculum.map(([row, section, note]) => ({ row: 'medi:' + row, section, note })),
      sources: [sabers, ...sources],
      ...(figureStyles ? { figureStyles } : {}),
      chapters: [{ id, title, intro, sections, reserveUnillustratedFigures: false, ...(figures ? { coverFigure, figures } : {}) }],
    });
    window.variantsMaterials[code] = {
      [id]: {
        suport: { sections: Object.fromEntries(apartats.map(section => [section.id, section.suport])) },
        ampliacio: { sections: { [sections.at(-1).id]: [ampliacio] } },
      },
    };
  }

  fitxa({
    code: 'M130', id: 'investigar-al-pati', title: 'Què podem investigar al pati?', theme: 'Indagació',
    description: 'Fes una pregunta que es pugui comprovar i compara dos recomptes fets al pati.',
    intro: 'L’Ona i en Nil veuen fulles seques a terra. Volen saber en quin de dos llocs n’hi ha més: a prop de l’arbre o al costat del porxo.',
    curriculum: [['indagacio', 'registre', 'Formula una pregunta investigable, recull dades comparables i comunica què indiquen.']],
    coverFigure: "dos-espais-del-mateix-pati",
    figureStyles: [
      {"id":"pla","label":"Pla","description":"Situa els dos quadrats del pati i els punts de referència."},
      {"id":"atles","label":"Atles","description":"Compta les fulles a cadascun dels dos quadrats."},
    ],
    figures: [
      {
        "id": "dos-espais-del-mateix-pati",
        "section": "pregunta",
        "name": "Dos espais del mateix pati",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "variants": {
          "pla": {
            "src": "illustracions/m130/dos-espais-del-mateix-pati-pla.png",
            "thumbnail": "illustracions/m130/miniatures/dos-espais-del-mateix-pati-pla.jpg",
            "alt": "Plànol d’un pati fictici. El quadrat A és a prop de l’arbre i el quadrat B és davant del porxo. Tots dos fan un metre de costat.",
            "caption": "Situa els quadrats A i B i digues quin punt de referència ajuda a trobar cadascun.",
            "credit": "Món a mà · Planta didàctica a partir de la geometria de la maqueta."
          },
          "atles": {
            "src": "illustracions/m130/dos-espais-del-mateix-pati-atles.png",
            "thumbnail": "illustracions/m130/miniatures/dos-espais-del-mateix-pati-atles.jpg",
            "alt": "Dues vistes del mateix pati des de l’altura dels infants. La corda A encercla set fulles senceres prop de l’arbre i la corda B n’encercla tres al costat del porxo.",
            "caption": "Compta les fulles senceres que queden dins de cada corda i apunta els dos recomptes.",
            "credit": "Món a mà · Reconstrucció tridimensional original d’un pati fictici."
          }
        },
        "ratio": 2280 / 1390
      },
      {
        "id": "del-recompte-a-la-conclusio",
        "section": "registre",
        "name": "Del recompte a la conclusió",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "src": "illustracions/m130/del-recompte-a-la-conclusio.png",
        "thumbnail": "illustracions/m130/miniatures/del-recompte-a-la-conclusio.jpg",
        "alt": "Registre del mateix matí. S’han comptat set fulles senceres a A, prop de l’arbre, i tres a B, al costat del porxo. Hi ha dues preguntes amb espai per escriure.",
        "caption": "Escriu què indica el recompte d’aquell matí i què tornaries a observar un altre dia.",
        "credit": "Món a mà · Dades d’una observació imaginada.",
        "ratio": 2280 / 1330
      },
    ],
    apartats: [
      apartat('pregunta', 'Què volem saber?',
        'Una **pregunta investigable** es pot respondre amb observacions o mesures. Podem preguntar: «En quin dels dos quadrats del pati trobarem més fulles seques senceres aquest matí?»',
        [p('Abans de sortir, cadascú fa una **predicció**. L’Ona creu que en trobarà més a prop de l’arbre perquè les fulles hi cauen sovint. Després ho comprovarà.')],
        [p('Acaba la frase: «Crec que hi haurà més fulles a…».')]),
      apartat('comptar', 'Com ho comptarem?',
        'Fem servir **dos quadrats iguals**, cadascun d’un metre de costat. Comptem només les fulles seques senceres que hi ha dins de cada quadrat.',
        [p('Marquem A a prop de l’arbre i B al costat del porxo. Fem els dos recomptes el mateix matí i apuntem cada nombre abans de canviar de lloc. Si trobem un tros de fulla, apliquem a tots dos llocs la mateixa regla i el deixem fora del recompte.')],
        [passos('Localitza A i B.', 'Assenyala els dos quadrats de la mateixa mida.', 'Decideix si un tros de fulla entra al recompte.')],
        [{ id: 'dos-espais-del-mateix-pati', style: 'Atles' }]),
      apartat('registre', 'Què ens diu el recompte?',
        'El **registre** guarda allò que hem observat. En aquest exemple imaginat han comptat **7 fulles** a prop de l’arbre i **3 fulles** al costat del porxo.',
        [taula(['Espai', 'Fulles senceres'], [['A · Arbre', '7'], ['B · Porxo', '3']], 40),
          repte('Explica què has trobat', 'Escriu en quin quadrat hi havia més fulles aquell matí i quantes més. Dibuixa on posaries els quadrats per comprovar si el resultat es repeteix un altre dia.')],
        [passos('Encercla el nombre més gran: 7 o 3.', 'Completa: «Aquell matí vam trobar més fulles a…».', 'Digues què tornaries a comptar un altre dia.')]),
    ],
    ampliacio: repte('Un segon recompte', 'Un altre matí troben 4 fulles a A i 5 a B. Compara els dos dies i explica què pots dir de cada matí. Quina nova observació t’ajudaria a saber si passar un dia amb vent fa variar els recomptes?'),
  });

  fitxa({
    code: 'M131', id: 'qui-viu-en-una-bassa', title: 'Qui viu en una bassa i què hi necessita?', theme: 'Éssers vius',
    description: 'Relaciona tres éssers vius amb l’aigua, l’aire i el fang humit d’una mateixa bassa.',
    intro: 'Ens aturem a la vora d’una bassa. A primer cop d’ull, veiem plantes al marge. Quan mirem més a poc a poc, descobrim moviment damunt de l’aigua i a sota.',
    curriculum: [['vida', 'relacions', 'Relaciona organismes d’una bassa amb els elements del medi que necessiten.']],
    sources: [
      ['AMB · La bassa com a ecosistema i recurs educatiu', 'https://www.amb.cat/ca/web/territori/projectes-oberts/detall/-/projecteobert/la-bassa--un-ecosistema-al-jardi-de-papallones/7064283/11656'],
      ['Natural History Museum · Vida i hàbitats a la bassa', 'https://www.nhm.ac.uk/discover/pond-life-facts-about-habitats-plants-animals.html'],
    ],
    coverFigure: "una-bassa-en-tres-espais",
    figureStyles: [
      {"id":"pla","label":"Pla","description":"Llegeix el tall per situar tres éssers vius."},
      {"id":"atles","label":"Atles","description":"Examina els detalls de la bassa per reconèixer els tres éssers vius."},
    ],
    figures: [
      {
        "id": "una-bassa-en-tres-espais",
        "section": "espais",
        "name": "Una bassa en tres espais",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "variants": {
          "pla": {
            "src": "illustracions/m131/una-bassa-en-tres-espais-pla.png",
            "thumbnail": "illustracions/m131/miniatures/una-bassa-en-tres-espais-pla.jpg",
            "alt": "Tall de la mateixa bassa. A és la boga arrelada a la vora amb fang, B és una libèl·lula volant i C és un capgròs sota l’aigua.",
            "caption": "Situa A, B i C. Quina lletra correspon a la vora, quina a l’aire i quina a dins de l’aigua?",
            "credit": "Món a mà · Tall didàctic amb la mateixa riba i les mateixes ubicacions de la reconstrucció."
          },
          "atles": {
            "src": "illustracions/m131/una-bassa-en-tres-espais-atles.png",
            "thumbnail": "illustracions/m131/miniatures/una-bassa-en-tres-espais-atles.jpg",
            "alt": "Vista contínua d’una bassa fictícia amb una finestra subaquàtica clara. A marca la boga de la vora, B una libèl·lula sobre l’aigua i C un capgròs. Tres marcs n’amplien els detalls.",
            "caption": "Busca les tres lletres a la bassa. Fes servir els detalls ampliats per reconèixer l’arrel, les ales i la cua.",
            "credit": "Món a mà · Fons naturalista generat i reconstrucció d’una bassa fictícia. Animals, detalls i rètols afegits en edició. Referència d’hàbitat del Natural History Museum."
          }
        },
        "ratio": 2280 / 1370
      },
      {
        "id": "de-que-serveix-cada-element-de-la-bassa",
        "section": "relacions",
        "name": "De què serveix cada element de la bassa?",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "src": "illustracions/m131/de-que-serveix-cada-element-de-la-bassa.png",
        "thumbnail": "illustracions/m131/miniatures/de-que-serveix-cada-element-de-la-bassa.jpg",
        "alt": "Tres observacions mostren la boga, la libèl·lula i el capgròs davant de tres cartells per unir. Els cartells són aigua, fang humit i aire. A baix hi ha una pregunta sobre l’ombra.",
        "caption": "Uneix cada observació amb l’element del lloc i explica quina pista visual t’ha ajudat.",
        "credit": "Món a mà · Dibuixos didàctics originals.",
        "ratio": 2280 / 1280
      },
    ],
    apartats: [
      apartat('espais', 'On el veus?',
        'A la **vora**, una boga creix amb les arrels al fang humit. Una libèl·lula vola **damunt de l’aigua**. Un capgròs es mou **sota l’aigua**.',
        [p('La boga és una planta de fulles llargues. La libèl·lula adulta és un insecte amb quatre ales. El capgròs és una etapa jove de la granota o del gripau. Hem vist cada ésser viu en un lloc i en un moment concrets.')],
        [passos('Digues quin ésser viu veus a la vora.', 'Troba el que vola i el que es mou sota l’aigua.')]),
      apartat('elements', 'Què hi ha, a més dels éssers vius?',
        'En un **ecosistema** hi ha éssers vius i elements del lloc, com l’aigua, l’aire, el fang i la llum. Els éssers vius es relacionen entre si i amb aquests elements.',
        [p('La llum ajuda les plantes a créixer. A prop de la vora, el fang humit subjecta les arrels de la boga. A la mateixa bassa, alguns llocs reben més sol i uns altres tenen ombra durant part del dia.')],
        [p('Tria què té arrels: la boga, l’aigua o el fang.')],
        [{ id: 'una-bassa-en-tres-espais', style: 'Atles' }]),
      apartat('relacions', 'Què necessita cada ésser viu?',
        'Podem fer servir el lloc on veiem un ésser viu com a **pista**. El capgròs es mou dins de l’aigua. La libèl·lula adulta fa servir les ales per volar per l’aire.',
        [repte('Relaciona organisme i lloc', 'Relaciona boga, libèl·lula adulta i capgròs amb fang humit, aire i aigua. Tria una parella i explica quina observació sosté la teva tria.')],
        [passos('Completa: «Les arrels de la boga són al…».', 'Completa: «El capgròs es mou dins de…».', 'Digues per on vola la libèl·lula.')]),
    ],
    ampliacio: repte('Una vora amb ombra i una amb sol', 'Tria dues zones de la vora i proposa una observació que es pugui fer en totes dues sense tocar plantes ni animals. Digues quina diferència podries anotar i quan hi tornaries per comprovar-la.'),
  });

  fitxa({
    code: 'M132', id: 'un-suport-per-al-llibre', title: 'Com podem fer un suport que tothom pugui fer servir?', theme: 'Tecnologia',
    description: 'Dissenya un faristol en equip i millora’l amb una prova i amb l’opinió de qui el fa servir.',
    intro: 'Una parella comparteix un llibre. Quan el deixa pla damunt la taula, costa mirar-lo mentre escriuen. L’equip vol construir un suport que els vagi bé a tots dos.',
    curriculum: [['disseny', 'prova', 'Defineix una necessitat, fa un prototip amb materials adients i el millora a partir d’una prova i de l’opinió de qui el fa servir.']],
    sources: [['XTEC · Competències i criteris de l’àrea de Medi', 'https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/05/Coneixement-del-medi-natural-i-social_C.Esp_.-CA.pdf#page=4']],
    coverFigure: "dos-faristols-per-al-mateix-llibre",
    figureStyles: [
      {"id":"pla","label":"Pla","description":"Compara la forma de la base i la posició del topall."},
      {"id":"atles","label":"Atles","description":"Mira com recolza el mateix llibre als dos faristols."},
    ],
    figures: [
      {
        "id": "dos-llocs-un-mateix-llibre",
        "section": "necessitat",
        "name": "Dos llocs, un mateix llibre",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "src": "illustracions/m132/dos-llocs-un-mateix-llibre.png",
        "thumbnail": "illustracions/m132/miniatures/dos-llocs-un-mateix-llibre.jpg",
        "alt": "Dues criatures assegudes de costat comparteixen un llibre obert en un faristol de cartró. Una segueix la lectura i l’altra gira una pàgina. La làmina proposa comprovar si totes dues poden llegir des del seu lloc i si el llibre es manté estable quan giren pàgina.",
        "caption": "Decidiu què ha de permetre el faristol. Quan el proveu, escolteu què li costa a cadascú des del seu seient.",
        "credit": "Món a mà · Escena recreada amb IA i retolació pròpia.",
        "ratio": 2280 / 1280
      },
      {
        "id": "dos-faristols-per-al-mateix-llibre",
        "section": "prototip",
        "name": "Dos faristols per al mateix llibre",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "variants": {
          "pla": {
            "src": "illustracions/m132/dos-faristols-per-al-mateix-llibre-pla.png",
            "thumbnail": "illustracions/m132/miniatures/dos-faristols-per-al-mateix-llibre-pla.jpg",
            "alt": "Dos faristols de cartró vistos de costat. A té la base estreta i cap topall. B té la base més ampla i un topall baix. Tots dos sostenen el mateix llibre i el suport té la mateixa inclinació.",
            "caption": "Compara les bases i busca en quin prototip es pot aturar la vora del llibre.",
            "credit": "Món a mà · Seccions originals a partir de la geometria comuna dels dos models."
          },
          "atles": {
            "src": "illustracions/m132/dos-faristols-per-al-mateix-llibre-atles.png",
            "thumbnail": "illustracions/m132/miniatures/dos-faristols-per-al-mateix-llibre-atles.jpg",
            "alt": "Vistes obliqües de dos faristols amb el mateix llibre obert. Un detall de B mostra el contacte entre la vora del llibre i el topall baix de cartró.",
            "caption": "Fixa’t en el punt de contacte de B i observa quin espai queda lliure per girar les pàgines.",
            "credit": "Món a mà · Models tridimensionals originals i detall ampliat de B."
          }
        },
        "ratio": 2280 / 1490
      },
      {
        "id": "una-prova-amb-el-mateix-llibre",
        "section": "prova",
        "name": "Una prova amb el mateix llibre",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "src": "illustracions/m132/una-prova-amb-el-mateix-llibre.png",
        "thumbnail": "illustracions/m132/miniatures/una-prova-amb-el-mateix-llibre.jpg",
        "alt": "Prova fictícia de 10 segons amb el mateix llibre i la mateixa taula. A llisca i B es manté al lloc. A baix es proposa mantenir la base igual per provar només el topall.",
        "caption": "Assenyala els dos canvis entre A i B. Prepara una segona prova en què canviï només el topall.",
        "credit": "Món a mà · Registre fictici d’un equip escolar.",
        "ratio": 2280 / 1380
      },
    ],
    apartats: [
      apartat('necessitat', 'Què ha de permetre el suport?',
        'Comencem per **escoltar** qui farà servir el suport. Li preguntem què li costa ara i li demanem que ens ho ensenyi amb el llibre.',
        [p('Acordem que el suport ha de mantenir obert el llibre i permetre girar la pàgina. També volem que cadascú pugui llegir des del seu lloc. Abans de construir, dibuixem més d’una idea i en triem una per provar.')],
        [p('Completa: «El suport ha d’aguantar el llibre i deixar que puguem…».')]),
      apartat('prototip', 'Com en fem un primer model?',
        'Un **prototip** és un primer model que podem provar i canviar. En aquest exemple, fem dos faristols de cartró per al mateix llibre.',
        [p('Tots dos tenen un suport inclinat. L’A té una base estreta i no té topall. El B té una base més ampla i un **topall**, una peça baixa que pot frenar la vora del llibre. Repartim les tasques de dibuixar, mesurar i muntar amb cartró, regle i cinta, i seguim les indicacions d’ús de les eines.')],
        [p('L’A té una base estreta. El B té una base més ampla i una peça baixa que frena el llibre. Aquesta peça és el topall.'),
          p('Digues quin model té topall.')]),
      apartat('prova', 'Què passa quan hi deixem el llibre?',
        'Posem el **mateix llibre obert** sobre cada faristol a la mateixa taula i observem què passa durant **10 segons**.',
        [taula(['Prototip', 'Què ha passat?'], [['A', 'El llibre llisca.'], ['B', 'El llibre es manté al lloc.']], 33),
          repte('Què provaries ara?', 'Amb quin model començaries la pròxima prova? Demana a la parella que hi llegeixi i hi giri una pàgina. Indica què observaries i què canviaries si una de les dues persones no veu el text prou bé des del seu lloc.')],
        [p('En el model A, el llibre llisca. En el model B, es manté al lloc.'),
          passos('Tria un model per fer-hi la prova de lectura.', 'Demana a algú que hi giri una pàgina i apunta què li costa.')]),
    ],
    ampliacio: repte('Quin paper té el topall?', 'Els dos prototips es diferencien en l’amplada de la base i en el topall. Dibuixa dos models que et permetin comprovar què fa el topall. Indica què canviaries i què mantindries igual.'),
  });

  fitxa({
    code: 'M133', id: 'planol-de-lescola', title: 'Com dibuixem un plànol de l’escola?', theme: 'Mapes i orientació',
    description: 'Passa a una vista des de dalt, interpreta la llegenda i traça un camí pel plànol.',
    intro: 'Una visitant entra a l’escola i vol anar a la biblioteca. Li volem deixar un dibuix perquè hi arribi des de l’entrada.',
    curriculum: [['cartografia', 'recorregut', 'Construeix una representació en planta i usa la llegenda i les referències espacials per seguir un itinerari.']],
    sources: [['ICGC · Didàctica de la cartografia', 'https://www.icgc.cat/ca/Ambits-tematics/Divulgacio/Publicacions/Diccionaris/Didactica-de-la-cartografia']],
    coverFigure: "la-mateixa-escola-des-de-dalt",
    figureStyles: [
      {"id":"pla","label":"Pla","description":"Segueix els símbols de la planta de l’escola."},
      {"id":"atles","label":"Atles","description":"Relaciona les sales i les portes del plànol amb les de l’edifici."},
    ],
    figures: [
      {
        "id": "la-mateixa-escola-des-de-dalt",
        "section": "llegenda",
        "name": "La mateixa escola des de dalt",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "variants": {
          "pla": {
            "src": "illustracions/m133/la-mateixa-escola-des-de-dalt-pla.png",
            "thumbnail": "illustracions/m133/miniatures/la-mateixa-escola-des-de-dalt-pla.jpg",
            "alt": "Plànol rectangular amb l’aula a dalt a l’esquerra, la biblioteca a dalt a la dreta, el passadís a sota, l’entrada a baix a l’esquerra i el jardí a fora, a la dreta. Les tres portes són obertures del mur.",
            "caption": "Fes servir la llegenda i explica quines dues portes donen al passadís.",
            "credit": "Món a mà · Planta original d’una escola fictícia."
          },
          "atles": {
            "src": "illustracions/m133/la-mateixa-escola-des-de-dalt-atles.png",
            "thumbnail": "illustracions/m133/miniatures/la-mateixa-escola-des-de-dalt-atles.jpg",
            "alt": "Vista en volum de la mateixa escola amb les parets retallades. L’aula, la biblioteca i el passadís es veuen amb les dues portes numerades. Un plànol petit conserva la distribució i la numeració.",
            "caption": "Troba les portes 1 i 2 a la vista en volum i al plànol petit i comprova a quina sala dona cada una.",
            "credit": "Món a mà · Axonometria original de l’escola fictícia, construïda amb la mateixa planta."
          }
        },
        "ratio": 2280 / 1400
      },
      {
        "id": "de-lentrada-a-la-biblioteca",
        "section": "recorregut",
        "name": "De l’entrada a la biblioteca",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "src": "illustracions/m133/de-lentrada-a-la-biblioteca.png",
        "thumbnail": "illustracions/m133/miniatures/de-lentrada-a-la-biblioteca.jpg",
        "alt": "El plànol de la mateixa escola marca l’inici davant de l’entrada i un cercle buit a la porta de la biblioteca. El camí queda en blanc.",
        "caption": "Traça un recorregut des de l’inici fins al cercle buit. Passa per l’entrada i el passadís i fes servir una porta per arribar-hi.",
        "credit": "Món a mà · Activitat sobre el mateix plànol original.",
        "ratio": 2280 / 1380
      },
    ],
    apartats: [
      apartat('vista', 'Imaginem que ho mirem des de dalt',
        'Un **plànol** representa un lloc vist des de dalt. Hi dibuixem on és cada espai i com es pot passar d’un lloc a l’altre.',
        [p('A l’escola del nostre exemple, al full dibuixem l’aula a dalt a l’esquerra i la biblioteca a dalt a la dreta. El passadís queda a sota de les dues sales. A baix a l’esquerra hi ha la porta d’entrada. El jardí queda fora de l’edifici, a la dreta.')],
        [passos('Dibuixa dos rectangles de costat. Escriu «aula» a l’esquerra i «biblioteca» a la dreta.', 'Dibuixa el passadís a sota de les dues sales i el jardí a la dreta.')],
        [{ id: 'la-mateixa-escola-des-de-dalt' }]),
      apartat('llegenda', 'Què vol dir cada símbol?',
        'La **llegenda** explica els símbols del plànol. Una obertura a la línia de la paret pot indicar una porta. Una línia amb fletxes pot marcar un recorregut.',
        [p('L’aula i la biblioteca tenen una porta que dona al mateix passadís. En el plànol també podem indicar el jardí amb un patró de punts i incloure’l a la llegenda.')],
        [passos('Fes una obertura entre cada sala i el passadís. Són les portes de les sales.', 'Marca l’entrada a baix a l’esquerra del plànol.')]),
      apartat('recorregut', 'De l’entrada a la biblioteca',
        'Per descriure un **recorregut**, indiquem on comencem, per on passem i on arribem. Les portes ens ajuden a veure per on es pot passar.',
        [repte('Traça el camí', 'Fes servir el plànol de la fitxa o dibuixa’l seguint la descripció. Marca l’entrada i les dues portes que donen al passadís. Traça un camí fins a la porta de la biblioteca. Escriu les indicacions perquè una altra persona pugui seguir-les.')],
        [passos('Assenyala l’entrada.', 'Amb el dit, segueix el passadís.', 'Atura’t a la porta de la biblioteca.')]),
    ],
    ampliacio: repte('Un plànol per a una altra persona', 'Dibuixa un plànol simplificat de la teva aula. Marca dues referències que ajudin a saber on som. Demana a una altra persona que hi segueixi un recorregut i millora el símbol que li hagi costat més d’entendre.'),
  });

  fitxa({
    code: 'M134', id: 'una-peca-del-passat', title: 'Què ens pot explicar una peça del passat?', theme: 'Història',
    description: 'Compara un objecte, un document i un record per explicar què podem saber de l’hort d’una escola.',
    intro: 'En un cas inventat, la classe troba una regadora de metall en un armari de l’escola. Es pregunten si és la mateixa que es feia servir a l’hort fa molts anys.',
    curriculum: [['passat', 'contrast', 'Classifica i contrasta fonts materials, escrites i orals per explicar un aspecte de la història propera.']],
    sources: [['Arxiu Nacional de Catalunya · Les fonts de la història', 'https://anc.gencat.cat/ca/aprendre/dossiers-didactics/les-fonts-de-la-historia']],
    coverFigure: "les-tres-pistes-de-la-regadora",
    figureStyles: [
      {"id":"pla","label":"Pla","description":"Llegeix tres tipus de font del mateix cas."},
      {"id":"atles","label":"Atles","description":"Observa de prop la regadora i contrasta les tres pistes."},
    ],
    figures: [
      {
        "id": "les-tres-pistes-de-la-regadora",
        "section": "pistes",
        "name": "Les tres pistes de la regadora",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "variants": {
          "pla": {
            "src": "illustracions/m134/les-tres-pistes-de-la-regadora-pla.png",
            "thumbnail": "illustracions/m134/miniatures/les-tres-pistes-de-la-regadora-pla.jpg",
            "alt": "Tres targetes de fonts d’un cas fictici. A mostra l’ansa i el capçal d’una regadora metàl·lica de data desconeguda. B reprodueix un document de 1978 sobre una regadora a l’hort de l’escola. C transcriu un record sobre una regadora de metall, recollit el 2025.",
            "caption": "Què pots observar a la regadora A? Busca què explica el document B i què recorda el testimoni C.",
            "credit": "Món a mà · Dibuix original i fonts creades per a aquest cas escolar fictici."
          },
          "atles": {
            "src": "illustracions/m134/les-tres-pistes-de-la-regadora-atles.png",
            "thumbnail": "illustracions/m134/miniatures/les-tres-pistes-de-la-regadora-atles.jpg",
            "alt": "Vista realista en tres quarts de la regadora metàl·lica del cas fictici, amb un detall ampliat dels forats del capçal. Al costat hi ha el document de 1978 i la transcripció del testimoni recollit el 2025.",
            "caption": "Observa el capçal de la regadora. Quines pistes de la peça pots relacionar amb el document i el testimoni?",
            "credit": "Món a mà · Model tridimensional original. La peça, el document i el testimoni formen part del cas fictici."
          }
        },
        "ratio": 2280 / 1460
      },
      {
        "id": "el-que-sabem-i-el-que-falta",
        "section": "contrast",
        "name": "El que sabem i el que falta",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "src": "illustracions/m134/el-que-sabem-i-el-que-falta.png",
        "thumbnail": "illustracions/m134/miniatures/el-que-sabem-i-el-que-falta.jpg",
        "alt": "Activitat amb dues afirmacions. Per a la primera, sobre una regadora a l’hort el 1978, es pot marcar la font A, B o C. Per a la segona, sobre la identitat de la regadora A, hi ha una línia per indicar quina prova caldria trobar.",
        "caption": "Marca la font que dona suport a la primera afirmació. Després, proposa una prova que ajudaria a comprovar si és la mateixa regadora.",
        "credit": "Món a mà · Activitat original sobre les fonts del cas escolar fictici.",
        "ratio": 2280 / 1410
      },
    ],
    apartats: [
      apartat('pistes', 'Tres fonts, tres maneres de saber',
        'Una **font històrica** ens pot donar informació sobre el passat. En aquest cas tenim un objecte (A), un document escrit (B) i un testimoni oral (C).',
        [p('**A · Objecte.** Regadora de metall amb ansa i un capçal amb forats. Desconeixem la data de la peça.'),
          p('**B · Document del 1978.** «Hem posat una regadora a l’hort de l’escola.»'),
          p('**C · Testimoni recollit el 2025.** «Quan anava a l’escola, regàvem l’hort amb una regadora de metall. No recordo de quin color era.»')],
        [passos('A és una regadora que pots observar.', 'B és un full del 1978. Diu que han posat una regadora a l’hort.', 'C és el record d’una persona que regava l’hort amb una regadora de metall.')]),
      apartat('preguntes', 'Quina pista aporta cada font?',
        'Primer **descrivim què ens diu cada font**. L’objecte ens permet veure el material i la forma. El document ens dona una data. El record ens parla d’una experiència.',
        [p('El 2025 és l’any en què es va recollir el testimoni. La persona recordava quan anava a escola, però el testimoni no diu quin any hi anava. El document del 1978 diu que a l’hort hi havia una regadora, però no la descriu.')],
        [p('Digues quina font esmenta l’hort i porta la data 1978: A, B o C.')],
        [{ id: 'les-tres-pistes-de-la-regadora' }]),
      apartat('contrast', 'Què sabem i què falta comprovar?',
        'Per saber si dues fonts parlen del **mateix objecte**, busquem un detall que permeti reconèixer-lo en totes dues.',
        [repte('Dues afirmacions, dues proves', 'Comprova «L’hort de l’escola tenia una regadora el 1978» i «La regadora A és la mateixa que surt al document de 1978». Indica quina afirmació pots justificar, amb quina font i quina pista et faltaria per comprovar l’altra.')],
        [passos('Tria A, B o C per comprovar que el 1978 hi havia una regadora a l’hort.', 'Digues si a la regadora A hi veus cap data.', 'Dibuixa o explica una pista nova que et podria ajudar.')]),
    ],
    ampliacio: repte('Apareix una fotografia', 'Trobeu una fotografia del 1978 amb dues regadores de metall difuminades al costat de l’hort. Què aporta a la recerca? Quin detall hauria de mostrar la fotografia perquè poguéssiu comparar una de les regadores amb la peça A?'),
  });

  fitxa({
    code: 'M135', id: 'palanca-rampa-i-politja', title: 'Com ens ajuden una palanca, una rampa i una politja?', theme: 'Màquines simples',
    description: 'Compara com aixequen una càrrega i tria la màquina més adient per a cada cas.',
    intro: 'A la classe volen posar una capsa de fusta en una plataforma baixa. Fan servir una capsa lleugera per provar maneres diferents d’aixecar-la.',
    curriculum: [['materia', 'palanca', 'Compara l’esforç amb una palanca i explica com una rampa i una politja fixa modifiquen la manera d’aplicar una força.']],
    coverFigure: "palanca-dos-punts-de-forca",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compara la baixada de la mà als dos punts de força."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Identifica el suport i les marques a la mateixa barra de fusta."
      }
    ],
    figures: [
      {
        "id": "palanca-dos-punts-de-forca",
        "section": "palanca",
        "name": "Palanca amb dos punts de força",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "variants": {
          "pla": {
            "src": "illustracions/m135/palanca-dos-punts-de-forca-pla.png",
            "thumbnail": "illustracions/m135/miniatures/palanca-dos-punts-de-forca-pla.jpg",
            "alt": "Dos perfils de la mateixa palanca amb càrrega a la dreta del suport. Premem cap avall a l’esquerra, a 10 o 20 cm. La capsa puja igual en les dues proves i el tram de baixada de la mà és més llarg als 20 cm.",
            "caption": "Compara els dos recorreguts de la mà. En quin punt empenyeries si volguessis fer menys força?",
            "credit": "Món a mà · Diagrama original. Referència de mecànica: OpenStax, Physics, 9.3 Simple Machines."
          },
          "atles": {
            "src": "illustracions/m135/palanca-dos-punts-de-forca-atles.png",
            "thumbnail": "illustracions/m135/miniatures/palanca-dos-punts-de-forca-atles.jpg",
            "alt": "Model de fusta amb una barra, un suport fix i una capsa lleugera. Un retall de la mateixa barra mostra les dues marques, situades a 10 i 20 cm del suport.",
            "caption": "Localitza el suport al model i les marques al detall. Explica què fa la capsa quan prems cada marca.",
            "credit": "Món a mà · Maqueta tridimensional original d’una prova d’aula."
          }
        }
      },
      {
        "id": "rampa-i-politja-forca-i-recorregut",
        "section": "rampa",
        "name": "Rampa i politja: força i recorregut",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6521739130434783,
        "src": "illustracions/m135/rampa-i-politja-forca-i-recorregut.png",
        "thumbnail": "illustracions/m135/miniatures/rampa-i-politja-forca-i-recorregut.jpg",
        "alt": "El mateix carretó puja per una rampa curta o per una de llarga fins a la mateixa alçada. A la politja fixa, una corda passa per la roda. Estirar l’extrem lliure cap avall fa pujar la càrrega de l’altre extrem.",
        "caption": "Segueix els dos recorreguts del carretó i assenyala quin cap de la corda tibaries per aixecar la càrrega.",
        "credit": "Món a mà · Esquemes originals de models d’aula. Referència: OpenStax, Physics, 9.3 Simple Machines."
      }
    ],
    apartats: [
      apartat('palanca', 'On convé fer força amb la palanca?',
        'Una **palanca** és una barra que gira al voltant d’un punt de suport. Si deixem el suport i la càrrega on són, podem fer menys força empenyent més lluny del suport.',
        [p('Posem el suport sota la barra i la capsa a prop del suport, a l’altra banda d’on empenyem. Quan premem la barra cap avall, l’extrem de la capsa puja. Al punt més allunyat, la mà ha de baixar més per aixecar la capsa fins a la mateixa alçada.')],
        [passos('Assenyala on és el suport.', 'Tria el punt més allunyat del suport.', 'Digues què fa la capsa quan prems cap avall.')]),
      apartat('rampa', 'Què guanyem amb una rampa més llarga?',
        'Una **rampa** ens permet pujar una càrrega per un camí inclinat. Si dues rampes arriben a la mateixa alçada, la més llarga té menys pendent.',
        [p('En una prova amb el mateix carretó, la mateixa càrrega i rampes de superfície semblant, la rampa menys inclinada demana menys força per pujar a poc a poc. A canvi, el carretó ha de recórrer més distància.')],
        [p('Les dues rampes arriben a dalt. Per la més llarga, el camí és menys dret. Digues amb quina et caldria empènyer durant més tros.')]),
      apartat('politja', 'En quin sentit hem de tibar?',
        'Una **politja fixa** és una roda amb una corda que hi passa per sobre. Si estirem un cap de la corda cap avall, la càrrega lligada a l’altre cap puja.',
        [p('La roda queda al mateix lloc. En una politja fixa senzilla, l’avantatge és que pots tibar en una direcció còmoda. Si el fregament és molt petit, la força necessària és aproximadament igual que quan aixeques la càrrega directament.'),
          repte('Tria una màquina i justifica-ho', 'Vols pujar una capsa amb rodes a una plataforma baixa. Vols aixecar un cubell lleuger tibant cap avall. Quina màquina triaries per a cada cas? Explica què et facilita cadascuna.')],
        [passos('Mou el dit cap avall per un cap de la corda i cap amunt per l’altre.', 'Tria una rampa o una politja per fer pujar un carretó amb rodes.')]),
    ],
    ampliacio: repte('Dues proves amb la mateixa barra', 'La Júlia fa la prova amb la mateixa càrrega i el suport al mateix lloc. Primer empeny la barra a 10 cm del suport. Després ho fa a 20 cm. Prediu en quin cas farà menys força i com canviarà el recorregut de la mà. Explica què cal mantenir igual per poder comparar els resultats.'),
  });

  fitxa({
    code: 'M136', id: 'on-ho-has-trobat', title: 'On ho has trobat?', theme: 'Cerca digital',
    description: 'Fes una cerca guiada i compara dues fonts per comprovar on es farà un mercat.',
    intro: 'La Júlia vol anar al mercat del poble el dissabte 14 de novembre. Una pàgina parla de la plaça Major i una altra, de la plaça de l’Estació. El poble, el mercat i les fonts d’aquest cas són inventats.',
    curriculum: [['digital', 'comparar', 'Formula una cerca amb paraules concretes, compara l’autoria, la data i la pertinència de dues fonts, i diferencia una afirmació comprovable d’una opinió.']],
    coverFigure: "dos-resultats-del-mercat",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compara les dues fonts i les seves dates."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Localitza l’autoria, la data i la frase ampliada dins cada pàgina."
      }
    ],
    figures: [
      {
        "id": "dos-resultats-del-mercat",
        "section": "comparar",
        "name": "Dos resultats del mercat",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.5944055944055944,
        "variants": {
          "pla": {
            "src": "illustracions/m136/dos-resultats-del-mercat-pla.png",
            "thumbnail": "illustracions/m136/miniatures/dos-resultats-del-mercat-pla.jpg",
            "alt": "Dues targetes. L’avís A, de l’organització del mercat, es va publicar el 12 de novembre i indica un canvi de plaça per al dissabte 14. El blog B, del 9 de novembre, parla del lloc habitual i hi afegeix una valoració.",
            "caption": "Compara qui publica cada text i quan. Tria quin et serveix per saber on serà el mercat el dia 14 i assenyala una opinió.",
            "credit": "Món a mà · Disseny i fonts digitals originals per a un cas fictici."
          },
          "atles": {
            "src": "illustracions/m136/dos-resultats-del-mercat-atles.png",
            "thumbnail": "illustracions/m136/miniatures/dos-resultats-del-mercat-atles.jpg",
            "alt": "Dues pàgines fictícies obertes. Els detalls ampliats mostren l’autoria, la data i els inicis «Dissabte 14 de novembre» a la pàgina A i «Normalment» a la B.",
            "caption": "Busca el detall ampliat a la pàgina d’on surt. Compara les dates i digues quines paraules situen en el temps cada afirmació.",
            "credit": "Món a mà · Recreació original de les dues fonts digitals fictícies."
          }
        }
      },
      {
        "id": "una-cerca-amb-paraules-clau",
        "section": "cerca",
        "name": "Una cerca amb paraules clau",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6521739130434783,
        "src": "illustracions/m136/una-cerca-amb-paraules-clau.png",
        "thumbnail": "illustracions/m136/miniatures/una-cerca-amb-paraules-clau.jpg",
        "alt": "Seqüència que parteix d’una pregunta, proposa les paraules mercat, 14 novembre i ajuntament i deixa un espai per al poble. Dos resultats ficticis indiquen que s’ha d’obrir la pàgina.",
        "caption": "Afegeix un nom de poble i digues quines dades comprovaries després d’obrir cadascun dels resultats.",
        "credit": "Món a mà · Cercador fictici i esquema de producció pròpia."
      }
    ],
    apartats: [
      apartat('cerca', 'Quines paraules posarem al cercador?',
        'Per cercar informació, tria **paraules clau** que diguin què necessites saber. Pots posar l’activitat, el lloc i la data.',
        [p('En una cerca guiada podríem escriure **mercat 14 novembre ajuntament** i afegir el nom del poble. El títol d’un resultat dona una pista. Obre la pàgina i mira si parla del mercat i del dia que busques.')],
        [passos('Digues què vols trobar.', 'Subratlla «mercat» i «14 novembre».', 'Indica quin nom de lloc hi afegiries.')]),
      apartat('comparar', 'Què diu cadascuna de les fonts?',
        'Comprova **qui** ho publica, **quan** ho ha escrit i **de quin dia** parla. Una font que descriu el lloc habitual pot ser certa i deixar fora un canvi puntual.',
        [p('**A · Avís de l’organització · Publicat el 12 de novembre.** «Dissabte 14 de novembre el mercat es farà a la plaça de l’Estació per obres a la plaça Major.»'),
          p('**B · Blog de barri · Publicat el 9 de novembre.** «Normalment, les parades són a la plaça Major. És el mercat més divertit del barri!»')],
        [passos('A és un avís i parla del dia 14.', 'B parla del que passa normalment.', 'Digues quina plaça indica l’avís per al dia 14.')]),
      apartat('comprovar', 'Què podem comprovar i què és una opinió?',
        'Podem comprovar on s’han posat les parades. Dir que el mercat és «el més divertit» expressa una **opinió**.',
        [p('Per preparar la visita d’aquell dissabte, l’avís de l’organització és més útil perquè indica el lloc del dia 14 i explica el trasllat. Si dubtes si l’avís encara és vigent, busca si n’hi ha un de posterior per al mateix dia.'),
          repte('Explica com ho saps', 'Escriu a quina plaça aniries el dia 14. Indica la font i la data de publicació. Copia una frase del blog que expressi una opinió.')],
        [passos('Tria l’avís A o el blog B per saber on anar dissabte.', 'Troba les paraules que ens diuen si a algú li agrada aquest mercat.')]),
    ],
    ampliacio: repte('Arriba un avís nou', 'El dia 13, l’organització publica un altre avís sobre dissabte 14. Diu que el mercat es farà dins del pavelló si plou i que confirmarà el lloc dissabte a les 8 h. Explica què podem saber divendres i quina informació caldria consultar dissabte al matí.'),
  });

  fitxa({
    code: 'M137', id: 'ombres-al-llarg-del-dia', title: 'Per què canvia l’ombra al llarg del dia?', theme: 'La Terra i el Sol',
    description: 'Compara tres ombres i fes servir un model per explicar el dia i la nit.',
    intro: 'Un dia de primavera, en Biel marca l’ombra d’una vareta al pati. A la tarda la vareta continua al mateix lloc, però l’ombra ja no tapa la marca del matí.',
    curriculum: [['terra', 'model', 'Relaciona el canvi de les ombres i l’alternança del dia i la nit amb la rotació terrestre, i compara la durada de la claror en dues estacions.']],
    coverFigure: "una-vareta-tres-ombres",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compara les direccions i les llargades de les tres ombres."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Observa com el regle i el guix marquen cada mesura al mateix pati."
      }
    ],
    figures: [
      {
        "id": "una-vareta-tres-ombres",
        "section": "ombres",
        "name": "Una vareta, tres ombres",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "variants": {
          "pla": {
            "src": "illustracions/m137/una-vareta-tres-ombres-pla.png",
            "thumbnail": "illustracions/m137/miniatures/una-vareta-tres-ombres-pla.jpg",
            "alt": "Planta del pati amb una rajola de color i una vareta de 20 cm. Des de la mateixa base, l’ombra de les 9 h fa 48 cm cap a l’oest, la de les 13.30 h fa 11 cm cap al nord i la de les 17 h fa 20 cm cap a l’est.",
            "caption": "Compara les tres direccions i troba quina punta queda més a prop de la base.",
            "credit": "Món a mà · Diagrama a escala relativa de les dades fictícies de la fitxa."
          },
          "atles": {
            "src": "illustracions/m137/una-vareta-tres-ombres-atles.png",
            "thumbnail": "illustracions/m137/miniatures/una-vareta-tres-ombres-atles.jpg",
            "alt": "Tres vistes de la mateixa vareta i el mateix paviment. Al costat de cada ombra hi ha un regle i una marca de guix a la punta. Es conserven les dades de 48, 11 i 20 cm.",
            "caption": "Busca el regle i el punt de guix. Mostra amb el dit des d’on i fins on mesuraries l’ombra.",
            "credit": "Món a mà · Recreació tridimensional original amb llum controlada. Referència d’observació d’ombres: NSF NCAR, Shadow Science."
          }
        }
      },
      {
        "id": "la-terra-gira-la-llum-queda-fixa",
        "section": "model",
        "name": "La Terra gira i la llum queda fixa",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6764705882352942,
        "src": "illustracions/m137/la-terra-gira-la-llum-queda-fixa.png",
        "thumbnail": "illustracions/m137/miniatures/la-terra-gira-la-llum-queda-fixa.jpg",
        "alt": "Dues vistes d’un model d’aula amb la llanterna a l’esquerra i una pilota. La pilota gira amb la marca de la classe, que passa de la meitat il·luminada a la meitat fosca.",
        "caption": "Segueix la marca de la classe mentre gira la pilota. Digues en quin moment és de dia en aquest punt.",
        "credit": "Món a mà · Esquema original d’un model d’aula amb llanterna i pilota."
      }
    ],
    apartats: [
      apartat('ombres', 'Què podem observar al pati?',
        'L’**ombra** es forma al costat contrari d’on arriba la llum. Al llarg del dia, una mateixa vareta pot fer ombres de llargada i direcció diferents.',
        [p('Deixem dreta una vareta de **20 cm** al mateix punt i marquem amb guix la punta de l’ombra. Apuntem l’hora i mesurem de la base de la vareta fins a la punta. Observem les ombres a terra, sense mirar directament el Sol.'),
          taula(['Hora', 'Llargada de l’ombra'], [['9 h', '48 cm'], ['13.30 h', '11 cm'], ['17 h', '20 cm']], 36),
          p('Les tres mesures són d’un mateix dia imaginat. En aquest cas, la més curta de les tres és la de les 13.30 h.')],
        [p('La vareta sempre fa 20 cm. L’ombra fa 48 cm a les 9 h, 11 cm a les 13.30 h i 20 cm a les 17 h.'),
          passos('Marca la punta de l’ombra.', 'Mesura des de la base fins a la punta.', 'Troba l’ombra més curta de les tres.')]),
      apartat('model', 'Com s’alternen el dia i la nit?',
        'La Terra **gira sobre si mateixa**. Al lloc on som és de dia quan rep llum del Sol i és de nit quan queda a la part sense llum directa del Sol.',
        [p('Deixa una llanterna quieta per representar el Sol. Marca el nostre lloc en una pilota que representi la Terra i gira-la. Busca quan la marca entra a la part il·luminada i quan en surt. Des de terra, la rotació fa que ens sembli que el Sol canvia de posició al cel al llarg del dia.')],
        [passos('Marca un punt a la pilota.', 'Gira la pilota amb la llanterna quieta.', 'Digues quan és de dia al punt marcat.')]),
      apartat('claror', 'Hi ha les mateixes hores de claror tot l’any?',
        'Per comparar les **hores de claror** comptem des de la sortida fins a la posta del Sol. A Catalunya passen més hores entre la sortida i la posta a començament d’estiu que a començament d’hivern.',
        [taula(['Exemple', 'Sortida del Sol', 'Posta del Sol'], [['Començament d’estiu', '6.20 h', '21.25 h'], ['Començament d’hivern', '8.15 h', '17.20 h']], 47),
          repte('Compara dos dies', 'Quin dia el Sol surt més aviat? Quin dia es pon més tard? Marca amb dos colors les hores de claror d’aquests exemples en dues línies de les 0 a les 24 h.')],
        [passos('A l’estiu de l’exemple, el Sol surt a les 6.20 h. A l’hivern, a les 8.15 h. Digues quin surt abans.', 'Compara les postes de les 21.25 h i les 17.20 h.')]),
    ],
    ampliacio: repte('Tornem al pati en una altra estació', 'Compara la llargada de l’ombra a les 13.30 h un dia de primavera i un dia d’hivern. Explica com marcaries el punt on poses la vareta, què mesuraries i què anotaries. Si el cel està molt tapat, decideix què faràs per poder comparar ombres visibles.'),
  });

  fitxa({
    code: 'M138', id: 'que-ens-diu-un-mapa-del-temps', title: 'Què ens diu un mapa del temps?', theme: 'Meteorologia',
    description: 'Llegeix una predicció amb símbols i temperatures i decideix quan faries una activitat a fora.',
    intro: 'Un grup vol sortir a la vall el dissabte 24 d’octubre. Pot fer l’activitat a les 10 h o a les 16 h. Abans de triar, consulta una predicció del temps per a un territori imaginat.',
    curriculum: [['reptes', 'llegir', 'Llegeix el lloc, l’hora i la llegenda d’una predicció meteorològica, compara dues previsions i diferencia temps atmosfèric i clima.']],
    sources: [
      ['Meteocat · Llegenda de símbols meteorològics', 'https://www.meteo.cat/prediccio/llegenda'],
      ['Meteocat · Com entendre la predicció', 'https://www.meteo.cat/wpweb/divulgacio/la-prediccio-meteorologica/prediccio/'],
    ],
    coverFigure: "dissabte-costa-vall-i-muntanya",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compara la predicció de tres llocs a dues hores."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Relaciona els llocs del mapa amb la costa, la vall i la carena en relleu."
      }
    ],
    figures: [
      {
        "id": "dissabte-costa-vall-i-muntanya",
        "section": "llegir",
        "name": "Dissabte a la costa, la vall i la muntanya",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.5405405405405406,
        "variants": {
          "pla": {
            "src": "illustracions/m138/dissabte-costa-vall-i-muntanya-pla.png",
            "thumbnail": "illustracions/m138/miniatures/dissabte-costa-vall-i-muntanya-pla.jpg",
            "alt": "Dos mapes del dissabte 24 d’octubre. A les 10 h, Costa sol i 19 °C, Vall núvols i 14 °C, Muntanya pluja i 8 °C. A les 16 h, Costa núvols i 22 °C, Vall pluja i 18 °C, Muntanya núvols i 11 °C.",
            "caption": "Busca la Vall a les dues hores. Fes servir la llegenda per descriure què canvia.",
            "credit": "Món a mà · Mapa i dades ficticis. Llegenda de referència del Servei Meteorològic de Catalunya."
          },
          "atles": {
            "src": "illustracions/m138/dissabte-costa-vall-i-muntanya-atles.png",
            "thumbnail": "illustracions/m138/miniatures/dissabte-costa-vall-i-muntanya-atles.jpg",
            "alt": "Dues vistes en relleu del mateix territori fictici. Les lletres A, B i C situen la costa, la fondalada i la carena. Les targetes donen els mateixos símbols i temperatures del Pla.",
            "caption": "Segueix el riu des de la vall fins al mar i situa-hi els llocs de la predicció. Compara el temps de la vall i de la costa a les 16 h.",
            "credit": "Món a mà · Maqueta tridimensional del territori fictici, construïda amb la geometria del mapa. Llegenda de referència del Servei Meteorològic de Catalunya."
          }
        }
      },
      {
        "id": "llegir-prediccio-a-la-vall",
        "section": "comparar",
        "name": "Llegir la predicció a la vall",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6764705882352942,
        "src": "illustracions/m138/llegir-prediccio-a-la-vall.png",
        "thumbnail": "illustracions/m138/miniatures/llegir-prediccio-a-la-vall.jpg",
        "alt": "El mateix porxo i el mateix camí de la vall a dues hores. A les 10 h hi ha núvols i 14 °C. A les 16 h es preveuen pluja i 18 °C.",
        "caption": "Tria una hora per fer l’activitat a fora i explica com canviaries el pla si plogués.",
        "credit": "Món a mà · Il·lustració original d’un indret i una predicció ficticis."
      }
    ],
    apartats: [
      apartat('llegir', 'On i quan s’espera aquest temps?',
        'Un mapa de **predicció** indica quin temps s’espera en un lloc i un moment. Mira primer el dia i l’hora. Després localitza el lloc i consulta la llegenda dels símbols.',
        [p('En aquest exemple, un sol indica cel serè, un núvol indica cel ennuvolat i un núvol amb gotes indica pluja. Els nombres donen la temperatura prevista en graus Celsius (°C). Les dades del cas són imaginades.'),
          taula(['Lloc', '10 h', '16 h'], [['Costa', 'Sol · 19 °C', 'Núvols · 22 °C'], ['Vall', 'Núvols · 14 °C', 'Pluja · 18 °C'], ['Muntanya', 'Pluja · 8 °C', 'Núvols · 11 °C']], 34)],
        [p('A la vall, a les 10 h es preveuen núvols i 14 °C. A les 16 h es preveuen pluja i 18 °C.'),
          passos('Troba el símbol de pluja.', 'Digues a quina hora es preveu pluja a la vall.')]),
      apartat('comparar', 'Quina hora convé més per sortir?',
        'Per comparar dues hores, mira **el mateix lloc** en totes dues. Una temperatura més alta pot anar acompanyada de pluja.',
        [p('A les 16 h es preveu una temperatura més alta a la vall que a les 10 h. El símbol de la tarda indica pluja. La predicció ens ajuda a triar i es pot actualitzar quan arriben dades noves.'),
          repte('Tria el millor moment', 'A quina hora faries l’activitat a fora? Cita una dada de la vall per justificar-ho i proposa una alternativa sota cobert si plou.')],
        [passos('Tria les 10 h o les 16 h per sortir a la vall.', 'Completa «Triaria aquesta hora perquè es preveu…».', 'Digues què podríeu fer si plogués.')]),
      apartat('clima', 'És el temps d’avui o el clima del lloc?',
        'El **temps atmosfèric** descriu les condicions de l’atmosfera en un lloc i un moment. El **clima** descriu els patrons del temps en un lloc a partir d’observacions de molts anys.',
        [p('La pluja prevista dissabte correspon al temps d’aquell dia. Per estudiar el clima de la vall, podem comparar quanta pluja hi ha hagut en molts octubres i veure què és habitual i què varia.')],
        [p('Una predicció parla d’un dia. Per estudiar el clima calen dades de molts anys. Digues quin dels dos casos apareix a la taula.')]),
    ],
    ampliacio: repte('La predicció canvia', 'A les 9 h s’actualitza la predicció. Ara també s’espera pluja a la vall a les 10 h. Explica quina dada ha canviat, com ho comunicaries al grup i quin pla triaries amb la informació nova.'),
  });

  fitxa({
    code: 'M139', id: 'una-proposta-a-lajuntament', title: 'Com podem fer arribar una proposta a l’ajuntament?', theme: 'Participació i cura de l’entorn',
    description: 'Fes servir dades i escolta dues necessitats per proposar una millora a una plaça.',
    intro: 'En una plaça imaginada, la classe vol que es pugui descansar a l’ombra en dies de calor. Abans d’escriure una proposta, observa els bancs i parla amb persones que fan servir la plaça.',
    curriculum: [
      ['civica', 'proposta', 'Recull necessitats diferents, argumenta una millora per a un espai públic amb dades i identifica un canal de participació municipal.'],
      ['ecosocial', 'ombra', 'Observa la disponibilitat d’ombra i proposa una millora que ajudi a adaptar un espai públic als dies de calor amb un indicador de seguiment.'],
    ],
    coverFigure: "una-placa-quatre-bancs",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compta els bancs a l’ombra i situa l’entrada."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Observa com canvia l’ombra de l’arbre i on queda lliure el pas."
      }
    ],
    figures: [
      {
        "id": "una-placa-quatre-bancs",
        "section": "ombra",
        "name": "Una plaça amb quatre bancs",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.5405405405405406,
        "variants": {
          "pla": {
            "src": "illustracions/m139/una-placa-quatre-bancs-pla.png",
            "thumbnail": "illustracions/m139/miniatures/una-placa-quatre-bancs-pla.jpg",
            "alt": "Dues plantes d’una plaça de quatre bancs. La trama indica ombra a A a les 12 h i a B i C a les 16 h. El banc D queda al sol a les dues hores, al costat del camí que entra a la plaça.",
            "caption": "Compta els bancs amb ombra a cada hora i localitza el banc que queda al sol en totes dues vistes.",
            "credit": "Món a mà · Plànol original d’una plaça i una observació fictícies."
          },
          "atles": {
            "src": "illustracions/m139/una-placa-quatre-bancs-atles.png",
            "thumbnail": "illustracions/m139/miniatures/una-placa-quatre-bancs-atles.jpg",
            "alt": "Dues vistes en volum des del mateix lloc. Es veuen l’arbre, el mur, els quatre bancs i el camí principal. L’ombra de la capçada passa del banc A als bancs B i C.",
            "caption": "Mira cap on es desplaça l’ombra de l’arbre. Assenyala el banc D i segueix el pas que cal deixar lliure.",
            "credit": "Món a mà · Maqueta original en 3D amb dues direccions de llum, feta per al cas fictici."
          }
        }
      },
      {
        "id": "dues-necessitats-una-proposta",
        "section": "proposta",
        "name": "Dues necessitats, una proposta",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.5405405405405406,
        "src": "illustracions/m139/dues-necessitats-una-proposta.png",
        "thumbnail": "illustracions/m139/miniatures/dues-necessitats-una-proposta.jpg",
        "alt": "Vista de prop del banc D i el pas d’entrada. Una veïna demana seure a l’ombra i en Pau demana espai per al cotxet. Al costat hi ha espai per indicar el destinatari i respondre tres preguntes.",
        "caption": "Escriu a qui adreçaries la proposta, quina millora demanes i quina observació et serviria per valorar-la.",
        "credit": "Món a mà · Activitat i recreació originals d’una plaça fictícia."
      }
    ],
    apartats: [
      apartat('ombra', 'On es pot seure a l’ombra?',
        'Tenir un lloc per descansar a l’ombra ajuda a **adaptar la plaça als dies de calor**. Podem mirar en quins bancs hi ha ombra i a quines hores.',
        [p('La classe mira els mateixos quatre bancs a les 12 h i a les 16 h del mateix dia. El banc D és al costat de l’entrada, a tocar del camí principal. Les observacions del cas són imaginades.'),
          taula(['Banc', '12 h', '16 h'], [['A', 'Ombra', 'Sol'], ['B', 'Sol', 'Ombra'], ['C', 'Sol', 'Ombra'], ['D', 'Sol', 'Sol']], 30),
          p('Amb dues observacions sabem què passa a aquestes hores. En un altre dia o estació, l’ombra pot caure en altres llocs.')],
        [passos('A les 12 h només A queda a l’ombra.', 'A les 16 h, B i C queden a l’ombra.', 'El banc D queda al sol a totes dues hores.')]),
      apartat('veus', 'Què necessita cadascú?',
        'Escoltar les persones que fan servir la plaça ens ajuda a preparar una proposta que tingui en compte **necessitats diferents**.',
        [p('Una veïna diu: «Quan arribo, m’agradaria poder seure a l’ombra a prop de l’entrada.» En Pau hi passa amb un cotxet i explica: «Necessito que el camí quedi lliure.» La classe busca maneres de fer ombra al banc D i conservar l’espai de pas.')],
        [passos('Digues què necessita la veïna per descansar.', 'Digues què necessita en Pau per passar-hi.', 'Pensa una millora que tingui en compte les dues necessitats.')]),
      apartat('proposta', 'A qui la fem arribar i què hi escrivim?',
        'Una **proposta** explica què hem observat, què voldríem millorar i com sabríem si ha funcionat. També ha d’indicar a qui s’adreça.',
        [p('Amb ajuda de l’escola, podem buscar al web de l’ajuntament el servei que s’ocupa de la plaça o el canal municipal de participació. Podem adjuntar el nostre recompte i un dibuix d’on es podria fer la millora.'),
          repte('Escriviu una proposta', 'Adreceu-vos a l’ajuntament. Citeu una dada del banc D, proposeu una manera de donar-li ombra i expliqueu com deixareu lliure el camí. Digueu què observaríeu per saber si la millora funciona.')],
        [passos('Completa «Hem vist que el banc D…».', 'Demana una millora que doni ombra i deixi el pas lliure.', 'Digues a qui enviaries la proposta.')]),
    ],
    ampliacio: repte('Comprovem si la millora funciona', 'Compareu plantar un arbre i posar un petit porxo. Penseu quan donaria ombra cada opció i quines cures necessitaria. Trieu dues hores i expliqueu com observaríeu el banc i el pas abans i després de la millora.'),
  });

  fitxa({
    code: 'M140', id: 'amb-que-ho-mesurem', title: 'Amb què ho mesurem?', theme: 'Instruments i mesures',
    description: 'Tria un instrument i una unitat, llegeix les marques i compara les mesures de dos equips.',
    intro: 'Al planter de la classe volem deixar espai entre els testos i saber quanta aigua surt de la regadora en mig minut. Per fer-ho, necessitem tres mesures diferents.',
    curriculum: [['indagacio', 'comparar', 'Tria instruments i unitats adequats, llegeix escales graduades i compara mesures preses en condicions semblants.']],
    coverFigure: "llegir-una-gerra-graduada",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Segueix la línia de mirada i llegeix les divisions de la gerra."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Relaciona la gerra del planter amb el detall del nivell de l’aigua."
      }
    ],
    figures: [
      {
        "id": "llegir-una-gerra-graduada",
        "section": "lectura",
        "name": "Llegir una gerra graduada",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "variants": {
          "pla": {
            "src": "illustracions/m140/llegir-una-gerra-graduada-pla.png",
            "thumbnail": "illustracions/m140/miniatures/llegir-una-gerra-graduada-pla.jpg",
            "alt": "Gerra transparent sobre una taula. La línia de mirada és horitzontal i coincideix amb el punt més baix de l’aigua. Entre 100 i 200 mL, l’escala està dividida en deu intervals iguals.",
            "caption": "Comença a 100 mL. Compta els intervals fins al punt més baix de l’aigua i digues quants mil·lilitres hi ha.",
            "credit": "Món a mà · Diagrama original d’un instrument de mesura. Referència de lectura del menisc: NIST, GMP 3."
          },
          "atles": {
            "src": "illustracions/m140/llegir-una-gerra-graduada-atles.png",
            "thumbnail": "illustracions/m140/miniatures/llegir-una-gerra-graduada-atles.jpg",
            "alt": "La mateixa gerra graduada al planter. Una ampliació de l’escala mostra el punt més baix de la corba de l’aigua, al cinquè interval després de 100 mL.",
            "caption": "Relaciona el retall amb la gerra sencera. Assenyala on faries coincidir la mirada i llegeix l’escala.",
            "credit": "Món a mà · Recreació original del planter amb la mateixa geometria de la gerra."
          }
        }
      },
      {
        "id": "tres-instruments-per-al-planter",
        "section": "eines",
        "name": "Tres instruments per al planter",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.7014925373134329,
        "src": "illustracions/m140/tres-instruments-per-al-planter.png",
        "thumbnail": "illustracions/m140/miniatures/tres-instruments-per-al-planter.jpg",
        "alt": "Tres instruments de reg. El zero del regle coincideix amb la vora d’un test. La gerra recull l’aigua de la regadora en mil·lilitres. El cronòmetre marca 30 segons.",
        "caption": "Tria quin instrument faries servir per mesurar la distància, el volum i el temps. Mostra a partir d’on llegiries el regle.",
        "credit": "Món a mà · Il·lustració original d’una prova de reg imaginada."
      }
    ],
    apartats: [
      apartat('eines', 'Què volem mesurar?',
        'Per fer una **mesura** triem la unitat i l’instrument segons què volem saber. Una llargada, una quantitat d’aigua i un temps es mesuren amb eines diferents.',
        [taula(['Què mesurem?', 'Instrument', 'Unitat'], [['Separació dels testos', 'Regle o cinta mètrica', 'Centímetres (cm)'], ['Aigua recollida', 'Gerra graduada', 'Mil·lilitres (mL)'], ['Temps de reg', 'Cronòmetre', 'Segons (s)']], 39),
          p('Amb el regle, posa la marca del 0 en un extrem de la separació i llegeix la marca on acaba. Amb el cronòmetre, comença a comptar quan cau la primera gota.')],
        [passos('Tria el regle per mesurar la separació.', 'Tria la gerra graduada per mesurar l’aigua.', 'Tria el cronòmetre per comptar els segons.')]),
      apartat('lectura', 'Com llegim una gerra graduada?',
        'Deixem la gerra en una superfície plana i posem els ulls a l’alçada de l’aigua. Llegim la marca que correspon al **nivell de l’aigua**.',
        [p('Si entre les marques de 100 mL i 200 mL hi ha deu intervals iguals, cada interval val 10 mL. La cinquena marca després de 100 mL correspon a 150 mL. Si la superfície es corba vora el vidre, llegeix el punt més baix de la corba.')],
        [passos('Posa la gerra plana.', 'Mira l’aigua a la mateixa alçada.', 'Entre 100 mL i 200 mL, troba la meitat. Són 150 mL.')]),
      apartat('comparar', 'Podem comparar què ha mesurat cada equip?',
        'Per comparar les dades, fem servir la **mateixa unitat** i anotem com hem fet la prova. Si alguna condició canvia, la tindrem en compte quan expliquem el resultat.',
        [taula(['Equip', 'Temps', 'Aigua recollida'], [['A', '30 s', '150 mL'], ['B', '30 s', '170 mL']], 30),
          p('En aquesta prova imaginada, els dos equips fan servir la mateixa regadora i la mateixa gerra, però no han marcat fins a quin punt inclinar la regadora.'),
          repte('Explica la diferència', 'Quin equip ha recollit més aigua? Quants mil·lilitres més? Proposa com repetiries la prova per mantenir també el mateix grau d’inclinació.')],
        [passos('Tots dos equips han trigat 30 s.', 'A ha recollit 150 mL i B, 170 mL.', 'Tria quin equip ha recollit més aigua.')]),
    ],
    ampliacio: repte('Una escala diferent', 'Una altra gerra té quatre intervals iguals entre 100 mL i 200 mL. Quant val cada interval? On situaries 150 mL? Explica amb quina de les dues gerres es pot llegir millor una quantitat pròxima a 170 mL.'),
  });

  fitxa({
    code: 'M141', id: 'que-fa-el-cos-amb-laire-i-el-menjar', title: 'Què fa el cos amb l’aire i amb el que mengem?', theme: 'La nutrició del cos',
    description: 'Segueix el recorregut dels nutrients, l’oxigen i les substàncies de rebuig.',
    intro: 'L’Aina menja pa i, més tard, puja les escales. Les cèl·lules dels músculs que fa servir necessiten nutrients i oxigen. Com els arriben?',
    curriculum: [['vida', 'sang', 'Relaciona la digestió, la respiració, la circulació i l’excreció seguint els nutrients, l’oxigen i les substàncies de rebuig.']],
    sources: [
      ['NIDDK · L’aparell digestiu i el seu funcionament', 'https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-digestivas/aparato-digestivo-funcionamiento'],
      ['NHLBI · L’aparell respiratori', 'https://www.nhlbi.nih.gov/es/salud/pulmones/sistema-respiratorio'],
      ['NIDDK · Els ronyons i el seu funcionament', 'https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-rinones/rinones-funcionamiento'],
    ],
    coverFigure: "dos-camins-fins-al-muscul",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Segueix els dos camins fins al mateix múscul."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Examina a la silueta els punts on l’oxigen i el sucre entren a la sang."
      }
    ],
    figures: [
      {
        "id": "dos-camins-fins-al-muscul",
        "section": "sang",
        "name": "Dos camins fins al múscul",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6170212765957446,
        "variants": {
          "pla": {
            "src": "illustracions/m141/dos-camins-fins-al-muscul-pla.png",
            "thumbnail": "illustracions/m141/miniatures/dos-camins-fins-al-muscul-pla.jpg",
            "alt": "L’oxigen de l’aire arriba a la sang pels alvèols. El sucre senzill del pa digerit passa de l’intestí prim a la sang. El cor impulsa per vasos la sang que arriba al mateix múscul.",
            "caption": "Segueix el cercle de l’oxigen i el quadrat del sucre senzill. En quin punt del recorregut de cadascun entren a la sang?",
            "credit": "Món a mà · Esquema original. Referències d’anatomia escolar: NIDDK i NHLBI."
          },
          "atles": {
            "src": "illustracions/m141/dos-camins-fins-al-muscul-atles.png",
            "thumbnail": "illustracions/m141/miniatures/dos-camins-fins-al-muscul-atles.jpg",
            "alt": "Silueta amb pulmons, cor, intestí prim i un múscul. El detall A mostra l’oxigen que passa de l’aire de l’alvèol al capil·lar. El detall B mostra el sucre senzill que travessa la paret intestinal i arriba a un vas.",
            "caption": "Localitza els detalls A i B a la silueta. En cada detall, digues quina substància es mou i cap a on.",
            "credit": "Món a mà · Il·lustració anatòmica simplificada original. Referències: NIDDK i NHLBI."
          }
        }
      },
      {
        "id": "tres-sortides-del-cos",
        "section": "rebuig",
        "name": "Tres sortides del cos",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "src": "illustracions/m141/tres-sortides-del-cos.png",
        "thumbnail": "illustracions/m141/miniatures/tres-sortides-del-cos.jpg",
        "alt": "Tres files mostren el diòxid de carboni de la sang a l’aire dels pulmons, substàncies de rebuig i part de l’aigua als ronyons, i les restes digestives que continuen pel tub digestiu. Els urèters porten l’orina a la bufeta.",
        "caption": "Assenyala els dos recorreguts que comencen a la sang i segueix el que continua per l’intestí gros.",
        "credit": "Món a mà · Esquema original. Referència sobre el sistema urinari: NIDDK."
      }
    ],
    apartats: [
      apartat('menjar', 'Què passa amb un tros de pa?',
        'La **digestió** transforma els aliments. A l’**intestí prim**, molts nutrients passen cap a la sang i es poden repartir pel cos.',
        [p('A la boca masteguem i barregem el pa amb saliva. El pa empassat baixa per l’esòfag fins a l’estómac. La digestió continua a l’intestí prim, on s’absorbeixen, entre d’altres, els sucres senzills que s’obtenen de l’aliment.')],
        [passos('Masteguem a la boca.', 'El menjar baixa a l’estómac i després va a l’intestí prim.', 'Digues on passen molts nutrients a la sang.')]),
      apartat('sang', 'Com els arriben l’oxigen i els nutrients?',
        'Als **pulmons**, l’oxigen de l’aire passa a la sang. El **cor** impulsa la sang, que porta oxigen i nutrients a les cèl·lules dels músculs i d’altres parts del cos.',
        [p('L’aire entra pel nas o la boca i arriba als pulmons. Allà hi ha uns saquets molt petits, els **alvèols**, al costat de vasos sanguinis. L’oxigen passa de l’aire dels alvèols a la sang. La sang el transporta i també reparteix nutrients.'),
          repte('Segueix els dos camins', 'Un sucre senzill del pa i l’oxigen de l’aire acaben arribant a un múscul. Escriu en quin òrgan passa a la sang cadascun i quin òrgan impulsa la sang.')],
        [passos('L’oxigen entra a la sang als pulmons.', 'Els nutrients hi poden entrar a l’intestí prim.', 'Digues quin òrgan impulsa la sang.')]),
      apartat('rebuig', 'Com surten del cos les substàncies de rebuig?',
        'La sang recull **substàncies de rebuig**. Porta el diòxid de carboni als pulmons i altres substàncies, com la urea, als ronyons.',
        [p('Als pulmons, el diòxid de carboni passa de la sang a l’aire i surt quan expirem. Els **ronyons** filtren la sang, en retiren substàncies de rebuig i part de l’aigua sobrant, i formen l’orina. Les restes de menjar que continuen pel tub digestiu contribueixen a formar la femta.')],
        [passos('El diòxid de carboni surt amb l’aire que expirem.', 'Els ronyons formen l’orina.', 'Digues on va el diòxid de carboni abans de sortir.')]),
    ],
    ampliacio: repte('Què canvia quan pugem escales?', 'Mentre pugem escales, els músculs treballen més. Sovint respirem més de pressa i el cor batega més de pressa. Explica com aquests dos canvis ajuden a portar oxigen al múscul i a retirar el diòxid de carboni.'),
  });

  fitxa({
    code: 'M142', id: 'llum-amb-sensor', title: 'Com fem que un llum s’encengui quan cal?', theme: 'Programació i sensors',
    description: 'Relaciona la lectura d’un sensor amb una regla, prova tres valors i ajusta el llindar.',
    intro: 'La classe vol que el llum d’una maqueta del racó de lectura s’encengui quan hi ha poca claror. Per provar la idea, imaginem un sensor i un programa que encén i apaga un llum.',
    curriculum: [['disseny', 'prova-sensor', 'Construeix i prova una seqüència que llegeix un sensor i controla una sortida amb una condició.']],
    sources: [['Micro:bit Educational Foundation · Un mesurador de llum', 'https://www.microbit.org/projects/make-it-code-it/energy-light-meter/']],
    coverFigure: "quan-sencen-el-llum",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Segueix la condició del programa i el retorn a la lectura."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Compara què fa el mateix llum en dues situacions de claror."
      }
    ],
    figures: [
      {
        "id": "quan-sencen-el-llum",
        "section": "condicio",
        "name": "Quan s’encén el llum?",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6642335766423357,
        "variants": {
          "pla": {
            "src": "illustracions/m142/quan-sencen-el-llum-pla.png",
            "thumbnail": "illustracions/m142/miniatures/quan-sencen-el-llum-pla.jpg",
            "alt": "Diagrama amb una pregunta. Si el valor del sensor és inferior a 40, encén el llum. Amb 40 o més, l’apaga. Després de totes dues decisions, el programa torna a llegir el sensor.",
            "caption": "Segueix els dos camins del programa. Explica què fa després d’encendre o apagar el llum.",
            "credit": "Món a mà · Diagrama original. Referència per al sensor de llum: Micro:bit Educational Foundation."
          },
          "atles": {
            "src": "illustracions/m142/quan-sencen-el-llum-atles.png",
            "thumbnail": "illustracions/m142/miniatures/quan-sencen-el-llum-atles.jpg",
            "alt": "Dues vistes de la mateixa maqueta d’un racó de lectura. El sensor és vora el llibre. Amb la lectura 20 el llum és encès i amb la lectura 75 és apagat.",
            "caption": "Assenyala què mesura el sensor i explica amb la regla del Pla per què el llum canvia d’estat.",
            "credit": "Món a mà · Maqueta tridimensional original recreada per al cas d’aula."
          }
        }
      },
      {
        "id": "tres-lectures-del-sensor",
        "section": "prova-sensor",
        "name": "Tres lectures del sensor",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6764705882352942,
        "src": "illustracions/m142/tres-lectures-del-sensor.png",
        "thumbnail": "illustracions/m142/miniatures/tres-lectures-del-sensor.jpg",
        "alt": "La lectura 20 encén el llum. La lectura 40 és el llindar i l’apaga. Amb 75 continua apagat. A sota hi ha espai per anotar una predicció amb 39 i comparar-la amb 40.",
        "caption": "Prediu què farà el llum amb 39 i amb 40. Després comprova com canvia quan passes de 20 a 75.",
        "credit": "Món a mà · Activitat original amb les dades de la fitxa."
      }
    ],
    apartats: [
      apartat('sensor', 'Quina informació llegeix el programa?',
        'Un **sensor de llum** mesura la claror i dona un valor. En el nostre model, els valors van de 0 a 255 i augmenten quan hi arriba més llum.',
        [p('El número és l’entrada del programa. L’acció d’encendre o apagar el llum és la sortida. Per provar el programa, podem donar-li valors diferents sense moure el llum de la maqueta.')],
        [passos('El sensor mesura la llum.', 'Tria quina lectura indica més claror: 20 o 75.')]),
      apartat('condicio', 'Quina regla ha de seguir el llum?',
        'Una **condició** decideix entre dues accions. Si la lectura és **menor que 40**, encén el llum. En qualsevol altre cas, apaga’l.',
        [p('El programa repeteix aquests dos passos mentre funciona.'),
          passos('Llegeix el sensor.', 'Si el valor és menor que 40, encén el llum. Si no, apaga’l.'),
          p('El 40 és el **llindar**, el valor que separa els dos casos. Amb la regla que hem escrit, un valor igual a 40 va amb els casos en què el llum s’apaga.')],
        [passos('Llegeix un número.', 'Si és més petit que 40, encén el llum.', 'Amb 40 o més, apaga el llum.')]),
      apartat('prova-sensor', 'Funciona amb valors diferents?',
        'Fem proves abans de donar el programa per acabat. Triem un valor **menor**, un d’**igual** i un de **més gran** que el llindar.',
        [taula(['Lectura del sensor', 'Sortida esperada', 'Sortida observada'], [['20', 'Encès', 'Encès'], ['40', 'Apagat', 'Apagat'], ['75', 'Apagat', 'Apagat']], 36),
          p('Aquest registre és una simulació. Després d’encendre el llum amb 20, podem donar-li 75 per comprovar que es torna a apagar.'),
          repte('Posa a prova la regla', 'Prediu què passarà quan el sensor llegeixi 39 i després 40. Explica per què les dues respostes són diferents tot i que els nombres són molt a prop.')],
        [passos('Amb 20, el llum està encès.', 'Amb 40 i amb 75, està apagat.', 'Decideix si amb 39 estaria encès o apagat.')]),
    ],
    ampliacio: repte('Ajustem quan s’encén', 'La classe puja el llindar de 40 a 60. Què farà ara el llum amb lectures de 39, 40, 59, 60 i 75? Tria una lectura que canviï de resposta i explica a què es deu.'),
  });

  fitxa({
    code: 'M143', id: 'orientar-nos-amb-la-bruixola', title: 'Com ens orientem quan no coneixem el camí?', theme: 'Orientació i brúixola',
    description: 'Orienta un plànol amb una brúixola i guia algú per una plaça amb punts cardinals i referències.',
    intro: 'Un grup voldria anar de l’entrada d’una plaça fins al casal. Per saber cap on caminar, té un plànol, una brúixola i alguns llocs que pot reconèixer.',
    curriculum: [['cartografia', 'itinerari', 'Orienta un plànol amb la brúixola i descriu un itinerari amb punts cardinals i referències que permeten comprovar la posició.']],
    sources: [['Réseau Canopé · Els punts cardinals', 'https://lesfondamentaux.reseau-canope.fr/fileadmin/user_upload/fiches_pedagogiques/Fondamentaux_FE203_CatalanEls_punts_cardinals.pdf']],
    coverFigure: "la-placa-i-el-nord",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Localitza els llocs de la plaça amb la quadrícula."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Relaciona la maqueta, el plànol i la punta nord de la brúixola."
      }
    ],
    figures: [
      {
        "id": "la-placa-i-el-nord",
        "section": "orientar",
        "name": "La plaça i el nord",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6170212765957446,
        "variants": {
          "pla": {
            "src": "illustracions/m143/la-placa-i-el-nord-pla.png",
            "thumbnail": "illustracions/m143/miniatures/la-placa-i-el-nord-pla.jpg",
            "alt": "Plànol d’una plaça fictícia de quatre per quatre caselles, amb el nord cap a dalt. L’entrada és a A4, la font a A2, l’arbre a C2 i el casal a D2.",
            "caption": "Localitza la font, l’arbre i el casal a la fila 2. Indica si l’arbre queda a l’est o a l’oest de la font.",
            "credit": "Món a mà · Plànol original d’una plaça fictícia."
          },
          "atles": {
            "src": "illustracions/m143/la-placa-i-el-nord-atles.png",
            "thumbnail": "illustracions/m143/miniatures/la-placa-i-el-nord-atles.jpg",
            "alt": "Maqueta de la mateixa plaça amb els quatre llocs a les mateixes caselles. En un detall, la punta nord de l’agulla de la brúixola coincideix amb la direcció de la fletxa nord al plànol.",
            "caption": "Comprova que els quatre llocs coincideixen amb el Pla. Assenyala què et permet orientar el plànol.",
            "credit": "Món a mà · Axonometria original i detall d’una brúixola escolar."
          }
        }
      },
      {
        "id": "de-lentrada-al-casal-amb-bruixola",
        "section": "itinerari",
        "name": "De l’entrada al casal amb brúixola",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "src": "illustracions/m143/de-lentrada-al-casal-amb-bruixola.png",
        "thumbnail": "illustracions/m143/miniatures/de-lentrada-al-casal-amb-bruixola.jpg",
        "alt": "Dos plànols de la plaça amb sortida i arribada. El primer proposa anar dues caselles al nord i tres a l’est. El segon tanca el tram d’A2 a B2 i manté disponible la fila 3.",
        "caption": "Traça el primer recorregut i comprova que passa per C2. Troba una volta pel segon plànol i escriu-ne les instruccions.",
        "credit": "Món a mà · Activitat original amb la mateixa quadrícula."
      }
    ],
    apartats: [
      apartat('referencies', 'Com sabem on som?',
        'Una **referència** és un lloc o un objecte que podem reconèixer tant al plànol com a la plaça. Ens ajuda a situar-nos, com quan trobem l’entrada o la font.',
        [p('Dibuixa el plànol de la plaça imaginada amb quatre files i quatre columnes. Posa les lletres A, B, C i D d’esquerra a dreta, i els nombres de l’1 al 4 de dalt a baix. En aquest plànol la fletxa del nord apunta cap a dalt.'),
          taula(['Referència', 'Casella'], [['Entrada', 'A4'], ['Font', 'A2'], ['Arbre', 'C2'], ['Casal', 'D2']], 52)],
        [p('Marca l’entrada a A4, la font a A2, l’arbre a C2 i el casal a D2.'),
          passos('Troba l’entrada i la font a la columna A.', 'Troba l’arbre i el casal a la fila 2.')]),
      apartat('orientar', 'Com fem coincidir el plànol amb la plaça?',
        'La punta marcada de l’agulla de la **brúixola** indica aproximadament el nord. Gira el plànol fins que la seva fletxa del nord apunti en el mateix sentit.',
        [p('Deixa la brúixola plana i espera que l’agulla s’aturi. Aparta-la d’imants i d’objectes metàl·lics grans. Quan el plànol estigui orientat, comprova si la font es troba cap on la situa el plànol. Si mires cap al nord, tindràs l’est a la dreta i l’oest a l’esquerra.')],
        [passos('Posa la brúixola plana.', 'Busca la punta que indica el nord.', 'Gira el plànol fins que la seva fletxa apunti igual.')]),
      apartat('itinerari', 'Com anem de l’entrada al casal?',
        'En un **itinerari** podem indicar cap on anem, quanta distància recorrem i quina referència trobarem abans de canviar de direcció.',
        [p('Al plànol de la plaça, surt de l’entrada A4 i avança dues caselles cap al nord fins a la font A2. Des de la font, avança tres caselles cap a l’est. Passaràs pel costat de l’arbre C2 i arribaràs al casal D2.'),
          repte('Guia una altra persona', 'Traça el camí i escriu els dos trams. Afegeix el nom del lloc on canviaràs de direcció i el d’una referència que et permeti comprovar el segon tram.')],
        [passos('Des d’A4, puja dues caselles cap a la font.', 'A la font, avança tres caselles cap a l’est.', 'Digues quina referència trobes abans d’arribar.')]),
    ],
    ampliacio: repte('Tanquem un tram del camí', 'El tram entre la font A2 i la casella B2 està tancat. La fila 3 és transitable i s’hi pot entrar pels costats A i D. Troba una volta per arribar de la font al casal. Escriu la direcció i les caselles de cada tram.'),
  });

  fitxa({
    code: 'M144', id: 'seguir-les-pistes-del-paleolitic', title: 'Com vivien els grups que es movien per trobar aliment?', theme: 'Prehistòria i arqueologia',
    description: 'Llegeix tres restes d’una excavació escolar i explica què poden indicar sobre la vida al paleolític.',
    intro: 'Fa uns 60.000 anys, grups de neandertals van fer estades a l’Abric Romaní, a Capellades. Les persones que hi excaven han trobat fogars, eines de pedra i restes d’animals. Què ens poden explicar?',
    curriculum: [['passat', 'restes', 'Interpreta restes arqueològiques i relaciona activitats del paleolític amb les proves que permeten proposar-les.']],
    sources: [['IPHES-CERCA · Les excavacions a l’Abric Romaní', 'https://comunicacio.iphes.cat/cat/news/new/369/category/1/noticies.html']],
    coverFigure: "tres-pistes-dun-campament",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Localitza les tres restes a la planta d’excavació."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Compara textures i marques als detalls amb escala."
      }
    ],
    figures: [
      {
        "id": "tres-pistes-dun-campament",
        "section": "restes",
        "name": "Tres pistes d’un campament",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "variants": {
          "pla": {
            "src": "illustracions/m144/tres-pistes-dun-campament-pla.png",
            "thumbnail": "illustracions/m144/miniatures/tres-pistes-dun-campament-pla.jpg",
            "alt": "Planta d’una safata d’excavació recreada. A situa carbó i pedres amb senyals de calor, B una pedra tallada i C un fragment d’os d’animal amb marques fines.",
            "caption": "Localitza A, B i C al registre i descriu què observes en cada lloc.",
            "credit": "Món a mà · Registre d’aula recreat. Cas de referència: Abric Romaní, IPHES-CERCA."
          },
          "atles": {
            "src": "illustracions/m144/tres-pistes-dun-campament-atles.png",
            "thumbnail": "illustracions/m144/miniatures/tres-pistes-dun-campament-atles.jpg",
            "alt": "Tres detalls de la mateixa safata amb escala de cinc centímetres. S’hi veuen carbons i pedres, les cares d’una pedra tallada i solcs fins en un fragment d’os d’animal.",
            "caption": "Relaciona els tres retalls amb la planta. Explica quin tret de l’os només es distingeix de prop.",
            "credit": "Món a mà · Maqueta tridimensional original. Disposició fictícia basada en tipus de troballes de l’Abric Romaní."
          }
        }
      },
      {
        "id": "de-la-troballa-a-la-pregunta",
        "section": "interpretar",
        "name": "De la troballa a la pregunta",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "src": "illustracions/m144/de-la-troballa-a-la-pregunta.png",
        "thumbnail": "illustracions/m144/miniatures/de-la-troballa-a-la-pregunta.jpg",
        "alt": "Una franja mostra les tres troballes. Una segona suggereix que el carbó i les pedres podrien indicar un fogar. Deixa espai per escriure què voldríem examinar de les marques de l’os.",
        "caption": "Descriu una cosa que es veu i una que en podríem deduir. Escriu què et caldria observar de més a prop.",
        "credit": "Món a mà · Activitat original amb les restes del registre recreat."
      }
    ],
    apartats: [
      apartat('moure', 'Per què es movien alguns grups?',
        'Durant el **paleolític**, molts grups es desplaçaven per trobar aliments i altres recursos. Podien fer estada en un lloc protegit i aprofitar el que hi havia a prop.',
        [p('Els animals i els aliments vegetals que es podien trobar canviaven segons el lloc i l’època de l’any. Un abric sota la roca podia protegir part del campament. Els grups podien tornar a un lloc en altres moments.')],
        [p('Alguns grups canviaven de lloc per trobar menjar. Digues què podrien fer en un lloc protegit de la pluja.')]),
      apartat('restes', 'Què trobem quan excavem?',
        'Les **restes arqueològiques** són materials del passat que podem observar. També és important anotar on s’han trobat i quines restes hi havia a prop.',
        [p('Les tres observacions següents formen un model d’aula inspirat en el jaciment.'),
          taula(['Resta', 'Què hi observem?'], [['A · Carbó i pedres', 'Són junts i les pedres tenen senyals de calor.'], ['B · Pedra tallada', 'Té una vora tallant i senyals de talla.'], ['C · Os d’animal', 'A la superfície hi ha marques fines.']], 42)],
        [passos('A és carbó amb pedres escalfades.', 'B és una pedra amb una vora tallant.', 'C és un os amb marques fines.')]),
      apartat('interpretar', 'Què ens indiquen les restes?',
        'A partir de les restes podem proposar una **interpretació**. Quan trobem carbó i pedres escalfades en un mateix punt, podem investigar si allà hi havia un fogar.',
        [p('La pedra tallada indica que algú va treballar la pedra. Per saber com es feia servir, podem examinar el desgast de la vora. Si a l’os hi ha marques, n’estudiem la forma per veure si podrien haver-se fet en tallar la carn.'),
          repte('De la resta a l’explicació', 'Tria A, B o C. Escriu què hi pots observar, què et fa pensar i quina altra pista t’ajudaria a comprovar-ho.')],
        [passos('Tria la resta que pot indicar on es feia foc.', 'Digues què hi veus i què et fa pensar.')]),
    ],
    ampliacio: repte('Apareix un os lluny del fogar', 'L’equip troba un altre os amb marques més lluny de les restes de carbó. Abans de dir que tots dos ossos són de la mateixa estada, proposa què compararies. Pensa en la capa de terra, la posició i les marques.'),
  });

  fitxa({
    code: 'M145', id: 'com-es-refreda-una-tassa', title: 'Què fa que una tassa es refredi més de pressa?', theme: 'Calor i materials',
    description: 'Mesura la temperatura i compara com es refreda l’aigua amb una funda de roba i sense.',
    intro: 'L’Aina vol saber si una funda de roba ajuda a mantenir l’aigua tèbia. La classe prepara dues tasses i apunta la temperatura en tres moments.',
    curriculum: [['materia', 'registre-calor', 'Mesura temperatures i compara com un material aïllant modifica la transferència de calor en una prova amb condicions comparables.']],
    coverFigure: "dues-tasses-mateixa-prova",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compara el nivell, la punta dels termòmetres i la funda."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Relaciona la tassa B amb el detall de la roba i la lectura inicial."
      }
    ],
    figures: [
      {
        "id": "dues-tasses-mateixa-prova",
        "section": "tasses",
        "name": "Dues tasses, la mateixa prova",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "variants": {
          "pla": {
            "src": "illustracions/m145/dues-tasses-mateixa-prova-pla.png",
            "thumbnail": "illustracions/m145/miniatures/dues-tasses-mateixa-prova-pla.jpg",
            "alt": "Tall lateral de dues tasses iguals amb la mateixa quantitat d’aigua. Els dos termòmetres tenen la punta submergida. Només B té una funda al lateral.",
            "caption": "Assenyala què canvia entre A i B i localitza dues coses que es mantenen iguals.",
            "credit": "Món a mà · Tall original de la prova d’aula."
          },
          "atles": {
            "src": "illustracions/m145/dues-tasses-mateixa-prova-atles.png",
            "thumbnail": "illustracions/m145/miniatures/dues-tasses-mateixa-prova-atles.jpg",
            "alt": "Dues tasses obertes sobre la mateixa taula, A sense funda i B amb funda. El detall de B mostra la funda lateral, la boca lliure i la lectura inicial de 36 °C.",
            "caption": "Localitza el retall a la taula i llegeix la temperatura inicial. Quina part de la tassa deixa lliure la funda?",
            "credit": "Món a mà · Maqueta tridimensional original d’una prova amb aigua tèbia."
          }
        }
      },
      {
        "id": "tres-mesures-de-temperatura",
        "section": "registre-calor",
        "name": "Tres mesures de temperatura",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "src": "illustracions/m145/tres-mesures-de-temperatura.png",
        "thumbnail": "illustracions/m145/miniatures/tres-mesures-de-temperatura.jpg",
        "alt": "Gràfic per a 0, 5 i 10 minuts. A registra 36, 31 i 27 °C. B registra 36, 33 i 30 °C. Les dues sèries comencen al mateix punt.",
        "caption": "Segueix els cercles d’A i els quadrats de B. Calcula quant ha baixat la temperatura de cada tassa al cap de 10 minuts.",
        "credit": "Món a mà · Gràfic original amb les dades imaginades de la fitxa."
      }
    ],
    apartats: [
      apartat('calor', 'Què passa quan l’aigua es refreda?',
        'Quan l’aigua és més calenta que l’aire de la classe, transfereix **calor** cap a l’entorn. La seva **temperatura** baixa i es va acostant a la de l’aire.',
        [p('Podem mesurar la temperatura amb un termòmetre i expressar-la en graus Celsius (°C). Alguns materials transmeten la calor amb més facilitat que d’altres. Una funda de roba pot alentir el pas de calor a través de la paret de la tassa.')],
        [passos('Digues si l’aigua tèbia està més calenta o més freda que l’aire de la classe.', 'Tria l’eina que mesura la temperatura: termòmetre o regle.')]),
      apartat('tasses', 'Com fem una comparació justa?',
        'Preparem dues tasses iguals amb la mateixa quantitat d’aigua tèbia i la mateixa temperatura inicial. A la **tassa B** hi posem una funda de roba. La **tassa A** queda tal com està.',
        [p('Amb ajuda d’una persona adulta, deixem les dues tasses al mateix lloc i fem servir dos termòmetres del mateix tipus. Mesurem a l’inici, al cap de 5 minuts i al cap de 10 minuts.')],
        [passos('Assenyala quina tassa porta la funda.', 'Digues què ha de ser igual a totes dues.', 'Prepara el registre dels minuts 0, 5 i 10.')]),
      apartat('registre-calor', 'Quina tassa conserva millor l’escalfor?',
        'Per saber quina tassa s’ha refredat més, comparem quant ha baixat la temperatura durant el **mateix temps**.',
        [taula(['Temps', 'Tassa A', 'Tassa B'], [['0 min', '36 °C', '36 °C'], ['5 min', '31 °C', '33 °C'], ['10 min', '27 °C', '30 °C']], 34),
          p('En aquest exemple amb dades imaginades, comparem quant ha baixat la temperatura des de 36 °C fins al valor dels 10 minuts.'),
          repte('Compara les dues baixades', 'Calcula quant ha baixat la temperatura de l’aigua a cada tassa en 10 minuts. Quines dades et fan pensar que la funda ha ajudat a conservar l’escalfor?')],
        [passos('A l’inici totes dues tasses són a 36 °C.', 'Al cap de 10 minuts, A és a 27 °C i B és a 30 °C.', 'Assenyala quina tassa continua més tèbia.')]),
    ],
    ampliacio: repte('Provem un altre material', 'Vols comparar una funda de roba amb una de cartró. Explica què mantindràs igual a més del temps de mesura. Quines dades recolliries per comprovar amb quin material baixa menys la temperatura?'),
  });

  fitxa({
    code: 'M146', id: 'qui-pot-veure-el-que-comparteixo', title: 'Qui pot veure el que comparteixo?', theme: 'Privacitat digital',
    description: 'Detecta quina informació revela una foto, tria qui la pot veure i protegeix el compte que fas servir.',
    intro: 'La Nora vol mostrar al grup de classe una foto de la maqueta d’un pont. En un racó de la foto es veu la cara d’un company i un full amb el seu nom i cognom.',
    curriculum: [['digital', 'public', 'Identifica dades personals en una imatge, limita l’accés segons el destinatari i aplica hàbits per protegir un compte.']],
    sources: [
      ['APDCAT · Difusió d’imatges de menors als centres educatius', 'https://apdcat.gencat.cat/web/.content/04-actualitat/noticies/documents/DifusioImatgesMenors.pdf'],
      ['Agència de Ciberseguretat de Catalunya · Contrasenyes segures', 'https://ciberseguretat.gencat.cat/ca/ciutadania/privacitat-dades/contrasenyes-segures'],
    ],
    coverFigure: "quina-foto-del-pont",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Comprova quins elements queden dins o fora dels dos requadres."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Examina la foto i els retalls de la cara i el full."
      }
    ],
    figures: [
      {
        "id": "quina-foto-del-pont",
        "section": "foto",
        "name": "Quina foto del pont?",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "variants": {
          "pla": {
            "src": "illustracions/m146/quina-foto-del-pont-pla.png",
            "thumbnail": "illustracions/m146/miniatures/quina-foto-del-pont-pla.jpg",
            "alt": "Dos enquadraments de la mateixa maqueta. El primer inclou una cara i un full retolat Nom i cognom. El segon deixa aquests elements fora.",
            "caption": "Compara els requadres. Assenyala què et permetria reconèixer algú.",
            "credit": "Món a mà · Esquema original d’una situació fictícia."
          },
          "atles": {
            "src": "illustracions/m146/quina-foto-del-pont-atles.png",
            "thumbnail": "illustracions/m146/miniatures/quina-foto-del-pont-atles.jpg",
            "alt": "Dues vistes de la mateixa maqueta feta amb llistons. La foto A inclou una cara fictícia i un full. Les ampliacions mostren els dos marges d’A. La foto B mostra el pont amb una paret buida al fons.",
            "caption": "Busca els dos retalls dins de la foto A. Tria quina foto faries servir per mostrar el pont amb menys dades personals.",
            "credit": "Món a mà · Maqueta i personatge fictici originals. Orientació d’APDCAT."
          }
        }
      },
      {
        "id": "qui-te-acces-a-la-foto",
        "section": "public",
        "name": "Qui té accés a la foto?",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6521739130434783,
        "src": "illustracions/m146/qui-te-acces-a-la-foto.png",
        "thumbnail": "illustracions/m146/miniatures/qui-te-acces-a-la-foto.jpg",
        "alt": "La mateixa foto es comparteix amb una sola persona, un grup tancat de classe o el públic. Les formes obertes i tancades diferencien els tres casos.",
        "caption": "Tria el nivell d’accés que permet mostrar el pont al grup de classe i explica per què.",
        "credit": "Món a mà · Activitat original amb tres situacions fictícies."
      }
    ],
    apartats: [
      apartat('foto', 'Què es veu al voltant de la maqueta?',
        'Una cara o un nom i cognom poden identificar una persona. Abans de compartir una imatge, **revisa el fons i els marges**.',
        [p('La Nora pot fer una nova foto amb la maqueta sola i comprovar que al fons hi ha una paret buida. Si vol que hi surti algú, primer ho ha de parlar amb aquella persona i seguir les indicacions de l’escola.')],
        [passos('Troba què permet identificar el company.', 'Decideix què ha de quedar dins de la nova foto.')]),
      apartat('public', 'Qui necessita veure la foto?',
        'Abans de compartir, tria **qui hi tindrà accés**. La Nora vol mostrar el pont al grup de classe.',
        [taula(['Opció del cas', 'Qui pot obrir la foto?'], [['Només jo', 'La Nora.'], ['Grup de classe', 'Les persones amb accés al grup.'], ['Públic', 'Qualsevol persona que trobi la publicació.']], 38),
          p('Comprova la llista de persones amb accés abans d’enviar un fitxer. Una persona que el rep en pot fer una còpia i compartir-la més endavant.'),
          repte('Tria amb qui comparteixes', 'Quina foto enviaries i amb quin accés? Explica com les dues decisions permeten mostrar la maqueta i alhora protegir el company.')],
        [passos('Tria la foto en què només es veu la maqueta.', 'Tria entre «Només jo», «Grup de classe» i «Públic» per enviar-la a la classe.')]),
      apartat('compte', 'Com protegim el compte?',
        'Tria una **contrasenya llarga i diferent** per a cada servei. Mantén-la en privat i tanca la sessió quan acabis en un dispositiu compartit.',
        [p('Amb l’ajuda d’una persona adulta, revisa quines opcions de seguretat ofereix el compte. Si tens l’opció d’activar la verificació en dos passos, hauràs de confirmar l’entrada amb una segona comprovació.')],
        [passos('Mantén la contrasenya en privat.', 'Troba l’opció de tancar la sessió a l’ordinador de classe.')]),
    ],
    ampliacio: repte('I si volem ensenyar-la a una altra classe?', 'La classe vol compartir la foto amb un altre grup de l’escola. Proposa com ampliar l’accés només a les persones que la necessiten. Explica què revisaríeu a la imatge i al fitxer compartit abans d’enviar-lo.'),
  });

  fitxa({
    code: 'M147', id: 'per-que-canvia-la-lluna', title: 'Per què no veiem sempre igual la Lluna?', theme: 'Fases i eclipsis',
    description: 'Fes servir un model del Sol, la Terra i la Lluna per explicar les fases i els eclipsis.',
    intro: 'En Biel veu la Lluna com un cercle gairebé complet. Dies més tard, només en veu una part clara. Vol saber què ha canviat.',
    curriculum: [['terra', 'fases', 'Relaciona les fases lunars amb les posicions del Sol, la Terra i la Lluna i distingeix les fases dels eclipsis.']],
    sources: [
      ['NASA · Les fases de la Lluna', 'https://science.nasa.gov/moon/moon-phases/'],
      ['NASA · Com es produeixen els eclipsis', 'https://science.nasa.gov/eclipses/geometry/'],
    ],
    coverFigure: "quatre-posicions-quatre-fases",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Segueix les posicions de l’òrbita i les lletres de les fases."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Compara la meitat il·luminada de les esferes amb la vista des de la Terra."
      }
    ],
    figures: [
      {
        "id": "quatre-posicions-quatre-fases",
        "section": "fases",
        "name": "Quatre posicions i quatre fases",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.425,
        "variants": {
          "pla": {
            "src": "illustracions/m147/quatre-posicions-quatre-fases-pla.png",
            "thumbnail": "illustracions/m147/miniatures/quatre-posicions-quatre-fases-pla.jpg",
            "alt": "Vista des de sobre del pol nord de la Terra, amb el Sol a l’esquerra. A és la lluna nova, B el quart creixent, C la lluna plena i D el quart minvant. Una franja separada mostra les quatre fases vistes des de la Terra.",
            "caption": "Segueix les fletxes i emparella cada posició amb la lletra de la fase corresponent.",
            "credit": "Món a mà · Diagrama original amb mides i distàncies simplificades. Referència de fases: NASA Science."
          },
          "atles": {
            "src": "illustracions/m147/quatre-posicions-quatre-fases-atles.png",
            "thumbnail": "illustracions/m147/miniatures/quatre-posicions-quatre-fases-atles.jpg",
            "alt": "La Terra i quatre posicions de la Lluna es mostren com a esferes amb relleu i textura. En cada posició, la meitat encarada al Sol és la que rep llum. A sota hi ha els discos vistos des de la Terra.",
            "caption": "Tria un quart i compara quin costat s’il·lumina a la planta i quin costat es veu clar des de la Terra.",
            "credit": "Món a mà · Il·lustració original. Referència de fases: NASA Science."
          }
        }
      },
      {
        "id": "quan-lombra-fa-un-eclipsi",
        "section": "eclipsis",
        "name": "Quan l’ombra fa un eclipsi",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.52,
        "src": "illustracions/m147/quan-lombra-fa-un-eclipsi.png",
        "thumbnail": "illustracions/m147/miniatures/quan-lombra-fa-un-eclipsi.jpg",
        "alt": "Tres vistes de costat: l’ombra de la Lluna arriba a la Terra en l’eclipsi de Sol, la Lluna entra a l’ombra terrestre en l’eclipsi de Lluna i la Lluna passa per damunt de l’ombra en una fase plena sense eclipsi.",
        "caption": "Assenyala quin cos fa l’ombra en cada eclipsi. Explica per què la tercera Lluna plena queda fora de l’ombra.",
        "credit": "Món a mà · Diagrama original amb la inclinació exagerada. Referència de geometria dels eclipsis: NASA Science."
      }
    ],
    apartats: [
      apartat('llum-lluna', 'D’on ve la llum de la Lluna?',
        'La Lluna **reflecteix** llum del Sol. Habitualment, el Sol n’il·lumina una meitat. Des de la Terra veiem una part diferent d’aquesta meitat a mesura que la Lluna gira al nostre voltant.',
        [p('En un model d’aula, una llanterna quieta fa de Sol i una pilota blanca fa de Lluna. Situa la pilota en llocs on li arribi la llum. Des del lloc de la Terra, observa quina part il·luminada veus en cada posició.')],
        [passos('Identifica què fa de Sol i què fa de Lluna.', 'Canvia de lloc la pilota.', 'Digues quina part queda encarada a la llanterna.')]),
      apartat('fases', 'Quina part il·luminada veiem des de la Terra?',
        'Una **fase** és l’aspecte de la Lluna vist des de la Terra. La porció clara augmenta de la Lluna nova a la plena i, després, disminueix.',
        [taula(['Fase', 'Què es veu des de la Terra?'], [['Quart minvant', 'En veiem il·luminada mitja cara i la porció clara disminueix.'], ['Lluna plena', 'En veiem il·luminada gairebé tota la cara.'], ['Lluna nova', 'Gairebé tota la cara visible és fosca.'], ['Quart creixent', 'En veiem il·luminada mitja cara i la porció clara augmenta.']], 35),
          repte('Ordena les quatre fases', 'Comença per Lluna nova i ordena les quatre fases de la taula. Explica com distingiries els dos quarts mirant si la porció clara creix o minva els dies següents.')],
        [passos('Troba la fase en què veiem gairebé tota la cara clara.', 'Digues si la porció clara creix o minva durant els dies després de la Lluna plena.')]),
      apartat('eclipsis', 'Quan es produeix un eclipsi?',
        'En un **eclipsi solar**, la Lluna passa entre la Terra i el Sol i la seva ombra cau sobre una part de la Terra. En un **eclipsi lunar**, la Lluna entra a l’ombra de la Terra.',
        [p('L’òrbita de la Lluna està una mica inclinada. En moltes llunes plenes la Lluna passa per damunt o per davall de l’ombra terrestre. Per això podem veure una Lluna plena sense que hi hagi un eclipsi.')],
        [passos('En un eclipsi lunar, digues quin cos fa l’ombra.', 'Amb les targetes Sol, Terra i Lluna, posa la Terra al mig per representar-lo.')]),
    ],
    ampliacio: repte('Dues llunes plenes diferents', 'En el model A, la Lluna plena entra a l’ombra de la Terra. En el model B, la Lluna plena passa per damunt de l’ombra. Dibuixa els dos casos. Indica on hi ha l’eclipsi i explica què canvia entre el model A i el B.'),
  });

  fitxa({
    code: 'M148', id: 'on-viu-mes-gent', title: 'Per què hi viu més gent en uns llocs que en d’altres?', theme: 'Població i territori',
    description: 'Compara tres viles imaginades i relaciona la distribució de la població amb el relleu i els serveis.',
    intro: 'La classe compara tres viles amb la mateixa superfície. Una té estació de tren, una altra està envoltada de camps i la tercera s’estén per un pendent.',
    curriculum: [['reptes', 'comptar-poblacio', 'Compara la població de territoris amb la mateixa superfície, interpreta la densitat i explora relacions amb el relleu, els transports i els serveis.']],
    sources: [['Idescat · Indicadors demogràfics i de territori. Metodologia', 'https://idescat.cat/pub/?id=inddt&lang=es&m=m']],
    coverFigure: "tres-viles-mateixa-superficie",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compara tres àrees de la mateixa superfície i localitza l’estació."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Observa el relleu i segueix les vies i les carreteres."
      }
    ],
    figures: [
      {
        "id": "tres-viles-mateixa-superficie",
        "section": "comptar-poblacio",
        "name": "Tres viles amb la mateixa superfície",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.52,
        "variants": {
          "pla": {
            "src": "illustracions/m148/tres-viles-mateixa-superficie-pla.png",
            "thumbnail": "illustracions/m148/miniatures/tres-viles-mateixa-superficie-pla.jpg",
            "alt": "Tres àrees iguals de 10 km². La Vila del Riu, amb estació i centre de salut, té 3.600 habitants. La Vila del Pla, amb carretera i camps, en té 1.600. La Vila de la Serra, amb pendent i carretera amb revolts, en té 400.",
            "caption": "Fes servir l’escala i localitza l’estació. Què pots comparar si totes tres àrees fan 10 km²?",
            "credit": "Món a mà · Cartografia original de tres llocs i poblacions inventats."
          },
          "atles": {
            "src": "illustracions/m148/tres-viles-mateixa-superficie-atles.png",
            "thumbnail": "illustracions/m148/miniatures/tres-viles-mateixa-superficie-atles.jpg",
            "alt": "Les mateixes tres àrees en volum. A la primera es veuen el riu, les vies i l’estació. La segona mostra camps en terreny poc inclinat. A la tercera, la carretera gira per un vessant.",
            "caption": "Segueix el traçat de les vies i el de la carretera amb revolts. Explica quines pistes donen el relleu i els serveis.",
            "credit": "Món a mà · Il·lustració en relleu original a partir de la geometria del Pla."
          }
        }
      },
      {
        "id": "cada-quadrat-quatre-cents-habitants",
        "section": "factors",
        "name": "Cada quadrat, quatre-cents habitants",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "src": "illustracions/m148/cada-quadrat-quatre-cents-habitants.png",
        "thumbnail": "illustracions/m148/miniatures/cada-quadrat-quatre-cents-habitants.jpg",
        "alt": "Files de nou, quatre i un quadrat per a la Vila del Riu, la Vila del Pla i la Vila de la Serra. Cada quadrat val 400 habitants i cada àrea fa 10 km².",
        "caption": "Comprova el recompte de cada vila i explica per què caldria fixar-se en la superfície si les àrees fossin diferents.",
        "credit": "Món a mà · Pictograma original amb dades fictícies. Referència de densitat de població: Idescat."
      }
    ],
    apartats: [
      apartat('comptar-poblacio', 'Quanta gent hi viu?',
        'Els **habitants** són les persones que viuen en un lloc. Si els territoris ocupen la mateixa superfície, podem comparar directament quants habitants hi ha en cadascun.',
        [p('Cada vila del cas ocupa **10 km²**. Les viles i les dades són inventades.'),
          taula(['Vila', 'Habitants', 'Què s’hi veu?'], [['Vila del Riu', '3.600', 'Estació i centre de salut.'], ['Vila del Pla', '1.600', 'Carretera i camps.'], ['Vila de la Serra', '400', 'Pendent i carretera amb revolts.']], 36)],
        [passos('Cada vila ocupa 10 km².', 'Al Riu hi ha 3.600 habitants, al Pla n’hi ha 1.600 i a la Serra n’hi ha 400.', 'Digues on viu més gent.')]),
      apartat('factors', 'Què pot influir en el lloc on viu la gent?',
        'El **relleu**, els **transports**, la feina i els serveis poden influir en la tria del lloc on viure. Cada persona o família pot tenir motius diferents.',
        [p('Una estació pot facilitar alguns desplaçaments i viure a prop d’un centre de salut pot ser important per a algunes famílies. Per saber per què la gent s’ha instal·lat en una vila, podem preguntar quins desplaçaments fa o on ha trobat habitatge i feina.'),
          repte('Quines pistes trobem a cada vila?', 'Representa els habitants amb quadrats. Fes servir un quadrat per cada 400 persones. Tria dues viles i explica una diferència que podria influir en el lloc on viu la gent. Digues quina dada més et caldria per comprovar-ho.')],
        [passos('Troba la vila que té estació i centre de salut.', 'Digues una cosa que l’estació pot facilitar.')]),
      apartat('densitat', 'I si els territoris tenen mides diferents?',
        'La **densitat de població** indica quants habitants corresponen, de mitjana, a cada quilòmetre quadrat. Es calcula dividint els habitants pels quilòmetres quadrats.',
        [p('Al Pla hi ha 1.600 persones en 10 km². Si fem 1.600 dividit entre 10, obtenim 160 habitants per km². La mitjana ens ajuda a comparar territoris. Dins d’una mateixa vila hi pot haver carrers amb molta gent i espais amb pocs habitatges.')],
        [p('Al Pla, 1.600 habitants repartits entre 10 km² són, de mitjana, 160 habitants per km².')]),
    ],
    ampliacio: repte('Un territori més extens', 'La Vila del Bosc té 800 habitants i ocupa 20 km². Compara-la amb la Vila de la Serra, de 400 habitants en 10 km². Quina té més habitants? Què passa quan compares els habitants per quilòmetre quadrat?'),
  });

  fitxa({
    code: 'M149', id: 'camins-segurs-cap-a-lescola', title: 'Com podem arribar a l’escola amb seguretat?', theme: 'Mobilitat i convivència',
    description: 'Compara dos camins escolars i valora com travessar, si tothom hi pot passar i quin tipus de transport és possible.',
    intro: 'En un barri imaginat, la Júlia i en Nil poden anar de la plaça a l’escola per dos camins. Voldrien arribar-hi en grup i poder passar-hi amb un cotxet.',
    curriculum: [
      ['civica', 'travessar', 'Identifica passos de vianants i semàfors i compara un itinerari escolar segons les condicions per travessar i l’accessibilitat.'],
      ['ecosocial', 'impacte', 'Compara maneres de fer un trajecte curt i explica un efecte de substituir un viatge en cotxe de combustió per un desplaçament a peu.'],
    ],
    sources: [['Servei Català de Trànsit · Situacions d’aprenentatge sobre mobilitat', 'https://transit.gencat.cat/web/.content/Edums/Documents/recursos_didactics/formadors/situacions-aprenentatge/06-SituacionsAprenentatge.pdf']],
    coverFigure: "dos-camins-fins-a-lescola",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Segueix els dos camins i localitza els passos i les escales."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Observa què cal comprovar abans de travessar a cada lloc."
      }
    ],
    figures: [
      {
        "id": "dos-camins-fins-a-lescola",
        "section": "camins",
        "name": "Dos camins fins a l’escola",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6056338028169015,
        "variants": {
          "pla": {
            "src": "illustracions/m149/dos-camins-fins-a-lescola-pla.png",
            "thumbnail": "illustracions/m149/miniatures/dos-camins-fins-a-lescola-pla.jpg",
            "alt": "Plànol fictici amb la plaça i l’escola com a punts comuns. El Camí A fa 650 m i té vorera contínua, cap graó i un pas amb semàfor. El Camí B fa 480 m i té escales i un pas sense semàfor.",
            "caption": "Segueix tots dos camins i digues quin permet evitar les escales i què cal vigilar en travessar.",
            "credit": "Món a mà · Plànol esquemàtic original d’un barri fictici."
          },
          "atles": {
            "src": "illustracions/m149/dos-camins-fins-a-lescola-atles.png",
            "thumbnail": "illustracions/m149/miniatures/dos-camins-fins-a-lescola-atles.jpg",
            "alt": "El mateix plànol amb tres detalls numerats. A l’1, un adult i dos infants esperen a la vorera davant del pas amb semàfor. El 2 mostra un pas sense semàfor i el 3 un tram d’escales.",
            "caption": "Vincula cadascun dels tres detalls amb el seu punt al mapa. Compara l’accessibilitat dels dos recorreguts.",
            "credit": "Món a mà · Reconstrucció original d’encreuaments ficticis. Orientació del Servei Català de Trànsit."
          }
        }
      },
      {
        "id": "canviar-un-trajecte-fins-a-lescola",
        "section": "impacte",
        "name": "Canviar un trajecte fins a l’escola",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "src": "illustracions/m149/canviar-un-trajecte-fins-a-lescola.png",
        "thumbnail": "illustracions/m149/miniatures/canviar-un-trajecte-fins-a-lescola.jpg",
        "alt": "Vuit trajectes ficticis, cinc a peu i tres amb cotxe de combustió. A la segona filera, una targeta passa del cotxe a l’opció a peu. Hi ha dos espais per als nous recomptes.",
        "caption": "Recompta els trajectes i explica què comprovaries del Camí A abans de fer-lo en grup.",
        "credit": "Món a mà · Activitat original amb trajectes inventats."
      }
    ],
    apartats: [
      apartat('camins', 'Què trobem a cada camí?',
        'Per triar un camí, mirem la **vorera**, els **punts per travessar** i els obstacles que poden dificultar el pas. També podem comparar la distància.',
        [taula(['Què hi trobem?', 'Camí A', 'Camí B'], [['Distància', '650 m', '480 m'], ['Vorera i graons', 'Vorera contínua i cap graó.', 'Un tram d’escales.'], ['Pas per travessar', 'Pas de vianants amb semàfor.', 'Pas de vianants sense semàfor.']], 33),
          p('Un camí és **accessible** si les persones el poden fer servir amb autonomia segons les seves necessitats. Un tram d’escales pot dificultar el pas amb un cotxet o una cadira de rodes.')],
        [passos('El camí A té vorera contínua i cap graó.', 'El camí B és més curt i té escales.', 'Digues per quin camí és més fàcil passar amb un cotxet.')]),
      apartat('travessar', 'Què fem abans de travessar?',
        'Al **pas de vianants**, ens aturem a la vorera i mirem en tots dos sentits. Si hi ha semàfor de vianants, esperem que es posi verd i comprovem que es pot travessar amb seguretat.',
        [p('Quan hi ha un vehicle a prop, esperem que s’aturi abans de travessar. Passem caminant pel pas i seguim atents al trànsit.'),
          repte('Tria un camí i justifica’l', 'Tria un camí per al grup amb el cotxet. Cita dues característiques del recorregut i explica què faries abans de travessar el carrer.')],
        [passos('Busca el pas de vianants.', 'Atura’t i mira.', 'Si hi ha semàfor, espera el verd i comprova que hi pots passar.')]),
      apartat('impacte', 'Què canvia si fem el trajecte a peu?',
        'Si fem un trajecte curt **a peu** en lloc d’anar-hi en un cotxe de combustió, evitem els gasos que emetria el motor durant aquell trajecte.',
        [p('En un recompte imaginat de vuit trajectes a l’escola, cinc s’han fet a peu i tres en cotxe de combustió. Si un dels trajectes en cotxe passa a fer-se a peu, quants n’hi haurà de cada tipus? Abans de fer el canvi, convé revisar amb les famílies quins trams es poden fer a peu.')],
        [passos('Comença amb cinc trajectes a peu i tres en cotxe.', 'Passa un trajecte del grup del cotxe al grup de caminar.', 'Compta quants n’hi ha ara de cada tipus.')]),
    ],
    ampliacio: repte('Una millora al camí escolar', 'Tria un punt d’un dels dos camins que es pugui millorar. Dibuixa com és ara i proposa un canvi. Explica a qui ajudaria i quin detall observaries per saber si és més fàcil arribar a l’escola a peu.'),
  });

  fitxa({
    code: 'M150', id: 'agrupar-animals-de-prop', title: 'Com podem agrupar els animals que trobem a prop?', theme: 'Classificació d’animals',
    description: 'Observa quatre animals i comprova com canvien els grups quan tries un altre criteri.',
    intro: 'A prop de l’escola, un colom camina per la vorera, una sargantana passa pel mur, una formiga obrera creua el terra i un cargol avança al costat d’una fulla.',
    curriculum: [['vida', 'agrupar', 'Classifica animals de l’entorn a partir de trets observables, explicita el criteri i relaciona alguns trets amb el moviment.']],
    sources: [['Museu de Ciències Naturals de Barcelona · Criteris de classificació dels vertebrats', 'https://edunat.museuciencies.cat/activitat/ens-mirem-la-barreja/']],
    coverFigure: "quatre-animals-en-detall",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compara quatre perfils i els trets que permeten agrupar-los."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Identifica al conjunt les potes de la formiga i el peu del cargol."
      }
    ],
    figures: [
      {
        "id": "quatre-animals-en-detall",
        "section": "observar",
        "name": "Quatre animals en detall",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.52,
        "variants": {
          "pla": {
            "src": "illustracions/m150/quatre-animals-en-detall-pla.png",
            "thumbnail": "illustracions/m150/miniatures/quatre-animals-en-detall-pla.jpg",
            "alt": "Quatre animals identificats amb A, B, C i D. El colom té dues potes; la sargantana, quatre; la formiga obrera, sis. Del cargol es veuen la closca i el peu ample.",
            "caption": "Assenyala dos trets visibles de cada animal i compara el nombre de potes.",
            "credit": "Món a mà · Perfils didàctics originals."
          },
          "atles": {
            "src": "illustracions/m150/quatre-animals-en-detall-atles.png",
            "thumbnail": "illustracions/m150/miniatures/quatre-animals-en-detall-atles.jpg",
            "alt": "Il·lustracions naturalistes a escales diferents del colom, la sargantana, la formiga obrera i el cargol. Dos retalls mostren les potes que surten del tòrax de la formiga i el peu del cargol.",
            "caption": "Busca al dibuix de conjunt cada retall. Compta les potes que surten del tòrax de la formiga i ressegueix el peu del cargol.",
            "credit": "Món a mà · Dibuixos originals d’observació, amb ampliacions."
          }
        }
      },
      {
        "id": "dos-criteris-quatre-targetes",
        "section": "agrupar",
        "name": "Dos criteris, quatre targetes",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.4615384615384615,
        "src": "illustracions/m150/dos-criteris-quatre-targetes.png",
        "thumbnail": "illustracions/m150/miniatures/dos-criteris-quatre-targetes.jpg",
        "alt": "Quatre targetes del colom, la sargantana, la formiga obrera i el cargol. A sota hi ha quatre espais per al nombre de potes i dos per agrupar per ales visibles.",
        "caption": "Retalla les quatre targetes i fes les dues agrupacions. Explica quan una targeta canvia de grup.",
        "credit": "Món a mà · Activitat retallable original."
      }
    ],
    apartats: [
      apartat('observar', 'Què podem observar del seu cos?',
        'Un **tret observable** és una característica que podem descriure fent servir allò que veiem. Podem comptar potes o fixar-nos en les ales, les plomes o la closca.',
        [taula(['Animal', 'Potes', 'Altres trets que veiem'], [['Colom', '2', 'Ales i plomes.'], ['Sargantana', '4', 'Escates i cua llarga.'], ['Formiga obrera', '6', 'Antenes.'], ['Cargol', '0', 'Closca i peu ample.']], 36),
          p('Podem observar els animals de lluny o amb fotografies. El cargol llisca sobre un peu musculós, que té sota el cos.')],
        [passos('El colom té dues potes.', 'La sargantana en té quatre i la formiga obrera en té sis.', 'El cargol es mou amb un peu ample.')]),
      apartat('agrupar', 'Quin criteri farem servir per agrupar-los?',
        'Un **criteri** és la regla que fem servir per agrupar. Si canviem de criteri, els grups poden canviar.',
        [p('Si el criteri és el nombre de potes, fem quatre grups. Si mirem si hi veiem ales, obtenim un grup amb el colom i un altre amb els altres tres animals d’aquesta observació.'),
          repte('Agrupa de dues maneres', 'Dibuixa quatre targetes, una per animal. Agrupa-les primer pel nombre de potes i després per la presència d’ales visibles. Quins tres animals queden junts quan fas servir el segon criteri?')],
        [passos('Defineix els grups «Amb ales visibles» i «Sense ales visibles».', 'Posa el colom al grup que li toca.', 'Digues on posaries la formiga obrera que hem observat.')]),
      apartat('moure-animals', 'Què ens ajuda a entendre el moviment?',
        'Els trets del cos donen pistes de **com es mou** cada animal. Un mateix animal es pot moure de més d’una manera.',
        [p('El colom pot caminar amb les potes i volar amb les ales. La sargantana i la formiga es desplacen amb les potes. El cargol llisca sobre el peu i porta la closca a sobre del cos.')],
        [p('El colom camina i vola. Quin tret fa servir per caminar? Quin fa servir per volar?')]),
    ],
    ampliacio: repte('Hi arriba una abella', 'Una abella adulta té sis potes i ales. Afegeix-la als dos agrupaments. Amb quin criteri va amb la formiga obrera? Amb quin va amb el colom? Justifica-ho amb un tret en cada cas.'),
  });

  fitxa({
    code: 'M151', id: 'separar-una-mescla', title: 'Podem tornar a separar una mescla?', theme: 'Mescles i separació',
    description: 'Tria entre filtració, decantació i evaporació segons què hi ha a la mescla.',
    intro: 'En Biel té tres gots. Un conté aigua i sorra, el segon aigua i oli, i el tercer aigua amb sal dissolta. Vol recuperar un material de cada got.',
    curriculum: [['materia', 'metodes', 'Distingeix mescles homogènies i heterogènies i tria una tècnica de separació segons la mida dels grans, la formació de capes o l’evaporació.']],
    sources: [['Royal Society of Chemistry · Separació de sorra i sal per filtració i evaporació', 'https://edu.rsc.org/experiments/separating-sand-and-salt-by-filtering-and-evaporation/386.article']],
    coverFigure: "tres-gots-tres-mescles",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compara els tres talls dels gots."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Examina de prop el sediment, la frontera entre capes i la dissolució."
      }
    ],
    figures: [
      {
        "id": "tres-gots-tres-mescles",
        "section": "mescles",
        "name": "Tres gots, tres mescles",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6402877697841727,
        "variants": {
          "pla": {
            "src": "illustracions/m151/tres-gots-tres-mescles-pla.png",
            "thumbnail": "illustracions/m151/miniatures/tres-gots-tres-mescles-pla.jpg",
            "alt": "Tres talls dels gots. Al got A la sorra queda al fons. Al B l’oli forma una capa damunt de l’aigua. Al C la sal està dissolta i l’aspecte és uniforme.",
            "caption": "Relaciona A, B i C amb el sediment, les dues capes i la dissolució.",
            "credit": "Món a mà · Talls i rètols originals."
          },
          "atles": {
            "src": "illustracions/m151/tres-gots-tres-mescles-atles.png",
            "thumbnail": "illustracions/m151/miniatures/tres-gots-tres-mescles-atles.jpg",
            "alt": "Tres gots transparents sobre la mateixa taula. Tres retalls mostren la sorra al fons d’A, la frontera entre l’oli i l’aigua de B i la dissolució transparent de C.",
            "caption": "Troba l’origen de cada retall al got i digues quins components pots distingir a simple vista.",
            "credit": "Món a mà · Maqueta tridimensional original."
          }
        }
      },
      {
        "id": "tres-maneres-de-separar-mescles",
        "section": "metodes",
        "name": "Tres maneres de separar mescles",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6285714285714286,
        "src": "illustracions/m151/tres-maneres-de-separar-mescles.png",
        "thumbnail": "illustracions/m151/miniatures/tres-maneres-de-separar-mescles.jpg",
        "alt": "La filtració reté la sorra al paper i deixa passar aigua. La decantació traspassa part de la capa d’oli i deixa aigua al primer got. Amb l’evaporació, el mateix plat acaba amb cristalls de sal.",
        "caption": "Segueix els recipients i identifica quin material es recupera en cada cas.",
        "credit": "Món a mà · Esquemes originals. Referència de filtració i evaporació: Royal Society of Chemistry."
      }
    ],
    apartats: [
      apartat('mescles', 'Què veiem quan barregem materials?',
        'En una **mescla heterogènia** podem distingir parts diferents. Una **mescla homogènia** té el mateix aspecte i la mateixa composició a tot arreu.',
        [p('Amb aigua i sorra podem veure grans o sorra dipositada al fons. L’aigua i l’oli, en repòs, formen dues capes. Quan tota la sal s’ha dissolt en l’aigua, deixa de veure’s en forma de grans i la mescla és homogènia.')],
        [passos('Busca el got en què es veuen dues capes.', 'Digues en quin got ja no veiem els grans que hi hem posat.')]),
      apartat('metodes', 'Què ens ajuda a separar cada mescla?',
        'Per separar una mescla, aprofitem una diferència entre els seus components. Triem un mètode segons el material que volem recuperar.',
        [taula(['Mescla', 'Mètode', 'Què recuperem?'], [['Aigua i sorra', 'Filtració', 'La sorra queda al filtre.'], ['Aigua i oli', 'Decantació', 'Apartem una de les capes.'], ['Aigua i sal dissolta', 'Evaporació', 'La sal queda al plat.']], 36),
          p('En la **filtració** l’aigua travessa el paper i els grans de sorra hi queden. En la **decantació**, deixem reposar les capes i aboquem amb cura una part de la capa de dalt en un altre got.')],
        [passos('Tria el filtre per retenir la sorra.', 'Deixa reposar l’aigua i l’oli per veure les dues capes.', 'Tria l’evaporació per recuperar la sal.')]),
      apartat('sal', 'On ha anat a parar la sal?',
        'La **sal dissolta** passa amb l’aigua a través del filtre. Si posem una mica d’aigua salada en un plat i deixem que l’aigua s’evapori a temperatura ambient, hi queda sal.',
        [p('L’aigua passa a l’aire com a vapor. Quan s’ha evaporat, podem observar la sal que ha quedat al plat.'),
          repte('Tria què faries amb cada got', 'Quin mètode faries servir per recuperar la sorra, l’oli i la sal? Tria un got i explica quina propietat dels materials aprofita el mètode.')],
        [passos('Abans d’evaporar-se, el plat conté aigua i sal.', 'Digues quin material quedarà al plat.')]),
    ],
    ampliacio: repte('Dos passos per separar sorra i sal', 'Tens sorra i sal barrejades. Si hi afegeixes aigua, la sal es dissol i la sorra queda en grans. Escriu en quin ordre faries servir el filtre i l’evaporació. Indica què recuperes en cada pas.'),
  });

  fitxa({
    code: 'M152', id: 'com-canvia-el-paisatge-dun-riu', title: 'Com es transforma el paisatge d’un riu?', theme: 'El riu i el relleu',
    description: 'Segueix els sediments pel riu i compara què fa l’aigua quan el sòl té vegetació.',
    intro: 'La classe compara tres punts d’un mateix riu imaginat després de la pluja. En un punt es veu una arrel que abans era tapada. Més avall hi ha una acumulació de sorra que abans era més petita.',
    curriculum: [['terra', 'recorregut-sediments', 'Interpreta indicis d’erosió, transport i sedimentació i planteja una prova per observar l’efecte de la vegetació sobre el sòl.']],
    sources: [
      ['U.S. Geological Survey · Sediments transportats per l’aigua', 'https://www.usgs.gov/water-science-school/science/sediment-and-suspended-sediment'],
      ['U.S. Geological Survey · Erosió dels marges i vegetació', 'https://pubs.usgs.gov/sir/2021/5025/sir20215025.pdf'],
    ],
    coverFigure: "del-marge-a-la-vora",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Segueix el corrent i localitza els tres punts del riu."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Compara l’arrel i el banc de sorra en el mateix enquadrament abans i després."
      }
    ],
    figures: [
      {
        "id": "del-marge-a-la-vora",
        "section": "recorregut-sediments",
        "name": "Del marge a la vora",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.5724137931034483,
        "variants": {
          "pla": {
            "src": "illustracions/m152/del-marge-a-la-vora-pla.png",
            "thumbnail": "illustracions/m152/miniatures/del-marge-a-la-vora-pla.jpg",
            "alt": "Riu fictici amb fletxes de corrent i tres punts. A marca un marge amb terra despresa i una arrel visible. B marca un tram amb aigua tèrbola i partícules. C indica una acumulació de sorra a la vora.",
            "caption": "Segueix el corrent i descriu què li passa al sediment en cadascun dels tres punts.",
            "credit": "Món a mà · Plànol original d’un riu fictici. Referència de sediments: USGS."
          },
          "atles": {
            "src": "illustracions/m152/del-marge-a-la-vora-atles.png",
            "thumbnail": "illustracions/m152/miniatures/del-marge-a-la-vora-atles.jpg",
            "alt": "El mateix riu i els punts A, B i C. Hi ha vistes abans i després del marge amb l’arbre i l’arrel, i de la vora amb joncs on creix l’acumulació de sorra.",
            "caption": "Troba les referències fixes als quatre detalls i digues quina diferència observes abans i després.",
            "credit": "Món a mà · Il·lustració original d’un paisatge inventat."
          }
        }
      },
      {
        "id": "dues-safates-amb-la-mateixa-pluja",
        "section": "safates",
        "name": "Dues safates amb la mateixa pluja",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.5833333333333333,
        "src": "illustracions/m152/dues-safates-amb-la-mateixa-pluja.png",
        "thumbnail": "illustracions/m152/miniatures/dues-safates-amb-la-mateixa-pluja.jpg",
        "alt": "Dos talls de safates de la mateixa mida, amb el mateix pendent, aigua i terra. A té vegetació amb arrels i B presenta sòl descobert. Els gots són iguals i hi ha espai per anotar el sediment de cadascun.",
        "caption": "Assenyala la condició que canvia. Mesura el sediment als dos gots després del mateix temps de repòs.",
        "credit": "Món a mà · Esquema original de la prova d’aula. Referència: USGS."
      }
    ],
    apartats: [
      apartat('marge', 'Com pot canviar el marge?',
        'En un riu hi ha **erosió** quan l’aigua arrenca materials d’un lloc. Després de la pluja, el corrent es pot endur part de la terra d’un marge.',
        [p('Al punt A es veu una arrel i un tros de marge ha perdut terra. Si comparem dues vistes fetes des del mateix lloc, podem buscar quina part del marge ha canviat.')],
        [passos('Troba l’arrel que ara es veu.', 'Digues què ha passat amb la terra que la cobria.')]),
      apartat('recorregut-sediments', 'Com es mouen i on es dipositen els materials?',
        'El **transport** es produeix quan el corrent s’endú materials. La **sedimentació** es produeix quan part d’aquests materials es dipositen.',
        [taula(['Punt del riu', 'Pista que hi trobem'], [['A · Marge de dalt', 'Una arrel que abans era tapada.'], ['B · Tram del mig', 'Aigua tèrbola amb partícules en moviment.'], ['C · Vora de baix', 'Més sorra allà on l’aigua va més a poc a poc.']], 39),
          repte('Quin procés explica cada pista?', 'Relaciona cada punt amb erosió, transport o sedimentació. Explica quina pista has fet servir per decidir en un dels tres casos.')],
        [passos('El punt A ha perdut terra.', 'Al punt B l’aigua arrossega partícules.', 'Al punt C hi ha més sorra acumulada. Digues on s’han dipositat materials.')]),
      apartat('safates', 'Què pot canviar si hi ha plantes al marge?',
        'Les **arrels** poden subjectar el sòl. Per estudiar-ho, podem comparar dos models amb la mateixa inclinació, un amb plantes i un altre amb el sòl descobert.',
        [p('Prepara dues safates amb la mateixa quantitat del mateix tipus de terra. Aboca-hi la mateixa quantitat d’aigua de la mateixa manera. Recull l’aigua que surt de cada safata en gots iguals i deixa reposar tots dos gots el mateix temps. Compara el gruix del sediment que s’hi diposita.')],
        [passos('Prepara una safata amb plantes i una amb el sòl descobert.', 'Aboca la mateixa quantitat d’aigua a cadascuna.', 'Compara quin got té una capa més gruixuda al fons.')]),
    ],
    ampliacio: repte('Comparem la inclinació', 'Vols saber què passa si canvies la inclinació de la safata. Dissenya una prova amb dues safates. Digues què mantindràs igual, quina serà la diferència i quina dada apuntaràs per comparar el sediment recollit.'),
  });

  fitxa({
    code: 'M153', id: 'quan-van-comencar-a-conrear', title: 'Què va canviar quan alguns grups van començar a conrear?', theme: 'Neolític i primers poblats pagesos',
    description: 'Relaciona troballes del poblat de la Draga amb el conreu, la ramaderia i la vida al poblat.',
    intro: 'Fa uns 7.300 anys, una comunitat vivia en cabanes a la vora de l’estany de Banyoles. Les excavacions de la Draga han recuperat peces de fusta, restes d’animals i grans de cereal.',
    curriculum: [['passat', 'proves-draga', 'Interpreta proves d’un jaciment neolític, relaciona l’agricultura i la ramaderia amb la vida al poblat i situa els primers metalls en un moment posterior del cas català.']],
    sources: [
      ['Museu Arqueològic de Banyoles · El parc neolític de la Draga', 'https://www.museusdebanyoles.cat/arqueologic/Descobreix-el-patrimoni/El-parc-neolitic-de-la-Draga'],
      ['Museu Arqueològic de Banyoles · Restes recuperades en l’excavació', 'https://www.museusdebanyoles.cat/arqueologic/el-museu/el-museu/Peca-destacada/ID/1153'],
      ['Museu d’Arqueologia de Catalunya · Eines de pedra i primers metalls', 'https://www.mac.cat/ca/Descobreix-Portada/Arqueoblog-Portada/Llistat-Arqueoblog/museu-endins/2022_04_06_grans-lamines'],
    ],
    coverFigure: "tres-troballes-de-la-draga",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Identifica els grans, la fusta i els fragments d’os."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Examina la textura i la forma als retalls de les recreacions."
      }
    ],
    figures: [
      {
        "id": "tres-troballes-de-la-draga",
        "section": "proves-draga",
        "name": "Tres troballes de la Draga",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6056338028169015,
        "variants": {
          "pla": {
            "src": "illustracions/m153/tres-troballes-de-la-draga-pla.png",
            "thumbnail": "illustracions/m153/miniatures/tres-troballes-de-la-draga-pla.jpg",
            "alt": "Tres tipus de resta de la Draga, a Banyoles. A mostra grans de blat i ordi; B, pilars i fusta treballada; C, ossos d’ovelles i cabres.",
            "caption": "Relaciona cada targeta amb conrear, construir o la presència d’animals.",
            "credit": "Món a mà · Dibuixos originals de tipus de troballa. Museu Arqueològic de Banyoles."
          },
          "atles": {
            "src": "illustracions/m153/tres-troballes-de-la-draga-atles.png",
            "thumbnail": "illustracions/m153/miniatures/tres-troballes-de-la-draga-atles.jpg",
            "alt": "Tres recreacions de tipus de restes. Els retalls mostren el solc dels grans, les fibres de la fusta i el perfil dels fragments d’os. Les lletres situen cada ampliació dins la imatge sencera.",
            "caption": "Relaciona cada retall amb el conjunt i descriu una forma o textura que s’hi pugui observar.",
            "credit": "Món a mà · Maquetes originals de tipus de troballa documentats. Museu Arqueològic de Banyoles."
          }
        }
      },
      {
        "id": "viure-prop-dels-camps",
        "section": "canvis-poblat",
        "name": "Viure prop dels camps",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6170212765957446,
        "src": "illustracions/m153/viure-prop-dels-camps.png",
        "thumbnail": "illustracions/m153/miniatures/viure-prop-dels-camps.jpg",
        "alt": "Reconstrucció possible d’un poblat amb cabanes de fusta a la vora de l’estany. Tres marques situen la sembra, la cura i la collita al mateix camp en moments diferents. Una quarta marca indica on es pot desar gra o llavor.",
        "caption": "Ressegueix les quatre accions i explica per què es podia desar una part del gra de la collita.",
        "credit": "Món a mà · Reconstrucció original possible d’un poblat neolític a la vora de l’estany."
      }
    ],
    apartats: [
      apartat('camp', 'Què vol dir conrear i criar animals?',
        'Conrear és sembrar i cuidar plantes per obtenir-ne aliments o altres materials. La **ramaderia** consisteix a criar i cuidar animals domèstics.',
        [p('Al neolític, moltes comunitats de la zona van incorporar aquestes activitats. Podien guardar part del gra per menjar-lo i reservar-ne per sembrar. També continuaven aprofitant plantes i animals silvestres.')],
        [passos('Digues què es fa amb les llavors abans que comencin a créixer.', 'Explica per què pot ser útil guardar una part del gra de la collita.')]),
      apartat('proves-draga', 'Què ens expliquen les troballes de la Draga?',
        'Una **troballa arqueològica** ens dona pistes quan observem de què és feta i on ha aparegut. A la Draga, la humitat ha ajudat a conservar peces de fusta del poblat.',
        [taula(['Troballa', 'Què hi podem observar?'], [['A · Grans de cereal', 'Restes de grans de blat i d’ordi.'], ['B · Peces de fusta', 'Pilars i peces de fusta treballada.'], ['C · Ossos d’animals', 'Restes d’animals com ovelles i cabres.']], 41),
          p('Els pilars i la seva disposició ajuden a saber on hi havia cabanes. Els grans i els ossos permeten investigar què menjaven i quines plantes i animals cuidaven.'),
          repte('Relaciona una troballa i una activitat', 'Tria A, B o C. Descriu què s’ha trobat i explica amb quina activitat del poblat ho relaciones. Quina altra resta t’ajudaria a comprovar la teva idea?')],
        [passos('A mostra quins cereals hi havia.', 'B dona pistes sobre les cabanes.', 'C dona pistes sobre els animals. Tria una lletra i explica què et fa pensar.')]),
      apartat('canvis-poblat', 'Què canviava quan es vivia prop dels camps?',
        'Sembrar, cuidar els camps, collir i desar el gra són feines que es fan en moments diferents. Viure a prop dels camps permetia tornar-hi al llarg de l’any.',
        [p('En un poblat es podien construir habitatges que es feien servir durant un temps llarg i desar-hi aliments. Els canvis es van produir en moments diferents segons el lloc.'),
          p('A la zona que avui és Catalunya, les primeres peces fetes amb coure corresponen a un moment posterior al poblat de la Draga. Les eines de pedra es van continuar fent servir.')],
        [passos('Posa en ordre collir, sembrar i guardar llavors.', 'Digues per què ajuda viure a prop del camp.')]),
    ],
    ampliacio: repte('Una troballa d’un altre moment', 'En un altre jaciment troben una peça de coure i una de pedra a la mateixa capa. Quins materials hi han trobat? Quina informació necessitaries per saber si la capa és anterior o posterior a l’època en què es vivia a la Draga?'),
  });

  fitxa({
    code: 'M154', id: 'que-fem-amb-el-material-usat', title: 'Què fem amb el que ja no necessitem?', theme: 'Prevenció de residus',
    description: 'Revisa el material de classe i decideix què es pot reparar, reutilitzar o reciclar.',
    intro: 'La classe necessita carpetes i paper per fer esborranys. Abans de demanar material nou, obre l’armari i fa un recompte del que ja hi ha.',
    curriculum: [['ecosocial', 'decisions', 'Compara maneres de reduir, reparar, reutilitzar i reciclar, tria una acció per a l’aula i n’observa el resultat amb un recompte.']],
    sources: [
      ['Agència de Residus de Catalunya · Prevenció de residus', 'https://residus.gencat.cat/ca/ambits_dactuacio/prevencio/'],
      ['Agència de Residus de Catalunya · Recollida de paper i cartró', 'https://residus.gencat.cat/ca/ambits_dactuacio/recollida_selectiva/residus_municipals/paper_i_cartro/que_es_pot_lliurar_en_la_recollida_selectiva_de_paper_i_cartro/'],
    ],
    coverFigure: "el-que-ja-tenim-a-larmari",
    figureStyles: [
      {
        "id": "pla",
        "label": "Pla",
        "description": "Compta els tipus de carpeta i de full."
      },
      {
        "id": "atles",
        "label": "Atles",
        "description": "Localitza la goma trencada i gira el mateix full per veure’n les dues cares."
      }
    ],
    figures: [
      {
        "id": "el-que-ja-tenim-a-larmari",
        "section": "inventari",
        "name": "El que ja tenim a l’armari",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.6056338028169015,
        "variants": {
          "pla": {
            "src": "illustracions/m154/el-que-ja-tenim-a-larmari-pla.png",
            "thumbnail": "illustracions/m154/miniatures/el-que-ja-tenim-a-larmari-pla.jpg",
            "alt": "Sis carpetes, quatre en bon estat i dues amb la goma trencada. Vuit fulls nets, cinc escrits per una cara i tres per les dues cares. Cada objecte té un identificador.",
            "caption": "Compta les peces de cada grup i tria quines es poden reparar o tornar a fer servir.",
            "credit": "Món a mà · Inventari de classe fictici. Referència: Agència de Residus de Catalunya."
          },
          "atles": {
            "src": "illustracions/m154/el-que-ja-tenim-a-larmari-atles.png",
            "thumbnail": "illustracions/m154/miniatures/el-que-ja-tenim-a-larmari-atles.jpg",
            "alt": "Les mateixes sis carpetes i els mateixos vuit fulls sobre la taula. Dos retalls mostren la goma trencada de F5 i el davant i el darrere del full P6.",
            "caption": "Troba F5 i P6 en el conjunt. Explica què veus que et permet decidir què en faries.",
            "credit": "Món a mà · Recreació original d’un inventari de classe fictici."
          }
        }
      },
      {
        "id": "comptem-els-fulls-nous",
        "section": "seguiment",
        "name": "Comptem els fulls nous",
        "width": 100,
        "position": "center",
        "wrap": false,
        "anchor": "lead",
        "ratio": 1.52,
        "src": "illustracions/m154/comptem-els-fulls-nous.png",
        "thumbnail": "illustracions/m154/miniatures/comptem-els-fulls-nous.jpg",
        "alt": "La classe fa dotze esborranys cada setmana. A la primera fa servir vuit fulls nous i a la segona, cinc. Cada full nou es representa amb una marca de paper.",
        "caption": "Calcula la diferència de fulls nous i explica què convé observar la setmana següent.",
        "credit": "Món a mà · Gràfic original amb dades imaginades. Referència de recollida de paper: Agència de Residus de Catalunya."
      }
    ],
    apartats: [
      apartat('inventari', 'Què tenim i en quin estat està?',
        'Fer un **inventari** és anotar què tenim, quantes peces hi ha i en quin estat estan. Ens ajuda a aprofitar el material que ja tenim a classe.',
        [taula(['Material', 'Quantitat', 'Estat'], [['Carpetes', '6', '4 en bon estat i 2 amb la goma trencada.'], ['Fulls nets', '8', '5 escrits només per una cara i 3 per totes dues.']], 34),
          p('Les dues carpetes que tenen la goma trencada poden tornar a tancar bé si hi posem una goma nova. Els fulls que tenen una cara en blanc poden servir per fer-hi un esborrany.')],
        [passos('Compta les quatre carpetes en bon estat i les dues amb la goma trencada.', 'Troba els cinc fulls que tenen una cara en blanc.')]),
      apartat('decisions', 'Què ens convé fer amb el material?',
        '**Reduir** és fer servir menys material. **Reparar** és arreglar un objecte perquè el puguem tornar a fer servir. **Reutilitzar** és tornar a fer servir un objecte o un material.',
        [p('Quan aprofitem la cara en blanc d’un full, el reutilitzem i necessitem menys fulls nous. Quan canviem la goma d’una carpeta, la reparem. Podem decidir què convé fer amb el material mirant en quin estat està.'),
          p('**Reciclar** és transformar un residu perquè serveixi de matèria primera. Si un full de paper net ja no es pot aprofitar, el podem dipositar a la recollida de paper i cartró.')],
        [passos('Tria què faries amb una carpeta que té la goma trencada.', 'Digues quina cara del full pots fer servir per dibuixar.')]),
      apartat('seguiment', 'Com sabem si fem servir menys fulls nous?',
        'Per saber si hem fet servir menys material, anotem **quants fulls nous** gastem en dues setmanes amb el mateix nombre d’esborranys.',
        [p('En aquesta prova imaginada, a la segona setmana la classe prepara una capsa amb fulls que encara tenen una cara lliure.'),
          taula(['Setmana', 'Esborranys', 'Fulls nous'], [['Primera', '12', '8'], ['Segona', '12', '5']], 34),
          repte('Quants fulls nous estalviem?', 'Calcula la diferència en el nombre de fulls nous entre les dues setmanes. Explica què comptaries la setmana següent per veure si el canvi es manté.')],
        [passos('Es fan 12 esborranys cada setmana.', 'Es fan servir 8 fulls nous la primera setmana i 5 la segona.', 'Digues quina setmana es fan servir menys fulls nous.')]),
    ],
    ampliacio: repte('Què comptarem si volem reparar més?', 'La classe hi afegeix una capsa de carpetes per arreglar. Tria què anotaries per saber si se n’aprofiten més, quines dades compararies i quan faries el recompte.'),
  });

  fitxa({
    code: 'M155', id: 'com-fem-una-prova-justa', title: 'Com fem una prova justa?', theme: 'Disseny d’experiments',
    description: 'Canvia una sola condició, repeteix les mesures i compara què passa amb un carretó.',
    intro: 'La classe deixa baixar un carretó per una rampa. Vol saber si, un cop al tram pla, recorre la mateixa distància sobre un cartró llis i sobre un feltre.',
    curriculum: [['indagacio', 'comparar-proves', 'Planifica una prova canviant un sol factor, repeteix el mesurament i interpreta un registre de dades comparables.']],
    apartats: [
      apartat('factor', 'Què canviem i què deixem igual?',
        'En una **prova justa**, canviem només el factor que volem estudiar. Aquí comparem dues superfícies al tram pla, **A · cartró llis** i **B · feltre**.',
        [p('Fem servir el mateix carretó, la mateixa rampa i la mateixa marca de sortida. Deixem anar el carretó sense empènyer-lo. Preparem les dues superfícies al mateix nivell i amb prou espai perquè el carretó s’aturi abans d’arribar al final.')],
        [passos('Canvia el material del tram pla.', 'Conserva el carretó i la rampa.', 'Deixa’l anar des de la mateixa marca.')]),
      apartat('mesurar-repetir', 'Com ho mesurem cada vegada?',
        'Quan el carretó s’atura, mesurem la distància des del **peu de la rampa** fins al **centre de la roda davantera**. Fem tres proves amb cada superfície.',
        [p('Mesurem en línia recta i anotem el resultat en centímetres. Fem servir la mateixa referència cada vegada. Repetir ajuda a veure si la diferència es manté més enllà d’una sola prova.')],
        [passos('Posa el zero de la cinta al peu de la rampa.', 'Mesura fins al centre de la roda davantera.', 'Apunta el nombre i repeteix la prova.')]),
      apartat('comparar-proves', 'Què ens indiquen les tres proves?',
        'Comparem totes les mesures. Busquem si amb una superfície el carretó arriba **més lluny en cada intent**.',
        [taula(['Superfície', 'Prova 1', 'Prova 2', 'Prova 3'], [['A · Cartró llis', '58 cm', '60 cm', '59 cm'], ['B · Feltre', '31 cm', '33 cm', '32 cm']], 37),
          p('El registre és imaginat. Ens permet explicar què ha passat en aquest muntatge.'),
          repte('Justifica la conclusió amb dades', 'Quina superfície ha deixat avançar més el carretó en les tres proves? Compara la mesura més petita de la superfície amb recorreguts més llargs amb la mesura més gran de l’altra superfície.')],
        [passos('Amb cartró, el carretó recorre entre 58 i 60 cm.', 'Amb feltre, recorre entre 31 i 33 cm.', 'Digues en quina superfície arriba més lluny.')]),
    ],
    ampliacio: repte('I si canviem l’alçada de la rampa?', 'Ara vols estudiar l’alçada de la sortida. Dibuixa les dues alçades que compararies, tria un sol material per al tram pla i explica què mesuraries i quantes vegades ho faries.'),
  });

  fitxa({
    code: 'M156', id: 'una-descoberta-en-un-document-compartit', title: 'Com expliquem una descoberta en un document compartit?', theme: 'Col·laboració digital',
    description: 'Organitza una descoberta i acorda qui pot escriure, comentar o llegir el document.',
    intro: 'El grup de l’Ona i en Nil vol explicar a la classe un recompte de fulles seques del pati. Farà un document compartit perquè cada persona hi pugui aportar una part.',
    curriculum: [['digital', 'permisos-document', 'Organitza i comunica una descoberta en un document compartit, ajusta els permisos a la tasca i proposa millores amb comentaris concrets.']],
    sources: [['Google Docs Editors Help · Opcions de lectura, comentari i edició', 'https://support.google.com/docs/answer/2494822?co=GENIE.Platform%3DDesktop&hl=en']],
    apartats: [
      apartat('explicar', 'Què posarem al document?',
        'Per explicar la descoberta, podem escriure un **títol**, explicar **què hem fet**, presentar **les dades** i dir **què indiquen**.',
        [p('Aquell matí, el grup va comptar les fulles seques senceres de dos quadrats iguals. Va trobar 7 fulles a prop de l’arbre i 3 al costat del porxo. Podem escriure «Aquell matí hi havia més fulles al quadrat de l’arbre» i indicar els dos nombres.')],
        [passos('Escriu un títol per al recompte.', 'Anota 7 fulles a l’arbre i 3 al porxo.', 'Digues què indiquen els nombres aquell matí.')]),
      apartat('permisos-document', 'Qui ha de poder fer què?',
        'Un **permís** indica què pot fer una persona amb un document. Triem l’accés segons la tasca que ha de fer cadascú.',
        [taula(['Tasca en el cas', 'Permís'], [['Redactar el text del grup', 'Editar el document.'], ['Proposar una millora', 'Comentar al document.'], ['Consultar el resum acabat', 'Llegir el document.']], 53),
          p('L’Ona i en Nil han de redactar. La Júlia revisarà les dades amb comentaris. La resta de la classe llegirà el resum acabat. Abans de compartir-lo, comproven la llista de persones i el permís de cadascuna.')],
        [passos('Tria «Editar» per a qui escriu.', 'Tria «Comentar» per a qui revisa.', 'Tria «Llegir» per a qui consulta el resum.')]),
      apartat('revisar-document', 'Com fem un comentari que ajudi?',
        'Un **comentari** útil assenyala el fragment que cal revisar i proposa un canvi concret amb respecte.',
        [p('Si el resum diu «Al pati sempre hi ha més fulles a prop de l’arbre», la Júlia pot comentar «Escriviu “aquell matí”. Només tenim dades d’un matí». L’equip revisa la frase abans de donar el resum per acabat.'),
          repte('Prepara i revisa el resum', 'Escriu un títol, les dades i una frase de conclusió. Tria un permís per a qui revisa i redacta un comentari que l’ajudi a precisar una frase.')],
        [passos('Selecciona la frase que vols revisar.', 'Proposa escriure «aquell matí».', 'Digues per què n’aclareix el significat.')]),
    ],
    ampliacio: repte('Dos canvis al mateix fragment', 'Una persona vol convertir les dades en una taula. Una altra vol mantenir-les en una frase curta al principi. Proposa com el grup pot provar les dues opcions i decidir quina forma ajuda més el lector a relacionar els nombres amb cada lloc.'),
  });

  fitxa({
    code: 'M157', id: 'el-mateix-lloc-a-dues-escales', title: 'Què canvia quan ens allunyem en un mapa?', theme: 'Cartografia i escala',
    description: 'Compara dos mapes del mateix lloc i llegeix una escala gràfica per calcular una distància.',
    intro: 'La classe té dos mapes del mateix municipi imaginat. En un veu els carrers del barri. En l’altre pot situar el barri dins de tot el municipi.',
    curriculum: [['cartografia', 'escala-grafica', 'Compara mapes del mateix territori a dues escales, relaciona superfície i detall i interpreta una barra d’escala gràfica.']],
    sources: [['Institut Cartogràfic i Geològic de Catalunya · Escala', 'https://www.icgc.cat/ca/Ambits-tematics/Divulgacio/Publicacions/Diccionaris/Escala']],
    apartats: [
      apartat('dues-vistes', 'Què es veu a cada mapa?',
        'Un mapa del barri ensenya una zona petita amb més detall. Un mapa del municipi mostra una zona més extensa i permet situar el barri respecte d’altres llocs.',
        [taula(['Mapa', 'Què hi podem localitzar?'], [['Del barri', 'L’escola, el parc i els carrers del voltant.'], ['Del municipi', 'El mateix barri, el riu i altres barris.']], 42),
          p('Podem marcar amb un requadre al mapa del municipi la zona que es veu al mapa del barri. Si acostem la vista en un mapa digital, també canvia la zona que cap a la pantalla.')],
        [passos('Tria el mapa del barri per trobar un carrer.', 'Tria el mapa del municipi per veure altres barris.')]),
      apartat('escala-grafica', 'Com llegim la barra d’escala?',
        'L’**escala gràfica** és una barra que indica a quina distància real correspon un tros del mapa. Cada mapa té la seva barra.',
        [p('Al mapa del barri, cada interval de la barra val 100 m. Al del municipi, en val 500 m. La línia recta entre l’escola i el parc ocupa dos intervals al mapa del barri. Són 200 m.'),
          p('Si engrandeixes el mapa i la barra junts, encara pots fer la comparació amb la barra que hi acompanya.')],
        [passos('Al mapa del barri, un interval és de 100 m.', 'Suma dos intervals de 100 m per trobar la distància entre l’escola i el parc.')]),
      apartat('triar-mapa', 'Quin mapa ens convé per a cada pregunta?',
        'Triem el mapa segons la pregunta. La distància **en línia recta** i el recorregut seguint els carrers poden tenir llargades diferents.',
        [p('Per seguir un camí del barri, ens cal veure els carrers. Per saber cap a quin costat del municipi queda el barri, ens convé una vista que inclogui tota la zona.'),
          repte('Tria i explica quin mapa faries servir', 'Vols veure quin carrer uneix l’escola i el parc. Després vols situar el barri respecte del riu. Tria el mapa adequat per a cada pregunta i digues en quin mesuraries els 200 m de l’exemple.')],
        [passos('Tria el mapa on es veuen els carrers.', 'Tria el mapa on es veu tot el municipi.')]),
    ],
    ampliacio: repte('El carrer fa una volta', 'Al mapa del barri, la línia recta ocupa dos intervals de 100 m. Un recorregut pels carrers té tres trams que ocupen un interval cadascun. Calcula les dues distàncies. Quina faries servir per explicar quant camina el grup?'),
  });

  fitxa({
    code: 'M158', id: 'tres-camins-per-a-les-pomes', title: 'Com arriba un aliment de qui el produeix a qui el compra?', theme: 'Producció, comerç i consum',
    description: 'Segueix una collita de pomes fins a casa, al mercat i a la botiga i compara les opcions de compra.',
    intro: 'La Mar ha collit 24 kg de pomes. En guardarà una part per a casa i en vendrà la resta de dues maneres. Seguim les pomes per veure qui intervé en cada camí.',
    curriculum: [['reptes', 'camins-pomes', 'Distingeix el consum propi de la venda, identifica les feines de producció, distribució i venda, i compara opcions d’accés a un aliment.']],
    sources: [['Departament d’Agricultura · Venda directa i circuits de venda', 'https://agricultura.gencat.cat/web/.content/04-alimentacio/venda-proximitat/enllacos-documents/fitxers-binaris/preguntes_respostes_decret_acreditacio_venda_proximitat.pdf']],
    apartats: [
      apartat('collita', 'Què en fem, d’una collita?',
        '**Produir un aliment** inclou feines com conrear i collir. Una part de la collita es pot destinar al **consum propi** i una altra es pot vendre.',
        [p('En el cas de la Mar, hi ha pomes que la seva família es quedarà per menjar. Abans de portar a vendre les altres pomes, la Mar les selecciona i les posa en caixes.')],
        [passos('Digues qui ha collit les pomes.', 'Explica què farà la família amb les que es queda a casa.')]),
      apartat('camins-pomes', 'Quins camins poden seguir les pomes?',
        'Hi ha **venda directa** quan la pagesa ven a la persona que compra. En altres casos, hi intervenen persones o empreses que reuneixen, transporten o venen el producte.',
        [taula(['Destí i quantitat', 'Qui hi intervé?'], [['Casa · 6 kg', 'La família es queda les pomes per menjar.'], ['Mercat · 6 kg', 'La Mar ven les pomes a la seva parada.'], ['Botiga · 12 kg', 'Una cooperativa les reuneix i les porta a la botiga, que les ven.']], 38),
          repte('Segueix els tres camins', 'Dibuixa el camí fins a casa, fins al mercat i fins a la botiga. Marca on hi ha venda directa. Suma els quilos que la Mar destina a vendre.')],
        [passos('6 kg es queden a casa i 6 kg van al mercat.', '12 kg passen per la cooperativa i arriben a la botiga.', 'Digues on ven la Mar directament.')]),
      apartat('decidir-compra', 'Què fa més fàcil trobar l’aliment?',
        'Les persones que compren poden valorar **quan** troben un aliment, **on** el poden comprar i com hi arriben.',
        [p('En aquest cas imaginat, el mercat obre dissabte de 9 a 13 h i la botiga, de dilluns a dissabte de 9 a 19 h. Si vols comprar pomes dimarts a les 17 h, comprova quin lloc és obert. Si hi pots anar dissabte, també pots comparar la distància i el temps de desplaçament.')],
        [passos('La botiga obre de dilluns a dissabte.', 'El mercat del cas només obre dissabte al matí.', 'Tria on es poden comprar les pomes dimarts a la tarda.')]),
    ],
    ampliacio: repte('Quan no hi ha mercat', 'Aquest dissabte s’anul·la el mercat. Proposa què podria fer la Mar amb els 6 kg que hi volia portar. Explica quin recorregut farien ara les pomes i com se n’assabentaria una família que sol comprar-les a la parada.'),
  });

  fitxa({
    code: 'M159', id: 'un-acord-per-compartir-el-pati', title: 'Com podem resoldre un desacord al pati?', theme: 'Convivència i acords',
    description: 'Escolta dues colles, compara dos repartiments i redacta un acord de pati que es pugui revisar.',
    intro: 'El pati dura 20 minuts i dues colles volen fer servir la mateixa pista. La colla A vol jugar a pilota. La colla B vol assajar un ball. Decideixen parlar-ne abans de començar.',
    curriculum: [['civica', 'acord-pati', 'Escolta necessitats diferents, acorda una manera de compartir un espai i revisa l’acord segons com ha funcionat.']],
    sources: [['XTEC · Educació en el respecte i convivència', 'https://xtec.gencat.cat/ca/centres/projeducatiu/convivencia/recursos/valorsiactituds/educar-en-el-respecte/']],
    apartats: [
      apartat('escoltar', 'Què necessita cada colla?',
        'Per entendre un **desacord**, escoltem què vol cadascú i per què ho vol. Podem repetir amb les nostres paraules el que hem entès i preguntar si és correcte.',
        [p('La colla A necessita una zona delimitada per jugar a pilota. La colla B vol prou espai per moure’s amb tranquil·litat. Totes dues poden explicar què els va bé sense interrompre la persona que parla.')],
        [passos('Escolta la primera colla.', 'Escolta la segona colla.', 'Digues una cosa que necessita cadascuna.')]),
      apartat('acord-pati', 'Com podem compartir la pista?',
        'Un **acord** diu què farà cada grup i quan ho farà. Les dues colles han de poder entendre i explicar la proposta.',
        [taula(['Proposta', 'Com es reparteixen els 20 minuts?'], [['Acord 1', 'Cada colla té 10 minuts cada dia. Cada dia canvia la colla que comença.'], ['Acord 2', 'Una colla té 20 minuts cada dia. Les colles s’alternen els dies.']], 38),
          repte('Escriviu un acord de prova', 'Trieu una de les dues propostes o combineu-les. Anoteu qui farà servir la pista, quan ho farà, quin senyal marcarà el canvi i quin dia en parlareu per revisar-ho.')],
        [passos('Tria si repartiríeu els minuts o els dies.', 'Digues a qui toca començar.', 'Tria un dia per parlar de com ha anat.')]),
      apartat('revisar-acord', 'Com sabrem si l’acord funciona?',
        'Després de provar un acord, escoltem les dues colles. Podem comprovar si s’han seguit els torns i si cadascuna ha pogut fer l’activitat.',
        [p('Podeu portar un registre senzill durant uns dies. Anoteu qui ha fet servir la pista i si s’ha pogut fer el canvi a l’hora acordada. Si hi ha una dificultat, expliqueu-la i proposeu un ajust.')],
        [p('Al dia de revisió, digues si s’han respectat els torns i què canviaries.')]),
    ],
    ampliacio: repte('Què fem si plou un dia?', 'Amb l’acord 2, la colla A té torn dilluns i dimecres. La colla B té torn dimarts i dijous. Dilluns plou i la pista queda tancada. Proposa un canvi perquè totes dues puguin practicar i explica com el comunicaríeu.'),
  });

  fitxa({
    code: 'M160', id: 'instruccions-per-fer-un-mosaic', title: 'Com fem que algú pugui seguir les nostres instruccions?', theme: 'Seqüències i patrons',
    description: 'Escriu una seqüència per fer un mosaic, prova-la i corregeix el pas que dona un resultat diferent.',
    intro: 'La Júlia ha fet un mosaic amb cercles i triangles. En Biel vol fer-ne un d’igual sense veure el model. La Júlia li escriu unes instruccions.',
    curriculum: [['disseny', 'corregir', 'Descompon una tasca en passos, descriu un patró i corregeix una seqüència després de provar-la.']],
    sources: [['Code.org · Programació amb paper quadriculat', 'https://studio.code.org/courses/k5-unplugged/units/1/lessons/4']],
    apartats: [
      apartat('model-mosaic', 'Què volem que surti?',
        'Abans d’escriure instruccions, descrivim el resultat que volem obtenir. El mosaic té dues files de tres caselles. Llegim cada fila d’esquerra a dreta.',
        [taula(['Fila', 'Primera', 'Segona', 'Tercera'], [['De dalt', 'Cercle', 'Triangle', 'Cercle'], ['De baix', 'Triangle', 'Cercle', 'Triangle']], 30),
          p('Les dues formes s’alternen. La fila de dalt comença amb un cercle i la de baix amb un triangle.')],
        [passos('A dalt, posa cercle, triangle i cercle.', 'A baix, posa triangle, cercle i triangle.')]),
      apartat('ordres', 'En quin ordre donem les instruccions?',
        'Una **seqüència** és una sèrie de passos en ordre. Diem on comença cada pas, quina acció cal fer i quan s’ha de passar al pas següent.',
        [p('La Júlia escriu una primera versió. La provarem tal com està escrita abans de comparar-la amb el model.'),
          passos('Comença a la casella de dalt a l’esquerra.', 'A la fila de dalt, posa cercle, triangle i cercle d’esquerra a dreta.', 'Torna a l’esquerra i baixa una fila.', 'A la fila de baix, posa triangle, triangle i triangle d’esquerra a dreta.')],
        [passos('Comença a dalt a l’esquerra.', 'Quan acabes la primera fila, torna a l’esquerra i baixa una fila.')]),
      apartat('corregir', 'Com trobem el pas que cal corregir?',
        'Provem la seqüència i comparem el resultat amb el model **casella per casella**. Quan trobem una diferència, busquem quina instrucció l’ha produït.',
        [p('En Biel ha posat tres triangles a la fila de baix. Ha seguit el pas que li ha escrit la Júlia. Ara comparen aquesta fila amb la del model.'),
          repte('Troba el pas que cal canviar', 'En quina casella surt una figura diferent? Reescriu només el pas que cal canviar. Demana a una altra persona que torni a provar la seqüència corregida.')],
        [passos('Mira la casella del mig de la fila de baix.', 'Compara la figura que hi ha al model amb la que surt al resultat.', 'Digues quina figura hauria d’indicar la instrucció.')]),
    ],
    ampliacio: repte('Amplia el mosaic amb una regla', 'Ara el mosaic tindrà quatre files. Repeteix la parella de files del model. Escriu una instrucció breu que indiqui què s’ha de repetir i quantes vegades. Comprova quina figura queda al final de la quarta fila.'),
  });

  fitxa({
    code: 'M161', id: 'una-mongetera-amb-mes-o-menys-llum', title: 'Què necessita una planta per créixer?', theme: 'Nutrició i creixement de les plantes',
    description: 'Relaciona les arrels, la tija i les fulles amb el creixement i compara dues mongeteres que reben llum diferent.',
    intro: 'L’Aina i en Nil tenen dues mongeteres joves que ja han brotat. Volen observar què passa quan una rep més llum que l’altra durant una setmana.',
    curriculum: [['vida', 'resultats-llum', 'Relaciona arrels, tija i fulles amb la nutrició de les plantes i interpreta observacions d’una comparació amb diferents quantitats de llum.']],
    sources: [['Royal Botanic Gardens, Kew · Fotosíntesi i creixement de les plantes', 'https://endeavour.kew.org/challenge/ks-3/time-to-grow/photosynthesis-infographic']],
    apartats: [
      apartat('parts-planta', 'Què fan les arrels, la tija i les fulles?',
        'Les **arrels** subjecten la planta i absorbeixen aigua i sals minerals del sòl. La **tija** la sosté i transporta substàncies entre les parts de la planta.',
        [p('Amb la llum, les **fulles** utilitzen aigua i diòxid de carboni de l’aire per fabricar sucres. Aquest procés s’anomena **fotosíntesi**. Els sucres també arriben a parts de la planta que queden sota terra.')],
        [passos('Assenyala quina part pren aigua del sòl.', 'Digues quina part sosté les fulles.', 'Troba quina part aprofita la llum per fabricar sucres.')]),
      apartat('prova-llum', 'Com comparem dues plantes?',
        'Fem servir dues mongeteres semblants, testos iguals, el mateix tipus de terra i la mateixa quantitat d’aigua. Canviem la **llum** que rep cada planta.',
        [p('Posem A i B al mateix espai. La planta A rep més llum de la finestra. Una pantalla oberta pels costats fa ombra a B. Les observem al començament i set dies després. Comptem les fulles visibles i en descrivim el color.')],
        [passos('Mantén igual la terra i l’aigua.', 'Fes més ombra a B.', 'Compta les fulles de totes dues el primer dia i el setè.')]),
      apartat('resultats-llum', 'Què observem al cap de set dies?',
        'Compareu el **nombre i l’aspecte de les fulles** de cada planta a l’inici i al final. Aquest registre és un exemple imaginat.',
        [taula(['Planta', 'Inici', 'Dia 7'], [['A · Més llum', '2 fulles verdes.', '4 fulles verdes.'], ['B · Més ombra', '2 fulles verdes.', '2 fulles pàl·lides.']], 37),
          repte('Compara les dues plantes', 'Quina planta ha fet més fulles en aquest exemple? Què ha canviat a la planta B? Explica quina condició de la prova era diferent.')],
        [passos('A l’inici A i B tenen dues fulles verdes.', 'Al final A té quatre fulles verdes i B en té dues de pàl·lides.', 'Digues quina planta ha rebut més llum.')]),
    ],
    ampliacio: repte('Ara volem estudiar l’aigua', 'Dissenya una prova amb dues mongeteres per estudiar la quantitat d’aigua. Digues què canviaries, quina llum rebrien i quines dades anotaries al principi i al cap d’uns dies.'),
  });

  fitxa({
    code: 'M162', id: 'del-panta-a-laixeta-i-al-riu', title: 'Què passa amb l’aigua abans i després de l’aixeta?', theme: 'Cicle urbà de l’aigua',
    description: 'Segueix dues xarxes d’aigua del municipi i explica què fan la potabilitzadora i la depuradora.',
    intro: 'Quan la classe obre l’aixeta, l’aigua arriba per una canonada. Quan marxa pel desguàs, segueix un altre camí. La classe vol descobrir què hi ha abans i després.',
    curriculum: [['ecosocial', 'despres-aixeta', 'Diferencia el cicle natural i el recorregut urbà de l’aigua, relaciona captació, potabilització i depuració, i compara dos hàbits de consum.']],
    sources: [['Agència Catalana de l’Aigua · Gestió del cicle de l’aigua', 'https://aca.gencat.cat/ca/laigua/gestio-del-cicle-de-laigua/']],
    apartats: [
      apartat('abans-aixeta', 'Com arriba l’aigua a l’aixeta?',
        'En el **cicle natural**, l’aigua es mou entre l’aire, la terra i els mars. El **recorregut urbà** inclou les instal·lacions i canonades que porten l’aigua fins on la fem servir.',
        [p('Al municipi de l’exemple, captem l’aigua en un embassament. La **potabilitzadora** la tracta per fer-la apta per beure. Un dipòsit en guarda una part i la xarxa de canonades la porta fins a les aixetes.')],
        [passos('Situa primer l’embassament.', 'Busca on l’aigua es prepara per beure.', 'Passa pel dipòsit i arriba a l’aixeta.')]),
      apartat('despres-aixeta', 'On va l’aigua usada?',
        'L’aigua que hem fet servir surt pel desguàs i va al **clavegueram**. Les clavegueres la porten a una **depuradora**, que redueix la contaminació abans de retornar-la al medi.',
        [p('Al municipi de l’exemple, l’aigua tractada a la depuradora torna al riu. Les canonades que porten aigua a l’aixeta i les que recullen aigua usada formen dues xarxes amb funcions diferents.'),
          repte('Segueix els dos recorreguts', 'Ordena dipòsit, aixeta, embassament i potabilitzadora. Després ordena depuradora, desguàs, riu i clavegueram. Explica què fa cadascuna de les dues plantes de tractament.')],
        [passos('Busca el desguàs.', 'Segueix les clavegueres fins a la depuradora.', 'Digues on torna l’aigua tractada en aquest exemple.')]),
      apartat('estalvi-aigua', 'Quan podem tancar l’aixeta?',
        'Quan ens rentem les mans, podem tancar l’aixeta mentre ens ensabonem i tornar-la a obrir per esbandir-nos.',
        [p('La taula mostra dos registres imaginaris d’un rentat de mans amb la mateixa aixeta.'),
          taula(['Hàbit', 'Aigua usada'], [['Aixeta oberta tota l’estona', '3 litres'], ['Aixeta oberta per mullar i esbandir', '1 litre']], 64),
          p('Compara els dos registres. Quants litres s’estalvien en aquest exemple?')],
        [passos('Tria el registre que gasta menys aigua: 3 litres o 1 litre.', 'Digues quan pots tancar l’aixeta durant el rentat.')]),
    ],
    ampliacio: repte('Canvia un lloc de captació', 'Un altre municipi capta aigua d’un pou i també la tracta abans de distribuir-la. Dibuixa els dos camins fins a l’aixeta i explica què tenen en comú i on comença cadascun.'),
  });

  fitxa({
    code: 'M163', id: 'un-poblat-iber-i-els-seus-intercanvis', title: 'Qui vivia als poblats ibers i amb qui comerciava?', theme: 'Ibers, poblats i comerç',
    description: 'Llegeix restes d’Ullastret i segueix la pista d’un fragment de ceràmica grega trobat al jaciment.',
    intro: 'Fa més de dos mil anys, el Puig de Sant Andreu d’Ullastret formava part d’una ciutat dels indigets, un poble iber. Les restes permeten investigar com hi vivien i quins objectes els arribaven de fora.',
    curriculum: [['passat', 'intercanvi', 'Interpreta restes d’un poblat iber, relaciona els espais amb activitats quotidianes i distingeix troballa, origen i recorregut d’un objecte d’intercanvi.']],
    sources: [
      ['Museu d’Arqueologia de Catalunya · Jaciment d’Ullastret', 'https://www.mac.cat/ca/Visita-ns-Portada/Ullastret-Portada-Seu/jaciment-ullastret'],
      ['Patrimoni Cultural · Ullastret 3D', 'https://patrimoni.gencat.cat/ca/histories/ullastret-3d-caminar-una-ciutat-iberica-de-fa-2000-anys'],
      ['Iberia Graeca · Registre CIG 6355', 'https://bd.iberiagraeca.net/fichas/6355'],
    ],
    apartats: [
      apartat('poblat', 'Com s’organitzava la ciutat?',
        'A Ullastret hi havia una **muralla** amb portes, carrers a l’interior i espais on es feien feines diferents. Les restes ajuden a situar-los.',
        [taula(['Lloc', 'Què hi podien fer?'], [['A · Porta principal', 'Entrar i sortir de la ciutat.'], ['B · Carrer interior', 'Circular entre els edificis.'], ['C · Sitja', 'Guardar cereal en un dipòsit excavat a terra.']], 43),
          p('Les sitges servien per conservar part del cereal que es collia. El gra es podia desar com a reserva o destinar a l’intercanvi.')],
        [passos('Assenyala on entraria algú que ve de fora.', 'Digues per on es desplaçaria entre les cases.', 'Troba on es podia guardar cereal.')]),
      apartat('copa', 'Què se sap d’aquest tros de copa?',
        'Al Puig de Sant Andreu s’ha trobat un fragment de la **vora d’una copa grega**. La fitxa arqueològica situa la fabricació a l’**Àtica**, la regió d’Atenes.',
        [p('El registre CIG 6355 data el fragment aproximadament entre el 400 i el 375 aC. Podem distingir el lloc on es va fabricar, a l’Àtica, i el lloc on s’ha trobat, a Ullastret.')],
        [passos('La copa es va fabricar a l’Àtica.', 'El fragment s’ha trobat a Ullastret.', 'Digues quin dels dos llocs indica on es va fer la copa.')]),
      apartat('intercanvi', 'Quina pista tenim del comerç?',
        'En aquella època, **Empúries** era una ciutat grega de la costa propera. Els contactes amb el món grec permetien que arribessin objectes a la ciutat ibèrica.',
        [p('El fragment de copa és una pista del moviment d’objectes entre territoris. Per saber per quins llocs o per quines mans va passar aquesta copa caldrien altres proves.'),
          repte('De la troballa a l’intercanvi', 'Anota on es va fabricar la copa i on se n’ha trobat el fragment. Compara els dos llocs i explica què ens diu la troballa sobre els objectes que arribaven a Ullastret.')],
        [passos('Busca els dos llocs relacionats amb la copa.', 'Digues què et fa pensar que l’objecte es va moure d’un lloc a l’altre.')]),
    ],
    ampliacio: repte('Dues peces, dues procedències', 'Imagina que trobem una gerra feta en un taller de la zona i una copa grega arribada de fora. Explica què indica cada peça sobre els llocs on es fabricaven els objectes. Quina prova buscaries per saber qui va portar la copa fins a Ullastret?'),
  });

  fitxa({
    code: 'M164', id: 'qui-fa-que-als-anuncis', title: 'Qui surt fent què als anuncis?', theme: 'Publicitat i rols de gènere',
    description: 'Compara qui fa cada acció en dos anuncis i crea una versió que convidi tothom a jugar.',
    intro: 'Dos anuncis inventats mostren el mateix joc de construir ponts. Hi surten l’Aina i la Nora, que són nenes, i en Biel i en Nil, que són nens. En cada anunci fan accions diferents.',
    curriculum: [['reptes', 'comparar-anuncis', 'Identifica rols i estereotips de gènere en missatges publicitaris, compara accions observables i proposa un anunci amb un altre repartiment.']],
    sources: [['Consell de l’Audiovisual de Catalunya · EduCAC i gènere als mitjans', 'https://www.cac.cat/educac']],
    apartats: [
      apartat('anunci-a', 'Qui fa cada acció a l’anunci A?',
        'Quan mirem un anunci, ens podem fixar en **què fa cada personatge**. Primer descrivim les accions que hi veiem.',
        [p('A l’anunci A, en Biel i en Nil construeixen el pont. L’Aina i la Nora miren com el construeixen.')],
        [passos('Digues qui construeix el pont.', 'Digues qui mira.')]),
      apartat('comparar-anuncis', 'Què canvia a l’anunci B?',
        'Un **estereotip de gènere** és una idea que es repeteix sobre quines coses se suposa que ha de fer una persona pel seu gènere. En un anunci podem mirar com s’han repartit les tasques.',
        [taula(['Personatge', 'Anunci A', 'Anunci B'], [['Aina', 'Mira.', 'Encaixa peces.'], ['Nora', 'Mira.', 'Prova el pont amb una figureta.'], ['Biel', 'Construeix el pont.', 'Passa una peça.'], ['Nil', 'Construeix el pont.', 'Sosté la base.']], 33),
          p('A l’anunci A, les nenes fan només de públic. Si aquesta escena es repetís sovint, podria fer pensar que construir toca sempre als nens. A l’anunci B, totes les criatures participen en la construcció o en la prova.')],
        [passos('A l’anunci A, l’Aina mira. A l’anunci B, encaixa peces.', 'Digues quina acció fa la Nora a l’anunci B.')]),
      apartat('canviar-rols', 'Com podríem fer un altre anunci?',
        'Podem repartir les tasques de moltes maneres. Quan fem el nostre anunci, podem mostrar que qualsevol criatura pot aprendre a construir i participar en el joc.',
        [repte('Redibuixa l’anunci', 'Fes un altre cartell per al joc de construir ponts. Reparteix les quatre accions d’encaixar, provar, passar una peça i sostenir. Dibuixa un gest que permeti reconèixer cada acció i escriu una frase que convidi tothom a jugar.')],
        [passos('Tria qui encaixa les peces i qui prova el pont.', 'Dibuixa què fan les altres dues criatures.', 'Escriu una frase per convidar a jugar.')]),
    ],
    ampliacio: repte('Canvia l’activitat, conserva el criteri', 'Imagina un anunci d’un joc per fer experiments. Dibuixa dues accions que voldries mostrar i tria qui les fa. Demana a una parella que t’expliqui com ha identificat cada acció a la teva imatge.'),
  });

  fitxa({
    code: 'M165', id: 'llum-i-so-davant-un-obstacle', title: 'Què els passa a la llum i al so quan troben un obstacle?', theme: 'Llum i so',
    description: 'Relaciona ombres i ecos amb el recorregut de la llum i el so i compara dos materials que reben el mateix so.',
    intro: 'La Júlia mou un disc de cartró davant d’una llanterna. Després escolta el mateix so en dos muntatges que només es diferencien pel material de la paret del fons.',
    curriculum: [['materia', 'so-obstacles', 'Observa com es forma una ombra, relaciona l’eco amb la reflexió del so i compara com dues superfícies modifiquen el so que torna.']],
    sources: [
      ['Exploratorium · Shadow Box', 'https://annex.exploratorium.edu/xref/exhibits/shadow_box.html'],
      ['Acoustical Society of America · So i reverberació a les aules', 'https://acoustics.org/2551-2/'],
    ],
    apartats: [
      apartat('ombra-llum', 'Per què es forma una ombra?',
        'Quan un objecte **opac** s’interposa entre una font de llum i una pantalla, tapa el pas de la llum directa. A la pantalla es veu una **ombra**.',
        [p('El disc de cartró tapa part de la llum de la llanterna. Si el treus del recorregut, la llum il·lumina la pantalla. Un mirall fa rebotar la llum que hi arriba i la dirigeix cap a un altre lloc. Aquest rebot és una **reflexió**.')],
        [passos('Assenyala la llanterna, el disc i la pantalla.', 'Digues on es veu l’ombra.', 'Explica què passa quan retires el disc.')]),
      apartat('so-obstacles', 'Què pot passar quan el so arriba a una paret?',
        'Part del so pot **reflectir-se**, és a dir, tornar des de la paret. Si el so reflectit triga prou a arribar i el sentim separat del so inicial, sentim un **eco**.',
        [p('Imaginem dues caixes iguals i obertes per davant. L’una té el fons de fusta a la vista i l’altra el té cobert de feltre. Fem sonar un altaveu baixet des del mateix lloc i escoltem també des del mateix lloc en les dues proves.'),
          taula(['Fons de la caixa', 'Què podem notar?'], [['Fusta llisa', 'Pot tornar més so.'], ['Fusta amb feltre', 'El feltre pot absorbir part del so i fer que en torni menys.']], 42),
          p('El so que reflecteix el fons d’una caixa ens arriba molt de pressa. Per sentir un eco separat cal un retard més gran, com el que es pot produir davant d’una paret llunyana.')],
        [passos('Assenyala d’on surt el so i on arriba.', 'Digues quin material pot fer que en torni menys.')]),
      apartat('triar-material', 'Quina superfície triaries?',
        'El material que posem en el recorregut de la llum o del so pot canviar el que veiem o el que sentim.',
        [repte('Tria un canvi i explica’l', 'Vols fer una ombra rodona sobre una pantalla i vols que torni menys so del fons de la caixa. Tria un material per a cada cas, situa’l al muntatge i explica què esperes que passi.')],
        [passos('Tria el disc de cartró per fer l’ombra. On el posaries?', 'Tria el feltre per reduir el so que torna. On el posaries?')]),
    ],
    ampliacio: repte('Dissenya una comparació del so', 'Volem comparar el feltre amb una tovallola que cobreixi la mateixa superfície. Explica com mantindries iguals el volum, la posició de l’altaveu i el lloc des d’on escoltes. Com anotaries el resultat si et costés sentir una diferència?'),
  });

  fitxa({
    code: 'M166', id: 'l-eina-digital-de-cada-tasca', title: 'Quina eina digital ens ajuda en cada tasca?', theme: 'Eines digitals',
    description: 'Tria eines digitals per observar un planter, ordenar-ne les dades i explicar a classe què hi ha canviat.',
    intro: 'Un grup observa la mateixa safata del planter de l’escola el dimarts i el divendres. Volen guardar una imatge, apuntar quants brots han vist i explicar el canvi a classe.',
    curriculum: [['digital', 'registre-planter', 'Relaciona eines digitals amb tasques d’observació, registre i comunicació, i aplica pautes per fer servir un dispositiu compartit.']],
    apartats: [
      apartat('tria-eina', 'Què volem fer en cada pas?',
        'Triem l’**eina digital** segons què necessitem fer i què volem guardar o mostrar.',
        [taula(['Eina', 'Acció del grup'], [['Càmera', 'Fa una foto de la safata.'], ['Full de càlcul', 'Col·loca el dia i el nombre de brots en una taula.'], ['Presentació', 'Mostra la foto i les dades en una diapositiva.']], 43),
          p('El mateix dispositiu pot tenir les tres eines. La càmera permet guardar el que es veu i la taula ajuda a ordenar nombres per poder-los comparar.')],
        [passos('Tria la càmera per fer la foto.', 'Tria el full de càlcul per apuntar les dades.', 'Tria la presentació per mostrar-les a la classe.')]),
      apartat('registre-planter', 'Com guardem un recompte?',
        'Una dada de recompte ha d’indicar **què hem comptat i quan**. Si volem comparar dos dies, fem el recompte a la mateixa safata i amb el mateix criteri.',
        [p('A la safata A es veien 4 brots dimarts i 6 divendres. Al full de càlcul, el grup escriu «Dia» i «Brots visibles de la safata A» al capdamunt de dues columnes. Després anota un dia a cada fila amb el nombre que li correspon.'),
          p('En una diapositiva poden posar la foto del divendres, escriure quan es va fer i afegir una frase que expliqui la diferència de dos brots visibles.')],
        [passos('Apunta «Dimarts» i 4.', 'Apunta «Divendres» i 6.', 'Digues quin dia es veien més brots a la safata A.')]),
      apartat('dispositiu-compartit', 'Com el deixem preparat per al grup següent?',
        'Fem servir el dispositiu amb cura i acordem on es desen els fitxers. Si hem obert una sessió personal en un aparell compartit, la tanquem en acabar.',
        [p('El grup fotografia només les plantes que necessita observar, guarda la feina a la carpeta indicada i torna el dispositiu al seu lloc.'),
          repte('Munta l’explicació del planter', 'Ordena les accions de fer la foto, registrar els recomptes i mostrar-los. Al costat de cadascuna, escriu una eina. Esbossa la diapositiva i escriu un pas que faràs abans de tornar el dispositiu.')],
        [passos('Dibuixa una foto i apunta el dia en què es va fer.', 'Escriu el recompte dels dos dies.', 'Digues què faràs amb el dispositiu quan acabis.')]),
    ],
    ampliacio: repte('Una altra safata', 'A la safata B es veien 3 brots dimarts i 7 divendres. Afegeix aquesta safata a la mateixa taula. Quin títol posaràs a cada columna perquè qui vegi la diapositiva sàpiga a quina safata pertany cada nombre?'),
  });

  fitxa({
    code: 'M167', id: 'olot-catalunya-espanya-europa', title: 'On som a Catalunya, a Espanya i a Europa?', theme: 'Territori i mapes',
    description: 'Situa Olot en mapes de la Garrotxa, Catalunya, Espanya i Europa i tria el mapa adequat a cada pregunta.',
    intro: 'Una classe d’Olot vol dir d’on és a un grup que viu en un altre país. Té quatre mapes i un punt que marca el mateix lloc en cadascun.',
    curriculum: [['cartografia', 'escales-territori', 'Localitza un municipi en mapes d’abast successiu, identifica municipi, comarca, comunitat autònoma, estat i continent i tria una vista adequada.']],
    sources: [['Idescat · Olot, municipi de la Garrotxa', 'https://www.idescat.cat/emex/?id=171143']],
    apartats: [
      apartat('lloc-i-comarca', 'On situem Olot?',
        'Olot és un **municipi** de la **Garrotxa**. Una comarca com la Garrotxa agrupa diversos municipis.',
        [p('En un mapa de la Garrotxa, podem marcar Olot amb un punt i veure alguns municipis propers, com les Preses. El punt indica la situació de la ciutat. El terme municipal ocupa una superfície al voltant d’aquest punt.')],
        [passos('Cerca el punt d’Olot.', 'Digues com es diu la comarca on és Olot.')]),
      apartat('escales-territori', 'Dins de quins territoris és el mateix lloc?',
        'A cada mapa podem assenyalar el mateix punt i veure el territori que l’envolta. Quan ampliem la zona representada, canviem de mapa i podem perdre detalls locals.',
        [taula(['Nom', 'Què és?'], [['Olot', 'Un municipi.'], ['La Garrotxa', 'Una comarca de Catalunya.'], ['Catalunya', 'Una comunitat autònoma d’Espanya.'], ['Espanya', 'Un estat.'], ['Europa', 'El continent on és Olot.']], 40),
          p('En un mapa de Catalunya busquem la Garrotxa. En un mapa d’Espanya situem Catalunya al nord-est de la península Ibèrica. En un mapa d’Europa podem veure on queda la península respecte del continent.')],
        [passos('Completa «Olot és a la Garrotxa».', 'Digues en quina comunitat autònoma és la Garrotxa.', 'Busca el país i el continent on és Olot.')]),
      apartat('triar-abast', 'Quin mapa ens ajuda en cada cas?',
        'Un mapa de la comarca ens deixa veure municipis propers. Un mapa d’Europa ens permet situar el nostre lloc respecte de països veïns.',
        [repte('Situa Olot per a una altra classe', 'Ordena Olot, Europa, Espanya, la Garrotxa i Catalunya des del lloc més concret fins al territori més extens. Tria un mapa per explicar a una classe de França on és Catalunya i un altre per veure què hi ha a prop d’Olot.')],
        [passos('Tria entre un mapa de la Garrotxa i un d’Europa per veure llocs propers.', 'Tria un mapa on es vegin França i Espanya.')]),
    ],
    ampliacio: repte('Un altre punt de la Garrotxa', 'Imagina que ara la classe escriu des de les Preses. Quin nom canviaries a la seqüència? Quins noms continuen servint per situar la nova escola? Explica en quin mapa es veuria millor la diferència.'),
  });

  fitxa({
    code: 'M168', id: 'celebracions-gestos-i-maneres-de-participar', title: 'Què celebrem i què compartim?', theme: 'Festes i diversitat cultural',
    description: 'Compara dues celebracions i proposa una manera de compartir-les a l’aula amb diverses formes de participació.',
    intro: 'A l’escola preparen un racó de les celebracions. La Berta hi porta un dibuix d’un cistell de castanyes. En Ravi hi porta un dibuix de les llànties que encenen a casa en una festa de tardor.',
    curriculum: [['civica', 'participar', 'Descriu i compara tradicions culturals a partir d’exemples concrets i proposa maneres de participar en una activitat col·lectiva que respectin opcions diferents.']],
    sources: [
      ['Patrimoni Cultural · La Castanyada i Tots Sants', 'https://patrimoni.gencat.cat/ca/article/viu-i-celebra-el-patrimoni-festiu-de-tots-sants'],
      ['Smithsonian National Museum of Asian Art · Diwali', 'https://asia.si.edu/whats-on/events/celebrations/diwali/'],
    ],
    apartats: [
      apartat('castanyada', 'Què ens explica el cistell de castanyes?',
        'La **Castanyada** és una tradició de tardor a Catalunya, al voltant de Tots Sants. Hi ha qui comparteix castanyes torrades, moniatos o panellets.',
        [p('La Berta dibuixa el cistell que recorda d’una Castanyada. Explica qui hi era i què van compartir aquell dia. Una companya de classe recorda que al seu barri fan una castanyada a la plaça.')],
        [passos('Digues quan se celebra la Castanyada.', 'Tria un aliment que es pot compartir.', 'Assenyala un lloc on algú de la fitxa la celebra.')]),
      apartat('diwali', 'Què ens expliquen les llànties?',
        '**Diwali** és una festa de llums que moltes comunitats celebren a la tardor. En algunes celebracions es decoren els espais amb petites llànties de fang.',
        [p('En Ravi explica que a casa decoren l’entrada amb llums quan arriba Diwali. A la taula recollim allò que expliquen les dues criatures.'),
          taula(['Record', 'Què hi passa?'], [['Castanyada de la Berta', 'Comparteixen castanyes torrades.'], ['Diwali d’en Ravi', 'Decoren l’entrada amb llums.']], 52),
          p('A les dues històries hi ha persones que es reuneixen per celebrar. Els gestos que la Berta i en Ravi expliquen són diferents.')],
        [passos('Digues amb què decoren l’entrada a casa d’en Ravi.', 'Compara aquest gest amb el que explica la Berta.')]),
      apartat('participar', 'Com podem compartir una celebració a l’aula?',
        'Podem escoltar les explicacions de les persones que vulguin compartir un record. Cadascú pot triar com participar.',
        [p('Al racó de l’aula es pot parlar, portar un dibuix, preparar un rètol o escoltar. Abans de col·locar els dibuixos, la classe pregunta a la Berta i a en Ravi què volen que expliqui cadascun.'),
          repte('Prepara un espai que convidi a participar', 'Proposa dues maneres de participar al racó. Escriu un peu per al cistell de la Berta o per a les llànties d’en Ravi on quedi clar de quin record parla.')],
        [passos('Tria una manera de participar.', 'Completa «Aquest dibuix explica el record de…».')]),
    ],
    ampliacio: repte('Escolta una altra experiència', 'En Marc explica que a casa també fan la Castanyada i hi mengen moniatos. Afegeix el seu record al racó amb un peu propi. Què tenen en comú els records d’en Marc i la Berta? Quin detall els diferencia?'),
  });

  fitxa({
    code: 'M169', id: 'descobertes-amb-el-microscopi', title: 'Com va canviar la ciència quan vam poder veure coses molt petites?', theme: 'Microscòpia i proves científiques',
    description: 'Llegeix dues observacions històriques i aprèn quines dades ajuden a comprovar un dibuix científic.',
    intro: 'Un tap de suro es veu a ull nu. Si en mirem una làmina molt fina amb un microscopi, hi descobrim detalls que abans se’ns escapaven. Dibuixar-los permet que altres persones els puguin estudiar.',
    curriculum: [['indagacio', 'fonts-microscopi', 'Relaciona el microscopi amb noves observacions, llegeix dibuixos de Robert Hooke i Beatrix Potter i proposa com documentar i comprovar un detall.']],
    sources: [
      ['Royal Society · Micrographia i l’observació del suro', 'https://royalsociety.org/blog/2020/07/micrographia-online/'],
      ['Royal Society · Gravat de les cèl·lules del suro', 'https://prints.royalsociety.org/products/microscopic-view-of-cells-in-a-sliver-of-cork-rs-8428'],
      ['The Linnean Society · Beatrix Potter i l’estudi dels fongs', 'https://www.linnean.org/the-society/history-of-science/beatrix-potter-the-tale-of-the-linnean-society'],
    ],
    apartats: [
      apartat('observar-petit', 'Què fa visible un microscopi?',
        'Un **microscopi** fa que puguem veure amb més detall coses molt petites. La **mostra** és el material que examinem.',
        [p('Amb el microscopi podem observar una part petita de la mostra. Aquesta zona és el **camp de visió**. En un dibuix podem encerclar el detall que volem explicar.')],
        [passos('Digues què és la mostra en l’exemple del suro.', 'Assenyala quina part de la mostra miraries amb el microscopi.')]),
      apartat('fonts-microscopi', 'Què van mirar Hooke i Potter?',
        'Robert Hooke va estudiar el **suro** i Beatrix Potter va estudiar **fongs**. Tots dos van dibuixar detalls que observaven amb el microscopi.',
        [taula(['Qui observa?', 'Quina pista deixa?'], [['Robert Hooke', 'Dibuixa cavitats del suro, que anomena cèl·lules.'], ['Beatrix Potter', 'Dibuixa espores de fongs i canvis que hi observa.']], 40),
          p('Hooke va publicar el dibuix del suro a *Micrographia*, el 1665. Més de dos segles després, Potter va observar espores d’alguns fongs i va dibuixar com en sortia un filament quan germinaven.')],
        [passos('Relaciona Hooke amb el suro.', 'Relaciona Potter amb els fongs.', 'Digues quin detall va dibuixar cadascú.')]),
      apartat('comprovar-observacio', 'Com deixem una pista que es pugui comprovar?',
        'Al peu del dibuix indiquem què hem mirat, quin detall assenyalem i com l’hem observat. Si coneixem l’augment, també l’anotem.',
        [p('Una altra persona pot mirar una mostra del mateix material i comprovar si hi troba un detall semblant en més d’un punt. Pot explicar on coincideix amb el dibuix i què hi veu de diferent.'),
          repte('Redacta un peu de dibuix', 'Imagina un dibuix d’una làmina de suro amb unes quantes cavitats encerclades. Escriu un peu que digui de quin material és la mostra, quin detall s’hi veu i amb quin instrument s’ha mirat.')],
        [passos('Escriu «suro» com a material.', 'Escriu el detall que hi veus.', 'Afegeix el nom de l’instrument.')]),
    ],
    ampliacio: repte('Compara dos camps de visió', 'Un dibuix mostra cinc cavitats en un punt de la làmina de suro. Un segon dibuix en mostra set en un altre punt de la mateixa làmina, amb el mateix augment. Digues què es repeteix i què canvia. Què observaries per comprovar si les cavitats també es veuen en un altre tros de suro?'),
  });

  fitxa({
    code: 'M170', id: 'empenyer-estirar-i-provar-un-carro', title: 'Què canvia quan empenyem o estirem?', theme: 'Forces i prototips',
    description: 'Observa què fa una força i prova dues maneres de guiar un carretó que porta una càrrega.',
    intro: 'En Roc i la Salma volen portar un tap de suro amb un carretó de joguina. Han marcat un recorregut amb cinta i volen veure què passa si el mouen d’una manera o d’una altra.',
    curriculum: [
      ['disseny', 'provar-carro', 'Prova dues maneres de guiar un prototip, registra si compleix els criteris acordats i proposa un canvi que es pugui tornar a provar.'],
      ['materia', 'forces-contacte', 'Compara forces de contacte i a distància i relaciona la seva acció amb canvis de moviment o de forma.'],
    ],
    sources: [['NASA JPL Education · Forces i col·lisions', 'https://www.jpl.nasa.gov/edu/resources/lesson-plan/collisions-in-space/']],
    apartats: [
      apartat('forces-contacte', 'Què fa una empenta o una estirada?',
        'Una **força** pot canviar com es mou un objecte o quina forma té. Quan empenyem amb la mà o estirem amb un cordill tens, fem una força per **contacte**.',
        [p('Si el carretó està aturat, el podem posar en moviment empenyent-lo per darrere. Si ja es mou, una empenta de costat pot canviar la seva direcció. Quan premem una esponja, en canvi, veiem com es deforma.')],
        [passos('Assenyala quin objecte es mou quan l’empenys.', 'Assenyala quin objecte canvia de forma quan el prems.')]),
      apartat('forca-distancia', 'Es pot fer una força sense tocar?',
        'Un **imant** pot atreure alguns objectes de metall abans de tocar-los. És un exemple de força **a distància**.',
        [p('La mestra acosta un imant a un clip d’acer que hi ha damunt la taula. Quan l’imant és prou a prop, el clip es desplaça cap a l’imant. Fixem-nos si ja es movia quan encara es veia un espai entre tots dos.')],
        [passos('Digues cap a on es mou el clip.', 'Assenyala l’espai que encara queda entre el clip i l’imant quan comença a moure’s.')]),
      apartat('provar-carro', 'Quina manera de guiar el carretó funciona en aquest recorregut?',
        'Per comparar dues solucions fem servir **el mateix carretó, la mateixa càrrega i el mateix camí**. Anotem si arriba sense sortir de la pista i sense que caigui el tap.',
        [p('En una prova imaginada, la Salma guia el mateix carretó de dues maneres. En totes dues proves el tap es manté damunt del carretó.'),
          taula(['Com el guia?', 'Què passa?'], [['L’empeny per darrere', 'Surt de la pista al revolt.'], ['Estira el cordill', 'Arriba sense sortir de la pista.']], 49),
          repte('Tria com guiar el carretó', 'Quina manera ha complert les dues condicions en l’exemple? Marca on faries un canvi per guiar-lo millor i explica què conservaries igual per tornar-ho a provar.')],
        [passos('Comprova si el tap cau en alguna prova.', 'Tria la manera que permet arribar sense sortir de la pista.', 'Digues què faries igual en una altra prova.')]),
    ],
    ampliacio: repte('El revolt es fa més estret', 'Dibuixa una pista amb el mateix inici i final i un revolt més estret. Proposa com repetir amb el nou camí les proves d’empènyer i estirar. Què anotaries per saber si amb aquest revolt els resultats canvien?'),
  });

  fitxa({
    code: 'M171', id: 'una-setmana-de-pluja-i-pati', title: 'Quin temps ha fet aquesta setmana?', theme: 'Meteorologia i observació del pati',
    description: 'Llegeix cinc mesures de pluja, passa-les a un gràfic i observa per on va l’aigua al pati.',
    intro: 'La classe consulta cada matí les dades d’un pluviòmetre proper. Al final de la setmana compara les mesures i mira què ha passat en dues zones del pati.',
    curriculum: [
      ['terra', 'aigua-al-pati', 'Observa què passa amb l’aigua de pluja en dues superfícies i relaciona les diferències amb els tolls i la infiltració.'],
      ['reptes', 'registre-setmana', 'Interpreta mesures de precipitació d’una setmana, compara dies i construeix un gràfic de barres amb una escala comuna.'],
    ],
    sources: [['Servei Meteorològic de Catalunya · Mesura de la precipitació', 'https://www.meteo.cat/wpweb/divulgacio/equipaments-meteorologics/estacions-meteorologiques-automatiques/funcionament-ema/mesura-de-la-precipitacio/']],
    apartats: [
      apartat('mesurar-pluja', 'Amb què mesurem la pluja?',
        'El **pluviòmetre** recull pluja i permet saber quanta n’ha caigut. Indiquem la quantitat de precipitació en **mil·límetres** (mm).',
        [p('La classe consulta el registre a les nou del matí. Cada dada indica la pluja de les 24 hores anteriors. Amb la mateixa durada, poden comparar les cinc lectures.')],
        [passos('Digues com es diu l’instrument.', 'Busca la unitat «mm» a les dades.')]),
      apartat('registre-setmana', 'Quin dia s’ha registrat més pluja?',
        'En un **gràfic de barres**, cada barra representa un registre. Les barres comencen a zero i totes fan servir la mateixa escala.',
        [taula(['Dia de lectura', 'Pluja en 24 hores'], [['Dilluns', '0 mm'], ['Dimarts', '2 mm'], ['Dimecres', '0 mm'], ['Dijous', '6 mm'], ['Divendres', '1 mm']], 49),
          repte('Dibuixa el gràfic de la setmana', 'Fes un gràfic amb els cinc dies a sota i una escala de 0 a 6 mm al costat. Posa una barra quan la lectura sigui més gran que zero. Digues en quina lectura hi ha més pluja i quina quantitat indica.')],
        [passos('Busca la lectura més alta entre 0, 2, 0, 6 i 1.', 'Digues a quin dia correspon.', 'Marca l’alçada de la barra en mil·límetres.')]),
      apartat('aigua-al-pati', 'Què li passa a l’aigua quan arriba al pati?',
        'Part de l’aigua pot entrar en un sòl que la deixa passar. Aquest procés s’anomena **infiltració**. També hi ha aigua que corre superfície avall o queda en un toll.',
        [p('Dijous, en una zona baixa del paviment del pati s’hi forma un toll. A l’hort, l’equip veu que la terra queda humida quan l’aigua hi entra. El registre diu quanta pluja ha caigut i l’observació permet investigar què passa quan arriba a cada superfície.')],
        [passos('Assenyala on es forma el toll.', 'Digues on entra una part de l’aigua.')]),
    ],
    ampliacio: repte('Una altra setmana amb el mateix total', 'Suma les cinc lectures. Imagina una altra setmana en què tota aquesta pluja cau entre dues lectures seguides. Dibuixa com es veuria el nou gràfic i explica què ens permet veure cada gràfic sobre el repartiment de la pluja.'),
  });

  fitxa({
    code: 'M172', id: 'dels-sentits-a-la-resposta', title: 'Com sap el cos què passa al seu voltant?', theme: 'Sentits i sistema nerviós',
    description: 'Segueix el senyal des dels ulls o les orelles fins al cervell i els músculs en un joc de classe.',
    intro: 'Al gimnàs, la consigna del joc és aixecar una mà quan la mestra ensenya una targeta de ratlles. A la segona ronda el grup canvia la targeta per un toc de triangle.',
    curriculum: [['vida', 'del-senyal-a-laccio', 'Relaciona estímuls, òrgans dels sentits, nervis, cervell i músculs en el recorregut d’una resposta voluntària.']],
    sources: [['National Institute of Neurological Disorders and Stroke · Brain Basics', 'https://www.ninds.nih.gov/health-information/public-education/brain-basics']],
    apartats: [
      apartat('captar-estimul', 'Com ens arriba un senyal?',
        'Un **estímul** és un canvi que podem captar amb els sentits. Els **ulls** capten la llum que arriba de la targeta i les **orelles** capten el so del triangle.',
        [taula(['Senyal del joc', 'Què fem servir?'], [['Targeta de ratlles', 'Els ulls, per veure-la.'], ['Toc de triangle', 'Les orelles, per sentir-lo.']], 50),
          p('En totes dues rondes, un senyal diferent ens indica que hem d’aixecar una mà.')],
        [passos('Relaciona targeta i ulls.', 'Relaciona triangle i orelles.')]),
      apartat('del-senyal-a-laccio', 'Quin recorregut fa el senyal dins del cos?',
        'Els **nervis** transmeten senyals. La informació captada pels sentits arriba al **cervell**, que la interpreta.',
        [p('Quan veu la targeta, la Jana recorda la regla del joc. El cervell envia senyals que passen per la medul·la espinal i pels nervis fins als músculs del braç. Alguns músculs es contrauen i la Jana aixeca la mà.')],
        [passos('Comença als ulls.', 'Segueix el senyal fins al cervell.', 'Acaba als músculs del braç.')]),
      apartat('canviar-consigna', 'Què passa si canviem la regla del joc?',
        'Podem donar una **resposta voluntària** diferent al mateix estímul. Al joc, la resposta depèn de la consigna que hem acordat.',
        [p('En una altra ronda, la classe acorda que quan vegi la mateixa targeta abaixarà la mà. Els ulls capten el mateix senyal, però ara el cervell el relaciona amb la nova consigna.'),
          repte('Segueix el senyal i explica la resposta', 'Tria la ronda de la targeta o la del triangle. Dibuixa fletxes entre l’òrgan del sentit, el cervell i els músculs del braç. Escriu quin era el senyal i què fa el braç.')],
        [passos('Tria un dels dos senyals.', 'Digues quin òrgan el capta.', 'Digues com es mou el braç.')]),
    ],
    ampliacio: repte('Una consigna que podem percebre de dues maneres', 'Proposa un senyal visual i un de sonor que la mestra pugui donar alhora per indicar el mateix moviment. Dibuixa per on comença cadascun dels dos recorreguts i en quin punt coincideixen abans que la mà es mogui.'),
  });

  fitxa({
    code: 'M173', id: 'vestigis-duna-ciutat-romana', title: 'Com es vivia en una ciutat romana?', theme: 'Vida urbana i patrimoni romà',
    description: 'Segueix un carrer d’Empúries i relaciona les restes d’una casa, del fòrum i d’uns locals amb la vida a la ciutat.',
    intro: 'A la ciutat romana d’Empúries es conserven restes de carrers, d’edificis públics i d’habitatges. Si mirem com es relacionaven aquests llocs, podem imaginar activitats de les persones que hi vivien.',
    curriculum: [['passat', 'tres-espais', 'Interpreta restes urbanes d’Empúries, relaciona espais domèstics, públics i comercials amb usos diferents i formula preguntes sobre qui hi vivia i hi treballava.']],
    sources: [
      ['Museu d’Arqueologia de Catalunya · Jaciment d’Empúries', 'https://www.mac.cat/ca/Visita-ns-Portada/Empuries-Portada-Seu/jaciment-empuries'],
      ['Museu d’Arqueologia de Catalunya · Domus dels Mosaics', 'https://www.mac.cat/ca/Exposicions/Criptoportic'],
    ],
    apartats: [
      apartat('de-carrer-a-forum', 'On portava el carrer principal?',
        'Els carrers comunicaven diferents espais de la ciutat. A Empúries, un **carrer principal** unia l’entrada de la ciutat amb la porta sud del **fòrum**.',
        [p('A la porta sud encara es pot veure el llindar de pedra i els encaixos de la porta. El fòrum era una plaça pública. En alguns edificis que hi donaven es reunien persones que governaven la ciutat.')],
        [passos('Digues cap a on portava el carrer principal des de l’entrada de la ciutat.', 'Digues com s’anomena la plaça pública.')]),
      apartat('tres-espais', 'Què s’hi podia fer, a cada lloc?',
        'A la ciutat hi havia llocs per viure, per fer feines i per prendre decisions. Les restes ens ajuden a distingir aquests espais.',
        [taula(['Espai', 'Un ús possible'], [['Fòrum', 'Accedir als edificis públics de la plaça.'], ['Locals al costat del fòrum', 'Fer feina en un taller o vendre-hi productes.'], ['Domus dels Mosaics', 'Viure en una casa gran amb sales de recepció.']], 46),
          p('Al sud del fòrum s’han trobat locals alineats que es podrien haver fet servir com a tallers o botigues. En una altra zona de la ciutat es conserven mosaics que decoraven sales de la domus, una casa d’una família benestant.')],
        [passos('Relaciona el fòrum amb la plaça pública.', 'Busca on es podia vendre un producte.', 'Digues en quin edifici es conserven mosaics de les sales de casa.')]),
      apartat('llegir-restes', 'Què ens deixa saber una resta?',
        'Les restes donen **pistes**. També ens deixen preguntes sobre les persones que hi vivien o hi feien feines.',
        [p('Les peces petites d’un mosaic es diuen **tessel·les**. Un mosaic en una sala de la domus mostra com es va decorar el paviment. Per saber qui el va fer, necessitaríem altres indicis sobre la feina i les persones de l’època.'),
          repte('Tria quina resta et pot orientar', 'Quina pista triaries per situar la porta del fòrum? Quina triaries per parlar de la decoració d’una sala? Escriu què indica cada resta i una pregunta sobre les persones que feien servir aquells espais.')],
        [passos('Tria el llindar per situar la porta.', 'Tria el mosaic per parlar d’una sala de la casa.')]),
    ],
    ampliacio: repte('Què ens falta per saber qui hi vivia?', 'Imagina que una visita només pot veure la casa gran. Què podria explicar a partir del mosaic? Què més li ensenyaries perquè es fes una idea de com es guanyaven la vida altres persones de la ciutat? Digues què buscaria a cada lloc.'),
  });

  fitxa({
    code: 'M174', id: 'energia-a-lescola-i-llum-natural', title: 'On se’n va l’energia que fem servir a l’escola?', theme: 'Usos i estalvi d’energia',
    description: 'Identifica usos de l’energia i compara quant de temps funciona un mateix grup de llums en dues classes.',
    intro: 'A l’aula, la llum de les finestres arriba a algunes taules abans que a d’altres. La classe vol veure en quins moments pot aprofitar-la i deixar apagat un grup de llums.',
    curriculum: [['ecosocial', 'comprovar-estalvi', 'Identifica usos de l’energia a l’escola, proposa un canvi per reduir-ne el consum i compara un indicador de funcionament amb una condició de confort.']],
    sources: [
      ['Generalitat de Catalunya · Activitat educativa Posa’t a prova', 'https://mediambient.gencat.cat/web/.content/home/ambits_dactuacio/persones-i-natura/centres-educatius/suport-educatiu/recursos/actuax25/posat-a-prova.pdf'],
      ['IDAE · Eficiència en la il·luminació dels centres docents', 'https://www.idae.es/sites/default/files/documentos/publicaciones_idae/guia_eficiencia_energetica_centros_docentes.pdf'],
    ],
    apartats: [
      apartat('usos-escola', 'Per a què fem servir energia a l’escola?',
        'Fem servir **energia** per il·luminar, escalfar espais i fer funcionar aparells. Podem observar en quin moment necessitem cadascun d’aquests serveis.',
        [p('Els llums i els ordinadors fan servir electricitat. A l’escola de l’exemple, la calefacció també funciona amb electricitat. Les finestres deixen entrar llum del Sol, que podem aprofitar per veure-hi mentre treballem.')],
        [passos('Digues un aparell de l’escola que fa servir electricitat.', 'Assenyala per on entra la llum del Sol.')]),
      apartat('llum-aula', 'En quina part de l’aula ens ajuda la finestra?',
        'En una mateixa aula pot caldre encendre els llums del fons mentre les taules de la finestra ja reben prou **llum natural**.',
        [p('A l’aula de l’exemple, els llums prop de la finestra i els del fons es poden encendre per separat. Abans d’apagar un grup de llums, la mestra i la classe comproven que es pugui llegir bé a totes les taules.')],
        [passos('Distingeix les taules properes a la finestra i les del fons.', 'Digues què comprovaries abans d’apagar un grup de llums.')]),
      apartat('comprovar-estalvi', 'Com comprovem l’efecte del canvi?',
        'Comparem **quant de temps** ha estat encès el mateix grup de llums. Si funciona igual i està encès menys estona, fa servir menys electricitat.',
        [p('Aquest registre imaginat correspon a dues sessions, de nou a onze del matí. En totes dues sessions es podia llegir bé a les taules. Només hem comptat els minuts del grup de llums de la finestra.'),
          taula(['Sessió', 'Minuts encesos'], [['A · Llums de la finestra', '120 min'], ['B · Llums de la finestra', '30 min']], 61),
          repte('Compara les dues hores de classe', 'Quants minuts menys ha estat encès el grup de llums a la sessió B? Digues una cosa que cal comprovar abans de tornar a aplicar el canvi en una altra classe.')],
        [passos('Busca el nombre més petit entre 120 i 30.', 'Digues a quina sessió pertany.', 'Digues com sabries si es pot llegir bé.')]),
    ],
    ampliacio: repte('Quan no n’hi ha prou amb la finestra', 'Imagina que en un matí ennuvolat el grup de la finestra ha d’estar encès 90 minuts de les dues hores. Compara els tres registres. Explica com decidiries quan apagar els llums si la claror canvia durant la classe.'),
  });
}
