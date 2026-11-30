window.quaderns ??= [];
window.variantsMaterials ??= {};

{
  const p = text => ({ type: 'paragraph', text });
  const repte = (title, text) => ({ type: 'note', kind: 'prova', title, text });
  const taula = (headers, rows, rowHeadingWidth = 30) => ({ type: 'table', headers, rows, rowHeadingWidth });
  const itinerari = (id, title, theme) => ({ collection: { id, title }, theme });

  function apartat(id, title, essencial, ...lectura) {
    return {
      id,
      title,
      blocks: [{ ...p(essencial), core: true }, ...lectura.map(block => typeof block === 'string' ? p(block) : block)],
    };
  }

  function fitxa(grup, code, id, title, intro, { descripcio, curriculum, fonts, apartats, guia, ampliacio, coverFigure, figures, figureStyles }) {
    const ultimApartat = apartats.at(-1).id;
    const suport = Object.fromEntries(apartats.map(({ id }) => [id, []]));
    suport[ultimApartat] = [{ type: 'steps', items: guia }];
    window.quaderns.push({
      ...grup, id, code, title, lang: 'ca', subject: 'Medi', cycle: 'p3',
      status: 'en-desenvolupament', difficulty: 'Intermèdia',
      description: descripcio,
      curriculum: curriculum.map(([row, section, note]) => ({ row: 'medi:' + row, section, note })),
      sources: fonts,
      ...(figureStyles ? { figureStyles } : {}),
      chapters: [{ id, title, intro, sections: apartats, ...(figures ? { coverFigure, figures } : {}) }],
    });
    window.variantsMaterials[code] = {
      [id]: {
        suport: { sections: suport },
        ampliacio: { sections: { [ultimApartat]: ampliacio } },
      },
    };
  }

  const drets = itinerari('drets-i-deures', 'Drets i responsabilitats', 'Ciutadania');
  const convencio = ['Nacions Unides · Convenció sobre els Drets de l’Infant', 'https://www.ohchr.org/sites/default/files/crc.pdf'];

  fitxa(drets, 'M052', 'paraula-i-drets', 'La paraula donada i els drets de tothom',
    'La classe ha acordat tornar a lloc el material de joc. Un grup se n’oblida. Què es pot fer perquè l’acord torni a funcionar?', {
      descripcio: 'Distingeix drets, deures i compromisos i practica com reparar un acord incomplert.',
      curriculum: [['civica', 'drets', 'Diferencia els drets dels infants de les normes i els compromisos de convivència.']],
      fonts: [convencio],
      coverFigure: 'una-promesa-feta-amb-temps-per-reparar-la',
      figures: [
        {
          id: 'una-promesa-feta-amb-temps-per-reparar-la', section: 'paraula', name: 'Una promesa feta amb temps per reparar-la', ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m052/una-promesa-feta-amb-temps-per-reparar-la-pla.png', thumbnail: 'illustracions/m052/miniatures/una-promesa-feta-amb-temps-per-reparar-la-pla.jpg',
              alt: 'Tres vinyetes amb el mateix llibre. Una alumna promet tornar-lo abans del pati, reconeix que se n’ha oblidat i el torna.',
              caption: 'Ordena els tres moments i troba el gest que repara l’acord. Què han de decidir perquè sigui més fàcil complir-lo la pròxima vegada?',
              credit: 'Esquema didàctic de producció pròpia.',
            },
            atles: {
              src: 'illustracions/m052/una-promesa-feta-amb-temps-per-reparar-la-atles.png', thumbnail: 'illustracions/m052/miniatures/una-promesa-feta-amb-temps-per-reparar-la-atles.jpg',
              alt: 'Tres infants enraonen davant d’un llibre retornat. Es miren, una infant hi posa la mà al costat i una altra fa un gest amb el palmell obert.',
              caption: 'El llibre torna a ser a taula. Busca gestos o paraules que mostrin que cadascú pot explicar què ha passat i participar en el nou acord.',
              credit: 'Escena escolar fictícia generada i retolada per a Món a mà.',
            },
          },
        },
        {
          id: 'tres-targetes-per-a-un-mateix-acord', section: 'drets', name: 'Tres targetes per a un mateix acord', ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m052/tres-targetes-per-a-un-mateix-acord.png', thumbnail: 'illustracions/m052/miniatures/tres-targetes-per-a-un-mateix-acord.jpg',
          alt: 'Tres targetes sobre un llibre de classe. Dret a l’educació, deure de cuidar els llibres i compromís de tornar el llibre abans del pati.',
          caption: 'Compara a qui afecta cada targeta. A la franja inferior pots escriure un altre compromís que ajudi a compartir els llibres de la classe.',
          credit: 'Esquema de producció pròpia. Convenció sobre els Drets de l’Infant, article 28.',
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: 'Tres vinyetes per ordenar l’acord, l’endarreriment i la reparació.' },
        { id: 'atles', label: 'Atles', description: 'Escena a la taula per observar com s’escolten i reparen l’acord.' },
      ],
      apartats: [
        apartat('paraula', 'Què implica donar la paraula?',
          'Un **compromís** és una cosa que acordem fer. Si no el podem complir, podem avisar i buscar una manera de reparar les conseqüències.',
          'Si t’havies compromès a dur unes cartolines i t’has descuidat, pots avisar el grup, reconèixer què ha passat i oferir-te a buscar-ne unes altres.'),
        apartat('drets', 'Els drets són de tots els infants',
          'Tots els infants tenen **drets** com la protecció, l’educació i el joc. Un dret es manté encara que algú incompleixi un acord.',
          'La Convenció sobre els Drets de l’Infant recull drets que els estats que s’hi han compromès han de respectar i garantir. Si tenim un problema, podem demanar ajuda a una persona adulta de confiança.'),
        apartat('acords', 'Responsabilitats que fan possible conviure',
          'Les **normes de convivència** concreten com compartim espais i ens tractem. Han de respectar els drets de totes les persones.',
          'Ordenar el material facilita que el grup següent pugui jugar. Si es perd una peça, una resposta proporcionada és ajudar a buscar-la i acordar qui comprovarà el material la pròxima vegada.',
          repte('Repara l’acord', 'Escriu què diries al grup següent, quina reparació proposaries i quin dret cal continuar respectant.')),
      ],
      guia: ['Digues una cosa que havíem acordat fer.', 'Completa «Em comprometo a reparar-ho fent…».', 'Posa un exemple de dret que es manté.'],
      ampliacio: [repte('Pot l’assemblea aprovar qualsevol norma?', 'La majoria vol deixar un grup sense pati tota la setmana per una peça perduda. Examina què intenta solucionar la proposta i suggereix una mesura que repari el problema i preservi el dret al joc.')],
    });

  fitxa(drets, 'M053', 'expressio-i-informacio', 'Dir la nostra i comprovar què sabem',
    'Dos missatges circulen sobre una festa de l’escola. Un diu que s’ha ajornat i l’altre diu que es farà. Què ens ajudaria a aclarir-ho?', {
      descripcio: 'Relaciona el dret a expressar-se i a ser escoltat amb l’accés a informació fiable.',
      curriculum: [
        ['civica', 'expressio', 'Distingeix el dret a ser escoltat i la llibertat d’expressió.'],
        ['digital', 'fonts', 'Comprova autoria, data, font original i privadesa en compartir informació.'],
      ],
      fonts: [convencio, ["UNICEF · Text de la Convenció sobre els Drets de l’Infant","https://www.unicef.org/child-rights-convention/convention-text"], ['XTEC · Currículum de primària', 'https://xtec.gencat.cat/ca/curriculum/primaria/curriculum-175-2022/']],
      coverFigure: 'un-torn-de-paraula-que-es-pot-veure',
      figures: [
        {
          id: 'un-torn-de-paraula-que-es-pot-veure', section: 'expressio', name: "Un torn de paraula que es pot veure", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m053/un-torn-de-paraula-que-es-pot-veure-pla.png', thumbnail: 'illustracions/m053/miniatures/un-torn-de-paraula-que-es-pot-veure-pla.jpg',
              alt: "Vista des de dalt d’una taula amb tres persones. Dues miren cap a la persona que té el testimoni de paraula al davant.",
              caption: "Les fletxes assenyalen cap a qui s’orienten les persones que escolten. On deixaries lloc si una altra persona s’incorporés al grup?",
              credit: "Esquema didàctic de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m053/un-torn-de-paraula-que-es-pot-veure-atles.png', thumbnail: 'illustracions/m053/miniatures/un-torn-de-paraula-que-es-pot-veure-atles.jpg',
              alt: "Tres infants al voltant d’una taula. La persona del mig parla amb la mà oberta. Les altres dues es giren cap a ella. Al davant hi ha un testimoni rodó.",
              caption: "Busca el testimoni de paraula i fixa’t en les mans i en la direcció de les mirades. Què et permet identificar qui parla i qui escolta?",
              credit: "Reconstrucció fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'del-que-creiem-al-que-podem-comprovar', section: 'fonts', name: "Del que creiem al que podem comprovar", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m053/del-que-creiem-al-que-podem-comprovar.png', thumbnail: 'illustracions/m053/miniatures/del-que-creiem-al-que-podem-comprovar.jpg',
          alt: "Un missatge reenviat diu que la festa s’ha ajornat. Un avís posterior de l’equip de l’escola diu que comença a les 17 h.",
          caption: "Compara l’autoria, la data i el contingut dels dos missatges ficticis. Quina dada confirma l’avís i quina pregunta podries fer a l’escola?",
          credit: "Exemple fictici de producció pròpia.",
        },
        {
          id: 'de-lopinio-a-una-decisio-de-grup', section: 'decisio', name: "De l’opinió a una decisió de grup", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m053/de-lopinio-a-una-decisio-de-grup.png', thumbnail: 'illustracions/m053/miniatures/de-lopinio-a-una-decisio-de-grup.jpg',
          alt: "Tres columnes proposen tres hores d’inici de la mateixa festa. Cada opció té un argument i una pregunta per comprovar-lo.",
          caption: "Quina informació sobre les famílies, el pati o l’ombra podria reforçar una proposta o fer-nos canviar de parer?",
          credit: "Exemple fictici de producció pròpia.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Vista des de dalt per reconèixer la disposició del grup i seguir el torn." },
        { id: 'atles', label: 'Atles', description: "Escena a peu de taula per observar la mirada, el gest i el testimoni de paraula." },
      ],
      apartats: [
        apartat('expressio', 'Tenir veu quan una decisió ens afecta',
          'Els infants tenen dret a **expressar les seves opinions** i a ser escoltats en els assumptes que els afecten.',
          'En una assemblea pots dir que no comparteixes una proposta i explicar per què. Pots qüestionar les idees mantenint el respecte per les persones. Escoltar una opinió implica prendre-la en consideració.'),
        apartat('fonts', 'D’on ha sortit el missatge?',
          'Tenim dret a accedir a informació. Per saber si és fiable, mira **qui** l’ha publicat, **quan** i si es pot trobar la font original.',
          'Si un missatge reenviat afirma que la festa s’ajorna, busca l’avís més recent de l’escola. Una captura antiga pot semblar nova quan perd la data. Evita reenviar dades personals que no cal difondre.'),
        apartat('decisio', 'Diferencia una dada d’una opinió',
          'Una **dada** es pot comprovar. Una **opinió** expressa una valoració que podem justificar.',
          repte('Troba la prova', 'Compara «L’avís del centre diu que la festa comença a les cinc» i «Començar a les cinc és massa tard». Identifica què comprovaries i quina frase demana arguments.')),
      ],
      guia: ['Subratlla la frase que indica una hora.', 'Digues on comprovaries l’hora.', 'Comença una opinió amb «Crec que… perquè…».'],
      ampliacio: [repte('El missatge més nou té sempre raó?', 'Un missatge anònim és més nou que l’avís del centre. Proposa dues comprovacions abans de dir a la classe si hi ha hagut un canvi.')],
    });

  fitxa(drets, 'M054', 'salut-i-educacio', 'Què fa possible anar a escola i tenir salut?',
    'Una escola té escales a l’única entrada. Al poble, el transport que arriba al centre de salut passa poques vegades. Com afecten aquests obstacles la vida dels infants?', {
      descripcio: 'Identifica barreres d’accés a l’educació i la salut i pensa com es poden reduir.',
      curriculum: [['civica', 'barreres', 'Relaciona drets, barreres d’accés i mesures d’equitat.']],
      fonts: [convencio, ["UNICEF · Text de la Convenció sobre els Drets de l’Infant","https://www.unicef.org/child-rights-convention/convention-text"]],
      coverFigure: 'dos-recorreguts-fins-al-mateix-servei',
      figures: [
        {
          id: 'dos-recorreguts-fins-al-mateix-servei', section: 'barreres', name: "Dos recorreguts fins al mateix servei", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m054/dos-recorreguts-fins-al-mateix-servei-pla.png', thumbnail: 'illustracions/m054/miniatures/dos-recorreguts-fins-al-mateix-servei-pla.jpg',
              alt: "Plànol fictici de casa a l’escola. La ruta curta té escales i una porta amb horari. La ruta llarga fa la volta per una rampa.",
              caption: "A les 8.45 h, què impediria passar per la ruta A? Assenyala la diferència entre els graons i l’hora d’obertura de la porta.",
              credit: "Exemple fictici de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m054/dos-recorreguts-fins-al-mateix-servei-atles.png', thumbnail: 'illustracions/m054/miniatures/dos-recorreguts-fins-al-mateix-servei-atles.jpg',
              alt: "A l’esquerra hi ha uns graons amb porta. A la dreta hi ha una rampa corba. Les dues vies arriben a la mateixa porta de l’escola.",
              caption: "Des de la plaça, compara el recorregut pels graons i el de la rampa fins al mateix replà. Què canviaries perquè menys persones haguessin de fer la volta?",
              credit: "Reconstrucció fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'una-escola-que-facilita-lacces', section: 'educacio', name: "Una escola que facilita l’accés", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m054/una-escola-que-facilita-lacces.png', thumbnail: 'illustracions/m054/miniatures/una-escola-que-facilita-lacces.jpg',
          alt: "Dos plànols de la mateixa escola amb la mateixa entrada. En el primer, un graó atura el recorregut accessible. En el segon, una rampa el continua fins a l’acollida.",
          caption: "Comença a la mateixa entrada dels dos plànols. Quin element s’ha canviat i a quin lloc permet arribar?",
          credit: "Esquema didàctic de producció pròpia.",
        },
        {
          id: 'arribar-a-una-consulta-tambe-depen-de-lhorari', section: 'salut', name: "Arribar a una consulta també depèn de l’horari", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m054/arribar-a-una-consulta-tambe-depen-de-lhorari.png', thumbnail: 'illustracions/m054/miniatures/arribar-a-una-consulta-tambe-depen-de-lhorari.jpg',
          alt: "Un centre fictici tanca a les dotze. Els dos trajectes duren vint minuts. Un hi arriba a les 11.40 h i l’altre, a les 12.10 h.",
          caption: "Compara els finals de les dues fletxes amb la línia de tancament. Els camins duren igual. Quina dada explica el resultat?",
          credit: "Exemple fictici de producció pròpia.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Plànol amb dues rutes i una clau que separa els graons de la barrera d’horari." },
        { id: 'atles', label: 'Atles', description: "Vista del mateix accés per veure els graons, la volta per la rampa i el replà comú." },
      ],
      apartats: [
        apartat('salut', 'Poder tenir cura de la salut',
          'El **dret a la salut** inclou accedir a l’atenció sanitària quan cal i créixer en condicions que protegeixin la salut.',
          'L’aigua potable, la informació que s’entén i l’accés a un centre de salut hi contribueixen. Poder arribar a una consulta també depèn del transport.'),
        apartat('educacio', 'Aprendre i participar',
          'El **dret a l’educació** inclou poder anar a escola i trobar-hi condicions per aprendre i participar.',
          'Una rampa pot facilitar l’accés a l’edifici. Un text amb lletra llegible o un suport lingüístic poden ajudar a participar en una activitat de classe.'),
        apartat('barreres', 'Localitza la barrera',
          'Una **barrera** és un obstacle que dificulta exercir un dret. L’**equitat** busca donar a cada persona el suport que li cal.',
          repte('Accés a la biblioteca', 'La biblioteca escolar és al primer pis i l’ascensor està avariat. Proposa una actuació per avui i una millora que resolgui el problema a llarg termini.')),
      ],
      guia: ['Digues què impedeix arribar a la biblioteca.', 'Proposa un lloc accessible per fer el préstec avui.', 'Explica què caldria reparar.'],
      ampliacio: [repte('Com sabem si la millora funciona?', 'El centre canvia el lloc del préstec. Indica com consultaries l’alumnat i què observaries per saber si ara pot fer servir el servei en les mateixes condicions.')],
    });

  fitxa(drets, 'M055', 'respecte-i-igualtat', 'El respecte també es veu en com repartim les coses',
    'En un projecte, les mateixes persones sempre fan servir les eines i unes altres sempre prenen notes. Com es decideix qui fa cada feina?', {
      descripcio: 'Detecta estereotips, discriminació i repartiments desiguals en situacions escolars.',
      curriculum: [['civica', 'igualtat', 'Identifica discriminacions i proposa mesures d’igualtat entre nenes i nens.']],
      fonts: [convencio, ["UNICEF · Text de la Convenció sobre els Drets de l’Infant","https://www.unicef.org/child-rights-convention/convention-text"]],
      coverFigure: 'qui-fa-que-al-grup',
      figures: [
        {
          id: 'qui-fa-que-al-grup', section: 'estereotips', name: "Qui fa què al grup?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m055/qui-fa-que-al-grup-pla.png', thumbnail: 'illustracions/m055/miniatures/qui-fa-que-al-grup-pla.jpg',
              alt: "Graella amb quatre persones i quatre feines. Als dos primers torns fan sempre la mateixa feina. Al tercer, cadascú en fa una de diferent.",
              caption: "Ressegueix cada columna. Què feien l’Iu, la Mar, el Biel i la Jana abans de fer rotació? Quina feina fa cadascú ara?",
              credit: "Exemple fictici de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m055/qui-fa-que-al-grup-atles.png', thumbnail: 'illustracions/m055/miniatures/qui-fa-que-al-grup-atles.jpg',
              alt: "Les mateixes quatre persones seuen en el mateix ordre. A la primera escena, l’Iu té les tisores i la Mar el llapis. A la segona se’ls intercanvien. El paper i el regle també passen de mans.",
              caption: "Mira les eines i la posició de cada persona. A qui passen les tisores, el llapis, el regle i el paper quan canvien els torns?",
              credit: "Reconstrucció fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'repartir-recursos-perque-tothom-hi-participi', section: 'igualtat', name: "Repartir recursos perquè tothom hi participi", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m055/repartir-recursos-perque-tothom-hi-participi.png', thumbnail: 'illustracions/m055/miniatures/repartir-recursos-perque-tothom-hi-participi.jpg',
          alt: "Dues maneres de repartir dues cordes entre sis persones en sis minuts. En un cas hi participen dues persones. En l’altre hi participen totes sis en torns de dos minuts.",
          caption: "Compara el nombre de persones amb torn i els minuts que té cadascú. Proposa un tercer repartiment i explica què canviaria.",
          credit: "Exemple fictici de producció pròpia.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Graella per comparar quatre rols i trobar quins es repeteixen o canvien." },
        { id: 'atles', label: 'Atles', description: "Dues vistes de la mateixa taula per seguir les eines quan canvien de mans." },
      ],
      apartats: [
        apartat('respecte', 'La dignitat de cada persona',
          'Respectar algú és tractar-lo amb **dignitat** i tenir en compte els seus drets, les seves necessitats i els seus límits.',
          'Un malnom pot semblar divertit a qui el diu i fer mal a qui el rep. Si una persona demana que parem, cal escoltar-la. També podem donar-li suport o demanar ajuda.'),
        apartat('estereotips', 'Quan una etiqueta decideix per tu',
          'Un **estereotip** atribueix el mateix tret a tot un grup. Hi ha **discriminació** quan això porta a un tracte desigual.',
          'Dir que només els nens saben muntar un circuit pot fer que les nenes no tinguin ocasió d’aprendre’n. Que algú ja en sàpiga més avui pot reflectir les oportunitats que ha tingut fins ara.'),
        apartat('igualtat', 'Repartim les oportunitats',
          'La **igualtat** implica que nenes i nens puguin accedir a les mateixes oportunitats i participar en les decisions.',
          repte('Tothom passa per cada tasca', 'Organitza tres torns perquè totes les persones d’un grup de tres puguin muntar, comprovar i explicar el circuit. Indica quin suport oferiries a qui comença.')),
      ],
      guia: ['Anomena les tres tasques.', 'Assigna una tasca diferent a cada persona.', 'Fes dos canvis de torn i comprova que tothom ho ha fet tot.'],
      ampliacio: [repte('Revisa el temps de joc', 'Dos grups tenen el mateix torn de pista, però un ha d’arribar des d’un edifici llunyà i perd part del temps. Proposa com comprovaries la diferència i com canviaries l’acord.')],
    });

  fitxa(drets, 'M056', 'camins-escolars-segurs', 'Un camí escolar que pugui fer tothom',
    'Per anar a l’escola hi ha un camí curt amb un encreuament difícil i un de més llarg amb voreres amples. Quin triaries i amb quins criteris?', {
      descripcio: 'Compara itineraris escolars segons la visibilitat, les cruïlles i l’accessibilitat.',
      curriculum: [['civica', 'auditoria', 'Analitza la mobilitat segura i accessible en un recorregut escolar.']],
      fonts: [['Servei Català de Trànsit · Vianants', 'https://transit.gencat.cat/ca/seguretat_viaria/col-lectius-vulnerables/vianants/']],
      coverFigure: 'dos-camins-a-peu-cap-a-lescola',
      figures: [
        {
          id: 'dos-camins-a-peu-cap-a-lescola', section: 'auditoria', name: "Dos camins a peu cap a l’escola", ratio: 2280 / 1390,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m056/dos-camins-a-peu-cap-a-lescola-pla.png', thumbnail: 'illustracions/m056/miniatures/dos-camins-a-peu-cap-a-lescola-pla.jpg',
              alt: "Barri fictici amb una ruta de 350 m amb vorera estreta i visibilitat reduïda i una de 470 m amb dos passos amb semàfor.",
              caption: "Troba la cruïlla del test de fang i els vehicles que poden tapar la vista. Compara l’amplada de pas i els encreuaments. El plànol representa les distàncies d’exemple de la fitxa.",
              credit: "Esquema didàctic de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m056/dos-camins-a-peu-cap-a-lescola-atles.png', thumbnail: 'illustracions/m056/miniatures/dos-camins-a-peu-cap-a-lescola-atles.jpg',
              alt: "A peu de carrer es veu la cruïlla del test de fang, un pas de vianants i un infant esperant a la vorera. Una furgoneta estacionada interromp la línia de visió del conductor.",
              caption: "Reconeix a la vista el pas, el test de fang i els vehicles estacionats del plànol. On s’interromp la línia de visió?",
              credit: "Reconstrucció fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'des-don-ens-podem-veure', section: 'creuar', name: "Des d’on ens podem veure?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m056/des-don-ens-podem-veure.png', thumbnail: 'illustracions/m056/miniatures/des-don-ens-podem-veure.jpg',
          alt: "Dos alçats idèntics amb una furgoneta, un pas i una persona a la vorera. La línia del punt A topa amb el vehicle. La del punt B arriba a la persona.",
          caption: "Assenyala l’obstacle que interromp la visió. Què queda a la vista quan canvia el punt d’observació? Els dos punts són referències del model.",
          credit: "Esquema didàctic de producció pròpia.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Plànol de dues rutes per comparar l’amplada, els passos i la visibilitat." },
        { id: 'atles', label: 'Atles', description: "Vista de la cruïlla del test de fang per veure què pot tapar la furgoneta." },
      ],
      apartats: [
        apartat('risc', 'Els punts que cal mirar en un plànol',
          'Per comparar recorreguts, fixa’t en els **encreuaments**, la visibilitat, la continuïtat de les voreres i els passos de vianants.',
          'Una cruïlla amb vehicles aparcats molt a prop pot deixar poc espai per veure si en ve un altre. Una vorera estreta pot dificultar el pas d’algú que va en cadira de rodes.'),
        apartat('creuar', 'Creuar amb atenció',
          'Abans de creuar, atura’t en un punt habilitat, mira en totes direccions i comprova que els vehicles s’han aturat o que es pot passar amb seguretat.',
          'Si hi ha semàfor, creua quan el senyal ho permeti i el pas sigui segur. Guarda el mòbil mentre creues. Quan observem un carrer en grup, ho fem des d’un lloc segur de la vorera.'),
        apartat('auditoria', 'Tria un recorregut i justifica’l',
          'Un **camí escolar segur** combina les decisions de qui es desplaça amb un carrer ben dissenyat i accessible.',
          taula(['Ruta', 'Distància', 'Punts que cal valorar'], [
            ['A', '350 m', 'Una cruïlla amb poca visibilitat i un tram de vorera estreta.'],
            ['B', '470 m', 'Dos passos de vianants amb semàfor i voreres amples.'],
          ], 20),
          repte('Dues opcions al plànol', 'Amb les dades de la taula, tria una ruta i explica dos motius. Anota una dada que et faltaria per confirmar la tria.')),
      ],
      guia: ['Busca a la taula la ruta de voreres amples.', 'Marca què ajuda a creuar-hi.', 'Digues un motiu per fer uns metres més.'],
      ampliacio: [repte('Una ruta segura de matí i de tarda?', 'A l’hivern es fa fosc a l’hora de sortida. Tria una dada sobre llum i una sobre trànsit que recolliries en dos moments diferents, sempre des d’un lloc segur.')],
    });

  fitxa(drets, 'M057', 'decidir-que-consumim', 'Abans de comprar, quines opcions tenim?',
    'La cremallera de la motxilla de l’aula s’ha espatllat. En podeu comprar una altra, reparar-la o aprofitar-ne una que ja teniu. Què cal saber per decidir?', {
      descripcio: 'Compara compra, reparació i reutilització segons el cost, la durada i els residus.',
      curriculum: [['ecosocial', 'opcions', 'Argumenta una decisió de consum amb criteris socials, econòmics i ambientals.']],
      fonts: [['Agència Catalana del Consum · Escola del Consum de Catalunya', 'https://consum.gencat.cat/ca/lagencia/escola-del-consum-de-catalunya/docencia/sobre-lescola/']],
      coverFigure: 'tres-vides-per-a-una-mateixa-motxilla',
      figures: [
        {
          id: 'tres-vides-per-a-una-mateixa-motxilla', section: 'opcions', name: "Tres vides per a una mateixa motxilla", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m057/tres-vides-per-a-una-mateixa-motxilla-pla.png', thumbnail: 'illustracions/m057/miniatures/tres-vides-per-a-una-mateixa-motxilla-pla.jpg',
              alt: "Taula amb tres opcions per a una motxilla. Reparar costa 8 €, reutilitzar en costa 0 i comprar-ne una de nova en costa 20. La taula compara disponibilitat i residus.",
              caption: "Les dades de cost i disponibilitat són les de l’exemple de la fitxa. Busca dos criteris per valorar les opcions abans de triar.",
              credit: "Exemple fictici de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m057/tres-vides-per-a-una-mateixa-motxilla-atles.png', thumbnail: 'illustracions/m057/miniatures/tres-vides-per-a-una-mateixa-motxilla-atles.jpg',
              alt: "Primer pla d’una costura que es cus, d’una motxilla usada que canvia de mans i d’una motxilla nova amb la mateixa butxaca.",
              caption: "El racó de la butxaca permet reconèixer el mateix model. La costura descosida és un altre cas de reparació, al costat del cas de la cremallera de la fitxa.",
              credit: "Reconstrucció fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'quina-informacio-hi-ha-darrere-lanunci', section: 'publicitat', name: "Quina informació hi ha darrere l’anunci?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m057/quina-informacio-hi-ha-darrere-lanunci.png', thumbnail: 'illustracions/m057/miniatures/quina-informacio-hi-ha-darrere-lanunci.jpg',
          alt: "Etiqueta fictícia amb el reclam «Feta per durar!» i una capacitat de 18 litres. Al costat, es pregunta si hi ha recanvis per canviar la cremallera.",
          caption: "Troba el reclam i una dada que es pugui mesurar. Què preguntaries per saber si podràs reparar la motxilla?",
          credit: "Exemple fictici de producció pròpia.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Taula per comparar el cost, la disponibilitat i els residus de tres opcions." },
        { id: 'atles', label: 'Atles', description: "Tres primers plans de la mateixa butxaca que mostren reparar, cedir i comprar." },
      ],
      apartats: [
        apartat('necessitat', 'Quina necessitat volem cobrir?',
          'El **consum responsable** comença preguntant què necessitem i què podem aprofitar abans de comprar.',
          'L’anunci pot destacar una oferta o una moda. Per decidir, ajuda saber si el producte encaixa amb l’ús que en farem, quant pot durar i si es podrà reparar.'),
        apartat('opcions', 'Compara opcions amb les mateixes preguntes',
          'A més del **preu**, podem comparar la durada, els materials, les condicions de fabricació i els residus que generarà cada opció.',
          taula(['Opció', 'Cost estimat', 'Què comporta?'], [
            ['Reparar', '8 €', 'Cal esperar dos dies i es conserva la motxilla.'],
            ['Comprar', '20 €', 'Es pot fer servir avui i cal gestionar la motxilla vella.'],
            ['Reutilitzar', '0 €', 'Hi ha una motxilla de recanvi; falta comprovar-ne la mida.'],
          ]),
          repte('Decideix amb dos criteris', 'Si la motxilla es necessita d’aquí a tres dies, quines opcions encaixen? Tria’n una, explica el cost i afegeix un criteri que no sigui el preu.')),
        apartat('publicitat', 'Comprovem les promeses',
          'Quan una etiqueta diu «sostenible» o «durador», pregunta **quina informació** ho acredita.',
          'Una garantia, la disponibilitat de recanvis o una informació verificable sobre el material ajuden a comparar productes. Una paraula atractiva a l’anunci aporta poca informació tota sola.'),
      ],
      guia: ['Tria entre reparar, comprar o aprofitar el recanvi.', 'Comprova el cost i si l’opció arriba a temps.', 'Demana una dada que et falti.'],
      ampliacio: [repte('El cost per ús', 'Una opció costa 20 € i s’estima que durarà 100 usos. Una altra costa 12 € i en duraria 30. Compara el cost per ús i indica quina dada real voldries observar per comprovar les estimacions.')],
    });


  const materia = itinerari('canvis-i-mescles', 'La matèria canvia i es barreja', 'Matèria i energia');
  const propietats = ['OpenStax · Propietats i canvis físics i químics', 'https://openstax.org/books/chemistry-2e/pages/1-3-physical-and-chemical-properties'];
  const mescles = ['OpenStax · Classificació de la matèria', 'https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter'];
  const dissolucions = ['OpenStax · Dissolucions i solubilitat', 'https://openstax.org/books/chemistry-2e/pages/11-3-solubility'];

  fitxa(materia, 'M058', 'canvis-fisics-quimics', 'Quan un canvi forma substàncies noves?',
    'La xocolata es fon quan l’escalfem i s’endureix quan es refreda. Un pa de pessic canvia al forn. Què ha passat en cada cas?', {
      descripcio: 'Compara canvis físics i químics al voltant de la cuina i distingeix observacions i proves.',
      curriculum: [['materia', 'quimics', 'Relaciona els canvis de la matèria amb la formació de substàncies noves.']],
      fonts: [propietats, ["Journal of Chemical Education · Canvis de les proteïnes de la clara amb la cocció","https://doi.org/10.1021/acs.jchemed.6b00319"]],
      coverFigure: 'un-canvi-destat-a-la-cuina',
      figures: [
        {
          id: 'un-canvi-destat-a-la-cuina', section: 'fisics', name: "Un canvi d’estat a la cuina", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m058/un-canvi-destat-a-la-cuina-pla.png', thumbnail: 'illustracions/m058/miniatures/un-canvi-destat-a-la-cuina-pla.jpg',
              alt: "El mateix got amb tres glaçons a l’inici i amb aigua líquida al fons quan s’han fos. Dues marques al got es mantenen al mateix lloc.",
              caption: "Compara el gel i l’aigua líquida amb les dues ratlles de referència. El material és aigua en tots dos moments.",
              credit: "Esquema didàctic de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m058/un-canvi-destat-a-la-cuina-atles.png', thumbnail: 'illustracions/m058/miniatures/un-canvi-destat-a-la-cuina-atles.jpg',
              alt: "Tres vistes del mateix got. Primer hi ha glaçons. Després queda gel dins d’un bassal d’aigua. Al final només es veu aigua líquida.",
              caption: "Fixa’t en les dues ratlles del got i en els cantells del gel. Assenyala quan apareix el líquid i què es veu al final.",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'el-canvi-que-observem-en-un-ou-cuinat', section: 'quimics', name: "El canvi que observem en un ou cuinat", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m058/el-canvi-que-observem-en-un-ou-cuinat-pla.png', thumbnail: 'illustracions/m058/miniatures/el-canvi-que-observem-en-un-ou-cuinat-pla.jpg',
              alt: "Dos perfils d’un ou a la mateixa paella. La clara crua s’estén en capa fina. La clara cuita queda presa i manté un contorn.",
              caption: "En el perfil, la clara crua flueix i la cuita manté la forma. La calor canvia la forma de les proteïnes i fa que s’agrupin. Això ajuda a explicar el canvi de consistència i d’opacitat.",
              credit: "Esquema didàctic de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m058/el-canvi-que-observem-en-un-ou-cuinat-atles.png', thumbnail: 'illustracions/m058/miniatures/el-canvi-que-observem-en-un-ou-cuinat-atles.jpg',
              alt: "El rovell es manté al centre en totes dues vistes. Una marca de tres punts es veu a través de la clara crua. La clara cuita tapa el mateix punt.",
              caption: "El rovell i la vora de la paella et permeten trobar el mateix lloc. Mira la marca a través de la clara crua. Què t’indica que la clara cuita és opaca?",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'observacio-o-prova-dun-canvi', section: 'pistes', name: "Observació o prova d’un canvi?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m058/observacio-o-prova-dun-canvi.png', thumbnail: 'illustracions/m058/miniatures/observacio-o-prova-dun-canvi.jpg',
          alt: "Dues targetes separen què es veu i com s’explica. L’aigua que bull fa bombolles. El pa de pessic té crosta daurada i forats a la molla.",
          caption: "Tria una observació de cada targeta. Proposa una comprovació que ajudi a explicar els forats de la molla o el canvi de color.",
          credit: "Esquema didàctic de producció pròpia.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Talls per comparar els estats de l’aigua i el comportament de la clara." },
        { id: 'atles', label: 'Atles', description: "Seqüències amb el mateix recipient i claus per observar la fusió i l’opacitat." },
      ],
      apartats: [
        apartat('fisics', 'Fondre i barrejar',
          'En un **canvi físic**, les substàncies continuen sent les mateixes, encara que en canviï la forma, l’estat o la distribució.',
          'La xocolata es pot fondre i tornar a solidificar. En preparar xocolata desfeta se solen produir també mescles, per exemple quan distribuïm cacau dins de la llet.'),
        apartat('quimics', 'Transformacions durant la cocció',
          'En un **canvi químic** es formen substàncies diferents de les inicials. En una mateixa preparació hi pot haver més d’un tipus de canvi.',
          'Al forn un impulsor pot alliberar diòxid de carboni, que ajuda a fer pujar el pa de pessic. Quan es fregeix un ou, algunes proteïnes canvien de forma i s’agrupen. Aquest canvi en les proteïnes ajuda a explicar per què la clara es torna opaca i sòlida.',
          'Fabricar sabó a partir de greixos requereix una reacció química, la **saponificació**. En canvi, dissoldre sabó ja fet en aigua reparteix el sabó per la mescla.'),
        apartat('pistes', 'Una pista s’ha d’interpretar',
          'El color, les bombolles o la temperatura ens poden donar **pistes**. Cal saber d’on ve cada canvi per poder explicar-lo.',
          repte('Dues bombolles amb orígens diferents', 'En aigua que bull, les bombolles són sobretot vapor d’aigua. En un pa de pessic, l’impulsor pot formar un gas nou. En quin cas hi ha prova d’una reacció?')),
      ],
      guia: ['Assenyala quin cas continua sent aigua.', 'Busca el nom del gas nou al pa de pessic.', 'Relaciona cada exemple amb un tipus de canvi.'],
      ampliacio: [repte('Què demostra una forma diferent?', 'Trencar una galeta és difícil de desfer i fondre xocolata és fàcil de revertir. Per què la possibilitat de tornar enrere, tota sola, serveix poc per classificar canvis?')],
    });

  fitxa(materia, 'M059', 'mescles-i-components', 'Quan podem distingir els ingredients?',
    'Si remenes aigua amb sorra, pots veure els grans. Si hi dissols sucre, el líquid sembla igual a tot arreu. Què els diferencia?', {
      descripcio: 'Distingeix mescles homogènies i heterogènies i observa què passa quan es deixen reposar.',
      curriculum: [['materia', 'comparacio', 'Classifica mescles a partir de la distribució dels components.']],
      fonts: [mescles],
      coverFigure: 'quan-encara-veiem-els-components',
      figures: [
        {
          id: 'quan-encara-veiem-els-components', section: 'components', name: "Quan encara veiem els components", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m059/quan-encara-veiem-els-components-pla.png', thumbnail: 'illustracions/m059/miniatures/quan-encara-veiem-els-components-pla.jpg',
              alt: "Dos talls amb el mateix nivell. Al primer got hi ha una mescla uniforme d’aigua i sucre. Al segon hi ha grans de sorra al fons i alguns per damunt.",
              caption: "Compara el fons amb la part alta de la mescla. A quin got hi ha regions amb composicions diferents?",
              credit: "Esquema didàctic de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m059/quan-encara-veiem-els-components-atles.png', thumbnail: 'illustracions/m059/miniatures/quan-encara-veiem-els-components-atles.jpg',
              alt: "Dos gots transparents amb la mateixa llum. L’aigua amb sucre dissolt és clara fins al fons. A l’altre got la sorra forma una capa granulosa.",
              caption: "Segueix el nivell i observa el fons de cada got. Què et permet identificar la sorra a ull nu?",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'el-que-canvia-quan-deixem-reposar', section: 'comparacio', name: "El que canvia quan deixem reposar", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m059/el-que-canvia-quan-deixem-reposar.png', thumbnail: 'illustracions/m059/miniatures/el-que-canvia-quan-deixem-reposar.jpg',
          alt: "El mateix got d’aigua i sorra en tres moments. Les marques d’altura es mantenen fixes i els grans s’acumulen progressivament al fons.",
          caption: "Segueix la sorra des que es remena fins que reposa. Els temps són orientatius i depenen, entre altres factors, de la mida dels grans.",
          credit: "Esquema didàctic de producció pròpia.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Talls dels gots per assenyalar les regions i els grans que es poden distingir." },
        { id: 'atles', label: 'Atles', description: "Vista dels mateixos nivells i fons per comparar les mostres a ull nu." },
      ],
      apartats: [
        apartat('components', 'Els components d’una mescla',
          'Una **mescla** conté dues substàncies o més. Podem combinar materials en proporcions diferents.',
          'Amb aigua i sorra es poden preparar mescles amb molta o poca sorra. Si n’agafem de la superfície i del fons, les mostres poden tenir quantitats diferents de sorra.'),
        apartat('comparacio', 'Una fase o diverses fases',
          'En una mescla **homogènia**, els components estan repartits uniformement a l’escala que estudiem. Una mescla **heterogènia** presenta regions de composició diferent.',
          taula(['Exemple', 'Què hi veiem?'], [
            ['Aigua i sucre dissolt', 'Un líquid uniforme sense cristalls al fons.'],
            ['Aigua i sorra', 'Grans sòlids que es poden acumular al fons.'],
            ['Aigua i oli', 'Capes diferents quan la mescla reposa.'],
          ], 34),
          repte('Justifica la classificació', 'Classifica els tres exemples i justifica’ls amb les observacions de la taula.')),
      ],
      guia: ['Busca a la taula el líquid uniforme.', 'Marca els casos on distingim dues parts.', 'Escriu el nom dels dos tipus de mescla.'],
      ampliacio: [repte('L’oli després de remenar', 'Just després de remenar, veus moltes gotetes petites. Després tornen a aparèixer dues capes. Explica com el repòs t’ha ajudat a interpretar la mescla.')],
    });

  fitxa(materia, 'M060', 'dissoldre-diluir-saturar', 'On va a parar la sal quan es dissol?',
    'En un got, la sal deixa de veure’s. En un altre amb la mateixa quantitat d’aigua queda sal al fons. Què pot explicar la diferència?', {
      descripcio: 'Explica què són solut i dissolvent, interpreta una dilució i reconeix una dissolució saturada.',
      curriculum: [['materia', 'saturacio', 'Distingeix dissolució, dilució i saturació en dades senzilles.']],
      fonts: [dissolucions],
      coverFigure: 'on-queda-la-sal',
      figures: [
        {
          id: 'on-queda-la-sal', section: 'dissolucio', name: "On queda la sal?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m060/on-queda-la-sal-pla.png', thumbnail: 'illustracions/m060/miniatures/on-queda-la-sal-pla.jpg',
              alt: "Dos gots al mateix nivell. Els mateixos punts s’acumulen al fons del primer i es reparteixen per l’aigua del segon.",
              caption: "Compara la posició dels punts. Representen la mateixa quantitat de sal en els dos moments. Són símbols del model i permeten imaginar on queda la sal dissolta.",
              credit: "Esquema didàctic de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m060/on-queda-la-sal-atles.png', thumbnail: 'illustracions/m060/miniatures/on-queda-la-sal-atles.jpg',
              alt: "Dos moments del mateix got. Els grans de sal són visibles al fons abans de remenar. Quan s’ha dissolt, el fons és transparent. Dos retalls mostren el mateix lloc.",
              caption: "Compara el mateix tros del fons. Després de dissoldre’s, la sal queda repartida per l’aigua i els grans deixen de veure’s a ull nu. El got és un model d’uns 5 cm de diàmetre a la mida impresa.",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'diluir-o-arribar-al-limit', section: 'saturacio', name: "Diluir o arribar al límit", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m060/diluir-o-arribar-al-limit.png', thumbnail: 'illustracions/m060/miniatures/diluir-o-arribar-al-limit.jpg',
          alt: "A l’esquerra, 4 grams de sal en 100 i en 200 mil·lilitres de dissolució. A la dreta, dos gots a la mateixa temperatura i amb el mateix nivell representat. Al darrer queda sal sòlida al fons.",
          caption: "A la dilució es conserva la quantitat de sal i augmenta el volum de dissolució. A la saturació, la quantitat d’aigua i la temperatura es mantenen. El sobrant continua visible al fons després de remenar i esperar.",
          credit: "Esquema didàctic de producció pròpia.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Model amb punts per seguir la mateixa quantitat de sal abans i després de dissoldre’s." },
        { id: 'atles', label: 'Atles', description: "Dos fons de got amb la mateixa llum per comprovar què es veu a ull nu." },
      ],
      apartats: [
        apartat('dissolucio', 'Solut i dissolvent',
          'En una **dissolució**, el **solut** queda repartit pel **dissolvent**. En aigua amb sal dissolta, la sal és el solut i l’aigua és el dissolvent.',
          'L’aigua dissol moltes substàncies, com la sal i el sucre. Sovint se’n diu «dissolvent universal» per aquesta capacitat. L’oli o la sorra, en canvi, no s’hi dissolen en les condicions habituals.'),
        apartat('estats', 'Dissolucions líquides, sòlides i gasoses',
          'Les **dissolucions** poden ser líquides, sòlides o gasoses, segons l’estat de la mescla.',
          'L’aigua salada és líquida i l’aire sec és una mescla gasosa, formada sobretot per nitrogen i oxigen. Alguns aliatges, com certs tipus de llautó fets amb coure i zinc, són dissolucions sòlides.'),
        apartat('dilucio', 'La mateixa sal en més aigua',
          'Fer una **dilució** és afegir dissolvent. La quantitat de solut es manté i la concentració baixa.',
          'Si hi ha 4 g de sal en 100 mL de dissolució i hi afegeixes aigua fins a 200 mL, continuen havent-hi 4 g de sal. Cada 100 mL de la nova dissolució en contenen 2 g.'),
        apartat('saturacio', 'El límit que es pot dissoldre',
          'Una dissolució és **saturada** quan, en unes condicions determinades, conté la quantitat màxima de solut que es pot dissoldre.',
          'Si queda sal al fons després de remenar i esperar prou, pot haver-se assolit aquest límit. La quantitat que es pot dissoldre depèn del solut, del dissolvent i de la temperatura.',
          repte('Què canviaria?', 'Al got amb sal al fons afegim aigua. Explica per què podria desaparèixer part de la sal visible.')),
      ],
      guia: ['Assenyala el solut i el dissolvent.', 'En l’exemple de la dilució, troba la quantitat de sal abans i després.', 'Explica què mostra la sal al fons després d’haver esperat.'],
      ampliacio: [repte('Compara condicions', 'Amb la mateixa quantitat d’aigua, un grup ha dissolt 15 g d’un solut i un altre 22 g. Quines dues dades necessites abans d’atribuir la diferència a la temperatura?')],
    });

  fitxa(materia, 'M061', 'separar-mescles', 'Una tècnica de separació per a cada mescla',
    'Un grapat conté pedretes, sorra i clips d’acer. Què podríem aprofitar de cada material per separar-los?', {
      descripcio: 'Tria entre garbellar, imantar, filtrar, evaporar, cristal·litzar i destil·lar.',
      curriculum: [['materia', 'triar', 'Tria tècniques de separació segons les propietats dels components.']],
      fonts: [mescles, dissolucions],
      coverFigure: 'que-recuperem-de-laigua-salada',
      figures: [
        {
          id: 'quina-propietat-permet-separar-los', section: 'triar', name: "Quina propietat permet separar-los?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m061/quina-propietat-permet-separar-los.png', thumbnail: 'illustracions/m061/miniatures/quina-propietat-permet-separar-los.jpg',
          alt: "Les pedres queden damunt del tamís i la sorra passa pels forats. Uns clips toquen l’imant. Un filtre reté els grans de la suspensió.",
          caption: "Ressegueix els grans, les pedres i els clips. Quina propietat aprofita cada tècnica?",
          credit: "Esquema didàctic de producció pròpia.",
        },
        {
          id: 'que-recuperem-de-laigua-salada', section: 'recuperar', name: "Què recuperem de l’aigua salada?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m061/que-recuperem-de-laigua-salada-pla.png', thumbnail: 'illustracions/m061/miniatures/que-recuperem-de-laigua-salada-pla.jpg',
              alt: "En l’esquema de cristal·lització, l’aigua s’evapora i els cristalls queden al recipient. En el de destil·lació, el vapor es refreda i es recull aigua en un altre recipient.",
              caption: "Segueix l’aigua a cada esquema. On queda la sal i on es recull l’aigua que s’ha condensat?",
              credit: "Esquema didàctic de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m061/que-recuperem-de-laigua-salada-atles.png', thumbnail: 'illustracions/m061/miniatures/que-recuperem-de-laigua-salada-atles.jpg',
              alt: "Un recipient baix amb cristalls de sal i un vas transparent amb aigua condensada. Cada primer pla identifica el material recuperat.",
              caption: "Fixa’t en els cantells dels cristalls i el nivell del líquid. Quin resultat triaries si el que volguessis recuperar fos l’aigua?",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Esquemes per seguir l’evaporació, la cristal·lització i la condensació." },
        { id: 'atles', label: 'Atles', description: "Dos primers plans per reconèixer els materials recuperats al recipient final." },
      ],
      apartats: [
        apartat('triar', 'Què diferencia els components?',
          'Cada tècnica aprofita una **propietat** dels materials, com la mida de les partícules, el magnetisme o la facilitat d’evaporar-se.',
          taula(['Tècnica', 'Quina propietat aprofita?'], [
            ['Garbellament', 'La mida. Els grans petits travessen els forats del garbell.'],
            ['Imantació', 'L’atracció per l’imant. Els clips d’acer es poden separar de la sorra.'],
            ['Filtració', 'Un filtre adequat reté partícules sòlides en suspensió i deixa passar el líquid.'],
          ], 36)),
        apartat('recuperar', 'Recuperar la sal o recuperar l’aigua',
          'Quan l’aigua s’**evapora**, el solut pot formar cristalls. La **destil·lació** recull el vapor i el refreda perquè torni a ser líquid.',
          'A les salines s’evapora l’aigua i es recull la sal cristal·litzada. En un esquema de destil·lació d’aigua salada, el vapor d’aigua viatja a una zona més freda i es recull com a aigua líquida.',
          repte('Del riu al laboratori', 'Imagina una barreja d’aigua salada amb sorra en suspensió. Proposa un ordre de tècniques per recuperar la sorra i després la sal.')),
      ],
      guia: ['Troba quina tècnica fa servir un imant.', 'Tria la tècnica que reté sorra al filtre.', 'Explica com recuperaries la sal dissolta.'],
      ampliacio: [repte('Què passarà si fem servir un filtre?', 'Dos grups intenten separar la sal de l’aigua. Un fa servir un filtre de paper i l’altre deixa evaporar l’aigua. Prediu on quedarà la sal en cada cas i justifica-ho.')],
    });

  fitxa(materia, 'M062', 'oxidacio-i-fermentacio', 'Quan el ferro es rovella i la massa creix',
    'Una peça de ferro al carrer canvia amb el temps. Una massa de pa creix mentre reposa. Quines pistes ens ajuden a explicar aquests canvis?', {
      descripcio: 'Compara l’oxidació del ferro i la fermentació del pa amb observacions i dades.',
      curriculum: [
        ['materia', 'oxidacio', 'Reconeix l’oxidació i la fermentació com a canvis de la matèria.'],
        ['indagacio', 'comparar', 'Identifica la variable que canvia en una prova comparativa.'],
      ],
      fonts: [propietats, ['OpenStax · Fermentació', 'https://openstax.org/books/biology-2e/pages/7-5-metabolism-without-oxygen']],
      coverFigure: 'el-mateix-clau-en-entorns-diferents',
      figures: [
        {
          id: 'el-mateix-clau-en-entorns-diferents', section: 'oxidacio', name: "El mateix clau en entorns diferents", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m062/el-mateix-clau-en-entorns-diferents-pla.png', thumbnail: 'illustracions/m062/miniatures/el-mateix-clau-en-entorns-diferents-pla.jpg',
              alt: "Dos claus de ferro iguals, en safates iguals. Un és sobre paper sec i l’altre sobre paper humit. Les fletxes assenyalen la superfície del ferro.",
              caption: "La temperatura, el tipus de clau i la durada es mantenen. Quina condició canvia i quin tros del ferro observaries?",
              credit: "Esquema didàctic de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m062/el-mateix-clau-en-entorns-diferents-atles.png', thumbnail: 'illustracions/m062/miniatures/el-mateix-clau-en-entorns-diferents-atles.jpg',
              alt: "Dos claus iguals vistos al cap del mateix temps. El de l’ambient sec té la superfície llisa i el de l’ambient humit presenta zones rugoses.",
              caption: "Assenyala el rovell a partir del relleu irregular. Compara la posició de les taques amb la superfície llisa del clau de l’ambient sec.",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'la-massa-abans-i-despres', section: 'fermentacio', name: "La massa abans i després", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m062/la-massa-abans-i-despres-pla.png', thumbnail: 'illustracions/m062/miniatures/la-massa-abans-i-despres-pla.jpg',
              alt: "Dos talls del mateix bol. La massa arriba més amunt després del repòs. Un requadre amplia les bombolles de gas.",
              caption: "Compara els nivells a partir de les marques fixes. Després mira les bombolles que ocupen espai dins la massa.",
              credit: "Esquema didàctic de producció pròpia.",
            },
            atles: {
              src: 'illustracions/m062/la-massa-abans-i-despres-atles.png', thumbnail: 'illustracions/m062/miniatures/la-massa-abans-i-despres-atles.jpg',
              alt: "El mateix bol vist a la mateixa altura i abans i després del repòs. A la dreta, una reconstrucció ampliada de l’interior mostra cavitats en la massa.",
              caption: "Les ratlles permeten comparar l’altura de la massa en un bol igual. El tall ampliat mostra l’espai ocupat pel gas que queda atrapat a l’interior.",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Models de les condicions dels claus i dels nivells de la massa." },
        { id: 'atles', label: 'Atles', description: "Detalls de la textura del rovell i secció ampliada de l’interior de la massa." },
      ],
      apartats: [
        apartat('oxidacio', 'Com es forma el rovell?',
          'Quan el ferro reacciona amb l’oxigen en presència d’aigua es poden formar substàncies que constitueixen el **rovell**.',
          'Una tanca protegida amb pintura queda menys exposada a l’aigua i l’aire. Si la pintura es desprèn, el ferro queda a l’abast de la humitat.'),
        apartat('fermentacio', 'El gas que infla la massa',
          'En la **fermentació** del pa, els llevats transformen sucres i produeixen, entre altres substàncies, diòxid de carboni.',
          'Les bombolles queden atrapades a la massa, que augmenta de volum. Fermentacions diferents intervenen en altres aliments, com el iogurt.'),
        apartat('comparar', 'Canvia una sola condició',
          'Una comparació és més clara quan **canvia una sola condició** i observem de la mateixa manera.',
          repte('La peça més humida', 'Dues peces iguals, sense pintura, són a la mateixa temperatura. Una és seca i l’altra rep humitat. Prediu on apareixerà abans el rovell i digues què observaries per comprovar-ho.')),
      ],
      guia: ['Assenyala la peça exposada a l’aigua.', 'Busca quin gas fa créixer la massa.', 'Digues quina única condició canvia en la comparació.'],
      ampliacio: [repte('Quan la comparació és confusa', 'Una peça era humida i de ferro. L’altra era seca i d’acer inoxidable. Indica dues diferències que impedeixen atribuir el resultat a una sola causa.')],
    });

  fitxa(materia, 'M063', 'combustio-i-energia', 'Què passa quan crema un combustible?',
    'Una calefacció pot escalfar una aula amb electricitat o amb un combustible. Com es produeix la calor en cada cas?', {
      descripcio: 'Relaciona combustió, energia, productes de la reacció i qualitat de l’aire.',
      curriculum: [
        ['materia', 'reaccio', 'Explica la combustió com a transformació de matèria amb alliberament d’energia.'],
        ['ecosocial', 'aire', 'Relaciona la tria d’una font d’energia amb les emissions i l’aire de l’entorn.'],
      ],
      fonts: [propietats, ['EPA · El fum de la fusta', 'https://www.epa.gov/burnwise/wood-smoke-and-your-health'], ["EPA · Partícules en suspensió","https://www.epa.gov/pm-pollution/particulate-matter-pm-basics"]],
      coverFigure: 'entrades-i-sortides-duna-combustio-quotidiana',
      figures: [
        {
          id: 'entrades-i-sortides-duna-combustio-quotidiana', section: 'reaccio', name: "Entrades i sortides d’una combustió quotidiana", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m063/entrades-i-sortides-duna-combustio-quotidiana.png', thumbnail: 'illustracions/m063/miniatures/entrades-i-sortides-duna-combustio-quotidiana.jpg',
          alt: "Diagrama d’una estufa de llenya. Les fletxes rectes marquen l’entrada de llenya i oxigen i la sortida de diòxid de carboni i vapor d’aigua. Les fletxes ondulades assenyalen la calor cap a l’habitació.",
          caption: "Segueix les fletxes de l’estufa i separa l’entrada i la sortida de matèria de la transferència d’energia.",
          credit: "Esquema didàctic original de Món a mà.",
        },
        {
          id: 'el-mateix-carrer-vist-des-del-punt-de-mesura', section: 'aire', name: "El mateix carrer vist des del punt de mesura", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m063/el-mateix-carrer-vist-des-del-punt-de-mesura-pla.png', thumbnail: 'illustracions/m063/miniatures/el-mateix-carrer-vist-des-del-punt-de-mesura-pla.jpg',
              alt: "Plànol d’un carrer amb els punts A i B a voreres oposades, un banc, uns porticons, un test i una fletxa del vent. En una columna hi ha dues lectures i unes possibles explicacions.",
              caption: "Els punts A i B tenen lectures fictícies de partícules fines preses al mateix moment. Què més voldries observar abans de proposar una causa?",
              credit: "Esquema didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m063/el-mateix-carrer-vist-des-del-punt-de-mesura-atles.png', thumbnail: 'illustracions/m063/miniatures/el-mateix-carrer-vist-des-del-punt-de-mesura-atles.jpg',
              alt: "Vista a peu de carrer amb un aparell de mesura al punt A, al costat d’un banc. A l’altra vorera hi ha un test i uns porticons. Al carrer hi circulen un cotxe i una bicicleta.",
              caption: "Situa el punt A amb l’ajuda del banc i mira què hi ha a l’altra vorera. El valor de partícules fines és fictici.",
              credit: "Reconstrucció visual generada i retolada per a Món a mà.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Situa els dos punts de mesura en un plànol del carrer." },
        { id: 'atles', label: 'Atles', description: "Reconeix les referències del carrer des del punt A." },
      ],
      apartats: [
        apartat('reaccio', 'Combustible, oxigen i energia',
          'En la **combustió**, materials com la fusta o el gas reaccionen amb l’oxigen i alliberen energia, sobretot en forma de calor.',
          'Durant la reacció es formen productes nous. En la combustió completa d’un combustible format per carboni i hidrogen, els productes principals són el diòxid de carboni i l’aigua.'),
        apartat('aire', 'La calor i el que arriba a l’aire',
          'El **fum** pot contenir gasos i partícules. La combustió incompleta pot produir monòxid de carboni, un gas tòxic que no es veu ni es pot olorar.',
          'La fusta i el carbó s’han utilitzat per obtenir calor. Un radiador elèctric transforma electricitat en calor allà on funciona. Per comparar els impactes, també cal saber com s’ha generat l’electricitat.',
          repte('Dues calefaccions', 'Dibuixa dos esquemes, un per a la llenya i un per al radiador elèctric. Marca on es produeix la calor i què has de saber per comparar les emissions.')),
      ],
      guia: ['Assenyala quin sistema crema llenya.', 'Indica on intervé l’oxigen.', 'Localitza el lloc que s’escalfa.'],
      ampliacio: [repte('Mira més enllà de l’aparell', 'La mateixa aula es podria escalfar amb electricitat de dues procedències. Quines dades de cada font caldrien per comparar l’impacte sobre la qualitat de l’aire i el clima?')],
    });


  const reproduccio = itinerari('reproduccio', 'Com continua la vida', 'Éssers vius');
  const reproduccioAnimal = ['OpenStax · Reproducció i desenvolupament dels animals', 'https://openstax.org/books/biology-2e/pages/43-chapter-summary'];
  const anatomia = ['OpenStax · Anatomia de l’aparell reproductor humà', 'https://openstax.org/books/biology-2e/pages/43-3-human-reproductive-anatomy-and-gametogenesis'];

  fitxa(reproduccio, 'M064', 'formes-de-reproduccio', 'De quantes maneres es pot formar un ésser viu?',
    'Un llevat pot fer aparèixer una cèl·lula nova al seu costat. Un ocell es desenvolupa a partir d’un ou fecundat. Què tenen en comú aquests processos?', {
      descripcio: 'Compara reproducció sexual i asexual i diferencia regeneració i formació de descendència.',
      curriculum: [['vida', 'asexual', 'Distingeix formes de reproducció i explica com es forma un individu nou.']],
      fonts: [reproduccioAnimal, ['OpenStax · Reproducció sexual', 'https://openstax.org/books/biology-2e/pages/11-2-sexual-reproduction'], ["OpenStax · Mètodes de reproducció","https://openstax.org/books/biology-2e/pages/43-1-reproduction-methods"]],
      coverFigure: 'reparar-una-part-o-formar-un-organisme',
      figures: [
        {
          id: 'reparar-una-part-o-formar-un-organisme', section: 'fragments', name: "Reparar una part o formar un organisme", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m064/reparar-una-part-o-formar-un-organisme.png', thumbnail: 'illustracions/m064/miniatures/reparar-una-part-o-formar-un-organisme.jpg',
          alt: "A dalt, una sargantana recupera part de la cua i continua sent un individu. A baix, en l’exemple d’alguns cucs plans, de dos fragments en resulten dos individus.",
          caption: "Compara el nombre d’individus al final de les dues seqüències. En quina es forma un altre individu?",
          credit: "Esquema didàctic original de Món a mà.",
        },
        {
          id: 'un-esquema-amb-dos-punts-de-partida', section: 'sexual', name: "Un esquema amb dos punts de partida", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m064/un-esquema-amb-dos-punts-de-partida.png', thumbnail: 'illustracions/m064/miniatures/un-esquema-amb-dos-punts-de-partida.jpg',
          alt: "Dues files amb una mateixa clau de progenitor i descendència. En una fila la descendència parteix d’un sol progenitor. A l’altra, dos gàmetes s’uneixen i formen un zigot.",
          caption: "Segueix les fletxes de cada fila fins a la descendència. La segona fila se centra en la unió de dos gàmetes.",
          credit: "Esquema didàctic original de Món a mà.",
        },
        {
          id: 'una-descendencia-que-comenca-en-un-individu', section: 'asexual', name: "Una descendència que comença en un individu", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m064/una-descendencia-que-comenca-en-un-individu.png', thumbnail: 'illustracions/m064/miniatures/una-descendencia-que-comenca-en-un-individu.jpg',
          alt: "Tres fotogrames mostren un llevat, el brot mentre creix i les dues cèl·lules quan el brot se separa. Una marca identifica la cèl·lula original.",
          caption: "Localitza la cèl·lula inicial als tres dibuixos i compta quantes cèl·lules hi ha al final.",
          credit: "Esquema didàctic original de Món a mà.",
        },
      ],
      apartats: [
        apartat('asexual', 'Un individu produeix descendència',
          'En la **reproducció asexual** no s’uneixen gàmetes. La descendència acostuma a tenir informació genètica molt semblant a la de l’organisme de partida. Se’n pot dir **clon**.',
          'En la **bipartició**, una cèl·lula es divideix en dues. En la **gemmació**, com en molts llevats, creix una gemma que pot separar-se. Alguns fongs es reprodueixen asexualment per **espores**.'),
        apartat('fragments', 'Reparar una part o formar un individu',
          'Hi ha **fragmentació** reproductiva si d’un fragment sorgeix un individu nou. La **regeneració** també pot servir només per reparar una part del cos.',
          'Una sargantana pot regenerar part de la cua. La cua separada no es converteix en una altra sargantana. En alguns cucs plans, segons l’espècie i el fragment, una part separada sí que pot donar un nou individu.'),
        apartat('sexual', 'Dos gàmetes s’uneixen',
          'En la **reproducció sexual**, dos **gàmetes** s’uneixen i formen un **zigot**, la primera cèl·lula del nou organisme.',
          'En els animals, l’òvul i l’espermatozoide són els gàmetes. La combinació de la seva informació genètica contribueix a les diferències entre individus.',
          repte('Quina pista decideix?', 'Compara una gemma de llevat, una cua que torna a créixer i un ou fecundat. Indica si es forma un individu nou i si s’han unit gàmetes.')),
      ],
      guia: ['Cerca què passa als gàmetes en la reproducció sexual.', 'Assenyala quin exemple és una reparació.', 'Escriu el nom del cas en què creix una gemma.'],
      ampliacio: [repte('Tenen el mateix aspecte?', 'Dues plantes procedents del mateix esqueix creixen amb quantitats de llum diferents. Si tenen alçades diferents, és una prova que no són clons? Separa l’efecte de l’entorn i el de la informació genètica.')],
    });

  fitxa(reproduccio, 'M065', 'flors-llavors-i-esqueixos', 'Una planta nova sense llavor i una amb llavor',
    'Un maduixer creix de costat i arrela en un punt nou. Un gira-sol forma llavors. Seguirem els passos que poden donar lloc a cada planta nova.', {
      descripcio: 'Compara esqueixos, estolons i tubercles amb la reproducció sexual de les plantes amb flor.',
      curriculum: [['vida', 'pollinitzacio', 'Diferencia la propagació vegetativa, la pol·linització i la fecundació.']],
      fonts: [['OpenStax · Reproducció de les plantes', 'https://openstax.org/books/biology-2e/pages/32-chapter-summary'], ["Universitat de Minnesota · Tiges, estolons i tubercles","https://open.lib.umn.edu/horticulture/chapter/3-2-shoots/"], ["Universitat de Minnesota · Com creix la maduixera","https://extension.umn.edu/agriculture/specialty-fruit-production/strawberry-farming/how-strawberry-plants-grow"], ["Universitat de Kentucky · Els borrons del tubercle","https://publications.ca.uky.edu/sites/publications.ca.uky.edu/files/ID1.pdf"], ["Oregon State University · Les flors del gira-sol","https://extension.oregonstate.edu/imported-publication/sunflowers"]],
      coverFigure: 'estolo-i-tubercle-de-prop',
      figures: [
        {
          id: 'estolo-i-tubercle-de-prop', section: 'vegetativa', name: "Estoló i tubercle, de prop", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m065/estolo-i-tubercle-de-prop-pla.png', thumbnail: 'illustracions/m065/miniatures/estolo-i-tubercle-de-prop-pla.jpg',
              alt: "Tall esquemàtic del sòl. L’estoló d’una maduixera passa per damunt del sòl fins a una planta nova. Un brot de patatera surt d’un ull del tubercle sota el sòl.",
              caption: "Segueix les dues connexions amb el dit. En quin exemple el punt de partida queda sota terra?",
              credit: "Esquema didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m065/estolo-i-tubercle-de-prop-atles.png', thumbnail: 'illustracions/m065/miniatures/estolo-i-tubercle-de-prop-atles.jpg',
              alt: "Il·lustració botànica amb les arrels visibles. L’estoló uneix dues maduixeres i el brot de la patatera es corba des d’un ull del tubercle fins a l’exterior.",
              caption: "Busca el punt on l’estoló arriba a la planta nova i el lloc exacte on el brot surt del tubercle.",
              credit: "Reconstrucció visual generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'del-pollen-al-fruit', section: 'pollinitzacio', name: "Del pol·len al fruit", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m065/del-pollen-al-fruit.png', thumbnail: 'illustracions/m065/miniatures/del-pollen-al-fruit.jpg',
          alt: "Tres vistes del gira-sol i els seus detalls. El pol·len arriba a l’estigma d’una flor petita, els gàmetes s’uneixen dins l’òvul i, després, el fruit conté una llavor.",
          caption: "El disc del gira-sol té moltes flors petites. Segueix què passa a l’estigma, a l’òvul i finalment al fruit d’una d’aquestes flors.",
          credit: "Esquema didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix l’estoló i el brot amb el dibuix del tall." },
        { id: 'atles', label: 'Atles', description: "Localitza la unió al punt exacte amb una vista botànica de prop." },
      ],
      apartats: [
        apartat('vegetativa', 'Quan una part de la planta arrela',
          'La **reproducció vegetativa** permet obtenir una planta nova a partir d’una part d’una altra planta, sense formar llavors.',
          'Un **esqueix** és un tros de planta que pot arrelar. Un **estoló** és una tija que creix horitzontalment, com al maduixer. Alguns **tubercles**, com les patates, tenen gemmes que poden brotar.'),
        apartat('flor', 'Les parts d’una flor',
          'Els **estams** produeixen pol·len. El **pistil** inclou l’estigma, on pot arribar el pol·len, i l’ovari, on hi ha els òvuls.',
          'Una flor amb estams i pistil sovint s’anomena **hermafrodita**. També hi ha flors que tenen només una d’aquestes estructures.'),
        apartat('pollinitzacio', 'Del pol·len a la llavor',
          'La **pol·linització** és el transport del pol·len fins a l’estigma. Si després s’uneixen els gàmetes, hi ha **fecundació**.',
          'El vent o animals com les abelles poden transportar el pol·len. Després de la fecundació, l’òvul pot convertir-se en llavor i l’ovari contribueix a formar el fruit.',
          repte('Ordena el recorregut', 'Ordena aquestes pistes: formació de la llavor, arribada del pol·len a l’estigma, unió dels gàmetes. Assenyala quin pas pot fer una abella en moure pol·len.')),
      ],
      guia: ['Assenyala d’on surt i on arriba el pol·len.', 'Col·loca la fecundació entre l’arribada del pol·len i la llavor.', 'Posa un exemple de planta nova sense llavor.'],
      ampliacio: [repte('Una flor amb visita', 'Un insecte visita diverses flors, però després algunes no fan llavors. Explica per què la visita, per si sola, no demostra que s’hagi produït fecundació.')],
    });

  fitxa(reproduccio, 'M066', 'fecundacio-animals', 'On s’uneixen els gàmetes dels animals?',
    'En moltes granotes els ous es troben a l’aigua. En una gallina l’ou es pon més endavant. En quin moment s’han unit els gàmetes?', {
      descripcio: 'Distingeix fecundació interna i externa i separa el lloc de fecundació del de desenvolupament.',
      curriculum: [['vida', 'desenvolupament', 'Compara fecundació i desenvolupament embrionari en animals.']],
      fonts: [reproduccioAnimal, ["OpenStax · Fecundació","https://openstax.org/books/biology-2e/pages/43-2-fertilization"], ["Penn State Extension · Reproducció de la gallina","https://extension.psu.edu/hen-reproduction"]],
      coverFigure: 'on-es-troben-els-gametes',
      figures: [
        {
          id: 'on-es-troben-els-gametes', section: 'fecundacio', name: "On es troben els gàmetes?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m066/on-es-troben-els-gametes.png', thumbnail: 'illustracions/m066/miniatures/on-es-troben-els-gametes.jpg',
          alt: "Silueta d’una granota amb el punt d’unió dels gàmetes a l’aigua, fora del cos. En una gallina, el punt és a l’entrada de l’oviducte, dins del cos.",
          caption: "Busca el punt d’unió en relació amb el contorn de cada animal. En quin cas el punt queda dins del cos?",
          credit: "Esquema didàctic original de Món a mà.",
        },
        {
          id: 'dues-preguntes-dos-llocs', section: 'desenvolupament', name: "Dues preguntes, dos llocs", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m066/dues-preguntes-dos-llocs.png', thumbnail: 'illustracions/m066/miniatures/dues-preguntes-dos-llocs.jpg',
          alt: "Quadre amb exemples de moltes granotes, la gallina i el gat. Cada fila separa el lloc de fecundació i el de desenvolupament. La fila de la gallina ressalta el pas del cos a l’ou post.",
          caption: "Llegeix les files d’esquerra a dreta. A la fila de la gallina, compara on es produeix la fecundació i on continua el desenvolupament un cop post l’ou.",
          credit: "Esquema didàctic original de Món a mà.",
        },
      ],
      apartats: [
        apartat('fecundacio', 'Dins o fora del cos',
          'La **fecundació externa** passa fora del cos de l’animal que allibera els òvuls. La **interna** passa dins del cos.',
          'En moltes granotes la fecundació es produeix a l’aigua. En rèptils, ocells i mamífers és interna. En algunes espècies de mamífers, el **zel** és el període del cicle en què la femella és receptiva a l’aparellament.'),
        apartat('desenvolupament', 'On creix l’embrió?',
          'El lloc de **fecundació** i el lloc on es desenvolupa l’**embrió** són dues informacions diferents.',
          taula(['Exemple', 'Fecundació', 'Desenvolupament'], [
            ['Moltes granotes', 'Fora del cos.', 'En ous a l’aigua.'],
            ['Gallina', 'Dins del cos.', 'En un ou que es pon.'],
            ['Gat', 'Dins del cos.', 'Dins l’úter.'],
          ], 30),
          repte('Dos ous, dues històries', 'Observa la taula i explica per què veure un ou fora del cos no et diu on es va produir la fecundació.')),
      ],
      guia: ['Troba la fila de la gallina.', 'Llegeix primer on s’uneixen els gàmetes.', 'Llegeix després on creix l’embrió.'],
      ampliacio: [repte('Què cal observar?', 'En una espècie marina es troben ous fora del cos. Escriu dues observacions diferents que permetrien decidir on s’han unit els gàmetes.')],
    });

  fitxa(reproduccio, 'M067', 'pubertat-i-menstruacio', 'Un cos que canvia durant la pubertat',
    'Els canvis de la pubertat no comencen el mateix dia per a tothom. Conèixer el cos ajuda a posar nom als canvis i a preguntar amb confiança.', {
      descripcio: 'Identifica òrgans reproductors, canvis de pubertat i la funció de la menstruació.',
      curriculum: [['vida', 'cicle', 'Explica canvis de la pubertat, anatomia reproductora i menstruació amb vocabulari de salut.']],
      fonts: [anatomia, ["OpenStax · Control hormonal de la reproducció humana","https://openstax.org/books/biology-2e/pages/43-4-hormonal-control-of-human-reproduction"], ["Canal Salut · Cicle i menstruació","https://canalsalut.gencat.cat/ca/salut-a-z/m/medicaments-farmacia/tractaments/millorar-curar/dolor-menstrual/index.html"]],
      coverFigure: 'els-canvis-no-segueixen-el-mateix-ritme',
      figures: [
        {
          id: 'els-canvis-no-segueixen-el-mateix-ritme', section: 'canvis', name: "Els canvis no segueixen el mateix ritme", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m067/els-canvis-no-segueixen-el-mateix-ritme.png', thumbnail: 'illustracions/m067/miniatures/els-canvis-no-segueixen-el-mateix-ritme.jpg',
          alt: "Roda oberta amb quatre escenes quotidianes. Dues mostren canvis del cos, com l’alçada, la veu i la pell. Les altres mostren emocions diverses i la possibilitat de parlar-ne.",
          caption: "Observa les situacions de la roda. Cada persona pot notar canvis en moments i a ritmes diferents.",
          credit: "Esquema didàctic original de Món a mà.",
        },
        {
          id: 'orientar-se-en-dos-esquemes-anatomics', section: 'organs', name: "Orientar-se en dos esquemes anatòmics", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m067/orientar-se-en-dos-esquemes-anatomics.png', thumbnail: 'illustracions/m067/miniatures/orientar-se-en-dos-esquemes-anatomics.jpg',
          alt: "Vista frontal dels ovaris, les trompes uterines, l’úter, la vagina i la vulva. Vista lateral, amb el davant a l’esquerra, del testicle, el conducte deferent, la pròstata, el penis i l’escrot, amb la bufeta com a referència.",
          caption: "Localitza els òrgans seguint les guies. La bufeta ajuda a orientar la vista de costat. Formes i proporcions simplificades.",
          credit: "Esquema didàctic original de Món a mà.",
        },
        {
          id: 'una-sequencia-que-es-repeteix-amb-ritmes-diferents', section: 'cicle', name: "Una seqüència que es repeteix amb ritmes diferents", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m067/una-sequencia-que-es-repeteix-amb-ritmes-diferents.png', thumbnail: 'illustracions/m067/miniatures/una-sequencia-que-es-repeteix-amb-ritmes-diferents.jpg',
          alt: "Quatre fites del cicle menstrual unides en cercle. A sota, una franja explica la menstruació i compara dos intervals ficticis de 29 i 34 dies.",
          caption: "Ressegueix les quatre fites des de l’inici de la menstruació. Els dos intervals són exemples ficticis i el dibuix és esquemàtic.",
          credit: "Esquema didàctic original de Món a mà.",
        },
      ],
      apartats: [
        apartat('canvis', 'Els canvis tenen ritmes diferents',
          'La **pubertat** és una etapa en què les hormones desencadenen canvis físics i maduren els òrgans reproductors.',
          'Poden canviar l’alçada, el pèl, la pell o la veu. Pot començar el desenvolupament dels pits, la menstruació o la producció d’espermatozoides, segons l’anatomia. Els ritmes varien i podem preguntar a un professional de salut si alguna cosa ens preocupa.'),
        apartat('organs', 'Posar nom als òrgans genitals',
          'Els **testicles** produeixen espermatozoides. Els **ovaris** contenen òvuls i poden alliberar-ne quan es produeix l’ovulació.',
          'El penis i l’escrot són parts externes de l’aparell reproductor masculí. La **vulva** és el conjunt de genitals externs femenins. La **vagina** és un conducte intern i l’**úter** és l’òrgan on es pot desenvolupar un embaràs. Les trompes uterines comuniquen l’úter amb la zona dels ovaris.'),
        apartat('cicle', 'Què passa durant la menstruació?',
          'En la **menstruació**, una part del revestiment intern de l’úter es desprèn i surt per la vagina amb sang.',
          'Al llarg del cicle, el revestiment de l’úter canvia. Quan no hi ha embaràs, pot produir-se una nova menstruació. La durada dels cicles varia i és habitual que siguin irregulars al principi.',
          repte('Explica-ho amb els noms', 'Dibuixa tres etiquetes, «ovari», «úter» i «vagina». Escriu quina s’associa amb l’ovulació, on canvia el revestiment i per quin conducte surt el flux menstrual.')),
      ],
      guia: ['Relaciona «ovari» amb «òvul».', 'Troba l’òrgan on es desprèn el revestiment.', 'Marca per on surt el flux menstrual.'],
      ampliacio: [repte('Calendari amb variació', 'En un cas fictici passen 29 dies entre dos inicis de menstruació i 34 entre els següents. Explica per què una data calculada amb un únic interval és una estimació. No cal fer servir dates personals.')],
    });

  fitxa(reproduccio, 'M068', 'embaras-i-cura-mutua', 'De la fecundació al naixement i la cura mútua',
    'En un esquema humà, la fecundació i l’embaràs tenen lloc en espais diferents. També hi ha preguntes sobre sexualitat que tenen a veure amb els afectes i els límits.', {
      descripcio: 'Ordena els primers passos de l’embaràs i practica la comunicació i el respecte dels límits.',
      curriculum: [['vida', 'limits', 'Relaciona l’anatomia reproductora i l’embaràs amb l’educació afectivosexual.']],
      fonts: [
        ['OpenStax · Fecundació i desenvolupament embrionari inicial', 'https://openstax.org/books/biology-2e/pages/43-6-fertilization-and-early-embryonic-development'],
        ['Canal Salut · Relacions personals i benestar', 'https://canalsalut.gencat.cat/ca/vida-saludable/salut-mental/consells-tenir-cura/cuidar-relacions-personals/'],
      ],
      coverFigure: 'de-la-primera-unio-a-la-implantacio',
      figures: [
        {
          id: 'de-la-primera-unio-a-la-implantacio', section: 'inici', name: "De la primera unió a la implantació", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m068/de-la-primera-unio-a-la-implantacio.png', thumbnail: 'illustracions/m068/miniatures/de-la-primera-unio-a-la-implantacio.jpg',
          alt: "Tres vinyetes amb el mateix dibuix de l’úter i les trompes. Un punt marca la fecundació a la trompa, un segon mostra les primeres divisions durant el desplaçament i un tercer marca la implantació al revestiment de l’úter. Cada detall està ampliat.",
          caption: "Assenyala la trompa al primer pas i el revestiment de l’úter a l’últim. En quin lloc comença cada procés?",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'com-situem-placenta-cordo-i-fetus', section: 'embaras', name: "Com situem placenta, cordó i fetus?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m068/com-situem-placenta-cordo-i-fetus.png', thumbnail: 'illustracions/m068/miniatures/com-situem-placenta-cordo-i-fetus.jpg',
          alt: "Tall simplificat de l’úter en l’embaràs. La placenta se situa sobre una part de la paret interna, i el cordó umbilical va de la placenta fins a l’abdomen del fetus.",
          caption: "Ressegueix el cordó amb el dit i explica què connecta. La posició de la placenta és un exemple.",
          credit: "Dibuix esquemàtic original a partir de referències d’OpenStax i de University Hospitals Sussex NHS.",
        },
        {
          id: 'preguntar-escoltar-i-respectar', section: 'limits', name: "Preguntar, escoltar i respectar", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m068/preguntar-escoltar-i-respectar-pla.png', thumbnail: 'illustracions/m068/miniatures/preguntar-escoltar-i-respectar-pla.jpg',
              alt: "Tres vinyetes. Una persona pregunta si pot fer una abraçada, l’altra prefereix saludar amb la mà i acaben saludant-se a distància.",
              caption: "Identifica la frase que expressa el límit i la resposta que el respecta.",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m068/preguntar-escoltar-i-respectar-atles.png', thumbnail: 'illustracions/m068/miniatures/preguntar-escoltar-i-respectar-atles.jpg',
              alt: "Dos plans a l’alçada de dues persones al pati. A la primera vista parlen mantenint distància. A la segona, totes dues saluden amb la mà.",
              caption: "Observa com es col·loquen i se saluden. Quina frase podria acompanyar el gest de cadascú?",
              credit: "Escena fictícia generada i retolada per a Món a mà.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix els passos de la conversa en tres vinyetes." },
        { id: 'atles', label: 'Atles', description: "Observa els gestos i l’espai entre les persones des del pati." },
      ],
      apartats: [
        apartat('inici', 'Fecundació i implantació',
          'En humans, la fecundació sol produir-se en una **trompa uterina**. Després de les primeres divisions cel·lulars, l’embrió pot implantar-se a l’**úter**.',
          'La **implantació** és l’adhesió de l’embrió al revestiment de l’úter. En l’esquema, situa primer la fecundació i després el desplaçament i la implantació.'),
        apartat('embaras', 'El desenvolupament durant l’embaràs',
          'Durant l’**embaràs** l’embrió es desenvolupa a l’úter i, més endavant, s’anomena **fetus**.',
          'La placenta permet intercanviar oxigen, nutrients i residus entre l’organisme gestant i el fetus, que s’hi connecta pel cordó umbilical. Amb el part té lloc el naixement.'),
        apartat('limits', 'Parlar i respectar els límits',
          'La sexualitat també té a veure amb el cos, els afectes i la comunicació. El **consentiment** és un acord lliure que es pot retirar en qualsevol moment.',
          'Podem preguntar, escoltar, dir que no i canviar d’opinió. Si algú ens pressiona o ens fa sentir insegurs, podem acudir a una persona adulta de confiança.',
          repte('Pregunta i escolta', 'En un cas inventat, algú demana una abraçada i l’altra persona prefereix saludar amb la mà. Escriu una resposta que respecti el límit.')),
      ],
      guia: ['Ordena «fecundació», «implantació» i «naixement».', 'Assenyala on creix l’embrió.', 'Escriu què diries per respectar un «no».'],
      ampliacio: [repte('I si algú canvia d’opinió?', 'En un joc, algú accepta fer-se una foto i després demana que no es comparteixi. Explica quina decisió cal respectar ara i com hi pots respondre.')],
    });


  const benestar = itinerari('benestar-i-convivencia', 'Benestar i convivència', 'Salut i benestar');
  const relacions = ['Canal Salut · Cuidar les relacions personals', 'https://canalsalut.gencat.cat/ca/vida-saludable/salut-mental/consells-tenir-cura/cuidar-relacions-personals/'];
  const infancia = ['Canal Salut · Infància i adolescència', 'https://canalsalut.gencat.cat/ca/vida-saludable/etapes-de-la-vida/infants-adolescencia/index.html'];

  fitxa(benestar, 'M069', 'emocions-i-autoestima', 'Dies bons, dies difícils i eines per cuidar-nos',
    'S’ha ajornat una sortida que esperàveu. Algú fa una broma i algú altre es posa trist. Totes dues reaccions poden tenir sentit.', {
      descripcio: 'Parla de felicitat, emocions i autoestima a partir d’una situació compartida.',
      curriculum: [['vida', 'respostes', 'Identifica emocions i proposa respostes que cuiden el benestar.']],
      fonts: [infancia, relacions],
      coverFigure: 'una-situacio-diverses-maneres-de-veure-la',
      figures: [
        {
          id: 'allo-que-ajuda-en-moments-diferents', section: 'felicitat', name: "Allò que ajuda en moments diferents", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m069/allo-que-ajuda-en-moments-diferents.png', thumbnail: 'illustracions/m069/miniatures/allo-que-ajuda-en-moments-diferents.jpg',
          alt: "Les mateixes tres persones al pati. A la primera vinyeta juguen amb una pilota i un cèrcol. A la segona comparteixen una estona tranquil·la al banc. Cadascuna deixa lloc per anotar un detall.",
          caption: "Anota una acció que podria ajudar el grup en cada moment. Seria la mateixa per a tothom?",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'una-situacio-diverses-maneres-de-veure-la', section: 'autoestima', name: "Una situació, diverses maneres de veure-la", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m069/una-situacio-diverses-maneres-de-veure-la-pla.png', thumbnail: 'illustracions/m069/miniatures/una-situacio-diverses-maneres-de-veure-la-pla.jpg',
              alt: "En una taula hi ha un paper a mig plegar, un full amb els passos i un llapis. Dues bafarades proposen què es podria pensar i un requadre espera una tercera idea.",
              caption: "Tria o escriu un pensament possible davant la tasca. En què es fixa cadascuna de les propostes?",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m069/una-situacio-diverses-maneres-de-veure-la-atles.png', thumbnail: 'illustracions/m069/miniatures/una-situacio-diverses-maneres-de-veure-la-atles.jpg',
              alt: "Dues vistes de la mateixa taula i dues persones. En una vista queda més a prop el paper blau a mig plegar. A l’altra es veuen de prop els dibuixos dels passos.",
              caption: "Compara què es veu més de prop des de cada lloc. Proposa què podria cridar l’atenció de cada persona.",
              credit: "Escena fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'dues-accions-de-cura-en-un-dia-dificil', section: 'respostes', name: "Dues accions de cura en un dia difícil", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m069/dues-accions-de-cura-en-un-dia-dificil.png', thumbnail: 'illustracions/m069/miniatures/dues-accions-de-cura-en-un-dia-dificil.jpg',
          alt: "Tres vinyetes al mateix pati, amb una motxilla sobre el banc. Després d’ajornar una sortida, el grup es planteja fer una pausa, parlar o buscar la tutora.",
          caption: "Tria dues propostes que podrien ajudar davant del malestar. Explica en quin moment tindria sentit cadascuna.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara dos pensaments possibles i proposa’n un altre." },
        { id: 'atles', label: 'Atles', description: "Mira la mateixa taula des dels dos costats." },
      ],
      apartats: [
        apartat('felicitat', 'La sort i les condicions per estar bé',
          'El **benestar** depèn de diversos factors, com el descans, la seguretat i les relacions. També hi ha coses que passen per atzar o que escapen a les nostres decisions.',
          'Una activitat pot alegrar-nos i, alhora, podem estar preocupats per una altra cosa. Posar nom al que sentim ajuda a explicar què necessitem.'),
        apartat('autoestima', 'Valorar-nos mentre aprenem',
          'L’**autoestima** és com ens valorem. Ens podem tractar amb respecte també quan alguna cosa ens surt malament.',
          '«Aquesta vegada m’he perdut en les instruccions. Puc demanar que m’expliquin el primer pas» és una manera de pensar que reconeix la dificultat i obre una opció realista.'),
        apartat('respostes', 'Respectar com se sent l’altra persona',
          'El **bon humor** compartit pot alleugerir una situació. Podem mirar si l’altra persona el rep bé i donar-li espai si necessita temps.',
          repte('Dues respostes possibles', 'Algú està decebut perquè s’ha ajornat la sortida. Escriu una frase que reconegui com se sent i una proposta que pugui acceptar o rebutjar.')),
      ],
      guia: ['Posa nom a una emoció del cas.', 'Completa «Entenc que…».', 'Ofereix una ajuda concreta.'],
      ampliacio: [repte('Què podem canviar?', 'Dibuixa dues columnes per separar allò que la classe pot decidir sobre la sortida i allò que depèn de fora. Suggereix un pas realista per a una de les decisions de la classe.')],
    });

  fitxa(benestar, 'M070', 'estrategies-per-aprendre', 'Moltes maneres de practicar una habilitat',
    'Per explicar una descoberta, algú prepara un esquema i algú altre prova d’explicar-la amb les seves paraules. Es poden combinar totes dues idees.', {
      descripcio: 'Valora habilitats diverses i prova estratègies d’aprenentatge segons la tasca.',
      curriculum: [['vida', 'practica', 'Relaciona l’aprenentatge, la confiança i la possibilitat de demanar suport.']],
      fonts: [['IES · Estudi sobre practicar la recuperació de coneixements', 'https://ies.ed.gov/ncee/WWC/Study/67306']],
      coverFigure: 'una-mateixa-tasca-feines-complementaries',
      figures: [
        {
          id: 'una-mateixa-tasca-feines-complementaries', section: 'habilitats', name: "Una mateixa tasca, feines complementàries", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m070/una-mateixa-tasca-feines-complementaries-pla.png', thumbnail: 'illustracions/m070/miniatures/una-mateixa-tasca-feines-complementaries-pla.jpg',
              alt: "Un mapa escolar va d’una porta a un mirador per un pont. Al voltant hi ha quatre targetes que expliquen què aporta ordenar, explicar, provar i escoltar.",
              caption: "Busca com es nota cada aportació al resultat del grup. Què faria falta si una de les feines quedés per fer?",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m070/una-mateixa-tasca-feines-complementaries-atles.png', thumbnail: 'illustracions/m070/miniatures/una-mateixa-tasca-feines-complementaries-atles.jpg',
              alt: "Vista zenital d’una taula amb un plànol i quatre aportacions: ordenar targetes, assenyalar el traçat, moure una fitxa i preparar-se per anotar.",
              caption: "Mira què fan les mans i què tenen al davant. Relaciona cada acció amb una feina que ajuda a resoldre el repte.",
              credit: "Escena fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'fer-una-prova-revisar-la-i-tornar-hi', section: 'practica', name: "Fer una prova, revisar-la i tornar-hi", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m070/fer-una-prova-revisar-la-i-tornar-hi.png', thumbnail: 'illustracions/m070/miniatures/fer-una-prova-revisar-la-i-tornar-hi.jpg',
          alt: "Tres vinyetes amb el mateix criteri, recordar l’aigua i la sal en una dissolució. Al primer intent només s’escriu aigua. Es comprova amb la fitxa i al segon intent s’escriuen les dues parts.",
          caption: "Compara què s’ha escrit a la primera i a la segona prova. Anota quin canvi ha fet possible trobar les dues parts.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Relaciona les quatre feines amb un resultat al plànol." },
        { id: 'atles', label: 'Atles', description: "Reconeix cada aportació per les mans i els materials." },
      ],
      apartats: [
        apartat('habilitats', 'Les habilitats es desenvolupen',
          'Podem desenvolupar **habilitats** diferents, com comunicar, orientar-nos o organitzar feina. La pràctica, l’ajuda i les oportunitats hi influeixen.',
          'Una persona pot fer un bon esquema de mapes i demanar suport per entendre una taula. Reduir les capacitats d’algú a una etiqueta deixa de banda tot el que encara pot aprendre.'),
        apartat('practica', 'Comprova què pots explicar',
          'Una manera de revisar què has après és **recordar i explicar** sense mirar i, després, comprovar quines parts cal repassar.',
          'Pots provar de llistar de memòria els components d’una dissolució, comparar la resposta amb la fitxa i afegir-hi un exemple propi. Saber què ja entens pot fer que t’atreveixis a provar una tasca nova.',
          repte('Tres minuts per comprovar-ho', 'Tria dos conceptes que ja hagis treballat. Explica’ls sense mirar, obre la fitxa i corregeix una cosa amb les teves paraules.')),
      ],
      guia: ['Escull una paraula que hagis après.', 'Explica-la a una parella.', 'Rellegeix la definició i completa el que et falti.'],
      ampliacio: [repte('Decideix segons la tasca', 'Per preparar una explicació d’un itinerari, compara què et permet comprovar un plànol i què et permet comprovar explicar el recorregut de memòria.')],
    });

  fitxa(benestar, 'M071', 'cos-imatge-i-alimentacio', 'Cuidar el cos i demanar ajuda quan cal',
    'Una publicació assegura que tots els cossos haurien de tenir la mateixa forma. Què passaria si a classe jutgéssim la salut de les persones amb aquest únic criteri?', {
      descripcio: 'Treballa la diversitat corporal, els hàbits de cura i l’ajuda davant dels trastorns alimentaris.',
      curriculum: [['vida', 'ajuda', 'Relaciona imatge corporal, hàbits saludables i xarxa de suport.']],
      fonts: [
        infancia,
        ['Canal Salut · Trastorns de la conducta alimentària', 'https://canalsalut.gencat.cat/ca/salut-a-z/t/trastorns-conducta-alimentaria/'],
      ],
      coverFigure: 'cossos-diversos-a-la-mateixa-activitat',
      figures: [
        {
          id: 'cossos-diversos-a-la-mateixa-activitat', section: 'cura', name: "Cossos diversos a la mateixa activitat", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m071/cossos-diversos-a-la-mateixa-activitat-pla.png', thumbnail: 'illustracions/m071/miniatures/cossos-diversos-a-la-mateixa-activitat-pla.jpg',
              alt: "Dibuix d’un pati amb un cèrcol per encertar amb saquets des d’una cadira o dempeus. Al costat hi ha un banc de descans i un berenar amb pa i fruita.",
              caption: "Situa les dues maneres de jugar i troba els elements que permeten fer una pausa i berenar.",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m071/cossos-diversos-a-la-mateixa-activitat-atles.png', thumbnail: 'illustracions/m071/miniatures/cossos-diversos-a-la-mateixa-activitat-atles.jpg',
              alt: "Escena a peu de pati. Una persona llança un saquet des de la seva cadira de rodes i una altra espera el torn dreta. Al banc hi ha dues persones descansant amb un berenar.",
              caption: "Observa què facilita la participació i el descans al mateix lloc. Què podríem adaptar en un joc del nostre pati?",
              credit: "Escena fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'un-cami-per-demanar-suport', section: 'ajuda', name: "Un camí per demanar suport", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m071/un-cami-per-demanar-suport.png', thumbnail: 'illustracions/m071/miniatures/un-cami-per-demanar-suport.jpg',
          alt: "Tres passos en un centre escolar. Una persona identifica el malestar pels comentaris que rep, tria un tutor de confiança i li explica què la preocupa.",
          caption: "Busca quina frase inicia la conversa. Qui podria ser una persona adulta de confiança en un altre cas?",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix les accions en un pati amb joc, pausa i berenar." },
        { id: 'atles', label: 'Atles', description: "Mira el joc i l’espai de descans des de l’interior del pati." },
      ],
      apartats: [
        apartat('cura', 'Els cossos es desenvolupen de maneres diferents',
          'El **benestar físic** inclou menjar de manera variada i suficient, descansar i trobar maneres de moure’ns que ens agradin.',
          'L’aspecte del cos, per si sol, aporta poca informació sobre la salut. Podem respectar els cossos de tothom i evitar comentaris sobre el pes o sobre què menja una altra persona.'),
        apartat('ajuda', 'A qui podem recórrer?',
          'L’**anorèxia** i la **bulímia** són trastorns de la conducta alimentària. Poden afectar persones de cossos diversos i requereixen suport professional.',
          'En l’anorèxia hi pot haver una restricció persistent del menjar i una por intensa a guanyar pes. La bulímia es caracteritza per episodis repetits de pèrdua de control amb el menjar i intents de compensar-los. Els professionals de salut valoren el conjunt de símptomes.',
          'Si el menjar o el cos provoquen patiment a algú, podem escoltar-lo amb respecte i parlar amb una persona adulta de confiança. Els professionals de salut poden valorar quina ajuda necessita.',
          repte('Una resposta que acompanya', 'En un cas fictici, algú rep comentaris repetits sobre el seu cos. Escriu què li podries dir en privat i a quina persona adulta del centre podríeu acudir.')),
      ],
      guia: ['Escriu una frase amable que no parli del pes.', 'Pensa una persona adulta de confiança.', 'Completa «Et puc acompanyar a…».'],
      ampliacio: [repte('Canvia el missatge', 'Transforma un anunci fictici que associa una sola forma de cos amb estar bé. Fes una proposta que mostri diversitat corporal i una acció de cura quotidiana.')],
    });

  fitxa(benestar, 'M072', 'tabac-alcohol-i-decisions', 'Com respondre a la pressió per consumir',
    'En una escena inventada, algú ofereix alcohol o un vapejador dient que ho fa tothom. Què sabem sobre el risc i quines sortides tenim?', {
      descripcio: 'Reconeix riscos del tabac, la nicotina i l’alcohol i practica respostes davant la pressió.',
      curriculum: [['vida', 'pressio', 'Analitza riscos per a la salut i practica formes de demanar suport.']],
      fonts: [['Canal Salut · Efectes i riscos del consum de drogues', 'https://canalsalut.gencat.cat/ca/salut-a-z/d/drogues-addiccions-comportamentals/efectes-riscos/']],
      coverFigure: 'una-resposta-clara-davant-la-pressio',
      figures: [
        {
          id: 'respirar-en-un-espai-compartit', section: 'tabac', name: "Respirar en un espai compartit", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m072/respirar-en-un-espai-compartit.png', thumbnail: 'illustracions/m072/miniatures/respirar-en-un-espai-compartit.jpg',
          alt: "Dues escenes amb un origen de fum i camins discontinus. En un espai tancat el traç queda entre les parets. A l’exterior el vent en fa variar el recorregut i pot portar-ne cap a altres persones.",
          caption: "Assenyala qui comparteix l’aire en cada escena. El dibuix mostra recorreguts possibles amb concentracions desconegudes.",
          credit: "Esquema original basat en el material de prevenció de Canal Salut.",
        },
        {
          id: 'un-malentes-sobre-lalcohol', section: 'alcohol', name: "Un malentès sobre l’alcohol", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m072/un-malentes-sobre-lalcohol.png', thumbnail: 'illustracions/m072/miniatures/un-malentes-sobre-lalcohol.jpg',
          alt: "Dues targetes. La primera mostra el comentari fictici que una beguda que sembla un refresc és inofensiva. La segona indica que l’alcohol pot dificultar la coordinació i alentir la reacció.",
          caption: "Quina frase podria posar a prova el grup amb una font sanitària? Relaciona el contingut de la beguda amb la informació sobre els efectes.",
          credit: "Dibuix original. Informació sanitària de Canal Salut.",
        },
        {
          id: 'una-resposta-clara-davant-la-pressio', section: 'pressio', name: "Una resposta clara davant la pressió", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m072/una-resposta-clara-davant-la-pressio-pla.png', thumbnail: 'illustracions/m072/miniatures/una-resposta-clara-davant-la-pressio-pla.jpg',
              alt: "Tres vinyetes amb una invitació a provar un vapejador, un «No, gràcies» i la proposta d’anar cap a dins amb una altra persona.",
              caption: "Assenyala la resposta breu i la proposta per apartar-se amb algú. A quina persona adulta es podria acudir si calgués?",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m072/una-resposta-clara-davant-la-pressio-atles.png', thumbnail: 'illustracions/m072/miniatures/una-resposta-clara-davant-la-pressio-atles.jpg',
              alt: "Tres persones en un porxo al costat d’una entrada. Una estén la mà per parlar, una altra es gira cap a l’entrada i la tercera fa espai per acompanyar-la.",
              caption: "Busca un gest que permeti expressar la decisió i el lloc per on es poden apartar. Imagina una frase per a aquest moment.",
              credit: "Escena fictícia generada i retolada per a Món a mà.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Llegeix una invitació, una resposta curta i una sortida amb suport." },
        { id: 'atles', label: 'Atles', description: "Identifica els gestos i l’espai que permeten apartar-se o anar en companyia." },
      ],
      apartats: [
        apartat('tabac', 'El tabac, els vapejadors i la nicotina',
          'El fum del **tabac** perjudica la salut. La **nicotina** és una substància que pot crear dependència i pot ser present en els vapejadors.',
          'El fum també afecta les persones que el respiren de prop. L’aerosol d’un vapejador pot contenir substàncies nocives. Un sabor dolç diu poc sobre els riscos.'),
        apartat('alcohol', 'Què pot canviar amb l’alcohol?',
          'L’**alcohol** afecta el cervell i pot dificultar la coordinació, el judici i el temps de reacció. Evitar-ne el consum protegeix la salut dels infants i adolescents.',
          'Una beguda alcohòlica pot semblar un refresc si l’envàs és vistós. La manera de presentar-la i els efectes sobre el cos són qüestions diferents.'),
        apartat('pressio', 'Una resposta clara i un pla',
          'Davant la pressió del grup, podem **rebutjar** el que ens ofereixen, canviar d’espai i demanar ajuda.',
          repte('Tres frases útils', 'Escriu un «no» breu, una proposta alternativa per fer en grup i una frase per demanar ajuda a una persona adulta si la pressió continua.')),
      ],
      guia: ['Escull què diries primer.', 'Pensa on et podries apartar.', 'Tria a qui demanaries ajuda.'],
      ampliacio: [repte('Analitza el reclam', '«Ho fa tothom» és una afirmació que requereix proves. Explica com pot influir aquesta frase i per què una dada de popularitat tampoc demostraria que el consum és segur.')],
    });

  fitxa(benestar, 'M073', 'assertivitat-i-empatia', 'Dir què necessitem i escoltar què necessita l’altre',
    'Una parella discuteix perquè tots dos volen començar la mateixa tasca. Un abaixa el cap i l’altre parla cada vegada més fort. Com poden reprendre la conversa?', {
      descripcio: 'Practica assertivitat, empatia, lectura dels gestos i estratègies per refer-se.',
      curriculum: [
        ['vida', 'suport', 'Identifica formes de regular el malestar i buscar ajuda.'],
        ['civica', 'acord', 'Aplica l’escolta i el diàleg a un desacord quotidià.'],
      ],
      fonts: [relacions],
      coverFigure: 'un-mateix-gest-pot-tenir-lectures-diferents',
      figures: [
        {
          id: 'un-mateix-gest-pot-tenir-lectures-diferents', section: 'gestos', name: "Un mateix gest pot tenir lectures diferents", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m073/un-mateix-gest-pot-tenir-lectures-diferents-pla.png', thumbnail: 'illustracions/m073/miniatures/un-mateix-gest-pot-tenir-lectures-diferents-pla.jpg',
              alt: "Dues vinyetes amb la mateixa postura davant d’una llibreta. En una arriba un full de feina i a l’altra es recull el material. Sota les vinyetes hi ha una bafarada buida.",
              caption: "Imagina una pregunta respectuosa que serveixi en les dues situacions. Escriu-la a la bafarada.",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m073/un-mateix-gest-pot-tenir-lectures-diferents-atles.png', thumbnail: 'illustracions/m073/miniatures/un-mateix-gest-pot-tenir-lectures-diferents-atles.jpg',
              alt: "Dos plans pròxims d’una alumna amb el cap inclinat i les mans prop de la llibreta. A l’esquerra, algú porta un full de feina. A la dreta, apila els papers i ha desat el llapis.",
              caption: "Compara les mans, el cap i el material. Què li podries preguntar per saber com ho viu?",
              credit: "Escena fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'dir-la-necessitat-i-provar-un-acord', section: 'acord', name: "Dir la necessitat i provar un acord", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m073/dir-la-necessitat-i-provar-un-acord.png', thumbnail: 'illustracions/m073/miniatures/dir-la-necessitat-i-provar-un-acord.jpg',
          alt: "En tres vinyetes l’Aina vol veure com es fa el primer pas i l’Iu necessita temps per provar-lo. Després escriuen un acord de dos minuts per persona abans de fer el canvi.",
          caption: "Subratlla allò que necessita cadascú i assenyala la frase que permet comprovar si han respectat els torns.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara dos contextos i escriu una pregunta a la bafarada." },
        { id: 'atles', label: 'Atles', description: "Mira de prop què fan les mans i quins materials hi ha a cada moment." },
      ],
      apartats: [
        apartat('gestos', 'Els gestos són pistes',
          'El **llenguatge no verbal** inclou gestos, mirades, postura i to de veu. Un mateix gest pot tenir significats diferents.',
          'Si algú abaixa el cap, podria sentir malestar, estar pensant o estar cansat. Una pregunta respectuosa ens dona més informació.'),
        apartat('acord', 'Assertivitat i empatia en una conversa',
          'L’**assertivitat** permet expressar necessitats amb claredat i respecte. L’**empatia** ajuda a intentar comprendre com ho viu l’altra persona.',
          '«Volia començar jo. Com et semblaria que féssim torns?» comunica una preferència i obre una opció. Escoltar la resposta permet ajustar la proposta.'),
        apartat('suport', 'Quan cal aturar-se i reprendre-ho',
          'La **resiliència** inclou adaptar-nos davant les dificultats i recórrer a persones o recursos que ens poden ajudar.',
          repte('Reprèn la conversa', 'Inventa tres intervencions: una per aturar la discussió, una per preguntar què necessita l’altra persona i una per proposar un acord.')),
      ],
      guia: ['Descriu un gest que has llegit al cas.', 'Canvia una acusació per «Jo necessito…».', 'Afegeix una pregunta per escoltar.'],
      ampliacio: [repte('I si els torns no resolen el problema?', 'Una persona es queixa perquè mai no té accés al material. Explica com es podria comprovar si es tracta d’un patró i quan convé demanar suport a una persona adulta.')],
    });

  fitxa(benestar, 'M074', 'voluntariat-i-comunitat', 'Donar temps per cuidar un lloc compartit',
    'Una entitat del barri cuida un hort comunitari. Té ganes d’acollir la classe, però primer demana que esbrineu quina feina hi podeu fer amb suport.', {
      descripcio: 'Distingeix ajuda puntual i voluntariat i planifica una acció comunitària acotada.',
      curriculum: [['civica', 'projecte', 'Distingeix formes de participació i planifica una acció comunitària acordada.']],
      fonts: [['Generalitat · Què és el voluntariat?', 'https://voluntariat.gencat.cat/ciutadania/que-vol-dir-fer-voluntari-i-participar-a-una-entitat/']],
      coverFigure: 'una-ajuda-puntual-i-un-compromis-continuat',
      figures: [
        {
          id: 'una-ajuda-puntual-i-un-compromis-continuat', section: 'participar', name: "Una ajuda puntual i un compromís continuat", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m074/una-ajuda-puntual-i-un-compromis-continuat-pla.png', thumbnail: 'illustracions/m074/miniatures/una-ajuda-puntual-i-un-compromis-continuat-pla.jpg',
              alt: "Dues línies al mateix hort de barri. A la primera es torna un guant trobat. A la segona s’acorda preparar etiquetes un dissabte i col·locar-les i revisar-les el següent.",
              caption: "Quina acció acaba en un sol moment? Quina implica tornar i complir una tasca acordada?",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m074/una-ajuda-puntual-i-un-compromis-continuat-atles.png', thumbnail: 'illustracions/m074/miniatures/una-ajuda-puntual-i-un-compromis-continuat-atles.jpg',
              alt: "Al mateix hort, un infant torna un guant a una adulta. En una altra visita, col·loca etiquetes amb l’ajuda del grup i l’adulta segueix la tasca amb una carpeta.",
              caption: "Fixa’t en la jardinera que es repeteix. Què fa cadascú en la segona escena i què indica que el grup s’ha organitzat?",
              credit: "Escena fictícia generada i retolada per a Món a mà.",
            },
          },
        },
        {
          id: 'una-accio-amb-responsabilitats-i-seguiment', section: 'projecte', name: "Una acció amb responsabilitats i seguiment", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m074/una-accio-amb-responsabilitats-i-seguiment.png', thumbnail: 'illustracions/m074/miniatures/una-accio-amb-responsabilitats-i-seguiment.jpg',
          alt: "Tauler amb la fita de posar noms llegibles als conreus. Una fila d’exemple indica el primer torn i qui farà les etiquetes. Queden camps per a un segon torn i per comprovar-ne la llegibilitat.",
          caption: "Completa quan es farà el seguiment i qui hi participarà. Què preguntareu a l’entitat per saber si les etiquetes són útils?",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara un gest puntual amb dos torns que formen part del mateix pla." },
        { id: 'atles', label: 'Atles', description: "Reconeix l’hort i observa què fan les persones en dos moments." },
      ],
      apartats: [
        apartat('participar', 'Ajudar per decisió pròpia',
          'El **voluntariat** és una participació lliure, solidària i sense remuneració que es fa de manera organitzada amb una entitat i dins d’un projecte.',
          'Tornar un llapis perdut és un gest d’ajuda puntual. En un projecte de voluntariat, les persones participants acorden tasques, suport i compromisos. Una activitat escolar amb una entitat també pot servir per conèixer com funciona aquesta feina.'),
        apartat('projecte', 'Pregunta què necessita l’entitat',
          'Una acció **comunitària** comença escoltant les persones que coneixen el lloc i acordant una tasca adequada al grup.',
          'Potser l’hort necessita etiquetes llegibles per identificar les plantes. La classe pot preguntar quins noms i materials calen i comprovar després si les etiquetes s’entenen.',
          repte('Una proposta d’una tarda', 'Descriu què preguntaries a l’entitat, quina feina podria fer el grup i com sabríeu si ha servit.')),
      ],
      guia: ['Anota a qui preguntaràs què necessita.', 'Defineix una tasca concreta.', 'Escriu què comprovaràs al final.'],
      ampliacio: [repte('El recompte és suficient?', 'Si l’alumnat fabrica 20 etiquetes però les persones de l’hort no les poden llegir, l’objectiu s’ha complert? Proposa una manera de mesurar el resultat que tingui en compte les persones usuàries.')],
    });


  const catalunya = itinerari('historia-i-cultura-catalunya', 'Catalunya, història i vida pública', 'Història i patrimoni');
  const generalitat = ['Generalitat · Història contemporània de la institució', 'https://web.gencat.cat/ca/generalitat/qui-som/historia-generalitat/generalitat-contemporania'];
  const diada = ['Generalitat · Diada Nacional de Catalunya', 'https://web.gencat.cat/ca/inici/actualitat/diada-nacional-de-catalunya'];

  fitxa(catalunya, 'M075', 'conflicte-dels-segadors', 'De les cases i els camps a la revolta de 1640',
    'En plena guerra, algunes famílies havien d’allotjar i mantenir soldats. Com podia convertir-se un problema de les cases i els pobles en una revolta?', {
      descripcio: 'Relaciona la vida de la pagesia, els allotjaments militars i la guerra dels Segadors.',
      curriculum: [['passat', 'revolta', 'Explica el pas d’un conflicte social a un conflicte polític del segle XVII.']],
      fonts: [['Museu d’Història de Catalunya · La guerra dels Segadors', 'https://www.mhcat.cat/exposicions/la_memoria_d_un_pais/a_la_periferia_de_l_imperi/la_guerra_dels_segadors'], ["Museu d’Història de Catalunya · La masia del segle XVII","https://www.mhcat.cat/enmhc/exhibitions/the_memory_of_a_country/on_the_periphery_of_the_empire/a_corner_of_the_empire/the_masia_or_farmhouse"]],
      coverFigure: 'qui-fa-servir-la-mateixa-casa-i-el-mateix-rebost',
      figures: [
        {
          id: 'qui-fa-servir-la-mateixa-casa-i-el-mateix-rebost', section: 'cases', name: "Qui fa servir la mateixa casa i el mateix rebost?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m075/qui-fa-servir-la-mateixa-casa-i-el-mateix-rebost-pla.png', thumbnail: 'illustracions/m075/miniatures/qui-fa-servir-la-mateixa-casa-i-el-mateix-rebost-pla.jpg',
              alt: "Dues plantes de la mateixa casa amb camp i rebost. Un traç continu marca els recursos de la família. Un traç discontinu i un llit marquen obligacions afegides quan hi ha allotjament de tropes.",
              caption: "Segueix els recursos del camp fins al rebost. Què ha d’oferir també la família quan hi allotja altres persones?",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m075/qui-fa-servir-la-mateixa-casa-i-el-mateix-rebost-atles.png', thumbnail: 'illustracions/m075/miniatures/qui-fa-servir-la-mateixa-casa-i-el-mateix-rebost-atles.jpg',
              alt: "Interior rural del segle XVII. Una família mira les provisions a la taula, hi ha atuells al rebost i una persona es veu a la porta del fons.",
              caption: "Busca quines provisions té la família i què es veu a l’entrada. Aquesta llar és un exemple imaginari.",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà. Referència material del Museu d’Història de Catalunya.",
            },
          },
        },
        {
          id: 'de-les-carregues-de-guerra-a-la-revolta-de-1640', section: 'revolta', name: "De les càrregues de guerra a la revolta de 1640", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m075/de-les-carregues-de-guerra-a-la-revolta-de-1640.png', thumbnail: 'illustracions/m075/miniatures/de-les-carregues-de-guerra-a-la-revolta-de-1640.jpg',
          alt: "Una franja destaca la guerra, els allotjaments, les males collites i els abusos com a antecedents. L’eix ordena el Corpus de Sang el 1640, la rendició de Barcelona el 1652 i el tractat dels Pirineus el 1659.",
          caption: "Tria un antecedent i un dels fets datats. Per què apareixen en parts diferents del dibuix?",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara l’ús quotidià dels recursos i les obligacions que s’hi afegeixen." },
        { id: 'atles', label: 'Atles', description: "Mira la casa des de dins i relaciona el rebost, la família i la porta." },
      ],
      apartats: [
        apartat('cases', 'El cost d’allotjar tropes',
          'Al segle XVII, la guerra entre les monarquies hispànica i francesa va dur tropes a Catalunya. Els **allotjaments** obligaven moltes llars a acollir soldats.',
          'Amb males collites i abusos de les tropes, proporcionar aliments i allotjament podia agreujar els problemes de moltes famílies. Els enfrontaments es van estendre per diversos pobles.'),
        apartat('revolta', 'De la protesta a la guerra',
          'El **Corpus de Sang**, a Barcelona el 1640, va ser un episodi de revolta. El conflicte també va enfrontar la monarquia i les institucions catalanes.',
          'La Generalitat, presidida per Pau Claris, va buscar l’ajuda de França. Barcelona es va rendir a les forces de Felip IV el 1652. El tractat dels Pirineus de 1659 va modificar la frontera entre les dues monarquies.',
          repte('Posa cada cosa al seu lloc', 'Identifica un motiu de descontentament anterior a 1640, un episodi d’aquell any i una conseqüència que aparegui després.')),
      ],
      guia: ['Troba què havien de donar les famílies als soldats.', 'Assenyala l’episodi que passa l’any 1640.', 'Marca el tractat al final de la línia del temps.'],
      ampliacio: [repte('Què voldries preguntar a cada font?', 'Imagina que tens una ordre d’allotjament i una carta d’una família. Formula una pregunta que pugui respondre millor cada document.')],
    });

  fitxa(catalunya, 'M076', 'successio-i-onze-setembre', 'Una corona disputada i una ciutat assetjada',
    'Quan va morir Carles II sense descendència directa, diverses potències europees van intervenir en la disputa per la corona. Per què Barcelona va continuar en guerra després dels acords entre potències?', {
      descripcio: 'Situa la guerra de Successió, el setge de Barcelona i els decrets de Nova Planta.',
      curriculum: [['passat', 'despres', 'Relaciona un conflicte europeu amb els canvis polítics a Catalunya després de 1714.']],
      fonts: [['Museu d’Història de Catalunya · Catalunya i la Guerra de Successió', 'https://1714.mhcat.cat/intro.html'], diada, ["Bibliothèque nationale de France · Plànol del setge de 1714, GED-6598","https://catalogue.bnf.fr/ark:/12148/cb40678801f"], ["Plànol de 1714 digitalitzat per la BnF · Fitxa i reproducció de domini públic","https://commons.wikimedia.org/wiki/File:Barcelone._-_Plan_de_Barcelone,_auquel_sont_marqu%C3%A9s_les_attaques_faites_en_1714_-_btv1b8445508r.jpg"], ["El Born Centre Cultural · Ruta 1714","https://patrimoni.gencat.cat/sites/default/files/imatges-editor/01elborn_barcelona_ruta1714.pdf"], ["Arxiu de la Corona d’Aragó · Decret de Nova Planta de l’Audiència, 1716","https://patrimoni.gencat.cat/ca/catalunyapaisdarxius/recurs-digital/recurs/document/decret-de-nova-planta-de-laudiencia-del-principat-de-catalunya/"]],
      coverFigure: 'barcelona-i-la-vida-quotidiana-durant-el-setge',
      figures: [
        {
          id: 'dues-candidatures-i-una-successio-disputada', section: 'disputa', name: "Dues candidatures i una successió disputada", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m076/dues-candidatures-i-una-successio-disputada.png', thumbnail: 'illustracions/m076/miniatures/dues-candidatures-i-una-successio-disputada.jpg',
          alt: "Diagrama des de la mort de Carles II, l’any 1700, amb dues branques per a Felip de Borbó i l’arxiduc Carles. Una franja separada assenyala el canvi de suports relacionat amb Utrecht el 1713.",
          caption: "Identifica què obre la disputa i en quin moment canvia el suport internacional.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'barcelona-i-la-vida-quotidiana-durant-el-setge', section: 'setge', name: "Barcelona i la vida quotidiana durant el setge", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m076/barcelona-i-la-vida-quotidiana-durant-el-setge-pla.png', thumbnail: 'illustracions/m076/miniatures/barcelona-i-la-vida-quotidiana-durant-el-setge-pla.jpg',
              alt: "Mapa amb la façana marítima de Barcelona, el recinte emmurallat i un traç d’aïllament. A dins hi ha dues referències, l’Hospital de la Santa Creu i Santa Maria del Mar.",
              caption: "Localitza els dos llocs dins el recinte. Com pot afectar l’arribada de queviures l’aïllament de la ciutat?",
              credit: "Adaptació esquemàtica d’un plànol manuscrit datat el 1714. Bibliothèque nationale de France, GED-6598.",
            },
            atles: {
              src: 'illustracions/m076/barcelona-i-la-vida-quotidiana-durant-el-setge-atles.png', thumbnail: 'illustracions/m076/miniatures/barcelona-i-la-vida-quotidiana-durant-el-setge-atles.jpg',
              alt: "En un pati de la ciutat, una persona reparteix un pa. Alguns veïns fan cua i un infant porta un cistell per endur-se menjar.",
              caption: "Observa el pa, els cistells i les persones que esperen. La reconstrucció mostra un possible efecte de l’escassetat en la vida civil.",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà. Context del setge documentat pel Museu d’Història de Catalunya.",
            },
          },
        },
        {
          id: 'el-despres-del-setge-en-dues-fonts', section: 'despres', name: "El després del setge en dues fonts", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m076/el-despres-del-setge-en-dues-fonts.png', thumbnail: 'illustracions/m076/miniatures/el-despres-del-setge-en-dues-fonts.jpg',
          alt: "Dues targetes separen la caiguda de Barcelona l’11 de setembre de 1714 del Decret de Nova Planta del gener de 1716. Cadascuna inclou una nota didàctica i identifica la font.",
          caption: "Distingeix quina data és un fet del setge i quina correspon a una decisió posterior de govern. Els enllaços als documents originals figuren als crèdits.",
          credit: "Notes didàctiques a partir de la Bibliothèque nationale de France i de l’Arxiu de la Corona d’Aragó.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Situa el recinte, el mar i dos llocs de la ciutat sobre un plànol." },
        { id: 'atles', label: 'Atles', description: "Observa què pot significar l’escassetat de menjar per al veïnat." },
      ],
      apartats: [
        apartat('disputa', 'Qui havia d’heretar la corona?',
          'A la **guerra de Successió** es van enfrontar els partidaris de Felip de Borbó i els de l’arxiduc Carles d’Àustria.',
          'Les potències europees tenien aliances i interessos diferents. Les institucions catalanes es van decantar pel candidat austriacista. Els tractats d’Utrecht del 1713 van canviar el suport internacional.'),
        apartat('setge', 'Barcelona resisteix el setge',
          'Un **setge** aïlla una ciutat per forçar-ne la rendició. Barcelona va caure l’**11 de setembre de 1714** després d’una llarga resistència.',
          'El setge va afectar la població civil i va dificultar aconseguir queviures. La data es commemora avui en la Diada Nacional de Catalunya.'),
        apartat('despres', 'Canvis en el govern del territori',
          'Amb el **Decret de Nova Planta** de 1716, Felip V va substituir institucions pròpies com les Corts i la Generalitat per una nova organització del poder.',
          repte('Guerra, tractat i canvi polític', 'Ordena «Utrecht», «caiguda de Barcelona» i «Nova Planta». Digues quin fet és un acord internacional i quin reorganitza les institucions.')),
      ],
      guia: ['Troba els noms dels dos candidats.', 'Escriu la data de la caiguda de Barcelona.', 'Indica què va canviar el decret.'],
      ampliacio: [repte('Relats a escales diferents', 'Explica quin fet inclouries en una cronologia europea i quin detall buscaria una persona que vol estudiar com es vivia a Barcelona durant el setge.')],
    });

  fitxa(catalunya, 'M077', 'republica-guerra-i-refugis', 'Viure la guerra des de sota terra',
    'Un refugi antiaeri conserva un banc, entrades i galeries. Què ens diu del temps en què la població de Barcelona s’havia de protegir dels bombardeigs?', {
      descripcio: 'Contextualitza la Segona República, la Guerra Civil i els refugis de la població civil.',
      curriculum: [['passat', 'refugis', 'Interpreta el patrimoni de la Guerra Civil com a font sobre la població civil.']],
      fonts: [generalitat, ['Memorial Democràtic · Catalunya bombardejada', 'https://memoria.gencat.cat/web/.content/00_exposicions/exposicions_enlinia/catalunya_bombardejada/dossier_premsa_web.pdf'], ["Museu d’Història de Barcelona · Refugi 307","https://guia.barcelona.cat/detall/visita-comentada-al-refugi-307_99400593355.html"]],
      coverFigure: 'del-carrer-a-un-refugi-civil',
      figures: [
        {
          id: 'on-se-situa-la-guerra-civil', section: 'republica', name: "On se situa la Guerra Civil?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m077/on-se-situa-la-guerra-civil.png', thumbnail: 'illustracions/m077/miniatures/on-se-situa-la-guerra-civil.jpg',
          alt: "Tres franges mostren la Segona República des de 1931, la Guerra Civil entre 1936 i 1939 i la postguerra a partir de 1939. La marca de Barcelona i el refugi correspon a 1938.",
          caption: "Situa el refugi en la línia i assenyala quins períodes se solapen en aquell any.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'del-carrer-a-un-refugi-civil', section: 'refugis', name: "Del carrer a un refugi civil", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m077/del-carrer-a-un-refugi-civil-pla.png', thumbnail: 'illustracions/m077/miniatures/del-carrer-a-un-refugi-civil-pla.jpg',
              alt: "Tall longitudinal d’un carrer i d’un refugi imaginari. Una guia discontínua baixa per l’accés i les escales fins a una galeria amb llums i un banc.",
              caption: "Comença al carrer i ressegueix l’accés fins al banc. És un model d’un possible refugi de l’època.",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m077/del-carrer-a-un-refugi-civil-atles.png', thumbnail: 'illustracions/m077/miniatures/del-carrer-a-un-refugi-civil-atles.jpg',
              alt: "Reconstrucció a l’alçada de les persones a dins d’una galeria de maó. Una bombeta petita il·lumina el pas. Hi ha persones assegudes en un banc d’obra i s’entreveu un tram d’escala.",
              caption: "Compara el que es percep des del banc amb el que es veu al tall. El lloc representat és imaginari.",
              credit: "Reconstrucció didàctica generada i retolada per a Món a mà. Trets inspirats en refugis civils documentats pel MUHBA i el Memorial Democràtic.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix des de dalt el pas pel carrer, l’accés i les escales fins a la galeria." },
        { id: 'atles', label: 'Atles', description: "Observa què es veu de les escales, el banc i la volta des de dins." },
      ],
      apartats: [
        apartat('republica', 'Un canvi polític i un cop militar',
          'La **Segona República** es va proclamar el 1931. Catalunya va recuperar institucions d’autogovern. Les Corts espanyoles van aprovar l’Estatut de Catalunya el 1932.',
          'El juliol de 1936, un cop militar contra la República va donar pas a la **Guerra Civil**. El conflicte va durar fins al 1939, quan es va imposar el bàndol dirigit pel general Franco.'),
        apartat('refugis', 'Protegir la població civil',
          'Durant la guerra diverses ciutats van patir **bombardeigs**. A Barcelona, els atacs del març de 1938 van causar moltes víctimes civils.',
          'A molts barris es van construir o adaptar refugis. Un plànol mostra com s’hi entrava i què hi havia. Una fotografia o un testimoni poden explicar altres aspectes de l’experiència.',
          repte('Llegeix un refugi com una font', 'Si un plànol mostra dues entrades i bancs al llarg de les parets, explica quina funció pot tenir cada element i quina dada del plànol et falta per estimar quanta gent hi cabia.')),
      ],
      guia: ['Ordena «República», «cop militar» i «final de la guerra».', 'Assenyala per a què servia un refugi.', 'Tria una font que expliqui què sentia una persona que hi va baixar.'],
      ampliacio: [repte('Tres documents per a una pregunta', 'Compara un plànol, una fotografia i un testimoni oral. Per saber si un refugi es va utilitzar un dia concret, quina combinació de fonts et donaria més pistes?')],
    });

  fitxa(catalunya, 'M078', 'dictadura-democracia-generalitat', 'De la dictadura a la recuperació de l’autogovern',
    'El 1977 es va restablir provisionalment la Generalitat. Per entendre el canvi, seguirem què s’havia perdut durant la dictadura i què es va anar reconstruint.', {
      descripcio: 'Ordena dictadura franquista, transició, restabliment de la Generalitat i estatut d’autonomia.',
      curriculum: [['passat', 'restabliment', 'Situa fites de la democratització i la recuperació de l’autogovern.']],
      fonts: [generalitat, ["BOE · Reial decret llei 41/1977, BOE-A-1977-24354","https://www.boe.es/buscar/doc.php?id=BOE-A-1977-24354"], ["BOE · PDF del decret, pàgines 22047–22048","https://www.boe.es/boe/dias/1977/10/05/pdfs/A22047-22048.pdf"], ["Generalitat · Processos electorals celebrats a Catalunya","https://eleccions.gencat.cat/ca/resultats-i-eleccions-anteriors/processos-electorals-celebrats-a-catalunya/"], ["BOE · Constitució espanyola","https://www.boe.es/eli/es/c/1978/12/27/(1)/con"], ["BOE · Estatut d’autonomia de 1979","https://www.boe.es/buscar/doc.php?id=BOE-A-1979-30178"]],
      coverFigure: 'canvis-institucionals-en-el-temps',
      figures: [
        {
          id: 'canvis-institucionals-en-el-temps', section: 'transicio', name: "Canvis institucionals en el temps", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m078/canvis-institucionals-en-el-temps.png', thumbnail: 'illustracions/m078/miniatures/canvis-institucionals-en-el-temps.jpg',
          alt: "Línia del temps a escala entre 1975 i 1979 amb una fila d’àmbit espanyol i una de Catalunya. Situa la mort de Franco, les eleccions generals, el decret de restabliment, el retorn de Tarradellas, la publicació de la Constitució i l’Estatut.",
          caption: "Ressegueix l’eix comú. Quines fites del 1977 es produeixen abans de la publicació de la Constitució?",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'una-documentacio-per-identificar-un-restabliment', section: 'restabliment', name: "Una documentació per identificar un restabliment", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m078/una-documentacio-per-identificar-un-restabliment-pla.png', thumbnail: 'illustracions/m078/miniatures/una-documentacio-per-identificar-un-restabliment-pla.jpg',
              alt: "Fitxa de lectura del Reial decret llei 41/1977. Identifica el títol, la data del decret, la data de publicació, l’autoritat emissora i l’article 1.",
              caption: "Busca dues pistes que permetin trobar la disposició original. Quina data pots relacionar amb la cronologia?",
              credit: "Requadre didàctic elaborat a partir del BOE-A-1977-24354.",
            },
            atles: {
              src: 'illustracions/m078/una-documentacio-per-identificar-un-restabliment-atles.png', thumbnail: 'illustracions/m078/miniatures/una-documentacio-per-identificar-un-restabliment-atles.jpg',
              alt: "Reproducció d’un fragment de la pàgina 22047 del BOE, del començament de l’article primer. A sota hi ha una transcripció parcial i una lectura breu sobre el caràcter provisional del restabliment.",
              caption: "Localitza al fragment les paraules que indiquen el caràcter provisional i relaciona la font amb la fita del setembre de 1977.",
              credit: "Font original · Jefatura del Estado, BOE núm. 238, 5 d’octubre de 1977, p. 22047. BOE-A-1977-24354.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Localitza les pistes del títol, la data i la institució." },
        { id: 'atles', label: 'Atles', description: "Llegeix el fragment original del BOE i la transcripció parcial." },
      ],
      apartats: [
        apartat('dictadura', 'Drets i institucions sota el franquisme',
          'La **dictadura franquista** va suprimir llibertats polítiques i institucions d’autogovern. No hi havia eleccions lliures amb partits competint en igualtat.',
          'El català va patir prohibicions i restriccions en diferents àmbits de la vida pública. La Generalitat es va mantenir a l’exili.'),
        apartat('transicio', 'Recuperar la possibilitat de triar',
          'Durant la **transició democràtica** es van recuperar drets i eleccions pluralistes. Les eleccions generals del 1977 van precedir la Constitució del 1978.',
          'Les mobilitzacions ciutadanes, les entitats i les negociacions polítiques van formar part d’un procés que va durar diversos anys.'),
        apartat('restabliment', 'El retorn de la Generalitat',
          'El **1977** es va restablir provisionalment la Generalitat i va tornar el president Josep Tarradellas. L’**Estatut de 1979** va donar un nou marc d’autogovern.',
          repte('Quatre fites en ordre', 'Ordena el final de la dictadura, el restabliment de la Generalitat, la Constitució i l’Estatut. Quina fita correspon directament al retorn de la institució?')),
      ],
      guia: ['Marca 1977, 1978 i 1979 en una línia.', 'Col·loca-hi «retorn», «Constitució» i «Estatut».', 'Explica què canvia quan es poden celebrar eleccions lliures.'],
      ampliacio: [repte('Una fotografia i una llei expliquen el mateix?', 'Compara què mostra una fotografia del retorn de Tarradellas i què permet saber un text oficial sobre el restabliment. Proposa una pregunta per a cada font.')],
    });

  fitxa(catalunya, 'M079', 'institucions-catalanes', 'Qui decideix, qui actua i qui escolta una queixa?',
    'Una classe vol que millori l’accés al transport públic. Algú parla d’una llei, algú d’un servei i algú d’una queixa. A quina institució correspon cada funció?', {
      descripcio: 'Distingeix les funcions del Parlament, la Presidència, el Govern i el Síndic de Greuges.',
      curriculum: [['civica', 'casos', 'Relaciona les institucions catalanes amb les funcions que exerceixen.']],
      fonts: [
        ['Parlament de Catalunya · Funció legislativa', 'https://www.parlament.cat/pcat/parlament/funcions-del-parlament/funcio-legislativa/'],
        ['Síndic de Greuges · Preguntes freqüents', 'https://www.sindic.cat/ca/page.asp?id=29'],
      ],
      coverFigure: 'qui-aprova-qui-governa-i-qui-escolta',
      figures: [
        {
          id: 'qui-aprova-qui-governa-i-qui-escolta', section: 'autogovern', name: "Qui aprova, qui governa i qui escolta?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m079/qui-aprova-qui-governa-i-qui-escolta.png', thumbnail: 'illustracions/m079/miniatures/qui-aprova-qui-governa-i-qui-escolta.jpg',
          alt: "Diagrama amb la ciutadania, Parlament, Presidència i Govern. Les fletxes identifiquen l’elecció, la direcció i el control. Un altre traç segueix una queixa de la ciutadania fins al Síndic.",
          caption: "Associa cada institució amb un verb. Quines fletxes representen una elecció i quina indica el recorregut d’una queixa?",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'on-portaries-aquesta-questio', section: 'casos', name: "On portaries aquesta qüestió?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m079/on-portaries-aquesta-questio-pla.png', thumbnail: 'illustracions/m079/miniatures/on-portaries-aquesta-questio-pla.jpg',
              alt: "Cas fictici d’una parada amb una vorera difícil d’accedir. Dues opcions relacionen una decisió sobre el pas amb el servei municipal i una queixa sobre l’administració amb el Síndic.",
              caption: "Justifica l’opció que triaries primer i explica en quin altre cas podria tenir sentit l’altra.",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m079/on-portaries-aquesta-questio-atles.png', thumbnail: 'illustracions/m079/miniatures/on-portaries-aquesta-questio-atles.jpg',
              alt: "Dues vistes. Dues persones comparen la vorera i la carretera en una parada d’autobús. Més tard en parlen sobre un croquis, en una taula de la biblioteca.",
              caption: "Descriu què fa difícil arribar a la parada. A qui traslladaries la pregunta de les dues persones?",
              credit: "Escena recreada per a Món a mà amb una base generada i rètols editables.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara dues opcions per a la qüestió de la parada." },
        { id: 'atles', label: 'Atles', description: "Reconeix la dificultat a la vorera i segueix com es formula la consulta." },
      ],
      apartats: [
        apartat('autogovern', 'La Generalitat, un conjunt d’institucions',
          'La **Generalitat** és el sistema institucional de l’autogovern de Catalunya. En formen part el Parlament, la Presidència i el Govern, entre altres institucions.',
          'La ciutadania amb dret de vot elegeix el Parlament. El Parlament elegeix la persona que ocuparà la Presidència, que dirigeix l’acció del Govern.'),
        apartat('casos', 'Quina funció correspon a cadascú?',
          'El **Parlament** aprova lleis i controla el Govern. El **Govern** dirigeix les polítiques i els serveis en els àmbits de la seva competència.',
          'El **Síndic de Greuges** protegeix drets i pot examinar queixes sobre l’actuació de l’administració. Pot fer recomanacions i demanar que s’investigui o es corregeixi una actuació.',
          repte('Relaciona tres accions', 'Associa cada acció amb una institució: aprovar una llei, aplicar un programa de formació i estudiar una queixa sobre un tràmit.')),
      ],
      guia: ['Subratlla qui aprova lleis.', 'Marca qui aplica les polítiques.', 'Digues a qui es pot adreçar una queixa.'],
      ampliacio: [repte('Una pregunta per a cada institució', 'En el cas fictici d’un servei inaccessible, escriu una pregunta sobre com s’aplica la norma i una altra sobre què pot demanar una persona afectada.')],
    });

  fitxa(catalunya, 'M080', 'llengues-simbols-diada', 'Què expliquen una bandera, un himne i una diada?',
    'En un acte de l’Onze de Setembre coincideixen una bandera, un himne i textos en diverses llengües. Què explica cada element sobre Catalunya?', {
      descripcio: 'Situa la senyera, Els segadors, la Diada i les llengües oficials a Catalunya.',
      curriculum: [['passat', 'simbols', 'Relaciona símbols públics, memòria històrica i vida cultural.']],
      fonts: [diada, ['Generalitat · Política lingüística', 'https://web.gencat.cat/ca/generalitat/com-ens-organitzem/departaments/recerca-universitats/plans-estrategics/politica-linguistica'], ["BOE · Estatut d’autonomia, articles 6 i 8","https://www.boe.es/eli/es/lo/2006/07/19/6/con"], ["Generalitat · Aprenem aranès des del català, p. 35","https://llengua.gencat.cat/web/.content/documents/publicacions/publicacions_en_linia/arxius/aprenemaranesdesdecatala.pdf#page=35"]],
      coverFigure: 'tres-simbols-i-tres-contextos-dus',
      figures: [
        {
          id: 'usos-i-drets-linguistics-en-un-entorn-quotidia', section: 'llengues', name: "Usos i drets lingüístics en un entorn quotidià", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m080/usos-i-drets-linguistics-en-un-entorn-quotidia.png', thumbnail: 'illustracions/m080/miniatures/usos-i-drets-linguistics-en-un-entorn-quotidia.jpg',
          alt: "Tres exemples ficticis de llengües oficials en situacions quotidianes. En català, «Bon dia» a classe. En castellà, «Buenos días» a la biblioteca. En aranès, «Adishatz» com a comiat en un centre d’Aran.",
          caption: "Relaciona cada literal amb la situació. En què s’assemblen i en què es diferencien les frases?",
          credit: "Exemples didàctics basats en l’article 6 de l’Estatut i el material Aprenem aranès des del català.",
        },
        {
          id: 'tres-simbols-i-tres-contextos-dus', section: 'simbols', name: "Tres símbols i tres contextos d’ús", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m080/tres-simbols-i-tres-contextos-dus-pla.png', thumbnail: 'illustracions/m080/miniatures/tres-simbols-i-tres-contextos-dus-pla.jpg',
              alt: "Tres targetes. La senyera té quatre barres vermelles en fons groc. Una nota identifica l’himne Els segadors. Un calendari indica l’Onze de Setembre, Diada Nacional.",
              caption: "Digues quin símbol és un objecte, quin és una peça musical i quin es reconeix per la data.",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m080/tres-simbols-i-tres-contextos-dus-atles.png', thumbnail: 'illustracions/m080/miniatures/tres-simbols-i-tres-contextos-dus-atles.jpg',
              alt: "Escena fictícia en una plaça amb una senyera a la façana i un cor. Un programa d’exemple identifica l’11 de setembre i el cant d’Els segadors.",
              caption: "Separa allò que pots veure a la plaça d’allò que saps perquè ho has llegit al programa.",
              credit: "Escena recreada per a Món a mà amb una base generada i rètols editables.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara les tres targetes i el context de cada símbol." },
        { id: 'atles', label: 'Atles', description: "Distingeix els elements de la plaça i llegeix el programa de l’acte." },
      ],
      apartats: [
        apartat('llengues', 'Les llengües de la vida pública',
          'El **català** és la llengua pròpia de Catalunya i hi és oficial, igual que el castellà. L’**aranès**, la varietat de l’occità pròpia d’Aran, també és oficial a Catalunya.',
          'A Catalunya es parlen moltes altres llengües. Els mapes i els cartells ens poden donar pistes sobre usos i noms de lloc, i a classe també ho podem investigar sense donar per fet què parla cada persona.'),
        apartat('simbols', 'La senyera, Els segadors i l’Onze de Setembre',
          'La **senyera** té quatre barres vermelles sobre fons groc. **Els segadors** és l’himne de Catalunya. L’**Onze de Setembre** n’és la Diada Nacional.',
          'L’himne pren el nom del record de la revolta del 1640. La Diada commemora la caiguda de Barcelona el 1714. Són referències a moments històrics diferents.',
          repte('Escriu un peu de cartell', 'Escriu una frase per a cadascun d’aquests elements: senyera, himne i Diada. Indica si descrius un objecte, una peça musical o una data.')),
      ],
      guia: ['Compta les barres de la senyera.', 'Digues com s’anomena l’himne.', 'Relaciona la Diada amb l’any 1714.'],
      ampliacio: [repte('Dos usos d’un símbol', 'Compara una senyera en una fotografia d’un acte públic i en una il·lustració d’un llibre. Quina informació et cal per explicar per què apareix en cada lloc?')],
    });

  fitxa(catalunya, 'M081', 'tradicions-catalanes', 'Les tradicions es fan en comunitat',
    'Una colla assaja, una plaça es prepara per ballar i al calendari apareixen festes diferents segons el poble. Què fa possible que una tradició continuï viva?', {
      descripcio: 'Compara sardanes, castells, correfocs, Sant Jordi i Sant Joan com a patrimoni viu.',
      curriculum: [['passat', 'participar', 'Interpreta pràctiques de cultura popular i els canvis en la participació.']],
      fonts: [
        ['UNESCO · Castells', 'https://ich.unesco.org/en/RL/human-towers-castells-00364'],
        ['Generalitat · Patrimoni Cultural', 'https://patrimoni.gencat.cat/ca'],
      ],
      coverFigure: 'com-es-coordina-una-colla',
      figures: [
        {
          id: 'com-es-coordina-una-colla', section: 'colles', name: "Com es coordina una colla?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m081/com-es-coordina-una-colla-pla.png', thumbnail: 'illustracions/m081/miniatures/com-es-coordina-una-colla-pla.jpg',
              alt: "Vistes zenitals d’una sardana en rotllana amb la cobla a banda i d’una pinya castellera amb persones molt juntes i una figura que coordina l’assaig.",
              caption: "Busca com es reparteix l’espai en les dues activitats i assenyala una aportació que ajuda el grup.",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m081/com-es-coordina-una-colla-atles.png', thumbnail: 'illustracions/m081/miniatures/com-es-coordina-una-colla-atles.jpg',
              alt: "Dues recreacions. Infants i adults ballen agafats de les mans en una plaça. En un local, persones adultes es coordinen a peu pla per assajar una pinya.",
              caption: "Mira com les persones s’ajuden en les dues escenes. Quin gest o posició et dona una pista sobre la coordinació?",
              credit: "Escena recreada per a Món a mà amb una base generada i rètols editables.",
            },
          },
        },
        {
          id: 'festes-que-reconeixem-al-calendari', section: 'calendari', name: "Festes que reconeixem al calendari", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m081/festes-que-reconeixem-al-calendari.png', thumbnail: 'illustracions/m081/miniatures/festes-que-reconeixem-al-calendari.jpg',
          alt: "Dues targetes de calendari situen Sant Jordi el 23 d’abril a la primavera i la revetlla de Sant Joan a la nit del 23 al 24 de juny a l’estiu. A sota hi ha activitats de dates locals.",
          caption: "Dona un exemple d’una data habitual i un altre que hauries de buscar al calendari d’un municipi.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'com-es-pot-sumar-algu-a-la-festa', section: 'participar', name: "Com es pot sumar algú a la festa?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m081/com-es-pot-sumar-algu-a-la-festa-pla.png', thumbnail: 'illustracions/m081/miniatures/com-es-pot-sumar-algu-a-la-festa-pla.jpg',
              alt: "Planta esquemàtica d’una parada de Sant Jordi amb llibres, una rosa, persones que preparen i visiten la parada i un pas ample sense graons.",
              caption: "Ressegueix el pas d’accés i identifica una feina de suport durant la festa.",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m081/com-es-pot-sumar-algu-a-la-festa-atles.png', thumbnail: 'illustracions/m081/miniatures/com-es-pot-sumar-algu-a-la-festa-atles.jpg',
              alt: "Vista d’una parada de Sant Jordi abans d’obrir. Unes persones preparen els llibres, una altra posa roses a taula i queda un pas ample al davant.",
              caption: "Quina tasca es podria fer abans que arribi el públic? Localitza on hi ha espai per acostar-se a la parada.",
              credit: "Escena recreada per a Món a mà amb una base generada i rètols editables.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Llegeix la rotllana, la pinya i els llocs de participació des de dalt." },
        { id: 'atles', label: 'Atles', description: "Observa les mans, els gestos i les feines de suport en escenes quotidianes." },
      ],
      apartats: [
        apartat('colles', 'Ballar, assajar i fer pinya',
          'El **patrimoni immaterial** inclou pràctiques que s’aprenen i es transmeten, com balls, festes i coneixements compartits.',
          'La **sardana** es balla en rotllana i habitualment hi toca una cobla. Els **castells** són torres humanes fetes per colles amb assaig, coordinació i mesures de seguretat.'),
        apartat('calendari', 'Al carrer i al calendari',
          'Les festes populars tenen **formes locals**. Als correfocs hi participen colles de diables i en alguns llocs figures de bestiari festiu.',
          'Per **Sant Jordi**, el 23 d’abril, llibres i roses ocupen molts carrers. La revetlla de **Sant Joan** se celebra la nit del 23 al 24 de juny, amb costums que poden variar segons el municipi.'),
        apartat('participar', 'Com es transmet una tradició?',
          'Una tradició es manté quan la comunitat la practica, l’ensenya i l’adapta a noves circumstàncies.',
          repte('Dues festes i una pregunta', 'Tria dues pràctiques de la fitxa. Digues qui les prepara i quina pregunta faries per saber com es pot participar a cada lloc.')),
      ],
      guia: ['Relaciona «rotllana» amb una dansa.', 'Troba una activitat que necessita una colla.', 'Anota el mes de Sant Jordi i el de Sant Joan.'],
      ampliacio: [repte('Què ha canviat amb el temps?', 'Si dues fotografies d’una festa tenen quaranta anys de diferència, tria un element que puguis comparar i una pregunta que hagis de fer a la gent que l’organitza.')],
    });


  const espanya = itinerari('institucions-espanya', 'El territori i les institucions d’Espanya', 'Ciutadania');
  const constitucio = ['BOE · Constitució espanyola', 'https://www.boe.es/eli/es/c/1978/12/27/(1)/con'];

  fitxa(espanya, 'M082', 'organitzacio-territorial-espanya', 'Del municipi a la comunitat autònoma',
    'En escriure una adreça, pots indicar el carrer, el municipi i la província. En un mapa polític també hi trobaràs la comunitat autònoma. Què representa cada nom?', {
      descripcio: 'Llegeix els nivells territorials d’Espanya i diferencia municipis, províncies i comunitats autònomes.',
      curriculum: [
        ['cartografia', 'mapa', 'Interpreta en un mapa polític diversos nivells territorials.'],
        ['reptes', 'autonomia', 'Reconeix l’organització territorial i el repartiment de competències.'],
      ],
      fonts: [constitucio, ["Eurostat/GISCO · NUTS 2024, 1:3.000.000","https://gisco-services.ec.europa.eu/distribution/v2/nuts/nuts-2024-files.html"], ["ICGC · Divisions administratives de Catalunya","https://www.icgc.cat/ca/Geoinformacio-i-mapes/Dades-i-productes/Geoinformacio-cartografica/Divisions-administratives"], ["Generalitat · Suport regional a les biblioteques públiques","https://biblioteques.gencat.cat/ca/biblioteques/estructura_organitzacio/serveis_suport_bp/regionals/"], ["Institut Català de la Salut · Centres i serveis","https://ics.gencat.cat/ca/Ciutadania/centres-i-serveis/"]],
      coverFigure: 'tres-escales-del-mateix-indret',
      figures: [
        {
          id: 'tres-escales-del-mateix-indret', section: 'mapa', name: "Tres escales del mateix indret", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m082/tres-escales-del-mateix-indret.png', thumbnail: 'illustracions/m082/miniatures/tres-escales-del-mateix-indret.jpg',
          alt: "Tres mapes mostren Espanya amb Catalunya destacada, Catalunya amb la província de Girona tramada i el contorn del municipi de Girona. El punt oficial del cap municipal es manté als tres enquadraments.",
          caption: "Troba el punt de Girona als tres mapes. Què delimita el contorn que l’envolta en cadascun?",
          credit: "Eurostat/GISCO, NUTS 2024. © EuroGeographics per als límits administratius. ICGC, divisions administratives i cap municipal, consulta del 28 de novembre de 2026.",
        },
        {
          id: 'un-servei-i-lambit-de-gestio', section: 'serveis', name: "Un servei i l’àmbit de gestió", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m082/un-servei-i-lambit-de-gestio-pla.png', thumbnail: 'illustracions/m082/miniatures/un-servei-i-lambit-de-gestio-pla.jpg',
              alt: "Dues targetes relacionen la biblioteca municipal amb l’ajuntament i el CAP públic amb CatSalut. Una franja explica el possible suport de la Diputació a una biblioteca.",
              caption: "Argumenta qui s’encarrega de cada exemple i què vol dir que hi pugui col·laborar més d’una administració.",
              credit: "Dibuix didàctic original de Món a mà.",
            },
            atles: {
              src: 'illustracions/m082/un-servei-i-lambit-de-gestio-atles.png', thumbnail: 'illustracions/m082/miniatures/un-servei-i-lambit-de-gestio-atles.jpg',
              alt: "En un carrer fictici hi ha una biblioteca amb prestatges de llibres i, al costat, un centre d’atenció primària. Dos indicadors identifiquen els serveis i les administracions corresponents.",
              caption: "Assenyala on és cada servei i explica el criteri per saber de quin àmbit depèn.",
              credit: "Escena recreada per a Món a mà amb una base generada i rètols editables.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Relaciona els serveis amb una administració i amb possibles col·laboracions." },
        { id: 'atles', label: 'Atles', description: "Identifica la biblioteca i el CAP al carrer i llegeix qui organitza el servei." },
      ],
      apartats: [
        apartat('mapa', 'Municipis i províncies',
          'Un **municipi** és un territori governat per un ajuntament. Una **província** agrupa municipis.',
          'Per exemple, Girona pot fer referència a una ciutat i al seu municipi, o a una província amb altres municipis. Llegir la llegenda ajuda a distingir el territori que marca cada línia.'),
        apartat('autonomia', 'Comunitats i ciutats autònomes',
          'Una **comunitat autònoma** té institucions i competències pròpies. A Espanya hi ha 17 comunitats autònomes i les ciutats autònomes de Ceuta i Melilla.',
          'Catalunya inclou les províncies de Barcelona, Girona, Lleida i Tarragona. Altres comunitats, com La Rioja, són uniprovincials. Els límits d’una comarca i els d’una província poden respondre a divisions diferents.'),
        apartat('serveis', 'Un servei pot tenir una escala diferent',
          'Els **serveis públics** s’organitzen segons les competències de cada administració. El territori que gestiona un servei pot anar més enllà del municipi.',
          repte('Tres escales en un cas', 'Situem el municipi de Girona dins de la província de Girona i dins de Catalunya. Dibuixa tres contorns encaixats, posa-hi els noms i explica què significa cada contorn.')),
      ],
      guia: ['Comença pel municipi.', 'Envolta’l amb la província.', 'Marca la comunitat i comprova què indica cada nom.'],
      ampliacio: [repte('I si els límits coincideixen?', 'Compara en un mapa polític una comunitat uniprovincial i Catalunya. Explica per què veure una sola línia al mapa no vol dir que els dos nivells siguin sempre el mateix.')],
    });

  fitxa(espanya, 'M083', 'monarquia-parlamentaria', 'Com es forma un govern en una monarquia parlamentària?',
    'Després d’unes eleccions generals s’obre un període de converses. Per què el resultat de les urnes encara ha de passar per un debat al Congrés?', {
      descripcio: 'Explica eleccions, investidura, legislatura i el paper constitucional de la Corona.',
      curriculum: [['civica', 'investidura', 'Distingeix elecció de representants, investidura i funcions constitucionals.']],
      fonts: [constitucio, ['Congrés dels Diputats · Funcions', 'https://www.congreso.es/es/cem/func']],
      coverFigure: 'situar-la-corona-dins-el-sistema',
      figures: [
        {
          id: 'situar-la-corona-dins-el-sistema', section: 'sistema', name: "Situar la Corona dins el sistema", ratio: 2280 / 1230,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m083/situar-la-corona-dins-el-sistema.png', thumbnail: 'illustracions/m083/miniatures/situar-la-corona-dins-el-sistema.jpg',
          alt: "Tres targetes distingeixen la Corona, el Parlament i el Govern. Una fletxa porta el vot ciutadà al Parlament.",
          caption: "La ciutadania elegeix el Congrés i la majoria del Senat a les eleccions generals.",
          credit: "Món a mà · Constitució espanyola, articles 56, 66, 68, 69 i 97.",
        },
        {
          id: 'de-les-eleccions-a-un-govern', section: 'investidura', name: "De les eleccions a un govern", ratio: 2280 / 1110,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m083/de-les-eleccions-a-un-govern.png', thumbnail: 'illustracions/m083/miniatures/de-les-eleccions-a-un-govern.jpg',
          alt: "Quatre passos mostren les eleccions, la proposta del rei, el vot de confiança al Congrés i el nomenament si hi ha confiança.",
          caption: "Segueix per separat el vot ciutadà i el vot d’investidura. El nomenament arriba quan el Congrés dona la confiança.",
          credit: "Món a mà · Constitució espanyola, articles 68 i 99.",
        },
      ],
      apartats: [
        apartat('sistema', 'La Constitució reparteix funcions',
          'Espanya és una **monarquia parlamentària**. El rei és el cap de l’Estat i exerceix les funcions que li atribueix la Constitució. El Govern dirigeix la política.',
          'La ciutadania amb dret de vot elegeix els diputats i bona part dels senadors. El mandat de les cambres dura fins a quatre anys, amb possibilitat de dissolució anticipada. Aquest període s’anomena **legislatura**.'),
        apartat('investidura', 'Del vot a la formació del Govern',
          'En la **investidura**, el Congrés debat i vota si dona confiança a la candidatura a la presidència del Govern.',
          'El rei proposa una candidatura després de consultar representants dels grups polítics. Si el Congrés li dona la confiança, el rei nomena la persona que presidirà el Govern.',
          repte('Qui intervé en cada pas?', 'Escriu en ordre «eleccions», «debat i votació al Congrés» i «nomenament». Afegeix qui intervé principalment en cada pas.')),
      ],
      guia: ['Assenyala qui elegeix els diputats.', 'Troba la cambra que vota la investidura.', 'Marca qui fa el nomenament.'],
      ampliacio: [repte('Per què es parla d’acords?', 'En un Congrés imaginari hi ha molts grups i cap té prou escons per donar suport tot sol a una candidatura. Explica per què les converses entre grups poden influir en el resultat.')],
    });

  fitxa(espanya, 'M084', 'corts-i-lleis', 'Què fan el Congrés i el Senat amb una proposta de llei?',
    'Una proposta per regular els residus arriba a les Corts Generals. Seguirem què hi pot passar abans que es publiqui la llei.', {
      descripcio: 'Compara les dues cambres de les Corts i segueix una tramitació legislativa simplificada.',
      curriculum: [['civica', 'proces', 'Segueix la funció de les Corts Generals i el recorregut d’una proposta de llei.']],
      fonts: [constitucio, ['Congrés dels Diputats · Funció legislativa', 'https://www.congreso.es/es/cem/fleg'], ["Congrés dels Diputats · L’hemicicle","https://blog.congreso.es/hemiciclo-espacio-debate/"], ["Senat · L’hemicicle actual","https://senadocultural.senado.es/web/senadocultural/hemiciclo1"]],
      coverFigure: 'dues-cambres-una-mateixa-proposta',
      figures: [
        {
          id: 'dues-cambres-una-mateixa-proposta', section: 'cambres', name: "Dues cambres, una mateixa proposta", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m084/dues-cambres-una-mateixa-proposta-pla.png', thumbnail: 'illustracions/m084/miniatures/dues-cambres-una-mateixa-proposta-pla.jpg',
              alt: "Plantes simplificades del Congrés i el Senat amb la tribuna, els escons i dues còpies de la mateixa targeta de proposta.",
              caption: "Les plantes esquemàtiques situen els escons i la tribuna. Segueix la targeta de la proposta del Congrés al Senat.",
              credit: "Món a mà · Plantes esquemàtiques a partir de les referències oficials de les dues cambres.",
            },
            atles: {
              src: 'illustracions/m084/dues-cambres-una-mateixa-proposta-atles.png', thumbnail: 'illustracions/m084/miniatures/dues-cambres-una-mateixa-proposta-atles.jpg',
              alt: "Dues sessions reconstruïdes, al Congrés amb escons vermells i al Senat en un hemicicle de fusta. Hi passa la mateixa targeta.",
              caption: "Reconstrucció didàctica de dues sessions. La targeta dels contenidors representa la mateixa proposta quan arriba al Senat.",
              credit: "Món a mà · Il·lustració generada i retolada en edició. Referències visuals oficials del Congrés i del Senat.",
            },
          },
        },
        {
          id: 'quan-el-text-torna-amb-canvis', section: 'proces', name: "Quan el text torna amb canvis", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m084/quan-el-text-torna-amb-canvis.png', thumbnail: 'illustracions/m084/miniatures/quan-el-text-torna-amb-canvis.jpg',
          alt: "El Congrés aprova un text inicial. El Senat el revisa i, si hi afegeix esmenes, el text torna al Congrés.",
          caption: "Exemple inventat. El Senat proposa un termini de sis mesos i el Congrés decideix si l’incorpora al text.",
          credit: "Món a mà · Constitució espanyola, article 90, i Congrés dels Diputats.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Dues plantes ajuden a situar els escons i la tribuna i a seguir una mateixa proposta." },
        { id: 'atles', label: 'Atles', description: "Dues sessions reconstruïdes mostren la paraula i la feina des de dins de les cambres." },
      ],
      apartats: [
        apartat('cambres', 'Dues cambres i diverses funcions',
          'Les **Corts Generals** estan formades pel **Congrés dels Diputats** i el **Senat**. Aproven lleis i pressupostos i controlen l’acció del Govern.',
          'La Constitució defineix el Senat com a cambra de representació territorial. El Congrés té funcions pròpies com la votació de la investidura.'),
        apartat('proces', 'Llegir, modificar i votar',
          'En la tramitació habitual, el **Congrés** debat i aprova un text i el remet al **Senat**, que el pot aprovar, esmenar o vetar.',
          'Una **esmena** proposa canviar una part del text. Si el Senat hi introdueix esmenes o el veta, el Congrés torna a intervenir segons les regles aplicables. Una vegada aprovada, la llei es publica al Butlletí Oficial de l’Estat.',
          repte('Una proposta de canvi', 'El text diu que els contenidors s’instal·laran sense indicar la data. Escriu una esmena que hi afegeixi un termini i explica com canviaria la proposta.')),
      ],
      guia: ['Escriu els noms de les dues cambres.', 'Assenyala en què consisteix una esmena.', 'Indica on es publica la llei.'],
      ampliacio: [repte('Controlar l’aplicació', 'Mesos després, uns contenidors encara no s’han instal·lat. Escriu una pregunta concreta que un diputat podria adreçar al Govern i diferencia-la d’una esmena al text de la llei.')],
    });

  const europa = itinerari('europa-i-ue', 'Europa i la Unió Europea', 'Geografia');
  const tractats = ['Unió Europea · Tractats fundacionals', 'https://european-union.europa.eu/principles-countries-history/principles-and-values/founding-agreements_en'];
  const institucions = ['Unió Europea · Institucions i organismes', 'https://european-union.europa.eu/institutions-law-budget/institutions-and-bodies/types-institutions-and-bodies_es'];
  const schengen = ['Consell de la UE · L’espai Schengen', 'https://www.consilium.europa.eu/en/policies/schengen-area/'];
  const euro = ['Unió Europea · Països que fan servir l’euro', 'https://european-union.europa.eu/institutions-law-budget/euro/countries-using-euro_es'];

  fitxa(europa, 'M085', 'europa-al-planisferi', 'On situem Europa al planisferi?',
    'En un mapa físic, Europa i Àsia apareixen unides per terra. En molts planisferis, en canvi, s’hi dibuixen com a continents diferents. Com es tria el límit?', {
      descripcio: 'Situa Europa entre els continents i interpreta els límits i les convencions dels planisferis.',
      curriculum: [['cartografia', 'limits', 'Situa Europa al planisferi i interpreta una convenció cartogràfica.']],
      fonts: [['ICGC · El món en català', 'https://www.icgc.cat/ca/Eines-i-visors/Visors/Didactics-i-ludics/El-Mon-en-catala'], ["Natural Earth · Cartografia de domini públic","https://www.naturalearthdata.com/about/terms-of-use/"], ["Oficina de Publicacions de la UE · Europa, geografia i pertinença política","https://publications.europa.eu/resource/cellar/85452815-51f6-4d84-926c-8230d55385d6.0001.02/DOC_1"]],
      coverFigure: 'europa-en-dos-mapamundis',
      figures: [
        {
          id: 'europa-en-dos-mapamundis', section: 'continents', name: "Europa en dos mapamundis", ratio: 2280 / 1030,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m085/europa-en-dos-mapamundis.png', thumbnail: 'illustracions/m085/miniatures/europa-en-dos-mapamundis.jpg',
          alt: "Dos planisferis amb els meridians centrals a 0 graus i 140 graus est. Una marca identifica Europa en tots dos.",
          caption: "Tots dos mapes tenen la mateixa projecció i destaquen Europa amb el mateix contorn. El meridià central canvia.",
          credit: "Món a mà · Cartografia adaptada de Natural Earth (domini públic).",
        },
        {
          id: 'els-limits-entre-europa-i-asia', section: 'limits', name: "Els límits entre Europa i Àsia", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m085/els-limits-entre-europa-i-asia.png', thumbnail: 'illustracions/m085/miniatures/els-limits-entre-europa-i-asia.jpg',
          alt: "Mapa físic d’Euràsia amb Europa tramada i el límit discontinu pels Urals, el riu Ural, la mar Càspia i el Caucas.",
          caption: "El traç discontinu mostra una convenció geogràfica. Al Caucas segueix aproximadament la divisòria principal.",
          credit: "Món a mà · Cartografia adaptada de Natural Earth (domini públic). Convenció de l’Oficina de Publicacions de la UE i de l’IPCC.",
        },
      ],
      apartats: [
        apartat('continents', 'Grans divisions del món',
          'En una convenció habitual a l’escola distingim sis **continents**: Àfrica, Amèrica, Antàrtida, Àsia, Europa i Oceania.',
          'Alguns mapes separen Amèrica del Nord i Amèrica del Sud i en compten set. En un planisferi, la llegenda i els noms indiquen quin criteri es fa servir.'),
        apartat('limits', 'Una part d’una gran massa de terra',
          'Europa és a l’oest d’**Euràsia**, la massa de terra que comparteix amb Àsia. Els **Urals** formen part d’un límit convencional entre totes dues.',
          'L’Atlàntic banya l’oest d’Europa i la Mediterrània en banya el sud. A l’est, el límit es dibuixa amb criteris geogràfics acordats i hi ha zones, com el Caucas, on es poden trobar representacions diferents.',
          repte('Dibuixa un mapa esquemàtic', 'Situa Europa, Àsia i Àfrica en tres formes senzilles. Escriu «Atlàntic» a l’oest d’Europa i «Mediterrània» entre Europa i Àfrica.')),
      ],
      guia: ['Posa Àsia a l’est d’Europa.', 'Situa Àfrica al sud de la Mediterrània.', 'Escriu el nom de l’oceà que queda a l’oest.'],
      ampliacio: [repte('Dos planisferis, dos recomptes', 'Un mapa compta sis continents i un altre en compta set. Identifica una convenció que pugui explicar el canvi i què es manté igual sobre la superfície terrestre.')],
    });

  fitxa(europa, 'M086', 'paisos-europeus-al-mapa', 'Nou països europeus i les seves capitals',
    'Un equip prepara una ruta per diferents llocs d’Europa. Amb les capitals i les pistes de la taula podràs ordenar el viatge al mapa.', {
      descripcio: 'Localitza nou països, compara posicions i diferencia Europa i pertinença a la UE.',
      curriculum: [['cartografia', 'paisos', 'Situa països europeus amb ajuda de capitals, illes i fronteres terrestres.']],
      fonts: [
        ['Unió Europea · Perfils dels estats membres', 'https://european-union.europa.eu/principles-countries-history/eu-countries_en'],
        ['ICGC · El món en català', 'https://www.icgc.cat/ca/Eines-i-visors/Visors/Didactics-i-ludics/El-Mon-en-catala'], ["Natural Earth · Cartografia de domini públic","https://www.naturalearthdata.com/about/terms-of-use/"]],
      coverFigure: 'nou-paisos-i-nou-punts-de-capital',
      figures: [
        {
          id: 'nou-paisos-i-nou-punts-de-capital', section: 'paisos', name: "Nou països i nou punts de capital", ratio: 2280 / 1370,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m086/nou-paisos-i-nou-punts-de-capital.png', thumbnail: 'illustracions/m086/miniatures/nou-paisos-i-nou-punts-de-capital.jpg',
          alt: "Mapa europeu amb nou capitals marcades amb punts. Els números remeten a la clau de països i capitals.",
          caption: "Cada punt marca una capital. Llegeix el número de la crida per relacionar-lo amb el país i la ciutat.",
          credit: "Món a mà · Cartografia adaptada de Natural Earth (domini públic).",
        },
        {
          id: 'un-mateix-territori-en-dos-criteris', section: 'pertinenca', name: "Un mateix territori en dos criteris", ratio: 2280 / 1300,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m086/un-mateix-territori-en-dos-criteris.png', thumbnail: 'illustracions/m086/miniatures/un-mateix-territori-en-dos-criteris.jpg',
          alt: "Dos mapes amb el mateix retall comparen Europa geogràfica i els membres de la UE. Es marquen el Regne Unit, Suïssa i Andorra.",
          caption: "La trama mostra el criteri de cada llegenda. Les tres crides situen el Regne Unit, Suïssa i Andorra als dos mapes.",
          credit: "Món a mà · Cartografia adaptada de Natural Earth (domini públic). Membres segons la Unió Europea, consulta del 28 de novembre de 2026.",
        },
      ],
      apartats: [
        apartat('paisos', 'Localitza les capitals i comprova la posició',
          'Una **capital** és una ciutat on se situen institucions de govern. Per trobar un país, combina el nom amb alguna pista de situació o de frontera.',
          taula(['País', 'Capital', 'Pista al mapa'], [
            ['Portugal', 'Lisboa', 'A l’oest de la península Ibèrica.'],
            ['França', 'París', 'Al nord dels Pirineus.'],
            ['Andorra', 'Andorra la Vella', 'Als Pirineus, entre França i Espanya.'],
            ['Bèlgica', 'Brussel·les', 'Al nord de França.'],
            ['Alemanya', 'Berlín', 'A l’est de Bèlgica.'],
            ['Suïssa', 'Berna', 'Als Alps, al nord d’Itàlia.'],
            ['Itàlia', 'Roma', 'Amb una península que s’endinsa a la Mediterrània.'],
            ['Grècia', 'Atenes', 'Al sud de la península Balcànica.'],
            ['Regne Unit', 'Londres', 'Al nord-oest del continent, en territori insular.'],
          ], 25)),
        apartat('pertinenca', 'Què et mostra la llegenda?',
          'El mapa dels **països europeus** abasta un espai més ampli que un mapa dels membres de la **Unió Europea**.',
          'Dels nou països de la taula, Andorra, Suïssa i el Regne Unit són europeus i queden fora de la UE. Els altres sis en són membres.',
          repte('Una ruta de tres parades', 'Ordena França, Andorra i Portugal de nord a sud segons la posició de les capitals. Indica a quin país de la ruta pertany la capital que queda als Pirineus.')),
      ],
      guia: ['Busca a la taula la capital d’Andorra.', 'Troba el país on és Brussel·les.', 'Marca els tres països que no formen part de la UE.'],
      ampliacio: [repte('Dues preguntes, dues llegendes', 'Per estudiar una frontera terrestre i per saber si dos països són membres de la UE, quina informació afegiries a la llegenda de cada mapa?')],
    });

  fitxa(europa, 'M087', 'maastricht-i-lisboa', 'Per què hi ha tractats europeus?',
    'Quan diversos estats acorden unes regles comunes, necessiten dir què volen fer junts i qui podrà prendre les decisions. Això s’escriu en tractats.', {
      descripcio: 'Segueix els tractats de Maastricht i Lisboa i relaciona els símbols amb la cooperació europea.',
      curriculum: [['civica', 'tractats', 'Relaciona la creació i les reformes de la UE amb els tractats.']],
      fonts: [tractats, ['Unió Europea · Símbols', 'https://european-union.europa.eu/principles-countries-history/symbols_en'], ["EUR-Lex · Construcció gràfica de l’emblema, annex II","https://eur-lex.europa.eu/eli/reg_impl/2022/129/2024-01-29/eng"]],
      coverFigure: 'de-maastricht-a-lisboa',
      figures: [
        {
          id: 'de-maastricht-a-lisboa', section: 'tractats', name: "De Maastricht a Lisboa", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m087/de-maastricht-a-lisboa.png', thumbnail: 'illustracions/m087/miniatures/de-maastricht-a-lisboa.jpg',
          alt: "Eix proporcional amb cercles per a les signatures i rombes per a les entrades en vigor de Maastricht i Lisboa.",
          caption: "Cada tractat marca dues dates, la signatura i l’entrada en vigor. Les targetes n’expliquen un efecte.",
          credit: "Món a mà · Dates i efectes segons la Unió Europea.",
        },
        {
          id: 'un-simbol-en-una-cooperacio-concreta', section: 'simbols', name: "Un símbol en una cooperació concreta", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m087/un-simbol-en-una-cooperacio-concreta-pla.png', thumbnail: 'illustracions/m087/miniatures/un-simbol-en-una-cooperacio-concreta-pla.jpg',
              alt: "Esquema de dues escoles del riu Miño o Minho que comparen observacions en un quadern amb la bandera europea.",
              caption: "Projecte imaginari d’una escola de Galícia i una del nord de Portugal. Els dos grups comparteixen què observen a l’aigua del riu.",
              credit: "Món a mà · Emblema dibuixat segons les especificacions de la Unió Europea.",
            },
            atles: {
              src: 'illustracions/m087/un-simbol-en-una-cooperacio-concreta-atles.png', thumbnail: 'illustracions/m087/miniatures/un-simbol-en-una-cooperacio-concreta-atles.jpg',
              alt: "Infants de dues escoles estudien una mostra del Miño o Minho i la comparen amb el quadern. La bandera és a la targeta lateral.",
              caption: "Reconstrucció d’un projecte imaginari. L’alumnat observa una mostra d’aigua i n’anota els resultats en equip.",
              credit: "Món a mà · Il·lustració generada i retolada en edició. Emblema afegit en edició segons l’especificació oficial.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Seguiu què aporta cada escola i com comparteixen el quadern." },
        { id: 'atles', label: 'Atles', description: "Observeu els infants, la mostra d’aigua i les anotacions conjuntes." },
      ],
      apartats: [
        apartat('tractats', 'De la cooperació a la Unió Europea',
          'Un **tractat** és un acord formal entre estats. El tractat de **Maastricht**, en vigor des de 1993, va crear la Unió Europea.',
          'Va reforçar la cooperació i va establir les bases de la unió econòmica i monetària. El tractat de **Lisboa**, en vigor des de 2009, va reformar el funcionament de la UE, inclòs el paper del Parlament en moltes decisions.'),
        apartat('simbols', 'Allò que podem reconèixer sense llegir un tractat',
          'La **bandera europea** té dotze estrelles sobre fons blau. L’**himne europeu** fa servir la melodia de l’Oda a l’alegria de Beethoven.',
          'Les estrelles es mantenen en nombre de dotze quan canvia el nombre d’estats membres. Els símbols es fan servir en actes i espais públics.',
          repte('Un tractat o un símbol?', 'Escriu un peu per a una imatge de la bandera i una frase per explicar què va aportar Maastricht. Quina de les dues peces permet entendre qui pot prendre decisions?')),
      ],
      guia: ['Busca quin tractat va crear la UE.', 'Digues quin tractat va reformar-ne el funcionament.', 'Compta quantes estrelles té la bandera.'],
      ampliacio: [repte('Signar i entrar en vigor', 'Maastricht es va signar el 1992 i va entrar en vigor el 1993. Explica quina data posaries en una cronologia de la signatura i quina en una cronologia de les normes aplicables.')],
    });

  fitxa(europa, 'M088', 'schengen-i-moneda', 'Una frontera i una moneda expliquen coses diferents',
    'En una ruta per Europa pots canviar de moneda sense sortir de l’espai Schengen. Com pot passar?', {
      descripcio: 'Compara pertinença a la UE, controls fronterers a Schengen i ús de la moneda.',
      curriculum: [['civica', 'comparar', 'Distingeix polítiques europees amb participants i finalitats diferents.']],
      fonts: [schengen, euro,
        ["Banc Central Europeu · Països de la zona euro","https://www.ecb.europa.eu/euro/intro/html/index.en.html"],
        ["Natural Earth · Límits administratius i condicions d’ús","https://www.naturalearthdata.com/about/terms-of-use/"],
      ],
      coverFigure: 'la-frontera-en-un-viatge-concret',
      figures: [
        { id: 'la-frontera-en-un-viatge-concret', section: 'schengen', name: "La frontera en un viatge concret", ratio: 2280 / 1220,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m088/la-frontera-en-un-viatge-concret.png', thumbnail: 'illustracions/m088/miniatures/la-frontera-en-un-viatge-concret.jpg',
          alt: "Mapa del trajecte esquemàtic de Lió a Ginebra. França i Suïssa comparteixen la trama de Schengen. La moneda passa de l’euro al franc suís.",
          caption: "El trajecte travessa una frontera estatal dins de Schengen i canvia de moneda. La línia indica la relació entre les dues ciutats.",
          credit: "Món a mà · Cartografia de Natural Earth, domini públic. Pertinença i moneda contrastades amb el Consell de la UE i el BCE.",
        },
        { id: 'tres-criteris-sobre-els-mateixos-paisos', section: 'comparar', name: "Tres criteris sobre els mateixos països", ratio: 2280 / 1235,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m088/tres-criteris-sobre-els-mateixos-paisos.png', thumbnail: 'illustracions/m088/miniatures/tres-criteris-sobre-els-mateixos-paisos.jpg',
          alt: "Taula amb França, Suïssa i Irlanda. França és a la UE i a Schengen i usa l’euro. Suïssa és a Schengen i usa el franc suís. Irlanda és a la UE i usa l’euro.",
          caption: "Llegeix cada columna per separat. Dos països poden coincidir en un criteri i diferir en un altre.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
      ],
      apartats: [
        apartat('schengen', 'Travessar fronteres interiors',
          'L’**espai Schengen** permet passar habitualment les fronteres interiors sense controls fronterers sistemàtics. De vegades es poden restablir controls temporals.',
          'Hi participen estats membres de la UE i també alguns que no en són, com Suïssa. Viatjar pot continuar requerint documentació.'),
        apartat('comparar', 'Quina moneda s’hi fa servir?',
          'L’**euro** és la moneda comuna dels estats de la UE que l’han adoptat. La **zona euro** i Schengen tenen propòsits i membres diferents.',
          taula(['País', 'UE', 'Schengen', 'Moneda oficial'], [
            ['França', 'Sí', 'Sí', 'Euro'],
            ['Suïssa', 'No', 'Sí', 'Franc suís'],
            ['Irlanda', 'Sí', 'No', 'Euro'],
          ], 25),
          repte('Tria dues columnes', 'Compara França i Suïssa per explicar el cas de l’inici. Fes servir la columna de Schengen i la de moneda.')),
      ],
      guia: ['Troba «Suïssa» a la taula.', 'Comprova si és a Schengen.', 'Digues quina moneda s’hi utilitza.'],
      ampliacio: [repte('Quina font comprovaries abans de viatjar?', 'Explica per què cal consultar fonts diferents per preparar la documentació del viatge i per saber en quina moneda es paga.')],
    });

  fitxa(europa, 'M089', 'institucions-ue', 'Qui proposa, qui acorda i qui revisa a la UE?',
    'Un projecte europeu vol reduir residus d’envasos. Hi intervenen institucions de diferents maneres. Seguirem el paper de cadascuna.', {
      descripcio: 'Diferencia institucions europees i les seves funcions legislatives, judicials i de control.',
      curriculum: [['civica', 'llei', 'Identifica les institucions de la UE i segueix un procés legislatiu simplificat.']],
      fonts: [institucions,
        ["Parlament Europeu · Procediment legislatiu ordinari","https://www.europarl.europa.eu/olp/en/ordinary-legislative-procedure/overview"],
        ["Tribunal de Justícia de la Unió Europea","https://curia.europa.eu/"],
        ["Defensor del Poble Europeu · Què fem","https://www.ombudsman.europa.eu/en/what-we-do"],
        ["Banc Central Europeu · Política monetària","https://www.ecb.europa.eu/mopo/html/index.en.html"],
      ],
      coverFigure: 'qui-fa-cada-pas-duna-llei-europea',
      figures: [
        { id: 'qui-fa-cada-pas-duna-llei-europea', section: 'llei', name: "Qui fa cada pas d’una llei europea?", ratio: 2280 / 1205,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m089/qui-fa-cada-pas-duna-llei-europea.png', thumbnail: 'illustracions/m089/miniatures/qui-fa-cada-pas-duna-llei-europea.jpg',
          alt: "La Comissió proposa un text sobre envasos. Les fletxes el porten al Parlament Europeu i al Consell de la UE. Les dues institucions han d’acordar el mateix text.",
          caption: "L’esquema mostra el procediment ordinari simplificat i permet seguir una mateixa proposta.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
        { id: 'qui-revisa-jutja-o-controla', section: 'altres', name: "Qui revisa, jutja o controla?", ratio: 2280 / 1170,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m089/qui-revisa-jutja-o-controla.png', thumbnail: 'illustracions/m089/miniatures/qui-revisa-jutja-o-controla.jpg',
          alt: "Tres targetes connecten la interpretació d’una norma amb el Tribunal de Justícia, una queixa amb el Defensor del Poble i la política monetària amb el BCE.",
          caption: "Cada targeta planteja una situació i assenyala una funció diferent.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
      ],
      apartats: [
        apartat('llei', 'De la proposta a la decisió',
          'En el procediment més habitual, la **Comissió Europea** proposa una norma i el **Parlament Europeu** i el **Consell de la UE** l’han d’acordar.',
          'El Parlament reuneix representants elegits per la ciutadania. Al Consell de la UE es troben ministres dels països membres i la composició canvia segons el tema. El **Consell Europeu** reuneix caps d’estat o de govern per fixar grans orientacions.'),
        apartat('altres', 'Justícia, queixes i moneda',
          'El **Tribunal de Justícia de la Unió Europea** vetlla per la interpretació i aplicació del dret de la UE.',
          'El **Defensor del Poble Europeu** examina queixes per mala administració en institucions i organismes de la UE. El **Banc Central Europeu** dirigeix la política monetària de la zona euro i té com a objectiu principal l’estabilitat dels preus.',
          repte('Qui hi intervé?', 'Relaciona cada acció amb una institució: proposar una norma, acordar-la entre dues institucions i examinar una possible mala administració.')),
      ],
      guia: ['Busca qui fa la proposta.', 'Escriu els dos noms que l’han d’acordar habitualment.', 'Troba qui estudia queixes sobre l’administració europea.'],
      ampliacio: [repte('Dos noms molt semblants', 'En un titular s’hi llegeix «El Consell acorda prioritats generals». En un altre, «Els ministres negocien la norma». Explica quin consell és probable que aparegui en cada cas i quina pista t’ho indica.')],
    });

  fitxa(europa, 'M090', 'participacio-i-democracia-ue', 'A qui votem i com podem intervenir a Europa?',
    'Un grup vol que una proposta ambiental arribi a les institucions europees. A qui va poder votar la ciutadania i quines vies hi ha entre eleccions?', {
      descripcio: 'Compara vies directes i indirectes de representació, transparència i participació a la UE.',
      curriculum: [['civica', 'participacio', 'Valora la representació i els mecanismes de participació i control democràtic a la UE.']],
      fonts: [
        institucions,
        ['Parlament Europeu · Eleccions', 'https://www.europarl.europa.eu/at-your-service/en/be-heard/elections'],
        ['Parlament Europeu · Iniciativa ciutadana europea', 'https://www.europarl.europa.eu/factsheets/en/sheet/149/tratado-de-lisboa'],
        ["Parlament Europeu · Elecció directa","https://www.europarl.europa.eu/meps/en/home"],
        ["Parlament Europeu · Organització i funcionament","https://www.europarl.europa.eu/factsheets/en/sheet/20/the-european-parliament-organisation-and-operation"],
        ["Comissió Europea · Consultes","https://commission.europa.eu/about/service-standards-and-principles/transparency/consultations_en"],
        ["Parlament Europeu · Peticions","https://www.europarl.europa.eu/petitions/en/home"],
      ],
      coverFigure: 'tres-formes-dintervenir-en-un-tema-public',
      figures: [
        { id: 'dos-camins-del-vot-a-europa', section: 'vots', name: "Dos camins del vot a Europa", ratio: 2280 / 1180,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m090/dos-camins-del-vot-a-europa.png', thumbnail: 'illustracions/m090/miniatures/dos-camins-del-vot-a-europa.jpg',
          alt: "La primera fila va de la ciutadania al Parlament a través de les eleccions europees i usa un traç continu. La segona usa un traç discontinu i passa pels governs dels estats.",
          caption: "Segueix qui rep el vot i qui representa els governs al Consell de la UE. La segona fila resumeix enllaços institucionals.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
        { id: 'tres-formes-dintervenir-en-un-tema-public', section: 'participacio', name: "Tres formes d’intervenir en un tema públic", ratio: 2280 / 1280,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m090/tres-formes-dintervenir-en-un-tema-public-pla.png', thumbnail: 'illustracions/m090/miniatures/tres-formes-dintervenir-en-un-tema-public-pla.jpg',
              alt: "Tres recorreguts descriuen què desencadena una consulta pública, una petició i una decisió informada.",
              caption: "El Pla permet triar un recorregut i identificar l’acció i les persones o institucions implicades.",
              credit: "Món a mà · Dibuix didàctic i retolació editable.",
            },
            atles: {
              src: 'illustracions/m090/tres-formes-dintervenir-en-un-tema-public-atles.png', thumbnail: 'illustracions/m090/miniatures/tres-formes-dintervenir-en-un-tema-public-atles.jpg',
              alt: "Tres alumnes i una mestra al voltant d’una taula. El punt 1 marca l’ordinador amb la informació i el punt 2 marca el quadern on anoten la proposta.",
              caption: "L’Atles mostra un grup que consulta informació i argumenta una aportació sobre envasos, en una simulació d’aula.",
              credit: "Món a mà · Escena fictícia creada amb generació d’imatge i retolació editable.",
            },
          },
        },
        { id: 'de-diversos-paisos-a-un-grup-parlamentari', section: 'grups', name: "De diversos països a un grup parlamentari", ratio: 2280 / 1170,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m090/de-diversos-paisos-a-un-grup-parlamentari.png', thumbnail: 'illustracions/m090/miniatures/de-diversos-paisos-a-un-grup-parlamentari.jpg',
          alt: "Els representants ficticis A, C i E arriben al grup X des de tres països. B i D van al grup Y. F queda sense grup.",
          caption: "Les lletres identifiquen persones fictícies i les fletxes permeten seguir com s’agrupen.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix qui inicia cada via de participació i què hi pot fer la ciutadania." },
        { id: 'atles', label: 'Atles', description: "Observa com un grup prepara la seva aportació en una simulació d’aula." },
      ],
      apartats: [
        apartat('vots', 'Representació directa i indirecta',
          'La ciutadania elegeix directament el **Parlament Europeu**. Al Consell de la UE i al Consell Europeu la representació arriba a través dels governs dels estats.',
          'El Parlament elegeix la presidència de la Comissió a proposta del Consell Europeu i vota l’aprovació de la Comissió com a conjunt. La cadena és més llarga i això pot dificultar que la ciutadania identifiqui qui respon per una decisió.'),
        apartat('grups', 'Com s’organitza el Parlament',
          'Els **grups polítics** del Parlament Europeu reuneixen representants de diversos països amb afinitats polítiques.',
          'Els grups negocien i voten propostes. Per saber què fa un representant es poden consultar debats, posicions i resultats de votacions publicats.'),
        apartat('participacio', 'Preguntar què podem canviar',
          'A la UE hi ha vies de **participació**, com les peticions al Parlament o la iniciativa ciutadana. Cada via té condicions i efectes propis.',
          'Una iniciativa que compleix els requisits pot demanar a la Comissió que estudiï una proposta dins de les seves competències. Presentar-la no equival a l’aprovació d’una llei.',
          repte('Dibuixa la cadena de decisions', 'Compara com arriba el vot d’una persona al Parlament i com s’hi relaciona un ministre del Consell. Assenyala on seria més fàcil trobar un vot individual i explica què voldries comprovar.')),
      ],
      guia: ['Marca quina institució s’elegeix directament.', 'Assenyala d’on venen els ministres del Consell.', 'Troba una via de participació entre eleccions.'],
      ampliacio: [repte('Què faria més visible la decisió?', 'Tria un pas de la tramitació d’una norma. Proposa una dada que s’hauria de poder consultar i explica com ajudaria a identificar qui va defensar o canviar la proposta.')],
    });


  const historia = itinerari('mirar-el-passat', 'Com llegim els canvis del passat?', 'Història i patrimoni');
  const fontsHistoriques = ['Arxiu Nacional de Catalunya · Les fonts de la història', 'https://anc.gencat.cat/ca/aprendre/dossiers-didactics/les-fonts-de-la-historia'];
  const museuHistoria = ['Museu d’Història de Catalunya · Exposició permanent', 'https://www.mhcat.cat/exposicions/la_memoria_d_un_pais'];

  fitxa(historia, 'M091', 'llegir-el-temps-historic', 'Una línia del temps per entendre què va canviar',
    'Un mercat, una estació i una biblioteca poden haver inaugurat en moments diferents. Com podem veure quants anys van passar i què coincidia?', {
      descripcio: 'Llegeix una cronologia a escala i diferencia ordre, durada, simultaneïtat i causes.',
      curriculum: [['passat', 'lectura', 'Fa servir l’escala i les fites d’una línia del temps per descriure canvis.']],
      fonts: [fontsHistoriques],
      coverFigure: 'llegir-durades-en-un-eix-proporcional',
      figures: [
        { id: 'llegir-durades-en-un-eix-proporcional', section: 'escala', name: "Llegir durades en un eix proporcional", ratio: 2280 / 1165,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m091/llegir-durades-en-un-eix-proporcional.png', thumbnail: 'illustracions/m091/miniatures/llegir-durades-en-un-eix-proporcional.jpg',
          alt: "Eix de 1920 a 1970 dividit en sis marques equidistants. El mercat obre el 1920, l’estació el 1940 i la biblioteca el 1960. Un interval de vint anys mesura el doble que un de deu.",
          caption: "Totes les dècades ocupen la mateixa amplada. El tram entre l’estació i la biblioteca dura vint anys.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
        { id: 'que-passava-alhora', section: 'lectura', name: "Què passava alhora?", ratio: 2280 / 1185,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m091/que-passava-alhora.png', thumbnail: 'illustracions/m091/miniatures/que-passava-alhora.jpg',
          alt: "El mercat funciona del 1920 al 1970. L’estació obre el 1940 i consta que funciona el 1950. Una trama cobreix el tram de 1940 a 1950 i l’eix de totes dues bandes és comú.",
          caption: "El cas permet identificar la coincidència del mercat i l’estació almenys fins a l’observació del 1950.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
      ],
      apartats: [
        apartat('escala', 'Una mateixa distància representa el mateix temps',
          'En una **línia del temps a escala**, distàncies iguals representen la mateixa durada. Una fita marca un fet i un tram pot representar un període.',
          'Una **dècada** dura deu anys. Un **segle** en dura cent. El segle XX va del 1901 al 2000 i el segle XXI va començar el 2001.'),
        apartat('lectura', 'Abans, després i al mateix temps',
          'La **successió** ens diu en quin ordre passen els fets. La **simultaneïtat** ens ajuda a veure processos que coincideixen.',
          'En un exemple inventat, el mercat obre el 1920, l’estació el 1940 i la biblioteca el 1960. El mercat va funcionar fins al 1970. El 1950 l’estació i el mercat ja funcionaven alhora.',
          repte('Dibuixa i interpreta', 'Fes una línia amb una marca cada deu anys entre 1920 i 1970. Col·loca-hi les obertures i marca el tram de funcionament del mercat. Quants anys separen l’estació i la biblioteca?')),
      ],
      guia: ['Fes sis marques amb la mateixa separació.', 'Escriu els anys del 1920 al 1970.', 'Marca l’obertura del mercat i la de l’estació.'],
      ampliacio: [repte('Passar abans no demostra ser-ne la causa', 'Algú afirma que l’estació va provocar l’obertura de la biblioteca perquè és anterior. Proposa un document o una dada que podria ajudar a comprovar si hi ha una relació.')],
    });

  fitxa(historia, 'M092', 'fonts-del-passat', 'Què en sabem i amb quines proves?',
    'Una fotografia d’un mercat i un llibre publicat molts anys més tard en parlen de maneres diferents. Què podem preguntar a cadascun?', {
      descripcio: 'Distingeix fonts primàries i secundàries i contrasta la informació que aporten.',
      curriculum: [['passat', 'contrastar', 'Identifica, contextualitza i contrasta fonts per respondre una pregunta històrica.']],
      fonts: [fontsHistoriques],
      coverFigure: 'una-peca-una-fotografia-i-allo-que-ens-expliquen',
      figures: [
        { id: 'una-peca-una-fotografia-i-allo-que-ens-expliquen', section: 'primaries', name: "Una peça, una fotografia i allò que ens expliquen", ratio: 2280 / 1280,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m092/una-peca-una-fotografia-i-allo-que-ens-expliquen-pla.png', thumbnail: 'illustracions/m092/miniatures/una-peca-una-fotografia-i-allo-que-ens-expliquen-pla.jpg',
              alt: "Taula de tres fonts fictícies, una fotografia, un avís i una placa de parada. Cada fila indica la data, l’autoria i un detall observable.",
              caption: "La taula permet distingir la procedència i la informació que aporta cada font del cas inventat.",
              credit: "Món a mà · Fonts recreades. Fotografia fictícia generada per al cas.",
            },
            atles: {
              src: 'illustracions/m092/una-peca-una-fotografia-i-allo-que-ens-expliquen-atles.png', thumbnail: 'illustracions/m092/miniatures/una-peca-una-fotografia-i-allo-que-ens-expliquen-atles.jpg',
              alt: "Una fotografia fictícia mostra parades al carrer, un avís recreat indica dimecres i dissabtes de vuit a una, i una placa recreada porta el número dotze.",
              caption: "L’Atles acosta els fragments i identifica la fotografia i els objectes com a recreacions del cas.",
              credit: "Món a mà · Fotografia fictícia amb generació d’imatge, avís i placa de producció pròpia.",
            },
          },
        },
        { id: 'dues-fonts-poden-coincidir-nomes-en-part', section: 'contrastar', name: "Dues fonts poden coincidir només en part", ratio: 2280 / 1210,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m092/dues-fonts-poden-coincidir-nomes-en-part.png', thumbnail: 'illustracions/m092/miniatures/dues-fonts-poden-coincidir-nomes-en-part.jpg',
          alt: "La fotografia fictícia mostra parades un dissabte. L’avís recreat anuncia mercat dimecres i dissabte. Tres preguntes demanen coincidències, diferències i què falta aclarir.",
          caption: "La fotografia mostra un dissabte concret. L’avís permet formular una pregunta sobre què passava realment els dimecres.",
          credit: "Món a mà · Fotografia fictícia i document recreat per a l’activitat.",
        },
        { id: 'quines-fonts-hi-ha-darrere-duna-explicacio', section: 'secundaries', name: "Quines fonts hi ha darrere d’una explicació?", ratio: 2280 / 1200,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m092/quines-fonts-hi-ha-darrere-duna-explicacio.png', thumbnail: 'illustracions/m092/miniatures/quines-fonts-hi-ha-darrere-duna-explicacio.jpg',
          alt: "Dues frases d’un llibre fictici de 1980 enllacen amb la fotografia i l’avís del mercat de 1920, tots dos recreats.",
          caption: "Distingeix les afirmacions del llibre i busca quina font dona suport a cadascuna.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara les dades i la informació observable de tres fonts recreades." },
        { id: 'atles', label: 'Atles', description: "Examina els fragments recreats i el detall que aporta cada font." },
      ],
      apartats: [
        apartat('primaries', 'Pistes directes sobre el que estudiem',
          'Una **font primària** aporta un testimoni directe del fet o del temps que estudiem, com una fotografia de l’època, un objecte, un document o un record de qui ho va viure.',
          'Una fotografia pot mostrar les parades de mercat que queden dins l’enquadrament. Ens parla menys de què passava en un altre carrer o de qui no surt a la imatge.'),
        apartat('secundaries', 'Interpretacions elaborades després',
          'Una **font secundària** interpreta, explica o resumeix uns fets a partir d’altres fonts. Un estudi històric sovint n’és un exemple.',
          'Un llibre que compara diverses fotografies i registres pot explicar un canvi de llarg recorregut. També podem preguntar quines proves ha triat i quines en falten.'),
        apartat('contrastar', 'Fes una pregunta que es pugui investigar',
          'Per **contrastar** fonts, compara què diu cadascuna, qui l’ha produït, quan i per a quin propòsit.',
          repte('Hi havia parades cada dia?', 'Una fotografia mostra moltes parades un dissabte. Quina altra font buscàries per saber si el mercat també obria entre setmana? Explica què hi buscaries.')),
      ],
      guia: ['Anota què mostra la fotografia.', 'Assenyala quina dada només correspon a dissabte.', 'Tria un altre document que pugui indicar els horaris.'],
      ampliacio: [repte('Depèn de la pregunta', 'Un llibre del 1980 explica un mercat del 1920. Per a quina pregunta seria una font secundària i per a quina pregunta sobre l’any 1980 es podria convertir en font primària?')],
    });

  fitxa(historia, 'M093', 'edats-i-perioditzacio', 'Per què posem noms a les edats de la història?',
    'Si separes la història en edats pots orientar-te millor, però una data escrita al llibre no transforma tots els llocs alhora.', {
      descripcio: 'Ordena les etapes històriques i interpreta què expliquen i què simplifiquen els seus límits.',
      curriculum: [['passat', 'convencions', 'Relaciona les edats amb processos històrics i reconeix els límits de la periodització.']],
      fonts: [museuHistoria, fontsHistoriques, ["The Metropolitan Museum of Art · Primeres tauletes de Mesopotàmia meridional","https://www.metmuseum.org/art/collection/search/327385"], ["British Museum · Primers testimonis d’escriptura i ossos oraculars, p. 42–43","https://www.britishmuseum.org/sites/default/files/2020-11/British_Museum_Magazine_Autumn2020_reducedsize.pdf"]],
      coverFigure: 'etapes-amb-limits-convencionals',
      figures: [
        {
          id: 'etapes-amb-limits-convencionals', section: 'edats', name: "Etapes amb límits convencionals", ratio: 2280 / 1260,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m093/etapes-amb-limits-convencionals.png', thumbnail: 'illustracions/m093/miniatures/etapes-amb-limits-convencionals.jpg',
          alt: "Dues vistes de la cronologia europea convencional. La primera situa la prehistòria i l’edat antiga. La segona amplia el tram de l’edat mitjana, moderna i contemporània.",
          caption: "La fletxa de la prehistòria indica un tram obert. Compara les dues escales i localitza els límits tramats del 476, 1492 i 1789.",
          credit: "Món a mà · Cronologia europea convencional. Testimonis primerencs d’escriptura segons The Metropolitan Museum of Art.",
        },
        {
          id: 'una-transicio-en-dos-llocs', section: 'convencions', name: "Una transició en dos llocs", ratio: 2280 / 1280,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m093/una-transicio-en-dos-llocs.png', thumbnail: 'illustracions/m093/miniatures/una-transicio-en-dos-llocs.jpg',
          alt: "Dos eixos amb la mateixa escala mostren tauletes protocuneïformes de Mesopotàmia cap al 3300 aC i ossos oraculars d’Anyang cap al 1200 aC.",
          caption: "Les dues dates corresponen a testimonis conservats d’escriptura. Assenyala la diferència en un eix que manté intervals de 500 anys.",
          credit: "Món a mà · The Metropolitan Museum of Art i British Museum.",
        },
      ],
      apartats: [
        apartat('edats', 'Cinc noms per orientar-nos',
          'La **periodització** agrupa el passat en etapes. En una convenció habitual a Europa fem servir prehistòria, edat antiga, edat mitjana, edat moderna i edat contemporània.',
          taula(['Etapa', 'Un exemple de procés o de fet'], [
            ['Prehistòria', 'En alguns llocs es desenvolupa l’agricultura.'],
            ['Edat antiga', 'Roma s’expandeix i més endavant es divideix l’Imperi.'],
            ['Edat mitjana', 'Es transformen les ciutats i les rutes de comerç.'],
            ['Edat moderna', 'S’estenen les connexions transoceàniques.'],
            ['Edat contemporània', 'La industrialització transforma molts treballs.'],
          ], 36)),
        apartat('convencions', 'Què vol dir que una data sigui convencional?',
          'Dates com el **1492** o el **1789** serveixen per marcar transicions en algunes cronologies. Els canvis de la vida quotidiana tenen ritmes diferents segons el lloc i el grup social.',
          'L’escriptura va aparèixer en moments diferents segons la regió. Per això el límit entre prehistòria i edat antiga es pot situar de maneres diferents segons què estudiem.',
          repte('Ordena i explica un exemple', 'Numera les cinc etapes i tria un procés de la taula. Digues si es podria situar amb un sol any o si necessitaries un tram.')),
      ],
      guia: ['Troba la primera i l’última etapa.', 'Busca on apareix Roma.', 'Indica en quina etapa situaries la industrialització.'],
      ampliacio: [repte('Dos territoris, dos ritmes', 'Explica per què fer servir la primera escriptura com a fita dona dues dates si la pràctica comença en segles diferents en dos territoris.')],
    });

  fitxa(historia, 'M094', 'monarquia-i-absolutisme', 'Fins on arribava el poder d’un monarca?',
    'En un retrat de cort, el monarca ocupa el centre i l’envolten símbols de poder. Com comprovem si podia prendre decisions tot sol?', {
      descripcio: 'Introdueix l’absolutisme i investiga la diferència entre mostrar poder i exercir-lo.',
      curriculum: [['passat', 'poder', 'Interpreta l’absolutisme a partir de les institucions i de les fonts de representació.']],
      fonts: [museuHistoria, ['Palau de Versalles · Lluís XIV', 'https://en.chateauversailles.fr/discover/history/great-characters/louis-xiv'], ["Museu del Louvre · Rigaud, retrat de Lluís XIV, INV 7492","https://collections.louvre.fr/ark:/53355/cl010066115"]],
      coverFigure: 'com-es-representa-el-poder',
      figures: [
        {
          id: 'una-decisio-i-els-seus-intermediaris', section: 'poder', name: "Una decisió i els seus intermediaris", ratio: 2280 / 1330,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m094/una-decisio-i-els-seus-intermediaris.png', thumbnail: 'illustracions/m094/miniatures/una-decisio-i-els-seus-intermediaris.jpg',
          alt: "Una contribució passa del monarca al consell i els ministres, als oficials del territori i al registre local.",
          caption: "Exemple esquemàtic. Segueix qui rep la decisió i escriu una condició, un acord o una exempció que en pugui afectar l’aplicació.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'com-es-representa-el-poder', section: 'imatge', name: "Com es representa el poder?", ratio: 2280 / 1330,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m094/com-es-representa-el-poder-pla.png', thumbnail: 'illustracions/m094/miniatures/com-es-representa-el-poder-pla.jpg',
              alt: "Dibuix simplificat del retrat de Lluís XIV amb números a la postura, el ceptre i el cortinatge.",
              caption: "Dibuix a partir del retrat de Rigaud. Busca les tres pistes a la reproducció de l’obra.",
              credit: "Món a mà · Adaptació gràfica del retrat de Hyacinthe Rigaud, 1701, Louvre INV 7492.",
            },
            atles: {
              src: 'illustracions/m094/com-es-representa-el-poder-atles.png', thumbnail: 'illustracions/m094/miniatures/com-es-representa-el-poder-atles.jpg',
              alt: "Retrat de Lluís XIV en vestit de coronació. Un quadre de línia discontínua situa el detall ampliat de la mà i el ceptre.",
              caption: "Observa el ceptre al retrat i al detall ampliat. Els marcs, la fletxa i els rètols s’han afegit per a la lectura.",
              credit: "Hyacinthe Rigaud, Lluís XIV en vestit de coronació, 1701, Museu del Louvre, INV 7492. Reproducció de domini públic via Wikimedia Commons. Retall i rètols de Món a mà.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Localitza la postura, un atribut i el cortinatge en el dibuix simplificat." },
        { id: 'atles', label: 'Atles', description: "Busca les mateixes pistes al retrat i mira de prop la mà amb el ceptre." },
      ],
      apartats: [
        apartat('poder', 'Intentar concentrar les decisions',
          'L’**absolutisme** va ser una forma de govern en què el monarca intentava concentrar bona part del poder en la corona.',
          'Lluís XIV de França és un exemple conegut. El seu govern es presentava al voltant de la figura del rei. Per fer arribar ordres, obtenir impostos i sostenir el govern continuava necessitant col·laboradors i negociacions.'),
        apartat('imatge', 'Un retrat mostra com volien ser vistos',
          'Un **retrat de cort** permet estudiar com es representava el poder. Les lleis i els registres ajuden a saber com s’aplicava una decisió.',
          'Una corona, un tron o un ceptre donen pistes sobre la imatge pública. Un document de cobrament pot indicar qui pagava un impost i qui n’estava exempt.',
          repte('Del retrat al registre', 'Escriu una pregunta que puguis respondre mirant un retrat i una altra que et demani dades sobre una decisió concreta.')),
      ],
      guia: ['Busca quin monarca apareix al text.', 'Assenyala dos objectes que mostren poder.', 'Tria el document adequat per estudiar un impost.'],
      ampliacio: [repte('Posa a prova l’afirmació', 'Si una ordre reial es compleix en una comarca però es negocia en una altra, explica què ens diu això sobre com arribava el poder als territoris.')],
    });

  fitxa(historia, 'M095', 'revolucions-industrials', 'Què canvia quan la feina passa a la fàbrica?',
    'Un carrer conserva la xemeneia d’una antiga fàbrica. Què ens pot explicar sobre l’energia, la feina i la ciutat?', {
      descripcio: 'Compara canvis tecnològics i socials de la industrialització amb exemples de Catalunya.',
      curriculum: [['passat', 'treball', 'Relaciona els canvis industrials amb la feina, la ciutat i les condicions de vida.']],
      fonts: [
        ['Museu d’Història de Catalunya · Vapor i nació', 'https://www.mhcat.cat/exposicions/la_memoria_d_un_pais/vapor_i_nacio'],
        ['Museu d’Història de Catalunya · Els anys elèctrics', 'https://www.mhcat.cat/exposicions/la_memoria_d_un_pais/esbossos/nova_expo_permanent_on_line/els_anys_electrics'], ["MNACTEC · El vapor i la transmissió de la màquina tèxtil","https://procestextil.mnactec.cat/el-vapor/"], ["MNACTEC · Les politges i la corretja","https://procestextil.mnactec.cat/les-politges-i-la-corretja/"], ["MNACTEC · Terrassa i el vapor Aymerich, Amat i Jover","https://procestextil.mnactec.cat/terrassa-i-el-vapor-aymerich-amat-i-jover/"]],
      coverFigure: 'una-maquina-i-lenergia-que-la-fa-moure',
      figures: [
        {
          id: 'una-maquina-i-lenergia-que-la-fa-moure', section: 'energia', name: "Una màquina i l’energia que la fa moure", ratio: 2280 / 1350,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m095/una-maquina-i-lenergia-que-la-fa-moure-pla.png', thumbnail: 'illustracions/m095/miniatures/una-maquina-i-lenergia-que-la-fa-moure-pla.jpg',
              alt: "Tall d’una caldera on l’aigua es converteix en vapor. El vapor mou un pistó i la roda transmet el gir al teler mitjançant eixos i corretges.",
              caption: "Segueix el vapor pel traç discontinu. Al pistó comença el moviment mecànic que arriba al teler.",
              credit: "Món a mà · Exemple de transmissió d’un vapor tèxtil segons el MNACTEC.",
            },
            atles: {
              src: 'illustracions/m095/una-maquina-i-lenergia-que-la-fa-moure-atles.png', thumbnail: 'illustracions/m095/miniatures/una-maquina-i-lenergia-que-la-fa-moure-atles.jpg',
              alt: "Vista obliqua d’un teler mecànic. Tres marques identifiquen l’eix de dalt, la corretja i la politja que mou el teler.",
              caption: "Reconstrucció de la nau. La màquina de vapor, en una altra sala, mou l’eix superior. Fixa’t com el gir arriba al teler.",
              credit: "Món a mà · Reconstrucció fictícia generada i retolada en edició. Referència patrimonial del MNACTEC.",
            },
          },
        },
        {
          id: 'taller-i-fabrica-vistos-des-de-la-feina', section: 'treball', name: "Taller i fàbrica vistos des de la feina", ratio: 2280 / 1290,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m095/taller-i-fabrica-vistos-des-de-la-feina-pla.png', thumbnail: 'illustracions/m095/miniatures/taller-i-fabrica-vistos-des-de-la-feina-pla.jpg',
              alt: "Dues plantes comparen fil, teler manual i roba al taller amb fileres de telers i un passadís de materials a la nau.",
              caption: "En tots dos espais s’hi teixeix. Busca on se situen els materials, quants llocs de treball hi ha i per on es passa.",
              credit: "Món a mà · Plantes didàctiques segons el context del patrimoni tèxtil.",
            },
            atles: {
              src: 'illustracions/m095/taller-i-fabrica-vistos-des-de-la-feina-atles.png', thumbnail: 'illustracions/m095/miniatures/taller-i-fabrica-vistos-des-de-la-feina-atles.jpg',
              alt: "Dues reconstruccions. En un taller, el teixidor mou la llançadora. A la fàbrica, diverses persones atenen telers en fila i passen materials pel passadís.",
              caption: "Compara la mateixa feina en dos espais imaginaris. Busca el teixit, les mans i el pas de materials.",
              credit: "Món a mà · Reconstrucció fictícia generada i retolada en edició. Referència patrimonial del MNACTEC.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix la caldera, el gir de la roda i les corretges, o l’ordre de les feines a la planta." },
        { id: 'atles', label: 'Atles', description: "Busca la politja que mou el teler i observa qui fa cada feina i com hi arriben els materials." },
      ],
      apartats: [
        apartat('energia', 'Aigua, vapor i electricitat',
          'La **industrialització** va estendre la fabricació amb màquines. L’aigua i el vapor van moure moltes màquines i l’electricitat va obrir noves possibilitats més endavant.',
          'A Catalunya va créixer la indústria tèxtil al segle XIX. Hi havia vapors en ciutats i colònies industrials en alguns rius. Les dates i les fonts d’energia variaven d’un lloc a un altre.'),
        apartat('treball', 'Canvien la jornada, els barris i el transport',
          'A les **fàbriques**, moltes persones treballaven a l’hora que marcaven els torns i sota el ritme de les màquines.',
          'La industrialització va alterar el creixement dels barris, el transport de mercaderies i la feina de les famílies. També hi va haver treball infantil, jornades llargues i organització obrera per reclamar millores.',
          repte('Què ens explica cada font?', 'Compara una fotografia d’una xemeneia, un horari de fàbrica i un plànol del barri. Quina font triaries per estudiar l’energia, la jornada i la proximitat dels habitatges?')),
      ],
      guia: ['Anomena dues fonts d’energia.', 'Troba una paraula que indiqui l’organització del temps.', 'Relaciona «horari» amb una pregunta.'],
      ampliacio: [repte('Qui explica la jornada?', 'Compara què podria destacar un anunci de l’empresa i què podria recordar una persona que hi treballava. Proposa una tercera font amb dades per contrastar-los.')],
    });

  fitxa(historia, 'M096', 'comerc-comunicacions-invents', 'Objectes, idees i missatges en moviment',
    'Com arribaven les mercaderies a una ciutat? I les notícies? Compararem camins, màquines i canals que van canviar la manera de fer circular coses i missatges.', {
      descripcio: 'Relaciona el comerç, el transport, la impremta i el telègraf amb els seus efectes i límits.',
      curriculum: [['passat', 'comparacio', 'Compara canvis i continuïtats en les xarxes comercials i de comunicació.']],
      fonts: [
        museuHistoria,
        ['Library of Congress · La invenció del telègraf', 'https://www.loc.gov/collections/samuel-morse-papers/articles-and-essays/invention-of-the-telegraph/'], ["Smithsonian · Premses manuals de fusta","https://www.si.edu/spotlight/printing-presses/wooden-presses"], ["Smithsonian · Clau telegràfica Morse–Vail, CC0 1.0","https://www.si.edu/object/nmah_1096762"]],
      coverFigure: 'impremta-i-telegraf-dues-accions-distintes',
      figures: [
        {
          id: 'com-es-mou-un-objecte-i-com-es-mou-un-missatge', section: 'comerc', name: "Com es mou un objecte i com es mou un missatge?", ratio: 2280 / 1310,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m096/com-es-mou-un-objecte-i-com-es-mou-un-missatge.png', thumbnail: 'illustracions/m096/miniatures/com-es-mou-un-objecte-i-com-es-mou-un-missatge.jpg',
          alt: "Entre les ciutats A i B, una ruta porta una caixa de diaris amb tren. Una altra envia l’avís pel telègraf.",
          caption: "Segueix les dues rutes entre els mateixos llocs. A l’estació receptora, l’avís es pot escriure de nou a partir del senyal.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'impremta-i-telegraf-dues-accions-distintes', section: 'missatges', name: "Impremta i telègraf, dues accions distintes", ratio: 2280 / 1290,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m096/impremta-i-telegraf-dues-accions-distintes-pla.png', thumbnail: 'illustracions/m096/miniatures/impremta-i-telegraf-dues-accions-distintes-pla.jpg',
              alt: "Una premsa baixa sobre un full per repetir una impressió. Una clau telegràfica envia polsos pel cable fins al receptor.",
              caption: "La premsa repeteix la impressió amb fulls nous. El telègraf envia el senyal entre dos punts connectats.",
              credit: "Món a mà · Esquemes segons les col·leccions del Smithsonian i la Library of Congress.",
            },
            atles: {
              src: 'illustracions/m096/impremta-i-telegraf-dues-accions-distintes-atles.png', thumbnail: 'illustracions/m096/miniatures/impremta-i-telegraf-dues-accions-distintes-atles.jpg',
              alt: "Fotografies de detall d’una premsa amb el plat que pressiona i d’una clau telegràfica amb polsador.",
              caption: "Detall d’una rèplica de premsa i d’una clau Morse–Vail conservada. Els rètols identifiquen què permet fer cada peça.",
              credit: "International Printing Museum, fotografia de rèplica (CC0 1.0). National Museum of American History, Smithsonian, clau Morse–Vail, nmah_1096762 (CC0 1.0). Retalls i rètols de Món a mà.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Distingeix el pas que produeix còpies del pas que envia un senyal." },
        { id: 'atles', label: 'Atles', description: "Identifica el plat que pressiona el full i el polsador d’una clau telegràfica conservada." },
      ],
      apartats: [
        apartat('comerc', 'Com circulen els productes?',
          'El **comerç** connecta llocs on es produeixen, es transporten i s’intercanvien productes. Les rutes depenen de la geografia, el cost i els mitjans de transport.',
          'Un port connecta trajectes marítims i terrestres. El ferrocarril va ampliar la càrrega i la velocitat en moltes rutes. L’ampliació dels intercanvis va conviure amb desigualtats i, en algunes rutes, amb explotació colonial.'),
        apartat('missatges', 'Com circulen les idees i les notícies?',
          'La **impremta** permet reproduir molts exemplars d’un text. El **telègraf** elèctric permet enviar senyals que representen un missatge a llarga distància.',
          'Amb la impremta, els llibres es podien multiplicar. Amb el telègraf, en una ruta connectada una notícia podia avançar-se al tren que transportava el diari. L’accés depenia de la infraestructura, el cost i la possibilitat d’interpretar el missatge.'),
        apartat('comparacio', 'Quin problema resol cada canvi?',
          'Una **invenció** pot resoldre un problema concret i crear nous usos. Cal estudiar on arriba, qui hi té accés i quins recursos necessita.',
          repte('Tria el mitjà segons la feina', 'Tens un avís breu que ha d’arribar de pressa i cent còpies d’un full que cal repartir. Tria un mitjà per produir les còpies, un per transportar-les i un per enviar l’avís.')),
      ],
      guia: ['Digues què permet copiar molts textos.', 'Indica quin aparell envia senyals.', 'Tria què serveix per portar una caixa de llibres.'],
      ampliacio: [repte('Dues ciutats, dues velocitats', 'Una ciutat rep el telègraf i una altra només disposa de correu. Explica com podries comparar el temps de transmissió d’un missatge i quina dada caldria sobre l’accés al servei.')],
    });

  const disseny = itinerari('disseny-i-prototips', 'Disseny i prototips', 'Tecnologia i digitalització');
  const sabersCicleSuperior = ['XTEC · Sabers de coneixement del medi de cinquè i sisè', 'https://xtec.gencat.cat/web/.content/curriculum/primaria/curriculum-175-2022/Coneixement-del-Medi-Natural-Social-i-Cultural.pdf#page=22'];

  fitxa(disseny, 'M097', 'reg-amb-sensor', 'Reguem només quan la terra és seca?',
    'Un planter s’asseca els caps de setmana, però algun test queda xop quan el reguem per rutina. Com podria un prototip decidir quan cal regar i quan ha de parar?', {
      descripcio: 'Construeix i avalua un model de reg que interpreta la humitat amb un sensor i una regla.',
      curriculum: [
        ['disseny', 'prototip', 'Dissenya, construeix i avalua un prototip que respon a la lectura d’un sensor.'],
        ['indagacio', 'proves', 'Comprova prediccions amb casos de control i ajusta una regla a partir dels resultats.'],
      ],
      fonts: [sabersCicleSuperior, ['Microsoft MakeCode · Sensor d’humitat del sòl amb micro:bit', 'https://makecode.microbit.org/projects/soil-moisture']],
      coverFigure: 'que-detecta-un-sensor-i-que-fa-el-reg',
      figures: [
        {
          id: 'que-detecta-un-sensor-i-que-fa-el-reg', section: 'prototip', name: "Què detecta un sensor i què fa el reg?", ratio: 2280 / 1300,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m097/que-detecta-un-sensor-i-que-fa-el-reg-pla.png', thumbnail: 'illustracions/m097/miniatures/que-detecta-un-sensor-i-que-fa-el-reg-pla.jpg',
              alt: "Tall d’un test amb un sensor al sòl. Una lectura inferior a 40 encén el senyal Rega. A partir de 40 el senyal Atura és apagat.",
              caption: "Segueix la dada del sòl. La lectura ha de ser inferior a 40 perquè s’encengui el senyal de reg de la maqueta.",
              credit: "Món a mà · Esquema funcional segons la regla i l’escala inventades de la fitxa.",
            },
            atles: {
              src: 'illustracions/m097/que-detecta-un-sensor-i-que-fa-el-reg-atles.png', thumbnail: 'illustracions/m097/miniatures/que-detecta-un-sensor-i-que-fa-el-reg-atles.jpg',
              alt: "Maqueta sobre una taula amb una sonda al test, una targeta de regla, un llum i una regadora manual. La lectura de 39 encén el senyal.",
              caption: "Reconstrucció amb una lectura d’exemple de 39. La llum representa l’ordre de reg. La regadora es fa servir a mà.",
              credit: "Món a mà · Model tridimensional de la maqueta i rètols afegits.",
            },
          },
        },
        {
          id: 'la-mateixa-regla-en-dos-estats-de-la-terra', section: 'proves', name: "La mateixa regla en dos estats de la terra", ratio: 2280 / 1340,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m097/la-mateixa-regla-en-dos-estats-de-la-terra.png', thumbnail: 'illustracions/m097/miniatures/la-mateixa-regla-en-dos-estats-de-la-terra.jpg',
          alt: "Dos testos donen les lectures 20 i 58, amb espai per anotar predicció i observació. La sèrie inferior mostra Rega amb 39 i Atura amb 40 i 41.",
          caption: "Anota la predicció i el senyal observat amb 20 i 58. Comprova quan canvia amb 39, 40 i 41.",
          credit: "Món a mà · Valors inventats i regla de la fitxa.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix el camí de la lectura i decideix quin senyal correspon a cada valor." },
        { id: 'atles', label: 'Atles', description: "Localitza la sonda, la targeta de regla i el llum de sortida a la maqueta sobretaula." },
      ],
      apartats: [
        apartat('necessitat', 'Què necessita el planter?',
          'Comença per definir la **necessitat** i dos criteris d’èxit. El model ha d’avisar per regar amb terra seca i ha d’aturar el reg quan la humitat és suficient.',
          'Pregunta a la persona que cuida el planter què passa quan la terra queda xopa o quan s’asseca massa. Un **sensor** recull una dada de l’entorn. Amb un sensor d’humitat, podem comparar lectures del mateix tipus de terra en condicions diferents.'),
        apartat('regla', 'Convertim una lectura en una decisió',
          'En aquest model, les lectures més altes indiquen terra més humida. Si el valor és **inferior a 40**, s’encén el senyal de reg. Amb **40 o més**, s’apaga.',
          'Els valors de la fitxa són inventats i l’escala no indica un percentatge real d’aigua. Amb un sensor de debò, compara primer què marca en terra seca i en terra humida. El **llindar** és el valor de referència que separa dues respostes.'),
        apartat('prototip', 'Muntem una maqueta que es pugui provar',
          'Muntem tres peces amb les etiquetes **sensor → regla → senyal**. Les targetes fan de lectures del sensor i el senyal indica si el reg està encès o apagat.',
          'Retalla cinc targetes amb els números de la taula. En un full, dibuixa dues posicions per al senyal: «rega» i «atura». Una persona passa la targeta, una altra aplica la regla i una tercera mou el senyal. Intercanvieu els papers i comproveu si el resultat es manté.',
          'Si teniu un sensor digital preparat a l’aula, feu una segona prova amb les seves lectures i un senyal a la pantalla o un llum. Compareu els resultats amb la maqueta de paper. El prototip representa l’ordre de reg sense haver d’accionar una bomba.'),
        apartat('proves', 'Provem casos fàcils i casos de frontera',
          'Abans d’activar el **prototip**, escriu què esperes observar. Compara el senyal obtingut amb la predicció i anota qualsevol diferència.',
          taula(['Lectura', 'Cas de prova'], [
            ['20', 'Terra més seca que el llindar.'],
            ['39', 'Immediatament per sota del llindar.'],
            ['40', 'Just al llindar.'],
            ['41', 'Immediatament per damunt del llindar.'],
            ['58', 'Terra més humida que el llindar.'],
          ], 26),
          repte('Una millora i una segona prova', 'Passeu les targetes 20, 39, 40, 41 i 58 en aquest ordre. Indiqueu quan canvia el senyal. Si algú interpreta que cal regar també amb 40, en quin cas es veu l’error? Reescriviu la regla perquè dues persones la interpretin de la mateixa manera.')),
      ],
      guia: ['Fes tres targetes amb 20, 40 i 58 i passa-les pel model.', 'Mou el senyal a «rega» o «atura» segons la regla de la fitxa.', 'Compara què passa amb 20 i amb 40 i explica quan s’atura el reg.'],
      ampliacio: [
        p('Amb un únic llindar, les lectures 39, 41, 38 i 42 poden fer canviar el senyal a cada pas. Podem fer servir dos llindars: encenem per sota de 35 i apaguem a partir de 50. Entre 35 i 49, conservem l’estat anterior.'),
        repte('Evita els canvis constants', 'Comença amb el reg apagat. Aplica aquesta regla a 32, 39, 41, 50 i 44. Indica després de quines lectures canvia el senyal. Explica què s’ha de recordar entre una lectura i la següent.'),
      ],
    });

  fitxa(disseny, 'M098', 'instruccions-dun-semafor', 'Com donem instruccions a un semàfor?',
    'En un carrer de joguina hi ha un semàfor per als vehicles i un altre per a qui va a peu. Com donem instruccions a la maqueta perquè no apareguin dos verds alhora?', {
      descripcio: 'Divideix un repte en passos, programa una seqüència amb una condició i comprova què fa el model.',
      curriculum: [['disseny', 'condicio', 'Descompon un problema i dissenya, simula i revisa una seqüència amb una condició.']],
      fonts: [
        sabersCicleSuperior,
        ['Micro:bit Educational Foundation · Primeres lliçons amb MakeCode', 'https://www.microbit.org/teach/lessons/first-lessons-with-makecode-and-the-microbit/'],
        ['Micro:bit Educational Foundation · Projecte de semàfor intel·ligent', 'https://www.microbit.org/about/impact/do-your-bit/projects/2024/smart-traffic-light/'],
      ],
      coverFigure: 'un-boto-canvia-el-cami-del-model',
      figures: [
        {
          id: 'que-passa-a-cada-pas-del-semafor', section: 'sequencia', name: "Què passa a cada pas del semàfor?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m098/que-passa-a-cada-pas-del-semafor.png', thumbnail: 'illustracions/m098/miniatures/que-passa-a-cada-pas-del-semafor.jpg',
          alt: "Cinc columnes amb els estats dels dos senyals, amb un cercle per al verd, un triangle per al groc i un quadrat per al vermell.",
          caption: "Seqüència de la maqueta. Segueix el cicle després de prémer el botó al pas 1. La fletxa discontínua torna a l’espera.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'un-boto-canvia-el-cami-del-model', section: 'condicio', name: "Un botó canvia el camí del model", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m098/un-boto-canvia-el-cami-del-model-pla.png', thumbnail: 'illustracions/m098/miniatures/un-boto-canvia-el-cami-del-model-pla.jpg',
              alt: "La pregunta sobre el botó obre dues sortides. Sense prémer-lo es continua al pas 1. En prémer-lo es fan els passos 2, 3, 4 i 5 i es torna al pas 1.",
              caption: "Sigueu al pas 1. Seguiu les dues sortides possibles i simuleu una segona pulsació durant el pas 4.",
              credit: "Món a mà · Regles i senyals del model escolar de la fitxa.",
            },
            atles: {
              src: 'illustracions/m098/un-boto-canvia-el-cami-del-model-atles.png', thumbnail: 'illustracions/m098/miniatures/un-boto-canvia-el-cami-del-model-atles.jpg',
              alt: "La mateixa maqueta mostra en espera els vehicles en verd i els vianants en vermell. Al pas 4 mostra els vehicles en vermell i els vianants en verd.",
              caption: "Reconstrucció del pas 1 i del pas 4, després dels dos passos intermedis. Busca el botó, el senyal dels vehicles i el dels vianants.",
              credit: "Món a mà · Reconstrucció tridimensional i rètols editables.",
            },
          },
        },
        {
          id: 'el-model-fa-allo-que-esperavem', section: 'comprovacio', name: "El model fa allò que esperàvem?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m098/el-model-fa-allo-que-esperavem.png', thumbnail: 'illustracions/m098/miniatures/el-model-fa-allo-que-esperavem.jpg',
          alt: "Quatre files comparen els passos 2 a 5. El pas 2 observat mostra dos verds i és l’únic que difereix.",
          caption: "Cas simulat. Assenyala la primera discrepància i anota a la darrera columna què pot haver passat.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix les dues sortides de la condició i anticipa quin estat ve després." },
        { id: 'atles', label: 'Atles', description: "Reconeix el botó i compara quines llums estan enceses a la mateixa maqueta." },
      ],
      apartats: [
        apartat('descomposar', 'Dividim el repte en tres feines',
          'Per **descompondre** el repte, separem tres feines: rebre una petició, canviar els senyals en ordre i tornar al començament.',
          'Hi ha una **entrada**, que és prémer un botó, i dues **sortides**, que són els senyals de la maqueta. Dibuixeu el pas i prepareu una targeta de senyal per als vehicles i una per als vianants.'),
        apartat('sequencia', 'Canviem les llums en ordre',
          'La **seqüència** comença amb verd per als vehicles i vermell per als vianants. Abans de donar pas als vianants, els vehicles passen per groc i després tots dos tenen vermell.',
          taula(['Pas', 'Vehicles', 'Vianants'], [
            ['1 · Espera', 'Verd', 'Vermell'],
            ['2 · Avís', 'Groc', 'Vermell'],
            ['3 · Pausa', 'Vermell', 'Vermell'],
            ['4 · Pas', 'Vermell', 'Verd'],
            ['5 · Pausa', 'Vermell', 'Vermell'],
          ], 34),
          'Després del pas 5, el model torna al pas 1. Les pauses del model es poden marcar amb un batec de mans. La durada d’una fase del carrer real requereix altres dades i decisions.'),
        apartat('condicio', 'Decidim quan ha de començar el cicle',
          'En el **pas 1**, si es prem el botó, el model passa al pas 2. Si ningú el prem, el model continua al pas 1.',
          'Quan el model ja ha començat el cicle, conserva l’ordre dels passos encara que algú torni a prémer el botó. La mateixa seqüència es pot repetir cada vegada que arriba una petició nova durant el pas 1.'),
        apartat('comprovacio', 'Simulem i detectem un error',
          'Simulem tres **casos de prova**: sense prémer el botó, prement-lo al pas 1 i prement-lo una altra vegada durant el pas 4.',
          'En grup, feu que una persona llegeixi les instruccions, una canviï les targetes i una faci de vianant. En cada prova, anoteu si es passa al pas 2 i si en algun moment coincideixen dos verds.',
          repte('Quin ordre cal reparar?', 'Una seqüència equivocada dona llum verda als vianants abans de posar vermell als vehicles. Assenyala quina situació es pot produir. Canvia l’ordre i prova quan es prem el botó dues vegades.')),
      ],
      guia: ['Dibuixa els dos senyals tal com són al pas 1.', 'Fes servir un tros de paper com a botó i simula què passa si ningú el prem.', 'Prem el botó i assenyala quin senyal s’ha de posar vermell abans del verd dels vianants.'],
      ampliacio: [
        p('Podem afegir una regla que recordi una petició feta al pas 4. En tornar al pas 1, el model espera dos batecs abans de començar el proper cicle i esborra la petició guardada.'),
        repte('Recordar un botó premut', 'Dibuixa els passos si una persona prem el botó durant el pas 4. Compara aquest recorregut amb el de la primera maqueta. Quin cas hauries de provar per assegurar que la petició només es fa servir una vegada?'),
      ],
    });

  const proves = itinerari('investigar-amb-proves', 'Investigar amb proves', 'Ciència i tecnologia');
  const digital = itinerari('dades-i-ciutadania-digital', 'Dades i ciutadania digital', 'Tecnologia i digitalització');

  fitxa(proves, 'M099', 'planadors-en-prova', 'Quin planador vola més lluny?',
    'Dos planadors de paper aterren a llocs diferents. Un té les puntes de les ales plegades cap amunt. Com podem saber si aquest detall explica la diferència?', {
      descripcio: 'Compara vols de planadors amb una prova repetida, mesures de distància i una conclusió basada en dades.',
      curriculum: [
        ['indagacio', 'mesures', 'Controla variables, repeteix una prova, registra les mesures i argumenta amb les dades.'],
        ['materia', 'forces', 'Relaciona la forma de les ales i les forces que actuen sobre un planador.'],
      ],
      fonts: [
        sabersCicleSuperior,
        ['NASA JPL · Construcció i prova d’un planador de paper', 'https://www.jpl.nasa.gov/edu/resources/project/make-a-paper-glider/'],
        ['NASA Glenn · Forces que actuen sobre un planador', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/three-forces-on-a-glider/'],
      ],
      coverFigure: 'una-prova-justa-amb-dos-planadors',
      figures: [
        {
          id: 'quines-fletxes-descriuen-el-vol', section: 'forces', name: "Quines fletxes descriuen el vol?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m099/quines-fletxes-descriuen-el-vol.png', thumbnail: 'illustracions/m099/miniatures/quines-fletxes-descriuen-el-vol.jpg',
          alt: "Planador de perfil amb quatre fletxes. La sustentació apunta cap amunt, la resistència cap enrere, el pes cap a terra i el moviment cap endavant i avall.",
          caption: "Les fletxes contínues indiquen la direcció de les forces. La discontínua indica la direcció de moviment. Les longituds són esquemàtiques.",
          credit: "Món a mà · Esquema de forces a partir de NASA Glenn.",
        },
        {
          id: 'una-prova-justa-amb-dos-planadors', section: 'control', name: "Una prova justa amb dos planadors", ratio: 2280 / 1310,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m099/una-prova-justa-amb-dos-planadors-pla.png', thumbnail: 'illustracions/m099/miniatures/una-prova-justa-amb-dos-planadors-pla.jpg',
              alt: "Dues vistes laterals amb igual altura de llançament i distàncies des de la línia fins al primer contacte. Els talls comparen ales planes i puntes amunt.",
              caption: "Trajectòries il·lustratives. Canvia només el plec d’1 cm a cada punta. Mantén la mateixa persona, paper, línia, altura i tipus de llançament.",
              credit: "Món a mà · Condicions de prova de la fitxa i referència de NASA JPL.",
            },
            atles: {
              src: 'illustracions/m099/una-prova-justa-amb-dos-planadors-atles.png', thumbnail: 'illustracions/m099/miniatures/una-prova-justa-amb-dos-planadors-atles.jpg',
              alt: "Vista del terra des de darrere de la línia. Dos planadors de paper mostren les puntes planes i les puntes plegades. La cinta va de la línia a una marca de primer contacte.",
              caption: "Reconstrucció de la prova. Compara les puntes dels dos models i troba el zero i la marca del primer contacte. Els vols es fan per separat.",
              credit: "Món a mà · Reconstrucció tridimensional i rètols editables.",
            },
          },
        },
        {
          id: 'un-salt-de-prova-a-un-resultat', section: 'mesures', name: "Un salt de prova a un resultat", ratio: 2280 / 1280,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m099/un-salt-de-prova-a-un-resultat.png', thumbnail: 'illustracions/m099/miniatures/un-salt-de-prova-a-un-resultat.jpg',
          alt: "Vista superior de la cinta des de la línia fins a un primer contacte a 3 metres. Sis mesures en metres completen la taula de dos models.",
          caption: "S’hi representa el primer vol d’A. Aplica el mateix criteri als sis vols d’exemple i compara les mesures.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Identifica què es manté igual i on comença i acaba la distància mesurada." },
        { id: 'atles', label: 'Atles', description: "Mira la forma de les puntes i segueix la cinta des de darrere de la línia." },
      ],
      apartats: [
        apartat('forces', 'Què passa un cop el deixem anar?',
          'Quan el **planador** avança, l’aire exerceix forces sobre les ales. La **sustentació** ajuda a mantenir-lo a l’aire i la **resistència** en frena l’avanç. El pes l’estira cap avall.',
          'En un model de paper, el llançament proporciona la velocitat inicial. Un cop a l’aire, modificar la forma de les ales pot canviar com plana. Farem una prova per veure què passa amb un plec petit a les puntes.'),
        apartat('control', 'Canvia una sola cosa',
          'Fes dues versions a partir del mateix model. A la versió **A**, les puntes de les ales queden planes. A la **B**, es plega cap amunt una tira d’1 cm a l’extrem de cada ala.',
          'Per fer el model, posa un full en vertical i plega’l per la meitat al llarg. Obre’l, porta les dues cantonades de dalt fins al plec central i torna-hi a plegar les vores inclinades. Tanca el full pel plec central i abaixa els dos costats per formar ales iguals. Repeteix el model amb un full igual.',
          'Proveu els planadors en un espai tranquil i sense obstacles. Mantingueu la mateixa persona, la línia de sortida, l’altura i el tipus de llançament. Alterneu A i B per repartir els canvis d’un intent al següent.'),
        apartat('mesures', 'Mesura i repeteix',
          'Mesura des de la línia fins al lloc on el planador toca el terra per primera vegada. Feu **tres intents per versió** abans de comparar dades.',
          taula(['Versió', 'Vol 1', 'Vol 2', 'Vol 3'], [
            ['A · Puntes planes', '3,0 m', '4,0 m', '3,5 m'],
            ['B · Puntes plegades', '4,2 m', '3,7 m', '4,1 m'],
          ], 38),
          'A la taula hi ha mesures d’exemple. Per calcular la **mitjana**, suma les tres distàncies d’una versió i divideix el total per tres. Pots comparar també si els resultats de totes dues versions se solapen.'),
        apartat('conclusio', 'Què podem afirmar amb aquestes dades?',
          'Una **conclusió** respon a la pregunta inicial amb proves. Digues en quines condicions has fet la prova i quines mesures donen suport a l’afirmació.',
          repte('Explica el resultat amb dades', 'Calcula la mitjana de cada versió amb les dades de la taula i tria quina ha volat més lluny de mitjana. Busca dos intents que mostrin que una versió no guanya cada vegada. Proposa una millora per repetir la prova.')),
      ],
      guia: ['Assenyala què canvia entre A i B.', 'Llegeix aquests dos exemples: A vola 4,0 m al segon intent i B vola 3,7 m. Quin ha fet més distància en aquest intent?', 'Digues per què faries més intents abans de triar un planador.'],
      ampliacio: [repte('Una mitjana molt semblant', 'Un segon grup obté 3,9 m de mitjana amb A i 4,0 m amb B. Explica per què seria útil veure les sis mesures originals i què més voldries saber del llançament abans de comparar els dos grups.')],
    });

  fitxa(digital, 'M100', 'dades-del-pati', 'De les dades del pati a un gràfic que s’entén',
    'La classe vol saber en quina zona del pati es troben més papers a terra. Ajudarà mirar a tot arreu de la mateixa manera i fer un gràfic que es pugui llegir.', {
      descripcio: 'Delimita una observació, ordena els recomptes en un full de càlcul i explica un gràfic de barres.',
      curriculum: [
        ['digital', 'grafic', 'Organitza dades en un full de càlcul i en fa una representació gràfica llegible.'],
        ['indagacio', 'observacio', 'Aplica un criteri comú de recompte i identifica els límits de les dades.'],
      ],
      fonts: [
        sabersCicleSuperior,
        ['XTEC · Sabers de matemàtiques a primària', 'https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/04/Ed.Primaria_Matematiques_sabers.pdf'],
      ],
      coverFigure: 'que-comptem-a-la-mateixa-estona',
      figures: [
        {
          id: 'que-comptem-a-la-mateixa-estona', section: 'registre', name: "Què comptem a la mateixa estona?", ratio: 2280 / 1270,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m100/que-comptem-a-la-mateixa-estona-pla.png', thumbnail: 'illustracions/m100/miniatures/que-comptem-a-la-mateixa-estona-pla.jpg',
              alt: "Planta esquemàtica de quatre camps de 3 metres per 3 i registre de l’Entrada, el Porxo, la Pista i l’Hort amb els recomptes 4, 7, 2 i 0.",
              caption: "Es compten els trossos visibles durant cinc minuts després de l’esbarjo. Tots els camps fan 3 m × 3 m.",
              credit: "Món a mà · Dades d’exemple i protocol de la fitxa.",
            },
            atles: {
              src: 'illustracions/m100/que-comptem-a-la-mateixa-estona-atles.png', thumbnail: 'illustracions/m100/miniatures/que-comptem-a-la-mateixa-estona-atles.jpg',
              alt: "Pati de mostra vist des de dalt, amb quatre camps marcats. Hi ha quatre papers a l’entrada, set al porxo, dos a la pista i cap a l’hort.",
              caption: "Reconstrucció d’un pati fictici, amb els camps i els papers afegits en edició. El paper assenyalat queda fora del camp de la pista.",
              credit: "Món a mà · Escena fictícia generada i retolada en edició.",
            },
          },
        },
        {
          id: 'cada-barra-recull-un-recompte', section: 'grafic', name: "Cada barra recull un recompte", ratio: 2280 / 1290,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m100/cada-barra-recull-un-recompte.png', thumbnail: 'illustracions/m100/miniatures/cada-barra-recull-un-recompte.jpg',
          alt: "Gràfic de barres des de zero amb 4 a l’Entrada, 7 al Porxo, 2 a la Pista i 0 a l’Hort. Una guia uneix la fila del Porxo amb la barra de set.",
          caption: "Dades d’exemple. L’hort s’ha observat i el recompte és zero. Llegeix la diferència entre el Porxo i l’Entrada.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Relaciona els quatre camps iguals amb la fila corresponent del registre." },
        { id: 'atles', label: 'Atles', description: "Busca els papers dins dels marcs del pati i troba el que es queda fora." },
      ],
      apartats: [
        apartat('observacio', 'Preparem un recompte que es pugui comparar',
          'Observa zones de la **mateixa superfície** a la mateixa hora. Decideix què comptaràs i segueix el mateix criteri a cada zona.',
          'Després del pati marqueu quatre espais de 3 metres per 3. Compteu durant cinc minuts els trossos de paper visibles dins de cada espai. Per comptar un paper que toca el límit, acordeu mirar si més de la meitat queda a dins. Si no hi ha cap tros, anoteu **0**.'),
        apartat('registre', 'Una fila per a cada zona',
          'Al **full de càlcul**, posa el nom de la zona en una columna i el nombre de papers en una altra. Un títol ha d’explicar què hi ha a cada columna.',
          taula(['Zona observada', 'Trossos de paper'], [
            ['Entrada', '4'],
            ['Porxo', '7'],
            ['Pista', '2'],
            ['Hort', '0'],
          ], 48),
          'Aquests nombres són inventats. Si una zona queda sense observar, marca-ho a les notes i deixa la dada pendent. Un zero significa que sí que s’ha observat i no s’hi ha trobat cap paper.'),
        apartat('grafic', 'Del recompte a les barres',
          'En un **gràfic de barres** vertical, posem les zones a baix i el nombre de trossos a l’eix vertical. L’escala comença a **zero** i avança amb intervals iguals.',
          'Selecciona les dues columnes del full i insereix un gràfic de barres verticals. Posa-hi un títol com «Trossos de paper observats al pati després de l’esbarjo». Revisa que l’escala, els noms de les zones i la unitat es llegeixin. També pots dibuixar el gràfic en paper quadriculat.'),
        apartat('lectura', 'Què podem explicar amb el gràfic?',
          'Una fotografia de les dades d’un dia descriu aquell moment. Per dir si el resultat es repeteix, necessitem mesures d’**altres dies** en condicions comparables.',
          repte('Llegeix i comunica una observació', 'Fes el gràfic amb les dades de la fitxa. On se n’han comptat més? Quants trossos més hi ha al Porxo que a l’Entrada? Escriu una frase que indiqui també l’àrea i el moment observats.')),
      ],
      guia: ['Fes tres barres que comencin a 0. Entrada té 4 papers, Porxo en té 7 i Pista en té 2.', 'Escriu el nom de cada zona sota la seva barra.', 'Marca quina és la barra més alta i digues què indica.'],
      ampliacio: [repte('Quan les superfícies són diferents', 'Un altre grup compta 10 papers en 20 m² i 6 papers en 10 m². Calcula quants n’hi ha per cada 10 m² a la primera zona i compara les dues zones amb la mateixa unitat. Explica per què els totals donaven una impressió diferent.')],
    });

  fitxa(digital, 'M101', 'que-publiquem-a-internet', 'Quina informació compartim quan publiquem a internet?',
    'La classe vol compartir una fotografia d’un projecte. Al fons s’hi veuen un horari amb noms i una persona que no vol aparèixer. Què podem canviar abans de publicar-la?', {
      descripcio: 'Reconeix pistes que identifiquen persones i practica com compartir amb privadesa i respecte.',
      curriculum: [['digital', 'tria', 'Analitza la identitat i la petjada digitals i aplica decisions de privadesa abans de compartir.']],
      fonts: [
        sabersCicleSuperior,
        ['APDCAT · Difusió d’imatges de menors i joves als centres educatius', 'https://apdcat.gencat.cat/web/.content/04-actualitat/noticies/documents/DifusioImatgesMenors.pdf'],
      ],
      coverFigure: 'quines-pistes-queden-dins-la-foto',
      figures: [
        {
          id: 'quines-pistes-queden-dins-la-foto', section: 'pistes', name: "Quines pistes queden dins la foto?", ratio: 2280 / 1340,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m101/quines-pistes-queden-dins-la-foto-pla.png', thumbnail: 'illustracions/m101/miniatures/quines-pistes-queden-dins-la-foto-pla.jpg',
              alt: "Targeta de publicació fictícia amb una maqueta al mig. Tres contorns indiquen l’horari, l’etiqueta d’una carpeta i una cara.",
              caption: "Persones i detalls inventats. Digues quines pistes es veuen a banda de la feina que es vol compartir.",
              credit: "Món a mà · Escena fictícia generada i retolada en edició. Interfície didàctica original.",
            },
            atles: {
              src: 'illustracions/m101/quines-pistes-queden-dins-la-foto-atles.png', thumbnail: 'illustracions/m101/miniatures/quines-pistes-queden-dins-la-foto-atles.jpg',
              alt: "El marc inicial de l’aula i un retall de la mateixa escena. El nou marc conserva mans i maqueta i deixa fora les cares, l’horari i la carpeta.",
              caption: "Mateixa escena fictícia abans i després. El marc discontinu indica l’àrea que s’ha conservat.",
              credit: "Món a mà · Escena fictícia generada i retolada en edició.",
            },
          },
        },
        {
          id: 'una-copia-pot-seguir-un-cami-diferent', section: 'petjada', name: "Una còpia pot seguir un camí diferent", ratio: 2280 / 1270,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m101/una-copia-pot-seguir-un-cami-diferent.png', thumbnail: 'illustracions/m101/miniatures/una-copia-pot-seguir-un-cami-diferent.jpg',
          alt: "D’una publicació fictícia en surten una captura guardada en un dispositiu i un reenviament a un altre grup. La publicació original s’esborra.",
          caption: "Segueix les dues còpies de l’exemple. Esborrar el missatge inicial no desfà les altres accions.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
        {
          id: 'una-decisio-abans-de-compartir', section: 'tria', name: "Una decisió abans de compartir", ratio: 2280 / 1305,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m101/una-decisio-abans-de-compartir.png', thumbnail: 'illustracions/m101/miniatures/una-decisio-abans-de-compartir.jpg',
          alt: "Tres targetes amb exemples inventats indiquen amb qui parlar, qui necessita accés i quines pistes queden visibles.",
          caption: "Exemple fictici. Explica amb qui parlaríeu i com mostraries el projecte respectant la decisió de la persona que hi surt.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Localitza les pistes que queden dins del marc de publicació." },
        { id: 'atles', label: 'Atles', description: "Compara la mateixa escena amb un retall que conserva la feina i el gest." },
      ],
      apartats: [
        apartat('pistes', 'Una imatge pot dir més del que pensem',
          'Una **dada personal** és informació que identifica algú directament o amb altres pistes. Un nom, una cara o un horari amb noms en poden ser exemples.',
          'En una foto, mira també el fons i el text que l’acompanya. Un nom en una carpeta i el lloc visible en un cartell poden aportar informació que no cal compartir per explicar el projecte.'),
        apartat('petjada', 'Qui ho podrà veure després?',
          'La **petjada digital** inclou rastres que deixem quan fem servir internet. La **identitat digital** és la imatge que s’hi forma sobre nosaltres amb informació pròpia i d’altres persones.',
          'Abans de compartir en un grup, comprova qui hi té accés. Una persona del grup pot reenviar una imatge o fer-ne una captura. Si alguna cosa et preocupa, demana ajuda a una persona adulta de confiança.'),
        apartat('tria', 'Tres preguntes abans de compartir',
          'Pregunta’t **què** vols mostrar, **qui** ho veurà i **quines dades** necessites. Si hi reconeixes altres persones, parla amb elles i seguiu amb la mestra o el mestre les pautes del centre.',
          'Podeu fer una foto nova centrada en el projecte, treure noms del cartell o presentar el treball amb un dibuix. Si algú expressa que no vol sortir en una imatge, respecteu la seva decisió i busqueu una manera de mostrar el treball.',
          repte('Tria què envies i a qui', 'Imagineu un vídeo d’una maqueta amb una persona i un full amb cognoms al darrere. Proposeu una nova versió que mostri la feina. Decidiu si el grup de classe necessita el mateix accés que les persones de fora del centre.')),
      ],
      guia: ['Busca una pista que permeti identificar algú.', 'Digues quina part del projecte voleu mostrar.', 'Tria una manera de mostrar-la que deixi fora aquella dada.'],
      ampliacio: [repte('La fotografia ja s’ha compartit', 'Una companya descobreix que una foto seva s’ha reenviat sense que ella ho volgués. Escriu què pot fer el grup per aturar nous reenviaments i què podria fer una persona adulta del centre per ajudar.')],
    });

  const cel = itinerari('terra-i-mapes', 'La Terra i les seves representacions', 'Geografia');
  const poblacio = itinerari('poblacio-i-territori', 'Població i territori', 'Geografia');

  fitxa(cel, 'M102', 'estrelles-i-llum-nocturna', 'Per què veiem menys estrelles a la ciutat?',
    'La mateixa nit, dues persones miren la mateixa regió del cel. Una hi compta sis estrelles i l’altra, setze. Què pot explicar aquesta diferència?', {
      descripcio: 'Investiga la contaminació lumínica, compara observacions i justifica una millora de l’enllumenat.',
      curriculum: [
        ['terra', 'entorn', 'Explica com l’enllumenat nocturn altera el cel i pot afectar els éssers vius.'],
        ['indagacio', 'recompte', 'Compara observacions del cel amb un protocol i identifica explicacions alternatives.'],
      ],
      fonts: [
        sabersCicleSuperior,
        ['Generalitat · Què és la contaminació lumínica?', 'https://mediambient.gencat.cat/ca/05_ambits_dactuacio/atmosfera/contaminacio_luminica/que-es-la-contaminacio-luminica/'],
      ],
      coverFigure: 'la-llum-que-arriba-al-terra-i-la-que-puja',
      figures: [
        {
          id: 'la-llum-que-arriba-al-terra-i-la-que-puja', section: 'resplendor', name: "La llum que arriba al terra i la que puja", ratio: 2280 / 1300,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m102/la-llum-que-arriba-al-terra-i-la-que-puja-pla.png', thumbnail: 'illustracions/m102/miniatures/la-llum-que-arriba-al-terra-i-la-que-puja-pla.jpg',
              alt: "Dos talls del mateix carrer. A tots dos hi ha llum cap al paviment; al fanal sense pantalla també es dibuixen raigs cap al cel.",
              caption: "La mateixa secció i escala en les dues vistes. Les fletxes contínues van al terra i les discontínues marquen la llum que puja.",
              credit: "Món a mà · Secció esquemàtica segons la referència de la Generalitat.",
            },
            atles: {
              src: 'illustracions/m102/la-llum-que-arriba-al-terra-i-la-que-puja-atles.png', thumbnail: 'illustracions/m102/miniatures/la-llum-que-arriba-al-terra-i-la-que-puja-atles.jpg',
              alt: "Dues perspectives nocturnes del mateix carrer. Els dos fanals il·luminen el paviment i el cel és més fosc a la vista amb pantalla.",
              caption: "Reconstrucció nocturna amb la mateixa càmera i una zona útil de paviment il·luminada en tots dos casos.",
              credit: "Món a mà · Reconstrucció vectorial original.",
            },
          },
        },
        {
          id: 'el-mateix-sector-de-cel-dos-recomptes', section: 'recompte', name: "El mateix sector de cel, dos recomptes", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m102/el-mateix-sector-de-cel-dos-recomptes.png', thumbnail: 'illustracions/m102/miniatures/el-mateix-sector-de-cel-dos-recomptes.jpg',
          alt: "Dos marcs de cel d’igual mida mostren sis estrelles a la plaça i setze al camí fosc. Les sis mantenen posició al segon marc.",
          caption: "Dades d’exemple. El marc, el grup de referència, l’hora i l’orientació es mantenen. Compta un cop cada estrella visible dins el marc.",
          credit: "Dibuix didàctic original de Món a mà.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara les direccions de la llum i la funció de la pantalla." },
        { id: 'atles', label: 'Atles', description: "Observa el mateix carrer i compara la llum sobre el terra i la claredat del cel." },
      ],
      apartats: [
        apartat('resplendor', 'Quan el cel del fons es fa més clar',
          'La **contaminació lumínica** és l’alteració de la foscor natural de la nit per llum artificial. Quan part de la llum s’escampa per l’atmosfera, el cel pot semblar més clar.',
          'Les estrelles més febles destaquen menys sobre un fons clar. També pot costar veure-les si una llum ens enlluerna directament. Els núvols, la Lluna i els obstacles canvien les condicions d’observació.'),
        apartat('recompte', 'Comptem a la mateixa regió del cel',
          'Per comparar dos llocs, observa la **mateixa zona del cel**, a la mateixa hora, i anota els núvols i si hi ha lluna. Deixa que la vista s’acostumi a la foscor abans de comptar.',
          'Si ho proveu, trieu llocs segurs amb una persona adulta. Delimiteu la mateixa zona amb un grup d’estrelles fàcils de trobar i feu el recompte amb el mateix criteri. També podeu treballar amb aquestes dades d’exemple.',
          taula(['Lloc', 'Estrelles visibles', 'Condicions anotades'], [
            ['Plaça il·luminada', '6', 'Cel serè, mateixa hora i lluna sota l’horitzó.'],
            ['Camí fosc', '16', 'Cel serè, mateixa hora i lluna sota l’horitzó.'],
          ], 33)),
        apartat('entorn', 'Portar la llum allà on cal',
          'Podem **dirigir la llum cap a terra**, limitar-ne la intensitat i apagar-la quan no es necessita. Així es pot il·luminar un pas i reduir la llum que surt cap al cel.',
          'La llum nocturna també pot alterar l’activitat d’alguns animals, com els insectes nocturns. Cal decidir quines zones s’han d’il·luminar, en quin horari i amb quina intensitat.',
          repte('Dibuixa una millora per a la plaça', 'Assenyala de quins llocs són els recomptes de 6 i de 16 estrelles. Dibuixa una llum que il·lumini el camí i indica on reduiries la llum que s’escapa. Què observaries abans i després del canvi?')),
      ],
      guia: ['A la plaça es veuen 6 estrelles i al camí se’n veuen 16. Digues on se’n veuen més.', 'Assenyala una condició que ha de ser igual per comparar.', 'Dibuixa una fletxa que mostri cap on dirigiríem la llum d’un fanal.'],
      ampliacio: [repte('I si només tenim dades d’una nit?', 'Organitza observacions en tres vespres a la mateixa hora. Decideix com anotaries la nuvolositat i què faries amb les dades d’un recompte en què no es podia veure tota la regió del cel.')],
    });

  fitxa(proves, 'M103', 'flotabilitat-i-densitat', 'Per què sura un vaixell d’acer?',
    'Una làmina de metall es pot doblegar fins a fer un bol. El metall continua sent el mateix, però la forma nova canvia com es comporta a l’aigua.', {
      descripcio: 'Mesura massa i volum, compara densitats i investiga com la forma afecta la flotabilitat.',
      curriculum: [
        ['materia', 'empenta', 'Relaciona massa i volum amb la densitat i explica la flotabilitat i l’empenta de l’aigua.'],
        ['indagacio', 'assaig', 'Compara dues formes amb la mateixa massa i registra què passa a l’aigua.'],
      ],
      fonts: [
        sabersCicleSuperior,
        ['OpenStax · Principi d’Arquimedes i flotabilitat', 'https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy'],
      ],
      coverFigure: 'dues-formes-del-mateix-material-a-laigua',
      figures: [
        {
          id: 'massa-i-volum-en-dues-lectures', section: 'densitat', name: "Massa i volum en dues lectures", ratio: 2280 / 1310,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m103/massa-i-volum-en-dues-lectures.png', thumbnail: 'illustracions/m103/miniatures/massa-i-volum-en-dues-lectures.jpg',
          alt: "Tres mostres de 100 mil·lilitres tenen masses de 100, 80 i 125 grams. Cada targeta mostra la densitat corresponent.",
          caption: "El volum és el mateix a les tres targetes. Compara la massa i comprova què passa amb la densitat.",
          credit: "Món a mà · Model del cas il·lustrat segons el principi d’Arquimedes i l’assaig de la fitxa.",
        },
        {
          id: 'dues-formes-del-mateix-material-a-laigua', section: 'empenta', name: "Dues formes del mateix material a l’aigua", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m103/dues-formes-del-mateix-material-a-laigua-pla.png', thumbnail: 'illustracions/m103/miniatures/dues-formes-del-mateix-material-a-laigua-pla.jpg',
              alt: "Tall de dos recipients iguals amb el nivell inicial comú i el nivell final. A l’esquerra la bola queda al fons; a la dreta el bol sura.",
              caption: "Cas en què la bola s’enfonsa i el bol sura. Fixa’t en la pujada des del nivell inicial. Si totes dues peces de la mateixa massa suressin, desplaçarien el mateix pes d’aigua.",
              credit: "Món a mà · Model del cas il·lustrat segons el principi d’Arquimedes i l’assaig de la fitxa.",
            },
            atles: {
              src: 'illustracions/m103/dues-formes-del-mateix-material-a-laigua-atles.png', thumbnail: 'illustracions/m103/miniatures/dues-formes-del-mateix-material-a-laigua-atles.jpg',
              alt: "Vista lateral dels mateixos recipients. La bola es veu al fons i la vora del bol queda per sobre de l’aigua.",
              caption: "Reconstrucció del mateix cas. Si la bola reté prou aire, també pot surar. Quan les dues peces de la mateixa massa suren, desplacen el mateix pes d’aigua.",
              credit: "Món a mà · Model del cas il·lustrat segons el principi d’Arquimedes i l’assaig de la fitxa.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara els nivells sobre el mateix tall dels recipients." },
        { id: 'atles', label: 'Atles', description: "Observa el metall, l’aire i el reflex de la superfície en una vista lateral." },
      ],
      apartats: [
        apartat('densitat', 'Quanta massa hi ha en un mateix volum?',
          'La **densitat** relaciona la massa i el volum. Per calcular-la, divideix la massa pel volum. A igual volum, l’objecte amb més massa té una densitat més gran.',
          '100 mL d’aigua tenen una massa aproximada de 100 g. Un bloc de 100 mL que té una massa de 80 g és menys dens que l’aigua. Un bloc del mateix volum amb una massa de 125 g és més dens.'),
        apartat('empenta', 'L’aigua empeny el vaixell cap amunt',
          'Quan un objecte entra a l’aigua, n’aparta una part. L’aigua li fa una **empenta cap amunt**. Quan l’objecte sura, l’empenta equilibra el seu pes.',
          'L’acer del casc és més dens que l’aigua. El vaixell sencer té molt d’espai ple d’aire. Gràcies a la seva forma, pot desplaçar prou aigua per surar abans que n’hi entri per les vores. Amb més càrrega, queda més enfonsat i desplaça més aigua.'),
        apartat('assaig', 'La mateixa massa, dues formes',
          'Fes servir **dues peces de paper d’alumini de la mateixa massa**. Fes-ne una bola ben compacta i un bol de vores altes. Posa-les per separat sobre aigua i anota què observes.',
          'Comproveu la massa de les peces amb una balança i feu les proves amb la mateixa aigua. Anoteu quina part de cada peça queda sota l’aigua i si l’aire queda atrapat o hi entra aigua. Una bola d’alumini pot retenir aire i continuar surant.',
          repte('Carrega el bol a poc a poc', 'Posa fitxes iguals d’una en una al centre del bol. Després de cada fitxa, mira fins on puja l’aigua a la paret del bol. Anota quantes en suporta abans que hi entri aigua. Explica quin canvi has observat mentre hi afegies massa.')),
      ],
      guia: ['Compara dos blocs del mateix volum: un fa 80 g i l’altre 125 g. Quin és més dens?', 'Digues quina força de l’aigua ajuda el bol a surar.', 'Observa si el bol s’enfonsa més quan hi afegeixes una fitxa.'],
      ampliacio: [repte('El lloc de la càrrega importa?', 'Prova la mateixa quantitat de fitxes al centre i després molt a prop d’una vora. Mantén la forma del bol. Compara quan s’inclina, quan entra aigua i què mostra aquesta prova sobre el repartiment de la càrrega.')],
    });

  fitxa(proves, 'M104', 'una-bombeta-en-un-circuit', 'Què cal perquè s’encengui la bombeta?',
    'Tens un portapiles, una bombeta petita, un interruptor i uns cables. Quines connexions necessites? Com ho pots comprovar abans de moure l’interruptor?', {
      descripcio: 'Munta i dibuixa un circuit senzill i segueix les transformacions de l’energia.',
      curriculum: [['materia', 'circuit', 'Construeix un circuit elèctric senzill i relaciona el funcionament de la bombeta amb les transformacions d’energia.']],
      fonts: [
        sabersCicleSuperior,
        ['Science Buddies · Proves amb un circuit senzill de baixa tensió', 'https://www.sciencebuddies.org/stem-activities/which-materials-conduct-electricity'],
      ],
      coverFigure: 'el-recorregut-que-ha-de-quedar-tancat',
      figures: [
        {
          id: 'el-recorregut-que-ha-de-quedar-tancat', section: 'circuit', name: "El recorregut que ha de quedar tancat", ratio: 2280 / 1270,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m104/el-recorregut-que-ha-de-quedar-tancat-pla.png', thumbnail: 'illustracions/m104/miniatures/el-recorregut-que-ha-de-quedar-tancat-pla.jpg',
              alt: "Esquema de la pila de 3 V, la bombeta amb dos contactes numerats i l’interruptor tancat.",
              caption: "Ressegueix el recorregut des d’un pol fins a l’altre. Els números identifiquen els mateixos contactes que a l’Atles.",
              credit: "Món a mà · Model del circuit escolar de baixa tensió de la fitxa, amb suport de Science Buddies.",
            },
            atles: {
              src: 'illustracions/m104/el-recorregut-que-ha-de-quedar-tancat-atles.png', thumbnail: 'illustracions/m104/miniatures/el-recorregut-que-ha-de-quedar-tancat-atles.jpg',
              alt: "Maqueta zenital amb dos elements al portapiles, tres cables aïllats i una bombeta amb un contacte lateral i un a la punta de la base.",
              caption: "Reconstrucció d’una maqueta de 3 V. Troba el contacte lateral de la bombeta i el botó metàl·lic a la punta de la base.",
              credit: "Món a mà · Model del circuit escolar de baixa tensió de la fitxa, amb suport de Science Buddies.",
            },
          },
        },
        {
          id: 'on-es-manifesten-les-transformacions', section: 'energia', name: "On es manifesten les transformacions?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m104/on-es-manifesten-les-transformacions.png', thumbnail: 'illustracions/m104/miniatures/on-es-manifesten-les-transformacions.jpg',
          alt: "Una línia contínua dibuixa el circuit, i dues guies puntejades uneixen la bombeta amb els símbols de la llum i la calor.",
          caption: "La pila transforma energia química en elèctrica. La llum i la calor s’observen a la bombeta. Les línies de punts assenyalen aquestes manifestacions.",
          credit: "Món a mà · Model del circuit escolar de baixa tensió de la fitxa, amb suport de Science Buddies.",
        },
        {
          id: 'dos-estats-del-mateix-interruptor', section: 'interruptor', name: "Dos estats del mateix interruptor", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m104/dos-estats-del-mateix-interruptor.png', thumbnail: 'illustracions/m104/miniatures/dos-estats-del-mateix-interruptor.jpg',
          alt: "Tres circuits comparen un interruptor obert, un de tancat i un de tancat amb un cable desconnectat.",
          caption: "En dos casos la bombeta queda apagada. Localitza l’obertura a l’interruptor i la desconnexió al cable.",
          credit: "Món a mà · Model del circuit escolar de baixa tensió de la fitxa, amb suport de Science Buddies.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Ressegueix la línia tancada i relaciona-la amb els símbols." },
        { id: 'atles', label: 'Atles', description: "Segueix els tres cables fins als components i als dos contactes reals de la bombeta." },
      ],
      apartats: [
        apartat('circuit', 'Dos contactes i un camí complet',
          'En un **circuit tancat**, el corrent pot circular per un camí complet que connecta els dos pols de la pila a través del dispositiu. Obrir el camí interromp el corrent.',
          'Amb l’acompanyament del docent, feu servir un portapiles de baixa tensió, una bombeta escolar adequada a la pila, un interruptor i tres cables aïllats. Connecteu un pol al primer contacte de la bombeta. Connecteu el segon contacte a l’interruptor i torneu de l’interruptor a l’altre pol.',
          'Mantingueu l’interruptor obert mentre munteu el circuit. Connecteu els pols entre si només a través de la bombeta i els altres elements del circuit.'),
        apartat('energia', 'D’on surt la llum?',
          'La **pila** transforma energia química en energia elèctrica. A la bombeta, l’energia elèctrica es transforma en **llum** i **calor**.',
          'Altres sistemes poden proporcionar energia elèctrica. Una placa fotovoltaica aprofita l’energia de la llum i un generador amb maneta transforma energia del moviment. En cada cas podem dibuixar què arriba al dispositiu i en què es transforma.'),
        apartat('interruptor', 'Prediu què passarà i comprova-ho',
          'Un **interruptor** obre o tanca un tram del circuit. Si hi ha una interrupció en un altre punt, la bombeta continua apagada encara que tanquem l’interruptor.',
          repte('Fes tres proves', 'Dibuixa el circuit i prediu si la bombeta s’encendrà amb l’interruptor obert, amb l’interruptor tancat i amb l’interruptor tancat però un cable desconnectat. Obre l’interruptor abans de desconnectar el cable. Registra els resultats i assenyala on queda tallat el camí en cada cas.')),
      ],
      guia: ['Dibuixa la pila i la bombeta i uneix-les amb dos camins entre contactes diferents.', 'Afegeix l’interruptor a un dels camins i marca si queda obert o tancat.', 'Assenyala quan pot circular el corrent i què produeix la bombeta.'],
      ampliacio: [repte('Canvia l’interruptor de lloc', 'Dibuixa un segon circuit amb l’interruptor a l’altre costat de la bombeta, dins del mateix camí. Prediu què passarà quan l’obris en cada muntatge i explica quina propietat del circuit permet fer la predicció.')],
    });

  fitxa(poblacio, 'M105', 'com-canvia-la-poblacio', 'Com ha canviat la població del nostre municipi?',
    'Les xifres d’un municipi pugen un any i baixen el següent. Amb un gràfic veurem quan canvien i amb altres dades investigarem per què.', {
      descripcio: 'Representa l’evolució de la població i interpreta els saldos natural i migratori.',
      curriculum: [
        ['reptes', 'components', 'Interpreta canvis demogràfics i diferencia naixements, defuncions, arribades i sortides.'],
        ['digital', 'evolucio', 'Organitza una sèrie temporal i representa l’evolució de la població amb un gràfic.'],
      ],
      fonts: [
        sabersCicleSuperior,
        ['Idescat · Xifres de població', 'https://www.idescat.cat/tema/xifpo'],
        ['Idescat · Creixement de la població per components a escala municipal', 'https://www.idescat.cat/pub/?geo=mun%3A081043&id=censph&n=16847'],
      ],
      coverFigure: 'la-poblacio-en-una-serie-llegible',
      figures: [
        {
          id: 'la-poblacio-en-una-serie-llegible', section: 'evolucio', name: "La població en una sèrie llegible", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m105/la-poblacio-en-una-serie-llegible.png', thumbnail: 'illustracions/m105/miniatures/la-poblacio-en-una-serie-llegible.jpg',
          alt: "Sèrie de 2022 a 2025 amb 1.200, 1.230, 1.220 i 1.250 habitants. Es destaquen les dades de 2024 i 2025.",
          caption: "Sèrie d’un municipi fictici. L’eix vertical mostra el tram de 1.190 a 1.260 habitants. Llegeix on baixa i calcula el canvi entre 2024 i 2025.",
          credit: "Món a mà · Dades fictícies de la fitxa. Idescat és la font de referència per a municipis reals.",
        },
        {
          id: 'entrades-i-sortides-del-recompte', section: 'components', name: "Entrades i sortides del recompte", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m105/entrades-i-sortides-del-recompte.png', thumbnail: 'illustracions/m105/miniatures/entrades-i-sortides-del-recompte.jpg',
          alt: "Quadre amb 1.220 habitants inicials, un saldo natural de menys 6 i un saldo migratori de més 36, que porten a 1.250 habitants.",
          caption: "Dades fictícies del 2024. Comprova els dos saldos i relaciona’ls amb les xifres d’inici i de final.",
          credit: "Món a mà · Dades fictícies de la fitxa. Idescat és la font de referència per a municipis reals.",
        },
      ],
      apartats: [
        apartat('evolucio', 'Posa les dades per ordre i dibuixa’n l’evolució',
          'Per comparar la **població** al llarg del temps, fes servir xifres del mateix territori i amb la mateixa data de referència. En un gràfic de línies, posa els anys a baix i el nombre d’habitants a l’eix vertical.',
          taula(['Data de referència', 'Habitants del municipi'], [
            ['1 de gener de 2022', '1.200'],
            ['1 de gener de 2023', '1.230'],
            ['1 de gener de 2024', '1.220'],
            ['1 de gener de 2025', '1.250'],
          ], 48),
          'Les dades són d’un municipi fictici. Fes una línia amb les quatre dades. Mantén intervals iguals a cada eix i indica quin tram has triat representar. Marca entre quines dues dates hi ha una baixada.'),
        apartat('components', 'Què explica el canvi?',
          'El **saldo natural** és el nombre de naixements menys el de defuncions. El **saldo migratori** és el nombre de persones que hi arriben a viure menys el de les que se’n van.',
          'Durant el 2024, al municipi de l’exemple hi va haver 10 naixements i 16 defuncions. Hi van arribar 48 persones i se’n van anar 12. Podem calcular cada saldo per explicar el canvi entre l’1 de gener de 2024 i l’1 de gener de 2025.'),
        apartat('lectura', 'Del nostre exemple al municipi real',
          'Per investigar com canvia el teu **municipi**, tria una sèrie de població de l’Idescat i apunta la font, el territori i la data de cada xifra.',
          'Un lloc pot créixer per motius diferents d’un altre. Si només coneixem el total d’habitants, sabem quant ha canviat la població. Ens calen dades de naixements, defuncions i moviments de població per investigar per què.',
          repte('Reconstrueix un any de canvi', 'Calcula la diferència entre els habitants de 2024 i 2025 a la taula. Calcula els dos saldos amb les dades de l’apartat anterior i comprova si, en aquest cas, la seva suma coincideix amb el canvi total.')),
      ],
      guia: ['Compara 1.220 habitants el 2024 i 1.250 el 2025. Calcula quants més n’hi ha.', 'Per al saldo natural, calcula 10 menys 16.', 'Per al saldo migratori, calcula 48 menys 12 i suma-hi el resultat anterior.'],
      ampliacio: [repte('El mateix canvi en municipis diferents', 'Dos municipis guanyen 30 habitants. Un en tenia 1.000 i l’altre 5.000. Calcula quin percentatge de la població inicial representa un augment de 30 a cada municipi. Explica què ens diu aquesta comparació que el recompte de persones tot sol no mostra.')],
    });

  fitxa(disseny, 'M106', 'pont-de-paper', 'Quin pont de paper aguanta més pes?',
    'La classe vol fer un pont perquè unes fitxes passin per damunt d’un buit. Cada pont només pot fer servir un full. Com podem canviar la forma del paper perquè aguanti més càrrega?', {
      descripcio: 'Dissenya un pont de paper amb materials limitats, compara dues formes i revisa el prototip.',
      curriculum: [
        ['disseny', 'millora', 'Dissenya, construeix, posa a prova i millora un prototip amb uns criteris i uns materials definits.'],
        ['indagacio', 'carrega', 'Controla la distància i la càrrega en una prova de resistència i compara els resultats.'],
      ],
      fonts: [sabersCicleSuperior],
      coverFigure: 'dos-ponts-de-paper-amb-la-mateixa-llum',
      figures: [
        {
          id: 'dos-ponts-de-paper-amb-la-mateixa-llum', section: 'formes', name: "Dos ponts de paper amb la mateixa llum", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m106/dos-ponts-de-paper-amb-la-mateixa-llum-pla.png', thumbnail: 'illustracions/m106/miniatures/dos-ponts-de-paper-amb-la-mateixa-llum-pla.jpg',
              alt: "Tall transversal de dos fulls A4, un de pla i un amb dues vores alçades 2 cm. Una vista de costat indica un buit comú de 15 cm.",
              caption: "Els dos talls es dibuixen a escala comparable. Comprova quina geometria canvia i quins elements es mantenen.",
              credit: "Món a mà · Seccions controlades segons la fitxa.",
            },
            atles: {
              src: 'illustracions/m106/dos-ponts-de-paper-amb-la-mateixa-llum-atles.png', thumbnail: 'illustracions/m106/miniatures/dos-ponts-de-paper-amb-la-mateixa-llum-atles.jpg',
              alt: "Dues maquetes de paper sobre llibres iguals amb una fitxa al centre. En la segona, les vores queden aixecades.",
              caption: "Reconstruccions a la mateixa escala. Observa el buit de 15 cm entre llibres i com canvia el relleu de les vores.",
              credit: "Món a mà · Maqueta tridimensional amb la geometria i les condicions de la fitxa.",
            },
          },
        },
        {
          id: 'on-i-com-comptem-el-pes', section: 'carrega', name: "On i com comptem el pes?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m106/on-i-com-comptem-el-pes.png', thumbnail: 'illustracions/m106/miniatures/on-i-com-comptem-el-pes.jpg',
          alt: "Esquema del punt de càrrega i sis recomptes d’exemple. El full pla aguanta 4, 5 i 4 fitxes. El plegat n’aguanta 10, 9 i 10.",
          caption: "Recomptes d’exemple. Afegiu una fitxa igual cada vegada al centre. S’hi proposen 5 segons iguals per pas. La prova s’atura si el full toca la taula o cau la càrrega.",
          credit: "Món a mà · Recompte d’exemple de la fitxa i interval proposat per a la prova.",
        },
        {
          id: 'quina-part-conve-canviar-al-segon-model', section: 'millora', name: "Quina part convé canviar al segon model?", ratio: 2280 / 1320,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m106/quina-part-conve-canviar-al-segon-model-pla.png', thumbnail: 'illustracions/m106/miniatures/quina-part-conve-canviar-al-segon-model-pla.jpg',
              alt: "Dos talls del mateix model plegat comparen vores de 2 i 3 cm. A baix hi ha dos espais per anotar els resultats.",
              caption: "En aquesta proposta només es modifica l’alçada del plec. El full, els llibres, el buit i el punt de càrrega es mantenen.",
              credit: "Món a mà · Exemple de millora aïllada segons el procediment de la fitxa.",
            },
            atles: {
              src: 'illustracions/m106/quina-part-conve-canviar-al-segon-model-atles.png', thumbnail: 'illustracions/m106/miniatures/quina-part-conve-canviar-al-segon-model-atles.jpg',
              alt: "Dues maquetes amb el mateix enquadrament i ampliacions dels plecs de 2 i 3 cm.",
              caption: "Reconstruccions dels dos prototips. Fixa’t en el detall de la vora alçada. Prova tots dos models amb el mateix procediment abans de comparar resultats.",
              credit: "Món a mà · Maqueta tridimensional amb la geometria i les condicions de la fitxa.",
            },
          },
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Compara el tall i identifica què es manté igual quan es canvia el plec." },
        { id: 'atles', label: 'Atles', description: "Observa la profunditat del buit, el relleu de les vores i el punt de càrrega." },
      ],
      apartats: [
        apartat('condicions', 'Un repte amb tres condicions',
          'El **prototip** ha de cobrir un buit de 15 cm, fer servir un full A4 i aguantar tantes fitxes iguals com pugui.',
          'Poseu dos llibres gruixuts estables, de la mateixa alçada, separats 15 cm. Col·loqueu-hi el full amb el costat llarg en la direcció del pont. L’espai entre llibres ha de ser el mateix a cada prova.'),
        apartat('formes', 'Un full pla i un full amb vores plegades',
          'Compareu un **full pla** amb un altre full igual amb les dues vores llargues plegades cap amunt. Tots dos tenen la mateixa quantitat de paper.',
          'Feu cada plec a 2 cm de la vora. Deixeu la mateixa llargada de paper sobre cada suport. Abans de provar-ho, dibuixeu els dos models de costat i feu una predicció.'),
        apartat('carrega', 'La càrrega sempre al mateix lloc',
          'Afegiu **una fitxa cada vegada al centre**. Anoteu quantes n’aguanta abans que el paper toqui la taula o que caigui la càrrega.',
          taula(['Forma', 'Prova 1', 'Prova 2', 'Prova 3'], [
            ['Full pla', '4', '5', '4'],
            ['Vores plegades', '10', '9', '10'],
          ], 37),
          'Les dades de la taula són un exemple. Si repetiu una prova, feu servir un full nou del mateix tipus perquè els plecs o les deformacions anteriors no afectin el resultat.'),
        apartat('millora', 'Canvia una cosa i torna-ho a provar',
          'Per **millorar** el model, trieu un sol canvi i compareu-lo amb el model de referència amb el mateix procediment.',
          repte('Tria què modificaràs', 'Proposeu modificar l’alçada dels plecs o la forma del pont. Dibuixeu la idea, indiqueu quina mesura es manté igual i escriviu el resultat que voldríeu superar.')),
      ],
      guia: ['Separa els llibres 15 cm.', 'Posa les fitxes d’una en una al centre de cada pont.', 'En una prova, el full pla n’aguanta 4 i el plegat 10. Digues quin n’aguanta més i quantes de diferència.'],
      ampliacio: [repte('Guanya sempre el mateix?', 'El pont amb les vores plegades ha aguantat més fitxes al centre. Proposa una prova amb la càrrega prop d’una vora. Explica què mantindries igual i per què no pots donar el resultat per sabut.')],
    });

  fitxa(disseny, 'M107', 'robot-amb-instruccions', 'Com fem arribar un robot al seu destí?',
    'Un robot de paper ha de portar una capsa de la biblioteca al taller. Només sap avançar una casella i girar. Com li donarem les instruccions perquè esquivi els obstacles?', {
      descripcio: 'Escriu i comprova instruccions en blocs per a un robot i substitueix repeticions per un bucle.',
      curriculum: [['disseny', 'depurar', 'Descompon un recorregut, identifica patrons, empra bucles i comprova i depura una seqüència.']],
      fonts: [sabersCicleSuperior, ['Code.org · Depuració en un laberint', 'https://studio.code.org/courses/coursec-2025/units/1/lessons/4/levels/2']],
      coverFigure: 'del-robot-al-punt-darribada',
      figures: [
        {
          id: 'del-robot-al-punt-darribada', section: 'graella', name: "Del robot al punt d’arribada", ratio: 2280 / 1280,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m107/del-robot-al-punt-darribada.png', thumbnail: 'illustracions/m107/miniatures/del-robot-al-punt-darribada.jpg',
          alt: "Graella de cinc per cinc amb inici a A1, obstacles a C2 i B3 i destí a D3. El robot gira a D1.",
          caption: "Ressegueix el recorregut amb un llapis. Des d’A1 mira cap a la dreta i a D1 gira sense canviar de casella.",
          credit: "Món a mà · Seqüència simulada amb la graella i les instruccions de la fitxa.",
        },
        {
          id: 'quan-es-repeteix-un-bloc-dinstruccions', section: 'bucle', name: "Quan es repeteix un bloc d’instruccions", ratio: 2280 / 1560,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m107/quan-es-repeteix-un-bloc-dinstruccions.png', thumbnail: 'illustracions/m107/miniatures/quan-es-repeteix-un-bloc-dinstruccions.jpg',
          alt: "Sis instruccions individuals i tres blocs amb repeticions representen el mateix recorregut fins a D3.",
          caption: "Executa les dues columnes. Comprova que el robot passa per les mateixes caselles i acaba mirant cap avall.",
          credit: "Món a mà · Seqüència simulada amb la graella i les instruccions de la fitxa.",
        },
        {
          id: 'trobar-la-primera-instruccio-que-falla', section: 'depurar', name: "Trobar la primera instrucció que falla", ratio: 2280 / 1380,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m107/trobar-la-primera-instruccio-que-falla.png', thumbnail: 'illustracions/m107/miniatures/trobar-la-primera-instruccio-que-falla.jpg',
          alt: "Dues graelles comparen el gir correcte a D1 i un gir prematur a C1 que porta cap al bloqueig de C2.",
          caption: "El robot gira massa aviat a C1 i el primer pas següent es troba C2 bloquejada. Canvia un sol nombre i torna a executar el programa des d’A1.",
          credit: "Món a mà · Seqüència simulada amb la graella i les instruccions de la fitxa.",
        },
      ],
      apartats: [
        apartat('graella', 'Situem el robot, el destí i els obstacles',
          'Dibuixa una graella de 5 × 5. Les columnes són **A–E**, d’esquerra a dreta, i les files **1–5**, de dalt a baix. El robot és a **A1** i mira cap a la dreta. El destí és **D3**. Bloqueja **C2** i **B3**.',
          taula(['Fila', 'A', 'B', 'C', 'D', 'E'], [
            ['1', 'Inici →', '·', '·', '·', '·'],
            ['2', '·', '·', 'Bloqueig', '·', '·'],
            ['3', '·', 'Bloqueig', '·', 'Destí', '·'],
            ['4', '·', '·', '·', '·', '·'],
            ['5', '·', '·', '·', '·', '·'],
          ], 16)),
        apartat('blocs', 'Una instrucció cada vegada',
          'El bloc **Avança** mou el robot una casella cap on mira. **Gira a la dreta** i **Gira a l’esquerra** el fan girar un quart de volta sense moure’l de casella.',
          'Retalleu targetes amb els blocs o dibuixeu-los en fila. Una persona llegeix i una altra mou el robot. Marqueu la casella i l’orientació després de cada bloc.'),
        apartat('bucle', 'Repetir un pas amb un bloc',
          'Un **bucle** permet repetir una instrucció diverses vegades. **Repeteix 3 vegades [Avança]** fa tres avanços seguits.',
          'D’A1 a D1 hi ha tres avanços si el robot mira cap a la dreta. Un gir a la dreta el deixa mirant cap a la fila 2. Continua la seqüència fins a D3.'),
        apartat('depurar', 'Troba el primer error i corregeix-lo',
          '**Depurar** és localitzar els errors d’una seqüència i comprovar que el canvi els resol.',
          repte('Un gir massa aviat', 'Prova «Repeteix 2 vegades [Avança] → Gira a la dreta → Repeteix 2 vegades [Avança]». En quina casella apareix el primer problema? Canvia un sol nombre i prova el programa sencer des d’A1.')),
      ],
      guia: ['Dibuixa la graella i situa A1, D3 i els dos obstacles.', 'Avança tres vegades des d’A1 i digues on arribes.', 'Gira cap avall sense canviar de casella i escriu quants avanços et falten.'],
      ampliacio: [repte('Canvia l’entorn', 'Bloqueja també D2. Troba un altre recorregut d’A1 a D3, escriu-lo amb blocs i comprova’l. Busca quines repeticions pots agrupar sense canviar el recorregut.')],
    });

  fitxa(cel, 'M108', 'satel-lits-i-residus-espacials', 'Què hi fem, a l’espai, i què hi deixem?',
    'Pots veure una imatge dels núvols de tot un país feta des de l’espai. El satèl·lit que l’ha captada comparteix l’entorn amb altres naus i amb fragments que ja no tenen cap funció.', {
      descripcio: 'Relaciona alguns usos dels satèl·lits amb la vida a la Terra i analitza com reduir els residus en òrbita.',
      curriculum: [['terra', 'decisions', 'Analitza els usos dels satèl·lits i les conseqüències de la contaminació espacial.']],
      fonts: [sabersCicleSuperior, ['ESA · Residus espacials', 'https://www.esa.int/about-us/directorates/operations/space-safety/space-debris'], ['ESA · Observació de la Terra', 'https://www.esa.int/Applications/Observing_the_Earth'],
        ["NASA Earth Observatory · Imatge Landsat del delta de l’Ebre","https://science.nasa.gov/earth/earth-observatory/the-sculpting-of-ebro-delta-91832/"],
        ["ESA · Preguntes sobre residus espacials","https://www.esa.int/articles/space-debris-faq-frequently-asked-questions"],
      ],
      coverFigure: 'que-veu-un-satellit-des-de-dalt',
      figures: [
        { id: 'que-veu-un-satellit-des-de-dalt', section: 'usos', name: "Què veu un satèl·lit des de dalt?", ratio: 2280 / 1130,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m108/que-veu-un-satellit-des-de-dalt-pla.png', thumbnail: 'illustracions/m108/miniatures/que-veu-un-satellit-des-de-dalt-pla.jpg',
              alt: "Esquema d’un satèl·lit amb la trajectòria discontínua i el camp de visió en forma de con. A la dreta, una imatge esquemàtica de costa.",
              caption: "Segueix el con fins a l’àrea observada i relaciona-la amb les dades rebudes a terra.",
              credit: "Món a mà · Dibuix didàctic i retolació editable.",
            },
            atles: {
              src: 'illustracions/m108/que-veu-un-satellit-des-de-dalt-atles.png', thumbnail: 'illustracions/m108/miniatures/que-veu-un-satellit-des-de-dalt-atles.jpg',
              alt: "Imatge Landsat 8 del delta de l’Ebre amb un requadre clar i una ampliació de la mateixa escena que assenyala la desembocadura.",
              caption: "Localitza la desembocadura a les dues vistes. Si tinguessis una imatge d’una altra data, podries seguir-hi canvis de la costa.",
              credit: "NASA Earth Observatory · Michael Taylor i Joshua Stevens · dades Landsat de l’USGS · retall i retolació afegits.",
            },
          },
        },
        { id: 'per-que-les-orbites-necessiten-espai', section: 'residus', name: "Per què les òrbites necessiten espai?", ratio: 2280 / 1050,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m108/per-que-les-orbites-necessiten-espai.png', thumbnail: 'illustracions/m108/miniatures/per-que-les-orbites-necessiten-espai.jpg',
          alt: "Dues òrbites esquemàtiques al voltant de la Terra. Els satèl·lits en servei es diferencien dels fragments i d’un satèl·lit fora d’ús.",
          caption: "Identifica els objectes que fan un servei i els que poden quedar girant com a residus.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
        { id: 'una-accio-que-redueix-restes-en-orbita', section: 'decisions', name: "Una acció que redueix restes en òrbita", ratio: 2280 / 1110,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m108/una-accio-que-redueix-restes-en-orbita.png', thumbnail: 'illustracions/m108/miniatures/una-accio-que-redueix-restes-en-orbita.jpg',
          alt: "Un pla de retirada precedeix el llançament. Dues escenes espacials mostren servei en òrbita i una retirada prevista.",
          caption: "Situa la decisió abans del llançament. Compara-la amb el moment en què s’aplica.",
          credit: "Món a mà · Esquema didàctic basat en les orientacions de l’ESA sobre residus espacials.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix el camp de visió d’un satèl·lit amb un esquema." },
        { id: 'atles', label: 'Atles', description: "Llegeix una observació real del delta i situa el mateix detall al retall." },
      ],
      apartats: [
        apartat('orbita', 'Què vol dir estar en òrbita?',
          'Un **satèl·lit artificial** és un objecte construït que hem posat en òrbita. Mentre avança, la gravetat fa que el seu camí es corbi al voltant de la Terra.',
          'Hi ha òrbites de formes i altituds diferents. Per llegir un esquema, segueix el traç que envolta la Terra i comprova si indica que les distàncies s’han dibuixat a escala.'),
        apartat('usos', 'Per a què ens serveixen els satèl·lits?',
          'Alguns satèl·lits **observen la Terra**. D’altres ajuden a transmetre comunicacions o a saber on som.',
          'Les imatges de la Terra permeten seguir núvols i observar com canvia el territori. Els aparells de navegació poden usar senyals de diversos satèl·lits per calcular una posició.'),
        apartat('residus', 'Objectes que ja no fan cap servei',
          'Els **residus espacials** inclouen satèl·lits fora de servei, parts de coets i fragments que continuen en òrbita.',
          'Els objectes en òrbita es mouen molt de pressa. Un xoc pot danyar una nau en funcionament i produir fragments nous. També hi ha peces que, amb el temps, tornen a l’atmosfera.'),
        apartat('decisions', 'Planificar abans del llançament',
          'Abans d’enviar un satèl·lit, es pot planificar com es **retirarà de l’òrbita de treball** al final de la missió. La solució depèn de l’òrbita i del tipus de satèl·lit.',
          repte('Tria què vols saber de cada objecte', 'En un esquema de l’espai proper a la Terra, dibuixa un satèl·lit actiu, un satèl·lit aturat i un fragment. Quina informació et cal saber per identificar quin encara fa un servei? Explica com ajudaria planificar el final de la missió.')),
      ],
      guia: ['Digues quina informació fa servir una previsió meteorològica que pot venir d’un satèl·lit.', 'Identifica un exemple de residu espacial.', 'Explica què es pot decidir abans del llançament.'],
      ampliacio: [repte('Dues decisions per a un mateix problema', 'Compara planificar la retirada d’un satèl·lit nou i fer el seguiment d’un fragment que ja existeix. Digues en quin moment serveix cada acció i quina informació necessitaria l’equip.')],
    });

  fitxa(digital, 'M109', 'afinar-una-cerca-i-citar', 'Com afinem una cerca i citem el que trobem?',
    'Necessites explicar quins ocells es poden observar al Delta de l’Ebre. La primera cerca et dona anuncis, fotografies i notícies. Com pots trobar una font útil i indicar d’on surt?', {
      descripcio: 'Planifica una cerca, ajusta la consulta, compara fonts i atribueix el material que reutilitzes.',
      curriculum: [['digital', 'atribucio', 'Afina la cerca amb paraules clau i operadors i anota l’origen i la llicència dels materials.']],
      fonts: [
        sabersCicleSuperior,
        ['Google · Opcions per afinar una cerca', 'https://support.google.com/websearch/answer/2466433'],
        ['Creative Commons · Pautes d’atribució', 'https://wiki.creativecommons.org/Best_practices_for_attribution'],
        ["Comissió Europea · Fotografia P-046108/00-23 (fitxa original)","https://audiovisual.ec.europa.eu/en/media/photo/P-046108/00-23"],
        ["Wikimedia Commons · Fotografia, autoria i permís de reutilització","https://commons.wikimedia.org/wiki/File:Biodiversity_-_Pink_flamingos_(P-046108-00-23).jpg"],
        ["Creative Commons · Llicència CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],
      ],
      coverFigure: 'del-material-trobat-al-credit-complet',
      figures: [
        { id: 'que-canvia-quan-concretem-la-cerca', section: 'operadors', name: "Què canvia quan concretem la cerca?", ratio: 2280 / 1130,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m109/que-canvia-quan-concretem-la-cerca.png', thumbnail: 'illustracions/m109/miniatures/que-canvia-quan-concretem-la-cerca.jpg',
          alt: "Tres consultes sobre ocells al delta, primer amb paraules clau, després amb una frase entre cometes i finalment amb un domini.",
          caption: "Compara el text de la consulta i els tipus de resultat que suggereix cada canvi. Els resultats de la làmina són ficticis.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
        { id: 'del-material-trobat-al-credit-complet', section: 'atribucio', name: "Del material trobat al crèdit complet", ratio: 2280 / 1130,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m109/del-material-trobat-al-credit-complet-pla.png', thumbnail: 'illustracions/m109/miniatures/del-material-trobat-al-credit-complet-pla.jpg',
              alt: "Una fitxa fictícia amb quatre camps numerats i un peu imprès amb els mateixos camps en el mateix ordre.",
              caption: "Comprova si el peu permet identificar l’obra, l’autoria, la font i la llicència.",
              credit: "Món a mà · Dibuix didàctic i retolació editable.",
            },
            atles: {
              src: 'illustracions/m109/del-material-trobat-al-credit-complet-atles.png', thumbnail: 'illustracions/m109/miniatures/del-material-trobat-al-credit-complet-atles.jpg',
              alt: "Fotografia documentada de flamencs volant al delta de l’Ebre. Quatre camps identifiquen títol, autoria, font i llicència; es repeteixen al peu.",
              caption: "Comprova els quatre camps de la fotografia a la fitxa de la font. El codi identifica la imatge original.",
              credit: "Biodiversity – Pink flamingos · Josep Lago / AFP-Services / Comissió Europea, Servei Audiovisual · CC BY 4.0 · fotografia redimensionada.",
            },
          },
        },
        { id: 'dues-fonts-i-una-dada-que-es-pot-verificar', section: 'fonts', name: "Dues fonts i una dada que es pot verificar", ratio: 2280 / 1080,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m109/dues-fonts-i-una-dada-que-es-pot-verificar.png', thumbnail: 'illustracions/m109/miniatures/dues-fonts-i-una-dada-que-es-pot-verificar.jpg',
          alt: "Dues targetes fictícies amb autoria, data, abast i extracte sobre flamencs en aigües poc profundes. A sota es compara el que aporta cada font.",
          caption: "Tria una font per saber en quin hàbitat es pot veure l’espècie i una per situar l’observació del grup.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Ressegueix quatre camps de crèdit en un model fictici." },
        { id: 'atles', label: 'Atles', description: "Comprova el crèdit d’una fotografia documentada al delta." },
      ],
      apartats: [
        apartat('pregunta', 'De la pregunta a les paraules clau',
          'Escriu la pregunta sencera i tria **paraules clau** de lloc, tema i finalitat. Per al Delta de l’Ebre, pots començar amb «delta de l’Ebre ocells observació».',
          'Si apareixen molts anuncis, afegeix-hi «guia». Si apareixen pocs resultats, prova un sinònim com «aus» o elimina una paraula. Anota què has canviat i quina mena de resultats apareix ara.'),
        apartat('operadors', 'Limita la cerca amb una pista concreta',
          'En cercadors com Google, les **cometes dobles** busquen una expressió exacta i **site:** limita la cerca a un web o domini.',
          'La consulta «ocells "delta de l’Ebre" site:parcsnaturals.gencat.cat» demana resultats d’aquest domini que continguin l’expressió entre cometes. Escriu el domini enganxat a site:. Si una consulta és massa restrictiva, prova de treure un filtre i compara el resultat.'),
        apartat('fonts', 'Compara què aporta cada resultat',
          'Per triar una **font**, comprova qui l’ha publicada, de quan és i si respon a la pregunta. La posició a la llista depèn de la consulta i dels criteris del cercador.',
          'Una guia del parc pot explicar on observar ocells. Una notícia sobre una sola observació pot donar una data i un lloc més precisos. Obre les pàgines i decideix quina informació et serveix de cadascuna.'),
        apartat('atribucio', 'Deixa escrit d’on has tret la informació',
          'Per **citar** una font, anota l’autoria, el títol, el lloc on es pot trobar i la data si consta. Si reutilitzes una imatge, mira quina llicència té i quines condicions demana.',
          'En una imatge amb llicència CC BY, indica l’autoria, la font i la llicència, i anota si has fet canvis. Afegeix el títol si consta. Una imatge feta a classe o una amb una llicència que permeti l’ús són opcions que pots valorar.',
          repte('Una cerca i una fitxa de font', 'Escriu dues consultes per respondre la pregunta inicial. Compara un resultat de cada consulta i deixa constància de quin t’ajuda més i per què. Prepara una línia d’atribució si la font inclou una imatge que pots reutilitzar.')),
      ],
      guia: ['Subratlla el lloc i el tema de la pregunta.', 'Escriu tres paraules per cercar.', 'A la pàgina triada, troba l’autoria i el títol.'],
      ampliacio: [repte('Una cerca que deixa coses fora', 'Limitant la cerca al web del parc trobes documents útils. Quina mena de fonts quedaran fora? Escriu una segona consulta que pugui trobar-les i explica per què mantindries un registre de totes dues.')],
    });

  fitxa(digital, 'M110', 'protegir-un-compte-digital', 'Com protegim un compte digital?',
    'A l’escola, un missatge diu que cal confirmar el compte de seguida i demana un codi. Què pot fer una persona per comprovar-ho sense donar cap dada?', {
      descripcio: 'Aplica pràctiques de protecció al compte i respon amb criteri davant d’un avís inesperat.',
      curriculum: [['digital', 'avis', 'Aplica normes de seguretat a l’entorn digital, incloent-hi contrasenyes, verificació i resposta a avisos sospitosos.']],
      fonts: [
        sabersCicleSuperior,
        ['INCIBE · Consells per evitar riscos en línia', 'https://www.incibe.es/sites/default/files/2024-12/tips-para-evitar-riesgos-en-linea.pdf'],
        ['INCIBE · Autenticació en dos passos', 'https://www.incibe.es/sites/default/files/docs/osi_autenticacion_2_pasos.pdf'],
      ],
      coverFigure: 'un-avis-inesperat-i-com-verificar-lo',
      figures: [
        { id: 'dues-comprovacions-per-accedir-al-compte', section: 'passos', name: "Dues comprovacions per accedir al compte", ratio: 2280 / 1080,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m110/dues-comprovacions-per-accedir-al-compte.png', thumbnail: 'illustracions/m110/miniatures/dues-comprovacions-per-accedir-al-compte.jpg',
          alt: "Dues pantalles esquemàtiques. La primera té una contrasenya oculta i la segona mostra, com a exemple, la casella d’un codi també ocult.",
          caption: "Identifica el pas addicional i explica què faries si rebessis una comprovació que no has demanat.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
        { id: 'un-avis-inesperat-i-com-verificar-lo', section: 'avis', name: "Un avís inesperat i com verificar-lo", ratio: 2280 / 1130,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m110/un-avis-inesperat-i-com-verificar-lo-pla.png', thumbnail: 'illustracions/m110/miniatures/un-avis-inesperat-i-com-verificar-lo-pla.jpg',
              alt: "Un avís fictici demana pressa i un codi. Una seqüència mostra tres passos: aturar-se, obrir el canal habitual i demanar ajuda.",
              caption: "Assenyala què et faria aturar i en quin moment obriries el compte pel camí conegut.",
              credit: "Món a mà · Dibuix didàctic i retolació editable.",
            },
            atles: {
              src: 'illustracions/m110/un-avis-inesperat-i-com-verificar-lo-atles.png', thumbnail: 'illustracions/m110/miniatures/un-avis-inesperat-i-com-verificar-lo-atles.jpg',
              alt: "En una aula, un alumne mostra l’avís a una adulta de confiança. La pantalla fictícia no mostra dades personals ni codis.",
              caption: "L’avís demanava un codi amb pressa. L’alumne conserva el codi en privat i comprova l’avís pel canal habitual del centre.",
              credit: "Món a mà · Escena editorial recreada per a l’activitat i retolació editable.",
            },
          },
        },
        { id: 'que-canvia-quan-una-clau-es-reutilitza', section: 'contrasenya', name: "Què canvia quan una clau es reutilitza?", ratio: 2280 / 980,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m110/que-canvia-quan-una-clau-es-reutilitza.png', thumbnail: 'illustracions/m110/miniatures/que-canvia-quan-una-clau-es-reutilitza.jpg',
          alt: "Dues parelles de comptes ficticis amb símbols de clau. Una parella comparteix la mateixa forma i l’altra té dues formes diferents.",
          caption: "Compara com s’enllacen els comptes quan la clau es repeteix i què canvia si cadascun té una clau pròpia.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Ordena les decisions de verificació en una seqüència." },
        { id: 'atles', label: 'Atles', description: "Observa una escena de consulta amb una persona adulta de confiança." },
      ],
      apartats: [
        apartat('contrasenya', 'Una clau diferent per a cada compte',
          'Una **contrasenya llarga i única** ajuda a protegir un compte. Evita noms, dates i altres dades fàcils d’endevinar. Mantén la contrasenya en privat.',
          'Una frase de pas pot combinar paraules que no tinguin una relació evident. Fes servir només exemples inventats en aquesta activitat. Si s’ha de recuperar un compte escolar, segueix els passos del centre amb una persona adulta.'),
        apartat('passos', 'Una segona comprovació',
          'La **verificació en dos passos** demana una comprovació addicional després de la contrasenya. Si reps un codi que no has demanat, guarda’l en privat i avisa.',
          'Un servei pot confirmar l’accés amb una aplicació, un dispositiu o un codi. La comprovació complementa la contrasenya. Quan el centre permet triar el mètode, demana ajuda per activar-lo i per saber com tornar a entrar si perds l’accés.'),
        apartat('avis', 'Atura’t i comprova l’avís',
          'Si un missatge inesperat et demana una dada secreta, **atura’t**. Obre el servei pel camí que fas servir habitualment i demana ajuda a una persona adulta de confiança.',
          'La pressa, una petició estranya o una notificació que no esperaves són motius per comprovar l’avís. Si ja has compartit una clau o un codi, avisa de seguida perquè t’ajudin amb els passos de recuperació del servei.',
          repte('Tria què faries primer', 'En el cas del principi, escriu una frase per explicar la situació a una persona adulta. Indica per quin camí consultaries el compte i què faries amb el codi que has rebut.')),
      ],
      guia: ['Marca què demana el missatge inesperat.', 'Digues què has de mantenir en privat.', 'Tria a qui ho explicaries abans de continuar.'],
      ampliacio: [repte('Dues capes, dos problemes', 'En un cas fictici, algú reutilitza la mateixa contrasenya en dos comptes. Un té verificació en dos passos i l’altre no. Explica per què és útil que les claus siguin diferents, fins i tot quan un compte té una segona comprovació.')],
    });

  const economia = itinerari('recursos-i-economia', 'Recursos, economia i vida quotidiana', 'Ciutadania');
  const vida = itinerari('vida', 'La diversitat de la vida', 'Éssers vius');

  fitxa(economia, 'M111', 'petjada-de-l-esmorzar', 'Quina petjada deixa el nostre esmorzar?',
    'Dues persones porten la mateixa ració de poma. Una la porta en una carmanyola que fa servir cada dia. L’altra, en un envàs d’un sol ús. Què podem comparar i quines dades ens falten?', {
      descripcio: 'Segueix els recursos que calen per preparar un esmorzar i compara opcions amb criteris explícits.',
      curriculum: [['ecosocial', 'comparar', 'Relaciona la petjada ecològica amb els recursos limitats, la producció, el transport i els residus.']],
      fonts: [sabersCicleSuperior, ['Global Footprint Network · Dades i mètode de la petjada ecològica', 'https://footprintnetwork.org/resources/data/']],
      coverFigure: 'que-passa-abans-i-despres-desmorzar',
      figures: [
        { id: 'que-passa-abans-i-despres-desmorzar', section: 'recorregut', name: "Què passa abans i després d’esmorzar?", ratio: 2280 / 1130,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m111/que-passa-abans-i-despres-desmorzar-pla.png', thumbnail: 'illustracions/m111/miniatures/que-passa-abans-i-despres-desmorzar-pla.jpg',
              alt: "Quatre dibuixos de la mateixa poma amb recursos indicats en les etapes de conreu, preparació, transport i consum.",
              caption: "Segueix la poma de l’hort al pati. Tria una etapa i explica per a què s’hi fa servir el recurs indicat.",
              credit: "Món a mà · Dibuix didàctic i retolació editable.",
            },
            atles: {
              src: 'illustracions/m111/que-passa-abans-i-despres-desmorzar-atles.png', thumbnail: 'illustracions/m111/miniatures/que-passa-abans-i-despres-desmorzar-atles.jpg',
              alt: "Quatre escenes il·lustrades mostren una poma vermella al pomer, a taula amb la caixa, a la furgoneta i a la carmanyola del pati.",
              caption: "Ressegueix una mateixa poma. En acabar, què caldrà fer amb el recipient i amb les restes, si n’hi ha?",
              credit: "Món a mà · Seqüència editorial recreada per a l’activitat i retolació editable.",
            },
          },
        },
        { id: 'dues-maneres-de-preparar-el-mateix-esmorzar', section: 'comparar', name: "Dues maneres de preparar el mateix esmorzar", ratio: 2280 / 1080,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m111/dues-maneres-de-preparar-el-mateix-esmorzar.png', thumbnail: 'illustracions/m111/miniatures/dues-maneres-de-preparar-el-mateix-esmorzar.jpg',
          alt: "La mateixa ració de poma durant cinc esmorzars. Es dibuixa una carmanyola usada cinc cops davant de cinc envasos d’un sol ús. Cada opció té dues dades pendents.",
          caption: "Compara el nombre d’envasos. Indica quina altra dada buscaries abans d’explicar la petjada del conjunt.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix els recursos en quatre etapes del recorregut de la poma." },
        { id: 'atles', label: 'Atles', description: "Identifica la mateixa poma en quatre moments de la seva cadena." },
      ],
      apartats: [
        apartat('recorregut', 'De l’hort fins al pati',
          'Un aliment necessita **recursos** durant el seu recorregut. Una poma creix amb sòl, aigua i llum, i després es pot guardar, transportar i envasar.',
          'Dibuixa quatre passos: conrear, preparar, transportar i menjar. Anota un recurs necessari en cada pas. Al final del recorregut hi pot haver restes d’aliment, un envàs per llençar o un recipient per rentar i tornar a fer servir.'),
        apartat('petjada', 'Què mesura una petjada ecològica?',
          'La **petjada ecològica** estima quina superfície productiva cal per obtenir recursos que fem servir i absorbir part dels residus que generem, especialment el diòxid de carboni.',
          'Per comparar esmorzars, podem començar observant una part, com el material dels envasos o l’energia del transport. Per estimar la petjada sencera necessitaríem més dades sobre el recorregut.'),
        apartat('comparar', 'Compara la mateixa ració',
          'Fes servir la **mateixa ració** i explica quin criteri compares. Per exemple, pots comptar els envasos d’un sol ús d’una setmana.',
          taula(['Opció', 'Cinc esmorzars', 'Què caldria saber?'], [
            ['Carmanyola', 'El mateix recipient cinc vegades.', 'Quantes vegades es fa servir en total i com es renta.'],
            ['Envàs d’un sol ús', 'Cinc envasos.', 'De quin material són i què se’n fa després.'],
          ], 32),
          repte('Una dada bona per començar', 'Amb cinc esmorzars, explica què pots comptar amb la taula. Si el trajecte de la poma és diferent en cada opció, exactament quina dada afegiries per comparar el transport?')),
      ],
      guia: ['Indica quin aliment és igual en les dues opcions.', 'Compta els envasos d’un sol ús després de cinc esmorzars.', 'Digues una cosa que cal saber de la carmanyola.'],
      ampliacio: [repte('Dues rutes i un sol criteri?', 'Una poma viatja menys quilòmetres i es guarda més temps en una cambra frigorífica. L’altra viatja més quilòmetres i es guarda menys temps. Quines dades d’energia i de transport et permetrien comparar els dos recorreguts?')],
    });

  fitxa(economia, 'M112', 'impostos-i-serveis-compartits', 'Qui paga la biblioteca, els fanals i els parcs?',
    'En un poble, la biblioteca vol obrir més hores i la plaça necessita fanals nous. Com es decideix què es pot pagar amb els diners de què disposa l’ajuntament?', {
      descripcio: 'Relaciona impostos i serveis públics i pren una decisió sobre un pressupost municipal senzill.',
      curriculum: [['ecosocial', 'pressupost', 'Relaciona la funció social dels impostos amb el finançament de serveis públics i interpreta ingressos i despeses.']],
      fonts: [sabersCicleSuperior, ['Agència Tributària · Els ingressos públics i els impostos', 'https://sede.agenciatributaria.gob.es/Sede/educacion-civico-tributaria/programa-educacion-civico-tributaria/que-son-impuestos/contenidos/ingresos-publicos-impuestos.html']],
      coverFigure: 'dels-ingressos-als-serveis',
      figures: [
        { id: 'dels-ingressos-als-serveis', section: 'serveis', name: "Dels ingressos als serveis", ratio: 2280 / 1170,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          variants: {
            pla: {
              src: 'illustracions/m112/dels-ingressos-als-serveis-pla.png', thumbnail: 'illustracions/m112/miniatures/dels-ingressos-als-serveis-pla.jpg',
              alt: "L’esquema suma 24.000 euros d’impostos i 10.000 d’altra administració en un pressupost compartit. Tres sortides representen biblioteca, enllumenat i parcs.",
              caption: "Relaciona els dos ingressos amb el total municipal i localitza els tres serveis i les seves despeses previstes.",
              credit: "Món a mà · Dibuix didàctic i retolació editable.",
            },
            atles: {
              src: 'illustracions/m112/dels-ingressos-als-serveis-atles.png', thumbnail: 'illustracions/m112/miniatures/dels-ingressos-als-serveis-atles.jpg',
              alt: "Il·lustració d’una plaça amb una biblioteca amb llum, un fanal encès i un parc. Cada element està marcat amb el mateix número que al pressupost.",
              caption: "Localitza els tres serveis i busca qui els fa servir. Empra el mateix número per trobar el servei a l’esquema.",
              credit: "Món a mà · Plaça recreada per a l’activitat i retolació editable.",
            },
          },
        },
        { id: 'una-tria-dins-del-pressupost', section: 'pressupost', name: "Una tria dins del pressupost", ratio: 2280 / 1080,
          width: 100, position: 'center', wrap: false, anchor: 'lead',
          src: 'illustracions/m112/una-tria-dins-del-pressupost.png', thumbnail: 'illustracions/m112/miniatures/una-tria-dins-del-pressupost.jpg',
          alt: "Tres serveis sumen 32.000 euros de despesa. Dels 34.000 euros d’ingressos en queden 2.000. La proposta d’horari costa 2.500 euros i hi falten 500.",
          caption: "Suma les despeses, comprova el saldo i compara’l amb el cost d’ampliar l’horari de la biblioteca.",
          credit: "Món a mà · Dibuix didàctic i retolació editable.",
        },
      ],
      figureStyles: [
        { id: 'pla', label: 'Pla', description: "Segueix els diners del pressupost fins als tres serveis." },
        { id: 'atles', label: 'Atles', description: "Localitza els mateixos serveis en una plaça il·lustrada." },
      ],
      apartats: [
        apartat('serveis', 'Serveis que compartim',
          'Un **servei públic** respon a necessitats de la comunitat. Mantenir una biblioteca, l’enllumenat o un parc requereix materials, persones i diners.',
          'Convé pensar qui utilitza cada servei i què passaria si fallés. Per exemple, els fanals ajuden les persones a veure el carrer quan es fa fosc.'),
        apartat('ingressos', 'D’on vénen els diners?',
          'Els **impostos** són pagaments obligatoris establerts per llei amb què les administracions obtenen una part dels diners per finançar despeses i serveis públics.',
          'Una administració pot rebre diners d’altres administracions. Amb un **pressupost** preveu quins ingressos tindrà i com es proposa distribuir les despeses.'),
        apartat('pressupost', 'Pren una decisió amb un pressupost',
          'En un exemple inventat, l’ajuntament preveu **34.000 €** d’ingressos per a tres actuacions. Suma les despeses previstes abans de decidir si hi cap una millora.',
          taula(['Actuació', 'Despesa prevista'], [
            ['Biblioteca', '18.000 €'],
            ['Enllumenat', '8.000 €'],
            ['Parcs', '6.000 €'],
          ], 49),
          'En aquest exemple, 24.000 € dels ingressos provenen d’impostos i 10.000 € arriben d’una altra administració. Tots els imports són dades de l’activitat.',
          repte('Hi cap la millora?', 'Calcula la despesa total i quants diners queden. Ampliar l’horari de la biblioteca costa 2.500 € més. Explica si es pot afegir sense canviar els ingressos ni les altres despeses.')),
      ],
      guia: ['Suma 18.000 €, 8.000 € i 6.000 €.', 'Resta el total a 34.000 €.', 'Compara els diners que queden amb els 2.500 € de la millora.'],
      ampliacio: [repte('Dues necessitats i els mateixos diners', 'Imagina que tens 2.000 € disponibles i que hi ha dues millores de 2.000 € cadascuna. Proposa com decidiries quina és més urgent, a qui faria servei i quines dades caldria conèixer.')],
    });

  fitxa(economia, 'M113', 'cadena-del-cacau', 'Del cacau a la xocolata, qui hi fa què?',
    'Segueix el recorregut d’una rajola de xocolata des d’una finca de cacau fins a un comerç. Quines feines fan possible cada pas i com podem llegir el preu final?', {
      descripcio: 'Segueix una cadena comercial i compara les funcions dels productors, les cooperatives i els comerços.',
      curriculum: [
        ['ecosocial', 'preu', 'Relaciona la cadena d’un producte amb costos, repartiment d’ingressos i cooperació.'],
        ['reptes', 'recorregut', 'Interpreta els intercanvis entre llocs dins d’una cadena de l’economia global.'],
      ],
      fonts: [sabersCicleSuperior, ['FAO · Iniciativa per a un cacau sostenible', 'https://www.fao.org/investment-centre/about-us/how-we-work/investmentplanningpolicy/sustainable-cocoa-initiative/']],
      apartats: [
        apartat('recorregut', 'De la finca a la botiga',
          'Una **cadena comercial** relaciona qui produeix, qui agrupa o transporta, qui transforma i qui ven un producte.',
          'El cacau es conrea i es cull en una finca. Els grans es preparen i es poden agrupar per transportar-los. Una empresa els transforma en xocolata i el comerç fa arribar la rajola a qui la compra. Un producte pot passar per més d’un territori.'),
        apartat('cooperativa', 'Quan els productors s’organitzen',
          'En una **cooperativa**, les persones sòcies s’associen per fer una part de la feina en comú. Per exemple, poden agrupar la producció i negociar com es vendrà.',
          'En comptes de transportar lots petits per separat, una cooperativa pot preparar un lot conjunt. El resultat depèn dels acords, dels costos i de la participació de les persones sòcies.'),
        apartat('preu', 'Què representa cada part del preu?',
          'El **preu final** recull aportacions de diversos passos. En un model simplificat podem repartir el preu entre funcions i comparar els imports.',
          taula(['Funció', 'Part del preu en el model'], [
            ['Producció del cacau', '0,45 €'],
            ['Agrupació i transport', '0,35 €'],
            ['Transformació', '0,85 €'],
            ['Venda', '0,75 €'],
          ], 54),
          'Els imports són inventats. Cada part també pot cobrir costos, com salaris, materials, transport o lloguer. Per saber què queda a cada participant cal conèixer les seves despeses.',
          repte('Llegeix el preu de la rajola', 'Suma les quatre quantitats i digues quina part correspon a la producció del cacau. Explica una feina que pot facilitar una cooperativa. Quina dada et faltaria per saber quant queda a qui ha cultivat el cacau?')),
      ],
      guia: ['Ordena «finca», «fàbrica» i «botiga».', 'Troba qui transforma el cacau en xocolata.', 'Explica una cosa que es pot compartir en una cooperativa.'],
      ampliacio: [repte('Canvia un acord', 'En el model, la part per a la producció augmenta 0,15 € i la de la venda baixa 0,15 €. Calcula els imports nous i el total. Quina altra dada necessites per valorar com afecta cada participant?')],
    });

  fitxa(vida, 'M114', 'xarxa-alimentaria-de-la-bassa', 'Qui es menja qui en una bassa?',
    'En una bassa, unes dàfnies mengen algues i alguns animals es mengen les dàfnies. Quan un organisme serveix d’aliment a més d’un, les fletxes comencen a formar una xarxa.', {
      descripcio: 'Construeix una xarxa alimentària i distingeix el pas de l’energia del retorn de la matèria al medi.',
      curriculum: [['vida', 'materia-i-energia', 'Representa una xarxa alimentària i diferencia el flux d’energia i el cicle de la matèria.']],
      fonts: [sabersCicleSuperior, ['NOAA · Xarxes alimentàries aquàtiques', 'https://www.noaa.gov/education/resource-collections/marine-life/aquatic-food-webs']],
      apartats: [
        apartat('fletxes', 'Què indica una fletxa?',
          'En aquesta **xarxa alimentària**, les fletxes van des de l’organisme que serveix d’aliment fins a l’organisme que se’l menja. **Algues → dàfnies** vol dir que les dàfnies mengen algues.',
          'Les algues són **productores** perquè elaboren matèria orgànica aprofitant la llum. Les dàfnies són petits animals aquàtics i obtenen matèria i energia del que mengen.'),
        apartat('xarxa', 'De dues cadenes a una xarxa',
          'Una **cadena** segueix un camí d’alimentació. Una **xarxa** mostra els diferents camins que es connecten.',
          'En el model, les algues alimenten dàfnies i alguns capgrossos. Les dàfnies serveixen d’aliment a un peix petit i a una larva de libèl·lula. La larva també pot alimentar-se de capgrossos petits. Dibuixa aquests cinc organismes i afegeix les fletxes corresponents.'),
        apartat('materia-i-energia', 'Què va passant i què torna al medi?',
          'L’**energia** entra a la xarxa gràcies a la llum que aprofiten els productors. Una part es transfereix amb l’aliment i una part es dispersa en forma de calor.',
          'Quan hi ha restes, els **descomponedors**, com molts fongs i bacteris, les transformen. Una part de la matèria torna al medi en forma de nutrients que els productors poden aprofitar. Així la matèria circula.',
          repte('Segueix una fletxa i imagina un canvi', 'Marca dos camins que comencin a les algues. Si durant uns dies disminueixen les dàfnies, quins organismes del model poden trobar menys aliment? Explica quina altra informació et caldria abans de dir que també disminuiran.')),
      ],
      guia: ['Dibuixa «Algues → dàfnies → peix petit».', 'Digues què mengen les dàfnies en aquest model.', 'Afegeix una fletxa de les dàfnies a la larva de libèl·lula i explica què indica.'],
      ampliacio: [repte('Un mateix canvi, diverses conseqüències', 'Després d’una setmana amb poca llum es compten menys algues. Traça dos camins que podrien portar aquest canvi a altres organismes. Tria una mesura que recolliries durant diverses setmanes per comprovar una de les prediccions.')],
    });

  fitxa(disseny, 'M115', 'porta-amb-sensor-i-motor', 'Com fem una porta que s’obri quan detecta algú?',
    'Una fitxa de cartó fa de vianant i s’acosta a la porta d’una maqueta. Quina informació necessita la porta? Què li permet obrir-se i com decideix quan tornar a tancar?', {
      descripcio: 'Construeix una maqueta de porta, combina sensor i actuador i comprova una regla d’obertura i tancament.',
      curriculum: [['disseny', 'provar', 'Integra un sensor i un actuador en una maqueta i avalua la resposta amb casos de prova.']],
      fonts: [sabersCicleSuperior, ['Micro:bit Educational Foundation · Fer servir un servomotor', 'https://support.microbit.org/support/solutions/articles/19000101864-using-a-servo-with-the-micro-bit']],
      apartats: [
        apartat('entrada-sortida', 'Mesurar i fer moure són dues feines',
          'El **sensor** mesura a quina distància hi ha un objecte. L’**actuador** és la peça que fa moure la porta quan rep una ordre.',
          'Un servomotor pot girar fins a una posició determinada. Per provar la idea en paper, una persona pot llegir la distància en una targeta i una altra pot moure la porta quan rep l’ordre.'),
        apartat('maqueta', 'Muntem una porta amb dues posicions',
          'Dibuixa una entrada, fixa-hi una porta petita de cartó amb cinta que faci de frontissa i marca les posicions **oberta** i **tancada**.',
          'Prepara targetes amb lectures de distància. Dibuixa fletxes entre «sensor», «regla» i «actuador». Si disposeu de material de robòtica, podeu representar el moviment amb un servomotor escolar muntat amb el docent i una porta lleugera de cartó.'),
        apartat('regla', 'Obrir aviat i tancar després de dues lectures',
          'Si la lectura és de **10 cm o menys**, la porta s’obre i el recompte de lectures llunyanes torna a zero. Si és de **més de 10 cm** dues vegades seguides, es tanca.',
          'Comença amb la porta tancada i el recompte a zero. Una sola lectura llunyana manté la posició que ja tenia la porta. Registra la posició i el recompte després de cada lectura.'),
        apartat('provar', 'Prova la regla abans de canviar-la',
          'La prova inclou una lectura al límit de **10 cm**, una lectura llunyana aïllada i dues lectures llunyanes seguides.',
          taula(['Ordre de prova', 'Lectures en centímetres'], [
            ['Cas A', '14, 10, 12, 9, 12, 15'],
            ['Cas B', '8, 11, 11'],
          ], 38),
          repte('Assenyala quan es mou la porta', 'Simula els dos casos per separat, començant sempre amb la porta tancada. Escriu després de quina lectura s’obre i després de quina es torna a tancar. Què passaria en el cas A si es tanqués a la primera lectura de més de 10 cm?')),
      ],
      guia: ['Mou la porta de cartó per representar l’actuador.', 'Comença amb la porta tancada i passa les targetes 8, 11 i 11.', 'Marca quan s’obre i quan es tanca.'],
      ampliacio: [repte('I si no hi ha cap lectura?', 'Imagina que la porta és oberta i el sensor retorna una lectura desconeguda. Proposa què hauria de fer el model, quina indicació donaria i com provaries que aplica la regla nova.')],
    });

  fitxa(disseny, 'M116', 'suport-estable-de-tauleta', 'Com dissenyem un suport de tauleta que no tombi?',
    'Voleu fer una lectura amb una tauleta dreta sobre la taula. El primer suport es mou quan toques la pantalla. Què podeu dibuixar, mesurar i canviar abans de repetir la prova?', {
      descripcio: 'Pren mides, dibuixa un suport a escala i compara l’estabilitat de dos prototips.',
      curriculum: [
        ['disseny', 'millorar', 'Utilitza un croquis 2D per construir i millorar un prototip a partir de les mides i els criteris d’ús.'],
        ['indagacio', 'prova', 'Manté les condicions de la prova i registra l’estabilitat de dos dissenys.'],
      ],
      fonts: [sabersCicleSuperior],
      apartats: [
        apartat('mides', 'Prenem mides i decidim quina prova ha de superar',
          'Un **requisit** explica què ha de poder fer el suport. Ha de sostenir el model, deixar la superfície de lectura visible i mantenir-se dret quan el toquem.',
          'Talleu un model de tauleta de cartó rígid de 16 × 10 cm. Mesureu-ne el gruix i prepareu un topall baix que impedeixi que llisqui. Feu servir aquest mateix model en totes les proves.'),
        apartat('croquis', 'Dibuixa la base, el respatller i el topall',
          'En una **vista lateral**, pots marcar la fondària de la base i la inclinació del respatller. En el dibuix a escala 1:1, 1 cm del paper correspon a 1 cm del prototip.',
          'Dibuixa dues bases de 5 cm i 9 cm de fondària. El respatller i el topall han de tenir la mateixa posició respecte de la vora de davant. Indica al dibuix què es manté igual i què canvia.',
          'Retalla les bases en cartó i fixa cada respatller amb dos reforços triangulars iguals i cinta. Enganxa el topall a davant i comprova que el model s’hi recolza amb el mateix angle als dos suports.'),
        apartat('prova', 'Compara sense canviar el gest',
          'Una base més ampla en la direcció de la bolcada pot ajudar el model a mantenir-se dret. Fes cada **prova** amb la mateixa tauleta de cartó i sobre una taula plana.',
          'Amb un regle vertical darrere de cada suport, inclina lentament la part alta del model cap enrere fins a una marca acordada. Anota si el suport es mou, es recupera o tomba. Repeteix-ho tres vegades en cada suport, amb el mateix gest i la mateixa marca.'),
        apartat('millorar', 'Revisa el dibuix amb les dades de la prova',
          'Per **avaluar** el disseny, explica si compleix els requisits i proposa una millora que es pugui tornar a provar.',
          repte('Presenta les dues proves', 'Dibuixa una vista lateral de cada suport i marca la fondària de la base. Escriu quin ha estat més estable en la prova. Si en un el model rellisca abans de tombar, quina part canviaries?')),
      ],
      guia: ['Dibuixa la tauleta de cartó i el seu topall.', 'Escriu 5 cm en una base i 9 cm a l’altra.', 'Digues quina cosa has de mantenir igual per comparar els dos suports.'],
      ampliacio: [repte('Un suport que càpiga en un espai petit', 'L’espai disponible admet una base de 7 cm. Proposa un canvi al respatller o al topall, actualitza el dibuix a escala i explica com comprovaries que manté un angle de lectura còmode.')],
    });

  fitxa(cel, 'M117', 'brises-de-mar-i-terra', 'Per què la brisa pot canviar entre el dia i la nit?',
    'Una tarda, a prop de la platja, el vent arriba des del mar. De matinada, en un dia tranquil, pot arribar des de terra. Què ha canviat?', {
      descripcio: 'Relaciona la temperatura de la costa i el mar amb la circulació de l’aire.',
      curriculum: [
        ['terra', 'dia-i-nit', 'Relaciona l’escalfament de la terra i el mar amb el moviment de l’aire en un model de brises.'],
        ['reptes', 'observacio', 'Interpreta observacions de temperatura i vent per explicar un fenomen atmosfèric.'],
      ],
      fonts: [sabersCicleSuperior, ['National Weather Service · Glossari de brises', 'https://forecast.weather.gov/glossary.php?word=breeze']],
      apartats: [
        apartat('escalfar', 'La terra i el mar canvien a ritmes diferents',
          'En un dia tranquil, la **terra** sol escalfar-se i refredar-se més de pressa que el **mar**. Això pot fer que el lloc més càlid canviï entre la tarda i la nit.',
          'L’aire de sobre s’escalfa en contacte amb la superfície. L’aire més càlid és menys dens que l’aire més fred que l’envolta i tendeix a pujar.'),
        apartat('dia-i-nit', 'D’on ve la brisa que notem?',
          'De dia, si la terra és més càlida, pot aparèixer una **brisa marina** que va del mar cap a terra. De nit, si el mar queda més càlid, pot aparèixer una **brisa terrestre** que va de terra cap al mar.',
          taula(['Moment', 'Temperatura a terra', 'Temperatura del mar'], [
            ['Tarda · 15 h', '26 °C', '20 °C'],
            ['Matinada · 4 h', '14 °C', '19 °C'],
          ], 35),
          'Les temperatures de les dues superfícies són d’un model didàctic. Dibuixa una fletxa que pugi sobre la zona més càlida i una fletxa arran de terra o d’aigua que hi porti aire des de la zona més freda.'),
        apartat('observacio', 'Com comprovem cap on va l’aire?',
          'Per investigar una **brisa**, anota d’on ve el vent, l’hora i les temperatures en més d’una observació. Un vent general més fort pot dominar el moviment de l’aire.',
          repte('Dues fletxes i dues hores', 'Dibuixa la direcció de la brisa arran de la superfície per a cada fila de la taula. En una observació real al mateix lloc, quines dades anotaries per comprovar si el model encaixa?')),
      ],
      guia: ['A la tarda, compara 26 °C a terra i 20 °C al mar.', 'Marca amb una fletxa el lloc on l’aire més càlid puja.', 'Assenyala d’on arriba l’aire que el substitueix.'],
      ampliacio: [repte('Quatre dies a la mateixa platja', 'Tres dies tranquils observes una brisa marina a la tarda. Un quart dia hi ha un vent fort que ve de terra. Quina dada del vent et caldria comparar abans de relacionar aquest últim dia amb la brisa del model?')],
    });

  fitxa(cel, 'M118', 'del-desglac-al-riu', 'Què canvia al riu quan es fon la neu?',
    'Fa dies que no plou a la conca, però el riu porta més aigua. A la muntanya han pujat les temperatures. Poden estar relacionades totes dues observacions?', {
      descripcio: 'Segueix l’aigua del desglaç i compara dades de temperatura, neu i cabal.',
      curriculum: [
        ['terra', 'recomptes', 'Relaciona temperatura, neu acumulada i canvi de cabal en una conca.'],
        ['indagacio', 'causes', 'Interpreta sèries de mesures i cerca dades per comparar explicacions.'],
      ],
      fonts: [sabersCicleSuperior, ['USGS · El desglaç en el cicle de l’aigua', 'https://www.usgs.gov/water-science-school/science/snowmelt-runoff-and-water-cycle']],
      apartats: [
        apartat('recorregut', 'De la neu acumulada fins a la llera',
          'Quan la **neu es fon**, una part de l’aigua es filtra al sòl i una altra baixa pel vessant. Els rierols i afluents poden conduir-la fins al riu.',
          'La neu reté durant setmanes o mesos una part de l’aigua que ha precipitat. El moment en què es fon depèn de la temperatura, la llum, l’altitud i altres condicions.'),
        apartat('recomptes', 'Llegim quatre dies de dades',
          'El **cabal** indica quanta aigua passa per un punt del riu cada segon. Per interpretar-lo, compara què passa riu avall amb els canvis a la muntanya.',
          taula(['Dia', 'Temperatura màxima', 'Gruix de neu', 'Cabal'], [
            ['1', '2 °C', '42 cm', '4 m³/s'],
            ['2', '5 °C', '37 cm', '5 m³/s'],
            ['3', '9 °C', '32 cm', '7 m³/s'],
            ['4', '12 °C', '24 cm', '10 m³/s'],
          ], 18),
          'En aquest exemple inventat no plou. Les dades de neu són del mateix punt de muntanya i les de cabal, del mateix punt del riu. El gruix de neu també pot baixar perquè la neu es compacta.'),
        apartat('causes', 'Quines dades donarien més força a la idea?',
          'Per relacionar el **desglaç** amb la pujada del riu, comprova si també ha plogut a altres parts de la conca o si ha canviat la sortida d’aigua d’un embassament.',
          repte('Explica el canvi amb tres mesures', 'Indica com canvien la temperatura, la neu i el cabal entre el dia 1 i el 4. Dibuixa un camí possible de l’aigua fins al riu i apunta una dada que voldries comprovar.')),
      ],
      guia: ['El dia 1 hi ha 42 cm de neu i el dia 4, 24 cm. Digues què ha canviat.', 'El cabal passa de 4 a 10 m³/s. Digues si puja o baixa.', 'Dibuixa una fletxa de la neu que es fon cap al rierol.'],
      ampliacio: [repte('La pujada arriba més tard', 'Una estació a la capçalera registra la pujada al matí i una altra més avall a la tarda. Proposa per què poden passar hores entre les dues mesures i com compararies ambdues sèries.')],
    });

  fitxa(digital, 'M119', 'escriure-un-document-de-grup', 'Com fem un document de grup sense perdre els canvis?',
    'Quatre alumnes preparen una pàgina sobre el pati. Dues persones han canviat la mateixa frase i una tercera havia deixat una pregunta al marge. Com poden reprendre la feina i decidir què queda al text?', {
      descripcio: 'Reparteix permisos, coordina l’edició i recupera informació del document a partir de l’historial.',
      curriculum: [['digital', 'versions', 'Fa servir permisos, comentaris i l’historial de versions per col·laborar amb respecte i conservar els canvis.']],
      fonts: [
        sabersCicleSuperior,
        ['Google Workspace · Compartir fitxers i col·laborar', 'https://support.google.com/a/users/answer/9296687'],
        ['Google · Consultar els canvis d’un fitxer', 'https://support.google.com/docs/answer/190843'],
      ],
      apartats: [
        apartat('permisos', 'Qui necessita fer què?',
          'Els **permisos** indiquen si una persona pot llegir, comentar o editar un document. Trieu el permís segons la feina que li toca i compartiu el fitxer amb el grup acordat.',
          'Les persones que redacten poden necessitar permís d’edició. Una persona que fa una revisió pot afegir comentaris si el programa li dona aquesta opció. Qui només ha de consultar el resultat pot tenir accés de lectura.'),
        apartat('comentaris', 'Deixa una proposta allà on es pugui entendre',
          'Un **comentari** queda lligat a un fragment i permet proposar canvis sense substituir de seguida el text. Escriu quina part vols revisar i explica el motiu.',
          'Podeu repartir-vos els apartats i revisar-ne un d’un altre grup. Quan hi ha una proposta, qui ha escrit el text pot respondre i l’equip pot decidir com tancar el comentari.'),
        apartat('versions', 'Torna a trobar una frase d’abans',
          'L’**historial de versions** permet veure estats anteriors del document si tens accés a aquesta funció. Abans de restaurar una versió sencera, comprova quins canvis més recents hi ha.',
          'En el cas de la classe, es pot copiar la frase útil d’una versió anterior al document actual. Així es poden conservar els paràgrafs nous i comparar les dues frases abans de decidir.',
          repte('Recupera només el que et cal', 'La versió de dilluns té una definició que el grup vol recuperar. La de dimarts incorpora una conclusió nova. Explica quina versió consultaries, què en copiaries i com confirmaries que es manté la conclusió.')),
      ],
      guia: ['Relaciona llegir, comentar i editar amb tres feines diferents.', 'Digues què pots fer servir per opinar al marge.', 'Assenyala quina versió miraries per recuperar la definició.'],
      ampliacio: [repte('Prepareu una revisió de grup', 'Dissenya tres passos per revisar el document en què hi hagi un comentarista, dues persones que editen i algú que llegeix el resultat final. Decideix en quin moment identificaríeu una versió per poder-hi tornar.')],
    });

  fitxa(proves, 'M120', 'com-investiguem-la-calor-urbana', 'Qui investiga per què una plaça s’escalfa tant?',
    'A la sortida de l’escola, una part de la plaça és al sol i una altra és a l’ombra. L’ajuntament vol saber on es concentra més calor. Què podem mesurar i qui pot ajudar a interpretar-ho?', {
      descripcio: 'Compara mesures de temperatura de superfícies i relaciona la recerca amb feines i decisions sobre l’espai públic.',
      curriculum: [
        ['indagacio', 'equip', 'Relaciona la recollida i l’anàlisi de dades amb professions científiques i tècniques des d’una perspectiva de gènere.'],
        ['ecosocial', 'decisio', 'Fa servir evidències de temperatura per justificar una actuació d’adaptació a la calor.'],
      ],
      fonts: [sabersCicleSuperior, ['Agència de Protecció Ambiental dels EUA · Mesurar illes de calor', 'https://www.epa.gov/heatislands/measuring-heat-islands']],
      apartats: [
        apartat('pregunta', 'Què s’escalfa més i on ho mesurem?',
          'La **temperatura de la superfície** mesura com és de calent el paviment, un banc o la terra. La temperatura de l’aire és una altra mesura.',
          'Per comparar l’efecte de l’ombra, busca dos punts del mateix material, un al sol i un a l’ombra. Mesura’ls quasi alhora, amb el mateix aparell i mètode. Anota si és un dia serè i repeteix la prova en més d’un punt.'),
        apartat('mesures', 'Llegim diferències amb dades',
          'En aquesta taula d’exemple hi ha **temperatures de superfície** mesurades a la mateixa hora.',
          taula(['Material', 'Al sol', 'A l’ombra'], [
            ['Asfalt', '42 °C', '31 °C'],
            ['Fusta d’un banc', '35 °C', '28 °C'],
          ], 42),
          'Per mirar l’efecte de l’ombra en l’asfalt, compara les dues dades de la primera fila. Per comprovar si el resultat es repeteix, caldrien altres punts i dies.'),
        apartat('equip', 'Quines feines entren a la recerca?',
          'Les persones que investiguen el **clima urbà** poden mesurar i interpretar la calor. Altres perfils, com l’urbanisme o la jardineria, poden estudiar on i com crear ombra.',
          'Una observació de la classe o dels veïns ajuda a triar llocs que s’utilitzen sovint. Repartiu i intercanvieu els papers de mesurar, registrar, dibuixar el mapa i explicar les dades. Les professions i les feines de recerca estan obertes a tothom.'),
        apartat('decisio', 'De la mesura a una proposta',
          'Una **proposta** pot indicar un lloc concret per fer ombra i com es comprovarà el seu efecte. Cal escoltar les persones que fan servir la plaça.',
          repte('Quina dada donaries a l’ajuntament?', 'Calcula les diferències al sol i a l’ombra per a l’asfalt i la fusta. Digues quina proposta faria el vostre equip i què tornaria a mesurar després.')),
      ],
      guia: ['Compara els 42 °C al sol i els 31 °C a l’ombra de l’asfalt.', 'Tria on posaries un punt d’ombra i explica el motiu.', 'Digues qui podria ajudar a fer la mesura o preparar la proposta.'],
      ampliacio: [repte('Què falta per saber si l’espai és més confortable?', 'La segona campanya confirma que el paviment és més fresc. Tria una mesura de l’aire i una observació sobre com es fa servir la plaça que completin l’avaluació.')],
    });

  const cos = itinerari('cos-huma-en-funcionament', 'El cos humà en funcionament', 'Éssers vius');

  fitxa(economia, 'M121', 'repartir-aigua-en-sequera', 'Com repartim l’aigua quan n’hi ha menys?',
    'En una conca imaginària, després de molts mesos amb poca pluja es disposa de menys aigua. Cal comparar què necessiten les persones, els conreus, les activitats econòmiques i el mateix riu.', {
      descripcio: 'Interpreta un balanç d’aigua i argumenta un repartiment quan es redueix la disponibilitat.',
      curriculum: [['ecosocial', 'repartiment', 'Analitza l’aigua com a recurs limitat i justifica prioritats d’ús i de protecció del medi.']],
      fonts: [sabersCicleSuperior, ['Agència Catalana de l’Aigua · Pla de sequera', 'https://aca.gencat.cat/ca/plans-i-programes/pla-de-sequera/']],
      apartats: [
        apartat('recurs', 'Qui necessita l’aigua de la conca?',
          'L’**aigua disponible** és limitada. En una conca, se’n fa servir per beure, rentar, regar o treballar, i també en cal perquè el riu funcioni com a ecosistema.',
          'Les plantes i els animals del riu depenen de les seves condicions. Quan el cabal baixa, poden canviar el corrent, la temperatura i l’espai amb aigua.'),
        apartat('balanc', 'Llegim un balanç amb les mateixes unitats',
          'En aquest **cas inventat**, la conca passa de tenir **100 a 80 unitats d’aigua** durant un mateix període. Cada unitat representa el mateix volum.',
          taula(['Destinació', 'Repartiment inicial'], [
            ['Llars i serveis essencials', '35 unitats'],
            ['Conreus', '25 unitats'],
            ['Altres activitats econòmiques', '20 unitats'],
            ['Aigua que queda al riu', '20 unitats'],
          ], 55),
          'En el model, l’equip ha acordat conservar les 35 unitats per a llars i serveis essencials i les 20 que queden al riu. Feu servir aquests valors per resoldre el repte.'),
        apartat('repartiment', 'Fes una proposta i explica què implica',
          'Per fer un **repartiment**, suma primer les quantitats acordades. Amb les unitats restants, proposa un repartiment per a les altres activitats i justifica’l.',
          repte('Reparteix les 80 unitats', 'Calcula quantes unitats queden per a conreus i altres activitats econòmiques. Proposa com repartir-les, comprova que el total sigui 80 i explica un efecte possible de la decisió per a cada grup.')),
      ],
      guia: ['Suma les 35 unitats de les llars i les 20 del riu.', 'Resta aquesta quantitat de 80.', 'Proposa com repartir el que queda entre conreus i altres activitats.'],
      ampliacio: [repte('Una segona proposta sota la mateixa regla', 'Compara un repartiment que reparteix les reduccions per igual en unitats amb un altre que prioritza un conreu concret. Quines dades sobre cada activitat et caldrien per justificar una tria?')],
    });

  fitxa(proves, 'M122', 'fonts-electricitat-i-xarxa', 'D’on ve l’electricitat que arriba a l’escola?',
    'A l’escola podem encendre un llum tant quan fa sol com quan és fosc. L’electricitat que hi arriba es pot haver generat de maneres diferents. Com es transforma l’energia en cada cas?', {
      descripcio: 'Compara maneres de generar electricitat, segueix el camí per la xarxa i interpreta una combinació de fonts.',
      curriculum: [
        ['materia', 'transformacions', 'Descriu la transformació i la transferència d’energia en diversos sistemes de generació elèctrica.'],
        ['ecosocial', 'comparar', 'Compara fonts d’electricitat segons els recursos que necessiten i els seus impactes ambientals.'],
      ],
      fonts: [sabersCicleSuperior, ['Red Eléctrica · Com funciona el sistema elèctric?', 'https://www.ree.es/es/sala-de-prensa/infografias-y-mapas/como-funciona-el-sistema-electrico']],
      apartats: [
        apartat('transformacions', 'Tres maneres de generar electricitat',
          'Generar **electricitat** és convertir energia d’altres formes. Podem aprofitar la llum del Sol, l’aigua en moviment o l’energia química d’un combustible.',
          taula(['Font', 'Transformació a la central'], [
            ['Sol', 'Les plaques fotovoltaiques converteixen part de l’energia de la llum en electricitat.'],
            ['Aigua en moviment', 'L’aigua mou una turbina connectada a un generador elèctric.'],
            ['Gas', 'La combustió fa possible el moviment d’una turbina que acciona un generador.'],
          ], 36)),
        apartat('xarxa', 'De la generació al llum de l’aula',
          'La **xarxa elèctrica** connecta molts llocs de generació i de consum. L’aportació de cada font pot variar segons l’hora i les condicions.',
          'Quan encenem un llum, l’energia elèctrica es transforma en llum i calor. Per saber quines fonts generaven electricitat en un moment concret podem consultar dades del sistema elèctric.'),
        apartat('comparar', 'Compara més d’un criteri',
          'Una font és **renovable** si es refà de manera natural a una escala de temps humana. Per comparar fonts també podem mirar les emissions, l’espai que ocupen i la disponibilitat del recurs.',
          'Les plaques necessiten llum i espai. Una central hidroelèctrica pot afectar el cabal d’un riu. La combustió del gas produeix diòxid de carboni.',
          repte('Quina font ha canviat?', 'En un model amb tres fonts, al migdia es generen 50 unitats amb el Sol, 30 amb l’aigua i 20 amb el gas. Al vespre se’n generen 5, 40 i 55, respectivament. Comprova el total a cada hora. Quina font disminueix més? Quina dada et faltaria per comparar l’impacte dels dos moments?')),
      ],
      guia: ['Relaciona Sol amb plaques i aigua amb turbina.', 'En el model, compara les 50 unitats solars del migdia amb les 5 del vespre.', 'Explica en què es transforma l’energia quan s’encén el llum.'],
      ampliacio: [repte('Una dada local i una dada del sistema', 'Si l’escola té plaques solars, quina mesura caldria per saber quanta electricitat proporcionen aquell dia? Quina dada del conjunt de la xarxa consultaries per saber quines altres fonts generaven electricitat a la mateixa hora?')],
    });

  fitxa(cos, 'M123', 'de-l-entrepa-als-musculs', 'Què passa entre l’entrepà i els músculs?',
    'Has menjat un entrepà i després has corregut al pati. Els aliments, l’aire que respires i la sang intervenen en el que necessiten els músculs. Seguim quin paper fa cadascun.', {
      descripcio: 'Relaciona digestió, respiració i circulació amb l’arribada de nutrients i oxigen als músculs.',
      curriculum: [['vida', 'celles', 'Integra el paper de la digestió, la respiració i la circulació per explicar com obtenen energia les cèl·lules.']],
      fonts: [
        sabersCicleSuperior,
        ['NIDDK · L’aparell digestiu i el seu funcionament', 'https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-digestivas/aparato-digestivo-funcionamiento'],
        ['NHLBI · El sistema respiratori', 'https://www.nhlbi.nih.gov/es/salud/pulmones/sistema-respiratorio'],
        ['NHLBI · Com circula la sang pel cor', 'https://www.nhlbi.nih.gov/health/heart/blood-flow'],
      ],
      apartats: [
        apartat('digestio', 'Dels aliments als nutrients',
          'La **digestió** transforma els aliments en substàncies més petites. A l’**intestí prim**, molts nutrients, com la glucosa, passen a la sang.',
          'El pa conté midó. Durant la digestió, una part d’aquest midó es trenca i forma glucosa. L’intestí pot absorbir-la i la sang la pot transportar.'),
        apartat('respiracio', 'De l’aire a la sang',
          'Quan respirem, l’aire arriba als **pulmons**. L’oxigen passa d’uns petits sacs anomenats **alvèols** a la sang dels vasos del voltant.',
          'Al mateix lloc hi ha un altre intercanvi. La sang deixa passar diòxid de carboni cap a l’aire dels alvèols i el traiem quan espirem.'),
        apartat('circulacio', 'El cor fa circular la sang',
          'El **cor** impulsa la sang pels vasos sanguinis. Així els nutrients i l’oxigen poden arribar a les cèl·lules dels músculs.',
          'A prop de les cèl·lules, els vasos més petits, els capil·lars, faciliten el pas de substàncies entre la sang i l’entorn de les cèl·lules. La sang també pot recollir el diòxid de carboni i portar-lo als pulmons.'),
        apartat('celles', 'Què fan les cèl·lules amb el que els arriba?',
          'Amb nutrients com la glucosa i amb oxigen, les **cèl·lules** poden obtenir energia per funcionar. Aquest procés s’anomena **respiració cel·lular**.',
          'Quan fem exercici, els músculs també poden aprofitar reserves que el cos ja tenia abans de l’àpat. El cos coordina diversos aparells per mantenir l’activitat.',
          repte('Dues rutes que es troben', 'Dibuixa una fletxa de l’intestí prim a la sang i una altra dels pulmons a la sang. Posa a cada fletxa què es transporta. Fes que totes dues rutes arribin a una cèl·lula del múscul i indica com torna el diòxid de carboni als pulmons.')),
      ],
      guia: ['Escriu «nutrients» al camí de l’intestí cap a la sang.', 'Escriu «oxigen» al camí dels pulmons cap a la sang.', 'Porta les dues fletxes fins al múscul.'],
      ampliacio: [repte('Quan el múscul treballa més', 'Durant una cursa respires més de pressa i el cor batega més sovint. Relaciona aquests dos canvis amb l’arribada d’oxigen als músculs i el retorn del diòxid de carboni.')],
    });

  fitxa(cel, 'M124', 'seguir-un-temporal-amb-el-radar', 'Què ens explica el radar quan s’acosta un temporal?',
    'A la pantalla del radar apareix una taca de color. Deu minuts després és uns quilòmetres més a l’est. Què sabem a partir d’aquestes imatges i què hauríem de comprovar després?', {
      descripcio: 'Llegeix una seqüència de radar meteorològic i distingeix observacions i prediccions.',
      curriculum: [
        ['terra', 'sequencia', 'Interpreta una seqüència de radar per seguir el desplaçament aproximat de la precipitació.'],
        ['reptes', 'prediccio', 'Distingeix què s’observa al radar i què s’estima amb una predicció.'],
      ],
      fonts: [sabersCicleSuperior, ['Meteocat · Radar de precipitació', 'https://es.meteocat.gencat.cat/radar']],
      apartats: [
        apartat('llegenda', 'Què mostra una imatge del radar?',
          'El **radar meteorològic** detecta senyals que retornen de gotes, flocs o calamarsa. Amb aquests senyals podem estimar on hi ha precipitació i quina intensitat té.',
          'Mira l’hora de la imatge i la llegenda. En un mapa, els colors poden distingir diversos valors d’intensitat de la precipitació. Llegeix la llegenda del mapa concret que consultis.'),
        apartat('sequencia', 'Tres imatges del mateix lloc',
          'Compara imatges del **mateix enquadrament** amb l’hora de cada observació. En l’exemple, les caselles A, B, C i D van d’oest a est.',
          taula(['Hora', 'On es veu el centre de la taca?', 'Quina intensitat indica el model?'], [
            ['16.00 h', 'Casella A', 'Moderada'],
            ['16.10 h', 'Casella B', 'Forta'],
            ['16.20 h', 'Casella C', 'Moderada'],
          ], 25),
          'Les dades són inventades. Una taca de precipitació pot canviar de forma i intensitat mentre es desplaça.'),
        apartat('prediccio', 'Què podríem preveure i què cal comprovar?',
          'Amb diverses imatges podem **estimar** cap on va la taca. La imatge següent permet comprovar si el moviment continua igual.',
          repte('Segueix la taca', 'Ordena les tres imatges segons l’hora, indica la direcció del canvi i assenyala quan es veu més intensitat al model. Si el moviment continua igual, a quina casella podria arribar després? Marca aquesta última dada com a predicció.')),
      ],
      guia: ['Posa de costat les caselles A, B, C i D.', 'Dibuixa una fletxa de l’A a la C passant per la B.', 'Assenyala on podria aparèixer la taca a la següent imatge.'],
      ampliacio: [repte('La taca es divideix', 'A les 16.30 h, una part de la taca és a C i una altra és a D. Explica què revisaries de la predicció inicial i quines altres dades et donarien més pistes sobre l’evolució del temporal.')],
    });

  fitxa(digital, 'M125', 'mapa-d-ombres-del-cami', 'On hi ha ombra al camí de l’escola?',
    'Dos camins arriben a l’escola. Un és més curt i l’altre pot tenir més ombra a l’hora de sortida. Com ho podem representar perquè una altra classe pugui entendre la comparació?', {
      descripcio: 'Combina observacions de carrer amb capes d’un mapa digital i argumenta una tria segons el criteri.',
      curriculum: [
        ['digital', 'capes', 'Selecciona capes en un visor i hi representa observacions amb una llegenda i dades contextuals.'],
        ['cartografia', 'comparar', 'Compara recorreguts a partir de la distància, l’hora i les observacions situades al mapa.'],
      ],
      fonts: [sabersCicleSuperior, ['ICGC · Visor VISSIR', 'https://www.icgc.cat/es/Herramientas-y-visores/Visores/VISSIR']],
      apartats: [
        apartat('registre', 'Anota on i quan has vist l’ombra',
          'L’**ombra** canvia amb l’hora. Per comparar dues rutes, observeu-les en una franja semblant i feu servir el mateix criteri per marcar els trams.',
          'En grup i amb acompanyament, anoteu quins trams de la vorera són al sol o a l’ombra a l’hora de sortida. Si un tram queda a mitges, marqueu-lo com a parcial. Feu servir cruïlles i noms de carrer per localitzar-lo.'),
        apartat('capes', 'Combina el mapa amb les observacions',
          'Una **capa** agrupa una mena d’informació. Pots fer servir un plànol de carrers per situar-te i afegir a sobre els trams observats amb una llegenda.',
          'En un visor, localitza l’escola i compara el plànol amb la fotografia aèria. Si el visor no permet dibuixar, fes les marques en una còpia de treball. Indica l’hora i el dia a la llegenda. La fotografia aèria correspon al moment en què es va prendre.'),
        apartat('comparar', 'Dues rutes que resolen necessitats diferents',
          'La **distància total** i la **distància a l’ombra** són dues dades diferents. Decideix quin criteri és més important per al trajecte.',
          taula(['Ruta', 'Distància total', 'Trams a l’ombra'], [
            ['Camí A', '300 m', '90 m'],
            ['Camí B', '380 m', '220 m'],
          ], 33),
          repte('Tria una ruta i explica la llegenda', 'Amb les dades d’aquest exemple, digues quina ruta és més curta i quina té més metres a l’ombra. Explica quina triaries una tarda calorosa si totes dues tenen cruïlles igualment accessibles.')),
      ],
      guia: ['Marca en un plànol el punt de sortida i el d’arribada.', 'Tria un traç per al sol i un altre per a l’ombra.', 'Compara 90 i 220 metres d’ombra.'],
      ampliacio: [repte('Un mapa per a dues hores', 'Com repetiríeu l’observació al matí i a la tarda? Explica quines capes o marques conservaries i què canviaries a la llegenda per poder comparar-les.')],
    });

  fitxa(poblacio, 'M126', 'poble-que-perd-habitants', 'Què canvia en un poble quan perd habitants?',
    'En dos municipis propers, un té cada vegada menys habitants i l’altre en guanya. Quines dades ens ajuden a descriure el canvi? Com podem investigar què passa amb els serveis?', {
      descripcio: 'Compara dues sèries de població i estudia com es relacionen els canvis amb serveis i desplaçaments.',
      curriculum: [['reptes', 'serveis', 'Compara dades de població i interpreta canvis en l’accés a serveis a les zones rurals i urbanes.']],
      fonts: [sabersCicleSuperior, ['Idescat · Xifres de població', 'https://idescat.cat/tema/xifpo']],
      apartats: [
        apartat('llegir', 'Compareu els mateixos anys',
          'El **despoblament** és una pèrdua d’habitants mantinguda al llarg del temps. Per estudiar-lo, compara diversos anys amb la mateixa data de referència.',
          taula(['Municipi imaginari', '2010', '2015', '2020', '2025'], [
            ['Vall Alta', '780', '720', '660', '610'],
            ['Pla Nou', '1.100', '1.180', '1.290', '1.400'],
          ], 35),
          'Representa les dades amb dos traços sobre els mateixos eixos. En aquest model, totes les xifres es refereixen a l’1 de gener dels anys indicats.'),
        apartat('serveis', 'Quins serveis queden a prop?',
          'Els **serveis** poden canviar amb el nombre d’habitants i amb decisions sobre transport, equipaments i pressupost. Cal observar què passa en cada lloc.',
          'Imagina que la biblioteca de Vall Alta obre ara dos dies en comptes de quatre i que a Pla Nou s’hi ha afegit una línia d’autobús. En cada cas, ens caldrien dades per saber el motiu del canvi i qui hi té més o menys accés.'),
        apartat('investigar', 'Com comprovem què ha canviat?',
          'Un **gràfic** mostra com ha canviat la població. Per explicar els motius o els efectes, consulta també altres fonts, com horaris, mapes o testimonis.',
          repte('Població i accés en una mateixa explicació', 'Calcula quant ha canviat cada municipi entre 2010 i 2025. Tria un servei i escriu una pregunta sobre el temps de desplaçament o l’horari que voldries investigar.')),
      ],
      guia: ['Compara 780 i 610 habitants de Vall Alta.', 'Compara 1.100 i 1.400 habitants de Pla Nou.', 'Digues quina altra font trobaries per estudiar un servei.'],
      ampliacio: [repte('Una biblioteca itinerant', 'Compareu una biblioteca itinerant amb la proposta de mantenir un espai fix amb menys dies d’obertura. Quines tres dades sobre freqüència, distància i ús permetrien decidir?')],
    });

  fitxa(drets, 'M127', 'acords-per-compartir-la-pista', 'Com compartim la pista quan tothom la vol alhora?',
    'Tres grups volen fer servir la pista. Un necessita espai per jugar un partit, un altre per assajar i un tercer per jugar sense pilota. Tots han arribat al mateix temps. Com podem acordar què fer?', {
      descripcio: 'Practica l’escolta i la mediació per acordar un ús compartit de la pista i revisar-lo després.',
      curriculum: [['civica', 'acord', 'Aplica la cultura de pau i la mediació a un conflicte col·lectiu i comprova el resultat d’un acord.']],
      fonts: [sabersCicleSuperior, ['XTEC · Resolució de conflictes al projecte de convivència', 'https://xtec.gencat.cat/ca/centres/projeducatiu/convivencia/normativa/conflictes/']],
      apartats: [
        apartat('escolta', 'Tothom explica què necessita',
          'Per entendre un **conflicte**, escolta què necessita cada grup. Repeteix amb les teves paraules la idea abans de proposar una solució.',
          '«Volem tota la pista» és una petició. «Necessitem deu minuts sense interrupcions per assajar» concreta una necessitat. Pregunta quins temps i espais són imprescindibles i quins es poden ajustar.'),
        apartat('mediacio', 'Una persona ajuda a ordenar la conversa',
          'En la **mediació**, una persona imparcial ajuda els grups a escoltar-se i a generar opcions. El grup participa en la tria i en la revisió de l’acord.',
          'Una persona facilita els torns i una altra apunta les necessitats. Després formuleu almenys dues opcions, com ara torns, zones compatibles o dies alterns. Comproveu si algun grup queda sense espai o temps.'),
        apartat('acord', 'Un acord diu què es farà i quan es revisarà',
          'Un **acord revisable** indica qui fa què, quan començarà i com comprovarem si funciona.',
          repte('Prova l’acord durant una setmana', 'Amb un pati de 30 minuts, inventeu un acord que doni un lloc i una franja concreta a cada grup. Escriu una frase de l’acord i dues preguntes per revisar-lo al final de la setmana.')),
      ],
      guia: ['Escriu una necessitat de cadascun dels tres grups.', 'Tria si us repartireu l’espai, el temps o tots dos.', 'Digues com sabràs si els grups han pogut jugar.'],
      ampliacio: [repte('La pista es pot compartir igualment?', 'Un grup diu que els deu minuts acordats se li queden en cinc perquè arriba més tard. Proposa què comprovaries i com ajustaries l’acord sense perdre les altres necessitats.')],
    });

  fitxa(benestar, 'M128', 'rutines-per-dormir-millor', 'Com ens preparem per dormir millor?',
    'Algunes nits ens adormim de seguida i d’altres ens costa més. Mirarem què passa abans d’anar a dormir i quines rutines poden preparar el cos per descansar.', {
      descripcio: 'Identifica hàbits de descans i compara rutines de vespre amb atenció al lleure i a les pantalles.',
      curriculum: [['vida', 'rutina', 'Relaciona la higiene del son amb els horaris, la gestió del lleure i l’ús de dispositius digitals.']],
      fonts: [
        sabersCicleSuperior,
        ['Canal Salut · El son', 'https://canalsalut.gencat.cat/ca/detalls/article/El_son/'],
        ['Canal Salut · Benestar digital en la infància i l’adolescència', 'https://canalsalut.gencat.cat/ca/vida-saludable/salut-benestar-digital/infancia-adolescencia/index.html'],
      ],
      apartats: [
        apartat('descans', 'Dormir forma part de la cura del cos',
          'El **son** ajuda el cos i el cervell a recuperar-se. Els horaris regulars i una activitat tranquil·la al vespre poden ajudar a preparar el descans.',
          'El soroll, la llum, les preocupacions o els canvis d’horari poden afectar el descans. Per entendre un patró convé observar diverses nits.'),
        apartat('pantalles', 'Què passa abans d’anar al llit?',
          'Un joc o vídeo pot allargar el **temps de lleure** i deixar menys temps per a altres activitats. Si és engrescador o hi ha notificacions, pot costar acabar-lo.',
          'Podem acordar una hora per desar el dispositiu i reservar un tram de tranquil·litat, per exemple per llegir, preparar la motxilla o conversar. Tria una rutina que es pugui mantenir a casa.'),
        apartat('rutina', 'Compara dos plans de vespre',
          'Per valorar una **rutina**, observa quan acaba l’activitat, quan comença el descans i quins factors poden haver canviat.',
          repte('Tria una variació concreta', 'En un exemple, l’Àlex acaba una partida just abans d’anar a dormir. L’endemà l’acaba abans i llegeix una estona. Proposa què observaries durant diversos dies per saber si la nova rutina li resulta més fàcil.')),
      ],
      guia: ['Tria una activitat tranquil·la per al vespre.', 'Situa-la abans d’anar al llit en una línia del temps.', 'Digues una cosa que observaries més d’un dia.'],
      ampliacio: [repte('Quan canvien diverses coses alhora', 'En una mateixa setmana canvia l’horari, augmenta el soroll i es fan servir pantalles més tard. Ordena els factors i explica com provaries si una sola variació pot ajudar.')],
    });

  fitxa(historia, 'M129', 'qui-treballava-a-la-fabrica', 'Qui queda fora quan expliquem la història d’una fàbrica?',
    'En una fotografia industrial hi ha una màquina nova i dues persones que hi posen al costat. Altres persones engegaven les màquines, reparaven fils i feien feines que poden quedar fora de la imatge.', {
      descripcio: 'Compara fonts sobre el treball a les fàbriques i busca pistes sobre la participació de dones i infants.',
      curriculum: [['passat', 'contrast', 'Analitza fonts del treball industrial per fer visible la participació de dones i infants i detectar absències del relat.']],
      fonts: [
        sabersCicleSuperior,
        ['Museu del Ter · Les treballadores del tèxtil al Ter', 'https://www.museudelter.cat/wp-content/uploads/2020/04/Dossier-Expo-Treballadores-textil.pdf'],
        ['Arxiu Nacional de Catalunya · Fons comercials i d’empresa', 'https://anc.gencat.cat/ca/larxiu/fons-i-colleccions/fons-patrimonials-i-dempresa'],
      ],
      apartats: [
        apartat('enquadrament', 'Què ensenya una fotografia i qui la va fer?',
          'Una **fotografia** ens mostra allò que algú va decidir enquadrar. Pots descriure les feines que s’hi veuen i preguntar qui més hi participava.',
          'En algunes fàbriques tèxtils hi treballaven moltes dones. També hi va haver infants que treballaven en fàbriques i en altres espais. Les condicions variaven segons el lloc i l’època.'),
        apartat('registre', 'Què hi ha escrit en un registre de feines?',
          'Un **registre laboral** pot conservar noms, feines, jornades o pagaments. Cada registre recull una part de l’activitat.',
          taula(['Font d’exemple', 'Què hi podem buscar?'], [
            ['Fotografia de taller', 'Persones, objectes i feina que es veu en aquell moment.'],
            ['Llibre de jornals', 'Feines i pagaments anotats.'],
            ['Testimoni oral', 'Records sobre els torns i la vida al taller.'],
          ], 39),
          'Un llibre de jornals pot recollir només les persones pagades. Una feina sense pagament o feta fora del taller pot aparèixer en altres fonts.'),
        apartat('contrast', 'A qui podem donar un lloc al relat?',
          'Per escriure un relat històric, **contrasta** almenys dues fonts. Distingeix què podem afirmar i què encara cal investigar.',
          repte('Una nova cartel·la per a la fotografia', 'En un cas inventat, la foto només mostra les màquines i el llibre de jornals anota diverses persones a la sala de filatura. Escriu una cartel·la que incorpori el que diu el llibre. Afegeix una pregunta que faries a una persona que hi hagués treballat.')),
      ],
      guia: ['Tria una cosa que es podria veure en una fotografia.', 'Digues què es podria llegir en un llibre de jornals.', 'Escriu una pregunta per a un testimoni.'],
      ampliacio: [repte('Quan falten noms al registre', 'Un testimoni recorda persones que feien encàrrecs fora de la fàbrica i el llibre només recull jornals del taller. Proposa una tercera font i digues quina afirmació podria reforçar.')],
    });
}
