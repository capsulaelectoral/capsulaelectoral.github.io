/* Cápsula 2026 · el cuestionario (19 bloques, 124 preguntas). Solo datos.

   Los códigos guardan las respuestas por posición: una vez publicada la web, no cambies el
   número ni el orden de bloques, preguntas u opciones (ver README).

   Las cantidades en euros van deflactadas: se preguntan en euros del año de partida, descontada la
   inflación con el IPC general del INE (valor final × IPC de partida / IPC final). */

Capsula.registrar({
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
            "11 – 12,5 %",
            "Más del 12,5 %"
          ],
          base: "10,18 % (EPA, 3.er trimestre 2026, INE).",
        },
        {
          texto: "Personas ocupadas (EPA) al final",
          opciones: [
            "Menos de 21,5 millones",
            "21,5 – 22,5 millones",
            "22,5 – 23,5 millones",
            "23,5 – 24,5 millones",
            "Más de 24,5 millones"
          ],
          base: "22,85 millones, récord (EPA, 3.er trimestre 2026).",
        },
        {
          texto: "Afiliados autónomos a la Seguridad Social (RETA) al final",
          opciones: [
            "Menos de 3,2 millones",
            "3,2 – 3,4 millones",
            "3,4 – 3,6 millones",
            "3,6 – 3,8 millones",
            "Más de 3,8 millones"
          ],
          base: "Superaron por primera vez los 3,5 millones en octubre de 2026 (Seguridad Social). Desde 2023 cotizan según sus rendimientos reales, con un sistema que se completa hasta 2032.",
        },
        {
          texto: "Asalariados del sector público (EPA) al final",
          opciones: [
            "Menos de 3,3 millones",
            "3,3 – 3,55 millones",
            "3,55 – 3,9 millones",
            "3,9 – 4,15 millones",
            "Más de 4,15 millones"
          ],
          base: "3,74 millones (EPA, 3.er trimestre 2026), unos 204.000 más que un año antes (INE).",
        },
        {
          texto: "Crecimiento real medio anual del PIB (descontada la inflación) entre 2027 y 2030",
          opciones: [
            "Menos del 1 % (incluida una recesión)",
            "1 – 2 %",
            "2 – 3 %",
            "3 – 4 %",
            "Más del 4 %"
          ],
          base: "+2,6 % en 2025, en volumen (Contabilidad Nacional Trimestral, INE).",
        },
        {
          texto: "Inflación (IPC de diciembre sobre diciembre) en el último año completo de la legislatura",
          opciones: [
            "Menos del 1 %",
            "1 – 2 %",
            "2 – 4 %",
            "4 – 5 %",
            "Más del 5 %"
          ],
          base: "2,9 % en 2025 y 2,8 % en 2024 (IPC, INE).",
        },
        {
          texto: "Deuda pública sobre el PIB al final",
          opciones: [
            "Menos del 91 %",
            "91 – 97 %",
            "97 – 103 %",
            "103 – 109 %",
            "Más del 109 %"
          ],
          base: "100,3 % (septiembre 2026, Banco de España).",
        },
        {
          texto: "Déficit público del último año completo",
          opciones: [
            "Menos del 1 % del PIB (o superávit)",
            "1 – 2 %",
            "2 – 3 %",
            "3 – 4 %",
            "Más del 4 %"
          ],
          base: "2,4 % en 2025 (2,2 % sin el gasto por la DANA) y 3,2 % en 2024 (notificación a Eurostat).",
        },
        {
          texto: "Presión fiscal (impuestos y cotizaciones sociales sobre el PIB) en el último año con datos",
          opciones: [
            "Menos del 35 %",
            "35 – 36,5 %",
            "36,5 – 39,1 %",
            "39,1 – 40,6 %",
            "Más del 40,6 %"
          ],
          base: "37,8 % en 2025 y 36,8 % en 2024; la media de la eurozona fue el 40,3 % en 2025. Es el país de la UE donde más ha subido en la última década, casi todo por los impuestos sobre el trabajo (Comisión Europea).",
        },
        {
          texto: "Salario mínimo del último año de la legislatura, en euros de 2026 (descontada la inflación)",
          opciones: [
            "Menos de 1.100 €/mes (pierde más del 10 % de poder de compra)",
            "1.100 – 1.185 €/mes (pierde entre el 3 y el 10 %)",
            "1.185 – 1.260 €/mes (lo mantiene, ± 3 %)",
            "1.260 – 1.345 €/mes (gana entre el 3 y el 10 %)",
            "Más de 1.345 €/mes (gana más del 10 %)"
          ],
          base: "1.221 €/mes en 14 pagas en 2026 (BOE). Con una inflación del 3 % anual, un SMI de 1.375 € en 2030 equivaldría a esos mismos 1.221 € de 2026: subirlo menos es perder poder de compra.",
        },
        {
          texto: "¿Qué pasará con la tarifa estatal del IRPF?",
          opciones: [
            "Se rebajan los tipos más allá de la inflación, en todos los tramos",
            "Se rebajan más allá de la inflación, solo en rentas bajas y medias",
            "Solo se deflacta: los tramos se actualizan con el IPC",
            "No se toca"
          ],
          base: "PP y Vox llevaban rebajas del IRPF en sus programas del 29N. Si los tramos no se actualizan con la inflación, quien solo mantiene su poder de compra paga un tipo mayor: es una subida de impuestos encubierta.",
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
          base: "40 horas semanales desde 1983. En septiembre de 2025 el Congreso tumbó la rebaja a 37,5 horas con los votos de PP, Vox, Junts y UPN (178 a 170).",
        },
        {
          texto: "Tasa de temporalidad de los asalariados (EPA) al final",
          opciones: [
            "Menos del 12 %",
            "12 – 14 %",
            "14 – 17 %",
            "17 – 19 %",
            "Más del 19 %"
          ],
          base: "15,4 % (EPA, 3.er trimestre 2026); 14,9 % sin el efecto estacional, el mínimo histórico (BBVA Research a partir del INE).",
        },
        {
          texto: "¿Qué pasará con la reforma laboral de 2021?",
          opciones: [
            "Se deroga",
            "Se reforma en algo importante (contratación, despido o convenios)",
            "Ajustes menores o sigue igual"
          ],
          base: "Vox propone derogarla. Feijóo dijo en 2023 que no la derogaría y haría «los ajustes que se acuerden con los agentes sociales».",
        },
        {
          texto: "¿Seguirá siendo obligatorio el registro diario de la jornada laboral?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Obligatorio desde 2019. Vox propone suprimir la obligación en su programa de desregulación de junio de 2026.",
        },
        {
          texto: "Personas muertas en accidente de trabajo en el último año completo (incluidos los de camino al trabajo)",
          opciones: [
            "Menos de 550",
            "550 – 650",
            "650 – 820",
            "820 – 920",
            "Más de 920"
          ],
          base: "735 en 2025, 61 menos que en 2024; 584 de ellas durante la jornada (avance del Ministerio de Trabajo).",
        },
        {
          texto: "Tasa de cobertura de las prestaciones por desempleo en diciembre del último año completo",
          opciones: [
            "Menos del 65 %",
            "65 – 73 %",
            "73 – 85 %",
            "85 – 93 %",
            "Más del 93 %"
          ],
          base: "79,09 % en diciembre de 2025, la más alta desde 2009 (SEPE). Mide parados registrados que cobran una prestación o subsidio.",
        }
      ],
    },
    {
      id: "pen",
      titulo: "Pensiones",
      descripcion: "Datos de la Seguridad Social.",
      preguntas: [
        {
          texto: "Pensión media de jubilación al final, en euros de agosto de 2026 (descontada la inflación)",
          opciones: [
            "Menos de 1.415 €/mes (pierde más del 10 % de poder de compra)",
            "1.415 – 1.530 €/mes (pierde entre el 3 y el 10 %)",
            "1.530 – 1.620 €/mes (la mantiene, ± 3 %)",
            "1.620 – 1.730 €/mes (gana entre el 3 y el 10 %)",
            "Más de 1.730 €/mes (gana más del 10 %)"
          ],
          base: "1.574,9 €/mes (agosto 2026, Seguridad Social). La media suele crecer algo más que el IPC aunque cada pensión solo se actualice con él, porque las pensiones nuevas son más altas que las que se extinguen.",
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
      id: "soc",
      titulo: "Pobreza y protección social",
      descripcion: "Datos del INE, la Seguridad Social y Derechos Sociales.",
      preguntas: [
        {
          texto: "Población en riesgo de pobreza o exclusión social (tasa AROPE) en el último dato",
          opciones: [
            "Menos del 22 %",
            "22 – 24 %",
            "24 – 27,5 %",
            "27,5 – 29,5 %",
            "Más del 29,5 %"
          ],
          base: "25,7 % en 2025, mínimo de la serie; 33,9 % entre los menores de 16 años (Encuesta de Condiciones de Vida, INE).",
        },
        {
          texto: "Personas que cobran el Ingreso Mínimo Vital, o la prestación que lo sustituya, al final",
          opciones: [
            "Menos de 1,8 millones",
            "1,8 – 2,3 millones",
            "2,3 – 3,1 millones",
            "3,1 – 3,6 millones",
            "Más de 3,6 millones"
          ],
          base: "2.682.646 personas en 879.225 hogares (julio 2026); el 41 % son menores. El PP propone integrarlo con los subsidios en una «renta de activación» que se pierde al rechazar empleos sin causa de forma reiterada.",
        },
        {
          texto: "Personas en lista de espera de la dependencia al final",
          opciones: [
            "Menos de 90.000",
            "90.000 – 120.000",
            "120.000 – 165.000",
            "165.000 – 195.000",
            "Más de 195.000"
          ],
          base: "142.887 en junio de 2026, mínimo histórico y un 21 % menos en un año; eran 311.445 a finales de 2020 (Derechos Sociales).",
        },
        {
          texto: "Desigualdad de la renta (coeficiente de Gini) en el último dato",
          opciones: [
            "Menos de 29",
            "29 – 30",
            "30 – 31,6",
            "31,6 – 32,6",
            "Más de 32,6"
          ],
          base: "30,8 en 2025; 31,2 en 2024 y 32,0 en 2022 (Encuesta de Condiciones de Vida, INE). 0 sería igualdad total y 100, que una persona lo tuviera todo. El 20 % más rico ingresa 5,2 veces lo que el 20 % más pobre.",
        },
        {
          texto: "Hijos por mujer (indicador coyuntural de fecundidad) en el último dato",
          opciones: [
            "Menos de 1,00",
            "1,00 – 1,06",
            "1,06 – 1,16",
            "1,16 – 1,22",
            "Más de 1,22"
          ],
          base: "1,11 en 2025, 1,10 en 2024 y 1,16 en 2022 (INE). Para que una generación se reemplace a sí misma hacen falta unos 2,1.",
        }
      ],
    },
    {
      id: "cvi",
      titulo: "Coste de la vida",
      descripcion: "Datos del INE, la CNMC y la Agencia Tributaria.",
      preguntas: [
        {
          texto: "Subida de los precios de los alimentos (IPC de alimentos y bebidas no alcohólicas, de diciembre sobre diciembre) en el último año completo",
          opciones: [
            "Menos del 0 % (bajan)",
            "0 – 2 %",
            "2 – 4 %",
            "4 – 6 %",
            "Más del 6 %"
          ],
          base: "3,0 % en 2025 y 1,8 % en 2024; 2,4 % en octubre de 2026 (IPC, INE).",
        },
        {
          texto: "Salario bruto anual medio (Encuesta Anual de Estructura Salarial) en el último dato, en euros de 2024 (descontada la inflación)",
          opciones: [
            "Menos de 27.000 € (pierde más del 8 % de poder de compra)",
            "27.000 – 28.700 € (pierde entre el 3 y el 8 %)",
            "28.700 – 30.400 € (lo mantiene, ± 3 %)",
            "30.400 – 32.100 € (gana entre el 3 y el 8 %)",
            "Más de 32.100 € (gana más del 8 %)"
          ],
          base: "29.540 € en 2024 y 28.050 € en 2023; la mediana, 24.497 € en 2024 (INE). La encuesta sale con año y medio de retraso: al final de la legislatura, el último dato será de 2028 o 2029.",
        },
        {
          texto: "¿Qué IVA pagarán al final el pan, la leche, los huevos, la fruta, la verdura y el aceite de oliva?",
          opciones: [
            "0 %",
            "4 %, como ahora",
            "Más del 4 %"
          ],
          base: "4 %, el tipo superreducido; el aceite de oliva entró en él en 2025 (Agencia Tributaria). En 2023 y 2024 bajó temporalmente al 0 %. La carne y el pescado pagan el 10 %.",
        },
        {
          texto: "Precio medio del mercado mayorista de la electricidad en el último año completo, en euros de 2025 (descontada la inflación)",
          opciones: [
            "Menos de 40 €/MWh",
            "40 – 55 €/MWh",
            "55 – 75 €/MWh",
            "75 – 90 €/MWh",
            "Más de 90 €/MWh"
          ],
          base: "65,3 €/MWh en 2025, 63,0 en 2024 y 87,1 en 2023 (CNMC, mercado diario). Marca buena parte de la factura de quien tiene la tarifa regulada (PVPC).",
        },
        {
          texto: "¿Qué IVA pagará la factura de la luz de los hogares al final?",
          opciones: [
            "Menos del 21 %",
            "21 %, como ahora"
          ],
          base: "21 %. Se rebajó temporalmente al 10 % entre marzo y junio de 2026, junto con el impuesto especial sobre la electricidad (Real Decreto-ley 7/2026); entre 2021 y 2024 llegó a bajar al 5 %.",
        },
        {
          texto: "Personas que no pueden permitirse mantener su vivienda a una temperatura adecuada, en el último dato",
          opciones: [
            "Menos del 11 %",
            "11 – 13,5 %",
            "13,5 – 18,5 %",
            "18,5 – 21 %",
            "Más del 21 %"
          ],
          base: "15,9 % en 2025, 17,6 % en 2024 y 20,7 % en 2023 (Encuesta de Condiciones de Vida, INE). Es el indicador más usado de pobreza energética.",
        }
      ],
    },
    {
      id: "viv",
      titulo: "Vivienda",
      descripcion: "El asunto que precipitó el adelanto electoral.",
      preguntas: [
        {
          texto: "Precio medio de la vivienda usada (idealista) al final, en euros de junio de 2026 (descontada la inflación)",
          opciones: [
            "Menos de 2.000 €/m² (cae más del 30 % en términos reales)",
            "2.000 – 2.550 €/m² (cae entre el 10 y el 30 %)",
            "2.550 – 3.100 €/m² (± 10 %)",
            "3.100 – 3.650 €/m² (sube entre el 10 y el 30 %)",
            "Más de 3.650 €/m² (sube más del 30 %)"
          ],
          base: "2.823 €/m² en junio de 2026, un 15,8 % más que un año antes (idealista): unos 12 puntos por encima del IPC (3,2 %).",
        },
        {
          texto: "Precio medio del alquiler (idealista) al final, en euros de julio de 2026 (descontada la inflación)",
          opciones: [
            "Menos de 11 €/m²",
            "11 – 14 €/m²",
            "14 – 16,5 €/m²",
            "16,5 – 19,5 €/m²",
            "Más de 19,5 €/m²"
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
          texto: "¿Habrá una norma estatal que limite o encarezca la compra de vivienda por fondos, grandes tenedores o no residentes de fuera de la UE?",
          opciones: [
            "Sí, que limita o prohíbe esas compras",
            "Sí, pero solo un recargo fiscal",
            "No"
          ],
          base: "No la hay. El impuesto de hasta el 100 % a compradores no residentes de fuera de la UE que el Gobierno anunció en enero de 2025 sigue sin debatirse en el Congreso. La Ley de Vivienda solo obliga a los grandes tenedores (desde 5 viviendas) a ajustar el alquiler al índice de precios en las zonas tensionadas.",
        },
        {
          texto: "¿Seguirá existiendo al final Casa 47, la empresa estatal de vivienda pública en alquiler?",
          opciones: [
            "Sí",
            "No (se disuelve, se privatiza o se integra en otro organismo)"
          ],
          base: "Nació de la antigua Sepes y empieza con unas 800 viviendas en alquiler y otras 1.500 previstas. El Gobierno quiere que el parque público llegue al 8 % de las viviendas, la media europea; el social ronda hoy el 3,4 % (Ministerio de Vivienda).",
        },
        {
          texto: "¿Qué pasará con los impuestos de compra de la primera vivienda?",
          opciones: [
            "Bajan el IVA de la vivienda nueva y el ITP de la usada",
            "Baja solo el IVA",
            "Baja solo el ITP, por una norma o un acuerdo estatal",
            "Ninguno (más allá de lo que decida cada comunidad por su cuenta)"
          ],
          base: "La vivienda nueva paga un 10 % de IVA; la usada, el Impuesto de Transmisiones Patrimoniales, que fijan las comunidades (entre el 6 y el 11 %, con rebajas para jóvenes en muchas). El PP propone un IVA del 4 % para menores de 40 años y pactar con las comunidades una rebaja del ITP; Vox, IVA del 0 % y bonificar al 100 % el ITP de la primera vivienda.",
        },
        {
          texto: "¿Seguirá existiendo al final la deducción estatal en el IRPF por el alquiler de la vivienda habitual?",
          opciones: [
            "Sí, ampliada (más cuantía o más inquilinos con derecho)",
            "Sí, más o menos como ahora",
            "No"
          ],
          base: "Volvió en octubre de 2026 (Real Decreto-ley 29/2026, convalidado en noviembre): el 10 % del alquiler, hasta 1.163 € al año, con bases imponibles de menos de 33.007 €. Se había suprimido en 2015. El PP propone una deducción para inquilinos según sus ingresos.",
        },
        {
          texto: "¿Volverá la deducción estatal en el IRPF por la compra de la vivienda habitual?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Se suprimió para las compras desde 2013; quien compró antes sigue deduciendo el 15 % de hasta 9.040 € al año. Vox propone recuperarla, y Junts la pidió en 2026.",
        },
        {
          texto: "Viviendas iniciadas en toda la legislatura",
          opciones: [
            "Menos de 350.000",
            "350.000 – 475.000",
            "475.000 – 675.000",
            "675.000 – 800.000",
            "Más de 800.000"
          ],
          base: "137.330 en 2025, el mayor dato en 16 años (Ministerio de Vivienda). A ese ritmo, unas 550.000–600.000 en cuatro años; el PP prometía un millón.",
        },
        {
          texto: "¿Habrá una ley que permita desalojar una vivienda ocupada en 48 horas o menos?",
          opciones: [
            "Sí, aprobada y aplicándose",
            "Aprobada, pero frenada por los tribunales",
            "No"
          ],
          base: "Medida contra la ocupación ilegal de los programas de PP y Vox; hoy el desalojo por vía civil o penal suele tardar meses.",
        },
        {
          texto: "Allanamientos y usurpaciones de inmuebles conocidos por la policía en el último año completo",
          opciones: [
            "Menos de 10.000",
            "10.000 – 12.500",
            "12.500 – 17.500",
            "17.500 – 20.000",
            "Más de 20.000"
          ],
          base: "14.875 en 2025, un 9,4 % menos que en 2024 (16.426) (Interior). La estadística no separa la ocupación de viviendas de otros inmuebles ni el allanamiento de la usurpación.",
        },
        {
          texto: "Desahucios (lanzamientos practicados) en el último año completo",
          opciones: [
            "Menos de 15.000",
            "15.000 – 20.000",
            "20.000 – 30.000",
            "30.000 – 35.000",
            "Más de 35.000"
          ],
          base: "25.540 en 2025, un 11 % menos que en 2024 (27.564) (CGPJ). Incluyen locales y viviendas que no son la residencia habitual.",
        },
        {
          texto: "Tasa de emancipación de los jóvenes de 16 a 29 años al final",
          opciones: [
            "Menos del 11 %",
            "11 – 13 %",
            "13 – 16 %",
            "16 – 18 %",
            "Más del 18 %"
          ],
          base: "14,5 % en 2025, el peor dato de la serie; edad media de emancipación: 30,2 años (Observatorio de Emancipación del Consejo de la Juventud).",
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
            "15.000 – 25.000",
            "25.000 – 50.000",
            "50.000 – 60.000",
            "Más de 60.000"
          ],
          base: "36.775 en 2025, un 42,6 % menos que en 2024 (64.019); 32.925 llegaron por mar (Interior). Son en torno al 6 % de las entradas de extranjeros.",
        },
        {
          texto: "Población nacida en el extranjero, en % del total, al final",
          opciones: [
            "Menos del 18 %",
            "18 – 19,5 %",
            "19,5 – 21 %",
            "21 – 22,5 %",
            "Más del 22,5 %"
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
            "Sí, se alargan los años de residencia exigidos",
            "Sí, con otros requisitos (exámenes, ingresos, antecedentes…)",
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
      id: "vg",
      titulo: "Violencia de género e igualdad",
      descripcion: "Datos de Igualdad, del Observatorio del CGPJ y de la Fiscalía.",
      preguntas: [
        {
          texto: "Mujeres asesinadas por su pareja o expareja en el último año completo",
          opciones: [
            "Menos de 36",
            "36 – 44",
            "44 – 52",
            "52 – 60",
            "Más de 60"
          ],
          base: "47 en 2025 y 49 en 2024 (Ministerio de Igualdad).",
        },
        {
          texto: "Denuncias por violencia de género en los juzgados en el último año completo",
          opciones: [
            "Menos de 165.000",
            "165.000 – 185.000",
            "185.000 – 225.000",
            "225.000 – 245.000",
            "Más de 245.000"
          ],
          base: "204.342 en 2025, unas 560 al día (Observatorio del CGPJ). Desde octubre de 2025 incluyen también la violencia sexual fuera de la pareja.",
        },
        {
          texto: "De las causas por violencia de género que llegaron a sentencia en el último año (sin contar las archivadas o sobreseídas), porcentaje que acabó en condena",
          opciones: [
            "Menos del 72 %",
            "72 – 78 %",
            "78 – 86 %",
            "86 – 92 %",
            "Más del 92 %"
          ],
          base: "82,36 % en 2025: 50.190 condenas y 10.752 absoluciones sobre 60.942 sentencias (Observatorio del CGPJ). Las condenas incluyen las conformidades del acusado. La mayoría de las 204.342 denuncias no llega a sentencia: se archiva, se sobresee o sigue en trámite.",
        },
        {
          texto: "Causas por denuncia falsa en violencia de género que recoge la Memoria de la Fiscalía para el último año",
          opciones: [
            "Ninguna, 1 o 2",
            "3 o 4",
            "5 a 8",
            "9 a 15",
            "Más de 15"
          ],
          base: "6 en 2025, 17 en 2024 y 12 en 2023; 1 condena firme en 2025. De 2009 a 2025: 191 condenas sobre 2.655.581 denuncias (0,007 %).",
        },
        {
          texto: "¿Creará el Gobierno una estadística oficial de denuncias falsas con un criterio más amplio que la condena por ese delito?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Hoy solo consta como falsa la denuncia con condena por ese delito. En 2025, el 17,6 % de las sentencias por violencia de género fueron absolutorias.",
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
            "Menos de 700.000",
            "700.000 – 800.000",
            "800.000 – 900.000",
            "900.000 – 1 millón",
            "Más de 1 millón"
          ],
          base: "853.740, récord (diciembre 2025).",
        },
        {
          texto: "Gasto sanitario público sobre el PIB en el último año con datos",
          opciones: [
            "Menos del 5,6 %",
            "5,6 – 6 %",
            "6 – 6,8 %",
            "6,8 – 7,2 %",
            "Más del 7,2 %"
          ],
          base: "6,4 % en 2024: 101.739 millones, 2.084 € por habitante (Estadística de Gasto Sanitario Público, Sanidad).",
        },
        {
          texto: "Parte del gasto sanitario total que pagan los hogares y los seguros privados en el último año con datos",
          opciones: [
            "Menos del 23 %",
            "23 – 25 %",
            "25 – 30 %",
            "30 – 32 %",
            "Más del 32 %"
          ],
          base: "27 % en 2024: 2,6 de los 9,5 puntos de PIB del gasto total. En un año, el gasto privado creció un 10,2 % y el público, un 4,1 % (Sistema de Cuentas de Salud, Sanidad).",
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
      id: "edu",
      titulo: "Educación",
      descripcion: "Datos del Ministerio de Educación.",
      preguntas: [
        {
          texto: "Gasto público en educación sobre el PIB en el último año con datos",
          opciones: [
            "Menos del 3,9 %",
            "3,9 – 4,2 %",
            "4,2 – 4,85 %",
            "4,85 – 5,15 %",
            "Más del 5,15 %"
          ],
          base: "4,53 % en 2023, último dato de la estadística del Ministerio de Educación. La LOMLOE fija como objetivo el 5 %.",
        },
        {
          texto: "Presupuesto de la convocatoria general de becas del último curso de la legislatura, en euros de 2025 (descontada la inflación)",
          opciones: [
            "Menos de 2.290 millones (pierde más del 10 %)",
            "2.290 – 2.470 millones (pierde entre el 3 y el 10 %)",
            "2.470 – 2.620 millones (se mantiene, ± 3 %)",
            "2.620 – 2.800 millones (gana entre el 3 y el 10 %)",
            "Más de 2.800 millones (gana más del 10 %)"
          ],
          base: "2.544 millones de euros para 2025-2026, récord; en 2024-2025 se gastaron 2.565 millones en casi un millón de becarios (Ministerio de Educación).",
        },
        {
          texto: "¿Qué pasará con la ley educativa de 2020 (LOMLOE)?",
          opciones: [
            "Se deroga y la sustituye una ley nueva",
            "Se reforma en algo importante (religión, lengua vehicular, evaluación o conciertos)",
            "Ajustes menores o sigue igual"
          ],
          base: "Se aprobó en 2020 con el voto en contra de PP y Vox.",
        }
      ],
    },
    {
      id: "abo",
      titulo: "Aborto y eutanasia",
      descripcion: "Datos del Ministerio de Sanidad.",
      preguntas: [
        {
          texto: "Interrupciones voluntarias del embarazo en el último año con datos",
          opciones: [
            "Menos de 90.000",
            "90.000 – 100.000",
            "100.000 – 112.000",
            "112.000 – 122.000",
            "Más de 122.000"
          ],
          base: "106.172 en 2024, un 3 % más que en 2023; 12,36 por cada 1.000 mujeres de 15 a 44 años (Sanidad).",
        },
        {
          texto: "Porcentaje de abortos hechos en centros públicos en el último año con datos",
          opciones: [
            "Menos del 13 %",
            "13 – 18 %",
            "18 – 25 %",
            "25 – 30 %",
            "Más del 30 %"
          ],
          base: "21,25 % en 2024. Cantabria, Galicia, La Rioja y Navarra superan el 74 %; en 11 comunidades y ciudades autónomas no llega al 10 %.",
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
          texto: "¿Se incluirá el aborto en la Constitución?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "El Gobierno de Sánchez llevó al Congreso en abril de 2026 una reforma del artículo 43. Necesita tres quintos de cada cámara y decayó al disolverse las Cortes.",
        },
        {
          texto: "¿Se obligará en toda España a ofrecer escuchar el latido fetal o una ecografía 4D antes de abortar?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Vox lo anunció en Castilla y León en 2023, pero no llegó a aplicarse.",
        },
        {
          texto: "¿Qué pasará con la ley de eutanasia?",
          opciones: [
            "Se mantiene igual",
            "Se restringe",
            "Se deroga"
          ],
          base: "Vigente desde 2021; Feijóo admitió en campaña una posible derogación.",
        }
      ],
    },
    {
      id: "lgt",
      titulo: "Derechos LGTBI",
      descripcion: "Leyes y agresiones. Datos de Interior e ILGA-Europe.",
      preguntas: [
        {
          texto: "Delitos e incidentes de odio por orientación sexual o identidad de género en el último año con datos",
          opciones: [
            "Menos de 430",
            "430 – 510",
            "510 – 630",
            "630 – 710",
            "Más de 710"
          ],
          base: "571 en 2025 y 528 en 2024 (informe de delitos de odio de Interior). Son los casos conocidos: muchos no se denuncian.",
        },
        {
          texto: "Puntuación de España en el Rainbow Map de ILGA-Europe al final",
          opciones: [
            "Menos del 79 %",
            "79 – 85 %",
            "85 – 93 %",
            "93 – 97 %",
            "Más del 97 %"
          ],
          base: "89 % en mayo de 2026: España es 1.ª de 49 países por primera vez. Mide leyes y políticas, no la vida diaria.",
        },
        {
          texto: "¿Qué pasará con la Ley Trans?",
          opciones: [
            "Se mantiene",
            "Se reforma (p. ej., requisitos para el cambio registral)",
            "Se deroga"
          ],
          base: "Ley 4/2023: cambio registral por autodeterminación desde los 16 años. El PP propone revisarla.",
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
          texto: "¿Seguirán prohibidas y sancionadas las terapias de conversión?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Prohibidas por la Ley 4/2023, con multas de hasta 150.000 €.",
        },
        {
          texto: "¿Habrá una norma estatal que permita a las familias sacar a sus hijos de las charlas sobre diversidad sexual o educación afectivo-sexual («pin parental»)?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Vox la impulsó en Murcia en 2019–2020; la ley educativa vigente incluye la educación afectivo-sexual.",
        }
      ],
    },
    {
      id: "inc",
      titulo: "Incendios forestales",
      descripcion: "Datos del sistema europeo EFFIS y del MITECO.",
      preguntas: [
        {
          texto: "Superficie quemada en España en el peor año completo de la legislatura (EFFIS)",
          opciones: [
            "Menos de 150.000 ha",
            "150.000 – 250.000 ha",
            "250.000 – 450.000 ha",
            "450.000 – 550.000 ha",
            "Más de 550.000 ha"
          ],
          base: "Unas 355.000 ha en 2025 (EFFIS y MITECO), el peor año desde 1994 y en torno al 40 % de lo quemado en la UE; el anterior máximo de EFFIS era 2022, con unas 307.000 ha.",
        },
        {
          texto: "¿Se aprobará una reforma de la Ley de Montes de 2003 centrada en la prevención y la gestión activa del monte?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Está en el plan de incendios del PP de agosto de 2025 y en las 50 medidas que PP y Vox llevaron al Congreso en julio de 2026.",
        },
        {
          texto: "¿Firmarán PP y PSOE un pacto de Estado contra los incendios forestales?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Sánchez lo propuso tras los incendios de 2025; PP y Vox lo rechazaron en julio de 2026.",
        }
      ],
    },
    {
      id: "cli",
      titulo: "Clima y energía",
      descripcion: "Datos de Red Eléctrica y del MITECO.",
      preguntas: [
        {
          texto: "Porcentaje de la electricidad generada con renovables en el último año completo",
          opciones: [
            "Menos del 48 %",
            "48 – 52 %",
            "52 – 59 %",
            "59 – 63 %",
            "Más del 63 %"
          ],
          base: "55,5 % en 2025 y 56,8 % en 2024 (Red Eléctrica). Con el autoconsumo, 56,6 % en 2025.",
        },
        {
          texto: "Emisiones brutas de gases de efecto invernadero en el último año con datos",
          opciones: [
            "Menos de 240 Mt",
            "240 – 255 Mt",
            "255 – 285 Mt",
            "285 – 300 Mt",
            "Más de 300 Mt"
          ],
          base: "270,7 millones de toneladas de CO₂ equivalente en 2025, un 1,1 % más que en 2024 y un 4,8 % menos que en 1990 (avance del inventario, MITECO). El plan vigente apunta a un 32 % menos que en 1990 en 2030.",
        },
        {
          texto: "¿Qué pasará con la Ley de Cambio Climático de 2021?",
          opciones: [
            "Se deroga",
            "Se reforma rebajando objetivos o plazos",
            "Sigue igual o se refuerza"
          ],
          base: "Vox propone derogarla. El PP propone «revisar los ritmos de cada sector» y reformular el plan de energía y clima con «neutralidad tecnológica».",
        },
        {
          texto: "¿Se eliminará el calendario de cierre de las centrales nucleares?",
          opciones: [
            "Sí",
            "No (aunque se prorrogue alguna central)"
          ],
          base: "El Gobierno prorrogó Almaraz hasta junio de 2030 en agosto de 2026; Ascó I y Cofrentes cierran en 2030 según el calendario. El PP propone eliminar el calendario de las cinco centrales.",
        },
        {
          texto: "¿Seguirán siendo obligatorias las zonas de bajas emisiones en los municipios de más de 50.000 habitantes?",
          opciones: [
            "Sí",
            "Siguen, pero sin plazo ni sanciones para quien no las aplique",
            "No, dejan de ser obligatorias"
          ],
          base: "Las impone la Ley de Cambio Climático de 2021.",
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
        },
        {
          texto: "¿Recaudará la Generalitat todo el IRPF que se paga en Cataluña?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Lo pactaron PSC y ERC en agosto de 2024 para investir a Illa («financiación singular»). Hoy lo recauda la Agencia Tributaria estatal.",
        }
      ],
    },
    {
      id: "ins",
      titulo: "Instituciones, seguridad y defensa",
      descripcion: "",
      preguntas: [
        {
          texto: "Tasa de criminalidad convencional (infracciones penales por 1.000 habitantes) en el último año completo",
          opciones: [
            "Menos de 37",
            "37 – 39",
            "39 – 42",
            "42 – 44",
            "Más de 44"
          ],
          base: "Unas 40,4 en 2025: 1.984.908 infracciones, un 0,2 % menos que en 2024 (Balance de Criminalidad, Interior). Solo recoge los hechos conocidos: muchos no se denuncian.",
        },
        {
          texto: "Delitos contra la libertad sexual conocidos por la policía en el último año completo",
          opciones: [
            "Menos de 17.000",
            "17.000 – 20.000",
            "20.000 – 24.000",
            "24.000 – 27.000",
            "Más de 27.000"
          ],
          base: "21.659 en 2025, un 2,3 % más que en 2024 (21.170); 5.363 fueron agresiones sexuales con penetración (Balance de Criminalidad, Interior). Solo recoge los hechos conocidos.",
        },
        {
          texto: "Gasto en defensa sobre el PIB en el último año completo",
          opciones: [
            "Menos del 1,5 %",
            "1,5 – 1,9 %",
            "1,9 – 2,3 %",
            "2,3 – 2,7 %",
            "Más del 2,7 %"
          ],
          base: "2,0 % en 2025 según la OTAN, por primera vez; era el 0,9 % en 2018. La OTAN pide el 3,5 % (más 1,5 % en seguridad).",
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
          texto: "¿Qué pasará con la Ley de Memoria Democrática?",
          opciones: [
            "Se deroga y se sustituye por una «Ley de Concordia»",
            "Se deroga sin ley alternativa",
            "Sigue vigente"
          ],
          base: "Promesa del programa del PP.",
        },
        {
          texto: "¿Dimitirá o será imputado por corrupción algún ministro de este Gobierno?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "En 2026 el Supremo condenó al exministro Ábalos (PSOE) a 24 años; en 2018, la sentencia del caso Gürtel (PP) precipitó la moción de censura contra Rajoy.",
        },
        {
          texto: "¿Cómo acabará el juicio con jurado a Begoña Gómez?",
          opciones: [
            "Condena por algún delito",
            "Absolución",
            "Sin sentencia al acabar la legislatura, o se archiva"
          ],
          base: "El juez Peinado la envió a juicio con jurado y la Audiencia de Madrid lo avaló en 2026. En julio de 2026 la Audiencia de Badajoz condenó a David Sánchez, hermano de Pedro Sánchez, a 9 años de inhabilitación por prevaricación (recurrible).",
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
      id: "lib",
      titulo: "Libertades y cooperación",
      descripcion: "Datos de Reporteros Sin Fronteras, Exteriores y la OCDE.",
      preguntas: [
        {
          texto: "Puesto de España en la Clasificación Mundial de la Libertad de Prensa (RSF) al final",
          opciones: [
            "Del 1.º al 15.º",
            "16.º – 24.º",
            "25.º – 33.º",
            "34.º – 42.º",
            "Peor que el 42.º"
          ],
          base: "29.º de 180 en 2026 (75,42 puntos); era 23.º en 2025 (Reporteros Sin Fronteras).",
        },
        {
          texto: "¿Qué pasará con la Ley de Seguridad Ciudadana de 2015?",
          opciones: [
            "Se endurece",
            "Sigue igual",
            "Se reforma y se suavizan sanciones"
          ],
          base: "La reforma que tramitaban el PSOE y sus socios llevaba parada en el Congreso desde 2025 y decayó con la disolución de las Cortes.",
        },
        {
          texto: "Ayuda Oficial al Desarrollo sobre la renta nacional bruta en el último año con datos",
          opciones: [
            "Menos del 0,15 %",
            "0,15 – 0,22 %",
            "0,22 – 0,32 %",
            "0,32 – 0,40 %",
            "Más del 0,40 %"
          ],
          base: "Unos 4.550 millones de euros en 2025, alrededor del 0,27 % de la RNB (Exteriores e INE); la media de los donantes de la OCDE fue el 0,26 %. La Ley 1/2023 fija el 0,7 % para 2030.",
        }
      ],
    },
    {
      id: "ext",
      titulo: "Relaciones exteriores: Israel, Estados Unidos y Marruecos",
      descripcion: "Tres relaciones que el Gobierno de Sánchez cambió y que PP y Vox han criticado.",
      preguntas: [
        {
          texto: "¿Ocupará Vox el Ministerio de Asuntos Exteriores en algún momento de la legislatura?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Vox mantiene una relación estrecha con el Likud de Netanyahu y con el entorno de Trump: Netanyahu recibió en 2026 a Jorge Buxadé en Jerusalén para agradecer el apoyo de Vox a Israel.",
        },
        {
          texto: "¿Seguirá vigente el embargo de armas a Israel aprobado en 2025?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Real Decreto-ley 10/2025, convalidado por el Congreso el 8 de octubre de 2025 por 178 votos a 169; admite excepciones por «interés nacional».",
        },
        {
          texto: "¿Retirará España el reconocimiento del Estado de Palestina?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "España lo reconoció el 28 de mayo de 2024. Ese día Abascal se reunió con Netanyahu en Jerusalén y prometió revertirlo si llegaba al Gobierno. El PP criticó el momento elegido, pero defiende oficialmente la solución de dos Estados.",
        },
        {
          texto: "¿Qué hará España con Jerusalén?",
          opciones: [
            "Traslada allí su embajada en Israel",
            "La reconoce como capital de Israel sin trasladar la embajada",
            "Ninguna de las dos cosas"
          ],
          base: "La embajada española está en Tel Aviv, como la de casi todos los países de la UE. Estados Unidos trasladó la suya a Jerusalén en 2018 y Argentina ha anunciado que lo hará.",
        },
        {
          texto: "¿Retirará España su intervención en la demanda por genocidio contra Israel ante la Corte Internacional de Justicia?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "España pidió intervenir el 28 de junio de 2024 en la demanda de Sudáfrica, para defender una interpretación de la Convención sobre el Genocidio. No es parte en el pleito.",
        },
        {
          texto: "¿Hará el presidente del Gobierno una visita oficial a Israel?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "Sánchez fue en noviembre de 2023, en plena guerra de Gaza. En enero de 2026 Abascal canceló su viaje a una cumbre en Jerusalén a la que lo había invitado el Gobierno de Netanyahu.",
        },
        {
          texto: "¿Será recibido el presidente del Gobierno en la Casa Blanca en una visita bilateral?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "La última fue la de Sánchez con Biden en mayo de 2023. Con Trump la relación ha sido tensa: España rechazó en 2025 el objetivo OTAN del 5 % y en marzo de 2026, tras negar el uso de Rota y Morón contra Irán, Trump dijo que cortaría «todo comercio con España».",
        },
        {
          texto: "¿Qué posición tendrá el Gobierno sobre el Sáhara Occidental?",
          opciones: [
            "Mantiene el apoyo al plan de autonomía marroquí",
            "Vuelve a la neutralidad o al apoyo al referéndum de autodeterminación"
          ],
          base: "Sánchez lo apoyó en 2022 como «la base más seria, realista y creíble». La ONU (Resolución 2797, 2025) y la UE (enero de 2026) lo toman ya como base de negociación. Vox pide revertirlo; Feijóo no se ha comprometido.",
        },
        {
          texto: "¿Habrá una crisis diplomática con Marruecos en la que uno de los dos países retire a su embajador?",
          opciones: [
            "Sí",
            "No"
          ],
          base: "La última fue en mayo de 2021, tras la acogida en España del líder del Polisario: Marruecos llamó a consultas a su embajadora y entraron en Ceuta unas 10.000 personas en dos días.",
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
            "Menos del 10 %",
            "10 – 14 %",
            "14 – 18 %",
            "18 – 22 %",
            "Más del 22 %"
          ],
          base: "16,10 % el 29N.",
        },
        {
          texto: "Porcentaje de voto del PP en las siguientes generales",
          opciones: [
            "Menos del 25 %",
            "25 – 30 %",
            "30 – 35 %",
            "35 – 40 %",
            "Más del 40 %"
          ],
          base: "32,53 % el 29N.",
        },
        {
          texto: "Escaños del PSOE y Frente Amplio (o de quienes los sucedan) en las siguientes generales, sumados",
          opciones: [
            "Menos de 105",
            "105 – 119",
            "120 – 139",
            "140 – 154",
            "155 o más"
          ],
          base: "129 el 29N: PSOE 116 y Frente Amplio 13. Todos los partidos salvo PP y Vox suman 164; la mayoría absoluta es 176.",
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
