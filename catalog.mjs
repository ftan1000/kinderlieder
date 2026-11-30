const hoffmann = 'August Heinrich Hoffmann von Fallersleben'

export const themes = {
  weihnachten: { title: 'Weihnachtslieder', icon: '❄', color: 'berry', description: 'Für Advent und Heiligabend.' },
  tiere: { title: 'Tierlieder', icon: '♫', color: 'green', description: 'Von Vögeln, Bienen und anderen Tieren.' },
  fruehling: { title: 'Frühlingslieder', icon: '✿', color: 'yellow', description: 'Wenn es draußen wieder blüht und zwitschert.' },
  abend: { title: 'Abendlieder', icon: '☾', color: 'lilac', description: 'Für einen ruhigen Ausklang des Tages.' },
  natur: { title: 'Natur', icon: '✧', color: 'green', description: 'Lieder über Wald, Wiesen und Jahreszeiten.' },
  winter: { title: 'Winter', icon: '❅', color: 'lilac', description: 'Lieder über Schnee und die kalte Jahreszeit.' },
  voegel: { title: 'Vögel', icon: '♪', color: 'yellow', description: 'Lieder, in denen Vögel vorkommen.' },
  raetsel: { title: 'Rätsel', icon: '?', color: 'berry', description: 'Lieder zum Mitsingen und Mitraten.' },
}

export const collections = ['weihnachten', 'tiere', 'fruehling', 'abend']
export const featured = 'leise-rieselt-der-schnee'

