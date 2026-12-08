// Zentrale Dokumenten-Registry für Hd100B Küche
// Pfade sind relativ zur index.html im Hauptordner

const BESTELL_DOKUMENTE = [
  {
    id: "barlu",
    datei: "docs/bestellungen/BARLU_11_2026.pdf",
    blankoDatei: "docs/bestellungen/BARLU_11_2026.pdf",
    titel: { de: "BARLU (11/2026)", en: "BARLU (11/2026)" },
    hinweis: {
      de: "AcroForm-Bestellschein (Frischfleisch, Wurst, Sonstiges)",
      en: "AcroForm order sheet (Fresh meat, sausage, misc.)"
    }
  },
  {
    id: "wache",
    datei: "docs/bestellungen/WACHE_11_2026-1.pdf",
    blankoDatei: "docs/bestellungen/WACHE_11_2026-1.pdf",
    titel: { de: "WACHE (11/2026)", en: "WACHE (11/2026)" },
    hinweis: {
      de: "AcroForm-Bestellschein mit Seitenspalten",
      en: "AcroForm order sheet with side columns"
    }
  },
  {
    id: "metro",
    datei: "docs/bestellungen/METRO_11_2026.pdf",
    blankoDatei: "docs/bestellungen/METRO_11_2026.pdf",
    titel: { de: "METRO (11/2026)", en: "METRO (11/2026)" },
    hinweis: {
      de: "Bestell- & Zählliste mit Seitenspalten",
      en: "Order & count sheet with side columns"
    }
  },
  {
    id: "metro_gewuerze",
    datei: "docs/bestellungen/METRO_GEWUERZ_11_2026.pdf",
    blankoDatei: "docs/bestellungen/METRO_GEWUERZ_11_2026.pdf",
    titel: { de: "METRO GEWÜRZE (11/2026)", en: "METRO SPICES (11/2026)" },
    hinweis: {
      de: "AcroForm-Bestellschein für Gewürze",
      en: "AcroForm order sheet for spices"
    }
  },
  {
    id: "gemuese_khaled",
    datei: "docs/bestellungen/GEMUESE_KHALED_11_2026.pdf",
    blankoDatei: "docs/bestellungen/GEMUESE_KHALED_11_2026.pdf",
    titel: { de: "GEMÜSE KHALED (11/2026)", en: "VEGETABLES KHALED (11/2026)" },
    hinweis: {
      de: "Bestell- & Nachtragsliste (druckbar / handschriftlich)",
      en: "Order & manual note sheet (printable / handwritten)"
    }
  }
];

