{
  const plates = [
  ['M060', {
    "id": "mescles-homogenies-en-tres-estats",
    "section": "estats",
    "name": "Tres exemples de mescla homogènia",
    "width": 100,
    "position": "center",
    "wrap": false,
    "anchor": "lead",
    "src": "illustracions/m060/mescles-homogenies-en-tres-estats.png",
    "thumbnail": "illustracions/m060/miniatures/mescles-homogenies-en-tres-estats.jpg",
    "alt": "Tres panells representen una clau de llautó, un got amb aigua salada homogènia i una regió d’aire sec. La vora de cada panell indica l’estat de la mescla.",
    "caption": "Compara els tres exemples. Digues de què està format cadascun i quin estat té la mescla.",
    "credit": "Món a mà · Dibuix i retolació de producció pròpia.",
    "ratio": 2280 / 1080
  }, ["IUPAC · Mescla","https://goldbook.iupac.org/terms/view/16270/plain"]],
  ['M065', {
    "id": "estams-pistil-i-ovuls",
    "section": "flor",
    "name": "Localitza les parts d’una flor",
    "width": 100,
    "position": "center",
    "wrap": false,
    "anchor": "lead",
    "src": "illustracions/m065/estams-pistil-i-ovuls.png",
    "thumbnail": "illustracions/m065/miniatures/estams-pistil-i-ovuls.jpg",
    "alt": "Una flor esquemàtica porta guies cap a l’antera, el filament, l’estigma, l’estil i l’ovari. Un requadre condueix a un tall ampliat amb quatre òvuls dibuixats a l’interior de l’ovari.",
    "caption": "Segueix què forma l’estam i què forma el pistil. Localitza on pot arribar el pol·len i què hi ha dins de l’ovari.",
    "credit": "Món a mà · Dibuix i retolació de producció pròpia.",
    "ratio": 2280 / 1140
  }, ["Royal Botanic Gardens, Kew · Parts de la flor","https://www.kew.org/sites/default/files/2022-05/14249%20Post-visit%20activities_Post%20Visit%20KS2_A5_ISD_AC.pdf"]],
  ['M107', {
    "id": "targetes-per-donar-instruccions-al-robot",
    "section": "blocs",
    "name": "Targetes per donar instruccions al robot",
    "width": 100,
    "position": "center",
    "wrap": false,
    "anchor": "lead",
    "src": "illustracions/m107/targetes-per-donar-instruccions-al-robot.png",
    "thumbnail": "illustracions/m107/miniatures/targetes-per-donar-instruccions-al-robot.jpg",
    "alt": "Una clau explica la diferència entre avançar i girar a la mateixa casella. Sota la clau hi ha sis targetes Avança, tres Gira a la dreta i tres Gira a l’esquerra.",
    "caption": "Tria les targetes i fes una seqüència pròpia. Després de cada bloc, marca la casella i cap on mira el robot.",
    "credit": "Món a mà · Dibuix i retolació de producció pròpia.",
    "ratio": 2280 / 1120
  }],
  ['M108', {
    "id": "el-moviment-i-la-gravetat-en-orbita",
    "section": "orbita",
    "name": "Què fa corbar el camí d’un satèl·lit?",
    "width": 100,
    "position": "center",
    "wrap": false,
    "anchor": "lead",
    "src": "illustracions/m108/el-moviment-i-la-gravetat-en-orbita.png",
    "thumbnail": "illustracions/m108/miniatures/el-moviment-i-la-gravetat-en-orbita.jpg",
    "alt": "Model d’una òrbita circular amb el mateix satèl·lit en dos punts. Les fletxes contínues són tangents i assenyalen el moviment instantani. Les discontínues apunten al centre de la Terra i representen la gravetat.",
    "caption": "Segueix el recorregut. A cada posició, assenyala cap on avança el satèl·lit i cap a on l’atreu la Terra.",
    "credit": "Món a mà · Dibuix i retolació de producció pròpia.",
    "ratio": 2280 / 1180
  }, ["NASA · Què és una òrbita?","https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-an-orbit/"]],
  ['M111', {
    "id": "que-representa-la-superficie-productiva",
    "section": "petjada",
    "name": "Què representa la superfície productiva?",
    "width": 100,
    "position": "center",
    "wrap": false,
    "anchor": "lead",
    "src": "illustracions/m111/que-representa-la-superficie-productiva.png",
    "thumbnail": "illustracions/m111/miniatures/que-representa-la-superficie-productiva.jpg",
    "alt": "Dues parcel·les simbòliques mostren els arbres d’un conreu de pomes i els arbres de la superfície productiva equivalent que s’estima per absorbir part del diòxid de carboni.",
    "caption": "Anomena una dada per estimar la part del conreu i una per estimar la part vinculada a les emissions.",
    "credit": "Món a mà · Dibuix i retolació de producció pròpia.",
    "ratio": 2280 / 1140
  }, ["Global Footprint Network · Mètode i unitats de la petjada","https://footprintnetwork.org/faq/"]],
  ];
  for (const [code, figure, source] of plates) {
    const topic = window.quaderns.find(item => item.code === code);
    if (!topic) continue;
    topic.chapters[0].figures.push(figure);
    if (source && !topic.sources.some(([, url]) => url === source[1])) topic.sources.push(source);
  }
}
