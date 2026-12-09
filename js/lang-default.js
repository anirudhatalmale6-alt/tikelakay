/* Dec 2026 (Tikè Lakay USA): a visitor who arrives straight on an event / ticket link, with no language chosen
   yet, gets the language of where their phone is (same rule as the homepage): Kreyòl in Haiti, English in the
   USA, French in France, Spanish in DR/Chile, Portuguese in Brazil. A language already chosen is never changed. */
(function () {
  try {
    if (localStorage.getItem('tl_lang')) return;
    var c = localStorage.getItem('tl_country') || '';
    if (!c) {
      var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
      if (tz === 'America/Port-au-Prince') c = 'HT';
      else if (/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana|Kentucky|Juneau|Menominee|Nome|Sitka|Yakutat|North_Dakota|Adak|Metlakatla|Puerto_Rico)|^Pacific\/Honolulu$/.test(tz)) c = 'US';
      else if (/^America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Moncton)/.test(tz)) c = 'CA';
      else c = ({ 'Europe/Paris': 'FR', 'America/Martinique': 'FR', 'America/Guadeloupe': 'FR', 'America/Santo_Domingo': 'DO', 'America/Santiago': 'CL', 'America/Sao_Paulo': 'BR' })[tz]
        || ((navigator.language || '').split('-')[1] || '').toUpperCase();
    }
    var l = c === 'HT' ? 'ht' : ({ FR: 'fr', DO: 'es', CL: 'es', BR: 'pt' })[c] || (c ? 'en' : 'ht');
    localStorage.setItem('tl_lang', l);
  } catch (e) {}
})();
