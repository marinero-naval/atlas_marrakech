const customs=[
['Saludar sin dar nada por supuesto','patio','Un <i>salam alikum</i> y una sonrisa bastan al entrar en una tienda o en el <i>riad</i>. Hay quien saluda con la mano sobre el pecho y quien prefiere estrechar la mano. Dejad que la otra persona marque la distancia.'],
['Antes de la oración','mezquita','El <i>adhan</i> es la llamada a la oración. Suena cinco veces al día en la voz del muecín, y el imán dirige el rezo en común. Dentro, un nicho llamado <i>mihrab</i> señala la dirección de La Meca y el <i>minbar</i> es el púlpito del sermón. En Marrakech, las mezquitas en uso están reservadas a los musulmanes. Los demás podéis contemplarlas desde fuera.'],
['Regatear con respeto','souk','En un puesto sin precios fijos, preguntad cuánto cuesta y haced una contraoferta solo si os interesa comprar. Acordad la cantidad, la moneda y el precio total. También podéis despediros sin comprar. En supermercados y tiendas con precios marcados no se regatea.'],
['Una foto en la plaza','plaza','Antes de fotografiar a una persona, preguntad y esperad su respuesta. Si se trata de una actuación, aclarad primero si se espera propina. En los callejones, recordad que una puerta entreabierta puede dar directamente a una vivienda.'],
['El <i>hammam</i> del barrio','hammam','El <i>hammam</i> es el baño público de vapor, una costumbre semanal para muchas familias. Hombres y mujeres se bañan por separado, en salas u horarios distintos. Llevad toalla, chanclas, una muda, jabón negro y una <i>kessa</i>, el guante áspero con el que se frota la piel. La parte de abajo de la ropa interior se deja puesta. Los de hotel funcionan más bien como un spa con cita previa.'],
['La música <i>gnawa</i>','gnawa','El instrumento de la foto es un <i>guembri</i>, un laúd grave de tres cuerdas. Suele acompañarse de las <i>qraqeb</i>, unas castañuelas de hierro. Es la música de los <i>gnawa</i>, una tradición ligada a las personas esclavizadas que llegaron del sur del Sáhara. En la <i>lila</i>, su ceremonia nocturna, se unen ritmo, trance y devoción. La UNESCO la inscribió en 2019 como patrimonio inmaterial. Si os paráis a escuchar en la plaza, dejad una propina.'],
['Leer un cartel','cartel','En esta placa, el nombre de la calle aparece en letras árabes y latinas. En los edificios oficiales veréis también el <i>tifinag</i>, el alfabeto del <i>amazig</i>. Dos palabras os ayudarán a orientaros en la Medina: <i>bab</i> es una puerta de la muralla y <i>derb</i>, un callejón que a menudo no tiene salida.']
]
const food=[
['El té y la bienvenida','te','Si os ofrecen té verde con hierbabuena, podéis aceptarlo o decir <i>la, shúkran</i>. Suele servirse muy dulce. Si lo preferís sin azúcar, avisad antes de que preparen la tetera. Preguntar por la receta es una buena forma de empezar a charlar.'],
['La <i>tanjía</i>, el plato de Marrakech','tanjia','La <i>tanjía</i> es a la vez el puchero de barro y el guiso que lleva dentro. Se prepara con carne de ternera o cordero, limón confitado, ajo, comino, azafrán y <i>smen</i>, una mantequilla curada. Tradicionalmente se deja toda la noche entre las brasas del horno que calienta el <i>hammam</i> del barrio. Suele comerse con pan.'],
['Compartir un <i>tajín</i>','tajin','El <i>tajín</i> no es lo mismo que la <i>tanjía</i>. Es una cazuela baja de barro con tapa cónica, y también lo que se guisa en ella a fuego lento. Si os invitan a compartir una fuente, fijaos en los anfitriones. Lo habitual es usar la mano derecha, ayudarse con pan y comer de la parte que queda delante. El cuscús del viernes reúne a muchas familias.'],
['Desayunar <i>msemen</i>','msemen','El <i>msemen</i> es una masa fina que se pliega en capas y se hace a la plancha. El <i>baghrir</i> es una crepe de sémola cubierta de pequeños agujeros. Se toman con miel, mantequilla o <i>amlou</i>, una crema de almendra, miel y aceite de argán, casi siempre con té. Los encontraréis por la mañana en los puestos de la Medina.'],
['Cenar en Jemaa el Fna','cena','Al caer la tarde, la plaza se llena de puestos de comida. Podéis probar la <i>harira</i>, una sopa de tomate, lentejas y garbanzos, las brochetas a la brasa o los caracoles, que se sirven en un cuenco con su caldo especiado. Elegid un puesto con mucha gente y preguntad el precio antes de sentaros.']
]
const economy=[
 {title:'Renta per cápita',
  text:'En paridad de poder adquisitivo (PPA), que tiene en cuenta que los precios no son iguales en cada país, la renta per cápita de Marruecos fue en 2025 de unos 11.200 dólares. La de España fue de unos 60.000, más de cinco veces la marroquí.',
  rows:[['España',59964,'60.000 $'],['Marruecos',11215,'11.200 $']],note:'PIB per cápita en paridad de poder adquisitivo en 2025'},
 {title:'Estructura productiva',
  text:'Los servicios, como el comercio, el transporte o el turismo, aportan algo más de la mitad del PIB. La industria, contando la construcción, la minería y la energía, supone una cuarta parte. La agricultura pesa cerca del 11 %, pero ocupa a más de una cuarta parte de los trabajadores, así que un año de sequía se nota en todo el país. En España emplea a poco más del 3 %.',
  rows:[['Servicios',52.6,'53 %'],['Industria',25,'25 %'],['Agricultura',10.6,'11 %']],note:'Peso de cada sector en el PIB de Marruecos en 2025'},
 {title:'Principales industrias',
  text:'Las fábricas generan alrededor del 14 % del PIB, una proporción mayor que en España, donde rondan el 11 %.',
  list:['<b>Automóvil:</b> Renault fabrica en Tánger y Casablanca, y Stellantis en Kenitra. También se produce mucho cableado para coches.',
   '<b>Fosfatos y fertilizantes:</b> el país tiene cerca del 68 % de las reservas mundiales de fosfato. Las explota OCP, la mayor empresa marroquí, que es pública. Parte de las minas están en Benguerir y Youssoufia, en la región de Marrakech.',
   '<b>Alimentación:</b> destacan las conservas y otros productos del mar.',
   '<b>Textil:</b> sobre todo ropa confeccionada. España compra más de dos tercios de la que se exporta.',
   '<b>Aeronáutica:</b> monta piezas y cableado para aviones. Sus exportaciones crecieron casi un 10 % en 2025.']},
 {title:'Sector público',
  text:'El Estado pesa menos en la economía que en España. En 2025, el gasto público fue el 31 % del PIB y los ingresos, el 27,5 %. La diferencia es el déficit, de alrededor del 3,5 %. En España, el gasto rondó el 45 % y los ingresos, el 43 %.',
  rows:[['Gasto público en Marruecos',31,'31 %'],['Gasto público en España',45.3,'45 %'],['Ingresos públicos en Marruecos',27.5,'27,5 %'],['Ingresos públicos en España',42.9,'43 %']],note:'Gasto e ingresos públicos sobre el PIB en 2025',
  after:'Estas son algunas de las empresas públicas más importantes:',
  list:['<b>OCP:</b> fosfatos y fertilizantes. Es la mayor empresa del país y el Estado tiene cerca del 95 %.',
   '<b>ONEE:</b> electricidad y agua potable.',
   '<b>ONCF:</b> los trenes, incluida la línea de alta velocidad entre Tánger y Casablanca.',
   '<b>Royal Air Maroc:</b> la aerolínea nacional, casi por completo del Estado.']},
 {title:'Dependencia del turismo',
  list:['<b>En Marruecos:</b> el turismo aporta el 7,5 % del PIB. Es un pilar importante y una gran fuente de divisas, pero el país no vive solo de él. El dinero que envían los marroquíes que viven en el extranjero equivale a otro 7,4 %.',
   '<b>En Marrakech:</b> la dependencia es mucho mayor. La ciudad reunió en 2025 cerca del 31 % de las noches de hotel de todo el país. De los visitantes viven hoteles, <i>riads</i>, restaurantes, guías, taxistas y buena parte de los artesanos de los zocos, así que una crisis como la de 2020 se nota mucho más.']}
]
const precautions=[
['Agua','water','Para beber, elegid agua embotellada y comprobad que el precinto está intacto.'],
['Taxis','taxi','Antes de subir a un taxi, pedid que pongan el taxímetro o acordad el precio total.'],
['Guías espontáneos','guide','Es frecuente que alguien os diga que una calle está cerrada, o se ofrezca a acompañaros, y después os pida dinero. Responded <i>la, shúkran</i> y seguid andando. Si queréis un guía, comprobad que lleva la acreditación oficial.'],
['Tráfico','moto','Las motos y los carros pasan muy cerca en las calles estrechas, así que mirad bien antes de cruzar o de cambiar de lado.'],
['Atención no deseada','eye','Algunas mujeres reciben piropos o comentarios insistentes por la calle. Lo más práctico suele ser no contestar y seguir andando. La ropa holgada que cubre hombros y rodillas puede ayudar a pasar más desapercibidos.'],
['En pareja','couple','Evitad las muestras de afecto en público, sobre todo cerca de las mezquitas. La ley marroquí prohíbe las relaciones fuera del matrimonio, pero por lo general no se aplica a los turistas extranjeros que comparten habitación. Las relaciones entre personas del mismo sexo también son ilegales.'],
['Hurtos','theft','Llevad el móvil y la cartera bien guardados, sobre todo en la Medina. A veces los tirones de bolsos y joyas se hacen desde una moto. De noche, evitad las zonas solitarias.'],
['Drogas','pill','Si os ofrecen hachís, decid que no. Es ilegal, también en cantidades pequeñas, y puede acabar en multa o cárcel. Tampoco aceptéis paquetes ni encargos de desconocidos.'],
['Emergencia','phone',['Policía: 19 o 190','Ambulancia: 150']]
]

