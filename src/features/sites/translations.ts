import { origin } from "@/shared/seo/metadata";

const languages = {
    de: {
        label: "Deutsch",
        domains: "Unterstützte Domains",
        install: "AniKehai installieren",
        setup: "Installiere AniKehai in dem Browser, in dem du Anime schaust. Öffne die Erweiterung, wähle „Link with Discord“ und bestätige die Verbindung mit deinem Discord-Konto.",
        issue: "Keine Aktivität auf Discord?",
        fix: "Starte die Wiedergabe und öffne „Now“. Wenn dort die richtige Folge steht, prüfe, ob „Hide Activity“ ausgeschaltet ist und Discord deine Aktivitäten anzeigen darf. Mit „Show Episode Title“ kannst du den Folgentitel ausblenden.",
    },
    it: {
        label: "Italiano",
        domains: "Domini supportati",
        install: "Installa AniKehai",
        setup: "Installa AniKehai nel browser con cui guardi gli anime. Apri l’estensione, seleziona «Link with Discord» e autorizza il collegamento al tuo account Discord.",
        issue: "L’attività non appare su Discord?",
        fix: "Avvia il video e controlla la scheda «Now». Se l’episodio è corretto, disattiva «Hide Activity» e verifica che Discord consenta di condividere le attività. Per evitare spoiler, disattiva «Show Episode Title».",
    },
    fr: {
        label: "Français",
        domains: "Domaines compatibles",
        install: "Installer AniKehai",
        setup: "Installez AniKehai dans le navigateur que vous utilisez pour regarder vos animés. Ouvrez l’extension, cliquez sur « Link with Discord » et autorisez la connexion à votre compte Discord.",
        issue: "Votre activité ne s’affiche pas sur Discord ?",
        fix: "Lancez la vidéo et vérifiez l’onglet « Now ». Si l’épisode est correct, désactivez « Hide Activity » et vérifiez que Discord autorise le partage de vos activités. Pour masquer le titre de l’épisode, désactivez « Show Episode Title ».",
    },
};

export const translations = [
    {
        slug: "aniworld",
        lang: "de",
        title: "AniWorld als Discord-Status anzeigen",
        description:
            "So zeigst du mit AniKehai und Discord Rich Presence die aktuelle Folge auf AniWorld an und prüfst, ob die richtige Staffel erkannt wird.",
        question: "Wie erkennt AniKehai die Folge auf AniWorld?",
        answer: "Wähle zuerst eine Staffel und dann eine Folge aus. Die Serienübersicht reicht nicht aus. Endet die Adresse auf /staffel-2/episode-3, erscheint Folge 3 der zweiten Staffel. Vergleiche nach einem Staffelwechsel die Adresse mit der Anzeige in „Now“.",
    },
    {
        slug: "animeunity",
        lang: "it",
        title: "Come mostrare AnimeUnity su Discord",
        description:
            "Configura Discord Rich Presence per AnimeUnity con AniKehai e controlla il numero dell’episodio direttamente nel browser.",
        question: "Perché il numero nell’indirizzo è diverso?",
        answer: "Apri un episodio e controlla il titolo della scheda del browser. Se contiene «Episodio 4», AniKehai mostra il quarto episodio. Il numero alla fine dell’indirizzo identifica il video e può essere diverso. Se il titolo non cambia, seleziona di nuovo l’episodio.",
    },
    {
        slug: "animesaturn",
        lang: "it",
        title: "Come mostrare AnimeSaturn su Discord",
        description:
            "Collega AnimeSaturn a Discord Rich Presence con AniKehai e verifica come vengono mostrati gli episodi speciali e i titoli in italiano.",
        question: "Come vengono visualizzati gli episodi speciali?",
        answer: "Apri la pagina di un episodio. Se l’indirizzo termina con ep-12-5, AniKehai mostra «Episode 12.5». Il trattino separa i decimali. L’estensione rimuove anche il suffisso (ITA) dal titolo della serie. Controlla la scheda «Now» prima di cambiare lettore.",
    },
    {
        slug: "voiranime",
        lang: "fr",
        title: "Comment afficher VoirAnime sur Discord",
        description:
            "Configurez Discord Rich Presence pour VoirAnime avec AniKehai et vérifiez le numéro de l’épisode partagé avec vos amis.",
        question: "Pourquoi le numéro de l’épisode change-t-il de format ?",
        answer: "Choisissez un chapitre dans la liste de VoirAnime et lancez la vidéo. AniKehai lit le chapitre sélectionné et supprime les zéros à gauche. Ainsi, le chapitre 003 apparaît sur Discord sous la forme « Episode 3 ». Si le numéro reste bloqué, vérifiez le chapitre sélectionné après la lecture automatique.",
    },
] as const;

export function translationFor(slug: string) {
    const guide = translations.find((entry) => entry.slug === slug);
    if (!guide) return;
    const path = `/${guide.lang}/sites/${slug}`;
    const english = `${origin}/sites/${slug}`;
    return {
        ...guide,
        ...languages[guide.lang],
        path,
        alternates: {
            en: english,
            [guide.lang]: origin + path,
            "x-default": english,
        },
    };
}
