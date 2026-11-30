// events.js
// Laddas före spelskriptet. Lägg till en ny händelse genom att lägga ett objekt sist i EVENTS.
//
// Tillgängligt från spelet:
//   S                   spelets tillstånd: S.money, S.cows, S.hens, S.roos, S.chicks, S.flock, S.day ...
//   pay(belopp)         drar pengar och bokför dem som utgift under "Händelser"
//   roll(p)             true med sannolikheten p (0 till 1)
//   eur(belopp, dec)    formaterar belopp, t.ex. eur(600, 0) ger "€600"
//   when(S.day).s.f     säsongsfaktor (vår 0,6, sommar 0,1, höst 0,6, vinter 1)
//   take('h'|'t', n)    tar bort n vuxna höns ('h') eller tuppar ('t')
//
// Alternativens run() ska göra alla ändringar själv och returnera { text, bad }.
//   text  resultatet som visas för spelaren och i loggen
//   bad   true om utgången var dålig (texten blir röd)

const EVENTS = [
  {
    id: 'exempel',            // unikt namn
    weight: 1,                // relativ sannolikhet, standard 1
    when: () => S.cows > 0,   // villkor för att händelsen får inträffa
    setup: () => ({           // valfritt: värden som slumpas en gång när händelsen startar
      cost: 500 + Math.round(Math.random() * 200),
    }),
    text: v => 'Händelsetext här.',
    options: [
      {
        label: v => `Betala (${eur(v.cost, 0)})`,
        cost: v => v.cost,    // valfritt: knappen blir inaktiv om man inte har råd
        run: v => {
          pay(v.cost);
          return { text: 'Det gick bra.' };
        },
      },
      {
        label: () => 'Gör ingenting (gratis)',
        run: () => {
          if (roll(0.5)) return { text: 'Det löste sig själv.' };
          S.cows--;           // t.ex. en ko dör
          return { text: 'Det gick dåligt.', bad: true };
        },
      },
    ],
  },
];
