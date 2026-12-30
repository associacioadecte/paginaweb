/* Edita aquest fitxer per actualitzar l'agenda (o copia el contingut des de agenda.csv). */
window.ADECTE_AGENDA = [
  { estat: 'propera', finsA: '2027-01-18', dia: '18', mes: 'Gen', tipus: 'Convocatòria', titol: 'Tancament d\'inscripcions Landerer III', meta: 'Formulari en línia · Inscripció gratuïta', descripcio: "Últim dia per presentar la proposta d'experiment per volar a l'estratosfera. Oberta a centres educatius, famílies, grups d'amics, associacions, universitaris i makers.", enllac: 'https://forms.gle/gkPiqXFL26LTRbLk9', enllacText: 'Inscriu-t\'hi' },
  { estat: 'propera', dia: '24', mes: 'Abr', tipus: 'Llançament', titol: 'Landerer III', meta: "Lloc per determinar · s'anunciarà a l'abril", descripcio: "Llançament de la tercera edició del Projecte Aeroespacial Landerer, amb fins a sis càpsules d'equips de tot el territori. El lloc es decidirà segons les condicions meteorològiques.", enllac: 'https://landerer.adecte.cat', enllacText: 'Més informació' },
  { estat: 'passada', dia: '07', mes: 'Nov', tipus: 'Acte', titol: 'I Jornada de Divulgació Espacial', meta: '11:00 h · IE Daniel Mangrané', descripcio: "Jornada Divulgativa amb presència de diverses entitats del sector a Catalunya", enllac: 'jornada-espacial.html', enllacText: 'Mira com va anar!' },
  { estat: 'passada', dia: '12', mes: 'Ago', tipus: 'Efemèride', titol: 'Eclipsi Solar Total', meta: '19h30 - 21h30', descripcio: "Eclipsi solar total visible des de qualsevol punt de les Terres de l'Ebre, Camp de Tarragona, nord del País Valencià i altres punts de l'estat.", enllac: 'eclipsi.html', enllacText: 'Reviu l\'eclipsi' },
  { estat: 'passada', dia: '25', mes: 'Abr', tipus: 'Llançament', titol: 'Landerer II', meta: '11:00 h · Quinto', descripcio: "Llançament de la segona edició del projecte Landerer amb experiments de quatre centres educatius del territori.", enllac: 'landerer-edicio-2.html', enllacText: 'Veure l\'Edició II' },
  { estat: 'passada', dia: '18', mes: 'Abr', tipus: 'Acte', titol: 'Presentació Associació', meta: "Segona Planta, Edifici EMD", descripcio: "Presentació oficial d'ADECTE amb activitats divulgatives per als més petits." }
];

/* Camps: estat ('propera' o 'passada'), dia, mes, tipus, titol, meta, descripcio.
   Opcionals: enllac (URL a la qual ha d'anar el botó) i enllacText (text del
   botó; si no es posa es fa servir "Més informació"). Si no es defineix
   'enllac', la targeta no mostra cap botó.
   Opcional: finsA ('AAAA-MM-DD'), últim dia que es mostra l'activitat.
   L'endemà desapareix sola de l'agenda.
   Si actualitzes des d'agenda.csv, afegeix dues columnes més: enllac i
   enllacText (poden quedar buides per a les activitats que no en necessitin). */