// Betriebsdokumente – hier nur aktive Kategorien eintragen.
// Alles was hier eingetragen ist, erscheint als eigene Karte unter "Dokumente".
const BETRIEBS_DOKUMENTE = [
  {
    kategorie: "preisliste",
    badge: { de: "Karten · PDF", en: "Menus · PDF" },
    farbe: "gold",
    kategorieTitel: { de: "Preisliste", en: "Price List" },
    beschreibung: {
      de: "À la carte & Specials (Weihnachten)",
      en: "À la carte & Specials (Christmas)"
    },
    eintraege: [
      {
        id: "preisliste_alacarte",
        datei: "docs/preisliste/preisliste_standard.pdf",
        titel: { de: "À la carte", en: "À la carte" },
        hinweis: {
          de: "Aktuelle Preisliste für das reguläre À-la-carte-Angebot",
          en: "Current price list for the regular à la carte menu"
        }
      },
      {
        id: "preisliste_specials",
        datei: "docs/preisliste/preisliste_weihnachten.pdf",
        titel: { de: "Specials (Weihnachten)", en: "Specials (Christmas)" },
        hinweis: {
          de: "Preisliste für Saison-, Aktions- und Weihnachtsgerichte",
          en: "Price list for seasonal, promotional, and Christmas specials"
        }
      }
    ]
  },
  {
    kategorie: "gewichtsangaben",
    badge: { de: "Gewicht · PDF", en: "Weight · PDF" },
    farbe: "teal",
    kategorieTitel: { de: "Gewichtsangaben", en: "Weight Information" },
    beschreibung: {
      de: "Grammangaben für Lebensmittel",
      en: "Weight information for food items"
    },
    eintraege: [
      {
        id: "gewichtsangaben",
        datei: "docs/gewichtsangaben/Gewichtsvorgaben_100_Biere.pdf",
        titel: { de: "Gewichtsvorgaben 100 Biere", en: "Weight Specifications 100 Biere" },
        hinweis: {
          de: "Verbindliche Gramm- und Portionsvorgaben",
          en: "Standard weight and portion specifications"
        }
      }
    ]
  },
  {
    kategorie: "dienstplan",
    badge: { de: "Plan · PDF", en: "Schedule · PDF" },
    farbe: "purple",
    kategorieTitel: { de: "Dienstplan", en: "Shift Roster" },
    beschreibung: {
      de: "Wochen-Dienstplan & Schichteinteilung",
      en: "Weekly shift roster & schedule"
    },
    eintraege: [
      {
        id: "dienstplan_vorlage",
        datei: "docs/dienstplan/dienstplan.pdf",
        titel: { de: "Dienstplan (Vorlage)", en: "Shift Roster (Template)" },
        hinweis: {
          de: "Ausfüllbares Wochenblatt für Küche & Aushilfen",
          en: "Fillable weekly roster for kitchen & temporary staff"
        }
      }
    ]
  },
  {
    kategorie: "muell",
    badge: { de: "Entsorgung · PDF", en: "Waste · PDF" },
    farbe: "teal",
    kategorieTitel: { de: "Müll & Entsorgung", en: "Waste & Disposal" },
    beschreibung: {
      de: "Abholtage & Trennregeln (Schwarze & Gelbe Tonne)",
      en: "Collection days & sorting rules (Black & Yellow bins)"
    },
    eintraege: [
      {
        id: "muell_abholung",
        datei: "docs/muell/muellabholung.pdf",
        titel: { de: "Müllabholung (Übersicht)", en: "Waste Collection (Overview)" },
        hinweis: {
          de: "Abholtage & Übersicht für die Küche",
          en: "Collection days & kitchen overview"
        }
      },
      {
        id: "muell_schwarz",
        datei: "docs/muell/schwarze_tonne.pdf",
        titel: { de: "Schwarze Tonne (Restmüll)", en: "Black Bin (General Waste)" },
        hinweis: {
          de: "Trennregeln & Hinweise für Restmüll",
          en: "Sorting rules & notes for general waste"
        }
      },
      {
        id: "muell_gelb",
        datei: "docs/muell/gelbe_tonne.pdf",
        titel: { de: "Gelbe Tonne (Wertstoffe)", en: "Yellow Bin (Recyclables)" },
        hinweis: {
          de: "Trennregeln & Hinweise für Verpackungen",
          en: "Sorting rules & notes for packaging"
        }
      }
    ]
  }

  /* Vorlagen zum späteren Einkommentieren (erst aktivieren, wenn PDFs im Ordner liegen):
  ,{
    kategorie: "fett",
    badge: { de: "Altfett · PDF", en: "Oil · PDF" },
    farbe: "pink",
    kategorieTitel: { de: "Fettbestellung", en: "Oil Order" },
    beschreibung: {
      de: "Frittierfett & Abholung",
      en: "Frying oil & collection"
    },
    eintraege: [
      {
        id: "fett_bestellung",
        datei: "docs/fett/fett_bestellung.pdf",
        titel: { de: "Frittierfett Bestellung", en: "Frying Oil Order" },
        hinweis: { de: "Bestellformular & Gebindegrößen", en: "Order form & container sizes" }
      }
    ]
  },
  {
    kategorie: "lueftung",
    badge: { de: "Technik · PDF", en: "Tech · PDF" },
    farbe: "",
    kategorieTitel: { de: "Lüftung & Aushänge", en: "Ventilation & Notices" },
    beschreibung: {
      de: "Küchenlüftung, Reinigung & Aushänge",
      en: "Kitchen ventilation, cleaning & notices"
    },
    eintraege: [
      {
        id: "lueftungsanleitung",
        datei: "docs/lueftung/lueftungsanleitung.pdf",
        titel: { de: "Lüftungsanleitung Küche", en: "Kitchen Ventilation Guide" },
        hinweis: { de: "Stufensteuerung, Reinigung & Not-Aus", en: "Speed control, cleaning & emergency stop" }
      }
    ]
  }
  */
];
