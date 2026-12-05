import fs from 'node:fs';
const out = new URL('../public/data/', import.meta.url); fs.mkdirSync(out, { recursive: true });
const chapters = [
  {id:1,title:'Fondamentaux des SI/TI',subtitle:'Comprendre les systèmes, leurs usages et leur valeur.',sections:9,color:'sage',source:'426825d2e0c78178a584e4eb01b5496f'},
  {id:2,title:'Modélisation des processus',subtitle:'Représenter les activités, les flux et les décisions.',sections:10,color:'blue',source:'426825d2e0c78188b8fdd1f1376c45b8'},
  {id:3,title:'Analyse et diagnostic',subtitle:'Passer des symptômes à un diagnostic argumenté.',sections:9,color:'purple',source:'426825d2e0c7819b93b5d902f5c1aea6'},
  {id:4,title:'Changement et amélioration',subtitle:'Concevoir, accompagner et mesurer les améliorations.',sections:10,color:'orange',source:'426825d2e0c78123bf78f35b75e7603e'},
  {id:5,title:'Technologies numériques',subtitle:'Choisir les outils selon les besoins et les risques.',sections:10,color:'pink',source:'426825d2e0c781d3b066fc23f6d38dfa'}
];
const banks = Object.fromEntries(chapters.map(c=>[c.id,[]]));
// Every row is an authored exercise. Shared options group related concepts;
// cases, answers and difficulty are specified individually, never inferred by AI.
function group(chapter, section, options, explanation, rows) {
  if(rows.length !== 5) throw Error(`Five exercises required: ${section}`);
  for(const [stem, answer, level = 2, why = ''] of rows) {
    const correct = Array.isArray(answer) ? answer : [answer];
    banks[chapter].push({ id:`c${chapter}-${String(banks[chapter].length+1).padStart(3,'0')}`,chapter,section,level,stem,options,correct,explanation:why || explanation,source:`https://app.notion.com/p/${chapters[chapter-1].source}`,transversal:false });
  }
}
group(1,'1.1',['Collecter','Traiter','Conserver','Diffuser'],'Le SI collecte, traite, conserve et diffuse les informations ; le rôle dépend de l’action décrite.',[
['Un agent enregistre pour la première fois une demande reçue par téléphone. Quelle fonction du SI est illustrée ?',0,1],
['Un programme calcule le total des lignes d’une facture. Quelle fonction réalise-t-il ?',1,1],
['Une université archive les résultats des années précédentes pour pouvoir les consulter. Quelle fonction est prioritaire ici ?',2],
['Un tableau de bord transmet les retards aux responsables. Quelle fonction décrit la transmission ?',3],
['Un portail reçoit les demandes puis envoie un accusé de réception, sans calcul ni archivage dans le périmètre décrit. Quelles fonctions sont explicitement présentes ?',[0,3]]]);
group(1,'1.1',['Un SI peut fonctionner sans ordinateur','Un SI se réduit à une application','La rétroaction ajuste les décisions à partir des résultats','Stocker des données suffit toujours pour décider'],'Un SI associe ressources et règles. La rétroaction mobilise les résultats observés pour adapter les actions.',[
['Un registre papier organise les prêts et les retours d’une bibliothèque. Quelle affirmation explique qu’il puisse constituer un SI ?',0,1],
['Une équipe observe une diminution des ruptures après modification des seuils, puis ajuste ces seuils. Quel principe applique-t-elle ?',2],
['Une entreprise achète un logiciel mais ne définit ni responsables ni règles de saisie. Quelle assimilation explique son erreur ?',1],
['Un entrepôt garde tous ses relevés, mais personne ne les interprète. Quelle croyance faut-il remettre en question ?',3],
['Quelles affirmations restent valables pour une organisation qui suit ses opérations sur papier ?',[0,2],3]]);
group(1,'1.2',['Donnée brute','Information contextualisée','Connaissance mobilisable','Décision'],'Une donnée est brute ; une information lui donne du sens ; la connaissance aide à interpréter ; la décision choisit une action.',[
['Une cellule contient seulement « 42 », sans unité ni description. Comment la qualifier ?',0,1],
['« 42 articles restent en stock à 9 h » : de quelle catégorie relève cet énoncé ?',1,1],
['Un responsable sait qu’il faut commander avant que le délai fournisseur dépasse l’autonomie du stock. De quoi s’agit-il ?',2],
['Après analyse, une responsable choisit de commander 80 articles aujourd’hui. Comment qualifier ce choix ?',3],
['Un analyste consulte un stock daté puis applique une règle connue pour interpréter le risque de rupture. Quels éléments mobilise-t-il avant de choisir une action ?',[1,2],3]]);
group(1,'1.2',['Exactitude','Complétude','Actualité','Cohérence'],'Exactitude : valeur correcte ; complétude : champs présents ; actualité : fraîcheur ; cohérence : concordance entre sources.',[
['Le stock enregistré vaut 12 alors que le comptage physique donne 8. Quelle dimension est directement en défaut ?',0,1],
['L’adresse de livraison obligatoire est absente. Quelle dimension manque ?',1,1],
['Un tableau de stock affiche une valeur correcte hier, devenue inutilisable aujourd’hui. Quelle dimension pose problème ?',2],
['Deux applications présentent simultanément deux prix différents pour la même référence. Quel contrôle de qualité faut-il privilégier ?',3],
['Une fiche client ne contient pas de téléphone et a été mise à jour il y a cinq ans. Quelles dimensions sont directement mises en cause ?',[1,2]]]);
group(1,'1.3',['Technologies de l’information','Système d’information au sens large','Approche sociotechnique','Simple augmentation de capacité matérielle'],'Les TI sont les outils ; le SI inclut les personnes et procédures. L’approche sociotechnique étudie leurs interactions.',[
['Réseaux, serveurs et bases de données appartiennent directement à quelle catégorie ?',0,1],
['Des personnes, des règles de validation, des données et des outils forment ensemble quoi ?',1,1],
['Une étude examine à la fois l’ergonomie du CRM, la formation et les incitations à le renseigner. Quelle approche utilise-t-elle ?',2],
['La saisie du CRM est abandonnée parce qu’elle est trop longue ; on ajoute seulement de la mémoire au serveur. Quelle action a été réalisée ?',3],
['Pour comprendre pourquoi un outil identique donne des résultats différents selon les équipes, quels cadres dépassent l’examen du seul matériel ?',[1,2],3]]);
group(1,'1.4',['Personnes','Procédures','Données métier','Infrastructure et réseau'],'Les composantes du SI interagissent. Identifier la composante décrite aide à orienter le diagnostic sans préjuger de la cause.',[
['Le rôle du valideur n’est attribué à aucun employé. Quelle composante est directement concernée ?',0],
['Une consigne impose de vérifier la référence avant expédition. Quelle composante décrit-elle ?',1,1],
['Le code produit partagé entre services est erroné. Quelle composante faut-il examiner ?',2,1],
['Les applications sont inaccessibles après une panne du routeur. Quelle composante est directement touchée ?',3],
['Une équipe ne sait ni qui doit valider ni comment effectuer la vérification. Quelles composantes faut-il clarifier ensemble ?',[0,1]]]);
group(1,'1.5',['TPS','MIS','DSS','ESS'],'TPS : transactions ; MIS : rapports structurés ; DSS : comparaison de scénarios ; ESS : synthèse stratégique. Ce sont des usages.',[
['Une caisse enregistre chaque vente individuelle. Quel usage illustre-t-elle ?',0,1],
['Un responsable reçoit le rapport mensuel des ventes par magasin. Quel usage est principalement décrit ?',1,1],
['Un analyste simule trois politiques de prix avant de choisir. Quel type de SI soutient ce travail ?',2],
['La direction suit les tendances globales de rentabilité par rapport aux objectifs stratégiques. Quel usage domine ?',3],
['Un ERP enregistre les achats et produit un rapport hebdomadaire pour le responsable. Quels usages sont explicitement couverts ?',[0,1]]]);
group(1,'1.5',['Classer selon l’usage','Classer uniquement selon la marque du logiciel','Le DSS impose nécessairement la décision','Un produit peut couvrir plusieurs types de SI'],'Les catégories TPS/MIS/DSS/ESS décrivent les usages. Un même produit peut en couvrir plusieurs et une aide à la décision ne décide pas nécessairement.',[
['Deux modules d’un même ERP servent respectivement aux transactions et aux simulations. Quel principe permet de les distinguer ?',0],
['Une analyse attribue toujours la même catégorie à tous les modules parce qu’ils portent le même nom commercial. Quelle méthode est-elle en train d’utiliser ?',1],
['Un directeur consulte une simulation puis choisit une autre option pour un motif documenté. Quelle affirmation ce cas contredit-il ?',2],
['Un logiciel fournit caisse, rapports et simulations. Quelle affirmation permet de décrire cette situation sans contradiction ?',3],
['Quelles règles faut-il retenir pour classifier un logiciel qui sert aux agents et à la direction ?',[0,3],3]]);
group(1,'1.6',['ERP / PGI','CRM','SCM','Référentiel partagé'],'ERP : intégration des fonctions internes ; CRM : relation client ; SCM : chaîne logistique ; référentiel : données de référence communes.',[
['Une organisation veut coordonner achats, stocks et comptabilité autour de règles communes. Quel outil correspond le mieux ?',0,1],
['Un service veut suivre prospects, opportunités et demandes de support. Quel outil est le plus adapté ?',1,1],
['Une entreprise coordonne fournisseurs, production et distribution. Quel type de solution vise ce besoin ?',2],
['Tous les services utilisent une liste commune de produits avec un identifiant unique. De quoi s’agit-il ?',3],
['Une vente doit réserver le stock et produire les écritures, en utilisant des codes produit communs. Quels éléments répondent directement à ces deux besoins ?',[0,3],3]]);
group(1,'1.6',['Harmoniser les identifiants et les données','Former et associer les utilisateurs','Multiplier les ressaisies manuelles','Considérer l’installation comme une garantie de valeur'],'L’intégration exige des données cohérentes et une adoption réelle. L’achat et la multiplication des saisies ne garantissent pas la valeur.',[
['Un CRM et un ERP utilisent deux codes incompatibles pour le même produit. Quelle action est prioritaire avant l’échange automatique ?',0],
['Un CRM bien configuré reste vide parce que les vendeurs ne savent pas l’utiliser. Quelle action répond au problème décrit ?',1],
['Pour connecter deux outils, une proposition demande aux agents de recopier chaque champ dans trois fichiers. Quelle pratique est proposée ?',2],
['Une direction annonce que les bénéfices sont acquis le jour où la licence est activée. Sur quelle supposition repose cette annonce ?',3],
['Quelles mesures complémentaires favorisent une intégration réellement utilisable entre applications ?',[0,1],3]]);
group(1,'1.7',['Stratégique','Tactique','Opérationnel','Aucun niveau décisionnel : simple observation'],'Stratégique : orientations ; tactique : allocation des moyens ; opérationnel : gestion quotidienne. Une mesure seule n’est pas une décision.',[
['Une direction décide d’entrer sur un nouveau marché sur cinq ans. Quel est le niveau de décision ?',0,1],
['Une responsable répartit le budget et les effectifs pour préparer l’ouverture décidée par la direction. Quel niveau intervient ?',1],
['Un employé déclenche aujourd’hui un réapprovisionnement suivant une règle établie. Quel niveau est illustré ?',2,1],
['Un capteur relève 18 °C sans déclencher ni choisir aucune action. Comment qualifier cette étape ?',3],
['Ouvrir un marché puis allouer un budget annuel mobilise quels niveaux, dans cet ordre général ?',[0,1]]]);
group(1,'1.7',['Données détaillées et fréquentes','Rapports agrégés de pilotage','Tendances et indicateurs stratégiques','Circulation descendante des objectifs'],'Le détail est généralement utile aux opérations ; le pilotage agrège ; la direction synthétise. Les objectifs descendent et les mesures remontent.',[
['Un agent doit vérifier les lignes exactes d’une commande en cours. Quelle information lui est la plus utile ?',0],
['Un responsable organise les moyens à partir du bilan mensuel de son équipe. Quel support correspond le mieux ?',1],
['La direction évalue l’évolution globale de la rentabilité. Quel niveau d’information privilégier ?',2],
['La direction fixe une cible que les responsables traduisent en consignes. Quel mouvement est décrit ?',3],
['Un tableau de bord de direction doit montrer la rentabilité globale et permettre d’explorer les factures en cas d’écart. Quels niveaux d’information sont à articuler ?',[0,2],3]]);
group(1,'1.8',['Objectif métier','Moyen / capacité SI','Indicateur de performance','Résultat observé'],'L’objectif exprime le but, le moyen décrit comment agir, l’indicateur ce qui est mesuré et le résultat la valeur obtenue.',[
['« Réduire le délai de réponse à 24 heures » : quel rôle joue cet énoncé ?',0,1],
['« Mettre en place un routage des demandes et former les agents » : de quoi s’agit-il ?',1],
['« Délai médian de réponse en heures » : quelle catégorie convient ?',2,1],
['Après le pilote, le délai mesuré est de 20 heures. Comment qualifier cette valeur ?',3],
['Pour vérifier un investissement annoncé comme bénéfique, quels éléments faut-il comparer au but fixé, en distinguant mesure et valeur obtenue ?',[2,3],3]]);
group(1,'1.9',['Contrôle préventif','Contrôle détectif','Contrôle correctif','Dette technique'],'Prévenir agit avant l’incident ; détecter signale ; corriger limite les effets ou restaure. La dette technique crée du travail futur.',[
['Limiter les droits avant toute tentative d’accès relève de quel type de contrôle ?',0,1],
['Une alerte signale une connexion anormale. Quel type de contrôle est décrit ?',1,1],
['Après une perte de données, l’équipe restaure une sauvegarde. Quel contrôle applique-t-elle ?',2],
['Un raccourci de développement accélère la livraison mais rend les évolutions futures plus coûteuses. Quel concept décrit cette conséquence ?',3],
['Une organisation veut repérer une anomalie puis rétablir les données après l’incident. Quels types de contrôles lui faut-il ?',[1,2]]]);
group(2,'2.1',['Processus','Activité','Procédure','Service'],'Un processus produit un résultat global ; une activité est une étape ; une procédure décrit comment l’exécuter ; un service est une unité.',[
['De la demande de prêt jusqu’à la remise du livre, plusieurs tâches produisent un résultat pour l’usager. Que décrit-on ?',0,1],
['« Emballer le colis » représente une seule étape de la livraison. De quoi s’agit-il ?',1,1],
['Un document précise comment contrôler, emballer et étiqueter un colis. Que représente-t-il ?',2],
['« Comptabilité » désigne ici une unité de l’organisation. Quelle catégorie convient ?',3],
['Un étudiant confond le résultat de bout en bout avec l’unité qui n’en assure qu’une partie. Quelles notions doit-il distinguer ?',[0,3]]]);
group(2,'2.1',['Déclencheur','Résultat final','Ressource','Règle métier'],'Délimiter un processus demande de distinguer ce qui le déclenche, son résultat, ses ressources et ses règles.',[
['Le processus débute lorsqu’une demande de remboursement est reçue. Quel rôle joue cette réception ?',0,1],
['Le processus se termine quand la décision de remboursement a été notifiée. Quel élément est défini ?',1],
['Un agent et son application sont mobilisés pour traiter le dossier. Que représentent-ils ?',2,1],
['« Une demande hors délai doit être refusée » relève de quelle catégorie ?',3],
['Pour fixer les frontières temporelles d’un processus de retour, quels éléments faut-il identifier ?',[0,1]]]);
group(2,'2.2',['Opérationnel','Soutien','Pilotage','Impossible sans connaître la mission'],'La classification dépend de la mission. Les opérations fournissent le service, le soutien les moyens et le pilotage les orientations.',[
['Dans une université dont la mission est l’enseignement, assurer un cours relève de quel processus ?',0],
['Une usine forme son personnel pour soutenir sa production. Quel type de processus est décrit ?',1],
['La direction définit les objectifs annuels de qualité et suit les résultats. Quel type de processus réalise-t-elle ?',2,1],
['Une activité est seulement intitulée « gérer les TI », sans aucune description de l’organisation. Peut-on la classer avec certitude ?',3,3],
['Fournir une infrastructure est le service vendu par un hébergeur ; maintenir son réseau interne aide un magasin à vendre. Quels types sont respectivement mobilisés ?',[0,1]]]);
group(2,'2.3',['Flux informationnel','Flux matériel','Flux financier','Acteur / rôle'],'Un flux décrit ce qui circule. Un acteur peut être humain, organisationnel ou automatisé ; son rôle n’est pas nécessairement une personne unique.',[
['Un service transmet un bon de commande à l’entrepôt. Quel type de flux est décrit ?',0,1],
['Un transporteur remet un colis à l’acheteur. Quel flux est en jeu ?',1,1],
['Un client règle sa facture par virement. Quel flux est décrit ?',2],
['Trois employés peuvent occuper à tour de rôle la fonction de valideur. Quel élément commun modélise-t-on ?',3],
['Un achat déclenche un paiement et l’expédition d’un objet. Quels types de flux sont explicitement présents ?',[1,2]]]);
group(2,'2.4',['SIPOC','DFI','BPMN','Table de décision'],'SIPOC cadre le périmètre ; DFI montre les données ; BPMN le déroulement ; une table formalise les règles.',[
['Avant de détailler les tâches, on veut identifier fournisseurs, entrées, sorties et bénéficiaires. Quel outil choisir ?',0,1],
['On veut comprendre où les données sont transformées et conservées. Quel modèle choisir ?',1],
['On veut représenter les responsabilités, les événements et les activités successives. Quel modèle choisir ?',2],
['On veut vérifier toutes les combinaisons de conditions donnant droit à un remboursement. Quel outil convient ?',3],
['Un atelier veut cadrer le périmètre puis détailler le déroulement et les responsabilités. Quels modèles sont complémentaires ?',[0,2],3]]);
group(2,'2.4',['Fournisseur','Entrée','Sortie','Bénéficiaire'],'Dans SIPOC, le fournisseur apporte une entrée, sans être nécessairement un vendeur. Le bénéficiaire reçoit la sortie.',[
['Dans le SIPOC d’un retour, le client envoie une demande. Quel rôle joue le client en apportant cette entrée ?',0],
['La demande de retour reçue est classée dans quelle colonne ?',1,1],
['La confirmation de remboursement produite est classée dans quelle colonne ?',2,1],
['Le client reçoit la décision finale. Quel rôle joue-t-il comme destinataire ?',3],
['Un même client envoie la demande et reçoit le résultat. Quels rôles SIPOC peut-il donc cumuler ?',[0,3]]]);
group(2,'2.5',['Entité externe','Processus','Flux de données','Dépôt de données'],'Un DFI comporte entités externes, transformations, flux et dépôts. Les échanges sont informationnels, pas physiques.',[
['Un client hors du périmètre transmet des informations au système. Quel élément DFI le représente ?',0,1],
['« Vérifier la commande » transforme et contrôle les données reçues. Quel élément représente ce traitement ?',1,1],
['« Confirmation de commande » nomme une flèche dans le DFI. Quel élément est-ce ?',2],
['Le fichier des commandes conserve les données entre deux traitements. Quel élément est-ce ?',3],
['Un traitement lit les produits stockés puis enregistre une commande. Quels types d’éléments réalisent respectivement la transformation et la conservation ?',[1,3]]]);
group(2,'2.5',['Flux autorisé via un processus','Flux direct externe–dépôt à corriger','Flux direct dépôt–dépôt à corriger','Données produites sans entrée suffisante à corriger'],'Un DFI exige des traitements explicites et des entrées/sorties cohérentes. Les entités externes et dépôts n’échangent pas directement ici.',[
['Le client envoie une demande à « Vérifier », qui enregistre ensuite une commande. Comment qualifier ce chemin ?',0],
['Une flèche relie directement le client au dépôt Commandes. Quel défaut faut-il corriger ?',1],
['Deux dépôts échangent des données sans aucun traitement intermédiaire. Quel défaut est présent ?',2],
['Un processus sans entrée ni donnée consultée produit une facture détaillée. Quel problème doit être recherché ?',3,3],
['Quelles liaisons doivent être remplacées par un passage explicite par un processus selon les règles de ce cours ?',[1,2]]]);
group(2,'2.6',['Contexte : système comme boîte noire','Décomposition : détail interne','Équilibrage des flux externes','Numérotation universelle et immuable'],'Le contexte montre les échanges externes ; le détail conserve ces échanges. Les conventions de numérotation peuvent varier.',[
['On représente tout le système par un processus unique avec le client et ses échanges. Quel principe applique-t-on ?',0,1],
['On remplace « Traiter » par trois sous-processus et deux dépôts internes. Quelle opération effectue-t-on ?',1],
['Une confirmation visible au parent manque à la frontière du diagramme enfant. Quel principe est violé ?',2],
['Un étudiant prétend que tous les enseignants utilisent exactement les mêmes numéros de niveaux. Quelle affirmation fait-il ?',3],
['Pour détailler un système sans perdre ses échanges avec l’extérieur, quels principes faut-il articuler ?',[1,2],3]]);
group(2,'2.6',['Conforme à l’équilibrage','Flux externe manquant','Nouveau flux externe à reporter au parent','Détail interne permis'],'L’équilibrage conserve les flux traversant la frontière. Les flux internes peuvent apparaître lors de la décomposition.',[
['Parent et enfant montrent la demande entrante et la confirmation sortante, sans autre échange externe. Quel constat faire ?',0],
['Le parent reçoit une commande, mais aucun processus enfant ne la reçoit. Quel défaut apparaît ?',1],
['L’enfant demande désormais une autorisation à une banque absente du parent. Quelle correction de cohérence est nécessaire ?',2,3],
['L’enfant ajoute un échange entre deux sous-processus sans modifier la frontière. Comment qualifier cet ajout ?',3],
['Un diagramme enfant perd la confirmation et ajoute un échange avec un transporteur externe. Quels problèmes faut-il traiter ?',[1,2],3]]);
group(2,'2.7',['Racine','Branche','Feuille','Couverture des cas'],'Un arbre commence à la racine ; les branches sont les réponses ; les feuilles les actions. La couverture évite d’oublier des situations.',[
['Dans un arbre, « Client admissible ? » est la première question. Quel élément représente-t-elle ?',0,1],
['Le chemin marqué « Non » part d’une condition. Quel élément est-ce ?',1,1],
['« Refuser la demande » termine un chemin. Quel élément représente cette action ?',2],
['Un arbre ne prévoit rien lorsque le stock est inconnu à cause d’une panne. Quelle propriété faut-il vérifier ?',3,3],
['Pour lire une décision depuis la première question jusqu’à son résultat final, quels éléments marquent le début et la fin ?',[0,2]]]);
group(2,'2.7',['Confirmer','Mettre en attente','Refuser','Appliquer une règle d’exception explicite'],'Règles de cet exercice : client non admissible = refus ; admissible + stock disponible = confirmation ; admissible + rupture = attente ; stock inconnu = exception.',[
['Selon les règles de l’exercice, le client est admissible et le stock disponible. Quelle action choisir ?',0,1],
['Le client est admissible, mais le stock est égal à zéro. Quelle action choisir selon ces règles ?',1],
['Le client n’est pas admissible. Le stock est abondant. Quelle action les règles imposent-elles ?',2],
['Le client est admissible, mais une panne empêche de connaître le stock. Quelle approche évite d’assimiler « inconnu » à « zéro » ?',3,3],
['Deux dossiers sont reçus : l’un est admissible avec stock, l’autre non admissible. Quelles actions seront exécutées sur ces deux dossiers ?',[0,2]]]);
group(2,'2.8',['Quatre combinaisons','Huit combinaisons','Condition indifférente','Fusion de règles aux actions identiques'],'n conditions binaires indépendantes donnent au maximum 2^n combinaisons. Un tiret signifie « sans effet », pas « information absente ».',[
['Avant simplification, combien de combinaisons donnent deux conditions binaires indépendantes ?',0,1],
['Avant simplification, combien de combinaisons donnent trois conditions binaires indépendantes ?',1],
['Dans une table, le stock est noté « – » lorsque le client est refusé quelle que soit sa valeur. Que signifie ce signe ?',2],
['Deux colonnes ne diffèrent que sur le stock, mais imposent toutes deux le refus. Quelle simplification peut être envisagée ?',3],
['Pour simplifier sans changer la décision, quels principes concernent une condition sans effet et des règles équivalentes ?',[2,3],3]]);
group(2,'2.9',['Passerelle XOR','Passerelle AND','Passerelle OR','Événement de fin'],'XOR choisit une branche ; AND les active toutes ; OR en active une ou plusieurs selon les conditions ; la fin marque un résultat.',[
['Une demande doit être soit acceptée, soit refusée, jamais les deux. Quel élément est adapté ?',0,1],
['Après validation, il faut obligatoirement préparer le colis et établir la facture en parallèle. Quelle passerelle choisir ?',1],
['Selon les options souscrites, envoyer un SMS, un courriel ou les deux. Au moins une notification est requise. Quelle passerelle convient ?',2],
['Le processus doit marquer explicitement que la livraison est confirmée et terminée. Quel événement choisir ?',3],
['Une activité impose toutes les branches ; une autre n’en active qu’une ou plusieurs selon les conditions. Quels éléments répondent respectivement à ces deux besoins ?',[1,2],3]]);
group(2,'2.9',['Pool','Couloir / lane','Flux de séquence','Flux de message'],'Un pool représente un participant ; les lanes répartissent les responsabilités. La séquence reste dans un pool, le message relie des participants distincts.',[
['Une entreprise et son transporteur sont deux participants distincts. Quel contenant utilise-t-on pour chacun ?',0],
['Au sein de l’entreprise, on répartit ventes et entrepôt par responsabilité. Quel élément utiliser ?',1],
['Deux tâches successives sont dans le même pool. Quel lien décrit leur enchaînement ?',2,1],
['Une entreprise transmet une demande à un fournisseur placé dans un autre pool. Quel flux représente cet échange ?',3],
['Pour représenter les rôles internes et les échanges entre deux participants, quels éléments sont nécessaires ?',[1,3],3]]);
group(2,'2.9',['Début : événement déclencheur','Tâche : travail à accomplir','Convergence AND : attendre les branches parallèles activées','DFI : représentation prioritaire de la chronologie'],'BPMN décrit le déroulement ; les tâches sont des travaux et les événements des occurrences. Le DFI ne décrit pas prioritairement la chronologie.',[
['« Commande reçue » déclenche un processus. Quel type d’élément doit être représenté ?',0,1],
['« Inspecter le produit » demande un travail de l’entrepôt. Quel élément convient ?',1,1],
['Une facture et un colis sont préparés en parallèle ; on ne poursuit qu’après les deux. Quel mécanisme choisir ?',2,3],
['Un étudiant choisit un DFI pour montrer avant tout l’ordre temporel des activités. Quelle assimilation fait-il ?',3],
['Pour modéliser la réception d’une demande puis le travail de vérification, quels éléments BPMN faut-il distinguer ?',[0,1]]]);
group(2,'2.10',['Cadrer les limites et les hypothèses','Valider avec les acteurs concernés','Déduire les pratiques réelles du seul organigramme','Omettre les exceptions pour simplifier la réalité'],'Un modèle utile repose sur un périmètre, des preuves et une validation. Les pratiques et exceptions ne se déduisent pas d’une structure administrative.',[
['Une étude hésite entre traiter uniquement le remboursement et tout le parcours client. Quelle action doit précéder les diagrammes ?',0],
['Le schéma est rédigé, mais les agents trouvent que certains transferts sont inexacts. Quelle étape faut-il réaliser ?',1],
['Un analyste dessine les échanges sans entretien ni observation, uniquement depuis les noms des services. Quelle méthode insuffisante emploie-t-il ?',2],
['Les retours litigieux existent réellement, mais sont supprimés du modèle sans mention. Quelle erreur est commise ?',3],
['Quelles pratiques rendent un modèle de retour e-commerce vérifiable et partagé ?',[0,1],3]]);
group(3,'3.1',['Symptôme','Cause à vérifier','Impact','Preuve'],'Un symptôme est observé ; une cause explique ; un impact est une conséquence ; une preuve étaye un constat. Une hypothèse doit être testée.',[
['« 20 % des dossiers dépassent 48 heures » décrit directement quoi ?',0,1],
['« Les retards viennent peut-être de la double saisie » est présenté sans validation. De quoi s’agit-il ?',1],
['Les clients abandonnent leur demande à cause du retard. Quel élément du diagnostic est décrit ?',2],
['Les horodatages permettent de localiser l’attente avant validation. Quel rôle jouent-ils ?',3],
['Pour étayer le constat puis expliquer son mécanisme, quels éléments faut-il associer sans les confondre ?',[1,3],3]]);
group(3,'3.1',['Définir un écart observable','Tester les hypothèses avec des preuves','Acheter immédiatement un logiciel','Attribuer par défaut toute erreur aux employés'],'Un diagnostic part d’un écart mesurable et examine les causes avant de choisir une solution.',[
['Une demande se limite à « notre logiciel est mauvais ». Quelle première action rend le problème analysable ?',0],
['Des agents évoquent une ressaisie inutile, mais les erreurs n’ont pas été localisées. Quelle démarche faut-il engager ?',1],
['Une équipe choisit un fournisseur avant d’avoir mesuré le fonctionnement réel. Quelle action prématurée réalise-t-elle ?',2],
['Sans observation, un rapport conclut que le personnel est négligent. Quelle erreur de méthode illustre-t-il ?',3],
['Quelles étapes sont nécessaires pour passer d’une plainte vague à un diagnostic argumenté ?',[0,1],3]]);
group(3,'3.2',['Observation de dossiers réels','Entretiens avec les acteurs','Procédure écrite seulement','Modèle de la situation cible'],'L’AS-IS décrit les pratiques actuelles en croisant plusieurs sources. La cible relève du TO-BE.',[
['Pour savoir si un fichier parallèle est réellement utilisé, quelle source examine directement le travail effectué ?',0],
['Pour comprendre pourquoi les agents doublent la validation, quelle source permet de recueillir leurs explications ?',1],
['Une analyse décrit une validation comme automatique alors que personne n’a vérifié la pratique. Sur quelle source unique repose-t-elle ici ?',2],
['Un modèle décrit une saisie unique qui n’existe pas encore. Quelle catégorie représente-t-il ?',3],
['Pour confronter les pratiques observées aux explications des agents, quelles sources faut-il croiser ?',[0,1]]]);
group(3,'3.2',['Documenter et mesurer la double saisie','Vérifier la fonction de contrôle éventuelle','Supprimer toute duplication sans examen','Remplacer l’AS-IS par la procédure idéale'],'Une double saisie peut être un contrôle ou un contournement. Comprendre sa fonction précède la décision de suppression.',[
['Deux saisies sont observées, mais leur durée et leurs erreurs restent inconnues. Quelle action est adaptée ?',0],
['Une seconde saisie pourrait servir à vérifier les montants. Quelle vérification manque avant de la retirer ?',1,3],
['Un analyste retire la seconde saisie le jour de sa découverte sans demander pourquoi elle existe. Quelle décision prend-il ?',2],
['Le schéma actuel est corrigé pour ne montrer que ce que les agents devraient faire. Quelle confusion est introduite ?',3],
['Quelles démarches permettent de décider si la double saisie est évitable sans perdre un contrôle utile ?',[0,1],3]]);
group(3,'3.3',['10 dossiers/h','20 dossiers/h','35 dossiers/h','40 dossiers/h'],'Dans une chaîne simple sans perte, le débit maximal durable est limité par la plus faible capacité, pas par la plus forte.',[
['Trois étapes ont des capacités de 40, 20 et 35 dossiers/h. Quel est le débit maximal de cette chaîne simple ?',1],
['La saisie traite 35 dossiers/h, la validation 10 et la clôture 40. Quel débit maximal est possible ?',0],
['Les capacités passent à 40, 35 et 40 dossiers/h. Quel est le débit maximal ?',2],
['Les trois étapes peuvent chacune traiter 40 dossiers/h. Quel plafond de débit la capacité impose-t-elle ?',3],
['Deux chaînes indépendantes ont respectivement pour capacités (40,20,35) et (35,10,40). Quels débits maximaux correspondent à ces deux chaînes ?',[0,1],3]]);
group(3,'3.3',['La file augmente de 15 dossiers/h','La file augmente de 20 dossiers/h','La file ne croît pas sous ces hypothèses','Accélérer une étape non contraignante ne relève pas le plafond'],'Pour une file simple, comparer les arrivées à la capacité de traitement. Les conclusions supposent un flux stable et aucune perte.',[
['35 dossiers/h arrivent devant une validation limitée à 20/h. Quel est l’accroissement de la file ?',0],
['40 dossiers/h arrivent devant une validation limitée à 20/h. Quel est l’accroissement de la file ?',1],
['Dans un scénario déterministe stable, 15 dossiers/h arrivent à un poste capable de traiter 20/h. Que peut-on conclure sur la croissance de sa file ?',2],
['La validation limite le débit à 20/h. Accélérer la clôture de 35 à 50/h suffit-il à relever le plafond ? Choisir le constat correct.',3,3],
['La chaîne reçoit 40/h, la validation traite 20/h et la clôture 35/h. Quels constats sont justifiés ?',[1,3],3]]);
group(3,'3.4',['Besoin métier','Exigence fonctionnelle','Exigence non fonctionnelle','Critère d’acceptation'],'Le besoin vise un résultat ; la fonction un comportement ; le non-fonctionnel une qualité ; le critère précise la vérification.',[
['« Réduire les erreurs de saisie » exprime quoi ?',0,1],
['« Le système doit notifier le valideur à l’arrivée d’un dossier » exprime quoi ?',1,1],
['« 95 % des notifications doivent arriver en moins de 30 secondes » exprime quoi ?',2],
['« Sur 100 demandes de test, vérifier qu’au moins 95 respectent le seuil » représente quoi ?',3],
['Une équipe décrit la notification automatique puis la manière de la tester sur un échantillon. Quels éléments produit-elle ?',[1,3]]]);
group(3,'3.5',['Les 5 pourquoi','Ishikawa','Test d’une hypothèse causale','Preuve automatique d’une cause'],'Les 5 pourquoi approfondissent une chaîne ; Ishikawa classe des hypothèses. Aucun des deux ne remplace leur validation par des données.',[
['On demande successivement pourquoi le colis est faux, pourquoi le code est erroné et pourquoi il est ressaisi. Quelle méthode est utilisée ?',0,1],
['On organise les causes possibles en méthodes, personnes, matériel et données. Quel outil utilise-t-on ?',1,1],
['On compare des dossiers avec et sans ressaisie pour examiner son lien avec les erreurs. Quelle démarche est décrite ?',2],
['Un rapport affirme qu’un diagramme de causes suffit à prouver la responsabilité de la formation. Quelle propriété lui attribue-t-il à tort ?',3],
['Pour approfondir une explication puis vérifier qu’elle correspond aux faits, quelles démarches sont complémentaires ?',[0,2],3]]);
group(3,'3.6',['3 %','7 %','90 %','20 dossiers/h'],'Taux = partie / total × 100 ; débit = volume / durée. Choisir une unité adaptée et un dénominateur explicite.',[
['12 dossiers sont erronés sur 400 dossiers traités. Quel taux d’erreur obtient-on ?',0,1],
['35 demandes sont erronées sur 500. Quel est le taux ?',1],
['90 dossiers sur 100 respectent le délai. Quel est le taux de respect du délai ?',2],
['160 dossiers sont terminés en 8 heures. Quel débit obtient-on ?',3],
['Sur 400 dossiers, 12 sont erronés ; une autre équipe termine 160 dossiers en 8 h. Quelles valeurs décrivent correctement ces deux mesures ?',[0,3]]]);
group(3,'3.6',['4 points de pourcentage','Environ 57 % de baisse relative','40 % de baisse relative','Une baisse de 4 % relativement au taux initial'],'Passer de 7 % à 3 % donne 4 points de différence et (7−3)/7 ≈ 57 % de réduction relative.',[
['Le taux d’erreur passe de 7 % à 3 %. Quelle différence exprime-t-on en points de pourcentage ?',0],
['Le taux passe de 7 % à 3 %. Quelle est sa réduction relative approximative ?',1],
['Le taux passe de 5 % à 3 %. Quelle est sa réduction relative ?',2],
['Un taux passe de 7 % à 3 %. Un rapport confond points et pourcentage relatif : quelle formulation parmi les propositions illustre cette confusion ?',3,3],
['Quelles formulations décrivent correctement une évolution de 7 % à 3 % ?',[0,1],3]]);
group(3,'3.6',['Moyenne : 6 h','Médiane : 2 h','Le cas extrême reste important','Tous les dossiers prennent 6 h'],'Pour 1, 2, 2, 3 et 22 h, la somme est 30, la moyenne 6 et la médiane 2. Une moyenne ne décrit pas chaque dossier.',[
['Les délais sont 1, 2, 2, 3 et 22 heures. Quelle est la moyenne ?',0],
['Avec ces mêmes cinq délais triés, quelle est la médiane ?',1],
['La médiane semble bonne, mais un dossier prend 22 h. Quelle précaution de lecture reste pertinente ?',2],
['Un responsable applique la moyenne à chaque dossier individuel. Quelle conclusion injustifiée tire-t-il ?',3],
['Quels résultats numériques sont exacts pour la série 1, 2, 2, 3, 22 heures ?',[0,1],3]]);
group(3,'3.7',['Éviter','Réduire','Transférer','Accepter'],'Éviter renonce à l’activité ; réduire limite probabilité/impact ; transférer partage certaines conséquences ; accepter est une décision explicite.',[
['Une organisation abandonne une activité jugée trop risquée. Quelle réponse choisit-elle ?',0,1],
['Elle met en place une reprise testée pour limiter les effets d’une panne. Quelle réponse est décrite ?',1],
['Elle souscrit une assurance pour partager certaines conséquences financières. Quelle réponse est décrite ?',2],
['Après évaluation, la direction tolère explicitement un risque résiduel. Quelle réponse choisit-elle ?',3],
['Une équipe renforce les contrôles et assure certaines conséquences restantes. Quelles réponses combine-t-elle ?',[1,2],3]]);
group(3,'3.7',['Risque résiduel','Responsable du risque','Matrice qualitative de priorité','Perte financière exacte'],'Une matrice qualitative hiérarchise selon des échelles définies ; elle ne calcule pas une perte monétaire exacte.',[
['Après les mesures de contrôle, une possibilité d’incident demeure. Comment la nommer ?',0,1],
['Le traitement doit être suivi et réévalué par une personne identifiée. Quel élément faut-il désigner ?',1],
['Une organisation croise probabilité faible/moyenne/forte et impact faible/moyen/fort. Quel outil utilise-t-elle ?',2],
['Un rapport transforme directement un score ordinal 3 × 3 en euros de dommage attendu. Quel résultat prétend-il obtenir à tort ?',3,3],
['Après un traitement, quels éléments permettent de reconnaître ce qui subsiste et qui doit le suivre ?',[0,1]]]);
group(3,'3.8',['Disponibilité','Latence','Performance métier','Causalité établie'],'Disponibilité : accès au service ; latence : temps de réponse ; performance métier : résultat du processus. Une succession temporelle ne prouve pas une cause.',[
['Un service est accessible 99,9 % du temps prévu. Quelle dimension mesure-t-on ?',0,1],
['Une requête reçoit une réponse en 100 ms. Quelle mesure est décrite ?',1,1],
['Le délai de validation des dossiers reste de quatre jours malgré des requêtes rapides. Quelle dimension reste dégradée ?',2],
['Après un déploiement, les délais diminuent, mais le volume a aussi chuté. Quelle conclusion n’est pas encore démontrée ?',3,3],
['Pour examiner à la fois la rapidité technique d’une requête et l’atteinte du résultat organisationnel, quelles dimensions faut-il distinguer ?',[1,2]]]);
group(3,'3.9',['Relier la proposition à une cause étayée','Définir KPI, cible et conditions de vérification','Masquer les limites de l’échantillon','Choisir uniquement la technologie la plus récente'],'Une recommandation relie preuves, causes, options et résultats mesurables. Les limites doivent être explicites.',[
['Une recommandation propose une intégration sans expliquer le problème qu’elle résout. Quel lien manque ?',0],
['Un pilote est annoncé « réussi » sans mesure ni seuil. Que faut-il préciser ?',1],
['Une étude ne porte que sur deux dossiers atypiques, mais le rapport ne le mentionne pas. Quelle pratique fautive est décrite ?',2],
['Le coût, le risque et les besoins sont ignorés au profit de la nouveauté. Quelle méthode de choix est utilisée ?',3],
['Quelles composantes rendent une recommandation vérifiable après mise en œuvre ?',[0,1],3]]);
group(4,'4.1',['Livraison technique','Adoption effective','Bénéfice métier','Gestion du changement'],'Un outil disponible, son usage réel et ses bénéfices sont trois résultats distincts. Le changement accompagne leur articulation.',[
['Le portail a été installé et répond aux tests techniques. Quel résultat est directement établi ?',0,1],
['Les agents traitent leurs dossiers via le portail plutôt que dans les fichiers parallèles. Quel résultat est observé ?',1],
['Le taux de dossiers incomplets diminue après vérification sur un périmètre comparable. Quel type de résultat mesure-t-on ?',2],
['Une démarche prépare les rôles, la formation et le passage au fonctionnement cible. Comment la nommer ?',3,1],
['Le portail est accessible, mais les agents ne l’utilisent pas. Quelles dimensions cet écart oblige-t-il à distinguer ?',[0,1]]]);
group(4,'4.2',['Cadrage','Analyse des besoins','Conception','Tests / recette'],'Le cadrage fixe les limites ; l’analyse recueille les besoins ; la conception définit la solution ; les tests vérifient son acceptation.',[
['On définit les objectifs, le périmètre, les contraintes et la gouvernance. Quelle phase est décrite ?',0,1],
['On recueille et clarifie ce que le métier attend du futur portail. Quelle phase est décrite ?',1],
['On transforme les exigences en modèle du fonctionnement cible. Quelle phase est décrite ?',2],
['On exécute des scénarios pour vérifier les exigences impératives. Quelle phase est décrite ?',3],
['Pour connaître d’abord les besoins puis vérifier que le résultat y répond, quelles phases sont indispensables ?',[1,3]]]);
group(4,'4.2',['Livrable','Critère d’acceptation','Périmètre','Exploitation et maintien du service'],'Un livrable est un résultat à fournir ; un critère le valide ; le périmètre fixe les inclusions/exclusions. Le service continue après le projet.',[
['Le portail de demandes est un résultat concret que l’équipe doit fournir. De quoi s’agit-il ?',0,1],
['« Un utilisateur peut soumettre puis suivre sa demande » sert à valider le portail. De quoi s’agit-il ?',1],
['Le projet couvre les demandes internes mais exclut les achats fournisseurs. Quel élément est défini ?',2],
['Le projet est clôturé, mais la disponibilité et la sécurité doivent être maintenues. Quelle activité se poursuit ?',3],
['Pour éviter de déclarer terminé un résultat non vérifié, quels éléments faut-il associer ?',[0,1]]]);
group(4,'4.2',['Démarche séquentielle','Démarche itérative','Évaluation des bénéfices','Absence de maintenance après livraison'],'Une démarche peut être séquentielle ou itérative. La livraison ne supprime ni l’exploitation ni la mesure des effets.',[
['Les exigences sont stables et les phases sont planifiées principalement l’une après l’autre. Quelle démarche est décrite ?',0],
['L’équipe teste un prototype, recueille les retours puis reprend la conception. Quelle démarche est décrite ?',1],
['Après mise en service, on compare les résultats à la situation initiale. Quelle étape est décrite ?',2],
['Un projet considère que les correctifs et la sécurité deviennent inutiles après la mise en service. Quelle erreur est commise ?',3],
['Des besoins incertains demandent des essais progressifs et une vérification finale des effets. Quelles approches sont pertinentes ?',[1,2],3]]);
group(4,'4.3',['R — réalise','A — répond du résultat et valide','C — consulté','I — informé'],'R exécute, A porte la responsabilité finale, C donne un avis et I reçoit l’information. On recherche généralement un A clair par activité.',[
['Une développeuse construit l’interface. Quel rôle RACI décrit la réalisation ?',0,1],
['La responsable métier porte la responsabilité finale et valide les règles. Quel rôle joue-t-elle ?',1,1],
['La sécurité donne son avis avant une décision, sans responsabilité finale sur l’activité décrite. Quel rôle joue-t-elle ?',2],
['Les agents reçoivent la date de déploiement sans participer à cette décision. Quel rôle est décrit ?',3],
['Une même personne construit un livrable et en assume aussi la responsabilité finale. Quels rôles cumule-t-elle ?',[0,1]]]);
group(4,'4.3',['Associer étroitement un acteur influent et concerné','Adapter la communication aux attentes','Attribuer plusieurs autorités finales ambiguës','Utiliser RACI comme substitut à toute coordination'],'La communication dépend du pouvoir, de l’intérêt et des contraintes. RACI clarifie les rôles mais ne remplace pas la coordination.',[
['La responsable d’un service peut bloquer le projet et sera fortement affectée. Quelle approche privilégier ?',0],
['Un groupe utilise rarement le nouvel outil mais doit connaître ses changements. Quel principe guide l’information à lui transmettre ?',1],
['Une activité compte trois personnes qui revendiquent chacune la décision finale sans règle d’arbitrage. Quel défaut apparaît ?',2],
['Une équipe cesse toute réunion et toute escalade parce qu’elle a produit une matrice RACI. Quelle erreur commet-elle ?',3],
['Quelles pratiques favorisent un accompagnement adapté des parties prenantes ?',[0,1]]]);
group(4,'4.4',['AS-IS','TO-BE','Analyse des écarts','Choix d’un moyen technique'],'AS-IS décrit le présent, TO-BE le fonctionnement cible, l’analyse des écarts les changements nécessaires ; le logiciel est un moyen.',[
['Le schéma montre les deux saisies manuelles effectivement réalisées aujourd’hui. De quoi s’agit-il ?',0,1],
['Le modèle propose une saisie unique, des contrôles et un circuit d’exception. Que décrit-il ?',1],
['On identifie les nouvelles compétences, données et responsabilités nécessaires entre présent et cible. Quelle analyse mène-t-on ?',2],
['Après définition du processus cible, on retient une interface pour le mettre en œuvre. Quel type de décision prend-on ?',3],
['Pour préparer le passage au futur fonctionnement, quels éléments décrivent la cible et les changements nécessaires ?',[1,2],3]]);
group(4,'4.4',['Conserver les contrôles utiles','Prévoir les exceptions et reprises','Supprimer toutes les validations par principe','Assimiler le TO-BE à un nom de logiciel'],'Un processus cible répond aux causes tout en préservant les contrôles et en prévoyant les cas d’échec.',[
['Deux validations redondantes sont fusionnées, mais les commandes à risque gardent un contrôle renforcé. Quel principe est respecté ?',0],
['L’intégration peut échouer ; on définit une file d’erreurs et une reprise sans doublon. Quel principe applique-t-on ?',1],
['Pour accélérer le processus, on retire aussi un contrôle réglementaire indispensable sans analyse. Quelle erreur est commise ?',2,3],
['Le document de cible contient seulement « acheter le produit X », sans activités ni responsabilités. Quelle confusion introduit-il ?',3],
['Quelles précautions doivent accompagner une cible reposant sur une saisie unique automatisée ?',[0,1],3]]);
group(4,'4.5',['Amélioration incrémentale','BPR / refonte fondamentale','Automatisation de l’ancien fonctionnement','Vérification des risques de transition'],'BPR repense règles et frontières ; l’incrémental ajuste l’existant. Automatiser les étapes héritées ne constitue pas nécessairement une refonte.',[
['Une équipe retire deux champs inutiles d’un formulaire existant. Quelle approche illustre-t-elle ?',0,1],
['Quatre services sont remplacés par un guichet unique avec de nouvelles responsabilités et règles. Quelle approche est décrite ?',1],
['Les mêmes transferts inutiles sont conservés, mais réalisés par des robots. Quel changement a surtout été effectué ?',2],
['Avant une refonte, on examine continuité d’activité, contrôles et conséquences sociales. Quelle étape est décrite ?',3],
['Une refonte radicale nécessite un examen de la continuité et des impacts. Quels éléments faut-il associer ?',[1,3],3]]);
group(4,'4.6',['Lean','PDCA','Six Sigma / DMAIC','Méthodes interchangeables sans distinction'],'Lean vise la valeur et les gaspillages ; PDCA l’expérimentation ; DMAIC les défauts et la variabilité. Elles peuvent se compléter.',[
['On repère attentes, ressaisies et surtraitements qui n’apportent pas de valeur. Quelle approche mobilise-t-on ?',0,1],
['Une équipe planifie un essai, le réalise, mesure ses résultats puis ajuste. Quel cycle suit-elle ?',1],
['Une démarche définit un défaut, mesure, analyse, améliore puis contrôle sa variabilité. Quelle méthode est décrite ?',2],
['Un rapport affirme que Lean, PDCA et DMAIC signifient exactement la même chose. Quelle conception adopte-t-il ?',3],
['Pour réduire les gaspillages et tester progressivement une nouvelle procédure, quelles méthodes peuvent être combinées ?',[0,1]]]);
group(4,'4.6',['Plan','Do','Check','Act'],'PDCA : planifier, réaliser, vérifier, agir/standardiser ou ajuster. La mesure précède la décision de généralisation.',[
['On formule l’objectif et l’hypothèse avant le pilote. Quelle phase PDCA est-ce ?',0,1],
['On teste le nouveau formulaire dans une petite équipe. Quelle phase est-ce ?',1,1],
['On compare les délais et les erreurs du pilote à la référence. Quelle phase est-ce ?',2],
['Les résultats sont bons et l’équipe standardise la nouvelle règle. Quelle phase est-ce ?',3],
['Après un essai, on mesure les résultats puis on décide de modifier la règle. Quelles phases s’enchaînent ?',[2,3]]]);
group(4,'4.7',['Automatiser avec contrôles','Simplifier ou stabiliser d’abord','Assister avec jugement humain','Surveiller et gérer les exceptions'],'L’automatisation dépend des règles, de la qualité des données et des conséquences. Elle exige supervision, traçabilité et reprise.',[
['Une tâche est fréquente, ses règles stables et les données validées ; ses erreurs sont maîtrisables. Quelle orientation est adaptée ?',0],
['Une procédure change chaque semaine et produit des données incohérentes. Quelle action privilégier avant de l’automatiser ?',1],
['Un dossier litigieux exige une appréciation contextuelle à fort impact. Quelle approche est préférable ?',2],
['Un robot fonctionne déjà ; il faut repérer les échecs et traiter les dossiers inhabituels. Quelle activité reste nécessaire ?',3],
['Des champs obligatoires peuvent être vérifiés automatiquement, mais les dossiers ambigus doivent rester examinés par un agent. Quelles approches combiner ?',[0,2],3]]);
group(4,'4.8',['Éliminer l’option non conforme','Comparer les options admissibles par critères pondérés','Tester la sensibilité aux hypothèses','Choisir uniquement le prix d’achat le plus bas'],'Les impératifs sont des filtres ; les poids classent les options admissibles. TCO et sensibilité évitent une comparaison trompeuse.',[
['Une solution viole une exigence de sécurité impérative, même si son score moyen est élevé. Que faire ?',0],
['Deux solutions respectent toutes les exigences impératives. Comment structurer leur comparaison selon les objectifs ?',1],
['Un classement dépend fortement du poids donné au coût. Quelle vérification faut-il réaliser ?',2],
['Migration et maintenance sont ignorées pour ne comparer que les licences. Quelle méthode insuffisante est utilisée ?',3],
['Après le filtre des impératifs, quelles démarches permettent de comparer et d’éprouver le classement ?',[1,2],3]]);
group(4,'4.8',['3,9 / 5','3,6 / 5','Le classement peut changer avec les poids','Le score prouve une supériorité absolue'],'Avec les poids 50/30/20, A (4/3/5) vaut 3,9 et B (3/5/3) vaut 3,6. Les scores dépendent des poids et des échelles.',[
['Poids : métier 50 %, coût 30 %, intégration 20 %. Notes A : 4, 3, 5. Quel score obtient A ?',0],
['Mêmes poids 50/30/20. Notes B : 3, 5, 3. Quel score obtient B ?',1],
['En donnant davantage de poids au coût, B dépasse A. Quelle conclusion cette analyse illustre-t-elle ?',2,3],
['Une équipe traite son classement pondéré comme valable pour tous les objectifs et toutes les hypothèses. Quelle affirmation fait-elle ?',3],
['Avec les données initiales, quels constats sont exacts pour le score de A et la portée du classement ?',[0,2],3]]);
group(4,'4.9',['Usage réel dans les dossiers','Connexions seules','Écouter et examiner les difficultés concrètes','Formation adaptée et assistance'],'L’adoption se mesure dans les pratiques. Une résistance peut signaler un défaut réel ; connexions et adoption ne sont pas équivalentes.',[
['On veut savoir si le portail remplace effectivement les fichiers parallèles. Quel indicateur privilégier ?',0],
['Un tableau ne mesure que le nombre d’ouvertures de session et conclut à l’adoption complète. Sur quelle mesure insuffisante repose-t-il ?',1],
['Les agents signalent une hausse de la charge liée au nouveau formulaire. Quelle première attitude est adaptée ?',2],
['Les agents ne maîtrisent pas les fonctions liées à leur rôle. Quel accompagnement répond au problème ?',3],
['Pour traiter une résistance liée à une difficulté d’usage, quelles actions peuvent se compléter ?',[2,3]]]);
group(4,'4.10',['50 %','−25 %','100 %','40 000 $ de coût total'],'ROI = (bénéfices−coûts)/coûts × 100 sur une période explicite. Le TCO additionne les coûts pertinents de cette période.',[
['Sur un an, coûts 40 000 $ et bénéfices réalisés 60 000 $. Quel ROI obtient-on ?',0],
['Sur un an, coûts 40 000 $ et bénéfices réalisés 30 000 $. Quel ROI obtient-on ?',1],
['Sur un an, coûts 40 000 $ et bénéfices réalisés 80 000 $. Quel ROI obtient-on ?',2],
['Achat 25 000 $, intégration 10 000 $, exploitation et formation 5 000 $ la première année. Quel est le TCO de cette année ?',3],
['Avec ces coûts de première année et 60 000 $ de bénéfices monétaires réalisés, quels résultats sont exacts ?',[0,3],3]]);
group(5,'5.1',['Numérisation','Digitalisation','Transformation numérique','Aucune amélioration démontrée par le seul changement de support'],'Numériser convertit un support ; digitaliser utilise le numérique dans une activité ; transformer repense plus largement le fonctionnement et la valeur.',[
['Une équipe scanne les formulaires papier en PDF. Quel changement est directement réalisé ?',0,1],
['Les usagers remplissent désormais le formulaire en ligne au lieu de l’envoyer sur papier. Quel niveau est principalement décrit ?',1],
['Un guichet unique numérique remplace plusieurs circuits, avec nouveaux rôles et nouvelles règles. Quel changement est décrit ?',2],
['Les factures sont scannées, mais une saisie supplémentaire est ajoutée et aucun résultat n’est mesuré. Quelle conclusion prudente retenir ?',3,3],
['Un projet convertit les archives puis repense l’ensemble de la relation avec les bénéficiaires. Quels niveaux de changement sont explicitement présents ?',[0,2]]]);
group(5,'5.2',['IaaS','PaaS','SaaS','Responsabilités à examiner selon le contrat'],'IaaS : système et applications côté client ; PaaS : environnement géré ; SaaS : application fournie. Le contrat précise les responsabilités.',[
['Le client administre son système et ses applications sur une machine virtuelle fournie. Quel modèle est décrit ?',0,1],
['Une équipe déploie son code sans administrer le système sous-jacent. Quel modèle correspond ?',1,1],
['Une organisation utilise un CRM prêt à l’emploi accessible en ligne. Quel modèle correspond ?',2],
['On veut déterminer exactement qui gère une configuration ou un accès dans une offre donnée. Quelle vérification est nécessaire ?',3],
['Une organisation utilise un CRM en ligne et déploie son propre code sur une plateforme managée. Quels modèles sont présents ?',[1,2]]]);
group(5,'5.2',['Élasticité','Mutualisation','Réversibilité','Responsabilité client sur les accès et usages'],'Élasticité : ajuster les ressources ; mutualisation : les partager avec isolation ; réversibilité : quitter/restituer les données ; le cloud n’annule pas les responsabilités client.',[
['Les ressources augmentent pendant un pic puis diminuent. Quel concept est illustré ?',0,1],
['Plusieurs clients utilisent une infrastructure partagée avec isolation. Quel principe est décrit ?',1],
['L’organisation vérifie qu’elle pourra exporter ses données et changer de fournisseur. Quel enjeu examine-t-elle ?',2],
['Même en SaaS, l’entreprise doit contrôler qui peut consulter ses dossiers. Quel principe est illustré ?',3],
['Pour maîtriser une hausse de charge et préparer un futur départ du fournisseur, quels enjeux examiner ?',[0,2],3]]);
group(5,'5.2',['Surveiller les coûts variables','Comparer disponibilité et latence aux besoins','Supposer que toute obligation passe au fournisseur','Choisir sans examiner la localisation ni la sortie'],'Le choix cloud dépend du coût total, du service attendu, de la sécurité et de la capacité à quitter le fournisseur.',[
['Une application peut consommer beaucoup plus lors des pics. Quel suivi financier faut-il prévoir ?',0],
['Le métier exige un accès rapide pendant des heures précises. Quels critères techniques examiner ?',1],
['Une équipe cesse de gérer les autorisations après le passage au cloud. Quelle supposition dangereuse fait-elle ?',2],
['Un fournisseur est retenu sans examen du retour des données ni des lieux d’hébergement. Quelle méthode de choix est décrite ?',3],
['Avant de choisir une offre pour un service à charge variable et sensible au délai, quelles analyses sont nécessaires ?',[0,1],3]]);
group(5,'5.3',['Règles explicites','Apprentissage supervisé','Apprentissage non supervisé','IA générative'],'Les règles sont écrites ; le supervisé apprend d’exemples étiquetés ; le non supervisé recherche des structures ; le génératif produit du contenu.',[
['Un système applique « si montant > seuil, demander validation », sans apprentissage. Quel mécanisme est décrit ?',0,1],
['Un modèle apprend à partir de tickets associés à leurs catégories correctes. Quel apprentissage utilise-t-il ?',1],
['Un modèle cherche des regroupements dans des demandes sans catégories fournies. Quel apprentissage utilise-t-il ?',2],
['Un outil rédige une proposition de réponse au client. Quel usage est décrit ?',3,1],
['Une solution apprend à classer des tickets étiquetés et rédige un brouillon de réponse. Quels mécanismes sont explicitement présents ?',[1,3]]]);
group(5,'5.3',['Classification','Prédiction','Génération','Décision humaine contextualisée'],'Classer attribue une catégorie ; prédire estime une valeur future ; générer produit du contenu. Une sortie du modèle n’est pas à elle seule une décision justifiée.',[
['Attribuer « facturation » ou « technique » à un ticket relève de quel usage ?',0,1],
['Estimer le nombre de demandes du mois prochain relève de quel usage ?',1],
['Produire un brouillon de courriel relève de quel usage ?',2,1],
['Un agent examine les conséquences d’un cas incertain et choisit l’action finale. Quel rôle joue-t-il ?',3],
['Un outil attribue un service au ticket puis propose un texte de réponse. Quels usages du modèle sont présents ?',[0,2]]]);
group(5,'5.3',['Évaluer sur des données séparées','Examiner les erreurs par catégorie','Confondre précision globale et fiabilité de tous les groupes','Déployer sans mécanisme de revue des cas incertains'],'L’évaluation doit considérer généralisation, catégories rares, biais et conséquences. Les cas incertains peuvent nécessiter une revue humaine.',[
['Pour éviter de mesurer seulement la mémorisation des exemples d’entraînement, quelle démarche adopter ?',0],
['La précision globale est élevée, mais les tickets rares semblent souvent mal routés. Quel examen réaliser ?',1],
['Un service conclut que chaque catégorie est fiable parce que le score moyen est bon. Quelle erreur commet-il ?',2],
['Les demandes ambiguës sont automatiquement routées sans alerte ni possibilité d’examen. Quelle faiblesse est décrite ?',3],
['Quelles mesures permettent d’éprouver un classificateur au-delà d’un seul score global ?',[0,1],3]]);
group(5,'5.4',['Volume','Vélocité','Variété','Véracité'],'Volume : quantité ; vélocité : rythme ; variété : formats ; véracité : fiabilité. La valeur concerne l’utilité métier.',[
['Une organisation conserve plusieurs milliards d’événements. Quel V décrit leur quantité ?',0,1],
['Des capteurs produisent des événements en continu à très grande fréquence. Quel V décrit ce rythme ?',1],
['Les sources combinent texte, images et transactions structurées. Quel V est illustré ?',2],
['De nombreux relevés sont erronés ou de provenance incertaine. Quel V est en cause ?',3],
['Une plateforme reçoit rapidement des images, journaux et tableaux. Quels V décrivent le rythme et la diversité des formats ?',[1,2]]]);
group(5,'5.4',['Ingestion','Nettoyage / transformation','Traitement par lots','Streaming'],'Un pipeline reçoit et prépare les données. Le batch regroupe avant traitement ; le streaming traite les événements au fil de leur arrivée.',[
['Un pipeline réceptionne les événements émis par les applications. Quelle étape est décrite ?',0,1],
['On normalise les codes et traite les doublons avant l’analyse. Quelle étape réalise-t-on ?',1],
['Les ventes de la journée sont regroupées et analysées la nuit. Quel mode de traitement est décrit ?',2],
['Les mouvements de stock sont traités au fil de leur arrivée pour repérer rapidement une rupture. Quel mode est décrit ?',3],
['Une alerte de stock dépend d’événements entrants et doit réagir au fil de l’eau. Quelles étapes ou approches sont explicitement nécessaires ?',[0,3],3]]);
group(5,'5.5',['ETL','ELT','Entrepôt de données','Tableau de bord'],'ETL transforme avant chargement ; ELT charge puis transforme ; l’entrepôt consolide l’historique ; le tableau affiche les indicateurs.',[
['Les données sont extraites, nettoyées puis chargées dans la cible. Quel schéma est décrit ?',0,1],
['Les données sont chargées dans la cible avant les transformations. Quel schéma est décrit ?',1],
['Un stockage consolide plusieurs années de ventes de plusieurs magasins pour l’analyse. De quoi s’agit-il ?',2],
['Un écran présente délai médian, volume et taux de livraison à temps. Quel outil est décrit ?',3],
['Pour consolider l’historique puis afficher les indicateurs, quels composants sont complémentaires ?',[2,3]]]);
group(5,'5.5',['Définition commune des métriques','Gestion des identifiants et annulations','Corrélation suffisante pour prouver une cause','Tableau visuel garantissant la qualité des données'],'Un indicateur comparable demande des définitions et données cohérentes. Une corrélation ou une belle présentation ne suffit pas à valider l’analyse.',[
['Deux régions ne prennent pas la même date comme début de livraison. Quel préalable manque à leur comparaison ?',0],
['Une commande figure deux fois et les commandes annulées gonflent le total. Quel travail faut-il entreprendre ?',1],
['Une région présente davantage de retards ; on conclut que sa localisation en est nécessairement la cause. Quelle erreur est commise ?',2,3],
['Un responsable croit les chiffres fiables uniquement parce que le tableau est bien présenté. Quelle supposition fait-il ?',3],
['Quelles précautions rendent une comparaison de livraison entre régions interprétable ?',[0,1],3]]);
group(5,'5.6',['RPA','Intégration API','Refonte / stabilisation préalable','Supervision et traitement des erreurs'],'La RPA agit via les interfaces ; l’API offre un contrat d’échange. Les règles et écrans doivent être assez stables, avec reprise et contrôle.',[
['Un robot ouvre un ancien logiciel et recopie des champs comme un utilisateur. Quelle technique utilise-t-il ?',0,1],
['Deux systèmes transmettent directement leurs données via une interface programmable adaptée. Quelle technique est décrite ?',1],
['Le logiciel n’a pas d’API, ses écrans changent chaque semaine et les règles sont ambiguës. Quelle orientation examiner avant un robot ?',2,3],
['Un bouton change et le robot s’arrête ; une alerte puis une reprise manuelle sont prévues. Quelle capacité opérationnelle est illustrée ?',3],
['Pour automatiser un écran ancien sans API, avec règles simples et écrans stables, quelles composantes associer ?',[0,3]]]);
group(5,'5.7',['Contrat API','Échange synchrone','Échange asynchrone','Idempotence'],'Une API décrit les opérations et données. Le synchrone attend une réponse ; l’asynchrone traite séparément ; l’idempotence évite des effets additionnels indésirables.',[
['Un document décrit les opérations disponibles, données attendues, réponses et erreurs. Que définit-il ?',0,1],
['Le service commandes attend la réponse du service stock avant de continuer. Quel échange réalise-t-il ?',1],
['Une commande est publiée dans une file, puis traitée séparément par la logistique. Quel échange est décrit ?',2],
['Une demande répétée avec la même clé ne crée pas une seconde commande. Quelle propriété est assurée ?',3],
['Des événements sont traités plus tard et peuvent être livrés plusieurs fois sans créer de double expédition. Quels mécanismes sont nécessaires ?',[2,3],3]]);
group(5,'5.7',['Message accepté par l’intermédiaire','Traitement métier terminé','Reprise et suivi d’état','Authentification et autorisation'],'L’acceptation d’un message ne prouve pas sa réalisation métier. Une intégration prévoit états, erreurs, identité et droits.',[
['Une file répond « message accepté » avant que la logistique le lise. Quel état est confirmé ?',0],
['La logistique a effectué et confirmé l’opération attendue. Quel état est établi ?',1],
['Un appel expire alors que son résultat reste inconnu. Quelle capacité faut-il prévoir avec l’idempotence ?',2,3],
['Une API doit vérifier l’identité du système appelant et ce qu’il peut faire. Quels contrôles sont concernés ?',3],
['Pour une intégration qui peut échouer et qui échange des données sensibles, quelles capacités doivent être prévues ?',[2,3],3]]);
group(5,'5.8',['Confidentialité','Intégrité','Disponibilité','Gouvernance des données'],'Confidentialité protège l’accès ; intégrité l’exactitude et les modifications ; disponibilité l’accès attendu ; la gouvernance fixe règles et responsabilités.',[
['Un employé consulte des dossiers qu’il n’est pas autorisé à voir. Quel objectif est directement compromis ?',0,1],
['Des montants sont modifiés sans autorisation. Quel objectif est directement compromis ?',1,1],
['Une panne empêche tous les agents d’accéder au service pendant les heures prévues. Quel objectif est compromis ?',2],
['On désigne un responsable de données et les règles de conservation et de qualité. Quelle démarche est décrite ?',3],
['Une organisation veut encadrer les responsabilités et empêcher les lectures non autorisées. Quels enjeux associer ?',[0,3]]]);
group(5,'5.8',['Moindre privilège','Restauration testée','Journalisation protégée et exploitable','Sauvegarde supposée suffisante sans essai'],'Les accès sont limités au nécessaire. Une sauvegarde doit pouvoir être restaurée ; un journal doit être protégé et utilisable.',[
['Un compte technique reçoit seulement les droits nécessaires à sa tâche. Quel principe est appliqué ?',0,1],
['Une équipe vérifie réellement qu’elle peut récupérer les données dans les conditions attendues. Quel contrôle réalise-t-elle ?',1],
['Les traces permettent d’étudier les incidents et leur accès est contrôlé. Quelle pratique est décrite ?',2],
['Des copies existent, mais personne n’a vérifié qu’elles peuvent être lues et restaurées. Quelle supposition fragile est faite ?',3],
['Pour limiter les droits d’un robot et rendre ses actions investigables, quelles pratiques associer ?',[0,2],3]]);
group(5,'5.9',['Équité et analyse des biais','Transparence et recours','Impact sur le travail et les ressources','Conformité juridique suffisante pour toute acceptabilité'],'L’analyse éthique examine les préjudices, l’équité, les recours et les effets organisationnels. La conformité ne répond pas à toute question éthique.',[
['Un outil de recrutement reproduit un déséquilibre historique entre groupes. Quel enjeu faut-il examiner ?',0],
['Un candidat doit pouvoir comprendre et contester une décision automatisée. Quel mécanisme est en jeu ?',1],
['Une optimisation accélère les dossiers mais accroît fortement la charge et la consommation de calcul. Quel impact faut-il étudier ?',2],
['Une équipe estime qu’aucune discussion éthique n’est nécessaire dès lors qu’un dispositif est légal. Quelle assimilation fait-elle ?',3,3],
['Pour un classement automatisé de candidatures, quelles mesures concernent directement l’équité et la possibilité de contester ?',[0,1]]]);
group(5,'5.10',['Confirmer les causes avant de choisir','Évaluer plusieurs résultats et effets indésirables','Généraliser sur un seul KPI favorable','Supposer que l’IA sera supérieure avant le pilote'],'Le cas numérique relie diagnostic, options, pilote et résultats. Un résultat isolé ou la nouveauté d’un outil ne suffit pas.',[
['Une équipe veut choisir entre API et RPA sans avoir confirmé le rôle de la ressaisie dans les retards. Quelle action précède le choix ?',0],
['Les réaffectations diminuent ; il reste à vérifier délai, erreurs par catégorie et satisfaction. Quelle démarche est décrite ?',1],
['Le délai baisse, mais les erreurs sur les tickets rares explosent ; la solution est tout de même déployée partout. Quelle erreur est commise ?',2,3],
['Un projet déclare le routage IA gagnant sans comparaison avec l’existant. Quelle supposition fait-il ?',3],
['Quelles pratiques rendent la décision de poursuivre un pilote argumentée ?',[0,1],3]]);
const transversal=[];
function cross(section,options,explanation,rows){group(5,section,options,explanation,rows);transversal.push(...banks[5].splice(-5).map((q,i)=>({...q,id:`t-${String(transversal.length+i+1).padStart(3,'0')}`,chapter:0,chapters:[...new Set(section.split(' / ').map(s=>Number(s[0])))],transversal:true,sources:section.split(' / ').map(s=>({section:s,url:`https://app.notion.com/p/${chapters[Number(s[0])-1].source}`}))})));}
cross('1.3 / 3.1 / 4.9',['Examiner pratiques, rôles et données','Mesurer l’usage réel et les effets','Ajouter seulement de la puissance','Confondre livraison et résultat'], 'Le SI dépasse les outils : le diagnostic examine les causes et le changement mesure adoption et bénéfices.',[
['Un CRM répond vite mais reste vide ; les vendeurs disent que la saisie double leur travail. Quelle investigation doit précéder un nouvel achat ?',0,3],
['Un portail a été livré et les agents se connectent, mais continuent les dossiers sur papier. Quelle vérification manque ?',1],
['Le diagnostic établit une responsabilité de validation non attribuée. Une direction achète uniquement un serveur plus rapide. Quelle réponse inadéquate choisit-elle ?',2],
['Un ERP est installé à temps ; on en déduit immédiatement que les retards ont diminué. Quelle confusion est faite ?',3],
['Après le lancement d’un outil peu adopté, quelles démarches combinent analyse du SI et accompagnement du changement ?',[0,1],3]]);
cross('2.5 / 2.9 / 5.7',['DFI','BPMN','API avec idempotence','Table de décision'],'La représentation des données, celle du déroulement et la mise en œuvre d’un échange répondent à des besoins différents.',[
['Avant une intégration, on veut localiser les données de commande et leurs transformations, sans représenter la chronologie. Quel modèle choisir ?',0],
['Un échange asynchrone nécessite de montrer les activités de réception, de traitement et les responsabilités. Quel modèle de processus choisir ?',1],
['Un message de commande peut être livré deux fois ; il faut éviter deux expéditions. Quelle propriété technique prévoir ?',2,3],
['Avant de coder l’admissibilité d’un retour, on veut couvrir toutes les combinaisons de conditions. Quel modèle aide à vérifier les règles ?',3],
['Pour examiner les données échangées et sécuriser les répétitions d’un appel, quels outils ou mécanismes sont complémentaires ?',[0,2],3]]);
cross('3.3 / 3.6 / 4.7',['Agir sur le goulot confirmé','Mesurer le processus de bout en bout','Automatiser seulement le poste déjà le plus rapide','Généraliser sans mesurer'], 'L’automatisation utile traite une contrainte démontrée et ses effets sont mesurés sur le processus entier.',[
['La saisie traite 60/h et la validation 15/h. Le projet peut ajouter des contrôleurs qualifiés. Quelle orientation répond à la contrainte ?',0,3],
['Une saisie passe de 4 à 1 minute, mais les dossiers attendent toujours deux jours. Quelle mesure complète manque ?',1],
['La validation limite le débit ; on accélère uniquement l’impression, qui avait de la capacité disponible. Quelle action réalise-t-on ?',2],
['Un robot fonctionne une fois en démonstration ; le service l’étend à tous les dossiers sans pilote. Quelle erreur est commise ?',3],
['Pour justifier une automatisation visant les retards, quelles actions relient diagnostic et résultats ?',[0,1],3]]);
cross('3.4 / 4.8 / 5.2',['Filtrer les impératifs','Comparer le TCO','Évaluer la réversibilité','Retenir la meilleure moyenne malgré une obligation violée'],'Un choix cloud satisfait d’abord les exigences impératives, puis compare les coûts complets et la capacité de sortie.',[
['Une offre cloud ne respecte pas une exigence de localisation non négociable. Quelle étape doit l’écarter ?',0,3],
['Une offre a des licences peu coûteuses, mais exige une migration et une exploitation importantes. Quelle analyse corrige la comparaison ?',1],
['L’équipe veut récupérer les dossiers dans un format utilisable à la fin du contrat. Quel enjeu vérifier ?',2],
['Un fournisseur est excellent sur le prix mais échoue à une contrainte impérative ; il est quand même choisi au score. Quelle erreur est commise ?',3],
['Deux offres conformes doivent être comparées sur le coût de vie et le départ du fournisseur. Quelles analyses sont pertinentes ?',[1,2],3]]);
cross('3.6 / 4.10 / 5.5',['Comparer des taux et périmètres cohérents','Séparer gain de temps et économie monétaire réalisée','Assimiler corrélation à causalité','Compter deux fois le même bénéfice'],'La BI et l’évaluation financière exigent définitions stables, comparaisons cohérentes et bénéfices monétaires réalisables.',[
['Le nombre d’erreurs reste identique alors que le volume double. Quelle démarche évite une conclusion trompeuse ?',0,3],
['Un outil libère deux heures par semaine sans réduire de dépense ni créer de revenu identifié. Quelle précaution prendre pour le ROI ?',1,3],
['Le tableau de bord montre une baisse des délais après le projet, alors que la charge a chuté ; on attribue tout au logiciel. Quelle erreur est commise ?',2],
['Le même temps économisé est valorisé comme réduction de salaire et capacité supplémentaire, sans justification distincte. Quel défaut menace le ROI ?',3,3],
['Quelles précautions améliorent une évaluation des bénéfices à partir de tableaux de bord ?',[0,1],3]]);
cross('1.9 / 3.7 / 5.8',['Réduire le risque par des contrôles','Évaluer le risque résiduel','Tester la restauration','Considérer tout risque supprimé par une sauvegarde'],'Prévention, détection et correction réduisent des risques ; leurs effets doivent être vérifiés et un risque résiduel peut subsister.',[
['On limite les accès et on surveille les anomalies pour réduire le risque de fuite. Quelle réponse au risque est décrite ?',0],
['Après les contrôles, une panne reste possible. Quel examen doit suivre ?',1],
['Une sauvegarde existe pour un service critique, mais son usage n’a jamais été éprouvé. Quelle vérification manque ?',2],
['Une équipe arrête toute évaluation des risques parce qu’une copie nocturne est créée. Quelle supposition fait-elle ?',3],
['Pour rendre un plan de reprise crédible, quelles actions vérifient son fonctionnement et reconnaissent ses limites ?',[1,2],3]]);
cross('3.6 / 4.9 / 5.3',['Examiner les erreurs par catégorie','Mesurer l’adoption réelle','Prévoir une revue humaine','Prendre la précision globale comme garantie universelle'],'Un pilote IA évalue résultats par catégorie, usages effectifs et supervision. Un seul score global ne suffit pas.',[
['Le routage IA est bon en moyenne, mais les tickets de facturation sont rares et souvent mal classés. Quelle mesure faut-il approfondir ?',0,3],
['Les agents ouvrent l’outil mais désactivent ses propositions et travaillent ailleurs. Quelle dimension faut-il mesurer ?',1],
['Les cas incertains ont des conséquences importantes pour les clients. Quel dispositif prévoir ?',2],
['Une direction autorise tous les usages parce que la précision moyenne atteint 97 %. Quelle erreur de raisonnement fait-elle ?',3],
['Pour un pilote de routage à catégories très déséquilibrées, quelles protections et mesures sont directement nécessaires ?',[0,2],3]]);
cross('2.4 / 3.2 / 4.4',['Délimiter le processus et son bénéficiaire','Décrire les pratiques actuelles','Concevoir la cible après diagnostic','Choisir d’abord une marque de logiciel'],'La démarche relie cadrage, AS-IS, diagnostic et TO-BE. Les modèles et technologies répondent à des questions distinctes.',[
['Un projet hésite entre un retour produit et tout le service après-vente. Quelle action doit précéder le détail de l’AS-IS ?',0],
['Le règlement et les agents décrivent deux circuits différents. Quelle étape doit intégrer l’observation des dossiers ?',1],
['La double saisie est confirmée comme source d’erreur ; il faut définir les nouvelles activités et responsabilités. Quelle étape réaliser ?',2],
['Une équipe décrit sa future organisation uniquement par le nom d’un produit choisi avant toute analyse. Quelle démarche suit-elle ?',3],
['Avant de proposer une cible, quelles étapes permettent de savoir ce qui est étudié et comment cela fonctionne aujourd’hui ?',[0,1],3]]);
const cases=[];
function study(id,title,sector,description,context,steps){
 const questions=steps.map(([chapter,section,update,stem,options,answer,explanation],i)=>({id:`case-${id}-${i+1}`,chapter,section,level:i<2?2:3,stem,options,correct:Array.isArray(answer)?answer:[answer],explanation,source:`https://app.notion.com/p/${chapters[chapter-1].source}`,update,transversal:false}));
 cases.push({id,title,sector,description,context,minutes:questions.length*2,chapters:[...new Set(questions.map(q=>q.chapter))],questions});
}
study('colis','Les colis qui attendent','Logistique','Trouver le goulot, choisir une amélioration et vérifier ses effets.','NordColis reçoit 40 commandes par heure. La réception peut traiter 50/h, la validation 20/h et la préparation 35/h. Les trois étapes forment une chaîne simple, sans perte.',[
[2,'2.1','Les commandes traversent ventes, validation et entrepôt.','Quel périmètre permet de mesurer le délai réellement subi par le client ?',['Uniquement la saisie','De la commande reçue à la livraison confirmée','Uniquement le service TI','Uniquement les commandes sans retard'],1,'Le processus traverse les services ; ses limites doivent couvrir le résultat pour le bénéficiaire.'],
[3,'3.3','Les capacités sont confirmées : 50, 20 et 35 commandes/h.','Quel est le débit maximal durable de cette chaîne ?',['50/h','35/h','20/h','105/h'],2,'La validation, à 20/h, limite le débit global.'],
[3,'3.3','Les arrivées restent à 40/h et la validation à 20/h.','De combien la file devant validation augmente-t-elle par heure ?',['0','15','20','40'],2,'Sous les hypothèses données : 40−20 = 20 commandes supplémentaires en attente par heure.'],
[4,'4.7','L’observation confirme que la validation ressaisit manuellement les mêmes références ; elles sont fiables et les règles stables.','Quelle amélioration tester en priorité ?',['Accélérer seulement la réception','Supprimer tout contrôle de validation','Intégrer les données avec contrôles et reprise','Acheter une imprimante plus rapide'],2,'L’amélioration cible une cause confirmée de la contrainte en conservant les contrôles utiles.'],
[5,'5.7','Une API adaptée existe, mais un appel peut être répété après un délai d’attente.','Quelle propriété évite de créer deux commandes ?',['Une taille d’écran fixe','L’idempotence avec identifiant unique','Un fichier sans identifiant','Une hausse du nombre de notifications'],1,'Une répétition identifiée ne doit pas produire un effet métier additionnel.'],
[3,'3.8','Après le pilote, les capacités passent à 50, 45 et 35/h ; les arrivées restent à 40/h.','Quelle conclusion est justifiée ?',['Le problème global a disparu','Le nouveau plafond est 35/h, il faut suivre la nouvelle contrainte','Le débit est forcément 45/h','La capacité de réception est maintenant le goulot'],1,'La préparation à 35/h devient la contrainte ; avec 40 arrivées/h une accumulation reste possible.']]);
study('campus','Un portail, deux pratiques','Université','Comprendre l’adoption au-delà des connexions.','Un service universitaire installe un portail de demandes. Les agents se connectent tous les jours, mais continuent à recopier les dossiers dans des fichiers personnels.',[
[1,'1.3','L’application est rapide ; les rôles et procédures n’ont pas été revus.','Quel diagnostic initial est le plus pertinent ?',['Tout est un problème de serveur','Le SI inclut aussi les pratiques et responsabilités à examiner','Le nombre de comptes prouve la réussite','Les données n’ont aucun rôle'],1,'Les TI ne constituent qu’une composante du SI.'],
[3,'3.2','La procédure écrite ne mentionne pas les fichiers personnels.','Comment construire l’AS-IS ?',['Reprendre seulement la procédure','Observer des dossiers et croiser les entretiens','Dessiner directement le circuit souhaité','Supprimer les fichiers sans examen'],1,'Le fonctionnement réel inclut les contournements et doit être vérifié par plusieurs sources.'],
[3,'3.4','Les agents expliquent qu’aucune fonction ne leur permet de suivre le statut d’un dossier.','Quelle exigence fonctionnelle répond directement à ce manque ?',['Réduire les délais','Afficher le statut d’une demande','Être agréable','Avoir une disponibilité de 99,9 %'],1,'Une exigence fonctionnelle décrit ce que le système doit faire.'],
[4,'4.3','Une agente réalise les essais ; la responsable du service valide le résultat et en répond.','Quels rôles correspondent à ces deux personnes ?',['Agente I ; responsable C','Agente R ; responsable A','Agente A ; responsable I','Toutes deux uniquement C'],1,'R réalise ; A porte la responsabilité finale.'],
[4,'4.9','Le nouveau suivi de statut est ajouté.','Quelles mesures favorisent une adoption réelle ?',['Former selon les rôles','Offrir une assistance et traiter les retours','Compter seulement les connexions','Imposer sans écouter les difficultés'],[0,1],'La formation et le support répondent aux difficultés concrètes ; la connexion seule ne suffit pas.'],
[4,'4.1','Les connexions sont stables, mais la part de dossiers traités intégralement dans le portail passe de 20 % à 80 %.','Que démontre le plus directement ce résultat ?',['Une progression de l’adoption','Un ROI de 80 %','La disparition de tout risque','Une causalité établie sur les délais'],0,'La mesure porte sur l’usage réel ; elle ne calcule pas le ROI et ne prouve pas seule les bénéfices métier.']]);
study('retours','Le retour sous conditions','Commerce','Formaliser des règles sans oublier les exceptions.','Une boutique accepte un retour uniquement si la demande respecte le délai et si le produit est admissible. L’inspection physique intervient ensuite. Les règles initiales sont binaires, sans exception.',[
[2,'2.4','L’équipe veut d’abord identifier la demande entrante, les grandes étapes et le bénéficiaire.','Quel modèle utiliser pour ce cadrage ?',['SIPOC','ROI','RACI seulement','Entrepôt analytique'],0,'SIPOC cadre fournisseurs, entrées, processus, sorties et bénéficiaires.'],
[2,'2.8','Deux conditions indépendantes : délai respecté et produit admissible.','Combien de combinaisons initiales faut-il examiner ?',['2','3','4','8'],2,'Deux conditions binaires donnent 2² = 4 combinaisons avant simplification.'],
[2,'2.7','Une demande respecte le délai, mais le produit n’est pas admissible.','Selon les règles initiales, quelle décision prendre ?',['Accepter car le délai suffit','Refuser la demande','Inspecter puis accepter forcément','Accepter automatiquement si le client insiste'],1,'L’acceptation initiale exige les deux conditions vraies.'],
[2,'2.9','Après acceptation, l’inspection conduit soit au remboursement, soit à une revue manuelle. Une seule branche doit être choisie.','Quelle passerelle représente ce choix ?',['AND','XOR','OR obligatoire sur toutes les branches','Aucune décision'],1,'XOR sélectionne une seule branche : le dossier est remboursé ou envoyé en revue, sans lancer les deux chemins.'],
[5,'5.7','Le paiement du remboursement peut être demandé à nouveau après une expiration réseau.','Quels mécanismes prévoir ?',['Une clé d’idempotence','Un suivi du résultat et des reprises','Un nouveau remboursement à chaque tentative','La suppression des journaux'],[0,1],'La répétition ne doit pas rembourser deux fois ; l’état et les erreurs doivent rester suivis.'],
[3,'3.9','Le pilote révèle des défauts sur les produits dont l’admissibilité est inconnue.','Quelle conclusion est appropriée ?',['Les cas inconnus sont identiques aux refus explicites','Documenter une règle d’exception avant généralisation','Ignorer ces demandes dans les résultats','Le modèle binaire couvre nécessairement tous les cas réels'],1,'Les hypothèses initiales ne suffisent plus ; la règle pour les valeurs inconnues doit être explicite.']]);
study('tickets','Bien router, vraiment','Assistance client','Évaluer un pilote IA et ses effets sur le service.','Une entreprise traite 1 000 tickets par mois, avec 48 h de délai médian et 10 % de réaffectations. Les agents saisissent dans deux outils. Les objectifs sont 24 h et au plus 5 % de réaffectations.',[
[3,'3.1','On soupçonne la ressaisie et les erreurs de routage, mais elles ne sont pas encore mesurées.','Que faut-il faire avant de retenir un outil ?',['Confirmer les causes avec observations et données','Acheter immédiatement une IA','Remplacer tout le personnel','Choisir seulement la meilleure démonstration'],0,'Le diagnostic teste les explications avant le choix technologique.'],
[5,'5.3','Le pilote apprend à partir de tickets associés à leurs catégories correctes.','Quel apprentissage est utilisé ?',['Non supervisé','Supervisé','Une simple règle toujours explicite','Numérisation d’archives'],1,'Les exemples étiquetés caractérisent l’apprentissage supervisé.'],
[5,'5.3','Les catégories rares ont peu d’exemples ; certains tickets sont incertains.','Quelles précautions adopter ?',['Suivre les erreurs par catégorie','Prévoir une revue humaine des cas incertains','Se fier uniquement à la moyenne','Supprimer les catégories rares du rapport'],[0,1],'Une moyenne masque les écarts ; la revue humaine traite les cas à risque.'],
[3,'3.6','Après pilote, 45 tickets sur 900 sont réaffectés.','Quel taux obtient-on ?',['0,5 %','5 %','10 %','20 %'],1,'Le taux est le nombre de tickets réaffectés divisé par le nombre total de tickets : 45/900 × 100 = 5 %.'],
[3,'3.8','Le taux atteint 5 %, mais le délai médian reste de 40 h.','Quel bilan est correct ?',['Les deux objectifs sont atteints','La réaffectation atteint sa cible, le délai non','Le délai est atteint car il a diminué','Aucune mesure n’est exploitable'],1,'Atteindre au plus 5 % satisfait cette cible ; 40 h reste au-dessus de 24 h.'],
[4,'4.6','Les résultats sont partiels et les erreurs rares persistent.','Quelle décision du cycle d’amélioration est appropriée ?',['Généraliser sans changement','Ajuster le pilote et mesurer à nouveau','Effacer les résultats défavorables','Arrêter tout suivi après le premier essai'],1,'PDCA permet d’ajuster à partir des résultats au lieu de confondre progrès et succès complet.']]);
study('cloud','Le bon niveau de contrôle','Hébergement','Comparer des offres avec leurs contraintes et leurs coûts.','Une petite équipe veut héberger son application sans administrer le système d’exploitation. Elle impose un format exportable pour ses données et une disponibilité mesurable.',[
[3,'3.4','Le service doit être disponible 99,9 % sur la période prévue.','Quelle catégorie décrit cette exigence ?',['Fonctionnelle','Non fonctionnelle','Donnée brute','Rôle RACI'],1,'La disponibilité est une qualité de service mesurable.'],
[5,'5.2','L’équipe veut déployer son propre code sans gérer le système sous-jacent.','Quel modèle correspond le mieux ?',['IaaS','PaaS','SaaS prêt à l’emploi uniquement','Registre papier'],1,'PaaS fournit un environnement d’exécution géré.'],
[4,'4.8','L’offre A a le meilleur score moyen mais ne permet pas l’export dans le format exigé comme impératif.','Comment traiter A ?',['La retenir pour son score','L’écarter du classement des offres admissibles','Ignorer la contrainte','Compenser avec une belle interface'],1,'Un impératif n’est pas compensé par d’autres bonnes notes.'],
[5,'5.2','Deux offres admissibles facturent selon la consommation ; un pic de charge est prévu.','Quels aspects examiner ?',['Élasticité et coût variable','Seulement le prix de départ','Le nombre de couleurs du logo','Uniquement la marque du fournisseur'],0,'L’ajustement de capacité et son coût doivent être considérés ensemble.'],
[5,'5.8','Le fournisseur gère la plateforme ; l’équipe attribue les accès aux dossiers.','Quelle responsabilité reste à assumer ?',['Limiter les accès selon les rôles','Considérer tout utilisateur comme administrateur','Déléguer automatiquement tout usage au fournisseur','Supprimer les règles de conservation'],0,'Un service managé ne retire pas les responsabilités client sur ses données et usages.'],
[4,'4.8','Avant signature, la direction veut pouvoir changer de fournisseur.','Quelles analyses sont pertinentes ?',['Tester la récupération des données','Inclure le coût de sortie dans le TCO','Supposer que la réversibilité est automatique','Ne comparer que le premier mois'],[0,1],'La réversibilité doit être vérifiable et son coût fait partie du coût complet.']]);
study('factures','Le robot et les factures','Comptabilité','Choisir entre RPA et API, puis prévoir les erreurs.','Un ancien portail fournisseur ne dispose d’aucune API. Chaque jour, des agents recopient des références de factures dans l’ERP. Les écrans et les règles sont stables.',[
[3,'3.2','Les agents utilisent parfois une deuxième saisie pour contrôler les montants.','Quelle investigation précède la suppression de cette saisie ?',['Vérifier sa fonction et mesurer erreurs et durée','La supprimer sans analyse','Considérer qu’elle ne sert jamais','Ne lire que le manuel'],0,'Une duplication peut être un contrôle intentionnel ; sa fonction doit être comprise.'],
[5,'5.6','L’absence d’API et la stabilité des écrans sont confirmées.','Quelle technique peut être évaluée pour la copie répétitive ?',['RPA','Classification non supervisée obligatoire','Entrepôt BI seul','Rien ne peut être automatisé'],0,'La RPA peut agir via les interfaces existantes quand les règles et écrans s’y prêtent.'],
[4,'4.7','Certains montants atypiques exigent un jugement.','Comment traiter ces exceptions ?',['Les accepter toutes','Les transférer à un agent avec les informations utiles','Les supprimer','Arrêter tout contrôle'],1,'L’automatisation doit garder un canal humain pour les cas ambigus.'],
[5,'5.8','Le robot va utiliser un compte technique.','Quels contrôles prévoir ?',['Droits minimaux','Journalisation protégée','Partage du compte administrateur de tous les agents','Aucune trace pour gagner du temps'],[0,1],'Une identité dédiée avec droits limités et traces exploitables réduit les risques.'],
[5,'5.6','Le fournisseur modifie un bouton ; le robot échoue.','Quelle limite apparaît ?',['La dépendance aux interfaces','L’absence de toute règle métier','Une garantie de disponibilité absolue','La fin du besoin de supervision'],0,'Une modification d’interface peut casser une automatisation RPA.'],
[4,'4.8','Une API adaptée devient disponible l’année suivante.','Quelle décision est justifiée ?',['Garder le robot sans comparer','Comparer API et RPA sur adéquation, maintenance, risques et TCO','Choisir l’API sans aucun examen','Évaluer seulement la couleur des écrans'],1,'Le choix doit être réévalué au regard des nouvelles options et du coût complet.']]);
study('tableau','Deux régions, deux chiffres','Pilotage','Rendre les indicateurs comparables avant de conclure.','Deux régions affichent leurs délais de livraison dans un tableau de bord. L’une mesure depuis la commande, l’autre depuis l’expédition. Les commandes annulées ne sont pas traitées de la même façon.',[
[1,'1.2','Les mêmes intitulés cachent des définitions différentes.','Quel problème de qualité apparaît le plus directement ?',['Cohérence','Nombre de serveurs','Disponibilité uniquement','Capacité de stockage uniquement'],0,'Les sources ne concordent pas sur le sens des valeurs présentées.'],
[5,'5.5','Le comité veut comparer les régions.','Quel préalable est nécessaire ?',['Harmoniser début, fin et population des mesures','Classer immédiatement les régions','Ajouter des animations','Prendre le plus petit chiffre'],0,'Une comparaison exige des métriques et périmètres cohérents.'],
[5,'5.5','On charge d’abord les données brutes dans la cible puis on les transforme.','Quel schéma est utilisé ?',['ETL','ELT','RACI','BPR'],1,'ELT signifie extraction, chargement puis transformation.'],
[3,'3.6','Une série de cinq délais donne 1, 2, 2, 3 et 22 heures.','Quels constats sont exacts ?',['Moyenne 6 h','Médiane 2 h','Tous les délais sont inférieurs à 6 h','Le dossier de 22 h est sans importance'],[0,1],'La moyenne vaut 30/5 = 6 ; la valeur centrale est 2. Le cas extrême reste pertinent.'],
[3,'3.8','Une région plus éloignée a davantage de retards, mais elle reçoit aussi les commandes les plus complexes.','Quelle conclusion éviter ?',['La distance est à elle seule une cause démontrée','Il faut examiner les facteurs possibles','Les volumes doivent être considérés','Le périmètre doit être documenté'],0,'La corrélation ne prouve pas seule la causalité.'],
[4,'4.6','Une règle est testée dans une région ; on veut savoir si elle doit être conservée.','Que faut-il comparer ?',['Résultats avant/après sur périmètres et charges comparables','Seulement le meilleur jour du pilote','Uniquement les impressions des promoteurs','Le nombre d’écrans du tableau de bord'],0,'La phase Check exige des mesures interprétables et comparables.']]);
study('guichet','Repenser les demandes','Service public','Construire une cible et accompagner une refonte.','Une demande passe entre quatre services. Chaque service ressaisit les données et le citoyen ignore qui suivre. Le diagnostic confirme des transferts et ressaisies inutiles.',[
[2,'2.1','Les quatre services participent au même résultat pour le citoyen.','Quelle unité d’analyse est la plus pertinente ?',['Le processus de bout en bout','Chaque service isolé seulement','Le parc d’imprimantes','Le logiciel sans les personnes'],0,'Le processus traverse les frontières administratives.'],
[4,'4.5','La cible crée un guichet unique avec de nouveaux rôles et supprime des transferts.','Quelle approche cette cible peut-elle illustrer ?',['BPR','Simple numérisation de papier','Uniquement une hausse de RAM','Archivage sans changement'],0,'Les règles et frontières sont repensées, au-delà d’un ajustement mineur.'],
[4,'4.4','Un contrôle obligatoire doit rester pour certaines demandes sensibles.','Comment concevoir le TO-BE ?',['Supprimer tous les contrôles','Conserver le contrôle utile et prévoir un circuit adapté au risque','Reproduire toutes les étapes sans examen','Ne décrire qu’une marque de logiciel'],1,'La simplification ne justifie pas la suppression d’une obligation utile.'],
[4,'4.3','Une responsable valide le résultat final ; les agents mettent en œuvre les nouvelles tâches.','Quel principe RACI appliquer ?',['Une autorité A claire et des réalisateurs R identifiés','Tout le monde A sans arbitrage','Personne n’est responsable','Les citoyens réalisent les tâches internes'],0,'RACI clarifie réalisation et responsabilité finale.'],
[4,'4.9','Les agents craignent une perte d’autonomie et signalent des exceptions oubliées.','Quelles réponses sont adaptées ?',['Les associer à la conception','Examiner leurs cas et adapter la formation','Les considérer automatiquement comme opposants irrationnels','Ignorer les exceptions'],[0,1],'Les résistances peuvent révéler des défauts de conception et des besoins d’accompagnement.'],
[3,'3.9','Le pilote est plus rapide mais l’échantillon ne couvre pas les demandes sensibles.','Comment présenter la recommandation ?',['Généraliser sans limite','Mentionner la limite et tester les cas manquants avant extension','Masquer le périmètre du pilote','Déclarer le risque nul'],1,'La portée de la preuve et les conditions de réussite doivent être explicites.']]);
study('reprise','Le jour de la panne','Continuité','Relier sécurité, risque et reprise du service.','Un service de facturation dépend d’un ERP. Les sauvegardes sont créées chaque nuit, mais la restauration n’a jamais été testée. Certains comptes disposent de droits trop larges.',[
[5,'5.8','Une panne rend l’ERP inaccessible pendant les heures de travail.','Quel objectif de sécurité est directement affecté ?',['Disponibilité','Confidentialité uniquement','Équité','Variété'],0,'La disponibilité concerne l’accès attendu au service.'],
[1,'1.9','L’équipe restaure les données après l’incident.','Quel type de contrôle met-elle en œuvre ?',['Préventif','Détectif','Correctif','Aucun contrôle'],2,'La restauration limite les conséquences et aide à rétablir le service.'],
[5,'5.8','Les copies existent, mais leur récupération reste incertaine.','Quelle action manque au dispositif ?',['Tester la restauration dans les conditions attendues','Créer seulement une nouvelle étiquette','Déclarer les copies forcément valides','Ouvrir les accès à tout le monde'],0,'Une sauvegarde utile doit pouvoir être restaurée.'],
[3,'3.7','Un mode dégradé et une reprise testée sont mis en place.','Quelle réponse au risque est décrite ?',['Éviter toute activité','Réduire le risque','Transférer automatiquement toute responsabilité','Ignorer le risque'],1,'Les mesures réduisent l’impact ou la probabilité sans supprimer nécessairement le risque.'],
[5,'5.8','Les droits sont revus pour chaque rôle.','Quels principes sont adaptés ?',['Moindre privilège','Traçabilité des actions sensibles','Droits administrateurs universels','Suppression de tous les journaux'],[0,1],'Les droits minimaux et des traces protégées limitent et rendent investigables les actions.'],
[3,'3.7','Après ces mesures, une panne reste possible.','Quelle décision de gouvernance faut-il encore préparer ?',['Évaluer le risque résiduel et son responsable','Considérer le risque nul','Remplacer toute analyse par un score en euros exact','Cesser le suivi pour toujours'],0,'Le risque subsistant doit rester identifié, suivi et explicitement accepté ou traité.']]);
study('investissement','Un projet rentable ?','Gestion de projet','Comparer les coûts, les bénéfices et la réalité du pilote.','Une organisation étudie un portail. Sur un an : achat 25 000 $, intégration 10 000 $, exploitation et formation 5 000 $. Les bénéfices monétaires réalisables sont estimés à 60 000 $.',[
[4,'4.10','Les coûts annoncés concernent tous la première année.','Quel est le coût total sur cette période ?',['25 000 $','35 000 $','40 000 $','60 000 $'],2,'25 000 + 10 000 + 5 000 = 40 000 $.'],
[4,'4.10','Coûts 40 000 $ et bénéfices estimés 60 000 $.','Quel ROI prévisionnel obtient-on ?',['20 %','50 %','150 %','−25 %'],1,'(60 000−40 000)/40 000 × 100 = 50 %.'],
[4,'4.8','Une option très peu coûteuse ne satisfait pas une exigence de sécurité impérative.','Comment la traiter ?',['L’écarter des options admissibles','L’accepter car elle est moins chère','Compenser avec un score de design','Ignorer la sécurité dans le TCO'],0,'Un impératif doit être satisfait avant le classement pondéré.'],
[4,'4.10','Le pilote libère du temps, mais aucune dépense n’est supprimée et aucun revenu supplémentaire n’est établi.','Quelle précaution prendre ?',['Ne pas assimiler automatiquement ce temps à une économie monétaire','Ajouter automatiquement tout le salaire aux gains','Compter le même temps deux fois','Déclarer le ROI réalisé identique au prévisionnel'],0,'Une économie de temps devient monétaire seulement si elle se concrétise.'],
[4,'4.10','Au terme de l’année, les bénéfices monétaires réalisés ne sont que de 30 000 $, pour 40 000 $ de coûts.','Quel est le ROI réalisé ?',['50 %','25 %','−25 %','100 %'],2,'(30 000−40 000)/40 000 × 100 = −25 %.'],
[3,'3.9','Les délais ont progressé, mais les bénéfices financiers sont inférieurs aux prévisions.','Quels éléments doivent figurer au bilan ?',['Résultats métier et financiers distincts','Hypothèses, limites et pistes d’ajustement','Uniquement le ROI prévisionnel favorable','Les économies non réalisées présentées comme acquises'],[0,1],'Un rapport distingue effets constatés, hypothèses initiales et limites au lieu de sélectionner seulement les résultats favorables.']]);
for(const c of chapters){ c.count=banks[c.id].length; fs.writeFileSync(new URL(`chapter-${c.id}.json`,out),JSON.stringify(banks[c.id],null,2)); }
fs.writeFileSync(new URL('chapters.json',out),JSON.stringify(chapters,null,2));
fs.writeFileSync(new URL('transversal.json',out),JSON.stringify(transversal,null,2));
fs.writeFileSync(new URL('cases.json',out),JSON.stringify(cases,null,2));
console.log(JSON.stringify({chapters:chapters.map(c=>({id:c.id,count:c.count})),transversal:transversal.length,cases:cases.length,caseQuestions:cases.reduce((n,c)=>n+c.questions.length,0)}));
