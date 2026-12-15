const MENU_DATA = {
  "categories": [
    {
      "id": "cheburekai",
      "name": [
        "Čeburekai",
        "Чебуреки",
        "Chebureki",
        "Czebureki"
      ],
      "intro": [
        "Nuo mėgstamos klasikos iki firminių skonių.",
        "От любимой классики до фирменных сочетаний.",
        "From familiar classics to our signature flavours.",
        "Od ulubionej klasyki po firmowe smaki."
      ]
    },
    {
      "id": "naminiai",
      "name": [
        "Naminiai patiekalai",
        "Домашние блюда",
        "Homestyle dishes",
        "Domowe dania"
      ],
      "intro": [
        "Naminiai koldūnai ir sotūs užkepti patiekalai.",
        "Домашние колдуны и сытные запечённые блюда.",
        "Homemade dumplings and hearty baked dishes.",
        "Domowe kołduny i sycące zapiekane dania."
      ]
    },
    {
      "id": "bulviniai",
      "name": [
        "Bulviniai patiekalai",
        "Картофельные блюда",
        "Potato dishes",
        "Dania ziemniaczane"
      ],
      "intro": [
        "Pusė ar pilna porcija — rinkitės pagal apetitą.",
        "Половинная или полная порция — выбирайте по аппетиту.",
        "Half or full portion — choose to suit your appetite.",
        "Pół porcji czy cała — wybierz według apetytu."
      ]
    },
    {
      "id": "sriubos",
      "name": [
        "Sriubos",
        "Супы",
        "Soups",
        "Zupy"
      ],
      "intro": [
        "Šiltam pietų pradžios momentui arba gaiviam kąsniui.",
        "Горячий суп к обеду или освежающий свекольник.",
        "A warming start to lunch or something refreshing.",
        "Na ciepły początek obiadu lub dla orzeźwienia."
      ]
    },
    {
      "id": "uzkandziai",
      "name": [
        "Užkandžiai",
        "Закуски",
        "Snacks",
        "Przekąski"
      ],
      "intro": [
        "Sau, prie pokalbio ar pasidalinti prie vieno stalo.",
        "Для себя, за разговором или на компанию.",
        "For yourself, over a conversation or to share.",
        "Dla siebie, do rozmowy lub do podzielenia się."
      ]
    },
    {
      "id": "vaikams",
      "name": [
        "Vaikams",
        "Для детей",
        "For kids",
        "Dla dzieci"
      ],
      "intro": [
        "Mėgstami patiekalai mažiesiems.",
        "Любимые блюда для маленьких гостей.",
        "Favourites for our younger guests.",
        "Ulubione dania dla najmłodszych."
      ]
    },
    {
      "id": "desertai",
      "name": [
        "Desertai",
        "Десерты",
        "Desserts",
        "Desery"
      ],
      "intro": [
        "Mažas saldus malonumas po gero valgio.",
        "Немного сладкого удовольствия после обеда.",
        "A little something sweet after a good meal.",
        "Odrobina słodkiej przyjemności po posiłku."
      ]
    },
    {
      "id": "gerimai",
      "name": [
        "Gėrimai",
        "Напитки",
        "Drinks",
        "Napoje"
      ],
      "intro": [
        "Nuo puodelio kavos iki mėgstamo gėrimo prie maisto.",
        "От чашки кофе до любимого напитка к еде.",
        "From a cup of coffee to a favourite drink with your meal.",
        "Od filiżanki kawy po ulubiony napój do posiłku."
      ]
    }
  ],
  "items": [
    {
      "id": "chef",
      "category": "cheburekai",
      "group": "signature",
      "name": [
        "Šefo",
        "От шефа",
        "Chef’s special",
        "Szefa kuchni"
      ],
      "price": 750,
      "page": 2,
      "image": "cheburek-chef.jpeg",
      "description": [
        "Kiauliena, jautiena, grybai, jalapenai, 2 rūšių sūris.",
        "Свинина, говядина, грибы, халапеньо, два вида сыра.",
        "Pork, beef, mushrooms, jalapeños, two cheeses.",
        "Wieprzowina, wołowina, pieczarki, jalapeño, dwa sery."
      ]
    },
    {
      "id": "gourmet",
      "category": "cheburekai",
      "group": "signature",
      "name": [
        "Gurmaniškas",
        "Гурманский",
        "Gourmet",
        "Gurmaniškas"
      ],
      "price": 750,
      "page": 2,
      "image": "cheburek-gourmet.jpeg",
      "description": [
        "Vištiena, špinatai, pomidorai, sūris.",
        "Курица, шпинат, помидоры, сыр.",
        "Chicken, spinach, tomatoes, cheese.",
        "Kurczak, szpinak, pomidory, ser."
      ]
    },
    {
      "id": "pachmo",
      "category": "cheburekai",
      "group": "signature",
      "name": [
        "Pachmo",
        "Пахмо",
        "Pachmo",
        "Pachmo"
      ],
      "price": 750,
      "page": 2,
      "image": "cheburek-pachmo.jpeg",
      "description": [
        "Kiauliena, jautiena, saliamis, grybai, marinuoti agurkai, du sūriai.",
        "Свинина, говядина, салями, грибы, маринованные огурцы, два сыра.",
        "Pork, beef, salami, mushrooms, pickles, two cheeses.",
        "Wieprzowina, wołowina, salami, pieczarki, ogórki konserwowe, dwa sery."
      ]
    },
    {
      "id": "cheb-pork",
      "category": "cheburekai",
      "group": "meat",
      "name": [
        "Kiauliena",
        "Свинина",
        "Pork",
        "Wieprzowina"
      ],
      "price": 550,
      "page": 2
    },
    {
      "id": "cheb-chicken",
      "category": "cheburekai",
      "group": "meat",
      "name": [
        "Vištiena",
        "Курица",
        "Chicken",
        "Kurczak"
      ],
      "price": 620,
      "page": 2
    },
    {
      "id": "cheb-mix",
      "category": "cheburekai",
      "group": "meat",
      "name": [
        "Mix",
        "Микс",
        "Mix",
        "Mix"
      ],
      "price": 590,
      "page": 2,
      "description": [
        "Kiauliena ir jautiena.",
        "Свинина и говядина.",
        "Pork and beef.",
        "Wieprzowina i wołowina."
      ]
    },
    {
      "id": "cheb-beef",
      "category": "cheburekai",
      "group": "meat",
      "name": [
        "Jautiena",
        "Говядина",
        "Beef",
        "Wołowina"
      ],
      "price": 650,
      "page": 2
    },
    {
      "id": "cheb-mixed",
      "category": "cheburekai",
      "group": "meat",
      "name": [
        "Maišytas",
        "Смешанный",
        "Mixed",
        "Mieszany"
      ],
      "price": 690,
      "page": 2,
      "description": [
        "Jautiena ir aviena.",
        "Говядина и баранина.",
        "Beef and lamb.",
        "Wołowina i jagnięcina."
      ]
    },
    {
      "id": "cheb-lamb",
      "category": "cheburekai",
      "group": "meat",
      "name": [
        "Aviena",
        "Баранина",
        "Lamb",
        "Jagnięcina"
      ],
      "price": 720,
      "page": 2
    },
    {
      "id": "cheese-mushroom",
      "category": "cheburekai",
      "group": "cheese",
      "name": [
        "Sūris ir grybai",
        "Сыр и грибы",
        "Cheese and mushrooms",
        "Ser i pieczarki"
      ],
      "price": 550,
      "page": 2
    },
    {
      "id": "cheese-two",
      "category": "cheburekai",
      "group": "cheese",
      "name": [
        "2 rūšių sūris",
        "Два вида сыра",
        "Two-cheese blend",
        "Dwa rodzaje sera"
      ],
      "price": 550,
      "page": 2
    },
    {
      "id": "cheese-salami",
      "category": "cheburekai",
      "group": "cheese",
      "name": [
        "Saliamis ir sūris",
        "Салями и сыр",
        "Salami and cheese",
        "Salami i ser"
      ],
      "price": 550,
      "page": 2
    },
    {
      "id": "cheese-mix",
      "category": "cheburekai",
      "group": "cheese",
      "name": [
        "Sūrio MIX’as su grybais",
        "Сырный микс с грибами",
        "Cheese mix with mushrooms",
        "Mix serów z pieczarkami"
      ],
      "price": 690,
      "page": 2,
      "description": [
        "Gouda, čederis, mocarela, grybai, marinuoti agurkai.",
        "Гауда, чеддер, моцарелла, грибы, маринованные огурцы.",
        "Gouda, cheddar, mozzarella, mushrooms, pickles.",
        "Gouda, cheddar, mozzarella, pieczarki, ogórki konserwowe."
      ]
    },
    {
      "id": "dumplings-fried",
      "category": "naminiai",
      "group": "dumplings",
      "name": [
        "Gruzdinti naminiai koldūnai",
        "Жареные домашние колдуны",
        "Fried homemade dumplings",
        "Smażone domowe kołduny"
      ],
      "price": 650,
      "page": 6,
      "image": "dumplings-fried.jpeg",
      "description": [
        "Su mėsa ir pikantišku padažu.",
        "С мясом и пикантным соусом.",
        "With meat and spicy sauce.",
        "Z mięsem i pikantnym sosem."
      ]
    },
    {
      "id": "dumplings-sourcream",
      "category": "naminiai",
      "group": "dumplings",
      "name": [
        "Virti koldūnai su grietine",
        "Варёные колдуны со сметаной",
        "Boiled dumplings with sour cream",
        "Gotowane kołduny ze śmietaną"
      ],
      "price": 650,
      "page": 6,
      "image": "dumplings-boiled.jpeg"
    },
    {
      "id": "dumplings-bacon",
      "category": "naminiai",
      "group": "dumplings",
      "name": [
        "Virti koldūnai su spirgučiais",
        "Варёные колдуны со шкварками",
        "Boiled dumplings with pork cracklings",
        "Gotowane kołduny ze skwarkami"
      ],
      "price": 690,
      "page": 6,
      "image": "dumplings-bacon.jpeg"
    },
    {
      "id": "baked-fries",
      "category": "naminiai",
      "group": "baked",
      "name": [
        "Užkeptos bulvytės su sūriu",
        "Запечённый картофель фри с сыром",
        "Baked fries with cheese",
        "Zapiekane frytki z serem"
      ],
      "price": 490,
      "page": 7,
      "image": "baked-fries.jpeg",
      "description": [
        "Su pikantišku padažu.",
        "С пикантным соусом.",
        "With spicy sauce.",
        "Z pikantnym sosem."
      ]
    },
    {
      "id": "baked-fries-bacon",
      "category": "naminiai",
      "group": "baked",
      "name": [
        "Užkeptos bulvytės su šonine ir sūriu",
        "Запечённый картофель фри с беконом и сыром",
        "Baked fries with bacon and cheese",
        "Zapiekane frytki z boczkiem i serem"
      ],
      "price": 590,
      "page": 7,
      "image": "baked-fries-bacon.jpeg",
      "description": [
        "Su pikantišku padažu.",
        "С пикантным соусом.",
        "With spicy sauce.",
        "Z pikantnym sosem."
      ]
    },
    {
      "id": "baked-dumplings",
      "category": "naminiai",
      "group": "baked",
      "name": [
        "Užkepti koldūnai su sūriu",
        "Запечённые колдуны с сыром",
        "Baked dumplings with cheese",
        "Zapiekane kołduny z serem"
      ],
      "price": 750,
      "page": 7,
      "image": "baked-dumplings.jpeg",
      "description": [
        "Gruzdinti, su padažu.",
        "Предварительно обжаренные, с соусом.",
        "Fried dumplings, baked with sauce.",
        "Smażone kołduny, zapiekane z sosem."
      ]
    },
    {
      "id": "baked-dumplings-bacon",
      "category": "naminiai",
      "group": "baked",
      "name": [
        "Užkepti koldūnai su šonine ir sūriu",
        "Запечённые колдуны с беконом и сыром",
        "Baked dumplings with bacon and cheese",
        "Zapiekane kołduny z boczkiem i serem"
      ],
      "price": 850,
      "page": 7,
      "image": "baked-dumplings-bacon.jpeg",
      "description": [
        "Gruzdinti, su padažu.",
        "Предварительно обжаренные, с соусом.",
        "Fried dumplings, baked with sauce.",
        "Smażone kołduny, zapiekane z sosem."
      ]
    },
    {
      "id": "potato-pork",
      "category": "bulviniai",
      "group": "potatoes",
      "name": [
        "Žemaičių blynai su kiauliena",
        "Жемайтские блины со свининой",
        "Samogitian pancakes with pork",
        "Placki żmudzkie z wieprzowiną"
      ],
      "price": 740,
      "page": 8,
      "image": "potato-meat.jpeg",
      "variants": [
        {
          "label": "half",
          "price": 400
        },
        {
          "label": "full",
          "price": 740
        }
      ]
    },
    {
      "id": "potato-chicken",
      "category": "bulviniai",
      "group": "potatoes",
      "name": [
        "Žemaičių blynai su vištiena",
        "Жемайтские блины с курицей",
        "Samogitian pancakes with chicken",
        "Placki żmudzkie z kurczakiem"
      ],
      "price": 760,
      "page": 8,
      "image": "potato-chicken.jpeg",
      "variants": [
        {
          "label": "half",
          "price": 420
        },
        {
          "label": "full",
          "price": 760
        }
      ]
    },
    {
      "id": "potato-mushroom",
      "category": "bulviniai",
      "group": "potatoes",
      "name": [
        "Žemaičių blynai su pievagrybiais",
        "Жемайтские блины с шампиньонами",
        "Samogitian pancakes with mushrooms",
        "Placki żmudzkie z pieczarkami"
      ],
      "price": 760,
      "page": 8,
      "image": "potato-mushrooms.jpeg",
      "variants": [
        {
          "label": "half",
          "price": 420
        },
        {
          "label": "full",
          "price": 760
        }
      ]
    },
    {
      "id": "potato-cheese",
      "category": "bulviniai",
      "group": "potatoes",
      "name": [
        "Bulvinukai su sūriu",
        "Картофельные оладьи с сыром",
        "Potato fritters with cheese",
        "Placuszki ziemniaczane z serem"
      ],
      "price": 760,
      "page": 8,
      "image": "potato-cheese.jpeg",
      "variants": [
        {
          "label": "half",
          "price": 420
        },
        {
          "label": "full",
          "price": 760
        }
      ]
    },
    {
      "id": "potato-kedainiai",
      "category": "bulviniai",
      "group": "potatoes",
      "name": [
        "Bulviniai blynai „Kėdainių“",
        "Картофельные блины «Кедайняй»",
        "Kėdainiai potato pancakes",
        "Placki ziemniaczane po kiejdańsku"
      ],
      "price": 740,
      "page": 8,
      "image": "potato-kedainiai.jpeg",
      "description": [
        "Su mėsa.",
        "С мясом.",
        "With meat.",
        "Z mięsem."
      ],
      "variants": [
        {
          "label": "half",
          "price": 400
        },
        {
          "label": "full",
          "price": 740
        }
      ]
    },
    {
      "id": "potato-crispy",
      "category": "bulviniai",
      "group": "potatoes",
      "name": [
        "Traškūs bulviniai blynai",
        "Хрустящие картофельные блины",
        "Crispy potato pancakes",
        "Chrupiące placki ziemniaczane"
      ],
      "price": 500,
      "page": 8,
      "image": "potatoes.jpeg",
      "description": [
        "Be mėsos.",
        "Без мяса.",
        "Without meat.",
        "Bez mięsa."
      ],
      "variants": [
        {
          "label": "half",
          "price": 320
        },
        {
          "label": "full",
          "price": 500
        }
      ]
    },
    {
      "id": "broth",
      "category": "sriubos",
      "group": "soups",
      "name": [
        "Natūralus vištienos sultinys",
        "Натуральный куриный бульон",
        "Natural chicken broth",
        "Naturalny bulion z kurczaka"
      ],
      "price": 250,
      "page": 7
    },
    {
      "id": "daily-soup",
      "category": "sriubos",
      "group": "soups",
      "name": [
        "Dienos sriuba",
        "Суп дня",
        "Soup of the day",
        "Zupa dnia"
      ],
      "price": 260,
      "page": 7,
      "description": [
        "Darbo dienomis iki 14 val.",
        "По рабочим дням до 14:00.",
        "Weekdays until 14:00.",
        "W dni robocze do 14:00."
      ]
    },
    {
      "id": "cold-soup",
      "category": "sriubos",
      "group": "soups",
      "name": [
        "Šaltibarščiai su bulvėmis",
        "Холодный свекольник с картофелем",
        "Cold beetroot soup with potatoes",
        "Chłodnik litewski z ziemniakami"
      ],
      "price": 450,
      "page": 7,
      "image": "soup.jpeg"
    },
    {
      "id": "fries",
      "category": "uzkandziai",
      "group": "snacks",
      "name": [
        "Gruzdintos bulvytės „FRI“",
        "Картофель фри",
        "French fries",
        "Frytki"
      ],
      "price": 350,
      "page": 5,
      "image": "fries.jpeg",
      "description": [
        "Su pomidorų padažu.",
        "С томатным соусом.",
        "With tomato sauce.",
        "Z sosem pomidorowym."
      ]
    },
    {
      "id": "onion-rings",
      "category": "uzkandziai",
      "group": "snacks",
      "name": [
        "Svogūnų žiedai",
        "Луковые кольца",
        "Onion rings",
        "Krążki cebulowe"
      ],
      "price": 450,
      "page": 5,
      "image": "onion-rings.jpeg",
      "description": [
        "12 vnt. · Su česnakiniu padažu.",
        "12 шт. · С чесночным соусом.",
        "12 pieces · With garlic sauce.",
        "12 szt. · Z sosem czosnkowym."
      ]
    },
    {
      "id": "calamari",
      "category": "uzkandziai",
      "group": "snacks",
      "name": [
        "Kalmarų žiedai",
        "Кольца кальмара",
        "Calamari rings",
        "Krążki kalmarów"
      ],
      "price": 550,
      "page": 5,
      "image": "calamari.jpeg",
      "description": [
        "12 vnt. · Su česnakiniu padažu.",
        "12 шт. · С чесночным соусом.",
        "12 pieces · With garlic sauce.",
        "12 szt. · Z sosem czosnkowym."
      ]
    },
    {
      "id": "chicken-fingers",
      "category": "uzkandziai",
      "group": "snacks",
      "name": [
        "Vištienos filė piršteliai",
        "Куриные палочки из филе",
        "Chicken fillet fingers",
        "Paluszki z filetu z kurczaka"
      ],
      "price": 650,
      "page": 5,
      "image": "chicken-fingers.jpeg",
      "description": [
        "8 vnt. · Su pikantišku padažu.",
        "8 шт. · С пикантным соусом.",
        "8 pieces · With spicy sauce.",
        "8 szt. · Z pikantnym sosem."
      ]
    },
    {
      "id": "bread-cheese",
      "category": "uzkandziai",
      "group": "snacks",
      "name": [
        "Kepta duona sūrio padaže",
        "Жареный хлеб в сырном соусе",
        "Fried bread in cheese sauce",
        "Smażony chleb w sosie serowym"
      ],
      "price": 550,
      "page": 5,
      "image": "bread-cheese.jpeg"
    },
    {
      "id": "bread-sauce",
      "category": "uzkandziai",
      "group": "snacks",
      "name": [
        "Kepta duona su sūrio padažu",
        "Жареный хлеб с сырным соусом",
        "Fried bread with cheese sauce",
        "Smażony chleb z sosem serowym"
      ],
      "price": 550,
      "page": 5,
      "image": "bread-sauce.jpeg",
      "description": [
        "Padažas atskirai.",
        "Соус отдельно.",
        "Sauce served separately.",
        "Sos osobno."
      ]
    },
    {
      "id": "sharing-platter",
      "category": "uzkandziai",
      "group": "sharing",
      "name": [
        "Užkandžių rinkinys",
        "Ассорти закусок",
        "Sharing platter",
        "Zestaw przekąsek"
      ],
      "price": 1850,
      "page": 6,
      "image": "snack-platter.jpeg",
      "description": [
        "Kepta duona, svogūnų ir kalmarų žiedai, sūris, kiaulienos lašiniai, šaltai rūkytas saliamis, traškučiai, alyvuogės, marinuoti agurkėliai, padažas.",
        "Жареный хлеб, луковые кольца и кольца кальмара, сыр, свиное сало, салями холодного копчения, чипсы, оливки, маринованные огурцы, соус.",
        "Fried bread, onion and calamari rings, cheese, pork fatback, cold-smoked salami, crisps, olives, pickles, sauce.",
        "Smażony chleb, krążki cebulowe i kalmarowe, ser, słonina wieprzowa, salami wędzone na zimno, chipsy, oliwki, ogórki konserwowe, sos."
      ]
    },
    {
      "id": "kids-fries",
      "category": "vaikams",
      "group": "kids",
      "name": [
        "Bulvytės „FRI“ su pomidorų padažu",
        "Картофель фри с томатным соусом",
        "Fries with tomato sauce",
        "Frytki z sosem pomidorowym"
      ],
      "price": 350,
      "page": 3,
      "image": "kids-fries.jpeg"
    },
    {
      "id": "kids-balls",
      "category": "vaikams",
      "group": "kids",
      "name": [
        "Bulvių ir vištienos rutuliukai",
        "Картофельно-куриные шарики",
        "Potato and chicken balls",
        "Kulki ziemniaczano-drobiowe"
      ],
      "price": 490,
      "page": 3,
      "image": "kids-balls.jpeg",
      "description": [
        "Be padažo.",
        "Без соуса.",
        "No sauce.",
        "Bez sosu."
      ]
    },
    {
      "id": "kids-strips",
      "category": "vaikams",
      "group": "kids",
      "name": [
        "Vištienos filė juostelės su bulvytėmis",
        "Куриные стрипсы с картофелем фри",
        "Chicken strips with fries",
        "Polędwiczki z kurczaka z frytkami"
      ],
      "price": 590,
      "page": 3,
      "image": "kids-strips.jpeg",
      "description": [
        "Su agurkais ir pomidorų padažu.",
        "С огурцами и томатным соусом.",
        "With cucumber and tomato sauce.",
        "Z ogórkami i sosem pomidorowym."
      ]
    },
    {
      "id": "kids-sausages",
      "category": "vaikams",
      "group": "kids",
      "name": [
        "Pieniškos dešrelės su bulvytėmis",
        "Молочные сосиски с картофелем фри",
        "Sausages with fries",
        "Parówki z frytkami"
      ],
      "price": 550,
      "page": 3,
      "image": "kids-sausages.jpeg",
      "description": [
        "Su agurkais ir pomidorų padažu.",
        "С огурцами и томатным соусом.",
        "With cucumber and tomato sauce.",
        "Z ogórkami i sosem pomidorowym."
      ]
    },
    {
      "id": "pastry",
      "category": "desertai",
      "group": "desserts",
      "name": [
        "Žagarėliai su šokolado ir karamelės padažu",
        "Хворост с шоколадным и карамельным соусом",
        "Pastry twists with chocolate and caramel sauce",
        "Faworki z sosem czekoladowym i karmelowym"
      ],
      "price": 490,
      "page": 4,
      "image": "dessert.jpeg"
    },
    {
      "id": "pastry-icecream",
      "category": "desertai",
      "group": "desserts",
      "name": [
        "Žagarėliai su ledais ir padažu",
        "Хворост с мороженым и соусом",
        "Pastry twists with ice cream and sauce",
        "Faworki z lodami i sosem"
      ],
      "price": 550,
      "page": 4,
      "image": "dessert-icecream.jpeg"
    },
    {
      "id": "icecream-cherry",
      "category": "desertai",
      "group": "desserts",
      "name": [
        "Ledai su vyšnių užpilu",
        "Мороженое с вишнёвым топпингом",
        "Ice cream with cherry topping",
        "Lody z polewą wiśniową"
      ],
      "price": 390,
      "page": 4,
      "image": "icecream-cherry.jpeg"
    },
    {
      "id": "icecream-chocolate",
      "category": "desertai",
      "group": "desserts",
      "name": [
        "Ledai su šokolado užpilu",
        "Мороженое с шоколадным топпингом",
        "Ice cream with chocolate topping",
        "Lody z polewą czekoladową"
      ],
      "price": 390,
      "page": 4,
      "image": "icecream-chocolate.jpeg"
    },
    {
      "id": "icecream-caramel",
      "category": "desertai",
      "group": "desserts",
      "name": [
        "Ledai su karamelės užpilu",
        "Мороженое с карамельным топпингом",
        "Ice cream with caramel topping",
        "Lody z polewą karmelową"
      ],
      "price": 390,
      "page": 4,
      "image": "icecream-caramel.jpeg"
    },
    {
      "id": "tea-seabuckthorn",
      "category": "gerimai",
      "group": "tea",
      "name": [
        "Šaltalankių ir imbierų arbata",
        "Облепихово-имбирный чай",
        "Sea buckthorn and ginger tea",
        "Herbata z rokitnikiem i imbirem"
      ],
      "price": 450,
      "page": 9,
      "image": "tea-seabuckthorn.jpeg",
      "description": [
        "600 ml",
        "600 мл",
        "600 ml",
        "600 ml"
      ]
    },
    {
      "id": "tea-brewed",
      "category": "gerimai",
      "group": "tea",
      "name": [
        "Plikyta arbata",
        "Заварной чай",
        "Brewed tea",
        "Herbata parzona"
      ],
      "price": 350,
      "page": 9,
      "image": "tea-brewed.jpeg",
      "description": [
        "600 ml · Juoda, žalia arba vaisinė.",
        "600 мл · Чёрный, зелёный или фруктовый.",
        "600 ml · Black, green or fruit.",
        "600 ml · Czarna, zielona lub owocowa."
      ]
    },
    {
      "id": "tea-passionfruit",
      "category": "gerimai",
      "group": "tea",
      "name": [
        "Pasiflorų arbata",
        "Чай с маракуйей",
        "Passion fruit tea",
        "Herbata z marakują"
      ],
      "price": 450,
      "page": 9,
      "image": "tea-passionfruit.jpeg",
      "description": [
        "600 ml",
        "600 мл",
        "600 ml",
        "600 ml"
      ]
    },
    {
      "id": "tea-raspberry",
      "category": "gerimai",
      "group": "tea",
      "name": [
        "Aviečių arbata",
        "Малиновый чай",
        "Raspberry tea",
        "Herbata malinowa"
      ],
      "price": 450,
      "page": 9,
      "image": "tea-raspberry.jpeg",
      "description": [
        "600 ml",
        "600 мл",
        "600 ml",
        "600 ml"
      ]
    },
    {
      "id": "tea-bag",
      "image": "drinks/cards/tea-bag.jpg",
      "category": "gerimai",
      "group": "tea",
      "name": [
        "Arbata iš pakelio",
        "Чай в пакетике",
        "Tea bag",
        "Herbata w torebce"
      ],
      "price": 120,
      "page": 9,
      "description": [
        "350 ml · Juoda, žalia arba vaisinė.",
        "350 мл · Чёрный, зелёный или фруктовый.",
        "350 ml · Black, green or fruit.",
        "350 ml · Czarna, zielona lub owocowa."
      ]
    },
    {
      "id": "coffee-black",
      "image": "drinks/cards/coffee-black.jpg",
      "category": "gerimai",
      "group": "coffee",
      "name": [
        "Kava juoda",
        "Чёрный кофе",
        "Black coffee",
        "Czarna kawa"
      ],
      "price": 220,
      "page": 9
    },
    {
      "id": "espresso",
      "image": "drinks/cards/espresso.jpg",
      "category": "gerimai",
      "group": "coffee",
      "name": [
        "Espresso",
        "Эспрессо",
        "Espresso",
        "Espresso"
      ],
      "price": 220,
      "page": 9
    },
    {
      "id": "latte",
      "image": "drinks/cards/latte.jpg",
      "category": "gerimai",
      "group": "coffee",
      "name": [
        "Latte",
        "Латте",
        "Latte",
        "Latte"
      ],
      "price": 250,
      "page": 9
    },
    {
      "id": "cappuccino",
      "image": "drinks/cards/cappuccino.jpg",
      "category": "gerimai",
      "group": "coffee",
      "name": [
        "Cappuccino",
        "Капучино",
        "Cappuccino",
        "Cappuccino"
      ],
      "price": 250,
      "page": 9
    },
    {
      "id": "decaf",
      "image": "drinks/cards/decaf.jpg",
      "category": "gerimai",
      "group": "coffee",
      "name": [
        "Kava be kofeino",
        "Кофе без кофеина",
        "Decaf coffee",
        "Kawa bezkofeinowa"
      ],
      "price": 250,
      "page": 9
    },
    {
      "id": "orange-juice",
      "image": "drinks/cards/orange-juice.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Apelsinų sultys",
        "Апельсиновый сок",
        "Orange juice",
        "Sok pomarańczowy"
      ],
      "price": 300,
      "page": 10
    },
    {
      "id": "apple-juice",
      "image": "drinks/cards/apple-juice.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Obuolių sultys",
        "Яблочный сок",
        "Apple juice",
        "Sok jabłkowy"
      ],
      "price": 250,
      "page": 10
    },
    {
      "id": "tomato-juice",
      "image": "drinks/cards/tomato-juice.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Pomidorų sultys",
        "Томатный сок",
        "Tomato juice",
        "Sok pomidorowy"
      ],
      "price": 250,
      "page": 10
    },
    {
      "id": "pepsi",
      "image": "drinks/cards/pepsi.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Pepsi",
        "Pepsi",
        "Pepsi",
        "Pepsi"
      ],
      "price": 180,
      "page": 10,
      "description": [
        "330 ml",
        "330 мл",
        "330 ml",
        "330 ml"
      ]
    },
    {
      "id": "7up",
      "image": "drinks/cards/7up.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "7UP",
        "7UP",
        "7UP",
        "7UP"
      ],
      "price": 180,
      "page": 10,
      "description": [
        "330 ml",
        "330 мл",
        "330 ml",
        "330 ml"
      ]
    },
    {
      "id": "mirinda",
      "image": "drinks/cards/mirinda.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Mirinda",
        "Mirinda",
        "Mirinda",
        "Mirinda"
      ],
      "price": 180,
      "page": 10,
      "description": [
        "330 ml",
        "330 мл",
        "330 ml",
        "330 ml"
      ]
    },
    {
      "id": "kvass",
      "image": "drinks/cards/kvass.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Gira „Vilkmergės“",
        "Квас «Vilkmergės»",
        "Vilkmergės kvass",
        "Kwas chlebowy Vilkmergės"
      ],
      "price": 280,
      "page": 10,
      "description": [
        "400 ml",
        "400 мл",
        "400 ml",
        "400 ml"
      ]
    },
    {
      "id": "kvass-draft",
      "image": "drinks/cards/kvass-draft.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Pilstoma gira „TAURAS“",
        "Разливной квас «TAURAS»",
        "TAURAS draught kvass",
        "Kwas chlebowy z beczki TAURAS"
      ],
      "price": 330,
      "page": 10,
      "description": [
        "500 ml",
        "500 мл",
        "500 ml",
        "500 ml"
      ]
    },
    {
      "id": "water-sparkling",
      "image": "drinks/cards/water-sparkling.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Gazuotas vanduo",
        "Газированная вода",
        "Sparkling water",
        "Woda gazowana"
      ],
      "price": 120,
      "page": 10,
      "description": [
        "500 ml",
        "500 мл",
        "500 ml",
        "500 ml"
      ]
    },
    {
      "id": "water-still",
      "image": "drinks/cards/water-still.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Negazuotas vanduo",
        "Негазированная вода",
        "Still water",
        "Woda niegazowana"
      ],
      "price": 120,
      "page": 10,
      "description": [
        "500 ml",
        "500 мл",
        "500 ml",
        "500 ml"
      ]
    },
    {
      "id": "cult",
      "image": "drinks/cards/cult.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Energetinis gėrimas CULT",
        "Энергетический напиток CULT",
        "CULT energy drink",
        "Napój energetyczny CULT"
      ],
      "price": 200,
      "page": 10,
      "age": 18
    },
    {
      "id": "beer-free",
      "image": "drinks/cards/beer-free.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "soft",
      "name": [
        "Nealkoholinis alus „Vilkmergės“",
        "Безалкогольное пиво «Vilkmergės»",
        "Vilkmergės non-alcoholic beer",
        "Piwo bezalkoholowe Vilkmergės"
      ],
      "price": 360,
      "page": 10,
      "age": 18
    },
    {
      "id": "lager",
      "image": "drinks/cards/lager.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "beer",
      "name": [
        "„Vilkmergės Premium lager“",
        "«Vilkmergės Premium lager»",
        "Vilkmergės Premium lager",
        "Vilkmergės Premium lager"
      ],
      "price": 440,
      "page": 11,
      "description": [
        "400 ml",
        "400 мл",
        "400 ml",
        "400 ml"
      ],
      "age": 20
    },
    {
      "id": "dark-beer",
      "image": "drinks/cards/dark-beer.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "beer",
      "name": [
        "„Vilkmergės“ tamsusis",
        "«Vilkmergės» тёмное",
        "Vilkmergės dark beer",
        "Vilkmergės ciemne"
      ],
      "price": 440,
      "page": 11,
      "description": [
        "400 ml",
        "400 мл",
        "400 ml",
        "400 ml"
      ],
      "age": 20
    },
    {
      "id": "cider",
      "image": "drinks/cards/cider.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "beer",
      "name": [
        "Vilkmergės CRAFT sidras",
        "Сидр Vilkmergės CRAFT",
        "Vilkmergės CRAFT cider",
        "Cydr Vilkmergės CRAFT"
      ],
      "price": 460,
      "page": 11,
      "description": [
        "obuolių, pusiau sausas · 400 ml",
        "яблочный, полусухой · 400 мл",
        "apple, semi-dry · 400 ml",
        "jabłkowy, półwytrawny · 400 ml"
      ],
      "age": 20
    },
    {
      "id": "cider-rose",
      "image": "drinks/cards/cider-rose.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "beer",
      "name": [
        "Vilkmergės ROSÉ sidras",
        "Сидр Vilkmergės ROSÉ",
        "Vilkmergės ROSÉ cider",
        "Cydr Vilkmergės ROSÉ"
      ],
      "price": 460,
      "page": 11,
      "description": [
        "pusiau sausas · 500 ml",
        "полусухой · 500 мл",
        "semi-dry · 500 ml",
        "półwytrawny · 500 ml"
      ],
      "age": 20
    },
    {
      "id": "cider-saldus",
      "image": "drinks/cards/cider-saldus.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "beer",
      "name": [
        "Vilkmergės SALDUS sidras",
        "Сидр Vilkmergės SALDUS",
        "Vilkmergės SALDUS cider",
        "Cydr Vilkmergės SALDUS"
      ],
      "price": 460,
      "page": 11,
      "description": [
        "desertinių obuolių · 500 ml",
        "сладкий, из десертных яблок · 500 мл",
        "sweet, dessert apple · 500 ml",
        "słodki, z deserowych jabłek · 500 ml"
      ],
      "age": 20
    },
    {
      "id": "cider-cranberry",
      "image": "drinks/cards/cider-cranberry.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "beer",
      "name": [
        "Vilkmergės CRAFT spanguolių sidras",
        "Сидр Vilkmergės CRAFT клюквенный",
        "Vilkmergės CRAFT cranberry cider",
        "Cydr Vilkmergės CRAFT żurawinowy"
      ],
      "price": 460,
      "page": 11,
      "description": [
        "pusiau sausas · 500 ml",
        "полусухой · 500 мл",
        "semi-dry · 500 ml",
        "półwytrawny · 500 ml"
      ],
      "age": 20
    },
    {
      "id": "colpasso",
      "image": "drinks/cards/colpasso.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "wine",
      "name": [
        "Baltasis sausas „COLPASSO“",
        "Белое сухое «COLPASSO»",
        "COLPASSO dry white",
        "Białe wytrawne COLPASSO"
      ],
      "price": 550,
      "page": 11,
      "variants": [
        {
          "label": "150 ml",
          "price": 550
        },
        {
          "label": "750 ml",
          "price": 2200
        }
      ],
      "age": 20
    },
    {
      "id": "preciso",
      "image": "drinks/cards/preciso.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "wine",
      "name": [
        "Raudonasis sausas „PRECISO“",
        "Красное сухое «PRECISO»",
        "PRECISO dry red",
        "Czerwone wytrawne PRECISO"
      ],
      "price": 570,
      "page": 11,
      "variants": [
        {
          "label": "150 ml",
          "price": 570
        },
        {
          "label": "750 ml",
          "price": 2400
        }
      ],
      "age": 20
    },
    {
      "id": "kagor",
      "image": "drinks/cards/kagor.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "wine",
      "name": [
        "Raudonas saldus „KAGOR“",
        "Красное сладкое «KAGOR»",
        "KAGOR sweet red",
        "Czerwone słodkie KAGOR"
      ],
      "price": 520,
      "page": 11,
      "variants": [
        {
          "label": "150 ml",
          "price": 520
        },
        {
          "label": "750 ml",
          "price": 2000
        }
      ],
      "age": 20
    },
    {
      "id": "prosecco",
      "image": "drinks/cards/prosecco.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "wine",
      "name": [
        "Putojantis „Escanza PROSECCO“",
        "Игристое «Escanza PROSECCO»",
        "Escanza PROSECCO sparkling wine",
        "Musujące Escanza PROSECCO"
      ],
      "price": 550,
      "page": 11,
      "variants": [
        {
          "label": "150 ml",
          "price": 550
        },
        {
          "label": "750 ml",
          "price": 2200
        }
      ],
      "age": 20
    },
    {
      "id": "bosca",
      "image": "drinks/cards/bosca.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "wine",
      "name": [
        "Putojantis saldus „BOSCA“",
        "Игристое сладкое «BOSCA»",
        "BOSCA sweet sparkling wine",
        "Słodkie musujące BOSCA"
      ],
      "price": 390,
      "page": 11,
      "variants": [
        {
          "label": "150 ml",
          "price": 390
        },
        {
          "label": "750 ml",
          "price": 1300
        }
      ],
      "age": 20
    },
    {
      "id": "mulled-wine",
      "image": "drinks/cards/mulled-wine.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "wine",
      "name": [
        "Karštas vynas",
        "Глинтвейн",
        "Mulled wine",
        "Grzane wino"
      ],
      "price": 540,
      "page": 11,
      "age": 20
    },
    {
      "id": "vodka",
      "image": "drinks/cards/vodka.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "spirits",
      "name": [
        "Degtinė LITHUANIAN AUKSINĖ",
        "Водка LITHUANIAN AUKSINĖ",
        "LITHUANIAN AUKSINĖ vodka",
        "Wódka LITHUANIAN AUKSINĖ"
      ],
      "price": 350,
      "page": 11,
      "variants": [
        {
          "label": "40 ml",
          "price": 350
        },
        {
          "label": "500 ml",
          "price": 3000
        }
      ],
      "age": 20
    },
    {
      "id": "whiskey",
      "image": "drinks/cards/whiskey.jpg",
      "fit": "contain",
      "category": "gerimai",
      "group": "spirits",
      "name": [
        "Viskis JACK DANIEL’S",
        "Виски JACK DANIEL’S",
        "JACK DANIEL’S whiskey",
        "Whiskey JACK DANIEL’S"
      ],
      "price": 460,
      "page": 11,
      "variants": [
        {
          "label": "40 ml",
          "price": 460
        },
        {
          "label": "500 ml",
          "price": 4000
        }
      ],
      "age": 20
    }
  ],
  "extras": {
    "cheburekai": [
      {
        "name": [
          "Grybai",
          "Грибы",
          "Mushrooms",
          "Pieczarki"
        ],
        "price": 100
      },
      {
        "name": [
          "Jalapenai",
          "Халапеньо",
          "Jalapeños",
          "Jalapeño"
        ],
        "price": 80
      },
      {
        "name": [
          "Saliamis",
          "Салями",
          "Salami",
          "Salami"
        ],
        "price": 100
      },
      {
        "name": [
          "Marinuoti agurkai",
          "Маринованные огурцы",
          "Pickles",
          "Ogórki konserwowe"
        ],
        "price": 80
      },
      {
        "name": [
          "Sūris",
          "Сыр",
          "Cheese",
          "Ser"
        ],
        "price": 100
      },
      {
        "name": [
          "Daugiau mėsos",
          "Больше мяса",
          "Extra meat",
          "Więcej mięsa"
        ],
        "price": 100
      },
      {
        "name": [
          "2 rūšių sūris",
          "Два вида сыра",
          "Two-cheese blend",
          "Dwa rodzaje sera"
        ],
        "price": 120
      }
    ],
    "naminiai": [
      {
        "name": [
          "Jalapenai",
          "Халапеньо",
          "Jalapeños",
          "Jalapeño"
        ],
        "price": 80
      },
      {
        "name": [
          "Kepinti svogūnų dribsniai",
          "Жареный хрустящий лук",
          "Crispy fried onions",
          "Prażona cebulka"
        ],
        "price": 60
      }
    ],
    "bulviniai": [
      {
        "name": [
          "Grietinė",
          "Сметана",
          "Sour cream",
          "Śmietana"
        ],
        "price": 0
      },
      {
        "name": [
          "Spirgučiai ir grietinė",
          "Шкварки и сметана",
          "Pork cracklings and sour cream",
          "Skwarki i śmietana"
        ],
        "price": 40
      },
      {
        "name": [
          "Pievagrybių padažas",
          "Грибной соус",
          "Mushroom sauce",
          "Sos pieczarkowy"
        ],
        "price": 60
      }
    ],
    "uzkandziai": [
      {
        "name": [
          "Česnakinis padažas",
          "Чесночный соус",
          "Garlic sauce",
          "Sos czosnkowy"
        ],
        "price": 100
      },
      {
        "name": [
          "Pikantiškas padažas",
          "Пикантный соус",
          "Spicy sauce",
          "Sos pikantny"
        ],
        "price": 100
      },
      {
        "name": [
          "Pomidorų padažas",
          "Томатный соус",
          "Tomato sauce",
          "Sos pomidorowy"
        ],
        "price": 100
      }
    ]
  }
};
