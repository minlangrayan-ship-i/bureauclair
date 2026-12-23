import { Link, useLocation } from "react-router-dom";
import { PageHead } from "./components/ui";
import { siteConfig } from "./config";
const pages: Record<
  string,
  { title: string; description: string; sections: [string, string][] }
> = {
  "/confidentialite": {
    title: "Votre confiance se construit dans les détails.",
    description:
      "Ce que BureauClair fait, ce qu’il ne fait pas et ce qui reste sur votre appareil.",
    sections: [
      [
        "Sans compte, sans suivi publicitaire",
        "Aucun compte ni outil de mesure d’audience n’est installé. Les recherches sont traitées dans le navigateur, sans moteur distant. Les mots recherchés figurent dans l’adresse pour conserver les critères : si vous partagez ou rechargez explicitement cette adresse, ils peuvent apparaître dans l’historique ou les journaux de l’hébergeur. Évitez les informations sensibles dans vos recherches. Les prompts ne sont envoyés à aucune IA ; le bouton Copier utilise votre presse-papiers uniquement à votre demande.",
      ],
      [
        "Audio et texte : dans la session",
        "Le studio lit le fichier que vous choisissez et le traite dans un worker local. Aucun point d’API ne reçoit vos fichiers, transcriptions ou notes. Seul le choix de thème est enregistré localement ; aucun texte de travail n’est enregistré dans localStorage ou IndexedDB par l’application ; actualiser, quitter ou effacer la session le fait perdre. Exportez-le avant. Aucun microphone n’est ouvert par l’application.",
      ],
      [
        "Téléchargement du moteur",
        "Le chargement de Whisper est déclenché par le bouton dédié. Hugging Face et ses hébergeurs de fichiers reçoivent une requête réseau, votre adresse IP et les informations techniques habituelles. Ils fournissent les modèles et peuvent tenir leurs propres journaux. Les fichiers audio et les textes ne sont pas inclus dans ces requêtes. Le téléchargement peut dépasser 100 Mo avec le moteur ; commencez sur un réseau adapté.",
      ],
      [
        "Caches et fichiers exportés",
        "La PWA met en cache les pages, images et ressources nécessaires aux guides et prompts. Le moteur utilise un cache distinct pour les modèles. Effacer une session arrête le worker et libère les références aux données en mémoire ; cela n’efface pas vos fichiers exportés ni tous les caches du navigateur. La suppression physique immédiate de la mémoire n’est pas garantie par JavaScript. Vous pouvez effacer les données du site dans les réglages du navigateur.",
      ],
      [
        "Vidéos et sites externes",
        "Les liens externes s’ouvrent uniquement à votre demande. Aucune vidéo YouTube, police externe ou pixel publicitaire n’est chargé automatiquement. Les aperçus YouTube et lecteurs youtube-nocookie sont chargés après votre action explicite ; cela transmet notamment votre IP et ne garantit pas zéro suivi. Les vidéos repérées n’ont pas toutes été intégralement visionnées. La démonstration pédagogique fournie est hébergée avec le site et comporte une piste de sous-titres. Les illustrations et icônes de l’interface sont servies localement.",
      ],
      [
        "Hébergement et journaux techniques",
        "BureauClair ne possède pas de base de données ni de compte utilisateur. L’hébergement GitHub Pages peut conserver l’adresse IP et des journaux techniques de visite pour la sécurité, selon sa politique de confidentialité. YouTube et les fournisseurs du modèle ont leurs propres traitements lorsque vous sollicitez leurs services. Aucun délai de conservation de leurs journaux n’est garanti par BureauClair. Avant un enregistrement, informez les personnes concernées et appliquez les règles de votre organisation. Aucune certification RGPD ou audit de sécurité complet n’est revendiqué.",
      ],
      [
        "Vos droits",
        "BureauClair ne détient aucune donnée vous concernant, hormis un éventuel email que vous enverriez à l’éditeur. Vous pouvez demander l’accès, la rectification ou l’effacement de ces échanges en écrivant à l’adresse de contact indiquée dans les mentions légales. En cas de désaccord, vous pouvez saisir la CNIL (https://www.cnil.fr).",
      ],
    ],
  },
  "/mentions-legales": {
    title: "Mentions légales",
    description:
      "Qui publie BureauClair, qui l’héberge et à qui appartiennent les contenus.",
    sections: [
      [
        "Hébergeur",
        "GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Site : https://github.com. Contact : https://support.github.com.",
      ],
      [
        "Statut du site",
        "BureauClair est un projet personnel non commercial, publié en version pilote. Il n’est pas un organisme de formation et ne délivre aucune certification. Les guides aident à réaliser une tâche ; ils ne remplacent pas le support informatique de votre organisation.",
      ],
      [
        "Propriété intellectuelle",
        "Les textes, guides, exercices et schémas sont créés pour BureauClair. Les fichiers d’exercice contiennent uniquement des données fictives. Toute reproduction substantielle demande l’accord de l’éditeur. Les bibliothèques logicielles utilisées restent sous leurs licences, consultables dans le dossier licenses du site.",
      ],
      [
        "Marques et captures Microsoft",
        "Microsoft, Windows, Word, Excel, PowerPoint et Outlook sont des marques du groupe Microsoft. Elles sont citées uniquement pour désigner les logiciels enseignés. BureauClair n’est ni affilié, ni sponsorisé, ni approuvé par Microsoft. Les captures d’écran des logiciels Microsoft fournies en PDF sont utilisées avec la permission de Microsoft (Used with permission from Microsoft).",
      ],
      [
        "Images et vidéos",
        "L’image d’accueil est une illustration générée par intelligence artificielle ; elle ne représente pas une personne réelle. Les vidéos proposées sont la propriété de leurs auteurs et restent hébergées par YouTube ; elles ne sont lues qu’après votre accord.",
      ],
      [
        "Données personnelles",
        "BureauClair ne collecte aucune donnée personnelle par formulaire ou compte. Le détail des traitements techniques figure sur la page Confidentialité. Pour toute question ou pour exercer vos droits, écrivez à l’éditeur. Vous pouvez aussi adresser une réclamation à la CNIL (https://www.cnil.fr).",
      ],
    ],
  },
  "/accessibilite": {
    title: "Simple à utiliser, de plusieurs façons.",
    description:
      "Une démarche d’accessibilité, sans prétendre à une conformité non auditée.",
    sections: [
      [
        "Des repères dans le code",
        "Navigation sémantique, lien d’évitement, titres hiérarchisés, libellés des champs, focus visible et retours d’action annoncés par les technologies d’assistance. Les cartes et contrôles sont de vrais liens et boutons.",
      ],
      [
        "Lire et se déplacer",
        "L’interface s’adapte aux petits écrans et à l’agrandissement du texte. Les animations respectent prefers-reduced-motion. Le contenu reste accessible sans animation et aucune information indispensable ne dépend uniquement de la couleur ou du son.",
      ],
      [
        "Audio et vidéo",
        "Les guides sont disponibles en texte. Le studio propose un texte éditable, sans garantir la précision d’une transcription automatique. La démonstration locale comporte des sous-titres et une alternative textuelle. Aucun son ne démarre automatiquement.",
      ],
      [
        "État des vérifications",
        "L’objectif est WCAG 2.2 AA. Les contrôles automatisés et parcours clavier réalisés sont consignés dans docs/RECETTE_V2.md. Un audit complet avec lecteurs d’écran et des tests avec des personnes concernées restent nécessaires.",
      ],
    ],
  },
  "/editorial": {
    title: "Des repères que l’on peut vérifier.",
    description:
      "Des contenus courts, leurs versions et leurs sources, avec des limites explicites.",
    sections: [
      [
        "Une tâche par guide",
        "Chaque guide indique un objectif, une version, une durée indicative, des étapes et un lien vers la documentation de référence. Les illustrations schématiques sont distinguées des captures authentiques.",
      ],
      [
        "État éditorial initial",
        "Les contenus ont été rédigés pour cette première version à partir des sources indiquées. La date correspond à la consultation des sources, pas à un test de chaque logiciel installé. Ils doivent être relus par un professionnel du secrétariat avant une diffusion large.",
      ],
      [
        "Mises à jour",
        "Les contenus Markdown et les listes de prompts sont versionnés dans le projet. Vérifier les procédures après une évolution majeure d’Office ou Windows et revoir régulièrement les liens, versions et conditions des outils. Aucun contenu sponsorisé n’est présent.",
      ],
      [
        "Une IA qui ne décide pas à votre place",
        "Les prompts aident à préparer une consigne ; ils ne garantissent pas les réponses d’une IA externe. Les transcriptions originales et les notes manuelles restent séparées. Aucun compte rendu génératif n’est proposé sans moteur validé.",
      ],
    ],
  },
  "/a-propos": {
    title: "Plus d’autonomie. Moins de complications.",
    description:
      "BureauClair accompagne les tâches du quotidien administratif, un petit pas à la fois.",
    sections: [
      [
        "Pour qui ?",
        "Secrétaires, assistantes, agents administratifs et toute personne souhaitant mieux comprendre ses outils de travail. Le site aide à résoudre une tâche ; il ne remplace pas le support informatique de votre organisation.",
      ],
      [
        "Un projet en première version",
        "BureauClair est le nom de travail du projet. La disponibilité de la marque et du domaine reste à vérifier. Les guides et prompts sont accessibles sans compte. Le module de transcription locale est expérimental, avec des limites d’appareil et de performance.",
      ],
      [
        "Contact et publication",
        "L’éditeur et son email sont indiqués sur cette page lorsque la configuration publique est renseignée. Cette version est préparée pour GitHub Pages. Aucun formulaire de BureauClair ne collecte vos coordonnées ; vos fichiers audio et textes de travail sont traités dans votre navigateur.",
      ],
    ],
  },
};
export default function Info() {
  const location = useLocation();
  const page = pages[location.pathname] || pages["/a-propos"];
  return (
    <>
      <PageHead
        eyebrow="BureauClair · En confiance"
        title={page.title}
        description={page.description}
      />
      <div className="wrap section info-layout">
        <aside className="panel">
          <h2>Nos engagements</h2>
          {Object.entries(pages).map(([path, value]) => (
            <Link
              aria-current={path === location.pathname ? "page" : undefined}
              key={path}
              to={path}
            >
              {path === "/confidentialite"
                ? "Confidentialité"
                : path === "/accessibilite"
                  ? "Accessibilité"
                  : path === "/editorial"
                    ? "Charte éditoriale"
                    : path === "/mentions-legales"
                      ? "Mentions légales"
                      : "À propos & contact"}
              <span className="sr-only"> : {value.title}</span>
            </Link>
          ))}
        </aside>
        <article className="prose">
          {location.pathname === "/mentions-legales" && (
            <section>
              <h2>Éditeur et directeur de la publication</h2>
              <p>
                {siteConfig.editor || "À renseigner avant publication"}, à titre
                personnel.
              </p>
              {siteConfig.email && (
                <p>
                  Contact :{" "}
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </p>
              )}
            </section>
          )}
          {location.pathname === "/a-propos" && siteConfig.email && (
            <section>
              <h2>Contacter l’éditeur</h2>
              <p>{siteConfig.editor}</p>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <p>
                Hébergement :{" "}
                {siteConfig.host || "À renseigner avant publication"}
              </p>
            </section>
          )}
          {page.sections.map(([title, text]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
          <p className="quiet">Dernière mise à jour : 23 décembre 2026.</p>
        </article>
      </div>
    </>
  );
}
