# Shynsai DROPS / Shynsai BOOSTING

Site statique français pour les offres Rocket League Drops et Boosting.

## Développement
- Pages : `index.html`, `packs.html`, `boosting.html`, `checkout.html`.
- Styles : `css/style.css`.
- Scripts : `js/app.js`, `js/boosting.js`.
- Déploiement statique compatible Netlify (aucune compilation).

## Tarification Boosting
Les prix sont calculés en centimes à partir d'une valeur restante par rang/division. Les références validées pour un départ Division I vers GC1 Division I sont conservées : P1 54,99 €, P2 49,99 €, P3 44,99 €, D1 39,99 €, D2 34,99 €, D3 29,99 €, C1 24,99 €, C2 16,99 €. Les tarifs Champion vers GC1 ne sont pas modifiés. C3 applique les exceptions convenues : Division I 14,99 € et Division III 9,99 €. Le titre GC1 et les 10 victoires sont inclus automatiquement.

## Limites fonctionnelles à connaître
Le site prépare une demande via le client e-mail de l'utilisateur. Il ne traite aucun paiement et n'enregistre pas encore les commandes dans une base de données. Il ne faut donc pas présenter une commande comme payée ou confirmée avant validation manuelle par Shynsai.

## Déploiement
Publier le contenu de la racine sur Netlify. Aucune clé secrète n'est requise pour le fonctionnement actuel.