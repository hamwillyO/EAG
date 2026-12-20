// Niveau FACILE : contenu repris du document « EAG Luxembourg – Groupe A2 : entraînement au format réel »
window.EAG = window.EAG || {};
EAG.data = EAG.data || {};

EAG.data.facile = {
  numerique: [
    {
      nom: 'Série 1',
      annexes: [
        { titre: 'Annexe 1 : Chiffre d’affaires', type: 'table',
          head: ['Indicateur', '2021', '2022', '2023', '2024'],
          rows: [
            ['Chiffre d’affaires (M€)', '800', '850', '820', '870'],
            ['Croissance du CA', '–', '6,2 %', '-3,5 %', '6,1 %'],
            ['Résultat net (M€)', '56', '94', '49', '61'],
            ['Marge nette', '7,0 %', '11,1 %', '6,0 %', '7,0 %']
          ] },
        { titre: 'Annexe 2 : Bilan comptable', type: 'table',
          head: ['Actif', 'M€', 'Passif', 'M€'],
          rows: [
            ['Immobilisations', '740', 'Capitaux propres', '530'],
            ['Stocks', '110', 'Dettes financières', '110'],
            ['Créances clients', '140', 'Dettes fournisseurs', '440'],
            ['Trésorerie', '90', '', ''],
            ['Total actif', '1 080', 'Total passif', '1 080']
          ], totalRow: true },
        { titre: 'Annexe 3 : Utilisation des fonds', type: 'table',
          head: ['Poste', 'Montant (k€)'],
          rows: [['Matériel', '240'], ['Personnel', '440'], ['Marketing', '560'], ['Formation', '380'], ['Autres', '430'], ['Total', '2 050']],
          totalRow: true },
        { titre: 'Annexe 4 : Parts de marché', type: 'pie',
          data: [['Altis', 31], ['Borea', 27], ['Cirrus', 15], ['Delmar', 14], ['Eolia', 13]] },
        { titre: 'Annexe 5 : Employés et clients par région', type: 'table',
          head: ['Région', 'Employés', 'Clients'],
          rows: [['Nord', '165', '5 500'], ['Centre', '230', '2 350'], ['Sud', '285', '2 300'], ['Total', '680', '10 150']],
          totalRow: true }
      ],
      questions: [
        { q: 'Les deux plus grandes entreprises réunies détiennent plus de 50 % du marché.', a: 'V', e: '(annexe 4) 31 + 27 = 58 %.' },
        { q: 'Entre 2021 et 2024, le CA a augmenté de plus de 5 %.', a: 'V', e: '(annexe 1) (870 − 800) ÷ 800 = 8,8 %.' },
        { q: 'Altis détient plus du quart du marché.', a: 'V', e: '(annexe 4) Altis : 31 %.' },
        { q: 'Sur l’ensemble des régions, il y a en moyenne plus de 16 clients par employé.', a: 'F', e: '(annexe 5) 10 150 ÷ 680 = 14,9.' },
        { q: 'Le poste Formation représente plus de 16 % du total.', a: 'V', e: '(annexe 3) 380 ÷ 2050 = 18,5 %.' },
        { q: 'Les capitaux propres représentent plus de 45 % du total du passif.', a: 'V', e: '(annexe 2) 530 ÷ 1080 = 49,1 %.' },
        { q: 'C’est dans la région Nord que le nombre de clients par employé est le plus élevé.', a: 'V', e: '(annexe 5) Clients par employé : Nord 33,3, Centre 10,2, Sud 8,1.' },
        { q: 'Borea détient exactement deux fois plus de parts que Eolia.', a: 'F', e: '(annexe 4) 27 % contre 13 % : ratio 2,1.' },
        { q: 'Le poste Personnel est le plus élevé.', a: 'F', e: '(annexe 3) Montants : Matériel 240, Personnel 440, Marketing 560, Formation 380, Autres 430.' },
        { q: 'Les dépenses de matériel ont été financées par un emprunt.', a: 'I', e: '(annexe 3) Le tableau ne dit pas comment les dépenses ont été financées.' },
        { q: 'La région Sud recrutera du personnel l’an prochain.', a: 'I', e: '(annexe 5) Aucune information sur de futurs recrutements.' },
        { q: 'Marketing et Formation réunis dépassent le poste Matériel.', a: 'V', e: '(annexe 3) 560 + 380 = 940 contre 240.' },
        { q: 'Le chiffre d’affaires a augmenté chaque année.', a: 'F', e: '(annexe 1) CA : 800, 850, 820, 870 M€.' },
        { q: 'L’évolution du CA en 2023 s’explique par la perte d’un grand client.', a: 'I', e: '(annexe 1) Le tableau n’indique aucune cause.' },
        { q: 'Les dettes (financières et fournisseurs) représentent plus de 48 % du total du passif.', a: 'V', e: '(annexe 2) (110 + 440) ÷ 1080 = 550 ÷ 1080 = 50,9 %.' },
        { q: 'L’entreprise a des difficultés à payer ses fournisseurs.', a: 'I', e: '(annexe 2) Le bilan ne permet pas de conclure sur les retards de paiement.' },
        { q: 'Les immobilisations représentent plus de la moitié de l’actif.', a: 'V', e: '(annexe 2) 740 ÷ 1080 = 68,5 %.' },
        { q: 'Le résultat net de 2024 est supérieur à celui de 2023.', a: 'V', e: '(annexe 1) 61 contre 49 M€.' }
      ]
    },
    {
      nom: 'Série 2',
      annexes: [
        { titre: 'Annexe 1 : Chiffre d’affaires', type: 'table',
          head: ['Indicateur', '2021', '2022', '2023', '2024'],
          rows: [
            ['Chiffre d’affaires (M€)', '800', '830', '900', '970'],
            ['Croissance du CA', '–', '3,8 %', '8,4 %', '7,8 %'],
            ['Résultat net (M€)', '48', '58', '90', '78'],
            ['Marge nette', '6,0 %', '7,0 %', '10,0 %', '8,0 %']
          ] },
        { titre: 'Annexe 2 : Bilan comptable', type: 'table',
          head: ['Actif', 'M€', 'Passif', 'M€'],
          rows: [
            ['Immobilisations', '580', 'Capitaux propres', '570'],
            ['Stocks', '140', 'Dettes financières', '150'],
            ['Créances clients', '220', 'Dettes fournisseurs', '270'],
            ['Trésorerie', '50', '', ''],
            ['Total actif', '990', 'Total passif', '990']
          ], totalRow: true },
        { titre: 'Annexe 3 : Utilisation des fonds', type: 'table',
          head: ['Poste', 'Montant (k€)'],
          rows: [['Matériel', '350'], ['Personnel', '160'], ['Marketing', '510'], ['Formation', '560'], ['Autres', '470'], ['Total', '2 050']],
          totalRow: true },
        { titre: 'Annexe 4 : Parts de marché', type: 'pie',
          data: [['Novaris', 34], ['Optima', 26], ['Prisma', 25], ['Quantis', 12], ['Rivalis', 3]] },
        { titre: 'Annexe 5 : Employés et clients par région', type: 'table',
          head: ['Région', 'Employés', 'Clients'],
          rows: [['Nord', '395', '3 100'], ['Centre', '235', '5 750'], ['Sud', '260', '4 750'], ['Total', '890', '13 600']],
          totalRow: true }
      ],
      questions: [
        { q: 'Optima détient exactement deux fois plus de parts que Rivalis.', a: 'F', e: '(annexe 4) 26 % contre 3 % : ratio 8,7.' },
        { q: 'Les capitaux propres représentent plus de 59 % du total du passif.', a: 'F', e: '(annexe 2) 570 ÷ 990 = 57,6 %.' },
        { q: 'Les dépenses de matériel ont été financées par un emprunt.', a: 'I', e: '(annexe 3) Le tableau ne dit pas comment les dépenses ont été financées.' },
        { q: 'Les deux plus grandes entreprises réunies détiennent plus de 50 % du marché.', a: 'V', e: '(annexe 4) 34 + 26 = 60 %.' },
        { q: 'Le chiffre d’affaires a augmenté chaque année.', a: 'V', e: '(annexe 1) CA : 800, 830, 900, 970 M€.' },
        { q: 'C’est dans la région Centre que le nombre de clients par employé est le plus élevé.', a: 'V', e: '(annexe 5) Clients par employé : Nord 7,8, Centre 24,5, Sud 18,3.' },
        { q: 'La région Sud recrutera du personnel l’an prochain.', a: 'I', e: '(annexe 5) Aucune information sur de futurs recrutements.' },
        { q: 'Le poste Formation représente plus de 29 % du total.', a: 'F', e: '(annexe 3) 560 ÷ 2050 = 27,3 %.' },
        { q: 'Les immobilisations représentent plus de la moitié de l’actif.', a: 'V', e: '(annexe 2) 580 ÷ 990 = 58,6 %.' },
        { q: 'Le résultat net de 2024 est supérieur à celui de 2023.', a: 'F', e: '(annexe 1) 78 contre 90 M€.' },
        { q: 'L’évolution du CA en 2023 s’explique par la perte d’un grand client.', a: 'I', e: '(annexe 1) Le tableau n’indique aucune cause.' },
        { q: 'Entre 2021 et 2024, le CA a augmenté de plus de 24 %.', a: 'F', e: '(annexe 1) (970 − 800) ÷ 800 = 21,2 %.' },
        { q: 'L’entreprise a des difficultés à payer ses fournisseurs.', a: 'I', e: '(annexe 2) Le bilan ne permet pas de conclure sur les retards de paiement.' },
        { q: 'Sur l’ensemble des régions, il y a en moyenne plus de 13 clients par employé.', a: 'V', e: '(annexe 5) 13 600 ÷ 890 = 15,3.' },
        { q: 'Novaris détient plus du quart du marché.', a: 'V', e: '(annexe 4) Novaris : 34 %.' },
        { q: 'Marketing et Formation réunis dépassent le poste Matériel.', a: 'V', e: '(annexe 3) 510 + 560 = 1070 contre 350.' },
        { q: 'Les dettes (financières et fournisseurs) représentent plus de 46 % du total du passif.', a: 'F', e: '(annexe 2) (150 + 270) ÷ 990 = 420 ÷ 990 = 42,4 %.' },
        { q: 'Le poste Personnel est le plus élevé.', a: 'F', e: '(annexe 3) Montants : Matériel 350, Personnel 160, Marketing 510, Formation 560, Autres 470.' }
      ]
    }
  ],

  verbal: [
    {
      nom: 'Série 1',
      annexes: [
        { titre: 'Annexe 1 – Présentation de l’entreprise', type: 'text',
          texte: 'Orlane Conseil est une société de conseil fondée en 2009 à Luxembourg. Elle emploie 180 personnes réparties sur trois sites : Luxembourg, Esch-sur-Alzette et Metz. Son activité principale est le conseil en organisation pour les administrations publiques ; elle propose également, depuis 2018, des formations en gestion de projet. Le chiffre d’affaires de 2024 s’élève à 24 millions d’euros. Une ouverture de bureau à Bruxelles est à l’étude, sans décision à ce jour.' },
        { titre: 'Annexe 2 – Les dirigeants', type: 'text',
          texte: 'Le comité de direction comprend quatre postes. La directrice générale, Mme Ferrand, est ingénieure de formation. Le directeur financier, M. Lang, est titulaire d’un master en finance et travaille dans l’entreprise depuis 2012. Le directeur des ressources humaines, M. Gomes, est juriste. Le poste de directeur commercial est vacant depuis mars.' },
        { titre: 'Annexe 3 – Qui décide quoi', type: 'text',
          texte: 'Les décisions d’investissement supérieures à 100 000 € sont prises par le comité de direction, à la majorité. Entre 20 000 € et 100 000 €, la décision revient à la directrice générale seule. En dessous de 20 000 €, chaque directeur décide pour son service. Toute décision concernant le recrutement d’un cadre nécessite l’accord du directeur des ressources humaines.' },
        { titre: 'Annexe 4 – Règles de communication', type: 'text',
          texte: 'Les e-mails adressés à des clients doivent recevoir une réponse sous 48 heures ouvrables. Les réclamations écrites sont traitées par le service qualité, qui répond sous 5 jours ouvrables. Les appels téléphoniques ne sont pas enregistrés.' },
        { titre: 'Annexe 5 – Historique', type: 'text',
          texte: 'En 2015, l’entreprise a déménagé dans de nouveaux locaux au centre de Luxembourg. L’ouverture du site d’Esch-sur-Alzette date de 2017 et celle du site de Metz de 2021. Le nombre de salariés a doublé entre 2015 et 2021. Un plan de modernisation informatique est prévu pour 2026.' }
      ],
      questions: [
        { q: 'Le recrutement d’un cadre peut se faire sans l’accord du directeur des ressources humaines.', a: 'F', e: '(annexe 3) Son accord est nécessaire.' },
        { q: 'Une réclamation écrite reçoit une réponse sous 5 jours ouvrables.', a: 'V', e: '(annexe 4) Règle du service qualité.' },
        { q: 'Le site de Metz a été ouvert après celui d’Esch-sur-Alzette.', a: 'V', e: '(annexe 5) 2021 est postérieur à 2017.' },
        { q: 'Les décisions du comité de direction sont toujours prises à l’unanimité.', a: 'F', e: '(annexe 3) Elles sont prises à la majorité.' },
        { q: 'Le plan de modernisation informatique sera réalisé en 2026.', a: 'I', e: '(annexe 5) Il est « prévu » : ce n’est pas une certitude.' },
        { q: 'Mme Ferrand est la fondatrice de l’entreprise.', a: 'I', e: '(annexe 2) Le texte ne dit pas qui a fondé l’entreprise.' },
        { q: 'L’entreprise possède un site à Bruxelles.', a: 'F', e: '(annexe 1) Le texte ne cite que trois sites ; Bruxelles est seulement à l’étude.' },
        { q: 'Le service qualité répond aux réclamations par téléphone.', a: 'I', e: '(annexe 4) Le texte ne dit pas par quel moyen il répond.' },
        { q: 'M. Lang est juriste.', a: 'F', e: '(annexe 2) Il est titulaire d’un master en finance ; c’est M. Gomes qui est juriste.' },
        { q: 'Un investissement de 50 000 € est décidé par la directrice générale.', a: 'V', e: '(annexe 3) Entre 20 000 € et 100 000 € : la directrice générale seule.' },
        { q: 'Orlane Conseil emploie plus de 150 personnes.', a: 'V', e: '(annexe 1) 180 est supérieur à 150.' },
        { q: 'Les appels téléphoniques avec les clients sont enregistrés.', a: 'F', e: '(annexe 4) Ils ne sont pas enregistrés.' },
        { q: 'Les formations en gestion de projet existent depuis la création de l’entreprise.', a: 'F', e: '(annexe 1) Elles existent depuis 2018, l’entreprise date de 2009.' },
        { q: 'Le comité de direction est actuellement composé de quatre personnes en poste.', a: 'F', e: '(annexe 2) Un des quatre postes est vacant.' },
        { q: 'L’entreprise comptait 90 salariés en 2015.', a: 'I', e: '(annexe 5) On connaît l’effectif actuel (180), pas celui de 2021 ni de 2015.' },
        { q: 'Un directeur peut décider seul d’un investissement de 20 000 €.', a: 'F', e: '(annexe 3) 20 000 € est dans la tranche « entre 20 000 € et 100 000 € » ; la décision revient à la directrice générale.' },
        { q: 'Le bureau de Bruxelles ouvrira en 2025.', a: 'I', e: '(annexe 1) Aucune décision n’a été prise.' },
        { q: 'L’entreprise a déménagé en 2017.', a: 'F', e: '(annexe 5) Le déménagement date de 2015.' }
      ]
    },
    {
      nom: 'Série 2',
      annexes: [
        { titre: 'Annexe 1 – Présentation de l’association', type: 'text',
          texte: 'L’association Solidar’Lux a été créée en 2004. Elle gère quatre centres d’accueil pour personnes sans domicile, dont deux à Luxembourg-Ville. Elle emploie 65 salariés et s’appuie sur plus de 200 bénévoles. Son budget annuel est financé à 70 % par l’État et à 30 % par des dons privés. Un cinquième centre est en projet, mais le financement n’est pas encore assuré.' },
        { titre: 'Annexe 2 – L’équipe dirigeante', type: 'text',
          texte: 'Le conseil d’administration est présidé par M. Weber, ancien magistrat. La directrice, Mme Costa, a une formation d’assistante sociale. Le responsable financier, M. Schmit, est comptable de profession. Les bénévoles sont coordonnés par une salariée, Mme Dupont, qui est également chargée de la communication.' },
        { titre: 'Annexe 3 – Qui décide quoi', type: 'text',
          texte: 'L’ouverture ou la fermeture d’un centre est décidée par le conseil d’administration. Les dépenses supérieures à 10 000 € nécessitent l’accord du responsable financier et de la directrice. Pour les dépenses inférieures à 10 000 €, la directrice décide seule. L’admission d’une personne dans un centre est décidée par le responsable du centre, sans validation de la direction.' },
        { titre: 'Annexe 4 – Règles de fonctionnement', type: 'text',
          texte: 'Chaque centre est ouvert 24 heures sur 24. Les bénévoles ne peuvent pas travailler seuls la nuit. Les visiteurs extérieurs doivent s’enregistrer à l’accueil. L’alcool est interdit dans les centres, sauf lors d’événements autorisés par la direction.' },
        { titre: 'Annexe 5 – Chiffres clés', type: 'text',
          texte: 'En 2023, les centres ont accueilli 1 200 personnes différentes. La durée moyenne de séjour était de 45 jours. Pour 2024, l’association prévoit d’accueillir 1 400 personnes. Le nombre de nuitées n’est pas encore disponible pour 2024.' }
      ],
      questions: [
        { q: 'De l’alcool peut être consommé lors d’un événement autorisé par la direction.', a: 'V', e: '(annexe 4) C’est l’exception prévue.' },
        { q: 'La direction valide l’admission de chaque personne accueillie.', a: 'F', e: '(annexe 3) L’admission est décidée par le responsable du centre, sans validation de la direction.' },
        { q: 'Les centres sont fermés le dimanche.', a: 'F', e: '(annexe 4) Ils sont ouverts 24 h sur 24.' },
        { q: 'L’association a accueilli 1 400 personnes en 2024.', a: 'I', e: '(annexe 5) C’est une prévision, pas un constat.' },
        { q: 'Le nombre de nuitées de 2024 est connu.', a: 'F', e: '(annexe 5) Il n’est pas encore disponible.' },
        { q: 'Le conseil d’administration décide de la fermeture d’un centre.', a: 'V', e: '(annexe 3) Explicite.' },
        { q: 'Deux des centres de l’association se trouvent à Luxembourg-Ville.', a: 'V', e: '(annexe 1) « Dont deux à Luxembourg-Ville ».' },
        { q: 'Plus de la moitié du budget vient de dons privés.', a: 'F', e: '(annexe 1) Les dons représentent 30 %.' },
        { q: 'Le président du conseil d’administration est comptable.', a: 'F', e: '(annexe 2) M. Weber est ancien magistrat ; le comptable est M. Schmit.' },
        { q: 'En 2023, plus de 1 000 personnes ont été accueillies.', a: 'V', e: '(annexe 5) 1 200 > 1 000.' },
        { q: 'L’association réunit plus de 250 personnes (salariés et bénévoles).', a: 'V', e: '(annexe 1) 65 + plus de 200 = plus de 265.' },
        { q: 'M. Weber dirige l’association au quotidien.', a: 'I', e: '(annexe 2) Le texte ne décrit pas son rôle quotidien ; la directrice est Mme Costa.' },
        { q: 'Mme Dupont coordonne les bénévoles.', a: 'V', e: '(annexe 2) Indiqué dans le texte.' },
        { q: 'Une dépense de 15 000 € nécessite l’accord de la directrice et du responsable financier.', a: 'V', e: '(annexe 3) Au-dessus de 10 000 € : les deux.' },
        { q: 'La durée moyenne de séjour en 2023 était supérieure à un mois.', a: 'V', e: '(annexe 5) 45 jours > 1 mois.' },
        { q: 'La directrice peut décider seule d’une dépense de exactement 10 000 €.', a: 'I', e: '(annexe 3) Le texte parle de « supérieures » et « inférieures » à 10 000 € : le cas exact n’est pas traité.' },
        { q: 'Un bénévole peut assurer seul une permanence de nuit.', a: 'F', e: '(annexe 4) Les bénévoles ne peuvent pas travailler seuls la nuit.' },
        { q: 'Le cinquième centre ouvrira l’an prochain.', a: 'I', e: '(annexe 1) Le projet n’est pas financé : aucune date.' }
      ]
    }
  ],

  abstrait: [
    { nom: 'Série 1', images: 's1', reponses: [4, 6, 7, 5, 7, 7, 2, 7, 2, 3, 3, 3, 5, 7, 3, 4, 3, 6] },
    { nom: 'Série 2', images: 's2', reponses: [6, 7, 3, 6, 2, 4, 7, 2, 3, 2, 2, 4, 6, 6, 4, 4, 4, 5] }
  ],

  jugement: [
    {
      nom: 'Série 1',
      situations: [
        { s: 'Tu es débordé(e) de travail lorsqu’un client entre à l’agence et affirme que sa demande est urgente.',
          o: ['Tu l’accueilles, tu lui demandes en quelques mots de quoi il s’agit pour juger de l’urgence réelle, puis tu le traites ou tu lui proposes un rendez-vous rapide si ce n’est pas possible tout de suite.',
              'Tu le renvoies vers un collègue sans lui expliquer pourquoi.',
              'Tu lui dis que tu es trop occupé(e) et qu’il doit revenir plus tard.',
              'Tu laisses tomber ton travail et tu t’occupes de lui immédiatement, quelle que soit sa demande.'],
          a: 0, e: 'Évaluer l’urgence réelle avec politesse, puis proposer une solution claire.' },
        { s: 'Même situation, mais le client te dit que sa demande n’est pas urgente pour lui.',
          o: ['Tu lui demandes de repasser sans lui proposer d’horaire.',
              'Tu interromps ce que tu fais pour le recevoir quand même.',
              'Tu le salues, tu notes sa demande, tu lui proposes un rendez-vous ou un rappel à un moment précis et tu t’y tiens.',
              'Tu lui demandes d’envoyer un e-mail et tu ne le recontactes pas.'],
          a: 2, e: 'Accueillir, organiser un moment précis et tenir sa parole.' },
        { s: 'Un client mécontent veut parler à ton responsable, mais celui-ci est en réunion pour deux heures.',
          o: ['Tu écoutes le client, tu essaies de traiter sa demande toi-même, et sinon tu notes ses coordonnées et tu organises un rappel du responsable avec un délai précis.',
              'Tu lui promets que le responsable lui donnera raison.',
              'Tu interromps la réunion immédiatement.',
              'Tu lui dis que le responsable n’est pas disponible et qu’il doit repartir.'],
          a: 0, e: 'Prendre en charge, et si besoin organiser un rappel précis sans promettre ce que tu ne peux pas garantir.' },
        { s: 'Un collègue te demande conseil : il doit annoncer à un usager qu’un document n’est plus valable, et il hésite.',
          o: ['Tu lui conseilles d’annoncer la nouvelle brièvement par e-mail pour éviter la discussion.',
              'Tu lui conseilles d’expliquer clairement pourquoi, d’indiquer ce qui est accepté à la place et de proposer d’aider l’usager dans la démarche.',
              'Tu lui conseilles de dire que ce n’est pas de sa faute.',
              'Tu lui conseilles de renvoyer l’usager vers le site internet.'],
          a: 1, e: 'Un bon conseil aide à expliquer et à proposer une solution.' },
        { s: 'Un usager te demande de l’aide pour remplir un formulaire, mais la file derrière lui est longue.',
          o: ['Tu lui remets le formulaire en lui disant de se débrouiller.',
              'Tu lui dis que ce n’est pas ton travail.',
              'Tu remplis tout le formulaire à sa place le plus vite possible.',
              'Tu lui expliques les parties les plus importantes, tu lui indiques une aide complémentaire ou un rendez-vous pour le reste, et tu continues avec la file.'],
          a: 3, e: 'Aider sans pénaliser les autres usagers et proposer une suite.' },
        { s: 'Tu t’aperçois que tu as promis à un client un délai que ton service ne peut pas tenir.',
          o: ['Tu ne dis rien en espérant que le délai sera tenu.',
              'Tu préviens rapidement le client, tu t’excuses, tu lui donnes le délai réaliste et tu l’informes de l’avancement.',
              'Tu modifies le délai dans le dossier sans le prévenir.',
              'Tu attends que le client te relance.'],
          a: 1, e: 'Corriger tôt, être honnête et informer.' },
        { s: 'Un client te demande ce que tu choisirais à sa place entre deux démarches administratives possibles.',
          o: ['Tu lui dis que tu ne peux rien dire.',
              'Tu lui donnes ton choix personnel sans explication.',
              'Tu présentes clairement les avantages et les inconvénients de chaque option par rapport à sa situation, en précisant que la décision lui revient.',
              'Tu lui conseilles l’option la plus avantageuse pour ton service.'],
          a: 2, e: 'Conseiller, c’est éclairer la décision, pas la prendre à sa place.' },
        { s: 'Deux clients attendent. Le premier dit qu’il a un rendez-vous dans 10 minutes et demande à passer devant.',
          o: ['Tu expliques la situation au second client et tu lui demandes s’il est d’accord ; sinon tu respectes l’ordre d’arrivée.',
              'Tu leur dis de s’arranger entre eux.',
              'Tu refuses sèchement.',
              'Tu acceptes sans rien dire.'],
          a: 0, e: 'Égalité de traitement, en restant poli et en cherchant une solution.' }
      ]
    }
  ],

  planification: [
    {
      nom: 'Soirée clients',
      intro: 'Tu reviens de vacances lundi 8h00. Tu dois préparer une soirée clients qui a lieu vendredi. Les 26 mails sont tous visibles dès le départ, dans le désordre. Chaque tâche dure 1 h (une case), et les après-midis sont bloqués : il y a 20 cases libres (matins du lundi au vendredi). Rien n’indique ce qui est urgent : c’est à toi de le déduire.',
      mails: [
        { n: 1, de: 'Communication', t: 'Mail d’inscription aux clients (1 h) : à envoyer après les flyers (ils sont en pièce jointe) et avant jeudi 12h00.' },
        { n: 2, de: 'Direction', t: 'La salle a pris feu. Appelle l’agence Delta (1 h) pour trouver une autre salle : elle n’est joignable que lundi.' },
        { n: 3, de: 'Secrétariat', t: 'Si tu as un moment, passe chercher les chocolats pour les invités (1 h), entre mardi et jeudi.' },
        { n: 4, de: 'Commercial', t: 'Cadeau pour un client (1 h) : à aller chercher entre mercredi et vendredi.' },
        { n: 5, de: 'Traiteur', t: 'Le traiteur arrive vendredi à 10h00 précises : tu dois l’accueillir (1 h).' },
        { n: 6, de: 'Logistique', t: 'Réserver le parking pour les invités (1 h) avant jeudi 12h00.' },
        { n: 7, de: 'Informatique', t: 'Coupure d’Internet samedi matin. (Aucune action.)' },
        { n: 8, de: 'Secrétariat', t: 'Inventaire du matériel de bureau (1 h) : à faire dans la semaine.' },
        { n: 9, de: 'Service clients', t: 'Répondre aux questions des clients (1 h) : mercredi uniquement.' },
        { n: 10, de: 'Newsletter interne', t: 'La cantine est fermée jeudi midi. (Aucune action.)' },
        { n: 11, de: 'Directrice', t: 'Compte rendu de la réunion de mardi (1 h) : à rédiger après la réunion et à rendre avant jeudi 12h00.' },
        { n: 12, de: 'Communication', t: 'Mail de rappel aux clients (1 h) : à envoyer jeudi, ou vendredi avant 10h00.' },
        { n: 13, de: 'Imprimerie', t: 'Valider le devis de l’imprimerie (1 h) : lundi ou mardi.' },
        { n: 14, de: 'Agence événementielle', t: 'Briefing des hôtesses (1 h) : vendredi avant 10h00.' },
        { n: 15, de: 'Traiteur', t: 'Appeler le traiteur pour confirmer le menu (1 h) avant mercredi 12h00.' },
        { n: 16, de: 'Directrice', t: 'Réunion de préparation (1 h) : mardi de 10h00 à 11h00, heure fixe.' },
        { n: 17, de: 'Communication', t: 'Flyers : à créer (1 h) une fois l’assurance validée, et à envoyer à l’imprimeur avant mercredi 12h00.' },
        { n: 18, de: 'Logistique', t: 'Mise en place de la salle (1 h) : jeudi, ou vendredi avant 10h00, une fois la nouvelle salle confirmée.' },
        { n: 19, de: 'Secrétariat', t: 'Commande des badges (1 h) : mardi ou mercredi.' },
        { n: 20, de: 'Direction', t: 'Assurance de la soirée : à faire valider (1 h) avant mardi 10h00, sinon l’événement ne peut pas avoir lieu.' },
        { n: 21, de: 'Directrice', t: 'Rapport hebdomadaire pour la directrice (1 h) : à rendre avant vendredi 12h00.' },
        { n: 22, de: 'Logistique', t: 'Réserver le matériel audio (1 h) : après la visite de la nouvelle salle et avant mercredi 12h00.' },
        { n: 23, de: 'Agence Delta', t: 'Visite de la nouvelle salle (1 h) : après l’appel à l’agence Delta, et avant mercredi 12h00.' },
        { n: 24, de: 'Logistique', t: 'Installation de l’électronique de la salle (1 h) : après la mise en place de la salle, et terminée avant vendredi 10h00.' },
        { n: 25, de: 'Directeur', t: 'Relire le discours du directeur (1 h) : jeudi, après le compte rendu de la réunion.' },
        { n: 26, de: 'Direction', t: 'Attention : nous n’avons plus le temps de nous occuper du cadeau pour le client et de l’inventaire du matériel. Retire ces deux tâches de ton planning.' }
      ],
      // Contraintes : jours 0=lun … 4=ven ; before [jour, heure] = terminé avant cette heure ; fixed [jour, heure]
      taches: [
        { id: 2, l: 'Appel agence Delta', days: [0] },
        { id: 20, l: 'Assurance de la soirée', before: [1, 10] },
        { id: 13, l: 'Devis imprimerie', days: [0, 1] },
        { id: 23, l: 'Visite nouvelle salle', after: [2], before: [2, 12] },
        { id: 22, l: 'Matériel audio', after: [23], before: [2, 12] },
        { id: 15, l: 'Menu du traiteur', before: [2, 12] },
        { id: 17, l: 'Flyers', after: [20], before: [2, 12] },
        { id: 1, l: 'Mail d’inscription', after: [17], before: [3, 12] },
        { id: 16, l: 'Réunion de préparation', fixed: [1, 10] },
        { id: 11, l: 'Compte rendu de réunion', after: [16], before: [3, 12] },
        { id: 6, l: 'Parking invités', before: [3, 12] },
        { id: 19, l: 'Commande des badges', days: [1, 2] },
        { id: 9, l: 'Réponses aux clients', days: [2] },
        { id: 18, l: 'Mise en place de la salle', days: [3, 4], before: [4, 10], after: [23] },
        { id: 24, l: 'Électronique de la salle', after: [18], before: [4, 10] },
        { id: 25, l: 'Relecture du discours', days: [3], after: [11] },
        { id: 12, l: 'Mail de rappel', days: [3, 4], before: [4, 10] },
        { id: 14, l: 'Briefing hôtesses', days: [4], before: [4, 10] },
        { id: 5, l: 'Traiteur (arrivée)', fixed: [4, 10] },
        { id: 21, l: 'Rapport hebdomadaire', before: [4, 12] },
        { id: 3, l: 'Chocolats', days: [1, 2, 3], statut: 'opt', note: 'non placé : il manque une case et c’est la tâche la moins importante (« si tu as un moment »)' },
        { id: 4, l: 'Cadeau client', statut: 'retiree', note: 'retiré par le mail 26' },
        { id: 8, l: 'Inventaire du matériel', statut: 'retiree', note: 'retiré par le mail 26' }
      ],
      solution: [
        [2, 20, 13, 17],
        [19, 23, 16, 11],
        [9, 22, 15, 1],
        [25, 12, 18, 6],
        [14, 24, 5, 21]
      ],
      aRetenir: 'Il y a 21 tâches possibles pour 20 cases une fois le mail 26 appliqué. Il faut donc en laisser une de côté : les chocolats (« si tu as un moment ») sont la moins importante pour la soirée. Laisser de côté le traiteur, la salle ou l’assurance serait un mauvais choix de priorité.'
    }
  ]
};
