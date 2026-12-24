// Fictional, editable conversation templates. Nothing is recorded or sent.
const scenario = (tag,title,turns,branches) => ({tag,title,turns,branches});
export const conversations = {
 "01":[
  scenario("Programming","A bug with a plot twist",[
   "Tsé quand une app fait exactement le contraire de ce que t'as demandé?",
   "Oui 😂 mais pourquoi ça arrive?",
   "Parce qu'entre le bouton pis le résultat, y'a une chaîne d'événements. Si un état change au mauvais moment, le résultat peut être complètement incohérent.",
   "Pis tu fais comment pour trouver c'est où?",
   "Je reproduis le bug, je regarde les logs, je réduis le problème à quelques lignes et j'essaie de vérifier quelle hypothèse tient debout."
  ],[
   ["Show me an example","Genre tu pourrais me montrer un vrai exemple?","Imagine une notification qui disparaît alors que le message est encore non lu. Le bug pourrait être dans le calcul du compteur plutôt que dans la notification.","Ahhh, donc faut pas juste corriger ce qu'on voit!","Exact. Sinon tu mets un plaster sur le symptôme en laissant le problème vivre sa best life."],
   ["Roast the code","Et si les développeurs corrigent toujours pas le bug?","Ça fait depuis au moins 2022 que je leur rapporte des bugs. J'leur prépare un criss de rapport d'incident : versions, étapes de reproduction, comportement attendu, comportement observé, logs, preuves pis analyse de la cause.","Pis quand ils règlent toujours pas leur marde? 😭","J'finis par la patcher moi-même, pis j'leur retourne le correctif avec mes tests et une documentation technique leur expliquant pourquoi leur marde est d'la marde. Anyway j'ai patch votre marde 🥰"]
  ]),
  scenario("iOS & macOS","The invisible machinery",[
   "Sur ton iPhone, une app c'est pas juste ce que tu vois à l'écran.",
   "Comment ça?",
   "Y'a des processus, des services système, des bibliothèques pis des permissions qui déterminent ce qu'elle peut faire.",
   "Genre pourquoi certaines affaires marchent sur Mac mais pas sur iPhone?",
   "Parce que les plateformes partagent beaucoup de technologies, mais pas les mêmes restrictions ni les mêmes frameworks dans tous les cas."
  ],[
   ["Explore the system","Pis une mise à jour peut tout péter?","Oui, notamment si une API interne ou un comportement change. C'est là que comparer les versions devient intéressant.","Faque c'est jamais vraiment fini ton travail 🙃","Bienvenue dans le merveilleux monde du logiciel."],
   ["Get practical","Qu'est-ce que tu regardes quand une app plante?","Le rapport de crash, le thread fautif et les circonstances qui déclenchent le crash. Après, je tente de reproduire le même état.","Plus efficace que redémarrer dix fois?","Disons que le redémarrage ne vient pas avec une explication."]
  ]),
  scenario("Automation","Five seconds, five hundred times",[
   "Un jour j'ai réalisé que je faisais une opération manuellement des centaines de fois.",
   "Pis t'as fait un script j'imagine? 😂",
   "Évidemment. Un script prend les entrées, effectue les étapes, traite les erreurs et sort un rapport.",
   "Mais si ça prend plus de temps à programmer qu'à faire une fois?",
   "C'est la répétition qui change le calcul. Pis j'aime aussi comprendre le processus."
  ],[
   ["Make it faster","Tu peux accélérer ça encore?","Si les opérations sont indépendantes, je peux en exécuter plusieurs en parallèle. Mais il faut mesurer les coûts de coordination et de mémoire.","Faque tu mesures avant de décider?","Exact. Sinon on optimise une idée plutôt qu'un programme."],
   ["Automate everything","C'est quoi l'affaire la plus inutile que tu pourrais automatiser?","Une réponse à un message Instagram, apparemment.","...","Voici d'ailleurs le système d'exploitation que personne n'a demandé 🥰"]
  ]),
  scenario("Software engineering","From fix to release",[
   "Un correctif qui marche sur mon ordi, c'est juste le début.",
   "Qu'est-ce qu'il manque?",
   "Il faut vérifier les cas limites, les régressions, les autres versions et documenter les décisions.",
   "C'est pas juste écrire du code finalement.",
   "Exact. Les tests et la maintenance font partie du travail autant que le code lui-même."
  ],[
   ["What makes code good?","C'est quoi du bon code pour toi?","Du code dont le comportement est prévisible, qu'on peut comprendre, tester et modifier sans tout casser.","Même si c'est pas le plus court?","Surtout si la version courte est une calamité incompréhensible."],
   ["Ship it","Pis quand les tests passent?","Je prépare un commit clair, je déploie, puis je vérifie que le résultat fonctionne réellement.","Tu fais ça pour tes niaiseries aussi?","T'es littéralement en train d'utiliser la preuve 🥰"],
   ["File an incident report","Et quand c'est les développeurs des autres apps qui font de la marde?","J'leur rédige un criss de rapport d'incident : environnement, versions, étapes de reproduction, résultats attendus et observés, logs, extraits de code, analyse de la cause pis proposition de correctif. J'veux pas juste leur dire que ça marche pas, j'veux leur montrer exactement pourquoi ça marche pas.","FAQUE TON FUCK YOU VIENT AVEC UN PATCH FONCTIONNEL PIS UNE DOCUMENTATION TECHNIQUE? 😭","Ben oui. Quand ils règlent pas le bug, j'finis par patcher leur marde moi-même. J'leur livre le correctif, les tests pis une documentation technique leur expliquant pourquoi leur marde est d'la marde. En guise de fuck you poli : « Anyway j'ai patch votre marde 🥰 »"]
  ])
 ],
 "02":[
  scenario("Mach-O","What's inside an application?",[
   "Un exécutable iOS ou macOS utilise habituellement un format appelé Mach-O.",
   "C'est quoi, un format de fichier spécial?",
   "Oui. Il décrit notamment les segments, les sections, les architectures pis les bibliothèques dont le programme dépend.",
   "Faque tu peux savoir comment l'app est construite sans avoir son code source?",
   "Tu peux apprendre beaucoup sur sa structure. Par contre, tout le sens du programme n'est pas automatiquement accessible."
  ],[
   ["Architecture","ARM64 pis ARM64e, c'est quoi la différence?","ARM64e est une variante ABI qui utilise notamment l'authentification de pointeurs sur les appareils compatibles.","Ahhh, c'est pas juste une nouvelle version de l'app.","Exact. L'architecture et l'ABI déterminent comment le code s'exécute."],
   ["Inspect one","Tu commences par quoi?","Je regarde les métadonnées, les bibliothèques et les sections, puis je choisis les outils adaptés à ce que je veux vérifier.","C'est comme ouvrir le capot.","Sauf qu'y'a une quantité absolument indécente de tuyaux."]
  ]),
  scenario("Decompilation","Reading code without the source",[
   "Le code source d'une app disparaît en grande partie quand elle est compilée.",
   "Mais comment tu fais pour le relire?",
   "Un décompilateur tente de transformer les instructions machine en pseudocode plus compréhensible.",
   "Ça te redonne exactement le code original?",
   "Non. Les noms, les commentaires et certaines structures sont perdus ou transformés par l'optimisation."
  ],[
   ["How do you know?","Comment tu sais si ton interprétation est bonne?","Je compare le pseudocode aux instructions, aux références et au comportement observable. Le résultat doit rester une hypothèse jusqu'à validation.","Donc le décompilateur peut se tromper.","Son pseudocode est un modèle, pas une révélation divine."],
   ["Show the scale","Combien de fonctions il peut y avoir dans une grosse app?","Des quantités énormes, selon le binaire et ses bibliothèques. L'automatisation devient vite indispensable.","Je décroche déjà 😂","Attends j'ai pas encore commencé à parler des graphes."]
  ]),
  scenario("Binary analysis","Follow the evidence",[
   "Mettons qu'une fonction a complètement changé après une mise à jour.",
   "Tu recommences ton analyse au complet?",
   "Pas nécessairement. Je compare ses références, ses constantes, sa structure et ses interactions avec d'autres fonctions.",
   "Pis si tout a changé en même temps?",
   "Il faut combiner plusieurs indices. Une ressemblance seule ne garantit pas que deux fonctions font la même chose."
  ],[
   ["How do you validate?","Comment tu évites de te tromper?","Je conserve des scores ou des états d'incertitude et je valide les correspondances importantes séparément.","Ça a l'air méthodique.","C'est de l'analyse, pas un horoscope de binaires."],
   ["What if it's ambiguous?","Pis si t'es pas sûr?","Je préfère garder une correspondance comme incertaine plutôt que lui attribuer une identité inventée.","Ça ferait du bien à bien du monde cette méthode 😂","C'est fou ce qu'on peut accomplir en ne sortant pas des conclusions de son cul."]
  ]),
  scenario("IDA Recovery Suite","An overengineered recovery",[
   "Imagine perdre une partie du travail d'analyse d'une base IDA.",
   "Ark. Tu refais tout?",
   "L'idée d'un outil de récupération, c'est d'extraire ce qui existe encore et de reconstruire les associations vérifiables.",
   "Même quand les adresses changent entre deux versions?",
   "Oui, en essayant de comparer des caractéristiques plus stables que l'adresse brute."
  ],[
   ["Tell me the difficult part","Le plus difficile c'est quoi?","La qualité des correspondances et les performances quand le volume augmente. Il faut traiter les ambiguïtés et éviter les faux positifs.","Pis tu automatises ça.","Quand les répétitions se comptent en milliers, c'est une excellente motivation."],
   ["Why build it?","Pourquoi t'as fait un outil pour ça?","Parce que refaire manuellement une analyse dont on pourrait récupérer les informations, ça me semble extrêmement plate.","Fair enough.","La paresse peut être une source d'ingénierie spectaculaire."]
  ])
 ],
 "03":[
  scenario("Pharmacokinetics","What the body does to a drug",[
   "En pharmacologie, la pharmacocinétique explique le devenir d'une substance dans l'organisme.",
   "Genre combien de temps elle reste dans le corps?",
   "Entre autres. On parle d'absorption, de distribution, de métabolisme et d'élimination.",
   "Pis pourquoi deux personnes peuvent réagir différemment?",
   "Leurs caractéristiques physiologiques, leurs co-médications et d'autres facteurs peuvent influencer l'exposition."
  ],[
   ["Explain half-life","La demi-vie, c'est quand la moitié est partie?","Dans un modèle simple, c'est le temps nécessaire pour que la concentration diminue de moitié pendant la phase considérée.","Faque c'est pas automatiquement la durée de l'effet.","Exact, les deux notions peuvent être très différentes."],
   ["Explain a graph","Cmax, Tmax pis AUC, j'ai déjà vu ça.","Cmax est le maximum mesuré, Tmax le moment où il survient et l'AUC l'exposition intégrée dans le temps.","Ahhh, des dimensions différentes d'une même courbe.","Voilà! Une seule valeur ne raconte pas toute l'histoire."]
  ]),
  scenario("Pharmacodynamics","What a drug does to the body",[
   "La pharmacodynamie, c'est l'effet d'une substance sur l'organisme et les mécanismes qui l'expliquent.",
   "Ça se joue tout dans les récepteurs?",
   "Pas uniquement. Des médicaments agissent aussi sur des enzymes, des transporteurs et des canaux ioniques.",
   "Pis pourquoi un effet peut arriver sans être l'effet recherché?",
   "Parce que la même cible peut être présente dans plusieurs tissus, ou qu'une substance peut agir sur plusieurs cibles."
  ],[
   ["Agonist vs antagonist","Un agoniste, ça active quelque chose?","Oui, il active une cible réceptrice. Un antagoniste peut empêcher son activation par un autre ligand.","Pis un agoniste partiel?","Il peut produire une activation maximale plus faible qu'un agoniste complet dans le même système."],
   ["Explain selectivity","C'est ça la sélectivité?","La sélectivité exprime une préférence relative pour certaines cibles, dans certaines conditions.","Pas une garantie d'un seul effet.","Exactement!"]
  ]),
  scenario("Receptors","The cellular conversation",[
   "Un récepteur peut transformer un signal chimique en réponse cellulaire.",
   "Genre un message envoyé à la cellule?",
   "Oui. Certains récepteurs sont des canaux ioniques, d'autres activent des cascades de signalisation.",
   "Pis tous les récepteurs de sérotonine font la même affaire?",
   "Non. Il existe plusieurs sous-types, avec des voies de signalisation et des localisations différentes."
  ],[
   ["Gi/o signaling","C'est quoi Gi/o?","Des protéines G impliquées dans différentes voies, notamment la modulation de l'adénylate cyclase et de certains canaux.","Donc une activation peut diminuer un signal?","Oui. Il faut toujours préciser le récepteur et le contexte cellulaire."],
   ["Presynaptic receptors","Un autorécepteur, c'est quoi?","Un récepteur sensible au neurotransmetteur libéré par le neurone qui le porte. Il peut participer à la régulation de cette libération.","Le neurone peut donc moduler son propre message?","C'est une excellente manière de visualiser la rétroaction."]
  ]),
  scenario("Bioequivalence","Two products, one question",[
   "Comparer deux formulations, c'est pas juste vérifier si le nom du médicament est identique.",
   "Faque faut comparer comment elles agissent dans le corps?",
   "Dans les études de bioéquivalence, on compare généralement des paramètres d'exposition sous des conditions définies.",
   "Genre l'aire sous la courbe?",
   "Oui, l'AUC et la Cmax font souvent partie des paramètres évalués. Les exigences dépendent du produit."
  ],[
   ["Why measure both?","Pourquoi pas juste comparer la quantité totale?","Deux courbes peuvent avoir une exposition totale comparable tout en présentant des pics différents.","Ah, la vitesse compte aussi.","Exact, c'est pour ça que l'interprétation dépend du type de formulation."],
   ["What about individuals?","Ça veut dire que tout le monde ressent la même affaire?","Pas nécessairement. Les résultats d'une étude et la réponse individuelle sont deux niveaux d'observation différents.","C'est plus nuancé que je pensais.","La pharmacologie est une machine à nuances."]
  ])
 ],
 "04":[
  scenario("Neuroanatomy","Meet the nervous system",[
   "Le système nerveux, c'est pas juste le cerveau qui donne des ordres.",
   "Faque y'a des réseaux qui travaillent ensemble?",
   "Exact, avec des voies sensitives, motrices et des circuits de modulation.",
   "Genre les noyaux gris centraux?",
   "Ils participent entre autres à la sélection et à la modulation des actions, avec des circuits cortico-sous-corticaux."
  ],[
   ["Movement","Pourquoi un problème dans ces circuits peut affecter le mouvement?","Parce que la production d'un mouvement dépend de plusieurs circuits coordonnés, pas juste de l'activation d'un muscle.","Ah, y'a tout un contrôle avant le mouvement.","Et pendant aussi."],
   ["Reflexes","Pis les réflexes?","Certains réflexes peuvent être intégrés à des niveaux comme la moelle épinière, tout en étant modulés par des structures supérieures.","Donc le cerveau n'a pas besoin d'initier chaque réflexe.","Exact."]
  ]),
  scenario("Endocrinology","The body's feedback loops",[
   "Le système endocrinien utilise des hormones pour communiquer à distance.",
   "Quelle est la différence avec le système nerveux?",
   "Le signal hormonal circule généralement dans le sang, alors que les neurones communiquent par des signaux électriques et chimiques.",
   "Pis le corps sait comment arrêter d'en produire?",
   "Souvent grâce à des boucles de rétroaction qui ajustent la sécrétion selon les signaux reçus."
  ],[
   ["Thyroid","Genre la thyroïde?","L'hypothalamus, l'hypophyse et la thyroïde forment un axe où les hormones thyroïdiennes participent à la rétroaction.","Donc c'est une boucle plutôt qu'un bouton on/off.","Exactement."],
   ["Stress","Pis le stress implique aussi des hormones?","Oui, notamment l'axe hypothalamo-hypophyso-surrénalien. Mais le stress n'est pas réductible à une seule hormone.","C'est plus complexe qu'un TikTok de trente secondes.","Une conclusion qui s'applique à énormément de sujets."]
  ]),
  scenario("Homeostasis","Dynamic balance",[
   "L'homéostasie, c'est maintenir certaines variables physiologiques dans des plages compatibles avec le fonctionnement de l'organisme.",
   "Genre garder toujours la même température?",
   "Pas une valeur parfaitement constante: plutôt réguler une variable malgré les changements internes ou externes.",
   "Ça demande de l'énergie?",
   "Oui, beaucoup de mécanismes physiologiques contribuent en permanence à préserver cet équilibre dynamique."
  ],[
   ["Temperature","Pis quand on a froid?","Le corps peut modifier la circulation cutanée et produire davantage de chaleur, notamment par le frisson.","Faque c'est pas juste une sensation désagréable.","C'est aussi un signal et une réponse physiologique."],
   ["Glucose","Pis la glycémie?","Plusieurs hormones et organes contribuent à la régulation du glucose. Les mécanismes varient avec l'alimentation et l'activité.","Un système de contrôle biologique finalement.","L'analogie avec l'automatisation est plutôt bonne."]
  ]),
  scenario("Pain pathways","From signal to experience",[
   "La nociception et la douleur, c'est pas exactement la même chose.",
   "Quoi? Me semblait que c'était pareil.",
   "La nociception concerne la détection et le traitement de signaux nocifs. La douleur est une expérience sensorielle et émotionnelle.",
   "Donc deux personnes peuvent vivre la même blessure différemment?",
   "Oui, différents facteurs biologiques, psychologiques et contextuels peuvent influencer l'expérience."
  ],[
   ["How is it transmitted?","Le signal se rend comment au cerveau?","Des voies afférentes, des circuits médullaires et des projections vers différentes régions cérébrales participent à son traitement.","Ça explique pourquoi c'est pas juste un fil électrique.","Exact. C'est un réseau modulé."],
   ["Why does context matter?","Donc la douleur est imaginaire si le contexte change son intensité?","Non. Une expérience modulée par le contexte demeure réelle.","Ah oui, je vois la distinction.","Pis cette distinction est importante quand on accompagne quelqu'un."]
  ])
 ],
 "05":[
  scenario("Clinical reasoning","Observe before concluding",[
   "Un changement chez un patient, ça vaut la peine d'être observé en contexte.",
   "Genre si quelqu'un a l'air plus mêlé que d'habitude?",
   "Oui. Il faut connaître son état habituel, décrire les changements et transmettre les observations pertinentes à l'équipe.",
   "Pis tu peux avoir plusieurs hypothèses?",
   "Certainement. Les observations orientent le raisonnement, mais ne suffisent pas toujours à établir une cause."
  ],[
   ["Communication","Comment tu rapportes ça?","Je précise ce qui a changé, quand, les observations objectives et ce que la personne exprime, dans les limites de mon rôle.","Pour pas dire juste qu'elle va mal.","Exact. Une information claire aide l'équipe à évaluer."],
   ["A thoughtful approach","Pis si le patient exprime quelque chose d'important?","Je l'écoute, je clarifie ce qu'il me dit et je transmets l'information pertinente.","C'est autant relationnel que clinique.","C'est ce qui rend les soins intéressants."]
  ]),
  scenario("Geriatrics","The person behind the diagnosis",[
   "Une personne qui vit avec un trouble neurocognitif ne cesse pas d'être une personne.",
   "C'est vrai, mais comment tu adaptes ton approche?",
   "Je tiens compte de ses capacités préservées, de ses préférences et de son rythme, puis j'essaie de simplifier les interactions au besoin.",
   "Pis si elle répète une question?",
   "L'objectif n'est pas de gagner un débat contre sa mémoire. C'est de répondre à un besoin et de maintenir sa dignité."
  ],[
   ["Cognitive stimulation","La stimulation cognitive, ça ressemble à quoi?","Des activités adaptées à la personne, par exemple une conversation sur des souvenirs significatifs ou des activités qu'elle apprécie.","Sans la mettre en situation d'échec.","Voilà, il faut que ça reste compatible avec ses capacités et ses intérêts."],
   ["Teamwork","C'est quoi le rôle de l'équipe là-dedans?","Partager les observations, les stratégies qui fonctionnent et les changements qui méritent une évaluation.","Pour avoir une approche cohérente.","Exact. La continuité fait une différence."]
  ]),
  scenario("Pediatrics","Care that grows with the child",[
   "En pédiatrie, les besoins et les réactions changent énormément avec le développement.",
   "C'est pas juste des adultes en plus petits?",
   "Non. Il faut adapter l'approche à l'âge, à la compréhension, aux besoins physiologiques et à la famille.",
   "Genre expliquer une intervention avec des mots simples?",
   "Oui. Une explication adaptée peut aider l'enfant à comprendre ce qui se passe et à se sentir impliqué."
  ],[
   ["Communication","Pis les parents?","Ils connaissent souvent mieux les habitudes de l'enfant et peuvent fournir des observations précieuses.","C'est vraiment du travail d'équipe.","Et il faut aussi écouter l'enfant selon ses capacités."],
   ["Comfort","Comment rendre une situation moins stressante?","Une communication rassurante, un environnement adapté et des choix réalistes lorsque c'est possible.","C'est plus humain que juste effectuer le soin.","C'est un objectif essentiel."]
  ]),
  scenario("Patient safety","The small things matter",[
   "La sécurité des patients, ça se joue aussi dans les détails du quotidien.",
   "Genre quoi?",
   "Communiquer un changement, respecter les procédures, tenir compte de la mobilité, vérifier l'environnement et demander de l'aide selon la situation.",
   "Ça a l'air évident dit de même.",
   "Mais les conditions de travail, les interruptions et la communication influencent la fiabilité de tout le système."
  ],[
   ["System thinking","Faque quand y'a une erreur, faut regarder plus loin que la personne?","Oui. Il faut examiner les facteurs qui ont contribué à l'événement sans négliger les responsabilités professionnelles.","Ça ressemble au débogage.","Il y a effectivement des analogies intéressantes."],
   ["Collaboration","Et si deux personnes voient les choses différemment?","On partage les observations, on clarifie les désaccords et on sollicite l'évaluation appropriée.","Au lieu de présumer que l'autre fait n'importe quoi.","C'est un excellent début."]
  ])
 ],
 "06":[
  scenario("Emotional intelligence","Seriousness is not maturity",[
   "Tsé, être mature ça veut pas dire être sérieux 24 heures sur 24.",
   "Bon point 😂 c'est quoi pour toi la maturité émotionnelle?",
   "Entre autres, être capable de reconnaître ce qu'on ressent, comprendre les causes et le communiquer sans décharger ça sur quelqu'un.",
   "Donc tu peux être complètement niaiseux quand même?",
   "Ben oui. L'humour pis la capacité de gérer ses émotions, c'est pas deux variables mutuellement exclusives."
  ],[
   ["Let's go deeper","Pis si quelqu'un te blesse?","Je peux lui dire ce qui m'a blessé et pourquoi, en laissant de la place à son point de vue.","C'est une forme de communication plus claire.","Voilà. Pis après on peut continuer à dire noune sans problème."],
   ["Test the theory","T'es quand même allé faire un site web à cause de ça?","Une web app, un noyau fictif, des tests et un déploiement, en effet.","Je sais pas quoi dire 😭","La maturité émotionnelle n'exclut pas le surdéveloppement logiciel 🥰"]
  ]),
  scenario("Cognition","Thinking about thinking",[
   "La métacognition, c'est notamment réfléchir à sa propre façon de penser.",
   "Genre examiner comment t'arrives à une conclusion?",
   "Exact. Ça aide à distinguer ce qu'on observe, ce qu'on suppose et ce qu'on sait vraiment.",
   "Mais notre cerveau fait vite des raccourcis.",
   "Oui, c'est souvent utile, mais un raccourci peut aussi devenir une source d'erreur."
  ],[
   ["Biases","Comment tu évites de prendre une impression pour un fait?","Je cherche les éléments qui soutiennent mon hypothèse et ceux qui pourraient la contredire.","Faut accepter de se tromper.","C'est la base du raisonnement révisable."],
   ["Memory","Pis la mémoire, c'est fiable?","Elle permet énormément de choses, mais les souvenirs peuvent être reconstruits et influencés par le contexte.","Donc confiance et exactitude c'est pas pareil.","Exact. Deux qualités distinctes."]
  ]),
  scenario("Attachment","Feeling chosen",[
   "J'trouve fascinant comment on peut vivre une interaction de manière différente selon nos besoins affectifs.",
   "Comment ça?",
   "Certains recherchent beaucoup de réassurance, d'autres apprécient davantage l'espace. Ça ne permet pas de résumer une personne à un style.",
   "Pis c'est quoi qui t'importe le plus?",
   "La communication, la réciprocité et le sentiment que l'autre participe volontairement à la relation."
  ],[
   ["Talk about reciprocity","C'est quoi de la réciprocité pour toi?","Que les efforts, l'écoute et l'intérêt ne reposent pas constamment sur la même personne.","Faque pas nécessairement du cinquante-cinquante chaque jour.","Exact, c'est un équilibre qui se construit avec le temps."],
   ["Talk about autonomy","Pis si quelqu'un a besoin d'être seul?","Je trouve important de respecter ce besoin tout en permettant aux deux personnes de communiquer leurs attentes.","Pour pas avoir à tout deviner.","Voilà. On peut être proches sans perdre notre autonomie."]
  ]),
  scenario("Communication","No mind-reading required",[
   "Je trouve que bien des conflits commencent quand on attribue une intention à l'autre au lieu de la lui demander.",
   "Faque faut clarifier avant de juger?",
   "Oui. On peut expliquer comment on a compris une parole et demander ce que la personne voulait communiquer.",
   "Pis si la parole nous a vraiment blessés?",
   "On peut nommer son effet sans prétendre connaître l'intention derrière."
  ],[
   ["A concrete example","Genre comment tu formulerais ça?","« Quand j'ai lu ça, je me suis senti rabaissé. Est-ce que c'était ce que tu voulais dire? »","Ça ouvre une discussion sans traiter l'autre de noms.","C'est l'idée."],
   ["When disagreement stays","Pis si vous restez pas d'accord?","On peut reconnaître le désaccord et décider quelles limites on veut garder.","Pas obligé de convaincre tout le monde.","Exact. Communiquer, c'est pas toujours obtenir un consensus."]
  ]),
  scenario("The Origin Story","The Instagram Incident",[
   "Savais-tu que tout ce terminal existe à cause de l'audace d'une personne qui a remis ma maturité en question parce que je trouvais ça drôle de dire noune?",
   "ATTENDS. Comment t'es passé d'un message Instagram à un terminal interactif? 😭",
   "J'ai commencé par lui communiquer pourquoi sa remarque m'avait blessé. Ensuite, j'ai dressé la liste des sujets intellectuels dont j'pouvais lui parler, sans renoncer à mes niaiseries.",
   "Faque après avoir envoyé ta dissertation, t'as arrêté là?",
   "Non. J'y ai ajouté un sélecteur interactif, 48 scénarios de conversation, un interpréteur de commandes, un système d'exploitation fictif, un gestionnaire de paquets, des tests pis un déploiement GitHub Pages. 🥰"
  ],[
   ["Ask the important question","Mais C'ÉTAIT TOUTE POUR RÉPONDRE À UN CRISS DE MESSAGE INSTAGRAM?!","Oui. Je trouvais ça plus drôle que d'envoyer « ok ». 🥰","Pis après toute cette infrastructure, c'est quoi le sujet recommandé?","Noune. ÉVIDEMMENT."],
   ["Question the maturity","Faque tu prétends qu'avoir fait un terminal prouve que t'es mature?","Non. C'est la manière dont j'ai communiqué ce qui m'avait blessé qui relevait de la maturité émotionnelle. Le terminal démontre simplement qu'on peut s'amuser sans renoncer à ses compétences.","T'as fait toute ça pour illustrer la nuance?","Est-ce que t'es assez mature pour faire un terminal calissement inutile, toi ma belle? 🥰"]
  ])
 ],
 "07":[
  scenario("Privacy","Who gets to know what?",[
   "La vie privée, c'est pas simplement avoir quelque chose à cacher.",
   "C'est quoi alors?",
   "C'est notamment pouvoir comprendre et contrôler l'utilisation de renseignements qui nous concernent, selon les règles applicables.",
   "Genre les données qu'une app collecte?",
   "Oui. J'aime distinguer les données nécessaires au service de celles qui servent à d'autres finalités."
  ],[
   ["What is transparent?","Qu'est-ce que tu voudrais savoir?","Quelles catégories de données sont utilisées, pourquoi, pendant combien de temps et avec qui elles sont partagées.","C'est raisonnable.","On peut apprécier un service tout en s'intéressant à sa collecte."],
   ["What would you build?","Tu ferais quoi pour protéger la vie privée d'un petit site?","Éviter de collecter des données dont je n'ai pas besoin et rendre son fonctionnement intelligible.","Comme celui-là?","Exact. Il fonctionne côté navigateur; aucune conversation n'est envoyée par son code."]
  ]),
  scenario("Consumer protection","The service you expected",[
   "Quand on achète un produit, il y a souvent une différence entre la promesse commerciale et l'expérience réelle.",
   "Pis tu réagis comment?",
   "Je documente le problème, je retrouve les conditions pertinentes et je communique clairement ce que je demande.",
   "Genre une solution concrète plutôt que juste chialer?",
   "Oui. Comprendre les faits puis les règles applicables aide à formuler une demande utile."
  ],[
   ["Write a complaint","Comment tu fais une plainte claire?","Je précise le produit, les dates, le problème observé, les démarches déjà faites et la solution recherchée.","Sans faire une dissertation?","Disons une dissertation strictement nécessaire 😂"],
   ["Know your rights","Tu connais les règles pour toutes les situations?","Non. Ça dépend de la juridiction, de la situation et parfois du contrat. Je vérifie les textes applicables.","Au lieu de prétendre savoir.","Une technique révolutionnaire."]
  ]),
  scenario("Civil law","Facts, rules and conclusions",[
   "En droit, une conclusion intéressante reste liée à des faits et aux règles applicables.",
   "Genre tu peux pas juste citer un article au hasard?",
   "Exact. Il faut vérifier ce qu'il prévoit, son contexte et si les faits répondent aux conditions.",
   "Pis si deux personnes interprètent ça différemment?",
   "Ça arrive. Les décisions et les sources pertinentes peuvent aider à déterminer comment une règle est appliquée."
  ],[
   ["Evidence","Qu'est-ce qui rend une preuve utile?","Sa pertinence, sa fiabilité et ce qu'elle permet réellement d'établir, selon le contexte juridique.","Pas juste la quantité.","Cent captures sans lien avec la question ne valent pas une démonstration solide."],
   ["Uncertainty","Pourquoi préciser quand on n'est pas certain?","Parce que la réponse peut dépendre de détails manquants. Dire clairement ce qui reste incertain évite d'inventer une certitude.","Ça devrait s'appliquer ailleurs aussi.","Je seconde cette motion."]
  ]),
  scenario("Justice","A fair process",[
   "Trouves-tu qu'une sanction est compréhensible si on ignore ce qui la justifie?",
   "Pas vraiment, comment tu peux répondre à ça?",
   "Exact. À mes yeux, un processus équitable gagne à expliquer les motifs et à offrir une possibilité de répondre.",
   "Mais les plateformes doivent aussi assurer la sécurité.",
   "Oui. La protection des personnes et la transparence d'un processus sont des objectifs qu'on peut chercher à concilier."
  ],[
   ["Who decides?","Qui devrait examiner une contestation?","Idéalement, un processus fiable qui peut réellement réévaluer la décision et tenir compte des éléments pertinents.","Pas uniquement répéter la décision initiale.","Voilà la distinction importante."],
   ["What matters to you?","Pourquoi ça te tient autant à cœur?","Parce que l'équité et la possibilité de se faire entendre me semblent essentielles.","Je comprends.","C'est une question qui dépasse un simple réseau social."]
  ])
 ],
 "08":[
  scenario("ABS","The brakes have software too",[
   "Quand l'ABS intervient, tu peux parfois sentir une pulsation dans la pédale.",
   "Ça veut dire que les freins sont en train de briser?",
   "Pas nécessairement. Le système peut moduler la pression pour limiter le blocage des roues pendant le freinage.",
   "Même sur la glace?",
   "Oui, mais l'adhérence disponible reste limitée. L'ABS ne crée pas de traction supplémentaire."
  ],[
   ["How does it know?","Comment il sait qu'une roue est sur le point de bloquer?","Des capteurs renseignent le système sur la vitesse des roues, et le calculateur interprète leur comportement.","Faque c'est des boucles de contrôle.","Exact. On revient à l'informatique."],
   ["What's the point?","Ça raccourcit toujours la distance de freinage?","Non, ça dépend de la surface et des conditions. L'objectif inclut notamment de conserver la capacité directionnelle.","Ça fait plus de sens.","La physique gagne toujours contre les espoirs."]
  ]),
  scenario("Electrical circuits","The headlight mystery",[
   "Imagine que tes deux phares cessent de fonctionner presque simultanément.",
   "J'achète deux nouvelles ampoules?",
   "Je commencerais par observer ce qui fonctionne encore et comparer les éléments communs et indépendants du circuit.",
   "Genre le fusible pis les relais?",
   "Oui, mais il faut s'appuyer sur le schéma électrique et des mesures, pas seulement sur des suppositions."
  ],[
   ["Why both?","Ça peut vraiment être les deux ampoules?","C'est possible. Une panne simultanée n'établit pas à elle seule une cause commune.","Faque t'élimines les hypothèses avec des tests.","Exactement, en suivant une méthode sécuritaire."],
   ["Trace the circuit","Pis la lumière du tableau de bord peut être allumée même si les phares marchent pas?","Selon la conception, elle peut indiquer une commande plutôt qu'un courant effectivement présent dans les ampoules.","Ahh, l'indicateur est pas nécessairement une preuve.","J'adore ces distinctions-là."]
  ]),
  scenario("Traction","The tire is the interface",[
   "Toute la force que le véhicule transmet à la route passe notamment par les pneus.",
   "Pis le contrôle de traction fait quoi?",
   "Il peut ajuster le couple moteur ou intervenir sur les freins pour limiter certains patinages.",
   "Mais dans la slush ça change tout?",
   "La surface, les pneus, l'eau et la vitesse influencent l'adhérence. Aucune assistance ne remplace les limites physiques."
  ],[
   ["Winter tires","Pourquoi des pneus adaptés à l'hiver?","Leur gomme et leur sculpture sont conçues pour des conditions particulières, avec des différences selon les modèles.","Faque la traction, c'est vraiment un système complet.","Oui, pas juste un bouton sur le tableau de bord."],
   ["Engineering","C'est drôle que la voiture analyse la route en quelque sorte.","Elle mesure des états comme la vitesse des roues et les compare. Le système infère ce qui se passe à partir des signaux.","Comme tes analyses de logiciels.","Une autre analogie qui me plaît beaucoup."]
  ]),
  scenario("Diagnostics","Don't shotgun the parts",[
   "Remplacer plusieurs pièces au hasard, c'est pas nécessairement diagnostiquer un problème.",
   "Faque faut trouver la cause avant?",
   "On commence par les symptômes, les conditions d'apparition, les codes et les mesures pertinentes.",
   "Un code de panne dit toujours quelle pièce remplacer?",
   "Non. Il peut indiquer un circuit ou un comportement détecté sans identifier à lui seul la cause réelle."
  ],[
   ["A strategy","Comment tu priorises les vérifications?","Je pars des hypothèses plausibles, des éléments communs et des vérifications accessibles, en m'appuyant sur les données techniques.","Pis tu confirmes au lieu de deviner.","Yes."],
   ["What if no code?","Et si le tableau de bord affiche absolument rien?","L'absence d'un code n'exclut pas un problème mécanique ou électrique.","Faque le silence du système, c'est pas une preuve que tout va bien.","Exact, même principe que certains services logiciels."]
  ])
 ],
 "09":[
  scenario("Sound design","Build a huge sound",[
   "J'aime les sons qui remplissent l'espace comme un gros VVVVV chaleureux.",
   "Tu veux dire un genre de gros synthétiseur?",
   "Oui, par exemple plusieurs couches de synthés avec du désaccordage contrôlé, de la largeur et une enveloppe qui évolue.",
   "Pis pourquoi ça sonne plus gros que juste une note?",
   "Les couches, les différences de phase, le spectre harmonique et l'espace perçu changent la texture."
  ],[
   ["Texture","Tu préfères un son agressif ou doux?","Je peux aimer les deux. J'aime particulièrement une texture large, riche et euphorique.","Genre un mur de son.","Exact, mais un mur qui te donne envie de conquérir le monde."],
   ["Control","Pis si le son devient brouillon?","On ajuste les couches, le spectre, les niveaux et les effets. Plus de couches ne veut pas automatiquement dire meilleur.","L'ingénierie de la beauté 😂","C'est presque poétique."]
  ]),
  scenario("Supersaws","The euphoric wall",[
   "Un supersaw, c'est souvent un ensemble de voix en dents de scie légèrement désaccordées.",
   "Pourquoi les désaccorder?",
   "Les petites différences de fréquence et de phase créent des battements et une texture plus dense.",
   "Pis ça donne cet effet immense dans l'EDM?",
   "Ça peut y contribuer, avec l'arrangement, l'harmonie, le traitement stéréo et les autres éléments."
  ],[
   ["Stereo","Si tu mets tout très large, ça règle le problème?","Pas automatiquement. On vérifie comment ça se combine, notamment en mono, et comment ça laisse de l'espace aux autres éléments.","Faque la largeur se contrôle.","Tout à fait."],
   ["Mood","C'est quoi ton feeling préféré?","Un son énorme, chaleureux, enveloppant, avec une sensation euphorique.","Ça fait penser à l'été.","Oui! Une victoire estivale sous forme de synthétiseur."]
  ]),
  scenario("EQ & compression","Shape the sound",[
   "L'égalisation et la compression font deux affaires différentes.",
   "L'EQ change les fréquences, c'est ça?",
   "Oui. La compression dynamique agit sur les variations de niveau selon ses réglages.",
   "Faque pour une voix trop agressive, tu fais quoi?",
   "Je commence par écouter ce qui cause l'impression: une zone fréquentielle, les transitoires, le niveau ou autre chose."
  ],[
   ["Compressor","L'attaque et le release ça veut dire quoi?","Ce sont des paramètres qui influencent la vitesse de réaction et de relâchement du compresseur.","Pis ça change la sensation du son.","Oui, notamment la forme des transitoires et la dynamique perçue."],
   ["EQ","Tu couperais les hautes fréquences direct?","Je préfère identifier la zone problématique et comparer avant/après à des niveaux comparables.","Ça sonne moins arbitraire.","L'oreille aussi mérite un protocole de validation."]
  ]),
  scenario("Arrangement","Make the payoff work",[
   "Ce qui rend un refrain immense, c'est pas seulement le son du refrain.",
   "C'est aussi ce qui vient avant?",
   "Exact, le contraste, la densité, l'évolution des textures, la dynamique et les attentes créées par l'arrangement.",
   "Si tout est toujours intense, y'a pu de contraste.",
   "Oui. Des moments plus légers peuvent rendre la section suivante encore plus marquante."
  ],[
   ["Energy","Tu choisis comment la montée d'énergie?","En fonction de l'effet recherché, des transitions et du rôle des instruments. J'évalue comment les sections se complètent.","C'est comme raconter une histoire.","Une histoire qui parfois commence par un gros synthé qui défonce."],
   ["Genre","Pis tu mélangerais plusieurs genres?","Certainement. Mais j'aime quand chaque influence a un rôle cohérent plutôt que d'être un ingrédient perdu.","EDM, rock, métal?","L'occasion parfaite d'en faire beaucoup trop."]
  ])
 ],
 "10":[
  scenario("Typography","The personality of letters",[
   "Une police de caractères peut changer complètement l'impression que donne un message.",
   "Genre un texte sérieux vs un texte cute?",
   "Oui. Les proportions, les courbes, le contraste et l'espacement contribuent à cette impression.",
   "Pis une police monospace comme ici?",
   "Chaque caractère a la même largeur, ce qui évoque notamment les terminaux et facilite certains alignements."
  ],[
   ["Hierarchy","Tu ferais comment pour rendre une page plus lisible?","Je définis une hiérarchie claire entre les titres, les actions et les informations secondaires.","Sans mettre dix polices différentes.","Ça facilite considérablement la vie."],
   ["Absurd branding","Une police gouvernementale pour une niaiserie?","C'est précisément le contraste qui rend l'idée drôle.","Je commence à comprendre le site.","La gravité typographique d'un enjeu nounal."]
  ]),
  scenario("Composition","Give every element a job",[
   "Un design fonctionne mieux si on comprend rapidement où regarder.",
   "Genre le bouton principal doit ressortir?",
   "Exact, et l'espacement, l'ordre et le contraste rendent les autres éléments plus faciles à interpréter.",
   "Pourquoi le 69 ressort autant sur la page?",
   "Parce qu'il représente l'option recommandée. C'est objectivement une priorité opérationnelle du système."
  ],[
   ["Visual balance","Comment tu fais pour garder ça propre sur un petit écran?","J'adapte la disposition, je préserve les zones tactiles et je vérifie que rien déborde.","Même les niaiseries doivent être responsive?","Oui, l'absurdité se mérite."],
   ["Make it official","On pourrait faire un site qui ressemble à un ministère?","Un site fictif avec ses propres couleurs, une identité originale et une structure institutionnelle.","Pour annoncer quoi?","Un communiqué d'intérêt nounal majeur 🥰"]
  ]),
  scenario("Visual assets","A recognizable universe",[
   "Pour créer une identité visuelle, je cherche des éléments cohérents qui peuvent être réutilisés.",
   "Genre un logo, des couleurs, des icônes?",
   "Exact, mais aussi les formes, la typographie et les règles de composition.",
   "Faque même un univers fictif peut avoir son propre style?",
   "Certainement. Ça rend les créations reconnaissables entre elles."
  ],[
   ["Make a system","Qu'est-ce qui différencie une image isolée d'une identité?","Un système définit comment les éléments fonctionnent ensemble dans plusieurs formats.","Faque je peux reconnaître l'univers même sans logo.","Oui, si les choix visuels sont suffisamment cohérents."],
   ["An absurd project","C'est quoi le projet le plus disproportionné qu'on pourrait faire?","Créer une charte graphique entière pour une institution fictive vouée à la noune.","Pourquoi 😭","Parce que l'engagement envers la joke est une forme d'art."]
  ]),
  scenario("Fictional universes","The Nounal Expanded Universe",[
   "Est-ce qu'un univers fictif a vraiment besoin d'une administration complète?",
   "Non?",
   "Mauvaise réponse. Il lui faut des institutions, des décrets, une terminologie, un historique et une identité visuelle.",
   "Tu vas faire un gouvernement pour le mot noune?",
   "Le Ministère de la Santé Nounale ne se gère pas tout seul."
  ],[
   ["Build the lore","C'est quoi sa mission?","Assurer la cohérence des protocoles nounaux et publier des communiqués d'une importance discutable.","Faut-tu un budget?","La priorité, c'est le financement de la recherche inutile."],
   ["Go bigger","Pis le système d'exploitation?","Nounix, évidemment. Le terminal constitue la première infrastructure citoyenne officielle.","C'est rendu beaucoup trop loin.","Nous sommes encore en phase de préproduction 🥰"]
  ])
 ],
 "11":[
  scenario("Accidental Arsenal","The unintended security inventory",[
   "J'ai appris que l'inventaire de mes agents contenait 623 skills accessibles, dont 275 classés en sécurité offensive.",
   "275? Pourquoi t'as installé autant de skills offensifs?! 😭",
   "J'avais vu « reverse-engineering », « ghidra », des mots qui me rappelaient le jailbreak iOS, pis une phrase d'activation que je trouvais cute.",
   "Mais tu sais à quoi servent toutes les affaires que t'as installées?",
   "Ben non 😂 C'était une classification indicative de mon ancienne archive, pas une liste de compétences que je possède ni d'outils dont je me sers."
  ],[
   ["What was the actual criterion?","C'était quoi la phrase d'activation que t'aimais autant?","Je me rappelle surtout du sentiment que ça me donnait: comme si l'AI était ma bitch 🥹","Donc t'as pas nécessairement lu la documentation au complet?","Je plaide coupable de sélection par enthousiasme lexical. 🥰"],
   ["The real inventory","Pis les autres catégories?","94 en rétro-ingénierie/iOS/binaires, 57 en CTF, 44 en défense/forensique, 61 en développement, 23 en orchestration IA pis 69 dans autres.","ATTENDS MÊME LES AUTRES SONT 69?","Cette statistique à elle seule justifie la publication du rapport. 🥰"]
  ]),
  scenario("Defensive security","Knowledge before conclusions",[
   "En sécurité informatique, avoir un outil installé ne te dit pas nécessairement à quoi il sert dans un contexte donné.",
   "Faque faut comprendre ses capacités avant de conclure?",
   "Oui. Un même outil d'analyse peut servir à diagnostiquer un problème, comprendre un logiciel ou vérifier sa sécurité.",
   "Pis si tu veux comprendre un comportement étrange?",
   "Je commence par les observations, les journaux et la documentation, dans un environnement que j'ai le droit d'analyser."
  ],[
   ["What is a useful result?","Un rapport automatique, c'est forcément vrai?","Non, il faut savoir ce qu'il a réellement observé et distinguer ses résultats de ses interprétations.","Faque tu peux pas juste répéter le verdict.","C'est applicable à une sacrée quantité de domaines."],
   ["What does defense mean?","C'est quoi l'objectif de la défense dans ce contexte?","Comprendre les risques, limiter les accès inutiles, détecter les changements pertinents et garder des moyens de récupération.","Ahh, c'est pas toujours spectaculaire.","Effectivement. Une bonne protection peut même être plutôt plate à regarder."]
  ]),
  scenario("Threat modeling","The difference between possible and probable",[
   "Un modèle de menace sert à structurer les risques qu'on veut examiner.",
   "Genre toutes les affaires qui pourraient théoriquement arriver?",
   "Il faut préciser les actifs à protéger, les hypothèses, les conditions et les conséquences. Une possibilité n'est pas automatiquement un scénario probable.",
   "Pis ça permet de savoir sur quoi travailler?",
   "Oui, en priorisant les risques pertinents plutôt qu'en associant automatiquement un mot à une catastrophe."
  ],[
   ["The evidence question","Comment tu distingues une inquiétude d'un fait établi?","Je vérifie quelles observations réellement disponibles soutiennent cette hypothèse, et je garde les inconnues comme telles.","C'est exactement la même distinction qu'en psychologie.","Les disciplines ont tendance à se rejoindre quand on réfléchit à leurs méthodes."],
   ["Keep it practical","Faut protéger quoi en premier?","Ça dépend de ce qu'on veut préserver et des conséquences plausibles. On ne choisit pas des mesures au hasard.","Faque il faut connaître le contexte.","Exact. Les mots impressionnants ne remplacent pas l'analyse."]
  ]),
  scenario("Security tools & curiosity","Installed does not mean mastered",[
   "Savais-tu qu'un outil qui porte un nom impressionnant peut m'intéresser avant même que je comprenne toutes ses possibilités?",
   "Genre CTF REVERSE? 😂",
   "EXACT. J'avais reconnu reverse-engineering. Je cherchais des affaires pertinentes pour mes projets et j'étais curieux de ce que le reste permettait de faire.",
   "Pis tu fais quoi avec un skill dont tu connais même pas l'utilité?",
   "Je peux lire ce qu'il décrit, comprendre ce qu'il prétend faire, et décider ensuite s'il est utile à mon travail ou simplement intéressant."
  ],[
   ["Why collect them?","Pourquoi garder un skill qui sert pas à ton workflow?","Parce qu'inutile pour mon workflow ne veut pas dire inutile pour MOI. Je peux avoir envie d'explorer un sujet sans devoir l'exploiter dans un projet.","Faque la curiosité a une valeur en elle-même.","Exactement."],
   ["What's your selection process?","Tu as quand même une grille d'évaluation?","Oui: reconnaissance d'un mot, enthousiasme, curiosité, lecture subséquente.","Dans quel ordre?","Des fois l'ordre est assez discutable. 🥰"]
  ])
 ],
 "69":[
  scenario("Noune","The entire conversation",[
   "Noune.",
   "Quoi?",
   "Noune.",
   "T'es-tu sérieux? 😭",
   "Nous avons examiné toutes les options intellectuelles et retenu la solution optimale: noune."
  ],[
   ["Accept fate","Noune.","Enfin un consensus interdisciplinaire.","HAHAHAHA","[OK] Nounification réussie. Merci de votre collaboration."],
   ["Demand evidence","J'aimerais voir les données probantes.","Un rapport de 47 pages est en préparation. Le résultat préliminaire est toutefois concluant.","C'est quoi le résultat?","Noune. 🥰"]
  ]),
  scenario("Nounal affairs","Emergency nounal briefing",[
   "J'ai une communication d'intérêt nounal à faire.",
   "Est-ce que je dois m'inquiéter?",
   "La situation est sous contrôle. Le comité s'est réuni pour discuter de la stratégie nounale.",
   "QUI a formé ce comité?",
   "C'est moi, avec moi, pis un terminal interactif."
  ],[
   ["Request the report","Faut que je voie le compte rendu.","Décision unanime: maintenir le protocole 69.","Y'a vraiment juste toi dans le comité.","C'est d'ailleurs pourquoi le vote était particulièrement efficace."],
   ["Submit a proposal","Je propose qu'on parle d'autre chose.","Proposition reçue et inscrite à l'ordre du jour.","Pis après?","Reportée à une date nounalement convenable."]
  ]),
  scenario("Ministry of Nounal Health","Official ministry communiqué",[
   "Le Ministère de la Santé Nounale aimerait obtenir votre collaboration.",
   "Votre collaboration pour quoi?",
   "L'évaluation de la satisfaction citoyenne envers le nouveau service de conversation.",
   "J'ai jamais demandé le service 😭",
   "C'est noté. Veuillez sélectionner une option parmi les douze modules disponibles."
  ],[
   ["Choose the default","Je choisis 69.","Votre demande a été approuvée par le ministère.","C'était toute cette infrastructure pour ça?","Nous sommes fiers de l'efficacité de nos services. 🥰"],
   ["File a complaint","J'aimerais déposer une plainte.","Absolument. Un formulaire de satisfaction nounale sera généré.","Et le délai de traitement?","Notre équipe prend votre demande extrêmement au pas sérieux."]
  ])
 ]
};
// A separate third option keeps the existing serious or playful endings intact.
// These are fictional exchanges inspired by the contrast between rigorous analysis
// and Raphanoune's absurd everyday selection criteria, not claims about real conduct.
const discernmentBranches = {
 "01":{
  "Programming":["Tu choisis comment une nouvelle librairie?","Je compare son API, sa maintenance pis sa pertinence. Des fois mon premier filtre c'est juste que son nom me fait rire.","Pis après tu fais une analyse complète?","Oui. L'enthousiasme lexical déclenche l'audit; il ne constitue pas l'audit. 🥰"],
  "Automation":["C'est quoi ton critère pour automatiser une tâche?","Une analyse rigoureuse du temps économisé. Ou je vois une occasion de faire dekoi de complètement disproportionné.","Comme ton terminal Instagram?","Un rendement émotionnel de 69 % sur un investissement technique déraisonnable."]
 },
 "02":{
  "Mach-O":["Mettons que tu vois un nouveau skill qui parle de Mach-O?","Mach-O. ARM64. Ghidra. TROIS MOTS CONNUS. Mes émotions viennent d'approuver la phase exploratoire.","T'as même pas lu la description complète?","L'acquisition précède parfois l'évaluation approfondie de ma curiosité. 🥰"],
  "Decompilation":["Tu choisis comment un nouveau décompilateur?","Je compare les résultats, la qualité du pseudocode pis les architectures. Mais s'il a un nom cute, il part avec un avantage émotionnel injustifié.","C'est un très mauvais benchmark.","J'ai spécifié ÉMOTIONNEL. Le benchmark technique vient après. 😇"]
 },
 "03":{
  "Pharmacokinetics":["Les graphes avec des courbes, ça t'intéresse pour quelle raison?","Parce que je peux comprendre le profil d'exposition. Pis parce que j'aime irrationnellement les courbes qui ont ben des affaires à analyser.","Tu choisis pas tes traitements selon la beauté du graphe, j'espère?","Évidemment que non. Les données cliniques et mes affections graphiques résident dans deux départements distincts."],
  "Receptors":["Comment tu choisis le prochain mécanisme que tu veux étudier?","Je vois 5-HT, Gi/o ou un nom de protéine que je reconnais pis mes émotions font immédiatement « HIHIHI ».","Pis tu te ramasses à lire un article de 30 pages?","Ben oui. Ce qui m'amène à l'article pis ce qui me permet d'en juger le contenu, c'est deux choses différentes."]
 },
 "04":{
  "Neuroanatomy":["Pourquoi tu pars dans les noyaux gris centraux alors que je t'ai posé une petite question?","Parce que j'ai reconnu un terme pis mon cerveau a décidé d'ouvrir douze onglets neuroanatomiques.","C'était pas nécessaire, hein?","Non, mais ça m'intéressait profondément. Je refuse de m'excuser auprès de mes onglets. 🥹"],
  "Homeostasis":["Comment tu choisis ce que tu vas approfondir?","Je pars d'une petite question sérieuse, puis j'aperçois une boucle de rétroaction pis je veux absolument comprendre toutes les connexions.","Faque la question initiale est rendue où?","En compagnie de 38 autres questions qui n'étaient pas prévues au protocole."]
 },
 "05":{
  "Clinical reasoning":["Tu te sers-tu de ce discernement-là au travail aussi? 😂","Non, au travail mes observations pis la sécurité des patients se fondent sur une démarche clinique. Mes critères niaiseux concernent mes niaiseries personnelles.","Donc la sélection nounale est pas une échelle clinique?","Même si elle a un ministère, un terminal pis une documentation technique, non. 🥰"],
  "Patient safety":["Comment tu décides de faire un gros rapport?","En soins, selon ce qui est pertinent à transmettre. Pour mes projets personnels, j'peux produire un rapport de 47 pages pour une affaire qui m'a légèrement contrarié.","T'as un mode économie d'énergie?","Il existe. Le comité nounal ne l'a malheureusement pas activé."]
 },
 "06":{
  "Emotional intelligence":["Pis ta définition de la maturité inclut l'humour de noune?","Évidemment. J'peux communiquer une blessure et déployer un terminal inutile dans la même journée.","Tu trouves pas que c'est une réaction disproportionnée?","Techniquement disproportionnée. Émotionnellement, extrêmement satisfaisante. 🥰"],
  "Cognition":["Quand tu sais pas à quoi sert quelque chose, pourquoi tu l'installes?","Je reconnais un mot. Ce mot m'intéresse. Mon cerveau extrapole une promesse de découverte.","Pis tu fais confiance à cette extrapolation?","Non, j'en fais une hypothèse. Mes critères d'acquisition sont décalissés; mes critères de validation me demandent des preuves."],
  "The Origin Story":["C'était quoi le processus décisionnel derrière la création de ce site?","Entrée: remarque sur ma maturité. Analyse: émotions identifiées et communiquées. Solution secondaire: développer une infrastructure informatique nounale.","Pourquoi tes critères de sélection sont aussi disproportionnés?","Le Ministère de la Santé Nounale remercie la personne concernée pour sa contribution involontaire à la recherche et au développement. 🥰"]
 },
 "07":{
  "Privacy":["Pourquoi t'as voulu vérifier autant de détails sur ton appareil?","Parce que je trouve pertinent de comprendre ce qui se passe et d'où viennent les données. Pis parce que maintenant j'ai reconnu un autre terme intéressant.","Est-ce que tu vas arrêter un jour?","Quand les termes intéressants cesseront de figurer dans la documentation. Nous avons donc un horizon indéterminé."],
  "Justice":["Faque pour toi l'impression d'avoir raison suffit pas?","Non. J'exige des observations, des motifs et une distinction claire entre hypothèse et conclusion.","Mais tes critères pour choisir un skill?","Y'avait un mot cute. Le processus d'approvisionnement ne doit pas être confondu avec le processus d'évaluation. 🥰"]
 },
 "08":{
  "Electrical circuits":["Est-ce que t'as vraiment besoin d'un schéma pour deux phares?","Je veux savoir pourquoi les deux ont arrêté de fonctionner. Le schéma permet de vérifier les hypothèses.","Pis le critère pour te lancer dans cette enquête?","L'hypothèse qu'une affaire me gosse. Après ça, les vérifications sont beaucoup plus sérieuses."],
  "Diagnostics":["Tu devrais peut-être juste changer les deux ampoules?","Si j'peux comprendre la panne en plus de la corriger, pourquoi pas?","Tu transformes tout en projet de recherche?","Non non. Des fois j'ouvre juste un onglet. Il se multiplie par la suite. 🥰"]
 },
 "09":{
  "Sound design":["Comment tu sais si le son est bon?","J'écoute le spectre, la dynamique et l'espace. Pis s'il fait un gros VVVVV chaleureux, mes émotions commencent à crier.","VVVVV est un paramètre reconnu en traitement du signal?","Pas encore officiellement. Le comité nounal des sciences acoustiques examine la question."],
  "Supersaws":["Comment tu choisis les termes dans une description musicale?","Je veux du son immense, euphorique, large, chaleureux. Ensuite, je rajoute un qualificatif parce que je veux davantage de VVVVV.","C'est rendu une quantité déraisonnable d'adjectifs.","L'intensité du VVVVV exige des ressources lexicales considérables."]
 },
 "10":{
  "Typography":["Pis si la police te fait vraiment rire?","Je veux comprendre pourquoi elle fonctionne visuellement, mais sa capacité à donner une gravité administrative au mot noune est un argument considérable.","C'est un critère officiel de design?","La charte du Ministère de la Santé Nounale vient d'être amendée."],
  "Fictional universes":["Comment tu choisis le prochain projet de ton univers?","Je vois un mot, j'ai une idée de joke, pis commence alors une phase d'expansion institutionnelle non sollicitée.","Comme un OS pour une réponse Instagram?","La même méthode a démontré un potentiel de croissance préoccupant. 🥰"]
 },
 "69":{
  "Noune":["Mais t'avais onze autres sujets possibles?","Oui. J'ai procédé à une sélection exhaustive des domaines intellectuels qui m'intéressent.","Pis le critère final?","Noune. Je n'avais aucune obligation de choisir l'option raisonnable."],
  "Nounal affairs":["C'est quoi les critères de sélection du comité?","On observe un terme pertinent, on le soumet au département émotionnel, puis on recommande son approfondissement.","Pis c'est quoi le département émotionnel?","Moi quand je vois le chiffre 69 dans un rapport qui a absolument rien à voir. 🥰"]
 }
};
for(const [id,byTag] of Object.entries(discernmentBranches)){
 for(const [tag,turns] of Object.entries(byTag)){
  const s=conversations[id]?.find(item=>item.tag===tag);
  if(!s)throw new Error("Missing discernment template: "+id+"/"+tag);
  s.branches.push(["Raphanoune logic",...turns]);
 }
}
export const discernmentTargets=Object.entries(conversations).flatMap(([id,set])=>set.flatMap((s,scenarioIndex)=>s.branches.flatMap(([label],branchIndex)=>label==="Raphanoune logic"?[{id,scenarioIndex,branchIndex}]:[])));
export function getDiscernmentTarget(random=Math.random){
 return discernmentTargets[Math.min(discernmentTargets.length-1,Math.max(0,Math.floor(random()*discernmentTargets.length)))] || null;
}
export const continuationCount=Object.values(conversations).flat().reduce((sum,s)=>sum+s.branches.length,0);
export function getScenario(id,index=0){
 const set=conversations[id] || [];
 return set[((index%set.length)+set.length)%set.length] || null;
}
export function transcript(scenario,branchIndex=null){
 if(!scenario)return [];
 const base=scenario.turns.map((text,i)=>({speaker:i%2===0?"Raph":"You",text}));
 const branch=Number.isInteger(branchIndex)?scenario.branches[branchIndex]:null;
 if(branch)branch.slice(1).forEach((text,i)=>base.push({speaker:i%2===0?"You":"Raph",text}));
 return base;
}
export function formatTranscript(scenario,branchIndex=null){
 return transcript(scenario,branchIndex).map(({speaker,text})=>speaker+": "+text).join("\n\n");
}
export const scenarioCount=Object.values(conversations).reduce((sum,list)=>sum+list.length,0);
