# EAG A2 – Entraînement

Application d’entraînement à l’examen d’administration générale (EAG, groupe A2), utilisable sur smartphone **sans serveur** : c’est une page web installable (PWA) qui fonctionne hors-ligne une fois ouverte une première fois. Les résultats restent enregistrés sur le téléphone.

## Contenu

Les 5 épreuves, dans l’ordre de l’examen :

| Épreuve | Format | Durée par défaut |
|---|---|---|
| Raisonnement numérique | 5 à 6 annexes + 18 affirmations Vrai / Faux / Indéterminée | 8 min |
| Raisonnement verbal | 5 annexes + 18 affirmations Vrai / Faux / Indéterminée | 8 min |
| Raisonnement abstrait | 18 lignes de 8 figures, trouver l’intrus | 5 min |
| Conseiller et client | 8 mini études de cas, choisir la meilleure réponse | 30 min |
| Planification | 26 mails + agenda (20 cases, matins du lundi au vendredi) | 30 min |

Trois niveaux :

- **Facile** : les exercices du document « EAG_A2-entraînement », à l’identique.
- **Moyen** : même format, calculs croisés entre annexes, pièges plus fins, mails qui modifient ou retirent des tâches.
- **Difficile** : 6 annexes en numérique, seuils exacts, textes plus denses, règles combinées en abstrait, planning saturé.

Pour l’abstrait aux niveaux moyen et difficile, les figures sont générées : séries 1 et 2 fixes, plus une « série aléatoire » différente à chaque fois.

Fonctions : chronomètre réglable par épreuve (ou désactivé), conseils et recommandations du document avant chaque test, score à la fin, revue des réponses fausses avec l’explication, historique des résultats.

## Installer sur le téléphone

1. Ouvrir l’adresse GitHub Pages du dépôt dans le navigateur du téléphone.
2. **Android (Chrome)** : menu ⋮ → « Ajouter à l’écran d’accueil » / « Installer l’application ».
   **iPhone (Safari)** : bouton Partager → « Sur l’écran d’accueil ».
3. L’application s’ouvre ensuite comme une app, même sans connexion.

## Publication (GitHub Pages)

Dans le dépôt : Settings → Pages → Source « Deploy from a branch » → branche `main`, dossier `/ (root)` → Save. L’application est alors disponible à l’adresse `https://<utilisateur>.github.io/EAG/`.

## Développement

Aucune dépendance ni compilation : HTML, CSS et JavaScript simples.

- `js/data-facile.js`, `js/data-moyen.js`, `js/data-difficile.js` : contenu des épreuves et corrigés.
- `js/abstrait.js` : générateur des séries « trouver l’intrus ».
- `js/app.js` : interface, chronomètre, correction.
- `sw.js` : cache hors-ligne (changer `CACHE` à chaque mise à jour du contenu).

Test en local : `python -m http.server` dans le dossier, puis ouvrir http://localhost:8000.

> Ce n’est pas une information officielle de GovJobs.
