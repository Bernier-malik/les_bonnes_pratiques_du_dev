/*
====================================================
🎯 CONTEXTE DU TP - EXERCICE DE REFACTO

Un ancien développeur (visiblement pressé... ou stagiaire 😬)
a rédigé ce code qui sépare les nombres pairs et impairs
d'un tableau, les trie, puis calcule leur moyenne.

Malheureusement, son code ne respecte AUCUNE bonne pratique :
- Noms de variables illisibles
- Répétition de code
- Mauvaise indentation
- Aucune gestion d’erreurs
- Aucun retour de valeur propre
- Logique difficile à comprendre
- Utilisation abusive des boucles imbriquées
- Code non commenté et peu maintenable

🧩 VOTRE MISSION :
1. Comprendre ce que fait ce code (bon courage).
2. Le **réécrire de manière propre, claire et optimisée** :
   - Variables bien nommées
   - Utilisation de `const` / `let`
   - Fonctions séparées pour chaque tâche (tri, calcul, affichage, etc.)
   - Utiliser les méthodes natives JavaScript (`filter`, `sort`, `reduce`, etc.)
   - Retourner un objet ou une structure propre au lieu de `console.log` bruts

💀 Bonus : rendre le code suffisamment clair pour qu’un autre étudiant puisse
le lire et le comprendre en moins de 30 secondes.
====================================================
*/

function pairs(list) {
   var result= []
   for(var i=0;i<list.length;i++) {
      if (list[i]%2==0) {
         result[result.length] = list[i]
      }
   }
   return result;
}

function impairs(list) {
   var result= []

   for(var i=0;i<list.length;i++) {
      if(list[i]%2!=0) {
         result[result.length] = list[i]
      }
   }
   return result;
}

function moyPair(list) {
   new_list = pairs(list)
   list_summ =0;
   for(var i=0;i<new_list.length;i++) {
      list_summ = list_summ + new_list[i];
   }

   return list_summ/new_list.length
}

function moyImpair(list) {
   new_list = impairs(list)
   list_summ =0;
   for(var i=0;i<new_list.length;i++) {
      list_summ = list_summ + new_list[i];
   }

   return list_summ/new_list.length
}

const list =[9,3,5,2,8,10,1,4,7]
function printAll() {
   console.log('Pairs= ' + '[' + pairs(list) + ']')
   console.log('Impairs= ' + '[' + impairs(list) + ']')
   console.log('MoyPair= ' + moyPair(list) + ' MoyImp= ' + moyImpair(list))
}

printAll()

/**
 * Pairs: [ 2, 4, 8, 10 ]
 *Impairs: [ 9, 7, 5, 3, 1 ]
 *MoyPair=6 MoyImp=5
 */