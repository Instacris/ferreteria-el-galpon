/* ═══════════════════════════════════════════════════════════════════
   EL GALPÓN — Catálogo maestro
   ─────────────────────────────────────────────────────────────────
   Análisis de surtido de una ferretería de renombre (mercado CL):
   · 11 categorías → cubren obra gruesa, terminaciones, mantención,
     jardín, seguridad industrial y maquinaria.
   · 25 marcas: premium (Bosch, Makita, DeWalt, Kärcher), tradición
     (Stanley, Bahco, Irwin, Klein, Tramontina, Truper, Norton,
     Klingspor, 3M, Sika, Indura, Agorex, Vinilit, Poxipol, Osram),
     y valor (Total, Ingco, Einhell, Gladiator, Uyustools, Ceresita).
   · ~30 productos con PRECIO MAYORISTA por volumen (may:[min, $c/u]).
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  window.CATS = [
    { id: 'electricas',   nombre: 'Herramientas Eléctricas', icon: 'taladro',   desc: 'Taladros, amoladoras, sierras y más' },
    { id: 'manuales',     nombre: 'Herramientas Manuales',   icon: 'martillo',  desc: 'Del martillo a la prensa' },
    { id: 'medicion',     nombre: 'Medición y Trazado',      icon: 'huincha',   desc: 'Huinchas, niveles y láser' },
    { id: 'abrasivos',    nombre: 'Discos y Abrasivos',      icon: 'disco',     desc: 'Corte, desbaste, brocas y lijas' },
    { id: 'fijaciones',   nombre: 'Fijaciones y Adhesivos',  icon: 'tornillo',  desc: 'Tornillos, tarugos y selladores' },
    { id: 'electricidad', nombre: 'Electricidad',            icon: 'ampolleta', desc: 'Cables, focos y alargadores' },
    { id: 'gasfiteria',   nombre: 'Gasfitería',              icon: 'grifo',     desc: 'Llaves, flexibles y sellado' },
    { id: 'pintura',      nombre: 'Pinturas y Acabados',     icon: 'pintura',   desc: 'Esmaltes, brochas y rodillos' },
    { id: 'jardin',       nombre: 'Jardín y Exterior',       icon: 'podadora',  desc: 'Riego, poda y movimiento de tierra' },
    { id: 'maquinas',     nombre: 'Máquinas y Equipos',      icon: 'soldadora', desc: 'Soldadoras, compresores, generadores' },
    { id: 'seguridad',    nombre: 'Seguridad Industrial',    icon: 'casco',     desc: 'EPP certificado para la cuadrilla' }
  ];

  const L = [];
  let n = 0;
  /** P(categoría, icono, marca, modelo, nombre, precio, opts)
   *  opts: old (precio antes), may:[minCant, $unitario], r rating,
   *        v vendidos, b 'top'|'new', d descripción, s [specs], u unidad */
  function P(cat, icon, marca, modelo, nombre, precio, o) {
    o = o || {};
    n++;
    L.push({
      id: 'p' + n, cat, icon, marca, modelo, nombre, precio,
      old: o.old || null,
      may: o.may || null,
      r: o.r != null ? o.r : +(4.2 + ((n * 7) % 8) / 10).toFixed(1),
      v: o.v != null ? o.v : 18 + ((n * 53) % 420),
      b: o.b || null,
      u: o.u || 'c/u',
      s: o.s || [],
      stock: 6 + ((n * 31) % 180),
      d: o.d || (nombre + ' marca ' + marca + ', modelo ' + modelo + '. Calidad probada en obra, respaldo del fabricante y garantía EL GALPÓN de 6 meses.')
    });
  }

  /* ══ 1 · HERRAMIENTAS ELÉCTRICAS (30) ══ */
  P('electricas','taladro','Bosch','GSB 13 RE','Taladro Percutor 650W 13mm',54990,{old:64990,b:'top',r:4.8,v:1240,s:['650 W','Mandril 13 mm','2.800 rpm','Reversible'],d:'El taladro que nunca falla: percutor Bosch de 650W con mandril de 13 mm, velocidad variable y reversa. El favorito del maestro chileno para concreto, madera y metal.'});
  P('electricas','taladro','Makita','HP1630','Taladro Percutor 710W 13mm',64990,{r:4.9,v:860,s:['710 W','13 mm','3.200 rpm']});
  P('electricas','taladro','DeWalt','DWD024','Taladro Percutor 750W 13mm',69990,{r:4.8,v:540,s:['750 W','13 mm','2.800 rpm']});
  P('electricas','taladro','Black+Decker','HD555','Taladro Percutor 550W 13mm',29990,{s:['550 W','13 mm']});
  P('electricas','taladro','Total','TG108136','Taladro Percutor 680W 13mm',19990,{b:'new',s:['680 W','13 mm','Maletín + 5 brocas']});
  P('electricas','taladro','Einhell','TC-ID 650 E','Taladro Percutor 650W',27990,{s:['650 W','13 mm']});
  P('electricas','taladro','Ingco','ID6538','Taladro Percutor 650W',17990,{s:['650 W','13 mm']});
  P('electricas','atornillador','Bosch','GSR 12V-30','Taladro Atornillador 12V + 2 Baterías',89990,{b:'top',r:4.9,v:930,s:['12 V','30 Nm','2 baterías 2.0 Ah','Cargador + maletín']});
  P('electricas','atornillador','Makita','DF457DWE','Taladro Atornillador 18V + 2 Baterías',99990,{r:4.8,v:610,s:['18 V','42 Nm','2 baterías 1.3 Ah']});
  P('electricas','atornillador','DeWalt','DCD771C2','Taladro Atornillador 20V MAX',109990,{old:129990,r:4.8,v:480,s:['20 V','42 Nm','2 baterías 1.3 Ah']});
  P('electricas','atornillador','Total','TDLI12415','Atornillador Inalámbrico 12V',34990,{s:['12 V','25 Nm','Batería + cargador']});
  P('electricas','atornillador','Gladiator','ATG 812','Atornillador Inalámbrico 12V',27990,{s:['12 V','24 Nm']});
  P('electricas','atornillador','Einhell','TE-CD 18/40','Taladro Atornillador 18V Li-Ion',54990,{s:['18 V','40 Nm']});
  P('electricas','amoladora','Bosch','GWS 700','Amoladora Angular 4½" 700W',39990,{b:'top',r:4.8,v:1120,s:['700 W','115 mm','11.000 rpm'],d:'La galletera de batalla: 700W reales, carcasa compacta y repuestos en todo Chile. Pídela con la caja de discos mayorista y arma tu combo.'});
  P('electricas','amoladora','Makita','9557HN','Amoladora Angular 4½" 840W',54990,{r:4.9,v:760,s:['840 W','115 mm']});
  P('electricas','amoladora','DeWalt','DWE4120','Amoladora Angular 4½" 900W',49990,{s:['900 W','115 mm']});
  P('electricas','amoladora','Total','TG10711556','Amoladora Angular 4½" 750W',16990,{old:21990,v:980,s:['750 W','115 mm']});
  P('electricas','amoladora','Einhell','TC-AG 115','Amoladora Angular 4½" 720W',24990,{s:['720 W','115 mm']});
  P('electricas','amoladora','Makita','GA7020','Amoladora Angular 7" 2.200W',129990,{s:['2.200 W','180 mm']});
  P('electricas','sierra','Makita','5007N','Sierra Circular 7¼" 1.800W',119990,{r:4.9,v:420,s:['1.800 W','185 mm','5.200 rpm']});
  P('electricas','sierra','DeWalt','DWE560','Sierra Circular 7¼" 1.400W',89990,{s:['1.400 W','184 mm']});
  P('electricas','sierra','Total','TS1141856','Sierra Circular 7¼" 1.400W',39990,{s:['1.400 W','185 mm']});
  P('electricas','caladora','Bosch','GST 650','Sierra Caladora 450W',39990,{s:['450 W','Corte 65 mm madera']});
  P('electricas','caladora','Makita','4329','Sierra Caladora 450W',49990,{s:['450 W','3 órbitas']});
  P('electricas','lijadora','Makita','BO3710','Lijadora Orbital 190W',42990,{s:['190 W','93×228 mm']});
  P('electricas','lijadora','Einhell','TC-RS 425','Lijadora Orbital 425W',27990,{s:['425 W']});
  P('electricas','rotomartillo','Bosch','GBH 2-24 D','Rotomartillo SDS-Plus 790W',129990,{b:'top',r:4.9,v:520,s:['790 W','2,7 J','SDS-Plus','3 funciones']});
  P('electricas','rotomartillo','Makita','HR2470','Rotomartillo SDS-Plus 780W',119990,{s:['780 W','2,7 J','SDS-Plus']});
  P('electricas','rotomartillo','Einhell','TC-RH 900','Rotomartillo SDS-Plus 900W',44990,{old:54990,s:['900 W','3 J']});
  P('electricas','ingletadora','DeWalt','DWS713','Sierra Ingletadora 10" 1.800W',259990,{r:4.9,v:150,s:['1.800 W','254 mm','Bisel 48°']});

  /* ══ 2 · HERRAMIENTAS MANUALES (27) ══ */
  P('manuales','martillo','Stanley','51-616','Martillo Carpintero 16 oz Mango Fibra',12990,{b:'top',r:4.8,v:880,s:['16 oz','Uña curva','Antivibración']});
  P('manuales','martillo','Truper','MOR-16','Martillo Uña 16 oz Mango Madera',7990,{s:['16 oz']});
  P('manuales','mazo','Truper','MG-2','Mazo de Goma 16 oz',5990,{s:['450 g']});
  P('manuales','mazo','Bahco','489-1000','Combo Mecánico 1 kg',14990,{s:['1 kg','Mango fibra']});
  P('manuales','destornillador','Stanley','STHT60-030','Juego Destornilladores 6 pzas',9990,{v:720,s:['3 planos + 3 Phillips','Puntas magnéticas']});
  P('manuales','destornillador','Bahco','B219.026','Juego Destornilladores BahcoFit 8 pzas',19990,{r:4.9,s:['8 piezas','Mango ergonómico']});
  P('manuales','destornillador','Klein Tools','85078','Juego Destornilladores Electricista 8 pzas',49990,{s:['8 piezas','Aislados 1000 V']});
  P('manuales','llave','Bahco','111M/12T','Juego Llaves Combinadas 12 pzas 8-19mm',44990,{r:4.9,v:340,s:['12 piezas','Cromo vanadio','Estuche enrollable']});
  P('manuales','ajustable','Bahco','8031','Llave Ajustable 8"',14990,{b:'top',r:4.9,v:650,s:['8" / 200 mm','Apertura 28 mm']});
  P('manuales','ajustable','Bahco','8072','Llave Ajustable 10"',19990,{s:['10" / 250 mm']});
  P('manuales','ajustable','Truper','PET-14','Llave Stillson 14"',16990,{s:['14"','Hierro maleable']});
  P('manuales','alicate','Bahco','2628 G-180','Alicate Universal 7"',12990,{s:['180 mm','Mango bimaterial']});
  P('manuales','alicate','Klein Tools','D213-9NE','Alicate Universal 9" Alta Palanca',24990,{r:4.9,s:['240 mm','Corte ACSR']});
  P('manuales','alicate','Irwin','10WR','Alicate de Presión 10"',14990,{v:560,s:['250 mm','Mordaza curva']});
  P('manuales','alicate','Truper','T200-6X','Alicate Corte Diagonal 6"',6990,{s:['160 mm']});
  P('manuales','dados','Stanley','STMT82831','Juego Dados ½" 40 pzas',39990,{old:49990,r:4.8,v:310,s:['40 piezas','½" y ¼"','Maletín metálico']});
  P('manuales','serrucho','Stanley','SharpTooth 20"','Serrucho 20" 8 DPP',9990,{v:480,s:['508 mm','Triple filo']});
  P('manuales','serrucho','Bahco','2500-22','Serrucho Profesional 22"',16990,{s:['550 mm','Dentado XT']});
  P('manuales','serrucho','Truper','ATP-21','Arco Sierra 21" + Hoja',5990,{s:['530 mm','Tensión ajustable']});
  P('manuales','formon','Stanley','16-401','Juego Formones 4 pzas',19990,{s:['6, 12, 19, 25 mm']});
  P('manuales','cepillo','Stanley','12-204','Cepillo Carpintero N°4',24990,{s:['245 mm','Hierro 50 mm']});
  P('manuales','prensa','Irwin','QUICK-GRIP 6"','Prensa Rápida 6"',9990,{v:430,s:['150 mm','Una mano']});
  P('manuales','prensa','Irwin','QUICK-GRIP 12"','Prensa Rápida 12"',16990,{s:['300 mm']});
  P('manuales','llave','Stanley','86-858','Cuchillo Cartonero 18mm Metálico',3490,{may:[12,2490],v:840,s:['18 mm','Traba metálica']});
  P('manuales','escuadra','Stanley','45-600','Escuadra Carpintero 12"',8990,{s:['300 mm','Aluminio']});
  P('manuales','engrapadora','Truper','EN-GP','Engrapadora Tapicera Metálica',12990,{s:['Grapas 6-14 mm']});
  P('manuales','alicate','Truper','REM-PRO','Remachadora Profesional 10"',11990,{s:['Remaches 2,4-4,8 mm']});

  /* ══ 3 · MEDICIÓN Y TRAZADO (12) ══ */
  P('medicion','huincha','Stanley','Tylon 5m','Huincha de Medir 5 m Tylon',4990,{may:[12,3690],b:'top',r:4.8,v:1350,s:['5 m × 19 mm','Traba automática']});
  P('medicion','huincha','Stanley','PowerLock 8m','Huincha de Medir 8 m PowerLock',9990,{v:520,s:['8 m × 25 mm','Carcasa metálica']});
  P('medicion','huincha','Total','TMT126', 'Huincha de Medir 3 m',1990,{may:[12,1390],s:['3 m × 16 mm']});
  P('medicion','huincha','Truper','TF-30ME','Huincha Larga Fibra de Vidrio 30 m',12990,{s:['30 m','Manivela 3:1']});
  P('medicion','nivel','Stanley','42-294','Nivel Torpedo 9"',4990,{s:['230 mm','3 gotas']});
  P('medicion','nivel','Stanley','STHT42496','Nivel Aluminio 60 cm',9990,{v:390,s:['600 mm','3 gotas']});
  P('medicion','nivel','Bahco','466-600','Nivel Profesional 60 cm',12990,{s:['600 mm','±0,5 mm/m']});
  P('medicion','laser','Bosch','GLL 2-12','Nivel Láser de Líneas Verde',89990,{b:'new',r:4.8,v:210,s:['Alcance 12 m','Autonivelante','Soporte MM2']});
  P('medicion','laser','Total','TLL156508','Nivel Láser Autonivelante',49990,{s:['Alcance 8 m','2 líneas']});
  P('medicion','laser','Bosch','GLM 25-23','Distanciómetro Láser 25 m',54990,{s:['25 m','±2 mm']});
  P('medicion','calibre','Total','TMT321501','Pie de Metro Digital 150 mm',14990,{s:['150 mm','LCD','±0,02 mm']});
  P('medicion','lienza','Irwin','STRAIT-LINE','Lienza de Tiza 30 m + Tiza Azul',8990,{s:['30 m','Rebobinado 3,5:1']});

  /* ══ 4 · DISCOS Y ABRASIVOS (22) — el reino mayorista ══ */
  P('abrasivos','disco','Norton','BNA12','Disco de Corte Metal 4½" (la galleta)',1290,{may:[20,890],b:'top',r:4.8,v:2900,u:'c/u',s:['115 × 1,0 × 22 mm','Metal / fierro'],d:'La clásica galleta de corte fino para la amoladora 4½". Corte rápido y parejo en perfiles, planchas y fierro de construcción. Llévala por caja de 20 y paga precio de distribuidor: $890 c/u.'});
  P('abrasivos','disco','Klingspor','A60 TZ','Disco de Corte Inox 4½" Premium',1590,{may:[20,1090],v:1400,s:['115 × 1,0 mm','Acero inox']});
  P('abrasivos','disco','Bosch','Standard 115','Disco de Corte Metal 4½"',1190,{may:[20,790],v:1700,s:['115 × 1,0 mm']});
  P('abrasivos','disco','Norton','BNA72','Disco de Corte Metal 7"',2490,{may:[20,1790],s:['180 × 1,6 mm']});
  P('abrasivos','disco','Norton','BNA92','Disco de Corte Metal 9"',3490,{may:[20,2490],s:['230 × 1,9 mm']});
  P('abrasivos','disco','Norton','BDA640','Disco de Desbaste Metal 4½"',1990,{may:[20,1390],s:['115 × 6,4 mm']});
  P('abrasivos','flap','Klingspor','SMT 624 G60','Disco Flap 4½" Grano 60',2990,{may:[10,2190],v:920,s:['115 mm','Grano 60','Zirconio']});
  P('abrasivos','flap','Klingspor','SMT 624 G120','Disco Flap 4½" Grano 120',2990,{may:[10,2190],s:['115 mm','Grano 120']});
  P('abrasivos','disco','Total','TAC2111553','Disco Diamantado Segmentado 4½"',6990,{s:['115 mm','Hormigón / ladrillo']});
  P('abrasivos','disco','Bosch','ECO Turbo','Disco Diamantado Turbo 4½"',12990,{s:['115 mm','Corte húmedo/seco']});
  P('abrasivos','disco','Total','TAC2111803','Disco Diamantado Segmentado 7"',14990,{s:['180 mm']});
  P('abrasivos','sierra','Irwin','15130','Hoja Sierra Circular 7¼" 24D',8990,{s:['184 mm','24 dientes','Madera']});
  P('abrasivos','sierra','Makita','A-89632','Hoja Sierra Circular 7¼" 40D',16990,{s:['185 mm','40 dientes','Terminación']});
  P('abrasivos','lija','Norton','A237','Lija Pliego Madera Grano 80',590,{may:[50,390],v:2200,u:'pliego',s:['230 × 280 mm']});
  P('abrasivos','lija','3M','Wetordry G220','Lija al Agua Grano 220',690,{may:[50,450],v:1500,u:'pliego',s:['230 × 280 mm']});
  P('abrasivos','lija','Norton','Esponja Fina','Esponja Abrasiva Grano Fino',990,{may:[24,690],u:'c/u'});
  P('abrasivos','broca','Bosch','2607017339','Set Brocas HSS PointTeQ 19 pzas',24990,{r:4.8,v:410,s:['1-10 mm','Metal']});
  P('abrasivos','broca','Total','TAC190501','Set Brocas Concreto 5 pzas',4990,{s:['4-10 mm','Widia']});
  P('abrasivos','broca','Bosch','SDS-Plus-3 8mm','Broca SDS-Plus 8×160 mm',4990,{may:[10,3690],v:680,s:['8 × 160 mm','Hormigón']});
  P('abrasivos','broca','DeWalt','DWA2T32','Set Puntas Atornillar 32 pzas',14990,{old:18990,v:750,s:['32 piezas','Imantadas']});
  P('abrasivos','broca','Irwin','373-9SP','Set Sierras Copa Bimetálicas 9 pzas',34990,{s:['19-64 mm','Estuche']});
  P('abrasivos','flap','Uyustools','ECA045','Escobilla Copa Acero 4½"',4990,{s:['115 mm','Alambre trenzado']});

  /* ══ 5 · FIJACIONES Y ADHESIVOS (15) ══ */
  P('fijaciones','tornillo','Mamut','VOL61','Tornillo Volcanita 6×1" Punta Fina',6990,{may:[10,5490],b:'top',v:1900,u:'caja 500 un',s:['6 × 1"','Fosfatado','Caja 500'],d:'Caja de 500 tornillos volcanita punta fina para perfil metálico. Desde 10 cajas quedan a precio de obra: $5.490 la caja.'});
  P('fijaciones','tornillo','Mamut','VOL158','Tornillo Volcanita 6×1⅝" Punta Fina',8990,{may:[10,6990],v:1300,u:'caja 500 un',s:['6 × 1⅝"','Caja 500']});
  P('fijaciones','tornillo','Mamut','MAD-SURT','Tornillo Madera Zincado Surtido',4990,{u:'caja 200 un',s:['Caja surtida 200 un']});
  P('fijaciones','tornillo','Mamut','TIRA650','Tirafondo 6×50 mm',7990,{u:'bolsa 100 un',s:['6 × 50 mm','Bolsa 100']});
  P('fijaciones','tarugo','Fischer','SX8','Tarugo Nylon 8 mm',3990,{may:[10,2790],v:1100,u:'bolsa 100 un',s:['8 × 40 mm','Bolsa 100']});
  P('fijaciones','tarugo','Fischer','N8x60','Tarugo Clavo 8×60 mm',5990,{u:'bolsa 50 un',s:['Bolsa 50']});
  P('fijaciones','clavo','Inchalam','C212','Clavo Corriente 2½"',2490,{may:[25,1890],v:950,u:'kg',s:['2½" / 63 mm']});
  P('fijaciones','clavo','Inchalam','CA-1','Clavo Acero 1½"',3990,{u:'caja 1 kg'});
  P('fijaciones','perno','Mamut','ANC12','Perno de Anclaje ½×4"',990,{may:[50,690],u:'c/u',s:['½ × 4"','Expansión']});
  P('fijaciones','silicona','Sika','Sikaflex-11 FC+','Sellador Adhesivo Poliuretano 300ml',8990,{r:4.9,v:640,s:['300 ml','Multiuso','Gris']});
  P('fijaciones','silicona','Sika','SikaSil-E','Silicona Neutra Transparente 300ml',4990,{may:[12,3990],s:['300 ml']});
  P('fijaciones','silicona','Agorex','60 Profesional','Adhesivo de Contacto 750cc',9990,{v:520,s:['750 cc','Tarro']});
  P('fijaciones','espuma','Sika','Sika Boom','Espuma de Poliuretano 500ml',6990,{s:['500 ml','Expansión 40 L']});
  P('fijaciones','silicona','Poxipol','10 min Gris','Adhesivo Epóxico 10 min 108g',5490,{v:410,s:['108 g','Endurece 10 min']});
  P('fijaciones','cinta','3M','Embalaje 48mm','Cinta de Embalaje Transparente 48mm×100m',990,{may:[36,690],u:'rollo'});

  /* ══ 6 · ELECTRICIDAD (16) ══ */
  P('electricidad','cable','Uyustools','ALA10','Alargador Eléctrico 10 m 10A',9990,{v:610,s:['10 m','H05VV-F 3×1,0']});
  P('electricidad','cable','Uyustools','ALA20','Alargador Eléctrico 20 m 10A',16990,{s:['20 m']});
  P('electricidad','zapatilla','Schuko','ZAP6','Zapatilla Eléctrica 6 Tomas + Interruptor',6990,{v:530,s:['6 tomas','1,5 m','Protección']});
  P('electricidad','ampolleta','Osram','Value A60 9W','Ampolleta LED 9W Luz Fría E27',1190,{may:[10,790],b:'top',v:2400,s:['9 W = 60 W','806 lm','E27'],d:'LED 9W bajo consumo, luz fría 6500K. El precio por 10+ la deja a $790: ilumina la obra completa por luca y media.'});
  P('electricidad','ampolleta','Osram','Value A70 15W','Ampolleta LED 15W Luz Fría E27',1990,{may:[10,1390],v:900,s:['15 W = 100 W','1.521 lm']});
  P('electricidad','foco','Total','TLFL2205','Foco Proyector LED 50W IP65',9990,{v:700,s:['50 W','4.500 lm','IP65']});
  P('electricidad','foco','Total','TLFL2101','Foco Proyector LED 100W IP65',17990,{s:['100 W','9.000 lm']});
  P('electricidad','foco','Total','TWLI2024','Foco de Trabajo LED Recargable 20W',24990,{b:'new',s:['20 W','USB','Imán + gancho']});
  P('electricidad','cinta','3M','Temflex 1000','Cinta Aisladora 19mm×20m Negra',1490,{may:[10,990],v:1800,u:'rollo',s:['19 mm × 20 m','600 V']});
  P('electricidad','cable','Covisa','EVA 1.5','Cable Eva 1,5 mm² Rollo 25 m',14990,{u:'rollo 25 m',s:['1,5 mm²','450/750 V']});
  P('electricidad','enchufe','Schuko','MACHO10','Enchufe Macho 10A Goma Reforzada',1490,{may:[12,990],s:['10 A','IP44']});
  P('electricidad','zapatilla','Bticino','INT9/12','Interruptor Sencillo Embutido',2490,{s:['9/12','10 A']});
  P('electricidad','tester','Uyustools','MUL830','Multitester Digital',12990,{v:380,s:['V / A / Ω','Buzzer']});
  P('electricidad','tester','Klein Tools','NCVT-1P','Detector de Voltaje Sin Contacto',19990,{s:['50-1000 V AC','IP67']});
  P('electricidad','linterna','Total','THFL0136','Linterna Frontal LED Recargable',7990,{v:460,s:['USB-C','3 modos']});
  P('electricidad','ampolleta','Osram','Vintage G95','Ampolleta LED Vintage Ámbar 7W',4990,{s:['7 W','2.500 K','E27']});

  /* ══ 7 · GASFITERÍA (12) ══ */
  P('gasfiteria','teflon','Vinilit','TEF12','Cinta Teflón ½"×10 m',490,{may:[12,290],b:'top',v:2600,u:'rollo',s:['12 mm × 10 m'],d:'El rollo que nunca puede faltar en la caja. Por 12+ unidades queda a $290: deja uno en cada bolsillo del overol.'});
  P('gasfiteria','grifo','FAS','LP-BOLA','Llave de Paso Bola ½" Bronce',5990,{v:520,s:['½"','Palanca mariposa']});
  P('gasfiteria','grifo','Nibsa','LJ-12','Llave de Jardín ½" Bronce',6990,{s:['½"','Rosca manguera']});
  P('gasfiteria','tuberia','Vinilit','FLEX40','Flexible de Agua 40 cm ½"',3490,{may:[12,2590],s:['40 cm','HI-HE ½"']});
  P('gasfiteria','sifon','Duratec','SIF-B','Sifón Botella PVC Lavaplatos',4990,{s:['1½"','Registro limpieza']});
  P('gasfiteria','sifon','Duratec','SOP-2','Sopapo Destapador 2 Copas',2990,{v:340});
  P('gasfiteria','ducha','Stretto','DT-KIT','Kit Ducha Teléfono + Flexible + Soporte',12990,{v:410,s:['3 funciones','Flexible 1,5 m']});
  P('gasfiteria','silicona','Sika','Sanisil','Silicona Sanitaria Antihongos 300ml',4990,{s:['300 ml','Blanca']});
  P('gasfiteria','tuberia','Vinilit','PVC-P 250','Adhesivo PVC-P 250cc con Pincel',4990,{v:490,s:['250 cc']});
  P('gasfiteria','teflon','FAS','TEF-LIQ','Teflón Líquido 50 ml',6990,{s:['50 ml','Alta presión']});
  P('gasfiteria','tuberia','Ideal','AB-INOX','Abrazadera Acero Inox 16-25 mm',990,{may:[24,690],u:'c/u'});
  P('gasfiteria','grifo','Fominco','FLOT-U','Flotador Universal Estanque WC',7990,{s:['Ajuste fino','Válvula silenciosa']});

  /* ══ 8 · PINTURAS Y ACABADOS (14) ══ */
  P('pintura','pintura','Tricolor','Látex Extra','Látex Blanco Interior Galón',12990,{v:800,s:['3,78 L','Lavable','Rinde 40 m²']});
  P('pintura','pintura','Ceresita','Esmalte al Agua','Esmalte al Agua Satinado Galón',18990,{r:4.8,v:560,s:['3,78 L','Interior/exterior']});
  P('pintura','pintura','Sipa','Anticorrosivo','Anticorrosivo Gris Galón',14990,{s:['3,78 L','Base alquídica']});
  P('pintura','pintura','Ceresita','Barniz Marino','Barniz Marino Alerce ¼ Galón',9990,{s:['0,945 L','Filtro UV']});
  P('pintura','brocha','Truper','PINCEL-2','Brocha Cerda Natural 2"',2490,{may:[12,1790],v:1300,s:['50 mm','Mango madera']});
  P('pintura','brocha','Truper','PINCEL-3','Brocha Cerda Natural 3"',3990,{may:[12,2990],v:800,s:['75 mm']});
  P('pintura','rodillo','Truper','ROD-9','Rodillo Antigota 9" + Mango',5990,{v:750,s:['230 mm','Felpa 10 mm']});
  P('pintura','rodillo','Truper','REP-9','Repuesto Rodillo Antigota 9"',3490,{may:[12,2590],s:['230 mm']});
  P('pintura','rodillo','Uyustools','BAN-P','Bandeja para Pintura 9"',2490,{});
  P('pintura','cinta','3M','2090 Azul','Cinta Enmascarar Pintor 24mm×40m',1990,{may:[10,1390],v:980,u:'rollo',s:['24 mm × 40 m','14 días sin residuo']});
  P('pintura','pintura','Sipa','Duco','Diluyente Duco 1 L',3490,{u:'litro'});
  P('pintura','brocha','Einhell','TC-SY 500 P','Pistola de Pintar Eléctrica 500W',39990,{b:'new',s:['500 W','800 ml/min','HVLP']});
  P('pintura','brocha','Truper','KIT-PIN7','Kit Pintor 7 Piezas',9990,{s:['Rodillo + brochas + bandeja']});
  P('pintura','lija','3M','SandBlaster','Taco Lijador con Lijas Surtidas',4990,{s:['Taco + 6 lijas']});

  /* ══ 9 · JARDÍN Y EXTERIOR (14) ══ */
  P('jardin','manguera','Gardena','Classic 25','Manguera Reforzada 25 m + Conectores',19990,{v:430,s:['25 m × ½"','3 capas']});
  P('jardin','manguera','Uyustools','PIS-8F','Pistola de Riego 8 Funciones',4990,{v:610,s:['8 patrones','Gatillo con traba']});
  P('jardin','podadora','Bahco','P126-22-F','Tijera de Podar Bypass 8"',16990,{r:4.9,v:380,s:['Corte 20 mm','Hoja acero sueco']});
  P('jardin','serrucho','Truper','SP-CURVO','Serrucho Podador Curvo 14"',12990,{s:['355 mm','Funda incluida']});
  P('jardin','orilladora','Einhell','GC-ET 4530','Orilladora Eléctrica 450W',44990,{s:['450 W','Corte 30 cm']});
  P('jardin','motosierra','Total','TG5401811','Motosierra 18" 45cc',99990,{old:119990,s:['45 cc','Espada 18"','Oregon']});
  P('jardin','cortacesped','Einhell','GC-EM 1032','Cortacésped Eléctrico 1.000W',79990,{s:['1.000 W','Corte 32 cm','30 L']});
  P('jardin','pala','Truper','PRL-E','Pala Punta Huevo Mango Largo',12990,{v:520,s:['Acero templado','Mango 122 cm']});
  P('jardin','picota','Truper','PIC-5','Picota 5 lb con Mango',16990,{s:['2,27 kg','Mango fibra']});
  P('jardin','rastrillo','Truper','RA-14','Rastrillo 14 Dientes con Mango',6990,{});
  P('jardin','pala','Truper','AZA-E','Azadón 3½ lb con Mango',9990,{s:['Acero forjado']});
  P('jardin','carretilla','Salomon','OBRA-60','Carretilla de Obra 60 L Neumática',39990,{b:'top',v:290,s:['60 L','Rueda neumática','Bandeja reforzada']});
  P('jardin','machete','Tramontina','26620/018','Machete 18" Mango Madera',8990,{v:350,s:['455 mm','Acero carbono']});
  P('jardin','manguera','Gardena','Aspersor OS','Aspersor Oscilante 90-220 m²',14990,{s:['Alcance regulable']});

  /* ══ 10 · MÁQUINAS Y EQUIPOS (17) ══ */
  P('maquinas','soldadora','Total','TW21606','Soldadora Inverter 160A',69990,{old:89990,b:'top',r:4.8,v:480,s:['160 A','Electrodo 1,6-4 mm','Display digital'],d:'Inverter liviana de 160A para electrodos hasta 4 mm. Incluye máscara, cepillo y cables. La compañera perfecta de los electrodos Indura por caja.'});
  P('maquinas','soldadora','Gladiator','IE 8200/220','Soldadora Inverter 200A',99990,{s:['200 A','Ciclo 60%']});
  P('maquinas','electrodo','Indura','6011 1/8"','Electrodo 6011 ⅛" Caja 5 kg',24990,{may:[10,19990],v:620,u:'caja 5 kg',s:['⅛" / 3,2 mm','Toda posición'],d:'El electrodo de raíz más vendido de Chile. Por 10+ cajas baja a $19.990: precio de maestranza.'});
  P('maquinas','compresor','Einhell','TC-AC 200/24','Compresor 24 L 1,5 HP',99990,{v:310,s:['24 L','8 bar','1,5 HP']});
  P('maquinas','compresor','Total','TC1250508','Compresor 50 L 2,5 HP',179990,{s:['50 L','8 bar','2,5 HP']});
  P('maquinas','hidro','Kärcher','K2 Power','Hidrolavadora 1.400W 110 bar',89990,{old:99990,r:4.8,v:520,s:['110 bar','360 L/h','Kit accesorios']});
  P('maquinas','hidro','Kärcher','K3 Follow Me','Hidrolavadora 1.600W 120 bar',129990,{s:['120 bar','380 L/h']});
  P('maquinas','generador','Gladiator','GE 3500','Generador Gasolina 2.500W',249990,{s:['2.500 W','196 cc','7,5 h']});
  P('maquinas','generador','Total','TP155001','Generador Gasolina 5.500W',449990,{s:['5.500 W','Partida eléctrica']});
  P('maquinas','betonera','Kushiro','B-130L','Betonera 130 L ½ HP',249990,{s:['130 L','Motor ½ HP','Ruedas']});
  P('maquinas','esmeril','Total','TDS1602','Esmeril de Banco 6" 350W',44990,{s:['350 W','Piedras 150 mm']});
  P('maquinas','taladro','Total','TDP131001','Taladro Pedestal 13 mm 500W',129990,{s:['500 W','5 velocidades']});
  P('maquinas','tecle','Kushiro','TC-1T','Tecle Cadena 1 Tonelada 3 m',39990,{s:['1.000 kg','Cadena 3 m']});
  P('maquinas','bomba','Total','TWP370C','Bomba de Agua Periférica ½ HP',44990,{s:['370 W','40 L/min','35 m']});
  P('maquinas','escalera','Scala','ALU-6','Escalera Aluminio Tijera 6 Peldaños',49990,{v:410,s:['1,70 m','Carga 120 kg']});
  P('maquinas','escalera','Scala','TELE-38','Escalera Telescópica 3,8 m',89990,{b:'new',s:['3,8 m','Aluminio','Carga 150 kg']});
  P('maquinas','mesa','Total','TMTWB01','Mesa de Trabajo Plegable',34990,{s:['Carga 100 kg','Mordazas']});

  /* ══ 11 · SEGURIDAD INDUSTRIAL (13) ══ */
  P('seguridad','casco','3M','H-700','Casco de Seguridad con Arnés Ratchet',4990,{may:[12,3590],v:880,s:['Certificado NCh','Arnés 4 puntas']});
  P('seguridad','lentes','3M','Virtua Claro','Lentes de Seguridad Claros',1990,{may:[12,1290],b:'top',v:2100,s:['Antirrayadura','UV'],d:'Lente certificado antiempañante. A $1.290 por docena: uno nuevo para cada maestro, todas las semanas si hace falta.'});
  P('seguridad','lentes','3M','Virtua Gris','Lentes de Seguridad Oscuros',1990,{may:[12,1290],s:['Filtro solar','UV']});
  P('seguridad','guante','Salomon','CAB-10','Guante de Cabritilla Reforzado',3490,{may:[12,2590],v:1600,u:'par',s:['Descarne + cabritilla','Talla 10']});
  P('seguridad','guante','Salomon','MULTI-NIT','Guante Multiflex Nitrilo',1990,{may:[12,1390],v:1900,u:'par',s:['Recubierto nitrilo','Agarre húmedo']});
  P('seguridad','zapato','Bata Industrials','Worker 200','Zapato de Seguridad Punta Acero',34990,{v:340,s:['Punta acero','Planta antideslizante','Certificado']});
  P('seguridad','mascarilla','3M','8210 N95','Mascarilla para Polvo N95 Caja 20',8990,{may:[10,6990],v:720,u:'caja 20 un',s:['N95','Caja 20 un']});
  P('seguridad','mascarilla','3M','6200 + 6001','Semimáscara Doble Filtro Vapores',16990,{s:['Filtros A1','Reutilizable']});
  P('seguridad','orejeras','3M','Peltor X1A','Protector Auditivo Tipo Copa',6990,{v:410,s:['SNR 27 dB']});
  P('seguridad','arnes','Wurko','ARN-FULL','Arnés Cuerpo Completo + Estrobo',49990,{s:['4 argollas','Estrobo 1,8 m','Certificado']});
  P('seguridad','chaleco','Salomon','GEO-R','Chaleco Reflectante Geólogo',3990,{may:[10,2990],v:1100,s:['Cintas 3M','Multibolsillos']});
  P('seguridad','careta','Kupfer','KP-FOTO','Careta de Soldar Fotosensible',24990,{v:380,s:['DIN 9-13','Ajuste ratchet']});
  P('seguridad','overol','Salomon','BZ-TRAB','Buzo de Trabajo Gabardina',16990,{s:['Gabardina 240 g','Multibolsillos']});

  window.PRODUCTS = L;
})();
