// Zentrale Rezeptdatenbank für Hd100B Küche
// Alle 54 Rezepte aus Hd100B_Kueche.zip (Stand: Dezember 2026)

const rezepte = [
  {
    "id": "muscheln_pikant",
    "posten": "Saucier",
    "titel": {
      "de": "Muscheln Pikant",
      "en": "Spicy Mussels"
    },
    "z": [
      {
        "m": 1,
        "e": {
          "de": "Port.",
          "en": "serv."
        },
        "n": {
          "de": "Muscheln (frisch/geputzt)",
          "en": "mussels (fresh/cleaned)"
        }
      },
      {
        "m": 100,
        "e": "ml",
        "n": {
          "de": "Muschelsud Basis",
          "en": "mussel broth base"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Chilidip",
          "en": "chili dip"
        }
      },
      {
        "m": 1,
        "e": {
          "de": "TL",
          "en": "tsp"
        },
        "n": {
          "de": "Knoblauchpaste",
          "en": "garlic paste"
        }
      },
      {
        "m": 50,
        "e": "gr",
        "n": {
          "de": "Cherrytomaten (halbiert)",
          "en": "cherry tomatoes (halved)"
        }
      },
      {
        "m": 1,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "glatte Petersilie (gehackt)",
          "en": "flat-leaf parsley (chopped)"
        }
      },
      {
        "m": 20,
        "e": "gr",
        "n": {
          "de": "kalte Butter",
          "en": "cold butter"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz & Pfeffer",
          "en": "salt & pepper"
        }
      }
    ],
    "a": {
      "de": "1. Basis ansetzen: Muschelsud, Chilidip, Knoblauchpaste und Cherrytomaten in einem weiten Topf oder einer Sauteuse aufkochen.<br><br>2. Muscheln garen: Muscheln zugeben, Deckel auflegen und bei starker Hitze ca. 3–5 Minuten rütteln, bis sich alle Muscheln geöffnet haben. Geschlossene Muscheln aussortieren.<br><br>3. Montieren & Anrichten: Topf vom Herd ziehen, kalte Butter und Petersilie einschwenken, mit Salz und Pfeffer abschmecken und sofort heiß anrichten.",
      "en": "1. Start base: Bring mussel broth, chili dip, garlic paste, and halved cherry tomatoes to a boil in a wide pot or sauté pan.<br><br>2. Cook mussels: Add mussels, cover, and shake over high heat for about 3–5 minutes until opened. Discard any that remain closed.<br><br>3. Mount & Plate: Remove from heat, swirl in cold butter and chopped parsley, season with salt and pepper, and serve piping hot."
    }
  },
  {
    "id": "hackmasse",
    "posten": "Saucier",
    "titel": {
      "de": "Hackmasse",
      "en": "Seasoned Ground Meat Mix"
    },
    "z": [
      {
        "m": 2000,
        "e": "gr",
        "n": {
          "de": "Hackfleisch gemischt (Rind/Schwein)",
          "en": "mixed ground meat (beef/pork)"
        }
      },
      {
        "m": 200,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (fein gewürfelt, gedünstet)",
          "en": "onions (finely diced, sweated)"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Eier",
          "en": "eggs"
        }
      },
      {
        "m": 120,
        "e": "gr",
        "n": {
          "de": "Paniermehl / Semmelbrösel",
          "en": "breadcrumbs"
        }
      },
      {
        "m": 1,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Senf",
          "en": "mustard"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "TL",
          "en": "tsp"
        },
        "n": {
          "de": "Paprikapulver edelsüß",
          "en": "sweet paprika powder"
        }
      },
      {
        "m": 32,
        "e": "gr",
        "n": {
          "de": "Salz",
          "en": "salt"
        }
      },
      {
        "m": 6,
        "e": "gr",
        "n": {
          "de": "schwarzer Pfeffer gemahlen",
          "en": "ground black pepper"
        }
      }
    ],
    "a": {
      "de": "1. Zwiebeln vorbereiten: Zwiebeln fein würfeln, in wenig Fett glasig dünsten und vollständig abkühlen lassen.<br><br>2. Masse mengen: Alle Zutaten gründlich verkneten, bis eine bindige, gleichmäßige Masse entsteht.<br><br>3. Garprobe: Eine kleine Testkugel abformen, durchgaren und auf Würzung/Bindung prüfen.",
      "en": "1. Prep onions: Finely dice onions, sweat until translucent in a little fat, and cool completely.<br><br>2. Mix ingredients: Knead everything thoroughly until cohesive and uniform.<br><br>3. Taste test: Form a small test ball, cook through, and check seasoning and texture."
    }
  },
  {
    "id": "hirschgulasch",
    "posten": "Saucier",
    "titel": {
      "de": "Hirschgulasch",
      "en": "Venison Goulash"
    },
    "z": [
      {
        "m": 2500,
        "e": "gr",
        "n": {
          "de": "Hirschfleisch (Schulter/Keule, gewürfelt)",
          "en": "venison (shoulder/leg, cubed)"
        }
      },
      {
        "m": 600,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (grob geschnitten)",
          "en": "onions (roughly chopped)"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Wurzelgemüse (Karotte, Sellerie, Lauch)",
          "en": "root vegetables (carrot, celery, leek)"
        }
      },
      {
        "m": 80,
        "e": "gr",
        "n": {
          "de": "Tomatenmark",
          "en": "tomato paste"
        }
      },
      {
        "m": 400,
        "e": "ml",
        "n": {
          "de": "Rotwein (trocken)",
          "en": "dry red wine"
        }
      },
      {
        "m": 1200,
        "e": "ml",
        "n": {
          "de": "Wild- oder Rinderfond",
          "en": "game or beef stock"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Wacholder, Piment, Lorbeer, Salz, Pfeffer, Wildgewürz",
          "en": "juniper, allspice, bay leaf, salt, pepper, game spice"
        }
      }
    ],
    "a": {
      "de": "1. Anbraten: Fleisch portionsweise kräftig anrösten, herausnehmen. Gemüse und Zwiebeln anrösten, Tomatenmark zugeben und kurz mitrösten.<br><br>2. Ablöschen & Reduzieren: Mehrfach mit Rotwein ablöschen und fast vollständig einkochen lassen.<br><br>3. Schmoren: Fleisch zurückgeben, mit Fond auffüllen, Gewürze zugeben und abgedeckt weich schmoren. Sauce passieren, abschmecken und leicht binden.",
      "en": "1. Sear: Sear venison in batches and set aside. Brown chopped onions and root vegetables, add tomato paste, and roast briefly.<br><br>2. Deglaze & Reduce: Deglaze with red wine in stages and reduce almost completely.<br><br>3. Braise: Return meat, add stock and spices, and braise covered until tender. Strain sauce, season, and lightly thicken."
    }
  },
  {
    "id": "hollandaise",
    "posten": "Saucier",
    "titel": {
      "de": "Hollandaise",
      "en": "Sauce Hollandaise"
    },
    "z": [
      {
        "m": 1000,
        "e": "gr",
        "n": {
          "de": "geklärte Butter (warm)",
          "en": "clarified butter (warm)"
        }
      },
      {
        "m": 12,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Eigelb",
          "en": "egg yolks"
        }
      },
      {
        "m": 80,
        "e": "ml",
        "n": {
          "de": "Weißwein-Reduktion / Wasser",
          "en": "white wine reduction / water"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Zitronensaft",
          "en": "lemon juice"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz, weißer Pfeffer, Cayennepfeffer",
          "en": "salt, white pepper, cayenne"
        }
      }
    ],
    "a": {
      "de": "1. Eigelb schaumig schlagen: Eigelb mit Reduktion/Wasser über dem Wasserbad schaumig-cremig aufschlagen (nicht überhitzen).<br><br>2. Emulgieren: Warme geklärte Butter zunächst tropfenweise, dann im dünnen Strahl unter ständigem Schlagen einarbeiten.<br><br>3. Abschmecken: Mit Zitronensaft, Salz, Pfeffer und Cayenne abschmecken und warmhalten (nicht kochen).",
      "en": "1. Whip yolks: Whisk egg yolks with reduction/water over a bain-marie until creamy and aerated without overheating.<br><br>2. Emulsify: Slowly drizzle in warm clarified butter—starting dropwise, then in a thin stream—while whisking continuously.<br><br>3. Season: Finish with lemon juice, salt, white pepper, and cayenne; keep warm without boiling."
    }
  },
  {
    "id": "holzfaellersteaks",
    "posten": "Saucier",
    "titel": {
      "de": "Holzfällersteaks einlegen",
      "en": "Marinating Lumberjack Steaks"
    },
    "z": [
      {
        "m": 10,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Schweinenackensteaks",
          "en": "pork neck steaks"
        }
      },
      {
        "m": 150,
        "e": "ml",
        "n": {
          "de": "Rapsöl",
          "en": "rapeseed oil"
        }
      },
      {
        "m": 3,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Senf (mittelscharf/grob)",
          "en": "mustard (medium/wholegrain)"
        }
      },
      {
        "m": 200,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (in Ringe oder Streifen)",
          "en": "onions (sliced)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Knoblauch, Kümmel, Paprika, Salz, Pfeffer",
          "en": "garlic, caraway, paprika, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Marinade anrühren: Öl, Senf und Gewürze glatt verrühren.<br><br>2. Einlegen: Steaks mit Zwiebeln schichtweise in einen GN-Behälter legen und mit der Marinade gründlich einreiben.<br><br>3. Durchziehen lassen: Abgedeckt im Kühlhaus mindestens 12–24 Stunden durchziehen lassen.",
      "en": "1. Mix marinade: Whisk oil, mustard, and seasonings until smooth.<br><br>2. Marinate: Layer steaks and onions in a GN pan and coat thoroughly with the marinade.<br><br>3. Rest: Cover and refrigerate for at least 12–24 hours to develop flavor."
    }
  },
  {
    "id": "champignonsauce",
    "posten": "Saucier",
    "titel": {
      "de": "Champignonsauce",
      "en": "Mushroom Cream Sauce"
    },
    "z": [
      {
        "m": 800,
        "e": "gr",
        "n": {
          "de": "Champignons (geputzt, in Scheiben)",
          "en": "mushrooms (cleaned, sliced)"
        }
      },
      {
        "m": 120,
        "e": "gr",
        "n": {
          "de": "Zwiebeln / Schalotten (fein gewürfelt)",
          "en": "onions / shallots (finely diced)"
        }
      },
      {
        "m": 60,
        "e": "gr",
        "n": {
          "de": "Butter",
          "en": "butter"
        }
      },
      {
        "m": 150,
        "e": "ml",
        "n": {
          "de": "Weißwein oder Fond",
          "en": "white wine or stock"
        }
      },
      {
        "m": 600,
        "e": "ml",
        "n": {
          "de": "Sahne / Kochcreme",
          "en": "cream / cooking cream"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Petersilie, Salz, Pfeffer, Muskat, Stärke",
          "en": "parsley, salt, pepper, nutmeg, starch"
        }
      }
    ],
    "a": {
      "de": "1. Pilze & Zwiebeln anbraten: Champignons in heißer Butter kräftig anbraten, Zwiebeln zugeben und glasig dünsten.<br><br>2. Ablöschen & Einkochen: Mit Weißwein/Fond ablöschen und leicht einkochen lassen.<br><br>3. Sahne & Finish: Sahne angießen, sämig einkochen (bei Bedarf leicht binden), Petersilie unterziehen und abschmecken.",
      "en": "1. Sauté mushrooms & onions: Sear sliced mushrooms in hot butter, add diced onions, and cook until translucent.<br><br>2. Deglaze & Reduce: Deglaze with white wine or stock and reduce slightly.<br><br>3. Cream & Finish: Add cream, simmer until velvety (thicken lightly if needed), fold in parsley, and season."
    }
  },
  {
    "id": "chilicheese",
    "posten": "Saucier",
    "titel": {
      "de": "Chili Cheese Sauce",
      "en": "Chili Cheese Sauce"
    },
    "z": [
      {
        "m": 500,
        "e": "gr",
        "n": {
          "de": "Cheddar (gerieben)",
          "en": "cheddar cheese (grated)"
        }
      },
      {
        "m": 400,
        "e": "ml",
        "n": {
          "de": "Milch / Sahne",
          "en": "milk / cream"
        }
      },
      {
        "m": 40,
        "e": "gr",
        "n": {
          "de": "Butter",
          "en": "butter"
        }
      },
      {
        "m": 40,
        "e": "gr",
        "n": {
          "de": "Mehl",
          "en": "flour"
        }
      },
      {
        "m": 60,
        "e": "gr",
        "n": {
          "de": "Jalapeños (fein gehackt)",
          "en": "jalapeños (finely chopped)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Chilipulver, Kreuzkümmel, Salz, Pfeffer",
          "en": "chili powder, cumin, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Mehlschwitze: Butter schmelzen, Mehl einrühren und kurz anschwitzen.<br><br>2. Käsesauce ziehen: Unter Rühren mit Milch/Sahne auffüllen, aufkochen und glatt rühren.<br><br>3. Käse & Chili: Cheddar schrittweise bei milder Hitze schmelzen lassen, Jalapeños und Gewürze unterheben und abschmecken.",
      "en": "1. Make roux: Melt butter, stir in flour, and cook briefly.<br><br>2. Build sauce: Whisk in milk/cream gradually, bring to a boil, and simmer until smooth.<br><br>3. Melt cheese & add chili: Melt grated cheddar gently over low heat, stir in chopped jalapeños and spices, and season."
    }
  },
  {
    "id": "chilidip",
    "posten": "Saucier",
    "titel": {
      "de": "Chilidip",
      "en": "Chili Dip"
    },
    "z": [
      {
        "m": 400,
        "e": "gr",
        "n": {
          "de": "Tomatenfruchtfleisch / Passata",
          "en": "crushed tomatoes / passata"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Schmand / Crème fraîche",
          "en": "sour cream / crème fraîche"
        }
      },
      {
        "m": 40,
        "e": "gr",
        "n": {
          "de": "Chilischoten / Jalapeños (fein gehackt)",
          "en": "chilies / jalapeños (finely chopped)"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Knoblauchzehen (gerieben)",
          "en": "garlic cloves (grated)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz, Zucker, Limettensaft, Koriander/Petersilie",
          "en": "salt, sugar, lime juice, cilantro/parsley"
        }
      }
    ],
    "a": {
      "de": "1. Basis mischen: Tomatenbasis, Schmand, Chili und Knoblauch verrühren.<br><br>2. Abschmecken: Mit Salz, Zucker, Limettensaft und gehackten Kräutern abrunden und durchziehen lassen.",
      "en": "1. Combine ingredients: Mix tomato base, crème fraîche, chopped chili, and grated garlic.<br><br>2. Season: Balance with salt, sugar, lime juice, and herbs, then let rest."
    }
  },
  {
    "id": "currysauce",
    "posten": "Saucier",
    "titel": {
      "de": "Currysauce",
      "en": "Curry Sauce"
    },
    "z": [
      {
        "m": 800,
        "e": "gr",
        "n": {
          "de": "Tomaten / Passata",
          "en": "tomatoes / passata"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (fein gewürfelt)",
          "en": "onions (finely diced)"
        }
      },
      {
        "m": 30,
        "e": "gr",
        "n": {
          "de": "Currypulver",
          "en": "curry powder"
        }
      },
      {
        "m": 150,
        "e": "ml",
        "n": {
          "de": "Cola / Apfelsaft / Fond",
          "en": "cola / apple juice / stock"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Öl, Tomatenmark, Salz, Pfeffer, Essig, Zucker",
          "en": "oil, tomato paste, salt, pepper, vinegar, sugar"
        }
      }
    ],
    "a": {
      "de": "1. Anrösten: Zwiebeln und Currypulver in Öl anrösten (nicht verbrennen lassen), Tomatenmark kurz mitrösten.<br><br>2. Kochen & Pürieren: Tomaten und Flüssigkeit zugeben, ca. 20 Minuten sanft köcheln lassen und fein pürieren.<br><br>3. Abschmecken: Mit Salz, Pfeffer, Essig und Zucker harmonisch abschmecken.",
      "en": "1. Toast spices: Sauté diced onions and curry powder in oil without burning, then add tomato paste briefly.<br><br>2. Simmer & Blend: Add tomatoes and liquid, simmer gently for ~20 minutes, and blend smooth.<br><br>3. Season: Balance with salt, pepper, vinegar, and sugar."
    }
  },
  {
    "id": "gruenkohl",
    "posten": "Saucier",
    "titel": {
      "de": "Grünkohl",
      "en": "Braised Kale"
    },
    "z": [
      {
        "m": 2000,
        "e": "gr",
        "n": {
          "de": "Grünkohl (geputzt, geschnitten/blanchiert)",
          "en": "kale (cleaned, chopped/blanched)"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (gewürfelt)",
          "en": "onions (diced)"
        }
      },
      {
        "m": 200,
        "e": "gr",
        "n": {
          "de": "durchwachsener Speck / Rauchfleisch",
          "en": "streaky bacon / smoked pork"
        }
      },
      {
        "m": 80,
        "e": "gr",
        "n": {
          "de": "Schmalz oder Butterschmalz",
          "en": "lard or clarified butter"
        }
      },
      {
        "m": 500,
        "e": "ml",
        "n": {
          "de": "Brühe / Fond",
          "en": "broth / stock"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Senf, Haferflocken/Schmelzflocken, Salz, Pfeffer",
          "en": "mustard, rolled oats, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Anschwitzen: Speck und Zwiebeln in Schmalz anbraten.<br><br>2. Schmoren: Grünkohl und Brühe zugeben und abgedeckt weich schmoren lassen.<br><br>3. Binden & Abschmecken: Mit Senf, ggf. Schmelzflocken leicht binden und mit Salz sowie Pfeffer abschmecken.",
      "en": "1. Sweat base: Render bacon and sauté diced onions in lard.<br><br>2. Braise: Add kale and stock, cover, and braise until tender.<br><br>3. Thicken & Season: Stir in mustard and oats if needed for body, then season with salt and pepper."
    }
  },
  {
    "id": "rindergulasch",
    "posten": "Saucier",
    "titel": {
      "de": "Rindergulasch",
      "en": "Beef Goulash"
    },
    "z": [
      {
        "m": 2500,
        "e": "gr",
        "n": {
          "de": "Rindergulasch (Wade/Schulter, gewürfelt)",
          "en": "beef chuck/shin (cubed)"
        }
      },
      {
        "m": 750,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (gewürfelt)",
          "en": "onions (diced)"
        }
      },
      {
        "m": 80,
        "e": "gr",
        "n": {
          "de": "Tomatenmark",
          "en": "tomato paste"
        }
      },
      {
        "m": 300,
        "e": "ml",
        "n": {
          "de": "Rotwein / Dunkelbier",
          "en": "red wine / dark beer"
        }
      },
      {
        "m": 1200,
        "e": "ml",
        "n": {
          "de": "Rinderfond",
          "en": "beef stock"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Paprika edelsüß, Kümmel, Knoblauch, Majoran, Salz, Pfeffer",
          "en": "sweet paprika, caraway, garlic, marjoram, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Anbraten: Rindfleisch portionsweise kräftig anbraten und herausnehmen.<br><br>2. Zwiebeln & Tomatenmark: Zwiebeln anrösten, Tomatenmark und Paprika kurz mitrösten, mit Rotwein/Bier ablöschen und einkochen.<br><br>3. Schmoren: Fleisch und Fond zugeben, weich schmoren und Sauce abschmecken.",
      "en": "1. Sear beef: Brown cubed beef in batches and set aside.<br><br>2. Onions & Paste: Sauté onions, add tomato paste and paprika briefly, deglaze with wine/beer, and reduce.<br><br>3. Braise: Return beef, add stock and seasonings, braise until tender, and adjust seasoning."
    }
  },
  {
    "id": "sauerbratenmarinade",
    "posten": "Saucier",
    "titel": {
      "de": "Sauerbratenmarinade",
      "en": "Sauerbraten Marinade"
    },
    "z": [
      {
        "m": 1000,
        "e": "ml",
        "n": {
          "de": "Rotwein (trocken)",
          "en": "dry red wine"
        }
      },
      {
        "m": 500,
        "e": "ml",
        "n": {
          "de": "Rotweinessig / Weinessig",
          "en": "red wine vinegar"
        }
      },
      {
        "m": 500,
        "e": "ml",
        "n": {
          "de": "Wasser / Rinderfond",
          "en": "water / beef stock"
        }
      },
      {
        "m": 400,
        "e": "gr",
        "n": {
          "de": "Suppengemüse (Karotte, Sellerie, Lauch, Zwiebel)",
          "en": "soup vegetables (carrot, celery, leek, onion)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Lorbeerblätter, Wacholderbeeren, Nelken, Pfefferkörner, Salz",
          "en": "bay leaves, juniper berries, cloves, peppercorns, salt"
        }
      }
    ],
    "a": {
      "de": "1. Aufkochen: Flüssigkeiten, Gemüse und Gewürze einmal aufkochen lassen.<br><br>2. Abkühlen: Marinade vollständig auskühlen lassen.<br><br>3. Einlegen: Fleisch damit bedecken und gekühlt ziehen lassen.",
      "en": "1. Boil: Bring liquids, chopped vegetables, and spices to a boil.<br><br>2. Cool: Cool the marinade completely.<br><br>3. Marinate: Submerge the meat and chill."
    }
  },
  {
    "id": "spareribsmarinade",
    "posten": "Saucier",
    "titel": {
      "de": "Spareribs - Marinade",
      "en": "Spareribs Marinade"
    },
    "z": [
      {
        "m": 400,
        "e": "gr",
        "n": {
          "de": "Ketchup / BBQ-Basis",
          "en": "ketchup / BBQ base"
        }
      },
      {
        "m": 100,
        "e": "gr",
        "n": {
          "de": "Honig oder brauner Zucker",
          "en": "honey or brown sugar"
        }
      },
      {
        "m": 60,
        "e": "ml",
        "n": {
          "de": "Sojasauce",
          "en": "soy sauce"
        }
      },
      {
        "m": 40,
        "e": "ml",
        "n": {
          "de": "Apfelessig / Worcestershire Sauce",
          "en": "apple cider vinegar / Worcestershire sauce"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Knoblauch, Rauchpaprika, Chili, Salz, Pfeffer",
          "en": "garlic, smoked paprika, chili, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Verrühren: Alle Zutaten zu einer glatten Glasur/Marinade verrühren.<br><br>2. Bestreichen: Rippchen rundum einstreichen und durchziehen lassen; beim Garen ggf. nachpinseln.",
      "en": "1. Mix: Stir all ingredients into a smooth glaze/marinade.<br><br>2. Coat: Brush ribs all over, let marinate, and baste as needed during cooking."
    }
  },
  {
    "id": "muschelsud",
    "posten": "Saucier",
    "titel": {
      "de": "Muschelsud Basis",
      "en": "Mussel Broth Base"
    },
    "z": [
      {
        "m": 1500,
        "e": "ml",
        "n": {
          "de": "Weißwein (trocken) / Fischfond",
          "en": "dry white wine / fish stock"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Lauch & Zwiebeln (in Streifen)",
          "en": "leek & onions (sliced)"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Sellerie & Karotte (fein gewürfelt)",
          "en": "celery & carrot (finely diced)"
        }
      },
      {
        "m": 60,
        "e": "gr",
        "n": {
          "de": "Butter",
          "en": "butter"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Lorbeer, Thymian, Pfefferkörner, Salz",
          "en": "bay leaf, thyme, peppercorns, salt"
        }
      }
    ],
    "a": {
      "de": "1. Anschwitzen: Gemüse in Butter glasig dünsten.<br><br>2. Kochen & Passieren: Mit Weißwein/Fond auffüllen, Gewürze zugeben, ca. 15–20 Minuten ziehen lassen und fein abseihen.",
      "en": "1. Sweat vegetables: Sweat sliced/diced aromatics in butter until translucent.<br><br>2. Simmer & Strain: Add white wine/stock and seasonings, simmer gently for 15–20 minutes, and strain finely."
    }
  },
  {
    "id": "haehnchengeschnetzeltes-50-pax",
    "posten": "Saucier",
    "titel": {
      "de": "BPA Hähnchengeschnetzeltes 50 Pax",
      "en": "Banquet Chicken Strips 50 Pax"
    },
    "z": [
      {
        "m": 7500,
        "e": "gr",
        "n": {
          "de": "Hähnchenbrustfilet (in Streifen)",
          "en": "chicken breast (in strips)"
        }
      },
      {
        "m": 1200,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (in Streifen)",
          "en": "onions (sliced)"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Tomatenmark",
          "en": "tomato paste"
        }
      },
      {
        "m": 500,
        "e": "ml",
        "n": {
          "de": "Rotwein",
          "en": "red wine"
        }
      },
      {
        "m": 6000,
        "e": "ml",
        "n": {
          "de": "Wasser / Geflügelfond",
          "en": "water / poultry stock"
        }
      },
      {
        "m": 1000,
        "e": "ml",
        "n": {
          "de": "Sahne",
          "en": "cream"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Öl, Brathendlgewürz, Lorbeer, Piment, Zitronensaft, Knoblauchöl, Salz, Pfeffer, Stärke",
          "en": "oil, roast chicken seasoning, bay leaf, allspice, lemon juice, garlic oil, salt, pepper, starch"
        }
      }
    ],
    "a": {
      "de": "1. Anbraten: Den großen Bratentopf stark erhitzen. Hähnchenstreifen portionsweise mit etwas Öl und Brathendlgewürz anbraten (nicht zu viel Fleisch auf einmal, damit es nicht saftet). Fleisch herausnehmen und beiseitestellen.<br><br>2. Basis: Flamme ausstellen, Zwiebelstreifen zugeben und mit Gewürz würzen. Ca. 5 Minuten warten, bis sich der Satz löst.<br><br>3. Rösten: Flamme wieder anstellen und Zwiebeln glasig anschwitzen. Tomatenmark zugeben und anrösten. 2–3-mal mit Rotwein ablöschen, Boden abkratzen und einkochen lassen, bis eine kräftige Farbe entsteht.<br><br>4. Saucenbasis: Mit ca. 6 Liter Wasser auffüllen. Lorbeerblätter, Piment, Zitronensaft und Knoblauchöl zugeben. Kräftig aufkochen.<br><br>5. Finish: Sauce mit Stärke gut abbinden. Vom Herd nehmen und Sahne einrühren. Abschmecken.<br><br>6. Service: Sauce in zwei 1/1 GN-Behälter füllen und Fleisch zugeben. Kurz vor dem Servieren abgedeckt im Ofen regenerieren.<br><br>Lagerhinweis: Erst nach vollständigem Auskühlen luftdicht verschließen.",
      "en": "1. Searing: Heat the large braising pot strongly. Sear the chicken strips in batches with a little oil and roast chicken seasoning. Ensure not too much meat is in the pot at once to prevent watering. Remove meat and set aside.<br><br>2. Base: Turn off the flame, add the onion strips and season with spice. Wait approx. 5 minutes for the sediment to loosen.<br><br>3. Roasting: Turn the flame back on and sauté the onions until translucent. Add tomato paste and roast. Deglaze 2-3 times with red wine, scrape the bottom, and reduce until a strong color develops.<br><br>4. Sauce base: Top up with approx. 6 liters of water. Add bay leaves, allspice, lemon juice, and garlic oil. Bring to a vigorous boil.<br><br>5. Finish: Thicken the sauce well with starch. Remove from heat and stir in the cream. Season to taste.<br><br>6. Service: Pour the sauce into two 1/1 GN containers and add the meat. Regenerate covered in the oven shortly before serving.<br><br>Storage note: Seal airtight only after cooling completely."
    }
  },
  {
    "id": "creme_brulee",
    "posten": "Pâtissier",
    "titel": {
      "de": "Crème Brûlée",
      "en": "Crème Brûlée"
    },
    "z": [
      {
        "m": 1000,
        "e": "gr",
        "n": {
          "de": "Sahne (30%)",
          "en": "heavy cream (30%)"
        }
      },
      {
        "m": 90,
        "e": "gr",
        "n": {
          "de": "Raffinade Zucker",
          "en": "refined sugar"
        }
      },
      {
        "m": 90,
        "e": "gr",
        "n": {
          "de": "Vanillezucker",
          "en": "vanilla sugar"
        }
      },
      {
        "m": 15,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Eigelb",
          "en": "egg yolks"
        }
      },
      {
        "m": 1,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Vanilleschote",
          "en": "vanilla bean"
        }
      },
      {
        "m": 1,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Orange (Schale)",
          "en": "orange (zest)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Muskat",
          "en": "nutmeg"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz",
          "en": "salt"
        }
      }
    ],
    "a": {
      "de": "1. Infusion & Kochen: Sahne, Zucker, Orangenschale, Muskat, Salz sowie Mark und Schote der Vanille aufkochen. Kurz abkühlen lassen und durch ein Haarsieb in einen Messbecher passieren. Schote abwaschen und für neuen Vanillezucker nutzen.<br><br>2. Legieren & Entschäumen: Eigelbe im großen Messbecher vorlegen. Warme Sahne mit einem feinen Schneebesen hurtig unterrühren, um Stocken zu vermeiden. Schaum mit dem Bunsenbrenner vorsichtig wegbrennen.<br><br>3. Garen im iCombi Pro: Schälchen in 1/1 GN (4 cm hoch) füllen und final abflämmen. Im Ofen (mittlere Ebene) eine Fingerbreite Wasser angießen. Bei Hitze 96°C/100% Feuchtigkeit für 45 Min. garen.<br><br>4. Finish & Kontrolle: Tür sachte schließen (Schwappgefahr!). Nach Ablauf durch Ruckeln prüfen: Die Creme muss gestockt sein. Wassereintritt ruiniert die Creme. Falls nur zu weich, 5 Min. nachstellen.",
      "en": "1. Infusion & Boiling: Boil cream, sugar, orange zest, nutmeg, salt, and vanilla seeds/pod. Let cool briefly and strain through a fine mesh sieve into a measuring cup. Wash the pod and reuse it for vanilla sugar.<br><br>2. Binding & Defoaming: Place egg yolks in a large measuring cup. Rapidly whisk in the warm cream to prevent curdling. Carefully burn off any foam with a blowtorch.<br><br>3. Cooking in iCombi Pro: Fill ramekins in a 1/1 GN tray (4 cm high) and flame one last time. Pour a finger's width of water into the tray in the oven (middle rack). Cook at 96°C/100% humidity for 45 min.<br><br>4. Finish & Quality Control: Close the door gently (risk of splashing!). After the timer, check by jiggling: the cream must be set. Any water entering will ruin it. If it is too soft, add 5 min."
    }
  },
  {
    "id": "nougat_creme_brulee",
    "posten": "Pâtissier",
    "titel": {
      "de": "Nougat Crème Brûlée",
      "en": "Nougat Crème Brûlée"
    },
    "z": [
      {
        "m": 1000,
        "e": "gr",
        "n": {
          "de": "Sahne (30% Fett)",
          "en": "heavy cream (30% fat)"
        }
      },
      {
        "m": 300,
        "e": "gr",
        "n": {
          "de": "Nougat",
          "en": "nougat"
        }
      },
      {
        "m": 13,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Eigelb",
          "en": "egg yolks"
        }
      }
    ],
    "a": {
      "de": "1. Basis herstellen: Sahne und Nougat unter gelegentlichem Rühren erwärmen, bis der Nougat vollständig aufgelöst ist.<br><br>2. Legieren: Die Sahne-Nougat-Mischung auf circa 50 Grad abkühlen lassen. Das Eigelb auffangen und die warme Mischung unter ständigem Rühren langsam zum Eigelb geben.<br><br>3. Ruhen & Abfüllen: Die fertige Masse kurz ruhen lassen, damit Luftbläschen aufsteigen können. Anschließend in Förmchen füllen.<br><br>4. Backen: Im Ofen bei trockener Hitze bei 94 Grad für eine Stunde und fünf Minuten backen.",
      "en": "1. Preparing base: Warm cream and nougat while stirring occasionally until the nougat is completely dissolved.<br><br>2. Binding: Let the cream-nougat mixture cool to approx. 50 degrees. Collect the egg yolks and slowly add the warm mixture to the yolks while stirring constantly.<br><br>3. Resting & Filling: Let the mixture rest briefly to allow air bubbles to rise. Then fill into ramekins.<br><br>4. Baking: Bake in the oven at dry heat at 94 degrees for one hour and five minutes."
    }
  },
  {
    "id": "souffle",
    "posten": "Pâtissier",
    "titel": {
      "de": "Soufflé",
      "en": "Soufflé"
    },
    "z": [
      {
        "m": 10,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Eier",
          "en": "eggs"
        }
      },
      {
        "m": 300,
        "e": "gr",
        "n": {
          "de": "Kuvertüre",
          "en": "couverture chocolate"
        }
      },
      {
        "m": 100,
        "e": "gr",
        "n": {
          "de": "Mehl",
          "en": "flour"
        }
      },
      {
        "m": 240,
        "e": "gr",
        "n": {
          "de": "Zucker",
          "en": "sugar"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "weiche Butter (für die Tassen)",
          "en": "soft butter (for ramekins)"
        }
      }
    ],
    "a": {
      "de": "1. Eier trennen & Basis herstellen: Die Eier trennen. Eigelb und Zucker schaumig schlagen. Anschließend weiche Butter zugeben und unterrühren.<br><br>2. Schokolade & Mehl: Die Kuvertüre schmelzen, zur Eigelbmasse geben und gleichmäßig vermengen. Danach das Mehl unterrühren, bis die Masse glatt ist.<br><br>3. Eischnee unterheben: Das Eiweiß steif schlagen und vorsichtig unter die Schokoladenmasse heben.<br><br>4. Vorbereiten & Abfüllen: Tassen großzügig mit Butter einfetten. Die Masse bis zur Hälfte in die Tassen füllen und diese mit Klarsichtfolie abdecken.<br><br>5. Backen: Den Ofen vorheizen. Die Soufflés bei 200 Grad Hitze für 8 Minuten backen.",
      "en": "1. Separating eggs & base: Separate the eggs. Whisk yolks and sugar until frothy. Then add soft butter and mix in.<br><br>2. Chocolate & Flour: Melt the couverture, add it to the yolk mixture, and mix evenly. Then stir in the flour until smooth.<br><br>3. Folding egg whites: Beat egg whites until stiff and carefully fold into the chocolate mixture.<br><br>4. Prep & Filling: Generously grease ramekins/cups with butter. Fill halfway and cover with plastic wrap.<br><br>5. Baking: Preheat the oven. Bake the soufflés at 200 degrees for 8 minutes."
    }
  },
  {
    "id": "zimtaepfel",
    "posten": "Pâtissier",
    "titel": {
      "de": "Zimtäpfel",
      "en": "Cinnamon Apples"
    },
    "z": [
      {
        "m": 1500,
        "e": "gr",
        "n": {
          "de": "Äpfel (geschält, entkernt, in Spalten/Würfel)",
          "en": "apples (peeled, cored, wedged/diced)"
        }
      },
      {
        "m": 60,
        "e": "gr",
        "n": {
          "de": "Butter",
          "en": "butter"
        }
      },
      {
        "m": 80,
        "e": "gr",
        "n": {
          "de": "Zucker / brauner Zucker",
          "en": "sugar / brown sugar"
        }
      },
      {
        "m": 150,
        "e": "ml",
        "n": {
          "de": "Apfelsaft",
          "en": "apple juice"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Zimt, Zitronensaft",
          "en": "cinnamon, lemon juice"
        }
      }
    ],
    "a": {
      "de": "1. Karamellisieren: Butter und Zucker in einer Pfanne schmelzen, Apfelstücke zugeben und kurz anbraten.<br><br>2. Dünsten: Mit Apfelsaft und einem Spritzer Zitronensaft ablöschen, Zimt zugeben und bissfest dünsten.",
      "en": "1. Caramelize: Melt butter and sugar in a pan, add apple pieces, and sear briefly.<br><br>2. Simmer: Deglaze with apple juice and a splash of lemon juice, add cinnamon, and cook until tender yet intact."
    }
  },
  {
    "id": "gebackenes_eis",
    "posten": "Pâtissier",
    "titel": {
      "de": "Gebackenes Eis",
      "en": "Baked / Fried Ice Cream"
    },
    "z": [
      {
        "m": 10,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Eiskugeln (tiefgefroren, formstabil)",
          "en": "ice cream scoops (deep-frozen, firm)"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Mehl",
          "en": "flour"
        }
      },
      {
        "m": 3,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Eier (verquirlt)",
          "en": "eggs (beaten)"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Paniermehl / Cornflakes (zerbröselt)",
          "en": "breadcrumbs / crushed cornflakes"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Frittierfett (180–190°C)",
          "en": "frying oil (180–190°C)"
        }
      }
    ],
    "a": {
      "de": "1. Panieren & Tiefkühlen: Eiskugeln zügig in Mehl, Ei und Bröseln panieren und im Tiefkühler durchfrieren lassen (ggf. doppelt panieren).<br><br>2. Ausbacken: In heißem Fett (180–190°C) in wenigen Sekunden goldbraun ausbacken und sofort servieren.",
      "en": "1. Bread & Freeze: Quickly coat frozen scoops in flour, egg, and crumbs (double-coat if needed) and freeze solid.<br><br>2. Fry: Fry in hot oil (180–190°C) for just a few seconds until golden and serve immediately."
    }
  },
  {
    "id": "apfel_balsamico_dressing",
    "posten": "Garde Manger",
    "titel": {
      "de": "Apfel Balsamico Dressing",
      "en": "Apple Balsamic Dressing"
    },
    "z": [
      {
        "m": 300,
        "e": "ml",
        "n": {
          "de": "Raps- oder Olivenöl",
          "en": "rapeseed or olive oil"
        }
      },
      {
        "m": 120,
        "e": "ml",
        "n": {
          "de": "Aceto Balsamico",
          "en": "balsamic vinegar"
        }
      },
      {
        "m": 150,
        "e": "ml",
        "n": {
          "de": "Apfelsaft / Apfelessig",
          "en": "apple juice / apple cider vinegar"
        }
      },
      {
        "m": 40,
        "e": "gr",
        "n": {
          "de": "Senf / Honig",
          "en": "mustard / honey"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz, Pfeffer, fein gewürfelte Zwiebel",
          "en": "salt, pepper, finely diced onion"
        }
      }
    ],
    "a": {
      "de": "1. Emulgieren: Essig, Apfelsaft, Senf/Honig und Gewürze verrühren, Öl einarbeiten bis eine sämige Emulsion entsteht.<br><br>2. Abschmecken: Mit Salz und Pfeffer abrunden.",
      "en": "1. Emulsify: Whisk vinegar, apple juice, mustard/honey, and seasonings, then whisk in oil until emulsified.<br><br>2. Season: Finish with salt and pepper."
    }
  },
  {
    "id": "basilikum_pesto",
    "posten": "Garde Manger",
    "titel": {
      "de": "Basilikum Pesto",
      "en": "Basil Pesto"
    },
    "z": [
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "frische Basilikumblätter",
          "en": "fresh basil leaves"
        }
      },
      {
        "m": 80,
        "e": "gr",
        "n": {
          "de": "Pinienkerne / Sonnenblumenkerne (geröstet)",
          "en": "pine nuts / sunflower seeds (toasted)"
        }
      },
      {
        "m": 100,
        "e": "gr",
        "n": {
          "de": "Hartkäse (Parmesan/Grana, gerieben)",
          "en": "hard cheese (Parmesan/Grana, grated)"
        }
      },
      {
        "m": 250,
        "e": "ml",
        "n": {
          "de": "Olivenöl",
          "en": "olive oil"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Knoblauchzehen",
          "en": "garlic cloves"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz, Pfeffer, Zitronensaft",
          "en": "salt, pepper, lemon juice"
        }
      }
    ],
    "a": {
      "de": "1. Mixen: Basilikum, Nüsse, Knoblauch und Käse mit Olivenöl mixen, bis die gewünschte Struktur erreicht ist.<br><br>2. Abschmecken: Mit Salz, Pfeffer und etwas Zitronensaft abschmecken und mit Öl abgedeckt kühlen.",
      "en": "1. Blend: Blend basil, nuts, garlic, and grated cheese with olive oil to desired consistency.<br><br>2. Season: Season with salt, pepper, and a touch of lemon juice; chill covered with oil."
    }
  },
  {
    "id": "bbq_dip",
    "posten": "Garde Manger",
    "titel": {
      "de": "BBQ Dip",
      "en": "BBQ Dip"
    },
    "z": [
      {
        "m": 500,
        "e": "gr",
        "n": {
          "de": "BBQ-Sauce / Ketchup-Basis",
          "en": "BBQ sauce / ketchup base"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Mayonnaise / Schmand",
          "en": "mayonnaise / sour cream"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Worcestershire Sauce / Honig",
          "en": "Worcestershire sauce / honey"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Rauchpaprika, Zwiebelgranulat, Salz, Pfeffer",
          "en": "smoked paprika, onion powder, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Verrühren: Alle Zutaten glatt verrühren.<br><br>2. Abschmecken: Würze nach Bedarf anpassen und kalt stellen.",
      "en": "1. Mix: Stir all ingredients until smooth.<br><br>2. Season: Adjust seasoning to taste and chill."
    }
  },
  {
    "id": "bruschetta",
    "posten": "Garde Manger",
    "titel": {
      "de": "Bruschetta",
      "en": "Bruschetta Topping"
    },
    "z": [
      {
        "m": 800,
        "e": "gr",
        "n": {
          "de": "reife Tomaten (entkernt, fein gewürfelt)",
          "en": "ripe tomatoes (seeded, finely diced)"
        }
      },
      {
        "m": 80,
        "e": "gr",
        "n": {
          "de": "rote Zwiebeln (fein gewürfelt)",
          "en": "red onions (finely diced)"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Knoblauchzehen (fein gehackt/gerieben)",
          "en": "garlic cloves (finely minced/grated)"
        }
      },
      {
        "m": 60,
        "e": "ml",
        "n": {
          "de": "natives Olivenöl extra",
          "en": "extra virgin olive oil"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Basilikum (Streifen), Salz, Pfeffer, Balsamico",
          "en": "basil (chiffonade), salt, pepper, balsamic"
        }
      }
    ],
    "a": {
      "de": "1. Mischen: Tomatenwürfel, Zwiebeln, Knoblauch, Olivenöl und Basilikum vorsichtig vermengen.<br><br>2. Abschmecken: Kurz vor dem Anrichten mit Salz, Pfeffer und ggf. einem Spritzer Balsamico abschmecken.",
      "en": "1. Combine: Gently toss diced tomatoes, red onion, garlic, olive oil, and basil.<br><br>2. Season: Season with salt, pepper, and a splash of balsamic just before serving."
    }
  },
  {
    "id": "burgersauce",
    "posten": "Garde Manger",
    "titel": {
      "de": "Burgersauce",
      "en": "Burger Sauce"
    },
    "z": [
      {
        "m": 650,
        "e": "gr",
        "n": {
          "de": "Mayonnaise",
          "en": "mayonnaise"
        }
      },
      {
        "m": 1,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Tabasco",
          "en": "Tabasco"
        }
      },
      {
        "m": 4,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Worcestershire Sauce",
          "en": "Worcestershire sauce"
        }
      },
      {
        "m": 0.25,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Weiße Zwiebel",
          "en": "white onion"
        }
      },
      {
        "m": 1.5,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Gewürzgurke",
          "en": "gherkin"
        }
      },
      {
        "m": 350,
        "e": "gr",
        "n": {
          "de": "Ketchup",
          "en": "ketchup"
        }
      },
      {
        "m": 200,
        "e": "ml",
        "n": {
          "de": "Milch 3,5%",
          "en": "milk (3.5% fat)"
        }
      },
      {
        "m": 25,
        "e": "ml",
        "n": {
          "de": "Heller Balsamicoessig",
          "en": "white balsamic vinegar"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz",
          "en": "salt"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Pfeffer",
          "en": "pepper"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Zucker",
          "en": "sugar"
        }
      }
    ],
    "a": {
      "de": "1. Vorbereitung: Die weiße Zwiebel und die Gewürzgurken in grobe Stücke schneiden, damit der Stabmixer sie besser greifen kann.<br><br>2. Mixen & Pürieren: Sämtliche Zutaten - also die Mayonnaise, den Ketchup, die Milch, den Essig, die Saucen sowie die Zwiebel- und Gurkenstücke - zusammen in einen ausreichend großen Messbecher oder Topf geben.<br><br>3. Homogenisieren: Alles mit dem Stabmixer auf höchster Stufe fein und homogen pürieren, bis keine Stückchen mehr vorhanden sind und eine glatte Creme entsteht.<br><br>4. Finish: Das Dressing final mit Salz, Pfeffer und Zucker abschmecken.",
      "en": "1. Prep: Cut the white onion and gherkins into coarse pieces so the immersion blender can catch them easily.<br><br>2. Mixing & Blending: Combine all ingredients—mayonnaise, ketchup, milk, vinegar, sauces, onion, and gherkin pieces—in a large measuring cup or pot.<br><br>3. Homogenizing: Blend on high speed with an immersion blender until smooth and creamy with no remaining chunks.<br><br>4. Finish: Season the dressing to taste with salt, pepper, and sugar."
    }
  },
  {
    "id": "hausfrauensauce",
    "posten": "Garde Manger",
    "titel": {
      "de": "Hausfrauensauce",
      "en": "Hausfrauen Sauce (Housewife Style)"
    },
    "z": [
      {
        "m": 1000,
        "e": "ml",
        "n": {
          "de": "Sahne (30%)",
          "en": "heavy cream (30%)"
        }
      },
      {
        "m": 1.5,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Meerrettich",
          "en": "horseradish"
        }
      },
      {
        "m": 180,
        "e": "ml",
        "n": {
          "de": "Zitronensaft",
          "en": "lemon juice"
        }
      },
      {
        "m": 400,
        "e": "gr",
        "n": {
          "de": "Mayonnaise",
          "en": "mayonnaise"
        }
      },
      {
        "m": 400,
        "e": "gr",
        "n": {
          "de": "Weiße Zwiebeln",
          "en": "white onions"
        }
      },
      {
        "m": 300,
        "e": "gr",
        "n": {
          "de": "Gewürzgurke",
          "en": "gherkins"
        }
      },
      {
        "m": 300,
        "e": "gr",
        "n": {
          "de": "Apfel",
          "en": "apple"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz",
          "en": "salt"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Pfeffer",
          "en": "pepper"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Zucker",
          "en": "sugar"
        }
      }
    ],
    "a": {
      "de": "1. Vorbereitung Einlage: Äpfel vierteln und in feine Scheiben schneiden. Sofort mit dem Zitronensaft übergießen, um Oxidation zu vermeiden. Zwiebeln in feine Streifen schneiden. Gewürzgurken längs halbieren und in feine Scheiben schneiden.<br><br>2. Saucen-Basis: In einer großen Schale die Sahne, die Mayonnaise und den Meerrettich zu einer homogenen Masse glatt rühren.<br><br>3. Vermengen: Die vorbereiteten Apfelscheiben (inkl. Zitronensaft), die Zwiebelstreifen und die Gurkenscheiben zur Saucen-Basis geben und alles vorsichtig unterheben.<br><br>4. Abschmecken: Mit Salz, Pfeffer und Zucker kräftig abschmecken. Direkt kalt stellen.",
      "en": "1. Preparing garnish: Quarter the apples and cut into fine slices. Immediately douse with lemon juice to prevent browning. Slice onions into fine strips. Halve gherkins lengthwise and cut into fine slices.<br><br>2. Sauce Base: In a large bowl, whisk together cream, mayonnaise, and horseradish until smooth.<br><br>3. Combining: Add the prepared apple slices (including lemon juice), onion strips, and gherkin slices to the base and fold in gently.<br><br>4. Seasoning: Season vigorously with salt, pepper, and sugar. Chill immediately."
    }
  },
  {
    "id": "caesar_dressing",
    "posten": "Garde Manger",
    "titel": {
      "de": "Caesar Dressing",
      "en": "Caesar Dressing"
    },
    "z": [
      {
        "m": 750,
        "e": "gr",
        "n": {
          "de": "Mayonnaise",
          "en": "mayonnaise"
        }
      },
      {
        "m": 500,
        "e": "ml",
        "n": {
          "de": "Milch",
          "en": "milk"
        }
      },
      {
        "m": 10,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Sardellen",
          "en": "anchovies"
        }
      },
      {
        "m": 50,
        "e": "gr",
        "n": {
          "de": "Kapern",
          "en": "capers"
        }
      },
      {
        "m": 5,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Knoblauchzehen",
          "en": "garlic cloves"
        }
      },
      {
        "m": 50,
        "e": "ml",
        "n": {
          "de": "Worcestershire Sauce",
          "en": "Worcestershire sauce"
        }
      },
      {
        "m": 130,
        "e": "gr",
        "n": {
          "de": "Grana Padano",
          "en": "Grana Padano"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz",
          "en": "salt"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Grober Pfeffer",
          "en": "coarse pepper"
        }
      }
    ],
    "a": {
      "de": "1. Aromatisieren: Den Knoblauch im Ganzen in etwas Öl goldgelb anrösten, um die bittere Schärfe zu nehmen und ein röstiges Aroma zu erzeugen.<br><br>2. Mixur: Den gerösteten Knoblauch zusammen mit Sardellenfilets, Kapern, Milch, fein geriebenem Grana Padano und einem Spritzer Worcestershire Sauce in einen Messbecher geben.<br><br>3. Emulgieren: Die Mayonnaise in die Basis geben, alles mit einem Stabmixer vermischen (homogenisieren), bis eine glatte, cremige Konsistenz erreicht ist.<br><br>4. Abschmecken: Final mit Salz, Pfeffer und ggf. einem Spritzer Zitronensaft für die nötige Frische abrunden.",
      "en": "1. Flavoring: Toast whole garlic cloves in a bit of oil until golden to mellow the bitterness and add roasted aroma.<br><br>2. Mixture: Place roasted garlic, anchovy fillets, capers, milk, finely grated Grana Padano, and a splash of Worcestershire sauce in a measuring cup.<br><br>3. Emulsifying: Add mayonnaise and blend with an immersion blender until smooth and creamy.<br><br>4. Seasoning: Finish with salt, pepper, and a splash of lemon juice if needed for freshness."
    }
  },
  {
    "id": "coleslaw",
    "posten": "Garde Manger",
    "titel": {
      "de": "Coleslaw",
      "en": "Coleslaw"
    },
    "z": [
      {
        "m": 1500,
        "e": "gr",
        "n": {
          "de": "Weißkohl (fein gehobelt)",
          "en": "white cabbage (finely shredded)"
        }
      },
      {
        "m": 300,
        "e": "gr",
        "n": {
          "de": "Karotten (fein geraspelt)",
          "en": "carrots (finely grated)"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (sehr fein gewürfelt)",
          "en": "onions (very finely diced)"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Mayonnaise & Schmand/Buttermilch",
          "en": "mayonnaise & sour cream/buttermilk"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Essig, Zucker, Salz, Pfeffer",
          "en": "vinegar, sugar, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Gemüse salzen & ziehen lassen: Kohl, Karotten und Zwiebeln mit Salz mischen und kurz ziehen lassen, überschüssige Flüssigkeit leicht ausdrücken.<br><br>2. Dressing & Mischen: Dressing anrühren, unterheben und gut durchziehen lassen.",
      "en": "1. Salt & rest veg: Toss shredded cabbage, grated carrots, and diced onion with salt, let sit briefly, and lightly drain excess liquid.<br><br>2. Dress & Chill: Fold in dressing and chill well before serving."
    }
  },
  {
    "id": "guacamole",
    "posten": "Garde Manger",
    "titel": {
      "de": "Guacamole",
      "en": "Guacamole"
    },
    "z": [
      {
        "m": 6,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "reife Avocados",
          "en": "ripe avocados"
        }
      },
      {
        "m": 100,
        "e": "gr",
        "n": {
          "de": "Tomatenwürfel (ohne Kerne)",
          "en": "diced tomatoes (seeded)"
        }
      },
      {
        "m": 60,
        "e": "gr",
        "n": {
          "de": "rote Zwiebeln (fein gewürfelt)",
          "en": "red onions (finely diced)"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Limetten- oder Zitronensaft",
          "en": "lime or lemon juice"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Knoblauch, Chili, Koriander/Petersilie, Salz, Pfeffer",
          "en": "garlic, chili, cilantro/parsley, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Avocados zerdrücken: Fruchtfleisch mit Zitrus-Saft zerdrücken (stückig oder glatt je nach Wunsch).<br><br>2. Unterheben & Abschmecken: Zwiebeln, Tomaten, Kräuter und Gewürze unterheben, abschmecken und Oberfläche mit Folie abdecken.",
      "en": "1. Mash avocados: Mash avocado flesh with citrus juice to desired texture.<br><br>2. Fold & Season: Fold in onion, tomato, herbs, and seasonings; season and cover surface tightly with wrap."
    }
  },
  {
    "id": "gurkensalat",
    "posten": "Garde Manger",
    "titel": {
      "de": "Gurkensalat",
      "en": "Cucumber Salad"
    },
    "z": [
      {
        "m": 1500,
        "e": "gr",
        "n": {
          "de": "Salatgurken (dünn gehobelt)",
          "en": "cucumbers (thinly sliced)"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Zwiebeln / Schalotten (fein gewürfelt)",
          "en": "onions / shallots (finely diced)"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Schmand / Joghurt / Sahne",
          "en": "sour cream / yogurt / cream"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Essig, Öl, Dill/Petersilie, Salz, Pfeffer, Zucker",
          "en": "vinegar, oil, dill/parsley, salt, pepper, sugar"
        }
      }
    ],
    "a": {
      "de": "1. Dressing ansetzen: Essig, Öl, Gewürze, Kräuter und ggf. Schmand/Joghurt verrühren.<br><br>2. Marinieren: Gurken- und Zwiebelscheiben untermischen und kurz vor dem Servieren final abschmecken.",
      "en": "1. Mix dressing: Whisk vinegar, oil, seasonings, herbs, and sour cream/yogurt if using.<br><br>2. Toss & Season: Fold in sliced cucumbers and onions, then adjust seasoning just before serving."
    }
  },
  {
    "id": "himbeervinaigrette",
    "posten": "Garde Manger",
    "titel": {
      "de": "Himbeervinaigrette",
      "en": "Raspberry Vinaigrette"
    },
    "z": [
      {
        "m": 300,
        "e": "ml",
        "n": {
          "de": "Pflanzen- / Walnussöl",
          "en": "vegetable / walnut oil"
        }
      },
      {
        "m": 100,
        "e": "ml",
        "n": {
          "de": "Himbeeressig / Essig",
          "en": "raspberry vinegar / vinegar"
        }
      },
      {
        "m": 120,
        "e": "gr",
        "n": {
          "de": "Himbeeren / Himbeerpüree",
          "en": "raspberries / raspberry purée"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Senf, Honig/Zucker, Salz, Pfeffer",
          "en": "mustard, honey/sugar, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Emulgieren: Essig, Himbeeren/Püree, Senf und Gewürze mixen, Öl einarbeiten.<br><br>2. Passieren & Abschmecken: Bei Bedarf durch ein Sieb streichen und mit Salz, Pfeffer sowie Süße abschmecken.",
      "en": "1. Emulsify: Blend vinegar, raspberries/purée, mustard, and seasonings, then emulsify in the oil.<br><br>2. Strain & Season: Pass through a sieve if desired and balance salt, pepper, and sweetness."
    }
  },
  {
    "id": "kalte_gurkensuppe",
    "posten": "Garde Manger",
    "titel": {
      "de": "Kalte Gurkensuppe",
      "en": "Cold Cucumber Soup"
    },
    "z": [
      {
        "m": 1000,
        "e": "gr",
        "n": {
          "de": "Salatgurken (geschält, entkernt, grob geschnitten)",
          "en": "cucumbers (peeled, seeded, roughly chopped)"
        }
      },
      {
        "m": 500,
        "e": "gr",
        "n": {
          "de": "Joghurt / Buttermilch / Schmand",
          "en": "yogurt / buttermilk / sour cream"
        }
      },
      {
        "m": 200,
        "e": "ml",
        "n": {
          "de": "Gemüsefond / Wasser (kalt)",
          "en": "vegetable stock / water (cold)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Knoblauch, Zitronensaft, Dill/Minze, Olivenöl, Salz, Pfeffer",
          "en": "garlic, lemon juice, dill/mint, olive oil, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Mixen: Gurken, Milchprodukt, Fond/Wasser, Kräuter und Gewürze fein mixen.<br><br>2. Kühlen & Abschmecken: Kalt stellen, mit Salz, Pfeffer und Zitrone abschmecken.",
      "en": "1. Blend: Blend cucumbers, dairy, cold stock/water, herbs, and seasonings until smooth.<br><br>2. Chill & Season: Chill thoroughly and season with salt, pepper, and lemon."
    }
  },
  {
    "id": "Hausdressing",
    "posten": "Garde Manger",
    "titel": {
      "de": "Hausdressing",
      "en": "House Dressing"
    },
    "z": [
      {
        "m": 500,
        "e": "ml",
        "n": {
          "de": "Rapsöl",
          "en": "rapeseed oil"
        }
      },
      {
        "m": 180,
        "e": "ml",
        "n": {
          "de": "Essig / Balsamico",
          "en": "vinegar / balsamic"
        }
      },
      {
        "m": 150,
        "e": "ml",
        "n": {
          "de": "Brühe / Wasser",
          "en": "broth / water"
        }
      },
      {
        "m": 40,
        "e": "gr",
        "n": {
          "de": "Senf",
          "en": "mustard"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Zwiebeln, Kräuter, Salz, Pfeffer, Zucker",
          "en": "onions, herbs, salt, pepper, sugar"
        }
      }
    ],
    "a": {
      "de": "1. Verrühren/Mixen: Essig, Brühe, Senf und Gewürze verrühren, Öl einarbeiten.<br><br>2. Abschmecken: Mit Salz, Pfeffer, Zucker und Kräutern abrunden.",
      "en": "1. Combine: Whisk or blend vinegar, broth, mustard, and seasonings, then incorporate oil.<br><br>2. Season: Finish with salt, pepper, sugar, and herbs."
    }
  },
  {
    "id": "remoulade",
    "posten": "Garde Manger",
    "titel": {
      "de": "Remoulade",
      "en": "Remoulade"
    },
    "z": [
      {
        "m": 1000,
        "e": "gr",
        "n": {
          "de": "Mayonnaise",
          "en": "mayonnaise"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Gewürzgurken (fein gewürfelt)",
          "en": "gherkins (finely diced)"
        }
      },
      {
        "m": 40,
        "e": "gr",
        "n": {
          "de": "Kapern (fein gehackt)",
          "en": "capers (finely chopped)"
        }
      },
      {
        "m": 60,
        "e": "gr",
        "n": {
          "de": "gemischte Kräuter (Petersilie, Schnittlauch, Dill, Kerbel)",
          "en": "mixed herbs (parsley, chives, dill, chervil)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Senf, Zitronensaft, Salz, Pfeffer, Zucker",
          "en": "mustard, lemon juice, salt, pepper, sugar"
        }
      }
    ],
    "a": {
      "de": "1. Einlagen & Kräuter: Gurken, Kapern und fein geschnittene Kräuter unter die Mayonnaise heben.<br><br>2. Abschmecken: Mit Senf, Zitrone, Salz, Pfeffer und Zucker abschmecken.",
      "en": "1. Fold in garnish: Fold diced gherkins, chopped capers, and finely cut herbs into mayonnaise.<br><br>2. Season: Adjust with mustard, lemon juice, salt, pepper, and sugar."
    }
  },
  {
    "id": "salsa",
    "posten": "Garde Manger",
    "titel": {
      "de": "Salsa",
      "en": "Tomato Salsa"
    },
    "z": [
      {
        "m": 800,
        "e": "gr",
        "n": {
          "de": "Tomaten (gewürfelt)",
          "en": "tomatoes (diced)"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Zwiebeln / rote Zwiebeln (fein gewürfelt)",
          "en": "onions / red onions (finely diced)"
        }
      },
      {
        "m": 100,
        "e": "gr",
        "n": {
          "de": "Paprika / Jalapeño (fein gewürfelt)",
          "en": "bell pepper / jalapeño (finely diced)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Limetten-/Zitronensaft, Olivenöl, Koriander/Petersilie, Salz, Pfeffer, Kreuzkümmel",
          "en": "lime/lemon juice, olive oil, cilantro/parsley, salt, pepper, cumin"
        }
      }
    ],
    "a": {
      "de": "1. Mischen: Gewürfelte Tomaten, Zwiebeln, Paprika/Chili und Kräuter vermengen.<br><br>2. Abschmecken: Mit Zitrus-Saft, Öl, Salz, Pfeffer und Gewürzen abrunden.",
      "en": "1. Toss ingredients: Combine diced tomatoes, onions, pepper/chili, and chopped herbs.<br><br>2. Season: Finish with citrus juice, oil, salt, pepper, and spices."
    }
  },
  {
    "id": "wurstsalat",
    "posten": "Garde Manger",
    "titel": {
      "de": "Wurstsalat",
      "en": "Sausage Salad"
    },
    "z": [
      {
        "m": 1200,
        "e": "gr",
        "n": {
          "de": "Fleischwurst / Lyoner (in Streifen)",
          "en": "bologna / German sausage (in strips)"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (in feine Ringe/Streifen)",
          "en": "onions (finely sliced)"
        }
      },
      {
        "m": 200,
        "e": "gr",
        "n": {
          "de": "Gewürzgurken (in Streifen/Scheiben)",
          "en": "gherkins (sliced/striped)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Essig, Öl, Gurkensud, Senf, Schnittlauch/Petersilie, Salz, Pfeffer, Zucker",
          "en": "vinegar, oil, pickle brine, mustard, chives/parsley, salt, pepper, sugar"
        }
      }
    ],
    "a": {
      "de": "1. Dressing anrühren: Essig, Öl, Senf, etwas Gurkensud und Gewürze glatt verrühren.<br><br>2. Vermengen & Ziehen lassen: Wurst, Zwiebeln, Gurken und Kräuter unterheben, kurz durchziehen lassen und abschmecken.",
      "en": "1. Mix dressing: Whisk vinegar, oil, mustard, a splash of pickle brine, and seasonings.<br><br>2. Toss & Rest: Fold in sausage, onions, gherkins, and herbs; let rest briefly and season to taste."
    }
  },
  {
    "id": "tatarmumpe",
    "posten": "Garde Manger",
    "titel": {
      "de": "Tatarmumpe",
      "en": "Berlin Tatar / Spiced Tatar Spread"
    },
    "z": [
      {
        "m": 1000,
        "e": "gr",
        "n": {
          "de": "Rindertatar / feines Rinderhack",
          "en": "beef tartare / fine ground beef"
        }
      },
      {
        "m": 120,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (sehr fein gewürfelt)",
          "en": "onions (very finely diced)"
        }
      },
      {
        "m": 80,
        "e": "gr",
        "n": {
          "de": "Gewürzgurken (sehr fein gewürfelt)",
          "en": "gherkins (very finely diced)"
        }
      },
      {
        "m": 2,
        "e": {
          "de": "EL",
          "en": "tbsp"
        },
        "n": {
          "de": "Senf & Ketchup / Tomatenmark",
          "en": "mustard & ketchup / tomato paste"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Kapern, Eigelb (optional), Petersilie, Salz, Pfeffer, Paprika, Worcester",
          "en": "capers, egg yolk (optional), parsley, salt, pepper, paprika, Worcestershire"
        }
      }
    ],
    "a": {
      "de": "1. Vermengen: Tatar mit feinen Zwiebel-, Gurken- und Kapernwürfeln sowie Senf und Tomatenmark/Ketchup vermischen.<br><br>2. Abschmecken: Kräftig mit Salz, Pfeffer, Paprika und Spritzern Worcester abschmecken und gekühlt bereitstellen.",
      "en": "1. Combine: Mix tartare with finely diced onion, gherkin, capers, mustard, and tomato paste/ketchup.<br><br>2. Season: Season boldly with salt, pepper, paprika, and Worcestershire; keep chilled."
    }
  },
  {
    "id": "bpa-reis-50-pax",
    "posten": "Entremetier",
    "titel": {
      "de": "BPA Reis 50 Pax",
      "en": "Banquet Rice 50 Pax"
    },
    "z": [
      {
        "m": 3000,
        "e": "gr",
        "n": {
          "de": "Langkorn-/Basmatireis",
          "en": "long-grain / basmati rice"
        }
      },
      {
        "m": 4500,
        "e": "ml",
        "n": {
          "de": "Gemüse- oder Geflügelfond / Wasser",
          "en": "vegetable or poultry stock / water"
        }
      },
      {
        "m": 120,
        "e": "gr",
        "n": {
          "de": "Butter",
          "en": "butter"
        }
      },
      {
        "m": 45,
        "e": "gr",
        "n": {
          "de": "Salz",
          "en": "salt"
        }
      }
    ],
    "a": {
      "de": "1. Dämpfen/Garen: Reis ggf. waschen, mit heißem Fond, Butter und Salz in GN-Behältern im Kombidämpfer garziehen lassen.<br><br>2. Auflockern: Nach Garzeit vorsichtig mit einer Gabel auflockern und bis zum Service warmhalten.",
      "en": "1. Cook: Rinse rice if desired, place in GN pans with hot stock, butter, and salt, and cook in combi steamer until tender.<br><br>2. Fluff: Fluff gently with a fork and hold warm for service."
    }
  },
  {
    "id": "bpa-gemuese-50-pax",
    "posten": "Entremetier",
    "titel": {
      "de": "BPA Gemüse 50 Pax",
      "en": "Banquet Mixed Vegetables 50 Pax"
    },
    "z": [
      {
        "m": 6000,
        "e": "gr",
        "n": {
          "de": "Saisongemüse (Karotten, Brokkoli, Blumenkohl, Bohnen o. ä.)",
          "en": "seasonal vegetables (carrots, broccoli, cauliflower, beans, etc.)"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Butter",
          "en": "butter"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz, Pfeffer, Muskat, Petersilie",
          "en": "salt, pepper, nutmeg, parsley"
        }
      }
    ],
    "a": {
      "de": "1. Garen: Gemüse sortenrein oder abgestimmt im Kombidämpfer bissfest dämpfen und sofort abschrecken/kühlen.<br><br>2. Finish: Zum Service in Butter schwenken, mit Salz, Pfeffer, Muskat und Petersilie abschmecken.",
      "en": "1. Steam: Steam vegetables in combi steamer until crisp-tender, then shock/chill.<br><br>2. Finish: Toss in butter for service and season with salt, pepper, nutmeg, and parsley."
    }
  },
  {
    "id": "kaese_bier_suppe",
    "posten": "Entremetier",
    "titel": {
      "de": "Käse Bier Suppe",
      "en": "Cheese & Beer Soup"
    },
    "z": [
      {
        "m": 1500,
        "e": "ml",
        "n": {
          "de": "Brühe / Gemüse- oder Fleischfond",
          "en": "broth / vegetable or meat stock"
        }
      },
      {
        "m": 500,
        "e": "ml",
        "n": {
          "de": "Bier (hell oder dunkel)",
          "en": "beer (pale or dark)"
        }
      },
      {
        "m": 400,
        "e": "gr",
        "n": {
          "de": "Schmelzkäse / würziger Käse (gerieben)",
          "en": "processed / aged cheese (grated)"
        }
      },
      {
        "m": 200,
        "e": "gr",
        "n": {
          "de": "Lauch / Zwiebeln (fein geschnitten)",
          "en": "leek / onions (finely sliced)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Butter, Mehl/Stärke, Sahne, Kümmel, Muskat, Salz, Pfeffer",
          "en": "butter, flour/starch, cream, caraway, nutmeg, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Basis ansetzen: Lauch/Zwiebeln in Butter anschwitzen, ggf. leicht abstäuben, mit Brühe und Bier auffüllen und köcheln lassen.<br><br>2. Käse einrühren: Hitze reduzieren, Käse nach und nach unter Rühren schmelzen lassen (nicht mehr stark kochen).<br><br>3. Abschmecken: Mit Gewürzen und ggf. einem Schuss Sahne abschmecken.",
      "en": "1. Simmer base: Sweat leek/onion in butter, dust lightly if desired, add broth and beer, and simmer.<br><br>2. Melt cheese: Lower heat and stir in cheese gradually until melted without boiling hard.<br><br>3. Season: Finish with seasonings and a splash of cream if desired."
    }
  },
  {
    "id": "gulaschsuppe",
    "posten": "Entremetier",
    "titel": {
      "de": "Gulaschsuppe",
      "en": "Goulash Soup"
    },
    "z": [
      {
        "m": 1500,
        "e": "gr",
        "n": {
          "de": "Rindfleisch (klein gewürfelt)",
          "en": "beef (small dice)"
        }
      },
      {
        "m": 600,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (gewürfelt)",
          "en": "onions (diced)"
        }
      },
      {
        "m": 400,
        "e": "gr",
        "n": {
          "de": "Paprika (rot/gelb, gewürfelt)",
          "en": "bell peppers (red/yellow, diced)"
        }
      },
      {
        "m": 2500,
        "e": "ml",
        "n": {
          "de": "Rinderfond",
          "en": "beef stock"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Tomatenmark, Paprikapulver, Kümmel, Knoblauch, Majoran, Salz, Pfeffer",
          "en": "tomato paste, paprika powder, caraway, garlic, marjoram, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Anbraten: Fleisch anbraten und herausnehmen; Zwiebeln anrösten, Tomatenmark und Paprika zugeben.<br><br>2. Kochen: Mit Rinderfond auffüllen, Fleisch und Gewürze zugeben und weich schmoren.<br><br>3. Paprika & Finish: Paprikawürfel gegen Ende zugeben, Suppe sämig ziehen lassen und abschmecken.",
      "en": "1. Brown meat & onions: Sear cubed beef and set aside; brown diced onions, then stir in tomato paste and paprika.<br><br>2. Simmer: Add beef stock, return meat, add seasonings, and simmer until tender.<br><br>3. Peppers & Finish: Add diced bell peppers toward the end, simmer to desired body, and season."
    }
  },
  {
    "id": "kartoffel_creme_suppe",
    "posten": "Entremetier",
    "titel": {
      "de": "Kartoffel-Creme-Suppe",
      "en": "Cream of Potato Soup"
    },
    "z": [
      {
        "m": 1500,
        "e": "gr",
        "n": {
          "de": "mehligkochende Kartoffeln (geschält, gewürfelt)",
          "en": "floury potatoes (peeled, diced)"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Suppengemüse / Zwiebeln (gewürfelt)",
          "en": "soup vegetables / onions (diced)"
        }
      },
      {
        "m": 1800,
        "e": "ml",
        "n": {
          "de": "Gemüse- oder Geflügelfond",
          "en": "vegetable or poultry stock"
        }
      },
      {
        "m": 300,
        "e": "ml",
        "n": {
          "de": "Sahne",
          "en": "cream"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Butter, Salz, Pfeffer, Muskat, Majoran/Petersilie",
          "en": "butter, salt, pepper, nutmeg, marjoram/parsley"
        }
      }
    ],
    "a": {
      "de": "1. Kochen: Gemüse und Kartoffeln in Butter anschwitzen, mit Fond auffüllen und weich kochen.<br><br>2. Pürieren & Verfeinern: Fein mixen, Sahne einrühren und mit Salz, Pfeffer sowie Muskat abschmecken.",
      "en": "1. Simmer: Sweat vegetables and potatoes in butter, add stock, and cook until tender.<br><br>2. Blend & Refine: Blend smooth, stir in cream, and season with salt, pepper, and nutmeg."
    }
  },
  {
    "id": "kartoffelsalat",
    "posten": "Entremetier",
    "titel": {
      "de": "Kartoffelsalat",
      "en": "Potato Salad"
    },
    "z": [
      {
        "m": 3000,
        "e": "gr",
        "n": {
          "de": "festkochende Kartoffeln",
          "en": "waxy potatoes"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (fein gewürfelt)",
          "en": "onions (finely diced)"
        }
      },
      {
        "m": 400,
        "e": "ml",
        "n": {
          "de": "warme Brühe / Fond",
          "en": "warm broth / stock"
        }
      },
      {
        "m": 120,
        "e": "ml",
        "n": {
          "de": "Öl",
          "en": "oil"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Essig, Senf, Zucker, Salz, Pfeffer, Schnittlauch/Petersilie",
          "en": "vinegar, mustard, sugar, salt, pepper, chives/parsley"
        }
      }
    ],
    "a": {
      "de": "1. Kartoffeln garen & schneiden: Kartoffeln gar kochen, noch warm pellen und in Scheiben schneiden.<br><br>2. Marinieren: Mit heißer Brühe, Essig, Senf, Gewürzen und Zwiebeln vermengen und durchziehen lassen; danach Öl und Kräuter unterheben und final abschmecken.",
      "en": "1. Boil & Slice: Boil potatoes until tender, peel while warm, and slice.<br><br>2. Marinate: Toss with hot broth, vinegar, mustard, seasonings, and onions; let soak, then fold in oil and herbs and season to taste."
    }
  },
  {
    "id": "rotkohl_frisch",
    "posten": "Entremetier",
    "titel": {
      "de": "Rotkohl frisch",
      "en": "Fresh Red Cabbage"
    },
    "z": [
      {
        "m": 2500,
        "e": "gr",
        "n": {
          "de": "Rotkohl (fein gehobelt/geschnitten)",
          "en": "red cabbage (finely shredded)"
        }
      },
      {
        "m": 300,
        "e": "gr",
        "n": {
          "de": "Äpfel (gewürfelt/gerieben)",
          "en": "apples (diced/grated)"
        }
      },
      {
        "m": 200,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (fein gewürfelt)",
          "en": "onions (finely diced)"
        }
      },
      {
        "m": 80,
        "e": "gr",
        "n": {
          "de": "Schmalz oder Butter",
          "en": "lard or butter"
        }
      },
      {
        "m": 250,
        "e": "ml",
        "n": {
          "de": "Rotwein / Apfelsaft / Essig",
          "en": "red wine / apple juice / vinegar"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Zucker, Lorbeer, Nelken, Wacholder, Salz, Pfeffer",
          "en": "sugar, bay leaf, cloves, juniper, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Anschwitzen: Zwiebeln und Zucker in Fett anrösten, Rotkohl und Äpfel zugeben.<br><br>2. Schmoren: Mit Flüssigkeit und Gewürzen ablöschen und abgedeckt weich schmoren. Vor dem Servieren mit Essig, Salz und Pfeffer abschmecken.",
      "en": "1. Sweat base: Caramelize onion and sugar in fat, then add shredded cabbage and apples.<br><br>2. Braise: Deglaze with liquid and spices, cover, and braise until tender; finish with vinegar, salt, and pepper."
    }
  },
  {
    "id": "kraeutercreme",
    "posten": "Entremetier",
    "titel": {
      "de": "Kräutercreme",
      "en": "Herb Cream"
    },
    "z": [
      {
        "m": 500,
        "e": "gr",
        "n": {
          "de": "Quark / Frischkäse / Schmand (gemischt)",
          "en": "quark / cream cheese / sour cream (mixed)"
        }
      },
      {
        "m": 100,
        "e": "gr",
        "n": {
          "de": "frische Kräuter (Schnittlauch, Petersilie, Dill, fein gehackt)",
          "en": "fresh herbs (chives, parsley, dill, finely chopped)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Knoblauch, Zitronensaft, Salz, Pfeffer",
          "en": "garlic, lemon juice, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Verrühren: Milchprodukte glatt rühren, Kräuter und Gewürze unterheben.<br><br>2. Abschmecken: Mit Salz, Pfeffer und Zitronensaft abschmecken und kalt stellen.",
      "en": "1. Combine: Smooth out dairy base and fold in finely chopped herbs and seasonings.<br><br>2. Season: Season with salt, pepper, and lemon juice; chill before serving."
    }
  },
  {
    "id": "kuerbissuppe",
    "posten": "Entremetier",
    "titel": {
      "de": "Kürbissuppe",
      "en": "Pumpkin Soup"
    },
    "z": [
      {
        "m": 1800,
        "e": "gr",
        "n": {
          "de": "Kürbisfleisch (Hokkaido/Butternut, gewürfelt)",
          "en": "pumpkin flesh (Hokkaido/butternut, cubed)"
        }
      },
      {
        "m": 200,
        "e": "gr",
        "n": {
          "de": "Zwiebeln / Ingwer (fein gewürfelt/gerieben)",
          "en": "onions / ginger (diced/grated)"
        }
      },
      {
        "m": 1500,
        "e": "ml",
        "n": {
          "de": "Gemüsefond / Orangensaftanteil",
          "en": "vegetable stock / touch of orange juice"
        }
      },
      {
        "m": 250,
        "e": "ml",
        "n": {
          "de": "Sahne / Kokosmilch",
          "en": "cream / coconut milk"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Butter/Öl, Salz, Pfeffer, Muskat, Curry",
          "en": "butter/oil, salt, pepper, nutmeg, curry"
        }
      }
    ],
    "a": {
      "de": "1. Anschwitzen & Kochen: Kürbis, Zwiebel und Ingwer in Fett anschwitzen, mit Fond auffüllen und weich kochen.<br><br>2. Pürieren & Abschmecken: Fein pürieren, Sahne einrühren und mit Salz, Pfeffer, Muskat und Gewürzen abrunden.",
      "en": "1. Sweat & Simmer: Sweat pumpkin, onion, and ginger in fat, add stock, and simmer until tender.<br><br>2. Blend & Season: Blend until smooth, stir in cream, and season with salt, pepper, nutmeg, and spices."
    }
  },
  {
    "id": "rahmpfifferlinge",
    "posten": "Entremetier",
    "titel": {
      "de": "Rahmpfifferlinge",
      "en": "Creamy Chanterelles"
    },
    "z": [
      {
        "m": 1000,
        "e": "gr",
        "n": {
          "de": "Pfifferlinge (geputzt)",
          "en": "chanterelles (cleaned)"
        }
      },
      {
        "m": 120,
        "e": "gr",
        "n": {
          "de": "Schalotten / Zwiebeln (fein gewürfelt)",
          "en": "shallots / onions (finely diced)"
        }
      },
      {
        "m": 400,
        "e": "ml",
        "n": {
          "de": "Sahne",
          "en": "cream"
        }
      },
      {
        "m": 50,
        "e": "gr",
        "n": {
          "de": "Butter",
          "en": "butter"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Petersilie, Salz, Pfeffer, Zitronensaft",
          "en": "parsley, salt, pepper, lemon juice"
        }
      }
    ],
    "a": {
      "de": "1. Pilze braten: Pfifferlinge in heißer Butter anbraten, Schalotten zugeben und kurz mitdünsten.<br><br>2. Rahm & Finish: Sahne angießen, leicht einkochen lassen, Petersilie unterheben und mit Salz, Pfeffer sowie einem Spritzer Zitrone abschmecken.",
      "en": "1. Sauté chanterelles: Sear chanterelles in hot butter, add diced shallots, and sauté briefly.<br><br>2. Cream & Finish: Add cream, reduce lightly, fold in parsley, and season with salt, pepper, and a touch of lemon."
    }
  },
  {
    "id": "ratatouille",
    "posten": "Entremetier",
    "titel": {
      "de": "Ratatouille",
      "en": "Ratatouille"
    },
    "z": [
      {
        "m": 600,
        "e": "gr",
        "n": {
          "de": "Zucchini (gewürfelt)",
          "en": "zucchini (diced)"
        }
      },
      {
        "m": 500,
        "e": "gr",
        "n": {
          "de": "Aubergine (gewürfelt)",
          "en": "eggplant (diced)"
        }
      },
      {
        "m": 400,
        "e": "gr",
        "n": {
          "de": "Paprika (gewürfelt)",
          "en": "bell peppers (diced)"
        }
      },
      {
        "m": 600,
        "e": "gr",
        "n": {
          "de": "Tomaten / Tomatenwürfel",
          "en": "tomatoes / diced tomatoes"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Zwiebeln, Knoblauch, Olivenöl, Kräuter der Provence, Salz, Pfeffer",
          "en": "onions, garlic, olive oil, herbes de Provence, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Gemüse anbraten: Zwiebeln, Knoblauch und Gemüse in Olivenöl anbraten.<br><br>2. Schmoren: Tomaten und Kräuter zugeben, sanft schmoren lassen bis das Gemüse gar, aber nicht zerkocht ist, und abschmecken.",
      "en": "1. Sauté vegetables: Sauté onions, garlic, and diced vegetables in olive oil.<br><br>2. Simmer: Add tomatoes and herbs, simmer gently until tender without turning mushy, and season."
    }
  },
  {
    "id": "tomaten_essenz",
    "posten": "Entremetier",
    "titel": {
      "de": "Tomaten Essenz",
      "en": "Tomato Essence"
    },
    "z": [
      {
        "m": 2000,
        "e": "gr",
        "n": {
          "de": "reife Tomaten (grob zerkleinert)",
          "en": "ripe tomatoes (roughly chopped)"
        }
      },
      {
        "m": 200,
        "e": "gr",
        "n": {
          "de": "Sellerie, Karotte & Zwiebel (grob geschnitten)",
          "en": "celery, carrot & onion (roughly chopped)"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Basilikum, Lorbeer, Pfefferkörner, Salz, Zucker, Olivenöl",
          "en": "basil, bay leaf, peppercorns, salt, sugar, olive oil"
        }
      }
    ],
    "a": {
      "de": "1. Sanft ziehen lassen: Zutaten mit Gewürzen und Kräutern bei niedriger Hitze ziehen lassen (nicht wild sprudelnd kochen).<br><br>2. Klären/Abseihen: Durch ein Tuch oder sehr feines Sieb ablaufen lassen, ohne die Rückstände auszupressen, und fein abschmecken.",
      "en": "1. Steep gently: Steep chopped tomatoes, aromatics, herbs, and spices over low heat without rolling boil.<br><br>2. Strain & Season: Strain through a cloth or fine sieve without pressing solids, then season delicately."
    }
  },
  {
    "id": "rotkohl",
    "posten": "Entremetier",
    "titel": {
      "de": "Rotkohl",
      "en": "Red Cabbage"
    },
    "z": [
      {
        "m": 2500,
        "e": "gr",
        "n": {
          "de": "Rotkohl",
          "en": "red cabbage"
        }
      },
      {
        "m": 250,
        "e": "gr",
        "n": {
          "de": "Äpfel",
          "en": "apples"
        }
      },
      {
        "m": 200,
        "e": "gr",
        "n": {
          "de": "Zwiebeln",
          "en": "onions"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Fett/Schmalz, Essig, Saft, Zucker, Gewürze, Salz, Pfeffer",
          "en": "fat/lard, vinegar, juice, sugar, spices, salt, pepper"
        }
      }
    ],
    "a": {
      "de": "1. Ansetzen: Zwiebeln und Zucker anrösten, Rotkohl und Äpfel zugeben.<br><br>2. Garen & Abschmecken: Mit Flüssigkeit und Gewürzen weich garen und mit Essig, Salz sowie Pfeffer abschmecken.",
      "en": "1. Start: Brown onions and sugar, then add cabbage and apples.<br><br>2. Cook & Season: Cook with liquid and spices until tender, then finish with vinegar, salt, and pepper."
    }
  },
  {
    "id": "sauerkraut",
    "posten": "Entremetier",
    "titel": {
      "de": "Sauerkraut",
      "en": "Sauerkraut"
    },
    "z": [
      {
        "m": 2000,
        "e": "gr",
        "n": {
          "de": "Sauerkraut (leicht aufgelockert)",
          "en": "sauerkraut (loosened)"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Zwiebeln (fein gewürfelt)",
          "en": "onions (finely diced)"
        }
      },
      {
        "m": 150,
        "e": "gr",
        "n": {
          "de": "Speck / Schmalz",
          "en": "bacon / lard"
        }
      },
      {
        "m": 250,
        "e": {
          "de": "ml",
          "en": "ml"
        },
        "n": {
          "de": "Weißwein / Brühe / Apfelsaft",
          "en": "white wine / broth / apple juice"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Wacholder, Lorbeer, Kümmel, Salz, Pfeffer, Zucker",
          "en": "juniper, bay leaf, caraway, salt, pepper, sugar"
        }
      }
    ],
    "a": {
      "de": "1. Anschwitzen: Speck und Zwiebeln anbraten.<br><br>2. Schmoren: Sauerkraut, Flüssigkeit und Gewürze zugeben und weich schmoren lassen; abschmecken.",
      "en": "1. Sweat base: Sauté bacon and diced onions.<br><br>2. Braise: Add sauerkraut, liquid, and spices, braise until tender, and season."
    }
  },
  {
    "id": "spargelsuppe_gregor",
    "posten": "Entremetier",
    "titel": {
      "de": "Spargelsuppe Gregor",
      "en": "Asparagus Soup Gregor"
    },
    "z": [
      {
        "m": 1200,
        "e": "gr",
        "n": {
          "de": "Spargel (Stangen & Schalen/Abschnitte)",
          "en": "asparagus (spears & peels/trimmings)"
        }
      },
      {
        "m": 1500,
        "e": "ml",
        "n": {
          "de": "Fond / Brühe",
          "en": "stock / broth"
        }
      },
      {
        "m": 250,
        "e": "ml",
        "n": {
          "de": "Sahne",
          "en": "cream"
        }
      },
      {
        "m": 60,
        "e": "gr",
        "n": {
          "de": "Butter & Mehl/Stärke",
          "en": "butter & flour/starch"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz, Zucker, Zitronensaft, Muskat, Petersilie",
          "en": "salt, sugar, lemon juice, nutmeg, parsley"
        }
      }
    ],
    "a": {
      "de": "1. Sud ansetzen: Spargelschalen/Abschnitte mit Fond ansetzen, ziehen lassen und abseihen; Spargelstücke/Spitzen separat bissfest garen.<br><br>2. Legieren & Abschmecken: Suppenbasis mit Butter/Sahne binden, Spargelstücke einlegen und mit Salz, Zucker, Zitrone und Muskat abschmecken.",
      "en": "1. Make stock: Simmer asparagus peels/trimmings in stock, strain, and cook asparagus pieces/tips separately until tender.<br><br>2. Finish: Bind soup with butter and cream, add cooked asparagus, and season with salt, sugar, lemon, and nutmeg."
    }
  },
  {
    "id": "spargelsuppe",
    "posten": "Entremetier",
    "titel": {
      "de": "Spargelsuppe",
      "en": "Cream of Asparagus Soup"
    },
    "z": [
      {
        "m": 1000,
        "e": "gr",
        "n": {
          "de": "Spargel (geschält, in Stücke)",
          "en": "asparagus (peeled, cut into pieces)"
        }
      },
      {
        "m": 1400,
        "e": "ml",
        "n": {
          "de": "Gemüse- oder Geflügelfond",
          "en": "vegetable or poultry stock"
        }
      },
      {
        "m": 200,
        "e": "ml",
        "n": {
          "de": "Sahne",
          "en": "cream"
        }
      },
      {
        "m": 50,
        "e": "gr",
        "n": {
          "de": "Butter",
          "en": "butter"
        }
      },
      {
        "m": 0,
        "e": {
          "de": "n.B.:",
          "en": "a.n."
        },
        "n": {
          "de": "Salz, Zucker, weißer Pfeffer, Zitronensaft, Petersilie",
          "en": "salt, sugar, white pepper, lemon juice, parsley"
        }
      }
    ],
    "a": {
      "de": "1. Kochen: Spargel in Butter kurz anschwitzen, mit Fond auffüllen und weich kochen.<br><br>2. Pürieren & Abschmecken: Pürieren oder passieren, Sahne einrühren, Spargelspitzen zugeben und abschmecken.",
      "en": "1. Simmer: Sweat asparagus in butter briefly, add stock, and cook until tender.<br><br>2. Blend & Season: Blend or strain, stir in cream, add tender tips, and season to taste."
    }
  },
  {
    "id": "spaetzle",
    "posten": "Entremetier",
    "titel": {
      "de": "Spätzle",
      "en": "Spätzle (Egg Noodles)"
    },
    "z": [
      {
        "m": 1000,
        "e": "gr",
        "n": {
          "de": "Mehl (Type 405 / Spätzlemehl)",
          "en": "flour (all-purpose / spätzle flour)"
        }
      },
      {
        "m": 10,
        "e": {
          "de": "Stk.",
          "en": "pcs"
        },
        "n": {
          "de": "Eier (Größe M)",
          "en": "eggs (medium)"
        }
      },
      {
        "m": 150,
        "e": "ml",
        "n": {
          "de": "lauwarmes Wasser oder Mineralwasser",
          "en": "lukewarm water or sparkling water"
        }
      },
      {
        "m": 15,
        "e": "gr",
        "n": {
          "de": "Salz",
          "en": "salt"
        }
      }
    ],
    "a": {
      "de": "1. Teig schlagen: Mehl, Eier, Salz und Wasser kräftig verrühren/schlagen, bis ein zähflüssiger, Blasen werfender Teig entsteht; ca. 20–30 Minuten ruhen lassen.<br><br>2. Schaben/Pressen & Abschrecken: Teig portionsweise in kochendes Salzwasser geben; sobald die Spätzle oben schwimmen, abschöpfen, in Eiswasser abschrecken und abtropfen lassen.",
      "en": "1. Beat batter: Beat flour, eggs, salt, and water vigorously until a thick, bubbly batter forms; rest 20–30 minutes.<br><br>2. Cook & Shock: Scrape or press batter into boiling salted water; once they float, lift out, shock in ice water, and drain."
    }
  }
];