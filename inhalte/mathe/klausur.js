/* Mathe Klasse 3: Lernen für Klausur (Fachlehrplan Sachsen-Anhalt 2026). Jede Aufgabe hat eine Stufe: 1 Einstieg, 2 Mittel, 3 Knifflig.
   Aufgaben werden nur ergänzt, nie gelöscht (Fortschritt bleibt erhalten). Die erste Fassung vom 06.12.2026 ist hinten angehängt. */
thema({
  "id": "mathe-klausur",
  "fach": "mathe",
  "titel": "Lernen für Klausur",
  "untertitel": "Plus und Minus, Zahlenstrahl, Stellentafel, Körper, Geld",
  "emoji": "📝",
  "datum": "2026-12-06",
  "uebungen": [
    {
      "id": "plus-minus",
      "titel": "Plus und Minus",
      "emoji": "➕",
      "beschreibung": "bis 1000, vom Leichten zum Kniffligen",
      "runde": 10,
      "frage": "Rechne.",
      "merke": "Rechne in Schritten: erst die <b>Hunderter</b>, dann die <b>Zehner</b>, dann die <b>Einer</b>. 467 + 285: 467 + 200 = 667, 667 + 80 = 747, 747 + 5 = 752. Bei einer Lücke hilft die <b>Umkehraufgabe</b>. Mit dem <b>Überschlag</b> prüfst du, ob dein Ergebnis ungefähr stimmt.",
      "aufgaben": [
        {
          "t": "luecke",
          "stufe": 1,
          "text": "400 + 300 = ___",
          "a": [
            "700"
          ]
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "900 − 600 = ___",
          "a": [
            "300"
          ]
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "340 + 50 = ___",
          "a": [
            "390"
          ]
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "580 − 60 = ___",
          "a": [
            "520"
          ]
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "263 + 300 = ___",
          "a": [
            "563"
          ],
          "tipp": "Nur die Hunderter ändern sich: 200 + 300 = 500."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "748 − 400 = ___",
          "a": [
            "348"
          ],
          "tipp": "Nur die Hunderter ändern sich: 700 − 400 = 300."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "352 + 135 = ___",
          "a": [
            "487"
          ],
          "tipp": "Rechne in Schritten: 352 + 100, dann + 30, dann + 5."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "786 − 254 = ___",
          "a": [
            "532"
          ],
          "tipp": "Rechne in Schritten: 786 − 200, dann − 50, dann − 4."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "425 + ___ = 469",
          "a": [
            "44"
          ],
          "tipp": "Wie viel fehlt von 425 bis 469? Rechne 469 − 425."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "968 − ___ = 523",
          "a": [
            "445"
          ],
          "tipp": "Rechne 968 − 523."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "470 + 80 = ___",
          "a": [
            "550"
          ],
          "tipp": "Erst bis zum vollen Hunderter: 470 + 30 = 500, dann noch + 50."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "610 − 40 = ___",
          "a": [
            "570"
          ],
          "tipp": "Erst bis zum vollen Hunderter: 610 − 10 = 600, dann noch − 30."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "395 + 7 = ___",
          "a": [
            "402"
          ],
          "tipp": "395 + 5 = 400, dann noch + 2."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "503 − 8 = ___",
          "a": [
            "495"
          ],
          "tipp": "503 − 3 = 500, dann noch − 5."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "467 + 285 = ___",
          "a": [
            "752"
          ],
          "tipp": "Rechne in Schritten: 467 + 200 = 667, dann + 80, dann + 5. Achte auf den Übergang."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "803 − 378 = ___",
          "a": [
            "425"
          ],
          "tipp": "Rechne in Schritten: 803 − 300 = 503, dann − 70, dann − 8."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "638 + ___ = 1000",
          "a": [
            "362"
          ],
          "tipp": "Ergänze in Schritten: 638 + 2 = 640, + 60 = 700, + 300 = 1000."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "___ − 245 = 518",
          "a": [
            "763"
          ],
          "tipp": "Rechne mit der Umkehraufgabe: 518 + 245."
        },
        {
          "t": "rf",
          "stufe": 3,
          "text": "Tim rechnet: 456 + 278 = 724. Stimmt das?",
          "a": false,
          "tipp": "Rechne selbst nach: 456 + 278 = 734. Tim hat einen Übertrag vergessen."
        },
        {
          "t": "auswahl",
          "stufe": 3,
          "text": "Überschlage: Ungefähr wie viel ist 398 + 207?",
          "opts": [
            "600",
            "500",
            "700"
          ],
          "tipp": "398 ist fast 400, 207 ist fast 200. 400 + 200 = 600."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "In der Schule sind 486 Kinder. 129 Kinder sind auf Klassenfahrt. Wie viele Kinder sind noch in der Schule? ___",
          "a": [
            "357"
          ],
          "frage": "Löse die Sachaufgabe.",
          "tipp": "Rechne 486 − 129."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "30 + 61 = ___",
          "a": [
            "91"
          ],
          "tipp": "Rechne in Schritten: erst + 60, dann + 1."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "77 − 47 = ___",
          "a": [
            "30"
          ],
          "tipp": "Rechne in Schritten: erst − 40, dann − 7."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "63 + ___ = 80",
          "a": [
            "17"
          ],
          "tipp": "Rechne mit der Umkehraufgabe: 80 − 63 = ?"
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "97 − 84 = ___",
          "a": [
            "13"
          ],
          "tipp": "Rechne in Schritten: erst − 80, dann − 4."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "267 + 600 = ___",
          "a": [
            "867"
          ]
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "703 − ___ = 403",
          "a": [
            "300"
          ],
          "tipp": "Wie viel fehlt von 403 bis 703? Rechne 703 − 403."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "285 + 600 = ___",
          "a": [
            "885"
          ]
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "713 − 600 = ___",
          "a": [
            "113"
          ]
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "664 + ___ = 699",
          "a": [
            "35"
          ],
          "tipp": "Rechne mit der Umkehraufgabe: 699 − 664 = ?"
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "444 − 410 = ___",
          "a": [
            "34"
          ],
          "tipp": "Rechne in Schritten: erst − 400, dann − 10."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "313 + 436 = ___",
          "a": [
            "749"
          ],
          "tipp": "Rechne in Schritten: erst + 400, dann + 30, dann + 6."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "___ − 302 = 557",
          "a": [
            "859"
          ],
          "tipp": "Rechne mit der Umkehraufgabe: 557 + 302 = ?"
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "562 + 25 = ___",
          "a": [
            "587"
          ],
          "tipp": "Rechne in Schritten: erst + 20, dann + 5."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "766 − 646 = ___",
          "a": [
            "120"
          ],
          "tipp": "Rechne in Schritten: erst − 600, dann − 40, dann − 6."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "308 + ___ = 549",
          "a": [
            "241"
          ],
          "tipp": "Rechne mit der Umkehraufgabe: 549 − 308 = ?"
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "557 − 447 = ___",
          "a": [
            "110"
          ],
          "tipp": "Rechne in Schritten: erst − 400, dann − 40, dann − 7."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "128 + 735 = ___",
          "a": [
            "863"
          ],
          "tipp": "Rechne in Schritten: erst + 700, dann + 30, dann + 5."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "___ − 79 = 514",
          "a": [
            "593"
          ],
          "tipp": "Rechne mit der Umkehraufgabe: 514 + 79 = ?"
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "164 + 166 = ___",
          "a": [
            "330"
          ],
          "tipp": "Rechne in Schritten: erst + 100, dann + 60, dann + 6."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "346 − 61 = ___",
          "a": [
            "285"
          ],
          "tipp": "Rechne in Schritten: erst − 60, dann − 1."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "519 + ___ = 548",
          "a": [
            "29"
          ],
          "tipp": "Rechne mit der Umkehraufgabe: 548 − 519 = ?"
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "413 − 58 = ___",
          "a": [
            "355"
          ],
          "tipp": "Rechne in Schritten: erst − 50, dann − 8."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "829 + 113 = ___",
          "a": [
            "942"
          ],
          "tipp": "Rechne in Schritten: erst + 100, dann + 10, dann + 3."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "___ − 490 = 66",
          "a": [
            "556"
          ],
          "tipp": "Rechne mit der Umkehraufgabe: 66 + 490 = ?"
        }
      ]
    },
    {
      "id": "zahlenstrahl",
      "titel": "Zahlenstrahl",
      "emoji": "📏",
      "beschreibung": "Zahlen finden, Schritte erkennen",
      "runde": 10,
      "frage": "Welche Zahl zeigt der Pfeil?",
      "merke": "Schau zuerst, wie groß ein Schritt von <b>Strich zu Strich</b> ist: 1, 5, 10, 20, 50 oder 100? Dann zählst du vom Anfang aus weiter. Der lange Strich in der Mitte ist genau die Hälfte.",
      "aufgaben": [
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">1000</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">500</text><polygon points=\"101,12 119,12 110,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "300"
          ],
          "tipp": "Von Strich zu Strich sind es 100."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">1000</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">500</text><polygon points=\"251,12 269,12 260,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "800"
          ],
          "tipp": "Von Strich zu Strich sind es 100."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">100</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">50</text><polygon points=\"191,12 209,12 200,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "60"
          ],
          "tipp": "Von Strich zu Strich sind es 10."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">100</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">50</text><polygon points=\"101,12 119,12 110,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "30"
          ],
          "tipp": "Von Strich zu Strich sind es 10."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">300</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">400</text><polygon points=\"131,12 149,12 140,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "340"
          ],
          "tipp": "Von Strich zu Strich sind es 10. Zähle von 300 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">700</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">800</text><polygon points=\"251,12 269,12 260,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "780"
          ],
          "tipp": "Von Strich zu Strich sind es 10. Zähle von 700 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">500</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">600</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">550</text><polygon points=\"71,12 89,12 80,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "520"
          ],
          "tipp": "Von Strich zu Strich sind es 10."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">460</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">470</text><polygon points=\"101,12 119,12 110,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "463"
          ],
          "tipp": "Von Strich zu Strich ist es nur 1. Zähle von 460 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "Nachbarzehner: ___ &lt; 347 &lt; ___",
          "a": [
            "340",
            "350"
          ],
          "frage": "Ergänze die Nachbarzahlen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "Nachbarhunderter: ___ &lt; 682 &lt; ___",
          "a": [
            "600",
            "700"
          ],
          "frage": "Ergänze die Nachbarzahlen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "Vorgänger und Nachfolger: ___ | 700 | ___",
          "a": [
            "699",
            "701"
          ],
          "frage": "Ergänze die Nachbarzahlen."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">200</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">100</text><polygon points=\"221,12 239,12 230,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "140"
          ],
          "tipp": "Finde zuerst den Schritt: Von 0 bis 100 sind es 5 Schritte. Ein Schritt ist 20."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">500</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">250</text><polygon points=\"221,12 239,12 230,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "350"
          ],
          "tipp": "Finde zuerst den Schritt: Von 0 bis 250 sind es 5 Schritte. Ein Schritt ist 50."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">400</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">450</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">425</text><polygon points=\"101,12 119,12 110,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "415"
          ],
          "tipp": "Finde zuerst den Schritt: Von 400 bis 425 sind es 5 Schritte. Ein Schritt ist 5."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Welche Zahl liegt genau in der Mitte zwischen 380 und 420? ___",
          "a": [
            "400"
          ],
          "frage": "Denk an den Zahlenstrahl.",
          "tipp": "Von 380 bis 420 sind es 40. Die Hälfte davon ist 20."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Welche Zahl liegt genau in der Mitte zwischen 600 und 700? ___",
          "a": [
            "650"
          ],
          "frage": "Denk an den Zahlenstrahl."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Nachbarzehner: ___ &lt; 996 &lt; ___",
          "a": [
            "990",
            "1000"
          ],
          "frage": "Ergänze die Nachbarzahlen.",
          "tipp": "Nach 990 kommt als nächster Zehner 1000."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">1000</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">500</text><polygon points=\"131,12 149,12 140,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "400"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 100. Zähle von 0 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">800</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">900</text><polygon points=\"251,12 269,12 260,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "880"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 10. Zähle von 800 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">890</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">900</text><polygon points=\"101,12 119,12 110,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "893"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 1. Zähle von 890 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">800</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">900</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">850</text><polygon points=\"101,12 119,12 110,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "830"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 10. Zähle von 800 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">1000</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">500</text><polygon points=\"221,12 239,12 230,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "700"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 100. Zähle von 0 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">700</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">800</text><polygon points=\"131,12 149,12 140,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "740"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 10. Zähle von 700 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">670</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">680</text><polygon points=\"281,12 299,12 290,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "679"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 1. Zähle von 670 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">100</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">50</text><polygon points=\"281,12 299,12 290,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "90"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 10. Zähle von 0 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">500</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">600</text><polygon points=\"161,12 179,12 170,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "550"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 10. Zähle von 500 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">600</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">700</text><polygon points=\"161,12 179,12 170,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "650"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 10. Zähle von 600 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">510</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">520</text><polygon points=\"221,12 239,12 230,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "517"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 1. Zähle von 510 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 340 100\" style=\"display:block;width:100%;max-width:440px;margin:0 auto\" aria-hidden=\"true\"><line x1=\"10\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"#2B2A33\" stroke-width=\"3\"/><polygon points=\"330,52 340,58 330,64\" fill=\"#2B2A33\"/><line x1=\"20\" y1=\"45\" x2=\"20\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"80\" y1=\"50\" x2=\"80\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"110\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"230\" y1=\"50\" x2=\"230\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"260\" y1=\"50\" x2=\"260\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"290\" y1=\"50\" x2=\"290\" y2=\"66\" stroke=\"#2B2A33\" stroke-width=\"2\"/><line x1=\"320\" y1=\"45\" x2=\"320\" y2=\"71\" stroke=\"#2B2A33\" stroke-width=\"3\"/><text x=\"20\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">0</text><text x=\"320\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">100</text><text x=\"170\" y=\"93\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#2B2A33\" font-family=\"Andika,Nunito,sans-serif\">50</text><polygon points=\"221,12 239,12 230,37\" fill=\"#F08A3E\"/></svg>Der Pfeil zeigt auf ___",
          "a": [
            "70"
          ],
          "tipp": "Von einem Strich zum nächsten sind es 10. Zähle von 0 aus weiter."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "Nachbarzehner: ___ &lt; 667 &lt; ___",
          "a": [
            "660",
            "670"
          ],
          "frage": "Ergänze die Nachbarzahlen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "Nachbarzehner: ___ &lt; 804 &lt; ___",
          "a": [
            "800",
            "810"
          ],
          "frage": "Ergänze die Nachbarzahlen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "Nachbarhunderter: ___ &lt; 926 &lt; ___",
          "a": [
            "900",
            "1000"
          ],
          "frage": "Ergänze die Nachbarzahlen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "Nachbarhunderter: ___ &lt; 348 &lt; ___",
          "a": [
            "300",
            "400"
          ],
          "frage": "Ergänze die Nachbarzahlen."
        }
      ]
    },
    {
      "id": "stellentafel",
      "titel": "Stellentafel",
      "emoji": "🧮",
      "beschreibung": "Hunderter, Zehner, Einer",
      "runde": 10,
      "frage": "Ergänze.",
      "merke": "<b>H</b> = Hunderter, <b>Z</b> = Zehner, <b>E</b> = Einer. 3 H 0 Z 7 E = 307. Ist eine Stelle leer, schreibst du eine <b>0</b>. 10 Einer sind 1 Zehner, 10 Zehner sind 1 Hunderter.",
      "aufgaben": [
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">3</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">4</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">7</td></tr></table>Die Zahl heißt ___",
          "a": [
            "347"
          ]
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">5</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">2</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">8</td></tr></table>Die Zahl heißt ___",
          "a": [
            "528"
          ]
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●</span></td></tr></table>Die Zahl heißt ___",
          "a": [
            "234"
          ],
          "tipp": "Zähle die Plättchen in jeder Spalte."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "347 = ___ H ___ Z ___ E",
          "a": [
            "3",
            "4",
            "7"
          ]
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "300 + 40 + 5 = ___",
          "a": [
            "345"
          ]
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">6</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">0</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">9</td></tr></table>Die Zahl heißt ___",
          "a": [
            "609"
          ],
          "tipp": "Keine Zehner: Dafür steht eine 0."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●●●</span></td></tr></table>Die Zahl heißt ___",
          "a": [
            "406"
          ],
          "tipp": "Bei den Zehnern liegt nichts. Dafür schreibst du eine 0."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●●●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"></td></tr></table>Die Zahl heißt ___",
          "a": [
            "750"
          ],
          "tipp": "Bei den Einern liegt nichts. Dafür schreibst du eine 0."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "608 = ___ H ___ Z ___ E",
          "a": [
            "6",
            "0",
            "8"
          ]
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "472 = ___ + ___ + ___",
          "a": [
            "400",
            "70",
            "2"
          ],
          "tipp": "Zerlege in Hunderter, Zehner und Einer."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "7 H 5 E = ___",
          "a": [
            "705"
          ],
          "tipp": "Es gibt keine Zehner. Dafür schreibst du eine 0."
        },
        {
          "t": "auswahl",
          "stufe": 2,
          "text": "7<b>2</b>6",
          "opts": [
            "20",
            "200",
            "2"
          ],
          "frage": "Welchen Wert hat die markierte Ziffer?",
          "tipp": "Die 2 steht an der Zehnerstelle."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "4 E 6 H 2 Z = ___",
          "a": [
            "624"
          ],
          "tipp": "Ordne zuerst: Hunderter, Zehner, Einer."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "5 E 8 H = ___",
          "a": [
            "805"
          ],
          "tipp": "Ordne zuerst: 8 H, 0 Z, 5 E."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "2 H 13 Z 4 E = ___",
          "a": [
            "334"
          ],
          "tipp": "13 Zehner sind 1 Hunderter und 3 Zehner."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Bilde aus den Ziffern 4, 9 und 1 die größte Zahl: ___",
          "a": [
            "941"
          ],
          "frage": "Denk an die Stellentafel.",
          "tipp": "Die größte Ziffer kommt zu den Hundertern."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Bilde aus den Ziffern 0, 5 und 3 die kleinste dreistellige Zahl: ___",
          "a": [
            "305"
          ],
          "frage": "Denk an die Stellentafel.",
          "tipp": "Eine dreistellige Zahl fängt nicht mit 0 an."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●</span></td></tr></table>Lege ein Plättchen von den Einern zu den Hundertern. Die neue Zahl heißt ___",
          "a": [
            "423"
          ],
          "frage": "Denk nach.",
          "tipp": "Dann liegen 4 bei H, 2 bei Z und 3 bei E."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">2</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">2</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">4</td></tr></table>Die Zahl heißt ___",
          "a": [
            "224"
          ],
          "tipp": "Lies die Ziffern von links nach rechts: Hunderter, Zehner, Einer. Eine 0 bleibt stehen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●●●●●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"></td></tr></table>Die Zahl heißt ___",
          "a": [
            "190"
          ],
          "tipp": "Zähle die Plättchen in jeder Spalte. Leere Spalte = 0."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "307 = ___ H ___ Z ___ E",
          "a": [
            "3",
            "0",
            "7"
          ],
          "tipp": "Die erste Ziffer sind die Hunderter, die zweite die Zehner, die dritte die Einer."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "151 = ___ + ___ + ___",
          "a": [
            "100",
            "50",
            "1"
          ],
          "tipp": "Zerlege in Hunderter, Zehner und Einer, z. B. 472 = 400 + 70 + 2."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "4 H 9 Z = ___",
          "a": [
            "490"
          ],
          "tipp": "Ordne zuerst: Hunderter, Zehner, Einer. Fehlt eine Stelle, schreibst du eine 0."
        },
        {
          "t": "auswahl",
          "stufe": 2,
          "frage": "Welchen Wert hat die markierte Ziffer?",
          "text": "6<b>4</b>2",
          "opts": [
            "40",
            "400",
            "4"
          ],
          "tipp": "Schau, an welcher Stelle die Ziffer steht: Hunderter, Zehner oder Einer."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">4</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">0</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">0</td></tr></table>Die Zahl heißt ___",
          "a": [
            "400"
          ],
          "tipp": "Lies die Ziffern von links nach rechts: Hunderter, Zehner, Einer. Eine 0 bleibt stehen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●●●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●●●●●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"></td></tr></table>Die Zahl heißt ___",
          "a": [
            "790"
          ],
          "tipp": "Zähle die Plättchen in jeder Spalte. Leere Spalte = 0."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "100 = ___ H ___ Z ___ E",
          "a": [
            "1",
            "0",
            "0"
          ],
          "tipp": "Die erste Ziffer sind die Hunderter, die zweite die Zehner, die dritte die Einer."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "887 = ___ + ___ + ___",
          "a": [
            "800",
            "80",
            "7"
          ],
          "tipp": "Zerlege in Hunderter, Zehner und Einer, z. B. 472 = 400 + 70 + 2."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "4 E 6 H = ___",
          "a": [
            "604"
          ],
          "tipp": "Ordne zuerst: Hunderter, Zehner, Einer. Fehlt eine Stelle, schreibst du eine 0."
        },
        {
          "t": "auswahl",
          "stufe": 2,
          "frage": "Welchen Wert hat die markierte Ziffer?",
          "text": "1<b>5</b>3",
          "opts": [
            "50",
            "500",
            "5"
          ],
          "tipp": "Schau, an welcher Stelle die Ziffer steht: Hunderter, Zehner oder Einer."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">4</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">0</td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\">1</td></tr></table>Die Zahl heißt ___",
          "a": [
            "401"
          ],
          "tipp": "Lies die Ziffern von links nach rechts: Hunderter, Zehner, Einer. Eine 0 bleibt stehen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<table style=\"border-collapse:collapse;margin:4px auto 8px;font-family:Andika,Nunito,sans-serif;line-height:1.1\"><tr><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DCE7FF\">H</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#FFE3D2\">Z</th><th style=\"border:3px solid #8FA3C8;width:64px;height:36px;text-align:center;font-weight:700;font-size:20px;background:#DDF3E4\">E</th></tr><tr><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●●●</span></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"></td><td style=\"border:3px solid #8FA3C8;width:64px;height:54px;text-align:center;font-size:28px\"><span style=\"display:block;font-size:13px;line-height:1.15;letter-spacing:1px;padding:2px;word-break:break-all\">●●●●●●●●</span></td></tr></table>Die Zahl heißt ___",
          "a": [
            "608"
          ],
          "tipp": "Zähle die Plättchen in jeder Spalte. Leere Spalte = 0."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "408 = ___ H ___ Z ___ E",
          "a": [
            "4",
            "0",
            "8"
          ],
          "tipp": "Die erste Ziffer sind die Hunderter, die zweite die Zehner, die dritte die Einer."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "869 = ___ + ___ + ___",
          "a": [
            "800",
            "60",
            "9"
          ],
          "tipp": "Zerlege in Hunderter, Zehner und Einer, z. B. 472 = 400 + 70 + 2."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "3 E 2 Z 2 H = ___",
          "a": [
            "223"
          ],
          "tipp": "Ordne zuerst: Hunderter, Zehner, Einer. Fehlt eine Stelle, schreibst du eine 0."
        },
        {
          "t": "auswahl",
          "stufe": 2,
          "frage": "Welchen Wert hat die markierte Ziffer?",
          "text": "<b>3</b>25",
          "opts": [
            "300",
            "30",
            "3"
          ],
          "tipp": "Schau, an welcher Stelle die Ziffer steht: Hunderter, Zehner oder Einer."
        }
      ]
    },
    {
      "id": "koerper",
      "titel": "Körper",
      "emoji": "🧊",
      "beschreibung": "Erkennen, Ecken, Kanten, Flächen",
      "runde": 10,
      "frage": "Welcher Körper ist das?",
      "merke": "<b>Würfel:</b> 6 gleiche Quadrate, 8 Ecken, 12 Kanten. <b>Quader:</b> 6 Rechtecke, 8 Ecken, 12 Kanten. <b>Pyramide</b> (mit Quadrat unten): 5 Flächen, 5 Ecken, 8 Kanten. <b>Kugel:</b> keine Ecken, keine Kanten. <b>Zylinder:</b> 2 Kreise. <b>Kegel:</b> Kreis und Spitze.",
      "aufgaben": [
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"25,45 50,20 110,20 85,45\" fill=\"#9DB9EE\"/><polygon points=\"85,45 110,20 110,80 85,105\" fill=\"#5C8FE6\"/><rect x=\"25\" y=\"45\" width=\"60\" height=\"60\" fill=\"#C6D7F7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"25,45 85,45 85,105 25,105\"/><polyline points=\"25,45 50,20 110,20 110,80 85,105\"/><line x1=\"85\" y1=\"45\" x2=\"110\" y2=\"20\"/></g></svg>",
          "opts": [
            "Würfel",
            "Quader",
            "Pyramide"
          ],
          "frage": "Welcher Körper ist das?"
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><circle cx=\"68\" cy=\"62\" r=\"45\" fill=\"#8FD3A8\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/><circle cx=\"52\" cy=\"45\" r=\"12\" fill=\"#D8F2E1\"/><ellipse cx=\"68\" cy=\"62\" rx=\"45\" ry=\"12\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/></svg>",
          "opts": [
            "Kugel",
            "Zylinder",
            "Kegel"
          ],
          "frage": "Welcher Körper ist das?"
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><ellipse cx=\"68\" cy=\"100\" rx=\"40\" ry=\"12\" fill=\"#B596E6\"/><rect x=\"28\" y=\"25\" width=\"80\" height=\"75\" fill=\"#D9C6F3\"/><ellipse cx=\"68\" cy=\"25\" rx=\"40\" ry=\"12\" fill=\"#EEE3FB\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/><g stroke=\"#2B2A33\" stroke-width=\"2.5\"><line x1=\"28\" y1=\"25\" x2=\"28\" y2=\"100\"/><line x1=\"108\" y1=\"25\" x2=\"108\" y2=\"100\"/></g><path d=\"M28,100 A40,12 0 0 0 108,100\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/></svg>",
          "opts": [
            "Zylinder",
            "Kegel",
            "Quader"
          ],
          "frage": "Welcher Körper ist das?"
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "eine Konservendose",
          "opts": [
            "Zylinder",
            "Kugel",
            "Quader"
          ],
          "bild": "🥫",
          "frage": "Welche Form hat das?"
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "eine Orange",
          "opts": [
            "Kugel",
            "Kegel",
            "Würfel"
          ],
          "bild": "🍊",
          "frage": "Welche Form hat das?"
        },
        {
          "t": "auswahl",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"10,55 35,32 125,32 100,55\" fill=\"#F6C9A0\"/><polygon points=\"100,55 125,32 125,82 100,105\" fill=\"#E59A5C\"/><rect x=\"10\" y=\"55\" width=\"90\" height=\"50\" fill=\"#FBE0C7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"10,55 100,55 100,105 10,105\"/><polyline points=\"10,55 35,32 125,32 125,82 100,105\"/><line x1=\"100\" y1=\"55\" x2=\"125\" y2=\"32\"/></g></svg>",
          "opts": [
            "Quader",
            "Würfel",
            "Pyramide"
          ],
          "frage": "Welcher Körper ist das?",
          "tipp": "Die Flächen sind Rechtecke, nicht alle gleich groß. Das ist ein Quader."
        },
        {
          "t": "auswahl",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"68,10 28,98 108,98\" fill=\"#F7E08B\"/><ellipse cx=\"68\" cy=\"98\" rx=\"40\" ry=\"12\" fill=\"#EBC25A\"/><path d=\"M28,98 A40,12 0 0 0 108,98\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/><path d=\"M28,98 A40,12 0 0 1 108,98\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><g stroke=\"#2B2A33\" stroke-width=\"2.5\"><line x1=\"68\" y1=\"10\" x2=\"28\" y2=\"98\"/><line x1=\"68\" y1=\"10\" x2=\"108\" y2=\"98\"/></g></svg>",
          "opts": [
            "Kegel",
            "Pyramide",
            "Zylinder"
          ],
          "frage": "Welcher Körper ist das?"
        },
        {
          "t": "auswahl",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"62,10 15,100 82,100\" fill=\"#F7B7A3\"/><polygon points=\"62,10 82,100 118,78\" fill=\"#E8836A\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polyline points=\"15,100 82,100 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"15\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"82\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"118\" y2=\"78\"/></g><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"><polyline points=\"15,100 51,78 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"51\" y2=\"78\"/></g></svg>",
          "opts": [
            "Pyramide",
            "Kegel",
            "Würfel"
          ],
          "frage": "Welcher Körper ist das?"
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"25,45 50,20 110,20 85,45\" fill=\"#9DB9EE\"/><polygon points=\"85,45 110,20 110,80 85,105\" fill=\"#5C8FE6\"/><rect x=\"25\" y=\"45\" width=\"60\" height=\"60\" fill=\"#C6D7F7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"25,45 85,45 85,105 25,105\"/><polyline points=\"25,45 50,20 110,20 110,80 85,105\"/><line x1=\"85\" y1=\"45\" x2=\"110\" y2=\"20\"/></g></svg>Der Würfel hat ___ Ecken.",
          "a": [
            "8"
          ],
          "frage": "Zähle.",
          "tipp": "Denk auch an die Ecken hinten, die man nicht sieht."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"25,45 50,20 110,20 85,45\" fill=\"#9DB9EE\"/><polygon points=\"85,45 110,20 110,80 85,105\" fill=\"#5C8FE6\"/><rect x=\"25\" y=\"45\" width=\"60\" height=\"60\" fill=\"#C6D7F7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"25,45 85,45 85,105 25,105\"/><polyline points=\"25,45 50,20 110,20 110,80 85,105\"/><line x1=\"85\" y1=\"45\" x2=\"110\" y2=\"20\"/></g></svg>Der Würfel hat ___ Kanten.",
          "a": [
            "12"
          ],
          "frage": "Zähle.",
          "tipp": "4 Kanten oben, 4 unten, 4 an den Seiten."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"10,55 35,32 125,32 100,55\" fill=\"#F6C9A0\"/><polygon points=\"100,55 125,32 125,82 100,105\" fill=\"#E59A5C\"/><rect x=\"10\" y=\"55\" width=\"90\" height=\"50\" fill=\"#FBE0C7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"10,55 100,55 100,105 10,105\"/><polyline points=\"10,55 35,32 125,32 125,82 100,105\"/><line x1=\"100\" y1=\"55\" x2=\"125\" y2=\"32\"/></g></svg>Der Quader hat ___ Flächen.",
          "a": [
            "6"
          ],
          "frage": "Zähle.",
          "tipp": "Oben, unten, vorne, hinten, links, rechts."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><ellipse cx=\"68\" cy=\"100\" rx=\"40\" ry=\"12\" fill=\"#B596E6\"/><rect x=\"28\" y=\"25\" width=\"80\" height=\"75\" fill=\"#D9C6F3\"/><ellipse cx=\"68\" cy=\"25\" rx=\"40\" ry=\"12\" fill=\"#EEE3FB\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/><g stroke=\"#2B2A33\" stroke-width=\"2.5\"><line x1=\"28\" y1=\"25\" x2=\"28\" y2=\"100\"/><line x1=\"108\" y1=\"25\" x2=\"108\" y2=\"100\"/></g><path d=\"M28,100 A40,12 0 0 0 108,100\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/></svg>Der Zylinder hat ___ Flächen.",
          "a": [
            "3"
          ],
          "frage": "Zähle.",
          "tipp": "2 Kreise und eine gebogene Fläche."
        },
        {
          "t": "rf",
          "stufe": 2,
          "text": "Eine Kugel hat keine Kanten.",
          "a": true
        },
        {
          "t": "auswahl",
          "stufe": 2,
          "text": "Ich habe eine Spitze und unten einen Kreis.",
          "opts": [
            "Kegel",
            "Pyramide",
            "Zylinder"
          ],
          "frage": "Welcher Körper bin ich?"
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"62,10 15,100 82,100\" fill=\"#F7B7A3\"/><polygon points=\"62,10 82,100 118,78\" fill=\"#E8836A\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polyline points=\"15,100 82,100 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"15\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"82\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"118\" y2=\"78\"/></g><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"><polyline points=\"15,100 51,78 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"51\" y2=\"78\"/></g></svg>Die Pyramide mit quadratischer Grundfläche hat ___ Kanten.",
          "a": [
            "8"
          ],
          "frage": "Zähle.",
          "tipp": "4 Kanten unten am Quadrat und 4 Kanten zur Spitze."
        },
        {
          "t": "auswahl",
          "stufe": 3,
          "text": "Ich habe 5 Flächen und 5 Ecken.",
          "opts": [
            "Pyramide",
            "Quader",
            "Kegel"
          ],
          "frage": "Welcher Körper bin ich?",
          "tipp": "1 Quadrat unten und 4 Dreiecke."
        },
        {
          "t": "rf",
          "stufe": 3,
          "text": "Jeder Würfel ist auch ein Quader.",
          "a": true,
          "tipp": "Ein Würfel ist ein besonderer Quader: Alle Flächen sind gleich große Quadrate."
        },
        {
          "t": "rf",
          "stufe": 3,
          "text": "Ein Quader hat immer 6 gleich große Quadrate als Flächen.",
          "a": false,
          "tipp": "Das gilt nur für den Würfel."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Zwei Würfel haben zusammen ___ Ecken.",
          "a": [
            "16"
          ],
          "frage": "Denk nach.",
          "tipp": "Ein Würfel hat 8 Ecken."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Ein Quader hat ___ Kanten mehr als eine Pyramide mit quadratischer Grundfläche.",
          "a": [
            "4"
          ],
          "frage": "Denk nach.",
          "tipp": "Quader: 12 Kanten, Pyramide: 8 Kanten."
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"25,45 50,20 110,20 85,45\" fill=\"#9DB9EE\"/><polygon points=\"85,45 110,20 110,80 85,105\" fill=\"#5C8FE6\"/><rect x=\"25\" y=\"45\" width=\"60\" height=\"60\" fill=\"#C6D7F7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"25,45 85,45 85,105 25,105\"/><polyline points=\"25,45 50,20 110,20 110,80 85,105\"/><line x1=\"85\" y1=\"45\" x2=\"110\" y2=\"20\"/></g></svg>",
          "opts": [
            "Würfel",
            "Kegel",
            "Pyramide"
          ],
          "tipp": "Der Würfel hat 6 gleich große Quadrate als Flächen."
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"10,55 35,32 125,32 100,55\" fill=\"#F6C9A0\"/><polygon points=\"100,55 125,32 125,82 100,105\" fill=\"#E59A5C\"/><rect x=\"10\" y=\"55\" width=\"90\" height=\"50\" fill=\"#FBE0C7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"10,55 100,55 100,105 10,105\"/><polyline points=\"10,55 35,32 125,32 125,82 100,105\"/><line x1=\"100\" y1=\"55\" x2=\"125\" y2=\"32\"/></g></svg>",
          "opts": [
            "Quader",
            "Kugel",
            "Würfel"
          ],
          "tipp": "Der Quader hat Rechtecke als Flächen, nicht alle sind gleich groß."
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><circle cx=\"68\" cy=\"62\" r=\"45\" fill=\"#8FD3A8\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/><circle cx=\"52\" cy=\"45\" r=\"12\" fill=\"#D8F2E1\"/><ellipse cx=\"68\" cy=\"62\" rx=\"45\" ry=\"12\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/></svg>",
          "opts": [
            "Kugel",
            "Würfel",
            "Quader"
          ],
          "tipp": "Die Kugel ist ganz rund und hat keine Ecken und keine Kanten."
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><ellipse cx=\"68\" cy=\"100\" rx=\"40\" ry=\"12\" fill=\"#B596E6\"/><rect x=\"28\" y=\"25\" width=\"80\" height=\"75\" fill=\"#D9C6F3\"/><ellipse cx=\"68\" cy=\"25\" rx=\"40\" ry=\"12\" fill=\"#EEE3FB\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/><g stroke=\"#2B2A33\" stroke-width=\"2.5\"><line x1=\"28\" y1=\"25\" x2=\"28\" y2=\"100\"/><line x1=\"108\" y1=\"25\" x2=\"108\" y2=\"100\"/></g><path d=\"M28,100 A40,12 0 0 0 108,100\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/></svg>",
          "opts": [
            "Zylinder",
            "Kegel",
            "Kugel"
          ],
          "tipp": "Der Zylinder hat oben und unten einen Kreis."
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"68,10 28,98 108,98\" fill=\"#F7E08B\"/><ellipse cx=\"68\" cy=\"98\" rx=\"40\" ry=\"12\" fill=\"#EBC25A\"/><path d=\"M28,98 A40,12 0 0 0 108,98\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/><path d=\"M28,98 A40,12 0 0 1 108,98\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><g stroke=\"#2B2A33\" stroke-width=\"2.5\"><line x1=\"68\" y1=\"10\" x2=\"28\" y2=\"98\"/><line x1=\"68\" y1=\"10\" x2=\"108\" y2=\"98\"/></g></svg>",
          "opts": [
            "Kegel",
            "Zylinder",
            "Würfel"
          ],
          "tipp": "Der Kegel hat unten einen Kreis und oben eine Spitze."
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"62,10 15,100 82,100\" fill=\"#F7B7A3\"/><polygon points=\"62,10 82,100 118,78\" fill=\"#E8836A\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polyline points=\"15,100 82,100 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"15\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"82\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"118\" y2=\"78\"/></g><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"><polyline points=\"15,100 51,78 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"51\" y2=\"78\"/></g></svg>",
          "opts": [
            "Pyramide",
            "Kegel",
            "Zylinder"
          ],
          "tipp": "Bei der Pyramide treffen sich Dreiecke oben in einer Spitze."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Zähle.",
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"25,45 50,20 110,20 85,45\" fill=\"#9DB9EE\"/><polygon points=\"85,45 110,20 110,80 85,105\" fill=\"#5C8FE6\"/><rect x=\"25\" y=\"45\" width=\"60\" height=\"60\" fill=\"#C6D7F7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"25,45 85,45 85,105 25,105\"/><polyline points=\"25,45 50,20 110,20 110,80 85,105\"/><line x1=\"85\" y1=\"45\" x2=\"110\" y2=\"20\"/></g></svg>Der Würfel hat ___ Flächen.",
          "a": [
            "6"
          ],
          "tipp": "Zähle oben, unten, vorne, hinten, links, rechts."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Zähle.",
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"10,55 35,32 125,32 100,55\" fill=\"#F6C9A0\"/><polygon points=\"100,55 125,32 125,82 100,105\" fill=\"#E59A5C\"/><rect x=\"10\" y=\"55\" width=\"90\" height=\"50\" fill=\"#FBE0C7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"10,55 100,55 100,105 10,105\"/><polyline points=\"10,55 35,32 125,32 125,82 100,105\"/><line x1=\"100\" y1=\"55\" x2=\"125\" y2=\"32\"/></g></svg>Der Quader hat ___ Ecken.",
          "a": [
            "8"
          ],
          "tipp": "Ecken sind die Spitzen, an denen Kanten zusammentreffen. Denk auch an die, die man hinten nicht sieht."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Zähle.",
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"10,55 35,32 125,32 100,55\" fill=\"#F6C9A0\"/><polygon points=\"100,55 125,32 125,82 100,105\" fill=\"#E59A5C\"/><rect x=\"10\" y=\"55\" width=\"90\" height=\"50\" fill=\"#FBE0C7\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polygon points=\"10,55 100,55 100,105 10,105\"/><polyline points=\"10,55 35,32 125,32 125,82 100,105\"/><line x1=\"100\" y1=\"55\" x2=\"125\" y2=\"32\"/></g></svg>Der Quader hat ___ Kanten.",
          "a": [
            "12"
          ],
          "tipp": "Kanten sind die Linien zwischen zwei Flächen. Vorne, hinten und an den Seiten zählen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Zähle.",
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"62,10 15,100 82,100\" fill=\"#F7B7A3\"/><polygon points=\"62,10 82,100 118,78\" fill=\"#E8836A\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polyline points=\"15,100 82,100 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"15\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"82\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"118\" y2=\"78\"/></g><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"><polyline points=\"15,100 51,78 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"51\" y2=\"78\"/></g></svg>Die Pyramide mit quadratischer Grundfläche hat ___ Ecken.",
          "a": [
            "5"
          ],
          "tipp": "Ecken sind die Spitzen, an denen Kanten zusammentreffen. Denk auch an die, die man hinten nicht sieht."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Zähle.",
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><polygon points=\"62,10 15,100 82,100\" fill=\"#F7B7A3\"/><polygon points=\"62,10 82,100 118,78\" fill=\"#E8836A\"/><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><polyline points=\"15,100 82,100 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"15\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"82\" y2=\"100\"/><line x1=\"62\" y1=\"10\" x2=\"118\" y2=\"78\"/></g><g fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"><polyline points=\"15,100 51,78 118,78\"/><line x1=\"62\" y1=\"10\" x2=\"51\" y2=\"78\"/></g></svg>Die Pyramide mit quadratischer Grundfläche hat ___ Flächen.",
          "a": [
            "5"
          ],
          "tipp": "Zähle oben, unten, vorne, hinten, links, rechts."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Zähle.",
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><circle cx=\"68\" cy=\"62\" r=\"45\" fill=\"#8FD3A8\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/><circle cx=\"52\" cy=\"45\" r=\"12\" fill=\"#D8F2E1\"/><ellipse cx=\"68\" cy=\"62\" rx=\"45\" ry=\"12\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/></svg>Die Kugel hat ___ Ecken.",
          "a": [
            "0"
          ],
          "tipp": "Ecken sind die Spitzen, an denen Kanten zusammentreffen. Denk auch an die, die man hinten nicht sieht."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Zähle.",
          "text": "<svg viewBox=\"0 0 136 120\" style=\"display:block;width:140px;height:124px;margin:0 auto 6px\" aria-hidden=\"true\"><circle cx=\"68\" cy=\"62\" r=\"45\" fill=\"#8FD3A8\" stroke=\"#2B2A33\" stroke-width=\"2.5\"/><circle cx=\"52\" cy=\"45\" r=\"12\" fill=\"#D8F2E1\"/><ellipse cx=\"68\" cy=\"62\" rx=\"45\" ry=\"12\" fill=\"none\" stroke=\"#2B2A33\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/></svg>Die Kugel hat ___ Kanten.",
          "a": [
            "0"
          ],
          "tipp": "Kanten sind die Linien zwischen zwei Flächen. Vorne, hinten und an den Seiten zählen."
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "bild": "🥫",
          "frage": "Welche Form hat das?",
          "text": "eine Konservendose",
          "opts": [
            "Zylinder",
            "Pyramide",
            "Kegel"
          ]
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "bild": "📦",
          "frage": "Welche Form hat das?",
          "text": "ein Schuhkarton",
          "opts": [
            "Quader",
            "Kegel",
            "Pyramide"
          ]
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "bild": "🧻",
          "frage": "Welche Form hat das?",
          "text": "eine Klopapierrolle",
          "opts": [
            "Zylinder",
            "Würfel",
            "Quader"
          ]
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "bild": "🥳",
          "frage": "Welche Form hat das?",
          "text": "ein Partyhut",
          "opts": [
            "Kegel",
            "Würfel",
            "Zylinder"
          ]
        },
        {
          "t": "auswahl",
          "stufe": 1,
          "bild": "🎲",
          "frage": "Welche Form hat das?",
          "text": "ein Spielwürfel",
          "opts": [
            "Würfel",
            "Kegel",
            "Pyramide"
          ]
        },
        {
          "t": "rf",
          "stufe": 2,
          "text": "Ein Quader hat 6 gleich große Quadrate als Flächen.",
          "a": false,
          "tipp": "Das ist der Würfel. Beim Quader sind die Flächen Rechtecke."
        },
        {
          "t": "rf",
          "stufe": 2,
          "text": "Würfel und Quader haben gleich viele Ecken.",
          "a": true,
          "tipp": "Beide haben 8 Ecken."
        },
        {
          "t": "rf",
          "stufe": 2,
          "text": "Ein Zylinder kann rollen.",
          "a": true
        },
        {
          "t": "auswahl",
          "stufe": 2,
          "text": "Ich habe eine Spitze und unten ein Quadrat.",
          "opts": [
            "Pyramide",
            "Kegel",
            "Würfel"
          ]
        }
      ]
    },
    {
      "id": "geld",
      "titel": "Rechnen mit Geld",
      "emoji": "💶",
      "beschreibung": "Euro und Cent, Rückgeld",
      "runde": 10,
      "frage": "Rechne.",
      "merke": "<b>1 € = 100 ct.</b> 3,45 € heißt 3 € und 45 ct. 4,05 € heißt 4 € und 5 ct. Beim Rückgeld ergänzt du bis zum bezahlten Betrag.",
      "aufgaben": [
        {
          "t": "luecke",
          "stufe": 1,
          "text": "1 € = ___ ct",
          "a": [
            "100"
          ],
          "frage": "Rechne um."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "3 € = ___ ct",
          "a": [
            "300"
          ],
          "frage": "Rechne um."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "<span style=\"display:block;text-align:center;margin-bottom:6px\"><span style=\"display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle,#C9CED6 0 55%,#EBC25A 56%);font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">2<br>€</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle,#EBC25A 0 55%,#C9CED6 56%);font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">1<br>€</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#EBC25A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">50<br>ct</span></span>___ € ___ ct",
          "a": [
            "3",
            "50"
          ],
          "frage": "Wie viel Geld ist das?"
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "250 ct = ___ € ___ ct",
          "a": [
            "2",
            "50"
          ],
          "frage": "Rechne um."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "text": "5 € + 2 € 50 ct = ___ € ___ ct",
          "a": [
            "7",
            "50"
          ],
          "frage": "Rechne zusammen."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "<span style=\"display:block;text-align:center;margin-bottom:6px\"><span style=\"display:inline-flex;align-items:center;justify-content:center;width:78px;height:42px;border-radius:7px;background:#A9B6AE;font:900 16px Nunito,sans-serif;color:#1D2233;margin:3px;vertical-align:middle\">5 €</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle,#C9CED6 0 55%,#EBC25A 56%);font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">2<br>€</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#EBC25A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">50<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#EBC25A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">20<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#D08A5A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">5<br>ct</span></span>___ € ___ ct",
          "a": [
            "7",
            "75"
          ],
          "frage": "Wie viel Geld ist das?",
          "tipp": "Erst die Euro: 5 + 2. Dann die Cent: 50 + 20 + 5."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "3,45 € = ___ ct",
          "a": [
            "345"
          ],
          "frage": "Rechne um.",
          "tipp": "3 € sind 300 ct, dazu 45 ct."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "608 ct = ___ € ___ ct",
          "a": [
            "6",
            "8"
          ],
          "frage": "Rechne um.",
          "tipp": "600 ct sind 6 €. Es bleiben 8 ct."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "2,30 € + 1,40 € = ___ € ___ ct",
          "a": [
            "3",
            "70"
          ],
          "frage": "Rechne zusammen.",
          "tipp": "Euro plus Euro, Cent plus Cent."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "6,80 € − 2,50 € = ___ € ___ ct",
          "a": [
            "4",
            "30"
          ],
          "frage": "Rechne.",
          "tipp": "Euro minus Euro, Cent minus Cent."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "text": "Ein Eis kostet <b>1,50 €</b>. Du bezahlst mit <span style=\"display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle,#C9CED6 0 55%,#EBC25A 56%);font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">2<br>€</span>. Rückgeld: ___ ct",
          "a": [
            "50"
          ],
          "frage": "Wie viel Rückgeld bekommst du?",
          "tipp": "Ergänze von 1,50 € bis 2 €."
        },
        {
          "t": "rf",
          "stufe": 2,
          "text": "1,10 € sind 110 ct.",
          "a": true
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "2,70 € + 1,60 € = ___ € ___ ct",
          "a": [
            "4",
            "30"
          ],
          "frage": "Rechne zusammen.",
          "tipp": "70 ct + 60 ct = 130 ct = 1 € 30 ct. Den Euro zählst du dazu."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Du kaufst ein Puzzle für <b>6,30 €</b> und bezahlst mit <span style=\"display:inline-flex;align-items:center;justify-content:center;width:78px;height:42px;border-radius:7px;background:#E99085;font:900 16px Nunito,sans-serif;color:#1D2233;margin:3px;vertical-align:middle\">10 €</span><br>Rückgeld: ___ € ___ ct",
          "a": [
            "3",
            "70"
          ],
          "frage": "Wie viel Rückgeld bekommst du?",
          "tipp": "Ergänze: 6,30 € + 70 ct = 7 €, dann + 3 € = 10 €."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Du kaufst ein Heft für <b>1,20 €</b> und einen Stift für <b>2,50 €</b>. Du bezahlst mit <span style=\"display:inline-flex;align-items:center;justify-content:center;width:78px;height:42px;border-radius:7px;background:#A9B6AE;font:900 16px Nunito,sans-serif;color:#1D2233;margin:3px;vertical-align:middle\">5 €</span><br>Rückgeld: ___ € ___ ct",
          "a": [
            "1",
            "30"
          ],
          "frage": "Löse die Sachaufgabe.",
          "tipp": "Rechne zuerst, wie viel beides zusammen kostet. Dann ergänze bis 5 €."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "Lege <b>3,80 €</b> mit möglichst wenigen Münzen. Du brauchst ___ Münzen.",
          "a": [
            "5"
          ],
          "frage": "Denk nach.",
          "tipp": "Nimm immer die größte Münze, die noch passt: 2 €, 1 €, 50 ct, 20 ct, 10 ct."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "text": "4 € 5 ct = ___ ct",
          "a": [
            "405"
          ],
          "frage": "Rechne um.",
          "tipp": "Vorsicht: 5 ct sind nicht 50 ct. 4 € 5 ct = 4,05 €."
        },
        {
          "t": "auswahl",
          "stufe": 3,
          "text": "Was ist mehr: 3,05 € oder 350 ct?",
          "opts": [
            "350 ct",
            "3,05 €",
            "beides gleich viel"
          ],
          "frage": "Vergleiche.",
          "tipp": "3,05 € sind 305 ct. 350 ct sind mehr."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "frage": "Wie viel Geld ist das?",
          "text": "<span style=\"display:block;text-align:center;margin-bottom:6px\"><span style=\"display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#EBC25A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">50<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#EBC25A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">50<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#D08A5A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">5<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#D08A5A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">2<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:#D08A5A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">1<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:#D08A5A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">1<br>ct</span></span>___ € ___ ct",
          "a": [
            "1",
            "9"
          ],
          "tipp": "Zähle zuerst alle Euro, dann alle Cent. 100 ct sind 1 €."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne um.",
          "text": "203 ct = ___ € ___ ct",
          "a": [
            "2",
            "3"
          ],
          "tipp": "100 ct sind 1 €."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne um.",
          "text": "2 € 18 ct = ___ ct",
          "a": [
            "218"
          ],
          "tipp": "1 € sind 100 ct. Also sind 2 € = 200 ct."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Schreibe in Euro und Cent.",
          "text": "1,55 € = ___ € ___ ct",
          "a": [
            "1",
            "55"
          ],
          "tipp": "Vor dem Komma stehen die Euro, nach dem Komma die Cent."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "frage": "Rechne zusammen.",
          "text": "5,90 € + 1,70 € = ___ € ___ ct",
          "a": [
            "7",
            "60"
          ],
          "tipp": "Rechne Euro plus Euro und Cent plus Cent. Werden es 100 ct oder mehr, gibt es 1 € dazu."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "frage": "Wie viel Rückgeld bekommst du?",
          "text": "Du kaufst einen Malkasten für <b>2,80 €</b> und bezahlst mit <span style=\"display:inline-flex;align-items:center;justify-content:center;width:78px;height:42px;border-radius:7px;background:#A9B6AE;font:900 16px Nunito,sans-serif;color:#1D2233;margin:3px;vertical-align:middle\">5 €</span><br>Rückgeld: ___ € ___ ct",
          "a": [
            "2",
            "20"
          ],
          "tipp": "Ergänze bis 5 €: Erst bis zum nächsten vollen Euro, dann bis 5 €."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "frage": "Wie viel Geld ist das?",
          "text": "<span style=\"display:block;text-align:center;margin-bottom:6px\"><span style=\"display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#EBC25A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">50<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:#EBC25A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">10<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:#D08A5A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">1<br>ct</span></span>___ € ___ ct",
          "a": [
            "0",
            "61"
          ],
          "tipp": "Zähle zuerst alle Euro, dann alle Cent. 100 ct sind 1 €."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne um.",
          "text": "392 ct = ___ € ___ ct",
          "a": [
            "3",
            "92"
          ],
          "tipp": "100 ct sind 1 €."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne um.",
          "text": "6 € 82 ct = ___ ct",
          "a": [
            "682"
          ],
          "tipp": "1 € sind 100 ct. Also sind 6 € = 600 ct."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Schreibe in Euro und Cent.",
          "text": "7,70 € = ___ € ___ ct",
          "a": [
            "7",
            "70"
          ],
          "tipp": "Vor dem Komma stehen die Euro, nach dem Komma die Cent."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne zusammen.",
          "text": "4,40 € + 5,00 € = ___ € ___ ct",
          "a": [
            "9",
            "40"
          ],
          "tipp": "Rechne Euro plus Euro und Cent plus Cent. Werden es 100 ct oder mehr, gibt es 1 € dazu."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "frage": "Wie viel Rückgeld bekommst du?",
          "text": "Du kaufst ein Buch für <b>9,30 €</b> und bezahlst mit <span style=\"display:inline-flex;align-items:center;justify-content:center;width:78px;height:42px;border-radius:7px;background:#E99085;font:900 16px Nunito,sans-serif;color:#1D2233;margin:3px;vertical-align:middle\">10 €</span><br>Rückgeld: ___ € ___ ct",
          "a": [
            "0",
            "70"
          ],
          "tipp": "Ergänze bis 10 €: Erst bis zum nächsten vollen Euro, dann bis 10 €."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "frage": "Wie viel Geld ist das?",
          "text": "<span style=\"display:block;text-align:center;margin-bottom:6px\"><span style=\"display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#EBC25A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">50<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#D08A5A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">5<br>ct</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:#D08A5A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">1<br>ct</span></span>___ € ___ ct",
          "a": [
            "0",
            "56"
          ],
          "tipp": "Zähle zuerst alle Euro, dann alle Cent. 100 ct sind 1 €."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne um.",
          "text": "121 ct = ___ € ___ ct",
          "a": [
            "1",
            "21"
          ],
          "tipp": "100 ct sind 1 €."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne um.",
          "text": "9 € 54 ct = ___ ct",
          "a": [
            "954"
          ],
          "tipp": "1 € sind 100 ct. Also sind 9 € = 900 ct."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Schreibe in Euro und Cent.",
          "text": "4,35 € = ___ € ___ ct",
          "a": [
            "4",
            "35"
          ],
          "tipp": "Vor dem Komma stehen die Euro, nach dem Komma die Cent."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne zusammen.",
          "text": "7,10 € + 4,00 € = ___ € ___ ct",
          "a": [
            "11",
            "10"
          ],
          "tipp": "Rechne Euro plus Euro und Cent plus Cent. Werden es 100 ct oder mehr, gibt es 1 € dazu."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "frage": "Wie viel Rückgeld bekommst du?",
          "text": "Du kaufst ein Puzzle für <b>1,90 €</b> und bezahlst mit <span style=\"display:inline-flex;align-items:center;justify-content:center;width:78px;height:42px;border-radius:7px;background:#A9B6AE;font:900 16px Nunito,sans-serif;color:#1D2233;margin:3px;vertical-align:middle\">5 €</span><br>Rückgeld: ___ € ___ ct",
          "a": [
            "3",
            "10"
          ],
          "tipp": "Ergänze bis 5 €: Erst bis zum nächsten vollen Euro, dann bis 5 €."
        },
        {
          "t": "luecke",
          "stufe": 1,
          "frage": "Wie viel Geld ist das?",
          "text": "<span style=\"display:block;text-align:center;margin-bottom:6px\"><span style=\"display:inline-flex;align-items:center;justify-content:center;width:78px;height:42px;border-radius:7px;background:#A9B6AE;font:900 16px Nunito,sans-serif;color:#1D2233;margin:3px;vertical-align:middle\">5 €</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle,#C9CED6 0 55%,#EBC25A 56%);font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">2<br>€</span><span style=\"display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#EBC25A;font:900 12px/1 Nunito,sans-serif;color:#3B2A12;text-align:center;margin:3px;vertical-align:middle\">50<br>ct</span></span>___ € ___ ct",
          "a": [
            "7",
            "50"
          ],
          "tipp": "Zähle zuerst alle Euro, dann alle Cent. 100 ct sind 1 €."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne um.",
          "text": "675 ct = ___ € ___ ct",
          "a": [
            "6",
            "75"
          ],
          "tipp": "100 ct sind 1 €."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Rechne um.",
          "text": "2 € 67 ct = ___ ct",
          "a": [
            "267"
          ],
          "tipp": "1 € sind 100 ct. Also sind 2 € = 200 ct."
        },
        {
          "t": "luecke",
          "stufe": 2,
          "frage": "Schreibe in Euro und Cent.",
          "text": "1,85 € = ___ € ___ ct",
          "a": [
            "1",
            "85"
          ],
          "tipp": "Vor dem Komma stehen die Euro, nach dem Komma die Cent."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "frage": "Rechne zusammen.",
          "text": "3,80 € + 5,70 € = ___ € ___ ct",
          "a": [
            "9",
            "50"
          ],
          "tipp": "Rechne Euro plus Euro und Cent plus Cent. Werden es 100 ct oder mehr, gibt es 1 € dazu."
        },
        {
          "t": "luecke",
          "stufe": 3,
          "frage": "Wie viel Rückgeld bekommst du?",
          "text": "Du kaufst ein Kartenspiel für <b>4,60 €</b> und bezahlst mit <span style=\"display:inline-flex;align-items:center;justify-content:center;width:78px;height:42px;border-radius:7px;background:#A9B6AE;font:900 16px Nunito,sans-serif;color:#1D2233;margin:3px;vertical-align:middle\">5 €</span><br>Rückgeld: ___ € ___ ct",
          "a": [
            "0",
            "40"
          ],
          "tipp": "Ergänze bis 5 €: Erst bis zum nächsten vollen Euro, dann bis 5 €."
        }
      ]
    }
  ]
});
