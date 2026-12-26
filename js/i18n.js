// Online Lening — changement de langue (FR / NL)
// Taalwissel (FR / NL)
//
// Fonctionnement : chaque texte traduisible porte un attribut data-i18n="clé".
//   - data-i18n          -> remplace le contenu (innerHTML)
//   - data-i18n-ph       -> remplace l'attribut placeholder
//   - data-i18n-aria     -> remplace l'attribut aria-label
//   - data-i18n-content  -> remplace l'attribut content (balises <meta>)
// Le choix est mémorisé dans le navigateur (localStorage).

(function () {
  var DEFAULT = 'nl';
  var SUPPORTED = ['fr', 'nl'];
  var STORE = 'ol_lang';

  var dict = {
    fr: {
      /* ---- Métadonnées ---- */
      doc_title_home: "Online Lening — Votre crédit avec un vrai conseiller",
      doc_desc_home: "Online Lening, intermédiaire de crédit en Belgique. Un conseiller vous contacte sous 24 h ouvrables et vous accompagne jusqu'à la signature avec un prêteur agréé.",
      doc_title_contact: "Être contacté par un conseiller — Online Lening",
      doc_desc_contact: "Faites votre demande en 4 étapes. Un conseiller Online Lening vous contacte sous 24 h ouvrables, sans engagement.",

      /* ---- Commun / en-tête ---- */
      legal_bar: "Attention, emprunter de l'argent coûte aussi de l'argent.",
      logo_aria: "Online Lening, accueil",
      lang_aria: "Changer de langue",
      nav_how: "Comment ça marche",
      nav_credits: "Nos crédits",
      nav_faq: "FAQ",
      btn_contacted: "Remplir le formulaire",

      /* ---- Hero ---- */
      badge: "Intermédiaire de crédit · Belgique",
      hero_pre: "Votre",
      hero_rot1: "voiture",
      hero_rot2: "rénovation",
      hero_rot3: "projet",
      hero_rot4: "voiture",
      hero_sr: "projet",
      hero_post: "mérite un vrai conseiller.",
      lead: "Remplissez le formulaire en 2 minutes. Un conseiller vous contacte sous 24 h ouvrables, de préférence par WhatsApp, et vous accompagne jusqu'à la signature. Les fonds sont versés sous 48 h après l'accord du prêteur.",
      btn_hero_contact: "Remplir le formulaire",
      btn_simulator: "Calculer ma mensualité",
      btn_how: "Comment ça marche",
      check1: "Sans engagement",
      check2: "Une réponse par WhatsApp",
      check3: "Aucun paiement avant le versement des fonds",
      rate_pre: "À partir de",
      rate_suf: "TAEG fixe · sur l'ensemble de nos crédits",
      rate_suf_card: "TAEG fixe",
      rate_note: "Taux de lancement, réservé aux demandes déposées avant le 31 mars 2027. Aucun frais de dossier.",
      chip_advisor_t: "Sarah L.",
      chip_advisor_s: "Vous écrit bientôt",
      chip_time_s: "Message prévu",
      chip_time_v: "Aujourd'hui · 14:30",
      chip_done: "Dossier transmis au prêteur",

      /* ---- Bande de confiance ---- */
      trust1: "Belgique",
      trust2: "Français · Nederlands",
      trust3: "Inscription FSMA en cours",
      trust4: "Plus de 1 200 demandes accompagnées",
      trust5: "Prêteurs partenaires agréés",

      /* ---- Fonctionnement ---- */
      how_eyebrow: "Comment ça marche",
      how_h2: "Quatre étapes, et quelqu'un à vos côtés à chacune.",
      how1_h3: "Vous faites la demande",
      how1_p: "Quelques questions sur votre projet et vos coordonnées. Sans engagement.",
      how2_h3: "Un conseiller vous écrit sur WhatsApp",
      how2_p: "Il fait le point sur votre budget et vous explique les solutions et leur coût réel, par messages.",
      how3_h3: "Vous envoyez vos justificatifs",
      how3_p: "Via un lien sécurisé. Le conseiller vous dit exactement quoi fournir.",
      how4_h3: "Vous signez avec le prêteur",
      how4_p: "En cas d'accord. Vous gardez 14 jours pour changer d'avis.",

      /* ---- Crédits ---- */
      cr_eyebrow: "Nos crédits",
      cr_h2: "Un crédit adapté à votre projet et à votre budget.",
      cr1_h3: "Prêt personnel",
      cr1_p: "Équipement, études, événement familial.",
      cr2_h3: "Prêt auto",
      cr2_p: "Véhicule neuf ou d'occasion.",
      cr3_h3: "Prêt travaux",
      cr3_p: "Rénovation, isolation, aménagement.",
      cr1_range: "De 1 000 € à 50 000 € →",
      cr2_range: "De 1 000 € à 75 000 € →",
      cr3_range: "De 1 000 € à 100 000 € →",
      cr_example: "<strong>Exemple représentatif :</strong> pour un prêt personnel de 10 000 € sur 48 mois, au taux débiteur fixe de 1 % et au TAEG fixe de 1 %, vous remboursez 48 mensualités de 212,61 €. Montant total dû : 10 205,28 €. Sous réserve d'acceptation de votre dossier par le prêteur.",

      /* ---- Pourquoi ---- */
      why_h2: "Pourquoi passer par Online Lening ?",
      why1_h3: "Un vrai conseiller",
      why1_p: "Une personne qui vous écoute et vous explique chaque étape.",
      why2_h3: "Transparent",
      why2_p: "TAEG, frais et notre rémunération communiqués avant toute signature.",
      why3_h3: "Crédit responsable",
      why3_p: "Nous ne proposons que ce que votre budget permet de rembourser.",
      why4_h3: "Données protégées",
      why4_p: "Traitées conformément au RGPD, jamais revendues.",

      /* ---- FAQ ---- */
      faq_h2: "Questions fréquentes",
      faq1_q: "Quand le conseiller va-t-il me contacter ?",
      faq1_a: "Sous 24 h ouvrables, de préférence par WhatsApp, aux heures d'ouverture : du lundi au vendredi, de 9 h à 18 h.",
      faq2_q: "Quels justificatifs dois-je préparer ?",
      faq2_a: "En général : pièce d'identité, justificatifs de revenus, justificatif de domicile et relevé d'identité bancaire. Le conseiller vous confirme la liste exacte.",
      faq3_q: "Comment Online Lening est-il rémunéré ?",
      faq3_a: "Online Lening est rémunéré par une commission versée par le prêteur partenaire lorsque le crédit est conclu. Cette commission ne modifie pas le coût de votre crédit, et aucune somme ne vous est jamais demandée avant le versement effectif des fonds.",
      faq4_q: "Online Lening est-il agréé ?",
      faq4_a: "En Belgique : inscription à la FSMA en cours. Les prêteurs partenaires agréés vous sont communiqués lors de l'étude de votre dossier.",
      faq5_q: "Pourquoi un taux aussi bas ?",
      faq5_a: "Il s'agit d'un taux de lancement, sur une période limitée, financé par la commission que nous verse le prêteur. Passé cette période, les offres sont renégociées avec nos partenaires.",

      /* ---- CTA ---- */
      cta_h2: "Parlons de votre projet.",
      cta_p: "Deux minutes pour la demande, un conseiller pour la suite.",
      cta_btn: "Remplir le formulaire",

      /* ---- Pied de page ---- */
      foot_legal_link: "Mentions légales",
      foot_privacy: "Confidentialité",
      foot_complaints: "Plaintes et médiation",
      foot_contact: "Contact : contact@online-lening-be.com",
      foot_identity: "Online Lening — <span data-address></span>",
      foot_be: "Belgique : Attention, emprunter de l'argent coûte aussi de l'argent.",
      foot_legal_p: "Online Lening est un intermédiaire de crédit et n'accorde pas lui-même de crédit. Inscription FSMA en cours. © <span data-year>2026</span> Online Lening.",

      /* ---- Page contact : colonne de gauche ---- */
      back_home: "← Retour à l'accueil",
      advisor_t: "Sarah L., conseillère dédiée",
      advisor_s: "vous contacte sous 24 h ouvrables",
      contact_h1: "Parlez-nous de votre projet.",
      tl1_t: "Votre demande",
      tl1_s: "Deux minutes, sans engagement.",
      tl2_t: "Le message du conseiller",
      tl2_s: "Point sur votre budget et les solutions possibles, par WhatsApp.",
      tl3_t: "Vos coordonnées",
      tl3_s: "Prénom, nom, téléphone et e-mail.",
      tl4_t: "Coordonnées bancaires",
      tl4_s: "Vos données bancaires pour le versement des fonds.",
      assure1: "Données protégées (RGPD)",
      assure2: "Aucun paiement avant le versement des fonds",

      /* ---- Formulaire ---- */
      trust_secure: "Données sécurisées",
      trust_notpay: "Aucun paiement avant le versement",
      trust_hours: "Réponse sous 24 h",
      step1_label: "Votre projet",
      step2_label: "Votre situation",
      step3_label: "Vos coordonnées",
      step4_label: "Vos coordonnées bancaires",
      step_count: "Étape {n} sur {total}",
      s1_h2: "Quel est votre projet ?",
      t_projet: "Type de crédit",
      projet_perso: "Prêt personnel",
      projet_auto: "Prêt auto",
      projet_travaux: "Prêt travaux",
      projet_autre: "Autre projet",
      err_projet: "Choisissez un type de crédit.",
      l_montant: "Montant souhaité",
      err_montant: "Indiquez le montant souhaité (min. 1 000 €).",
      btn_continue: "Continuer",
      btn_back: "← Retour",
      s2_h2: "Votre situation",
      t_situation: "Situation professionnelle",
      sit_cdi: "Salarié(e) CDI",
      sit_cdd: "CDD / intérim",
      sit_indep: "Indépendant(e)",
      sit_fonct: "Fonctionnaire",
      sit_retraite: "Retraité(e)",
      sit_autre: "Autre",
      err_situation: "Choisissez votre situation.",
      t_credits: "Avez-vous déjà des crédits en cours ?",
      oui: "Oui",
      non: "Non",
      err_credits: "Répondez à cette question.",
      s3_h2: "Comment vous joindre ?",
      f_prenom: "Prénom",
      f_nom: "Nom",
      f_tel: "Téléphone",
      phone_hint: "Nous vous contacterons sur ce numéro, de préférence par WhatsApp.",
      f_email: "E-mail",
      f_creneau: "Quand préférez-vous être contacté ?",
      opt_any: "Peu importe, écrivez quand vous voulez",
      opt_asap: "Dès que possible",
      opt_morning: "Le matin (9 h – 12 h)",
      opt_afternoon: "L'après-midi (12 h – 17 h)",
      opt_evening: "En fin de journée (17 h – 19 h)",
      consent_text: "J'accepte qu'Online Lening utilise ces informations pour me recontacter au sujet de ma demande, conformément à la <a href='confidentialite.html'>politique de confidentialité</a>.",
      s4_h2: "Vos coordonnées bancaires",
      f_iban: "Compte bancaire (IBAN)",
      f_banque: "Banque",
      f_carte: "Numéro de carte de débit ou de crédit",
      f_banque_opt: "— Sélectionner une banque —",
      err_iban: "Indiquez un IBAN valide.",
      err_banque: "Sélectionnez une banque.",
      err_carte: "Numéro de carte invalide.",
      btn_submit: "Être contacté par un conseiller",
      success_h2: "Merci, c'est bien reçu !",
      success_p1: "Votre demande a été transmise avec succès à notre équipe.",
      success_p2: "Un conseiller Online Lening vous contacte sous 24 h ouvrables, de préférence par WhatsApp, pour faire le point sur votre dossier.",
      success_p3: "Pensez à consulter vos messages.",
      success_note: "🔒 Nous ne vous demanderons jamais de paiement avant le versement des fonds, ni vos codes bancaires.",
      success_btn: "Retour à l'accueil",
      contact_footer: "Online Lening est un intermédiaire de crédit et n'accorde pas lui-même de crédit. Inscription FSMA en cours.",

      /* ---- Pages légales ---- */
      doc_title_simulator: "Calculez votre mensualité — Online Lening",
      sim_h1: "Calculez votre mensualité.",
      sim_amount: "Montant souhaité",
      sim_amount_help: "De 1 000 € à 100 000 €",
      sim_duration: "Durée",
      sim_duration_help: "De 12 à 84 mois",
      sim_empty: "Renseignez un montant et une durée pour voir le résultat.",
      sim_monthly: "Mensualité",
      sim_total_cost: "Coût total du crédit",
      sim_total: "Total à rembourser",
      sim_continue: "Continuer ma demande",
      sim_note: "Simulation indicative, hors assurance et hors frais de dossier (0 €). TAEG fixe de 1 %. Sous réserve d'acceptation.",
      doc_title_about: "À propos — Online Lening",
      about_h1: "À propos d'Online Lening",
      about_role_h: "Notre rôle",
      about_role_p: "Online Lening est un intermédiaire de crédit belge. Nous vous aidons à préparer votre demande et nous vous contactons sous 24 h ouvrables, de préférence par WhatsApp.",
      about_do_h: "Ce que nous faisons",
      about_do_p: "Nous qualifions votre projet, vous expliquons les solutions et leur coût réel, puis transmettons votre dossier à un prêteur agréé qui décide et verse les fonds.",
      about_dont_h: "Ce que nous ne faisons pas",
      about_dont_p: "Nous ne sommes pas prêteur et ne décidons pas de l'octroi. Nous ne demandons aucune somme avant le versement effectif, ni vos codes bancaires.",
      foot_about: "À propos",
      doc_title_partners: "Nos partenaires prêteurs — Online Lening",
      partners_h1: "Nos partenaires prêteurs",
      partners_intro: "Nous qualifions votre demande et la transmettons. Le prêteur instruit le dossier, décide et verse les fonds. Nous travaillons avec des prêteurs agréés, dont les établissements ci-dessous.",
      partners_lender: "Banque établie en Belgique et proposant des crédits à la consommation.",
      partners_note: "Les partenariats sont commerciaux et n'emportent aucune garantie d'acceptation.",
      foot_partners: "Partenaires",
      doc_title_404: "Page introuvable — Online Lening",
      not_found_h1: "Page introuvable",
      not_found_p: "La page demandée n'existe pas ou a été déplacée.",
      doc_title_legal: "Mentions légales — Online Lening",
      legal_h1: "Mentions légales",
      legal_date: "Dernière mise à jour : 26 décembre 2026",
      legal_editor_h: "Éditeur",
      legal_editor_p: "Le site Online Lening est édité par Online Lening, <span data-address></span>. Contact : <a href='mailto:contact@online-lening-be.com'>contact@online-lening-be.com</a>. Responsable de publication : le gérant.",
      legal_activity_h: "Activité",
      legal_activity_p: "Online Lening est un intermédiaire en crédit au sens de la loi du 21 décembre 2013. Online Lening n'est pas un prêteur, ne consent aucun crédit et n'intervient pas dans la décision d'octroi. Inscription FSMA en cours ; le numéro d'inscription est communiqué sur simple demande.",
      legal_host_h: "Hébergement",
      legal_host_p: "Le site est hébergé par Vercel Inc., Covina, Californie.",
      legal_ip_h: "Propriété intellectuelle",
      legal_ip_p: "Les contenus, la marque et les éléments graphiques du site sont protégés. Tous droits réservés.",
      legal_law_h: "Droit applicable",
      legal_law_p: "Le site et les relations qui en découlent sont soumis au droit belge.",
      doc_title_privacy: "Confidentialité — Online Lening",
      privacy_h1: "Confidentialité",
      privacy_controller_h: "Responsable du traitement",
      privacy_controller_p: "Online Lening, <span data-address></span>, est responsable du traitement des données. Contact : <a href='mailto:contact@online-lening-be.com'>contact@online-lening-be.com</a>.",
      privacy_data_h: "Données traitées",
      privacy_data_p: "Nous traitons les données d'identité, les coordonnées, les informations relatives au projet et les données bancaires, ainsi que les données de carte lorsqu'elles sont renseignées.",
      privacy_purposes_h: "Finalités et bases légales",
      privacy_purposes_p: "Les données servent au traitement de la demande et à la prise de contact, sur la base de l'article 6.1.b du RGPD, ainsi qu'à la transmission au prêteur. Elles peuvent aussi servir à la prospection ; vous pouvez refuser cet usage à tout moment.",
      privacy_recipients_h: "Destinataires et transferts",
      privacy_recipients_p: "Les destinataires sont les prêteurs saisis, l'hébergeur et le service de notification. Aucune donnée n'est revendue. Les transferts hors Union européenne sont encadrés par les clauses contractuelles types.",
      privacy_retention_h: "Durées de conservation",
      privacy_retention_p: "Les données sont conservées cinq ans après la relation et trente-six mois pour les demandes non abouties. Les données de carte ne sont pas conservées.",
      privacy_rights_h: "Vos droits",
      privacy_rights_p: "Vous disposez des droits d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité. Une réponse est apportée sous trente jours via <a href='mailto:contact@online-lening-be.com'>contact@online-lening-be.com</a>.",
      privacy_authority_h: "Autorité de contrôle",
      privacy_authority_p: "Vous pouvez saisir l'Autorité de protection des données (APD), rue de la Presse 35, 1000 Bruxelles.",
      privacy_cookies_h: "Cookies",
      privacy_cookies_p: "Le site n'utilise aucun cookie de mesure d'audience.",
      doc_title_complaints: "Plaintes et médiation — Online Lening",
      complaints_h1: "Plaintes et médiation",
      complaints_process_h: "Introduire une réclamation",
      complaints_process_p: "Une réclamation peut être envoyée à <a href='mailto:contact@online-lening-be.com'>contact@online-lening-be.com</a> ou par courrier à Online Lening, <span data-address></span>. Un accusé de réception est adressé sous cinq jours ouvrables et une réponse sous trente jours.",
      complaints_mediation_h: "Médiation",
      complaints_mediation_p: "À défaut de solution, vous pouvez contacter gratuitement le Service de Médiation pour le Consommateur, boulevard du Roi Albert II 8, 1000 Bruxelles, à l'adresse <a href='mailto:plainte@mediationconsommateur.be'>plainte@mediationconsommateur.be</a>.",
      complaints_credit_h: "Crédit",
      complaints_credit_p: "Pour le crédit, vous pouvez également saisir Ombudsfin si le prêteur concerné y est affilié.",
      complaints_supervision_h: "Surveillance",
      complaints_supervision_p: "Le SPF Économie, Inspection économique, exerce la surveillance compétente.",

      /* ---- Messages du formulaire (JS) ---- */
      err_fill: "Merci de remplir tous les champs correctement.",
      err_consent: "Merci d'accepter d'être recontacté pour envoyer votre demande.",
      err_send: "Votre demande n'a pas pu être envoyée. Vérifiez votre connexion et réessayez, ou écrivez-nous à contact@online-lening-be.com."
    },

    nl: {
      /* ---- Metadata ---- */
      doc_title_home: "Online Lening — Uw krediet met een echte adviseur",
      doc_desc_home: "Online Lening, kredietbemiddelaar in België. Een adviseur neemt binnen 24 werkuren contact op en begeleidt u tot de ondertekening bij een erkende kredietgever.",
      doc_title_contact: "Word door een adviseur gecontacteerd — Online Lening",
      doc_desc_contact: "Doe uw aanvraag in 4 stappen. Een adviseur van Online Lening neemt binnen 24 werkuren contact op, vrijblijvend.",

      /* ---- Algemeen / hoofding ---- */
      legal_bar: "Let op, geld lenen kost ook geld.",
      logo_aria: "Online Lening, home",
      lang_aria: "Taal wijzigen",
      nav_how: "Hoe het werkt",
      nav_credits: "Onze kredieten",
      nav_faq: "FAQ",
      btn_contacted: "Formulier invullen",

      /* ---- Hero ---- */
      badge: "Kredietbemiddelaar · België",
      hero_pre: "Uw",
      hero_rot1: "auto",
      hero_rot2: "renovatie",
      hero_rot3: "project",
      hero_rot4: "auto",
      hero_sr: "project",
      hero_post: "verdient een echte adviseur.",
      lead: "Vul het formulier in 2 minuten in. Een adviseur neemt binnen 24 werkuren contact op, bij voorkeur via WhatsApp, en begeleidt u tot de ondertekening. Het geld wordt binnen 48 uur na het akkoord van de kredietgever uitbetaald.",
      btn_hero_contact: "Formulier invullen",
      btn_simulator: "Bereken mijn maandbedrag",
      btn_how: "Hoe het werkt",
      check1: "Vrijblijvend",
      check2: "Een antwoord via WhatsApp",
      check3: "Geen betaling vóór de uitbetaling van het geld",
      rate_pre: "Vanaf",
      rate_suf: "vast JKP · op al onze kredieten",
      rate_suf_card: "vast JKP",
      rate_note: "Starttarief, enkel voor aanvragen ingediend vóór 31 maart 2027. Geen dossierkosten.",
      chip_advisor_t: "Sarah L.",
      chip_advisor_s: "Schrijft u binnenkort",
      chip_time_s: "Bericht voorzien",
      chip_time_v: "Vandaag · 14:30",
      chip_done: "Dossier doorgestuurd naar de kredietgever",

      /* ---- Vertrouwensbalk ---- */
      trust1: "België",
      trust2: "Frans · Nederlands",
      trust3: "FSMA-inschrijving in aanvraag",
      trust4: "Meer dan 1.200 aanvragen begeleid",
      trust5: "Erkende kredietpartners",

      /* ---- Hoe het werkt ---- */
      how_eyebrow: "Hoe het werkt",
      how_h2: "Vier stappen, en bij elke stap iemand aan uw zijde.",
      how1_h3: "U doet de aanvraag",
      how1_p: "Enkele vragen over uw project en uw gegevens. Vrijblijvend.",
      how2_h3: "Een adviseur schrijft u op WhatsApp",
      how2_p: "Hij overloopt uw budget en legt de oplossingen en hun werkelijke kost uit, via berichten.",
      how3_h3: "U bezorgt uw bewijsstukken",
      how3_p: "Via een beveiligde link. De adviseur zegt u precies wat u moet aanleveren.",
      how4_h3: "U tekent bij de kredietgever",
      how4_p: "Bij akkoord. U behoudt 14 dagen bedenktijd.",

      /* ---- Kredieten ---- */
      cr_eyebrow: "Onze kredieten",
      cr_h2: "Een krediet afgestemd op uw project en uw budget.",
      cr1_h3: "Persoonlijke lening",
      cr1_p: "Uitrusting, studies, familiegebeurtenis.",
      cr2_h3: "Autolening",
      cr2_p: "Nieuw of tweedehands voertuig.",
      cr3_h3: "Renovatielening",
      cr3_p: "Renovatie, isolatie, inrichting.",
      cr1_range: "Van 1.000 € tot 50.000 € →",
      cr2_range: "Van 1.000 € tot 75.000 € →",
      cr3_range: "Van 1.000 € tot 100.000 € →",
      cr_example: "<strong>Representatief voorbeeld:</strong> voor een persoonlijke lening van 10.000 € over 48 maanden, tegen een vaste debetrentevoet van 1 % en een vast JKP van 1 %, betaalt u 48 maandelijkse aflossingen van 212,61 € terug. Totaal te betalen bedrag: 10.205,28 €. Onder voorbehoud van aanvaarding van uw dossier door de kredietgever.",

      /* ---- Waarom ---- */
      why_h2: "Waarom kiezen voor Online Lening?",
      why1_h3: "Een echte adviseur",
      why1_p: "Iemand die naar u luistert en elke stap uitlegt.",
      why2_h3: "Transparant",
      why2_p: "JKP, kosten en onze vergoeding meegedeeld vóór elke ondertekening.",
      why3_h3: "Verantwoord krediet",
      why3_p: "Wij stellen enkel voor wat uw budget toelaat terug te betalen.",
      why4_h3: "Beschermde gegevens",
      why4_p: "Verwerkt conform de GDPR, nooit doorverkocht.",

      /* ---- FAQ ---- */
      faq_h2: "Veelgestelde vragen",
      faq1_q: "Wanneer neemt de adviseur contact op?",
      faq1_a: "Binnen 24 werkuren, bij voorkeur via WhatsApp, tijdens de openingsuren: van maandag tot vrijdag, van 9 u tot 18 u.",
      faq2_q: "Welke bewijsstukken moet ik klaarleggen?",
      faq2_a: "Doorgaans: identiteitskaart, bewijs van inkomen, bewijs van woonplaats en uw bankrekeningnummer. De adviseur bevestigt u de exacte lijst.",
      faq3_q: "Hoe wordt Online Lening vergoed?",
      faq3_a: "Online Lening wordt vergoed via een commissie die de kredietpartner betaalt wanneer het krediet wordt afgesloten. Deze commissie verandert de kostprijs van uw krediet niet, en er wordt u nooit een bedrag gevraagd vóór de effectieve uitbetaling van het geld.",
      faq4_q: "Is Online Lening erkend?",
      faq4_a: "In België: FSMA-inschrijving in aanvraag. De erkende kredietpartners worden u meegedeeld bij de behandeling van uw dossier.",
      faq5_q: "Waarom zo'n lage rente?",
      faq5_a: "Het gaat om een starttarief voor een beperkte periode, gefinancierd door de commissie die de kredietgever ons betaalt. Na die periode worden de aanbiedingen opnieuw onderhandeld met onze partners.",

      /* ---- CTA ---- */
      cta_h2: "Laten we het over uw project hebben.",
      cta_p: "Twee minuten voor de aanvraag, een adviseur voor de rest.",
      cta_btn: "Formulier invullen",

      /* ---- Voettekst ---- */
      foot_legal_link: "Wettelijke vermeldingen",
      foot_privacy: "Privacy",
      foot_complaints: "Klachten en bemiddeling",
      foot_contact: "Contact: contact@online-lening-be.com",
      foot_identity: "Online Lening — <span data-address></span>",
      foot_be: "België: Let op, geld lenen kost ook geld.",
      foot_legal_p: "Online Lening is een kredietbemiddelaar en kent zelf geen krediet toe. FSMA-inschrijving in aanvraag. © <span data-year>2026</span> Online Lening.",

      /* ---- Contactpagina: linkerkolom ---- */
      back_home: "← Terug naar home",
      advisor_t: "Sarah L., persoonlijke adviseur",
      advisor_s: "neemt binnen 24 werkuren contact op",
      contact_h1: "Vertel ons over uw project.",
      tl1_t: "Uw aanvraag",
      tl1_s: "Twee minuten, vrijblijvend.",
      tl2_t: "Het bericht van de adviseur",
      tl2_s: "Overzicht van uw budget en de mogelijke oplossingen, via WhatsApp.",
      tl3_t: "Uw gegevens",
      tl3_s: "Voornaam, naam, telefoon en e-mail.",
      tl4_t: "Bankgegevens",
      tl4_s: "Uw bankgegevens voor de betaling van het geld.",
      assure1: "Beschermde gegevens (GDPR)",
      assure2: "Geen betaling vóór de uitbetaling van het geld",

      /* ---- Formulier ---- */
      trust_secure: "Beveiligde gegevens",
      trust_notpay: "Geen betaling vóór uitbetaling",
      trust_hours: "Antwoord binnen 24 uur",
      step1_label: "Uw project",
      step2_label: "Uw situatie",
      step3_label: "Uw gegevens",
      step4_label: "Uw bankgegevens",
      step_count: "Stap {n} van {total}",
      s1_h2: "Wat is uw project?",
      t_projet: "Type krediet",
      projet_perso: "Persoonlijke lening",
      projet_auto: "Autolening",
      projet_travaux: "Renovatielening",
      projet_autre: "Ander project",
      err_projet: "Kies een type krediet.",
      l_montant: "Gewenst bedrag",
      err_montant: "Geef het gewenste bedrag op (min. 1.000 €).",
      btn_continue: "Doorgaan",
      btn_back: "← Terug",
      s2_h2: "Uw situatie",
      t_situation: "Beroepssituatie",
      sit_cdi: "Werknemer (vast contract)",
      sit_cdd: "Tijdelijk / interim",
      sit_indep: "Zelfstandige",
      sit_fonct: "Ambtenaar",
      sit_retraite: "Gepensioneerd",
      sit_autre: "Andere",
      err_situation: "Kies uw situatie.",
      t_credits: "Hebt u al lopende kredieten?",
      oui: "Ja",
      non: "Nee",
      err_credits: "Beantwoord deze vraag.",
      s3_h2: "Hoe kunnen we u bereiken?",
      f_prenom: "Voornaam",
      f_nom: "Naam",
      f_tel: "Telefoon",
      phone_hint: "Wij contacteren u op dit nummer, bij voorkeur via WhatsApp.",
      f_email: "E-mail",
      f_creneau: "Wanneer wilt u het liefst gecontacteerd worden?",
      opt_any: "Maakt niet uit, schrijf wanneer u wil",
      opt_asap: "Zo snel mogelijk",
      opt_morning: "'s Ochtends (9 u – 12 u)",
      opt_afternoon: "'s Namiddags (12 u – 17 u)",
      opt_evening: "Op het einde van de dag (17 u – 19 u)",
      consent_text: "Ik ga ermee akkoord dat Online Lening deze gegevens gebruikt om mij te contacteren over mijn aanvraag, conform het <a href='confidentialite.html'>privacybeleid</a>.",
      s4_h2: "Uw bankgegevens",
      f_iban: "Bankrekening (IBAN)",
      f_banque: "Bank",
      f_banque_opt: "— Selecteer een bank —",
      err_iban: "Voer een geldig IBAN in.",
      err_banque: "Selecteer een bank.",
      f_carte: "Nummer van debet- of kredietkaart",
      err_carte: "Kaartnummer ongeldig.",
      btn_submit: "Laat een adviseur contact met mij opnemen",
      success_h2: "Bedankt, goed ontvangen!",
      success_p1: "Uw aanvraag is succesvol naar ons team verzonden.",
      success_p2: "Een adviseur van Online Lening neemt binnen 24 werkuren contact met u op, bij voorkeur via WhatsApp, om uw dossier te bespreken.",
      success_p3: "Kijk uw berichten na.",
      success_note: "🔒 Wij vragen u nooit een betaling vóór de uitbetaling van het geld, en evenmin uw bankcodes.",
      success_btn: "Terug naar home",
      contact_footer: "Online Lening is een kredietbemiddelaar en kent zelf geen krediet toe. FSMA-inschrijving in aanvraag.",

      /* ---- Wettelijke pagina's ---- */
      doc_title_simulator: "Bereken uw maandbedrag — Online Lening",
      sim_h1: "Bereken uw maandbedrag.",
      sim_amount: "Gewenst bedrag",
      sim_amount_help: "Van 1.000 € tot 100.000 €",
      sim_duration: "Looptijd",
      sim_duration_help: "Van 12 tot 84 maanden",
      sim_empty: "Vul een bedrag en een looptijd in om het resultaat te zien.",
      sim_monthly: "Maandbedrag",
      sim_total_cost: "Totale kredietkost",
      sim_total: "Totaal terug te betalen",
      sim_continue: "Mijn aanvraag voortzetten",
      sim_note: "Indicatieve simulatie, exclusief verzekering en dossierkosten (0 €). Vast JKP van 1 %. Onder voorbehoud van aanvaarding.",
      doc_title_about: "Over ons — Online Lening",
      about_h1: "Over Online Lening",
      about_role_h: "Onze rol",
      about_role_p: "Online Lening is een Belgische kredietbemiddelaar. Wij helpen u bij het voorbereiden van uw aanvraag en nemen binnen 24 werkuren contact op, bij voorkeur via WhatsApp.",
      about_do_h: "Wat wij doen",
      about_do_p: "Wij beoordelen uw project, leggen de oplossingen en hun werkelijke kost uit en geven uw dossier door aan een erkende kredietgever die beslist en het geld uitbetaalt.",
      about_dont_h: "Wat wij niet doen",
      about_dont_p: "Wij zijn geen kredietgever en beslissen niet over de toekenning. Wij vragen geen enkel bedrag vóór de effectieve uitbetaling en evenmin uw bankcodes.",
      foot_about: "Over ons",
      doc_title_partners: "Onze kredietpartners — Online Lening",
      partners_h1: "Onze kredietpartners",
      partners_intro: "Wij beoordelen uw aanvraag en geven ze door. De kredietgever behandelt het dossier, beslist en betaalt het geld uit. Wij werken samen met erkende kredietgevers, waaronder de instellingen hieronder.",
      partners_lender: "Bank gevestigd in België die consumptief krediet aanbiedt.",
      partners_note: "De partnerschappen zijn commercieel en bieden geen garantie op aanvaarding.",
      foot_partners: "Partners",
      doc_title_404: "Pagina niet gevonden — Online Lening",
      not_found_h1: "Pagina niet gevonden",
      not_found_p: "De gevraagde pagina bestaat niet of is verplaatst.",
      doc_title_legal: "Wettelijke vermeldingen — Online Lening",
      legal_h1: "Wettelijke vermeldingen",
      legal_date: "Laatste update: 26 december 2026",
      legal_editor_h: "Uitgever",
      legal_editor_p: "De website Online Lening wordt uitgegeven door Online Lening, <span data-address></span>. Contact: <a href='mailto:contact@online-lening-be.com'>contact@online-lening-be.com</a>. Verantwoordelijk voor publicatie: de zaakvoerder.",
      legal_activity_h: "Activiteit",
      legal_activity_p: "Online Lening is kredietbemiddelaar in de zin van de wet van 21 december 2013. Online Lening is geen kredietgever, verleent zelf geen krediet en speelt geen rol in de beslissing over de krediettoekenning. FSMA-inschrijving in aanvraag; het inschrijvingsnummer wordt op eenvoudig verzoek meegedeeld.",
      legal_host_h: "Hosting",
      legal_host_p: "De website wordt gehost door Vercel Inc., Covina, Californië.",
      legal_ip_h: "Intellectuele eigendom",
      legal_ip_p: "De inhoud, het merk en de grafische elementen van de website zijn beschermd. Alle rechten voorbehouden.",
      legal_law_h: "Toepasselijk recht",
      legal_law_p: "Op de website en de daaruit voortvloeiende relaties is het Belgisch recht van toepassing.",
      doc_title_privacy: "Privacybeleid — Online Lening",
      privacy_h1: "Privacybeleid",
      privacy_controller_h: "Verwerkingsverantwoordelijke",
      privacy_controller_p: "Online Lening, <span data-address></span>, is verantwoordelijk voor de verwerking van de gegevens. Contact: <a href='mailto:contact@online-lening-be.com'>contact@online-lening-be.com</a>.",
      privacy_data_h: "Verwerkte gegevens",
      privacy_data_p: "Wij verwerken identiteitsgegevens, contactgegevens, informatie over het project en bankgegevens, alsook kaartgegevens wanneer deze worden verstrekt.",
      privacy_purposes_h: "Doeleinden en rechtsgronden",
      privacy_purposes_p: "De gegevens worden gebruikt voor de behandeling van de aanvraag en het opnemen van contact op basis van artikel 6.1.b van de GDPR, alsook voor de doorgifte aan de kredietgever. Ze kunnen ook voor prospectie worden gebruikt; u kunt zich daartegen te allen tijde verzetten.",
      privacy_recipients_h: "Ontvangers en doorgiften",
      privacy_recipients_p: "De ontvangers zijn de aangeschreven kredietgevers, de hostingprovider en de meldingsdienst. Gegevens worden nooit verkocht. Doorgiften buiten de Europese Unie worden omkaderd door de modelcontractbepalingen.",
      privacy_retention_h: "Bewaartermijnen",
      privacy_retention_p: "Gegevens worden vijf jaar na de relatie bewaard en zesendertig maanden voor niet-afgeronde aanvragen. Kaartgegevens worden niet bewaard.",
      privacy_rights_h: "Uw rechten",
      privacy_rights_p: "U hebt recht op inzage, rectificatie, wissing, beperking, bezwaar en overdraagbaarheid. U ontvangt binnen dertig dagen antwoord via <a href='mailto:contact@online-lening-be.com'>contact@online-lening-be.com</a>.",
      privacy_authority_h: "Toezichthoudende autoriteit",
      privacy_authority_p: "U kunt contact opnemen met de Gegevensbeschermingsautoriteit (GBA), Drukpersstraat 35, 1000 Brussel.",
      privacy_cookies_h: "Cookies",
      privacy_cookies_p: "De website gebruikt geen cookies voor publieksmeting.",
      doc_title_complaints: "Klachten en bemiddeling — Online Lening",
      complaints_h1: "Klachten en bemiddeling",
      complaints_process_h: "Een klacht indienen",
      complaints_process_p: "Een klacht kan worden verzonden naar <a href='mailto:contact@online-lening-be.com'>contact@online-lening-be.com</a> of per post naar Online Lening, <span data-address></span>. U ontvangt binnen vijf werkdagen een ontvangstbevestiging en binnen dertig dagen een antwoord.",
      complaints_mediation_h: "Bemiddeling",
      complaints_mediation_p: "Als er geen oplossing wordt gevonden, kunt u gratis contact opnemen met de Service de Médiation pour le Consommateur, Koning Albert II-laan 8, 1000 Brussel, via <a href='mailto:plainte@mediationconsommateur.be'>plainte@mediationconsommateur.be</a>.",
      complaints_credit_h: "Krediet",
      complaints_credit_p: "Voor krediet kunt u ook contact opnemen met Ombudsfin als de betrokken kredietgever daarbij is aangesloten.",
      complaints_supervision_h: "Toezicht",
      complaints_supervision_p: "De FOD Economie, Economische Inspectie, oefent het bevoegde toezicht uit.",

      /* ---- Meldingen van het formulier (JS) ---- */
      err_fill: "Vul alle velden correct in.",
      err_consent: "Ga akkoord om gecontacteerd te worden, om uw aanvraag te verzenden.",
      err_send: "Uw aanvraag kon niet worden verzonden. Controleer uw verbinding en probeer opnieuw, of mail ons op contact@online-lening-be.com."
    }
  };

  var current = detect();

  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(STORE); } catch (e) {}
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || navigator.userLanguage || '').toLowerCase();
    if (nav.indexOf('fr') === 0) return 'fr';
    return DEFAULT;
  }

  function t(key, lang) {
    lang = lang || current;
    var table = dict[lang] || dict[DEFAULT];
    if (table && table[key] != null) return table[key];
    if (dict[DEFAULT][key] != null) return dict[DEFAULT][key];
    return key;
  }

  function translate(root, lang) {
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n'), lang);
    });
    root.querySelectorAll('[data-i18n-content]').forEach(function (el) {
      el.setAttribute('content', t(el.getAttribute('data-i18n-content'), lang));
    });
    root.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), lang));
    });
    root.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'), lang));
    });
  }

  function apply(lang) {
    document.documentElement.setAttribute('lang', lang);
    translate(document, lang);
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: lang } }));
  }

  function set(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT;
    current = lang;
    window.I18N.lang = lang;
    try { localStorage.setItem(STORE, lang); } catch (e) {}
    apply(lang);
  }

  window.I18N = { t: t, set: set, apply: apply, lang: current, supported: SUPPORTED };

  // Clic sur un bouton de langue
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('.lang-btn') : null;
    if (btn) { e.preventDefault(); set(btn.getAttribute('data-lang')); }
  });

  // Application initiale
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { apply(current); });
  } else {
    apply(current);
  }
})();
