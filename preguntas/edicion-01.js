/* Cápsula 2026 · edición 01
   Primera versión publicada (11 bloques, 57 preguntas).
   Publicada en el commit cab4521.

   NO CAMBIES EL NÚMERO NI EL ORDEN de bloques, preguntas u opciones de una edición ya publicada:
   los códigos guardan las respuestas por posición y dejarían de cargar (o cargarían mal).
   Para cambiar el cuestionario, crea una edición nueva (ver README). */

Capsula.registrar({
  edicion: '01',
  prefijo: '1', // las ediciones 01–03 comparten prefijo y se distinguen por la longitud del código
  activa: false,
  bloques: [
    {
      id: "gob",
      titulo: "El Gobierno: fórmula y estabilidad",
      descripcion: "Se resuelve pronto: la primera prueba de tu olfato.",
      preguntas: [
        {
          texto: "¿Qué fórmula tendrá el Gobierno que salga de la investidura?",
          opciones: [
            "Coalición PP–Vox, con ministros de Vox",
            "Gobierno solo del PP con acuerdo de legislatura con Vox",
            "Gobierno solo del PP investido con la abstención del PSOE",
            "No hay investidura: se repiten las elecciones"
          ],
          base: "29N: PP 134 escaños (con UPN), PSOE 116, Vox 52. PP + Vox = 186; la mayoría absoluta es 176.",
        },
        {
          texto: "¿Santiago Abascal formará parte del Consejo de Ministros en algún momento de la legislatura?",
          opciones: [
            "Sí, desde el primer día",
            "Sí, pero se incorpora más tarde",
            "No"
          ],
          base: "Tras el 29N se habla de una vicepresidencia para Vox que podría no ocupar Abascal.",
        },
        {
          texto: "¿Cuántos ministerios tendrá Vox en el primer Gobierno?",
          opciones: [
            "Ninguno",
            "1 o 2",
            "3 o 4",
            "5 o más"
          ],
          base: "La prensa especula con 3 o 4 de unos 15 ministerios (1 dic. 2026).",
        },
        {
          texto: "¿Cuándo será investido el nuevo presidente?",
          opciones: [
            "Antes del 31 de enero de 2027",
            "En febrero o marzo de 2027",
            "Después de marzo de 2027",
            "No habrá investidura"
          ],
          base: "El PP apunta a mediados de enero de 2027.",
        },
        {
          texto: "Si hay acuerdo PP–Vox, ¿cuánto durará?",
          opciones: [
            "Se rompe en el primer año",
            "Se rompe en el segundo o tercer año",
            "Dura toda la legislatura",
            "No llegó a haber acuerdo formal"
          ],
          base: "Los gobiernos autonómicos PP–Vox de 2023 se rompieron en 2024; en 2026 se reeditaron en Extremadura, Aragón, Castilla y León y Andalucía.",
        },
        {
          texto: "¿Cuándo serán las siguientes elecciones generales?",
          opciones: [
            "Antes de 2029",
            "En 2029",
            "En 2030 (fin ordinario de la legislatura)"
          ],
          base: "La legislatura que empieza tras el 29N vence a finales de 2030.",
        },
        {
          texto: "¿Cuántos Presupuestos Generales nuevos aprobará el Congreso en la legislatura?",
          opciones: [
            "Ninguno",
            "1",
            "2 o 3",
            "4"
          ],
          base: "",
        },
        {
          texto: "¿Quién será presidente del Gobierno al acabar la legislatura?",
          opciones: [
            "Alberto Núñez Feijóo",
            "Otra persona del PP",
            "Alguien de otro partido"
          ],
          base: "",
        }
      ],
    },
    {
      id: "eco",
      titulo: "Economía y empleo",
      descripcion: "Cifras del INE, el Banco de España y el BOE.",
      preguntas: [
        {
          texto: "Tasa de paro (EPA) al final de la legislatura",
          opciones: [
            "Menos del 8 %",
            "8 – 9,5 %",
            "9,5 – 11 %",
            "11 – 13 %",
            "Más del 13 %"
          ],
          base: "10,18 % (EPA, 3.er trimestre 2026, INE).",
        },
        {
          texto: "Personas ocupadas (EPA) al final",
          opciones: [
            "Menos de 22 millones",
            "22 – 23 millones",
            "23 – 24 millones",
            "Más de 24 millones"
          ],
          base: "22,85 millones, récord (EPA, 3.er trimestre 2026).",
        },
        {
          texto: "Crecimiento medio anual del PIB entre 2027 y 2030",
          opciones: [
            "Negativo (recesión)",
            "0 – 1 %",
            "1 – 2 %",
            "2 – 3 %",
            "Más del 3 %"
          ],
          base: "2026: +2,6 % previsto (Banco de España, oct. 2026); eurozona: +0,9 %.",
        },
        {
          texto: "Inflación (IPC interanual) en el último dato antes de las elecciones",
          opciones: [
            "Menos del 1 %",
            "1 – 2,5 %",
            "2,5 – 4 %",
            "Más del 4 %"
          ],
          base: "4,9 % en octubre de 2026 (INE), empujada por la energía.",
        },
        {
          texto: "Deuda pública sobre el PIB al final",
          opciones: [
            "Menos del 90 %",
            "90 – 97 %",
            "97 – 103 %",
            "103 – 110 %",
            "Más del 110 %"
          ],
          base: "100,3 % (septiembre 2026, Banco de España).",
        },
        {
          texto: "Déficit público del último año completo",
          opciones: [
            "Superávit o equilibrio",
            "0 – 2 % del PIB",
            "2 – 3,5 %",
            "Más del 3,5 %"
          ],
          base: "2,6 % previsto para 2026 (Banco de España).",
        },
        {
          texto: "Salario mínimo (14 pagas) en el último año de la legislatura",
          opciones: [
            "1.221 € o menos (congelado)",
            "1.222 – 1.300 €",
            "1.301 – 1.400 €",
            "Más de 1.400 €"
          ],
          base: "1.221 €/mes en 2026; ha subido un 66 % desde 2018.",
        },
        {
          texto: "¿Se bajará la tarifa estatal del IRPF de forma general (no solo con deducciones)?",
          opciones: [
            "Sí, para todos los tramos",
            "Sí, solo para rentas bajas y medias",
            "No"
          ],
          base: "PP y Vox llevaban rebajas del IRPF en sus programas del 29N.",
        },
        {
          texto: "¿Existirá al final un impuesto estatal específico sobre grandes patrimonios?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "",
        },
        {
          texto: "¿Será la jornada laboral máxima legal inferior a 40 horas semanales?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "40 horas semanales desde 1983.",
        }
      ],
    },
    {
      id: "pen",
      titulo: "Pensiones",
      descripcion: "Datos de la Seguridad Social.",
      preguntas: [
        {
          texto: "Pensión media de jubilación al final",
          opciones: [
            "Menos de 1.700 €",
            "1.700 – 1.850 €",
            "1.850 – 2.000 €",
            "Más de 2.000 €"
          ],
          base: "1.574,9 €/mes (agosto 2026); sube un 4,5 % al año.",
        },
        {
          texto: "¿Cómo se revalorizarán las pensiones?",
          opciones: [
            "Con el IPC todos los años",
            "Por debajo del IPC algún año",
            "Cambia la ley y dejan de ir ligadas al IPC"
          ],
          base: "La ley vigente las liga al IPC medio; el PP promete mantenerlo.",
        },
        {
          texto: "¿Se aprobará una reforma que endurezca el acceso a la pensión (más edad o más años de cómputo)?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "La edad ordinaria llega a 67 años en 2027 por la reforma de 2011.",
        }
      ],
    },
    {
      id: "viv",
      titulo: "Vivienda",
      descripcion: "El asunto que precipitó el adelanto electoral.",
      preguntas: [
        {
          texto: "Precio medio de la vivienda usada (idealista) al final",
          opciones: [
            "Menos de 2.800 €/m²",
            "2.800 – 3.200 €/m²",
            "3.200 – 3.700 €/m²",
            "3.700 – 4.300 €/m²",
            "Más de 4.300 €/m²"
          ],
          base: "2.823 €/m², +15,8 % en un año (idealista, junio 2026).",
        },
        {
          texto: "Precio medio del alquiler (idealista) al final",
          opciones: [
            "Menos de 14 €/m²",
            "14 – 16 €/m²",
            "16 – 18 €/m²",
            "18 – 20 €/m²",
            "Más de 20 €/m²"
          ],
          base: "15,3 €/m², récord (idealista, junio–julio 2026).",
        },
        {
          texto: "¿Qué pasará con la Ley de Vivienda de 2023?",
          opciones: [
            "Se deroga entera",
            "Se reforma: desaparecen zonas tensionadas e índices de precios",
            "Sigue como está"
          ],
          base: "El PP prometía derogarla, incluidas las zonas tensionadas y los índices de precios.",
        },
        {
          texto: "Viviendas iniciadas en toda la legislatura",
          opciones: [
            "Menos de 400.000",
            "400.000 – 600.000",
            "600.000 – 800.000",
            "800.000 – 1 millón",
            "Más de 1 millón"
          ],
          base: "El PP prometía un millón en cuatro años. Dato final: viviendas iniciadas, Ministerio de Vivienda.",
        },
        {
          texto: "¿Habrá una ley que permita desalojar una vivienda ocupada en 48 horas o menos?",
          opciones: [
            "Sí, aprobada y aplicándose",
            "Aprobada, pero frenada por los tribunales",
            "No"
          ],
          base: "Medida antiokupación de los programas de PP y Vox.",
        }
      ],
    },
    {
      id: "inm",
      titulo: "Inmigración",
      descripcion: "Datos de Interior, INE e Inclusión.",
      preguntas: [
        {
          texto: "Llegadas irregulares en el último año completo de la legislatura",
          opciones: [
            "Menos de 15.000",
            "15.000 – 30.000",
            "30.000 – 50.000",
            "50.000 – 80.000",
            "Más de 80.000"
          ],
          base: "44.238 hasta el 15 nov. 2026 (+39,4 %); unas 36.000 en 2025 (Interior). Son en torno al 6 % de las entradas de extranjeros.",
        },
        {
          texto: "Población nacida en el extranjero, en % del total, al final",
          opciones: [
            "Menos del 19 %",
            "19 – 21 %",
            "21 – 23 %",
            "Más del 23 %"
          ],
          base: "20,3 % en enero de 2026: más de 10 millones de personas.",
        },
        {
          texto: "¿Qué pasará con los permisos de la regularización extraordinaria de 2026?",
          opciones: [
            "Se renuevan con normalidad",
            "Se endurece la renovación y una parte los pierde",
            "Se anulan de forma general"
          ],
          base: "1.174.978 solicitudes; los permisos son de un año.",
        },
        {
          texto: "¿Habrá una norma estatal de «prioridad nacional» en ayudas o vivienda?",
          opciones: [
            "Sí, y se aplica",
            "Se aprueba, pero la anulan los tribunales",
            "No"
          ],
          base: "Ya se aplica en Extremadura, Aragón, Castilla y León y Andalucía; el PP la incluyó en su programa del 29N.",
        },
        {
          texto: "¿Se endurecerá el acceso a la nacionalidad española?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Propuesta del programa del PP.",
        },
        {
          texto: "¿Lanzará el Gobierno un programa presentado como de «remigración»?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "La remigración es uno de los tres ejes del programa de Vox.",
        }
      ],
    },
    {
      id: "seg",
      titulo: "Seguridad e igualdad",
      descripcion: "Datos de Interior e Igualdad.",
      preguntas: [
        {
          texto: "Tasa de criminalidad convencional (delitos por 1.000 habitantes) al final",
          opciones: [
            "Menos de 38",
            "38 – 40",
            "40 – 42",
            "42 – 45",
            "Más de 45"
          ],
          base: "40,5 en el primer semestre de 2026, en la banda baja de la serie (Interior).",
        },
        {
          texto: "Mujeres asesinadas por su pareja o expareja en el último año completo",
          opciones: [
            "Menos de 35",
            "35 – 45",
            "45 – 55",
            "Más de 55"
          ],
          base: "42 hasta el 30 de noviembre de 2025 (Ministerio de Igualdad).",
        },
        {
          texto: "¿Qué pasará con la Ley de Violencia de Género de 2004?",
          opciones: [
            "Se sustituye por una ley de «violencia intrafamiliar»",
            "Se reforma sin cambiar su enfoque",
            "Sigue igual"
          ],
          base: "Sustituirla es propuesta de Vox; Feijóo situó la igualdad de género entre sus líneas rojas.",
        },
        {
          texto: "¿Existirá un Ministerio de Igualdad?",
          opciones: [
            "Sí, como ministerio propio",
            "Integrado en otro ministerio",
            "Desaparece por completo"
          ],
          base: "",
        }
      ],
    },
    {
      id: "san",
      titulo: "Sanidad",
      descripcion: "Datos del Ministerio de Sanidad.",
      preguntas: [
        {
          texto: "Tiempo medio de espera para una operación no urgente al final",
          opciones: [
            "Menos de 90 días",
            "90 – 110 días",
            "110 – 130 días",
            "130 – 150 días",
            "Más de 150 días"
          ],
          base: "122 días (diciembre 2025).",
        },
        {
          texto: "Pacientes en lista de espera quirúrgica al final",
          opciones: [
            "Menos de 750.000",
            "750.000 – 850.000",
            "850.000 – 950.000",
            "Más de 950.000"
          ],
          base: "853.740, récord (diciembre 2025).",
        },
        {
          texto: "¿Se restringirá la sanidad pública a inmigrantes en situación irregular (salvo urgencias)?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Se restringió en 2012 y se recuperó en 2018.",
        }
      ],
    },
    {
      id: "der",
      titulo: "Derechos y libertades",
      descripcion: "Donde más se concentran los miedos de unos y las esperanzas de otros.",
      preguntas: [
        {
          texto: "Interrupciones voluntarias del embarazo en el último año con datos",
          opciones: [
            "Menos de 95.000",
            "95.000 – 105.000",
            "105.000 – 115.000",
            "Más de 115.000"
          ],
          base: "106.172 en 2024 (Sanidad).",
        },
        {
          texto: "¿Qué pasará con la ley del aborto?",
          opciones: [
            "Sin cambios",
            "Cambio menor (p. ej., permiso paterno a los 16–17 años)",
            "Se restringen supuestos o plazos"
          ],
          base: "Feijóo planteó revisar el caso de las menores; su programa no lo recoge.",
        },
        {
          texto: "¿Qué pasará con la ley de eutanasia?",
          opciones: [
            "Se mantiene igual",
            "Se restringe",
            "Se deroga"
          ],
          base: "Vigente desde 2021; Feijóo admitió en campaña una posible derogación.",
        },
        {
          texto: "¿Qué pasará con la Ley Trans?",
          opciones: [
            "Se mantiene",
            "Se reforma (p. ej., requisitos para el cambio registral)",
            "Se deroga"
          ],
          base: "El PP propone revisarla.",
        },
        {
          texto: "¿Seguirá vigente el matrimonio entre personas del mismo sexo tal como está?",
          opciones: [
            "Sí",
            "No, se modifica o restringe"
          ],
          base: "Vigente desde 2005 y avalado por el Constitucional en 2012; Feijóo situó los derechos LGTBI entre sus líneas rojas.",
        },
        {
          texto: "¿Qué pasará con la Ley de Memoria Democrática?",
          opciones: [
            "Se deroga y se sustituye por una «Ley de Concordia»",
            "Se deroga sin ley alternativa",
            "Sigue vigente"
          ],
          base: "Promesa del programa del PP.",
        }
      ],
    },
    {
      id: "ter",
      titulo: "Cataluña y modelo territorial",
      descripcion: "",
      preguntas: [
        {
          texto: "¿Qué pasará con la Ley de Amnistía?",
          opciones: [
            "Se deroga",
            "Sigue vigente"
          ],
          base: "El PP prometía derogarla.",
        },
        {
          texto: "¿Volverá el delito de sedición al Código Penal?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Se suprimió en 2023; PP y Vox prometen recuperarlo.",
        },
        {
          texto: "¿Se aplicará el artículo 155 en Cataluña?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Vox defendía una intervención «sostenida»; Feijóo la rechazó.",
        },
        {
          texto: "¿Volverá al Estado alguna competencia autonómica importante (educación, sanidad, prisiones…)?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Vox defiende recentralizar; Feijóo situó la España autonómica entre sus líneas rojas.",
        },
        {
          texto: "¿Se ilegalizará algún partido político?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "El programa de Vox propone ilegalizar partidos que «atenten contra la unidad de España».",
        }
      ],
    },
    {
      id: "ins",
      titulo: "Instituciones, defensa y calle",
      descripcion: "",
      preguntas: [
        {
          texto: "Gasto en defensa sobre el PIB en el último año",
          opciones: [
            "Menos del 2 %",
            "2 – 2,5 %",
            "2,5 – 3,5 %",
            "Más del 3,5 %"
          ],
          base: "2–2,1 % en 2026; la OTAN pide el 3,5 % (más 1,5 % en seguridad).",
        },
        {
          texto: "¿Se reformará la elección del CGPJ para que los jueces elijan a la mayoría de sus vocales?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Propuesta del programa del PP.",
        },
        {
          texto: "¿Dimitirá o será imputado por corrupción algún ministro de este Gobierno?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "En 2026 el Supremo condenó al exministro Ábalos a 24 años.",
        },
        {
          texto: "¿Habrá alguna huelga general convocada por CCOO y UGT?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "La última fue en 2012.",
        }
      ],
    },
    {
      id: "ele",
      titulo: "Las siguientes elecciones",
      descripcion: "El veredicto de las urnas sobre esta legislatura.",
      preguntas: [
        {
          texto: "Porcentaje de voto de Vox en las siguientes generales",
          opciones: [
            "Menos del 12 %",
            "12 – 16 %",
            "16 – 20 %",
            "Más del 20 %"
          ],
          base: "16,10 % el 29N.",
        },
        {
          texto: "Porcentaje de voto del PP en las siguientes generales",
          opciones: [
            "Menos del 28 %",
            "28 – 33 %",
            "33 – 38 %",
            "Más del 38 %"
          ],
          base: "32,53 % el 29N.",
        },
        {
          texto: "¿Quién ganará las siguientes generales?",
          opciones: [
            "PP",
            "PSOE",
            "Vox",
            "Otro partido"
          ],
          base: "",
        }
      ],
    }
  ],
});
