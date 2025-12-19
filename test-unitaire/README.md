# Test unitaire

Ce répertoire contient des exemples et un point d'entrée pour les tests unitaires supplémentaires que vous souhaitez ajouter au projet.

Fichiers inclus :

- `example.spec.ts` : un test Jasmine minimal qui passe, utile pour vérifier que la structure fonctionne.

Comment l'utiliser :

1. Placez ici vos nouveaux tests unitaires.
2. Lancez la suite de tests du projet (depuis la racine) :

```powershell
npm test -- --watch=false
```

Si vous voulez que je pousse ce changement sur GitHub, donnez-moi l'URL du dépôt distant (ou configurez le remote `origin`) et j'essaierai de pousser — sinon, je peux préparer la branche et le commit localement.

---
_Remarque : j'ai créé le dossier sous le nom `test-unitaire` (avec un tiret) pour éviter les espaces dans les noms de dossier._