// Dibujos de las precauciones. «spot» es la mancha de color y «line», el trazo.
const cautionIcons={
 water:['M14 27Q19 24 24 27T34 27V40Q34 43 31 43H17Q14 43 14 40Z','M19 5H29V10H19ZM20.5 10V14Q14 17 14 23V40Q14 43 17 43H31Q34 43 34 40V23Q34 17 27.5 14V10'],
 taxi:['M18 7H30V13H18Z','M18 7H30V13H18ZM11.5 24L14.5 15.5Q15.3 13 18 13H30Q32.7 13 33.5 15.5L36.5 24M11 24H37Q42 24 42 29V37H6V29Q6 24 11 24ZM15.5 30.5A2 2 0 1 1 11.5 30.5A2 2 0 1 1 15.5 30.5ZM36.5 30.5A2 2 0 1 1 32.5 30.5A2 2 0 1 1 36.5 30.5ZM21 31H27M9 37V41Q9 42 10 42H14Q15 42 15 41V37M33 37V41Q33 42 34 42H38Q39 42 39 41V37'],
 guide:['M34 6H45L42 10.5L45 15H34Z','M34 43V6H45L42 10.5L45 15H34M20.5 12A5 5 0 1 1 10.5 12A5 5 0 1 1 20.5 12ZM6 43V33Q6 22 15.5 22Q20 22 23 25L34 28M25 43V32'],
 moto:['M6 27Q7 20 14 20H25L28 34H18Q17 27 6 27Z','M17 35A6 6 0 1 1 5 35A6 6 0 1 1 17 35ZM43 35A6 6 0 1 1 31 35A6 6 0 1 1 43 35ZM6 27Q7 20 14 20H25L28 34H18M28 34H30L34 21M28 10H33L37 29'],
 eye:['M31 24A7 7 0 1 1 17 24A7 7 0 1 1 31 24Z','M4 24Q13 11 24 11Q35 11 44 24Q35 37 24 37Q13 37 4 24ZM31 24A7 7 0 1 1 17 24A7 7 0 1 1 31 24ZM24 24V24.1'],
 couple:['M32 41C24 35 20 31 20 26.5A6.2 6.2 0 0 1 32 24A6.2 6.2 0 0 1 44 26.5C44 31 40 35 32 41Z','M17.5 31C8 24 4 19.5 4 14.5A7.3 7.3 0 0 1 17.5 11.5A7.3 7.3 0 0 1 31 14.5M32 41C24 35 20 31 20 26.5A6.2 6.2 0 0 1 32 24A6.2 6.2 0 0 1 44 26.5C44 31 40 35 32 41Z'],
 theft:['M21 23H30L31.5 32H19.5Z','M21 23H30L31.5 32H19.5ZM22.5 23Q25.5 16.5 28.5 23M14 10A4 4 0 1 1 6 10A4 4 0 1 1 14 10ZM12 17L15 29L8 34L10 43M15 29L20 36L27 39M12 18L5 22L2 18M12 18L23 20M43 10A4 4 0 1 1 35 10A4 4 0 1 1 43 10ZM39 17V30L35 43M39 30L43 43M39 19L28 20.5'],
 pill:['M17.5 17.5L30.5 30.5L21 40A9.2 9.2 0 0 1 8 27Z','M21 40A9.2 9.2 0 0 1 8 27L27 8A9.2 9.2 0 0 1 40 21ZM17.5 17.5L30.5 30.5'],
 phone:['M40 33.5V38.5A3.4 3.4 0 0 1 36.3 41.9A33.7 33.7 0 0 1 21.6 36.7A33.2 33.2 0 0 1 11.4 26.5A33.7 33.7 0 0 1 6.2 11.7A3.4 3.4 0 0 1 9.6 8H14.7A3.4 3.4 0 0 1 18.1 10.9A21.8 21.8 0 0 0 19.3 15.7A3.4 3.4 0 0 1 18.6 19.2L16.4 21.4A27.2 27.2 0 0 0 26.6 31.6L28.8 29.4A3.4 3.4 0 0 1 32.4 28.7A21.8 21.8 0 0 0 37.1 29.9A3.4 3.4 0 0 1 40 33.5Z','M40 33.5V38.5A3.4 3.4 0 0 1 36.3 41.9A33.7 33.7 0 0 1 21.6 36.7A33.2 33.2 0 0 1 11.4 26.5A33.7 33.7 0 0 1 6.2 11.7A3.4 3.4 0 0 1 9.6 8H14.7A3.4 3.4 0 0 1 18.1 10.9A21.8 21.8 0 0 0 19.3 15.7A3.4 3.4 0 0 1 18.6 19.2L16.4 21.4A27.2 27.2 0 0 0 26.6 31.6L28.8 29.4A3.4 3.4 0 0 1 32.4 28.7A21.8 21.8 0 0 0 37.1 29.9A3.4 3.4 0 0 1 40 33.5ZM27 14A9 9 0 0 1 34 21M27 6A17 17 0 0 1 42 21']
}
