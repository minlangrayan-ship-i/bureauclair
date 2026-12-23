import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Mic, Play } from "lucide-react";
import { guides } from "./lib/content";
import { asset } from "./lib/asset";
import { Symbol } from "./components/ui";
// Les demandes les plus fréquentes au secrétariat : un clic, un guide.
const frequent = [
  ["publipostage-convocations", "Envoyer des convocations personnalisées"],
  ["absence-outlook", "Programmer mon message d’absence"],
  ["planifier-reunion-outlook", "Trouver un créneau de réunion"],
  ["echeances-excel", "Repérer les échéances proches"],
  ["signer-pdf", "Remplir et signer un PDF"],
  ["courrier-relance", "Relancer une facture impayée"],
  ["filtrer-excel", "Filtrer un tableau sans rien perdre"],
  ["ordre-du-jour-convocation", "Préparer l’ordre du jour"],
] as const;
export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="home-v2">
      <section className="home-intro home-intro-solo wrap">
        <div
          className="hero-main"
          style={{ backgroundImage: `url(${asset("assets/hero-v2.webp")})` }}
        >
          <div className="intro-copy">
            <h1>
              Que voulez-vous faire
              <br />
              <em>aujourd’hui ?</em>
            </h1>
            <p>
              Écrivez votre tâche avec vos mots. Vous obtenez des étapes
              courtes, avec l’endroit où cliquer et ce qu’il faut vérifier.
            </p>
            <form
              className="search-form hero-search"
              onSubmit={(e) => {
                e.preventDefault();
                const q = String(new FormData(e.currentTarget).get("q") || "");
                navigate("/recherche?" + new URLSearchParams({ q }));
              }}
            >
              <label className="sr-only" htmlFor="home-q">
                Que voulez-vous faire ?
              </label>
              <input
                id="home-q"
                type="search"
                name="q"
                placeholder="Ex. : message d’absence, publipostage, figer une ligne…"
              />
              <button className="button primary">
                Rechercher <ArrowRight size={16} />
              </button>
            </form>
          </div>
          <div className="software-floats" aria-hidden="true">
            <span>
              <Symbol category="Outlook" size={18} tile /> Outlook
            </span>
            <span>
              <Symbol category="Word" size={18} tile /> Word
            </span>
            <span>
              <Symbol category="Excel" size={18} tile /> Excel
            </span>
          </div>
          <img
            className="mobile-hero-photo"
            src={asset("assets/hero-v2.webp")}
            alt="Illustration générée : une professionnelle administrative à son bureau"
            width="1200"
            height="600"
          />
          <span className="ai-image-label">Image générée par IA</span>
        </div>
      </section>
          <section className="wrap home-section">
            <h2 className="frequent-title">Les demandes les plus fréquentes</h2>
            <div className="frequent-tasks">
            {frequent.map(([slug, title]) => {
              const g = guides.find((x) => x.slug === slug)!;
              return (
                <Link key={slug} to={"/guides/" + slug}>
                  <Symbol category={g.category} size={20} tile />
                  <div>
                    <strong>{title}</strong>
                    <span>
                      {g.category} · {g.minutes} min
                    </span>
                  </div>
                  <ArrowRight size={17} />
                </Link>
              );
            })}
            </div>
          </section>
      <section className="wrap home-section">
        <div className="section-head">
          <div>
            <h2>Ou choisissez votre logiciel</h2>
            <p>Tous les guides sont gratuits, sans compte.</p>
          </div>
          <Link className="text-link" to="/guides">
            Tous les guides <ArrowRight size={16} />
          </Link>
        </div>
        <div className="app-grid">
          {[
            ["Outlook", "Mails, agenda, absences", "/guides?categorie=Outlook"],
            ["Word", "Courriers, modèles, publipostage", "/guides?categorie=Word"],
            ["Excel", "Tableaux, filtres, échéances", "/guides?categorie=Excel"],
            ["Windows 11", "Fichiers, captures, sauvegarde", "/guides?categorie=Windows+11"],
            ["PDF", "Exporter, modifier, signer", "/guides?categorie=PDF"],
          ].map(([title, text, to]) => (
            <Link
              className={"app-card app-" + title.split(" ")[0].toLowerCase()}
              to={to}
              key={title}
            >
              <Symbol category={title} size={26} tile />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <ArrowRight size={17} />
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap home-section home-duo">
        <Link className="panel duo-card" to="/studio">
          <Mic size={26} />
          <div>
            <h2>Transcrire une réunion</h2>
            <p>
              L’enregistrement est transcrit sur votre ordinateur. Rien n’est
              envoyé ni conservé : quand vous fermez la page, tout disparaît.
            </p>
          </div>
          <ArrowRight size={18} />
        </Link>
        <Link className="panel duo-card" to="/videos">
          <Play size={26} />
          <div>
            <h2>Voir en vidéo courte</h2>
            <p>
              Des vidéos de quelques minutes, chargées seulement si vous
              l’acceptez.
            </p>
          </div>
          <ArrowRight size={18} />
        </Link>
      </section>
      <p className="wrap art-credit">
        Illustration d’accueil générée pour BureauClair. Pictogrammes originaux
        ; aucun partenariat Microsoft.
      </p>
    </div>
  );
}