export const songs = [
  {
    slug: 'alle-voegel-sind-schon-da',
    title: 'Alle Vögel sind schon da',
    aliases: ['Frühlingslied', 'Alle Vöglein sind schon da'],
    author: hoffmann,
    composer: 'Überlieferte Volksweise',
    themes: ['fruehling', 'tiere', 'voegel'],
    source: ['Unsere Lieder (1861), Faksimile auf Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Unsere_Lieder_1861_-_Alle_Voegel_sind_schon_da.png'],
    lyrics: `Alle Vögel sind schon da,
Alle Vögel, alle!
Welch ein Singen, Musiziern,
Pfeifen, Zwitschern, Tiriliern!
Frühling will nun einmarschiern,
Kommt mit Sang und Schalle.

Wie sie alle lustig sind,
Flink und froh sich regen!
Amsel, Drossel, Fink und Star
Und die ganze Vogelschar
Wünschet dir ein frohes Jahr,
Lauter Heil und Segen!

Was sie uns verkündet nun,
Nehmen wir zu Herzen:
Wir auch wollen lustig sein,
Lustig wie die Vögelein,
Hier und dort, feldaus, feldein,
Singen, springen, scherzen!`,
  },
  {
    slug: 'der-mond-ist-aufgegangen',
    title: 'Der Mond ist aufgegangen',
    aliases: ['Abendlied'],
    author: 'Matthias Claudius',
    themes: ['abend', 'natur'],
    source: ['Sämmtliche Werke des Wandsbecker Bothen (1782), Wikisource', 'https://de.wikisource.org/wiki/Abendlied_(Matthias_Claudius)'],
    lyrics: `Der Mond ist aufgegangen,
Die goldnen Sternlein prangen
Am Himmel hell und klar.
Der Wald steht schwarz und schweiget,
Und aus den Wiesen steiget
Der weiße Nebel wunderbar.

Wie ist die Welt so stille,
Und in der Dämmrung Hülle
So traulich und so hold!
Als eine stille Kammer,
Wo ihr des Tages Jammer
Verschlafen und vergessen sollt.

Seht ihr den Mond dort stehen? —
Er ist nur halb zu sehen,
Und ist doch rund und schön!
So sind wohl manche Sachen,
Die wir getrost belachen,
Weil unsre Augen sie nicht sehn.

Wir stolze Menschenkinder
Sind eitel arme Sünder,
Und wissen gar nicht viel.
Wir spinnen Luftgespinnste,
Und suchen viele Künste,
Und kommen weiter von dem Ziel.

Gott, laß uns dein Heil schauen,
Auf nichts Vergänglichs trauen,
Nicht Eitelkeit uns freun!
Laß uns einfältig werden,
Und vor dir hier auf Erden
Wie Kinder fromm und fröhlich seyn!

Wollst endlich sonder Grämen
Aus dieser Welt uns nehmen
Durch einen sanften Tod!
Und, wenn du uns genommen,
Laß uns im Himmel kommen,
Du unser Herr und unser Gott!

So legt euch denn, ihr Brüder,
In Gottes Namen nieder;
Kalt ist der Abendhauch.
Verschon’ uns, Gott! mit Strafen,
Und laß uns ruhig schlafen!
Und unsern kranken Nachbar auch!`,
  },
  {
    slug: 'ein-maennlein-steht-im-walde',
    title: 'Ein Männlein steht im Walde',
    aliases: ['Räthsel', 'Die Hagebutte'],
    author: hoffmann,
    composer: 'Überlieferte Volksweise',
    themes: ['natur', 'raetsel'],
    source: ['Funfzig neue Kinderlieder (1845), Liederlexikon', 'https://www.liederlexikon.de/lieder/ein_maennlein_steht_im_walde/editiona'],
    lyrics: `Ein Männlein steht im Walde
ganz still und stumm,
es hat von lauter Purpur
ein Mäntlein um.
Sagt, wer mag das Männlein sein,
das da steht im Wald’ allein
mit dem purpurrothen Mäntelein?

Das Männlein steht im Walde
auf Einem Bein,
und hat auf seinem Haupte
schwarz Käpplein klein.
Sagt, wer mag das Männlein sein,
das da steht im Wald’ allein
mit dem kleinen schwarzen Käppelein?`,
  },
  {
    slug: 'kuckuck-kuckuck-ruft-aus-dem-wald',
    title: 'Kuckuck, Kuckuck ruft aus dem Wald',
    aliases: ['Frühlingsbotschaft', 'Kuckuck, Kuckuck, ruft’s aus dem Wald'],
    author: hoffmann,
    themes: ['fruehling', 'tiere', 'voegel'],
    source: ['Kinderlieder, 2. Auflage (1878), Wikisource', 'https://de.wikisource.org/wiki/Fr%C3%BChlingsbotschaft'],
    lyrics: `Kuckuck, Kuckuck ruft aus dem Wald:
Lasset uns singen,
Tanzen und springen!
Frühling, Frühling wird es nun bald.

Kuckuck, Kuckuck läßt nicht sein Schrei’n:
Kommt in die Felder,
Wiesen und Wälder!
Frühling, Frühling, stelle dich ein!

Kuckuck, Kuckuck, trefflicher Held!
Was du gesungen,
Ist dir gelungen:
Winter, Winter räumet das Feld.`,
  },
  {
    slug: 'leise-rieselt-der-schnee',
    title: 'Leise rieselt der Schnee',
    aliases: ['Weihnachtsgruß'],
    author: 'Eduard Ebel',
    featuredDescription: 'Ein Winterklassiker von Eduard Ebel.',
    themes: ['weihnachten', 'winter'],
    source: ['Gesammelte Gedichte (1895), Wikisource', 'https://de.wikisource.org/wiki/Weihnachtsgru%C3%9F'],
    lyrics: `Leise rieselt der Schnee,
Still und starr liegt der See,
Weihnachtlich glänzet der Wald:
Freue Dich, Christkind kommt bald.

In den Herzen ist’s warm,
Still schweigt Kummer und Harm,
Sorge des Lebens verhallt:
Freue Dich, Christkind kommt bald.

Bald ist heilige Nacht;
Chor der Engel erwacht;
Horch’ nur, wie lieblich es schallt:
Freue Dich, Christkind kommt bald.`,
  },
  {
    slug: 'morgen-kinder-wirds-was-geben',
    title: 'Morgen, Kinder, wird’s was geben',
    aliases: ['Weihnachten', 'Die Weihnachtsfreude'],
    author: 'Nach Karl Friedrich Splittegarb',
    themes: ['weihnachten'],
    source: ['Als der Großvater die Großmutter nahm (1886), Wikisource', 'https://de.wikisource.org/wiki/Morgen,_Kinder,_wird%E2%80%99s_was_geben'],
    lyrics: `Morgen, Kinder, wird’s was geben,
Morgen werden wir uns freun;
Welch ein Jubel, welch ein Leben
Wird in unserm Hause sein!
Einmal werden wir noch wach,
Heisa, dann ist Weihnachtstag!

Wie wird dann die Stube glänzen
Von der großen Lichterzahl,
Schöner als bei frohen Tänzen
Ein geputzter Kronensaal!
Wißt ihr noch vom vorgen Jahr,
Wie’s am Weihnachtsabend war?

Wißt ihr noch mein Reiterpferdchen,
Malchens nette Schäferin?
Jettchens Küche mit dem Herdchen
Und dem blank geputzten Zinn?
Heinrichs bunten Harlekin
Mit der gelben Violin?

Wißt ihr noch den großen Wagen
Und die schöne Jagd von Blei?
Unsre Kleiderchen zum Tragen
Und die viele Näscherei?
Meinen fleißgen Sägemann
Mit der Kugel unten dran?

Welch ein schöner Tag ist morgen,
Viele Freuden hoffen wir!
Unsre lieben Eltern sorgen
Lange, lange schon dafür.
O gewiß, wer sie nicht ehrt,
Ist der ganzen Lust nicht wert!`,
  },
  {
    slug: 'o-tannenbaum',
    title: 'O Tannenbaum',
    aliases: ['Der Tannenbaum', 'Oh Tannenbaum'],
    author: 'August Zarnack und Ernst Anschütz',
    composer: 'Überlieferte Volksweise',
    themes: ['weihnachten', 'winter', 'natur'],
    source: ['Musikalisches Schulgesangbuch (1824), Liederlexikon', 'https://www.liederlexikon.de/lieder/o_tannenbaum/editionb'],
    lyrics: `O Tannenbaum, o Tannenbaum!
Wie treu sind deine Blätter;
du grünst nicht nur zur Sommerzeit,
nein, auch im Winter, wenn es schneit.
O Tannenbaum, o Tannenbaum,
wie treu sind deine Blätter.

O Tannenbaum, o Tannenbaum,
du kannst mir sehr gefallen;
wie oft hat nicht zur Weihnachtszeit
ein Baum von dir mich hoch erfreut.
O Tannenbaum, o Tannenbaum,
du kannst mir sehr gefallen.

O Tannenbaum, o Tannenbaum,
dein Kleid will mir was lehren:
die Hoffnung und Beständigkeit
giebt Trost und Kraft zu jeder Zeit!
O Tannenbaum, o Tannenbaum,
dein Kleid will mir was lehren.`,
  },
  {
    slug: 'summ-summ-summ',
    title: 'Summ, summ, summ',
    aliases: ['Biene', 'Bienchen summ herum'],
    author: hoffmann,
    themes: ['tiere', 'natur'],
    source: ['Kinderlieder, 2. Auflage (1878), Wikisource', 'https://de.wikisource.org/wiki/Biene'],
    lyrics: `Summ summ summ!
Bienchen summ’ herum!
ei! wir thun dir nichts zu Leide,
flieg’ nun aus in Wald und Heide!
Summ summ summ!
Bienchen summ’ herum!

Summ summ summ!
Bienchen summ’ herum!
such’ in Blumen, such’ in Blümchen
dir ein Tröpfchen, dir ein Krümchen!
Summ summ summ!
Bienchen summ’ herum!

Summ summ summ!
Bienchen summ’ herum!
kehre heim mit reicher Habe,
bau’ uns manche volle Wabe!
Summ summ summ!
Bienchen summ’ herum!

Summ summ summ!
Bienchen summ’ herum!
bei den heilig Christ-Geschenken
wollen wir auch dein gedenken –
Summ summ summ!
Bienchen summ’ herum!

Summ summ summ!
Bienchen summ’ herum!
wenn wir mit dem Wachsstock suchen
Pfeffernüss’ und Honigkuchen.
Summ summ summ!
Bienchen summ’ herum!`,
  },
  {
    slug: 'winter-ade',
    title: 'Winter, ade!',
    aliases: ['Winters Abschied', 'Scheiden tut weh'],
    author: hoffmann,
    themes: ['fruehling', 'winter'],
    source: ['Kinderlieder, 2. Auflage (1878), Wikisource', 'https://de.wikisource.org/wiki/Winters_Abschied'],
    lyrics: `Winter, ade!
Scheiden thut weh.
Aber dein Scheiden macht,
Daß jetzt mein Herze lacht.
Winter, ade!
Scheiden thut weh.

Winter, ade!
Scheiden thut weh.
Gerne vergess’ ich dein,
Kannst immer ferne sein.
Winter, ade!
Scheiden thut weh.

Winter, ade!
Scheiden thut weh.
Gehst du nicht bald nach Haus,
Lacht dich der Kuckuck aus.
Winter, ade!
Scheiden thut weh.`,
  },
]
