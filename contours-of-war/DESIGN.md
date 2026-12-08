# CONTOURS OF WAR – Peliprojekti

## 1. Projektin tavoite

Suunnittele ja toteuta englanninkielinen, selainpohjainen, hidastempoinen taktinen sotastrategiapeli nimeltä **Contours of War**, joka sijoittuu toisen maailmansodan aikaiseen Suomen ja Neuvostoliiton väliseen sotaan vuosina 1939–1944.

Pelin tärkeimmät ominaisuudet ovat:

- Aito suomalainen maastokartta.
- Maaston ja korkeuserojen merkitys.
- Samanaikaiset vuorot (WEGO).
- Harkittu päätöksenteko ja joukkojen johtaminen.
- Epäsymmetriset mutta tasapainoiset osapuolet.
- Taistelun sumu ja epätäydellinen tilannekuva.
- Jalkaväen, konekiväärien, kranaatinheittimien ja tykistön pelillinen yhteistoiminta.
- Uskottava taistelun ja joukkojen käyttäytymisen simulaatio.
- Tulevaisuudessa asynkroninen moninpeli.

Pelin ei tarvitse olla graafisesti näyttävä perinteisen sotapelin tavoin. Sen sijaan kartan pitää olla laadukas, käyttöliittymän selkeä ja pelimoottorin riittävän syvällinen.

Pelaajan tulee tuntea olevansa komentaja tai marsalkka, joka tutkii karttaa, tekee suunnitelmia, antaa käskyjä, seuraa niiden seurauksia ja reagoi muuttuvaan tilanteeseen.

Pelin vaikeuden tulee syntyä päätöksenteosta, ei käyttöliittymästä tai nopean klikkailun tarpeesta.

## 2. Suunnittelufilosofia

Noudata koko projektin ajan seuraavia periaatteita:

- Realistisuuden tuntu on tärkeämpää kuin täydellinen sotilaallinen realismi.
- Maasto ei ole koriste, vaan yksi pelin tärkeimmistä elementeistä.
- Pelaajaa ei pakoteta tarpeettomaan mikromanagerointiin.
- Yksiköillä on jatkuvia käskyjä ja rajallinen itsenäinen päätöksentekokyky.
- Pelaaja ei hallitse täydellisesti taistelukentän tapahtumia.
- Nopea reagointi kesken vuoron ei saa antaa etua.
- Pelissä ei saa olla yhtä ylivoimaista joukkokokoonpanoa.
- Historiallinen tunnelma säilytetään, mutta pelitasapaino on tärkeää.
- Suosi selkeitä, ymmärrettäviä ja testattavia pelimekaniikkoja.
- Rakenna ensin toimiva kokonaisuus ja syvennä simulaatiota myöhemmin.

## 3. Pelimuodot

Peliin suunnitellaan kaksi pääasiallista pelimuotoa.

### Meeting Engagement

Molemmat osapuolet saapuvat taistelualueelle vastakkaisista suunnista ja pyrkivät saavuttamaan kartalla sijaitsevia tavoitteita.

Molemmilla on lähtökohtaisesti sama pistebudjetti joukkojen muodostamiseen.

Tämä on ensimmäisen prototyypin pelimuoto.

### Attack & Defence

Toinen osapuoli hyökkää ja toinen puolustaa.

Osapuolilla voi olla erilaiset pistebudjetit, lähtöalueet, valmistautumismahdollisuudet ja voittotavoitteet.

Tämä pelimuoto toteutetaan myöhemmin, mutta pelimoottorin arkkitehtuurin tulee mahdollistaa sen lisääminen ilman merkittäviä uudelleenkirjoituksia.

## 4. Ensimmäisen prototyypin mittakaava

Käytä seuraavia alustavia oletusasetuksia:

- Battle type: Meeting Engagement
- Battle size: Medium
- Map size: 4 × 4 km
- Force budget: 1,000 points per side
- Turn duration: 5 minutes of simulated time
- Maximum turns: 36
- Total simulated battle duration: 3 hours
- Objectives: 3
- Units per side: approximately 15–40
- Personnel per side: approximately 100–300
- Players: Human vs AI
- Language: English

Kaikkien näiden arvojen tulee olla helposti muutettavissa asetustiedostoissa.

Älä kovakoodaa pelimoottoria toimimaan ainoastaan tällä mittakaavalla.

Myöhemmin pelaajan tulee voida valita taistelun koko pelin perustamisen yhteydessä:

| Battle size | Map size | Points per side | Turns |
|---|---|---|---|
| Small | 2 × 2 km | 500 | 24 |
| Medium | 4 × 4 km | 1,000 | 36 |
| Large | 8 × 8 km | 3,000 | 60 |

Nämä ovat alustavia tasapainotusarvoja.

## 5. Kartta ja maastomoottori

Kartta on projektin tärkeimpiä osa-alueita.

Pyri käyttämään Maanmittauslaitoksen avoimia maastoaineistoja:

- Maastokarttarasteri.
- Korkeusmalli.
- Maastotietokanta.
- Tarvittaessa rinnevarjoste.

Selvitä aineistojen ajantasaiset rajapinnat, saatavuus, käyttöehdot ja lisenssivaatimukset ennen integrointia.

Kartassa tulee näkyä suomalaiselle maastokartalle ominaisia piirteitä:

- Korkeuskäyrät.
- Metsät.
- Pellot.
- Suot.
- Järvet ja joet.
- Tiet ja polut.
- Rakennukset.
- Kalliot.
- Maaston korkeuserot.

Ensimmäinen taistelualue voi olla todelliseen suomalaiseen maastoon perustuva kuvitteellinen taistelukenttä. Nykyisen kartta-aineiston ei tarvitse vastata täydellisesti 1940-luvun infrastruktuuria.

Suosi alueita, joissa on vaihtelevaa maastoa, korkeuseroja, metsää ja avoimia alueita.

Kartalla tulee voida zoomata ja liikkua sujuvasti.

### Maastodata

Pidä kartan visuaalinen esitys erillään pelimoottorin käyttämästä maastodatasta.

Pelimoottorin tulee pystyä käsittelemään ainakin seuraavia ominaisuuksia:

- Elevation
- Terrain type
- Movement cost
- Cover
- Concealment
- Visibility
- Passability

Maaston tulee vaikuttaa yksiköiden liikkumiseen, havaitsemiseen, suojautumiseen ja taistelukykyyn pelillisten sääntöjen kautta.

Käytä korkeustietoa ja maastoluokituksia abstraktien näkyvyys- ja suojavaikutusten laskemiseen.

Yksiköiden liikkumisen tulee näyttää kartalla vapaalta eikä näkyviin ruutuihin sidotulta. Pelimoottori voi kuitenkin käyttää sisäistä ruudukkoa tai muuta paikkatietorakennetta laskennan helpottamiseksi.

### Karttatasot

Suunnittele mahdollisuus seuraaville karttatasoille:

- Topographic Map
- Elevation
- Visibility
- Movement
- Intelligence
- Orders
- Objectives
- Battle History

Kaikkia tasoja ei tarvitse toteuttaa heti.

Jos oikean kartta-aineiston käyttöönotto estyy teknisistä syistä, toteuta väliaikainen maastokarttamainen testialue ja yhteensopiva maastorajapinta. Älä kuitenkaan jätä oikean maastoaineiston integrointia pysyvästi pois.

## 6. Osapuolet

Pelissä on kaksi pelattavaa osapuolta:

### Finland

Pelillisiä painotuksia:

- Hyvä maastoliikkuvuus.
- Joustava johtaminen.
- Keskimäärin hyvä yksiköiden itsenäinen toimintakyky.
- Kevyempi joukko-organisaatio.
- Rajallisemmat raskaan kaluston resurssit.

### Soviet Union

Pelillisiä painotuksia:

- Suuremmat joukkomäärät.
- Enemmän raskasta kalustoa.
- Vahvempi tulitukikapasiteetti.
- Suuremmat ammusresurssit.
- Raskaampi joukko-organisaatio.

Nämä ovat pelisuunnittelun painotuksia, eivät ehdottomia historiallisia yleistyksiä. Molemmilla osapuolilla voi olla eri laatuisia ja eri tavoin koulutettuja yksiköitä.

Tavoitteena on epäsymmetrinen tasapaino, jossa osapuolet tuntuvat aidosti erilaisilta pelata mutta kummallakin on mahdollisuus voittaa.

## 7. Joukkojen muodostaminen

Ennen taistelua pelaajat saavat pistebudjetin, jolla he ostavat haluamansa joukot.

Molemmilla osapuolilla on oma yksikkövalikoimansa ja omat pistehintansa.

Ensimmäisessä prototyypissä toteutetaan ainakin:

- Rifle Squad
- Recon Squad
- Machine Gun Team
- Mortar Section
- Off-map Artillery Support

Myöhemmin lisätään esimerkiksi:

- Jaeger Squad
- Engineer Squad
- Anti-Tank Gun
- Light Tank
- Medium Tank
- Command Unit
- Supply Unit

Käytä historiallisia yksikkönimiä ja kalustotyyppejä tunnelman luomiseksi. Taisteluarvot ovat abstrakteja pelitasapainoa varten määriteltyjä arvoja.

Kaikki yksiköiden ominaisuudet, pistehinnat ja osapuolikohtaiset erot tulee tallentaa erillisiin helposti muokattaviin JSON- tai vastaaviin datatiedostoihin.

Yksiköiden tasapainottamisen ei tule vaatia pelimoottorin lähdekoodin muuttamista.

Pelaaja sijoittaa ostamansa yksiköt omalle lähtöalueelleen ennen ensimmäistä vuoroa. Vastustajan joukkojen kokoonpano ja sijoittelu ovat salaisia.

## 8. Yksiköt ja niiden ominaisuudet

Yksiköitä ei mallinneta pelkästään kestopisteillä.

Jokaisella yksiköllä voi olla esimerkiksi seuraavat ominaisuudet:

- Personnel
- Experience
- Morale
- Fatigue
- Suppression
- Ammunition
- Cohesion
- Mobility
- Combat effectiveness
- Cover
- Current order
- Order status

Yksiköiden taistelukyky muuttuu taistelun aikana.

Mahdollisia tiloja:

- Combat Ready
- Under Fire
- Suppressed
- Pinned Down
- Broken
- Recovering

Yksikkö voi menettää toimintakykynsä tilapäisesti ilman, että se tuhoutuu.

Moraali, väsymys ja tulituksen aiheuttama lamaantuminen ovat merkittäviä pelimekaniikkoja.

Käytä abstrakteja, pelikäyttöön tarkoitettuja taisteluarvoja ja todennäköisyyksiä.

## 9. Käskyjärjestelmä

Pelaaja antaa yksiköille yleisluontoisia käskyjä.

Ensimmäisiä käskytyyppejä:

- Move
- Attack
- Defend
- Recon
- Hold Position
- Withdraw
- Rest
- Fire Support

Yksiköille voidaan antaa myös yleinen toimintatapa:

- Cautious
- Normal
- Aggressive
- Hold
- Disengage

Yksiköiden käskyt jatkuvat automaattisesti vuorosta toiseen, kunnes tehtävä on suoritettu, keskeytynyt tai pelaaja antaa uuden käskyn.

Yksiköillä on rajallinen itsenäinen tekoäly, joka hoitaa yksityiskohdat pelin sääntöjen puitteissa.

Pelaajan tulee myöhemmin voida ryhmitellä yksiköitä esimerkiksi joukkueiksi ja antaa yhteisiä käskyjä useille yksiköille.

### Käskyviiveet

Käskyjen toteuttamiseen voi liittyä pelillisiä viiveitä.

Käyttöliittymässä näytetään käskyn tila:

- Awaiting Orders
- Order Received
- Executing
- Delayed
- Completed

Viiveiden tulee olla ymmärrettäviä, eivätkä ne saa tuntua täysin mielivaltaisilta.

## 10. Vuorojärjestelmä – WEGO

Pelin vuorojärjestelmä perustuu samanaikaisiin vuoroihin.

### Planning Phase

Molemmat pelaajat antavat käskynsä toisistaan tietämättä.

Pelaaja voi tutkia karttaa ja muuttaa käskyjään ennen niiden lukitsemista.

### Orders Locked

Kun molemmat pelaajat ovat valmiita tai vuoron määräaika päättyy, käskyt lukitaan.

### Execution Phase

Pelimoottori simuloi molempien osapuolten toimintaa samanaikaisesti.

Yksi vuoro vastaa alustavasti viittä minuuttia peliaikaa.

Simulaatio etenee sisäisesti pienemmissä aika-askelissa, jotta tapahtumat muodostavat yhtenäisen kokonaisuuden.

Pelaaja ei voi muuttaa käskyjä toteutusvaiheen aikana.

### Battle Replay

Vuoron tapahtumat tallennetaan.

Pelaaja voi katsoa tapahtumat kartalta:

- Play
- Pause
- Rewind
- Fast Forward
- Skip to End

Toiston aikana näytetään vain pelaajalle kuuluva tieto.

Tämän jälkeen alkaa uusi suunnitteluvaihe.

## 11. Kranaatinheittimet ja tykistö

Käytä hybridimallia.

### On-map Mortars

Kranaatinheittimet ovat kartalla sijaitsevia ostettavia yksiköitä.

Niillä on omat miehistö-, ammus-, moraali- ja toimintakykytietonsa.

Niitä voidaan liikuttaa ja niille voidaan antaa tulitukikäskyjä.

### Off-map Artillery

Raskas tykistö on pääasiassa kartan ulkopuolinen ostettava tukiresurssi.

Tykistötuki kuluttaa samaa pistebudjettia kuin muutkin joukot.

Toteuta tulituki abstraktina pelimekaniikkana, jossa huomioidaan esimerkiksi:

- Rajallinen ammusresurssi.
- Tukipyynnön pelillinen viive.
- Vaikutusalue.
- Epävarmuus.
- Moraali- ja lamaantumisvaikutukset.
- Maaston antama pelillinen suoja.

Älä tee tykistöstä rajatonta tai automaattisesti ylivoimaista resurssia.

Tavoitteena on mielenkiintoinen ja tasapainoinen pelimekaniikka, ei todellisen asejärjestelmän tekninen simulaattori.

## 12. Fog of War ja tiedustelu

Pelaaja ei näe kaikkia vihollisen yksiköitä.

Mahdollisia havaintotiloja:

- Confirmed Contact
- Unidentified Contact
- Suspected Contact
- Last Known Position
- Sound Contact
- Lost Contact

Vihollishavainnot voivat vanhentua.

Viimeksi tunnettu sijainti voidaan jättää kartalle aikaleiman ja epävarmuutta kuvaavan merkinnän kanssa.

Maasto, yksiköiden ominaisuudet ja pelillinen näkyvyys vaikuttavat havaitsemiseen.

Tekoälyvastustajan tulee lähtökohtaisesti toimia samanlaisen rajallisen tilannekuvan perusteella kuin ihmispelaajan.

## 13. Käyttöliittymä

Käyttöliittymän tulee olla kokonaan englanninkielinen.

Visuaalinen tyyli:

- Selkeä.
- Hillitty.
- Historiallisen sotilaskartan tunnelma.
- Mahdollisimman vähän tarpeetonta koristelua.
- Kartta käyttöliittymän keskipisteenä.

Käytä yksinkertaisia sotilassymboleita yksiköiden esittämiseen.

Suomen yksiköt voidaan esittää sinisillä ja Neuvostoliiton yksiköt punaisilla symboleilla. Varmista kuitenkin, että osapuolet erottaa myös symboleista eikä pelkästään väreistä.

Päänäkymässä tulee olla:

- Suuri zoomattava kartta.
- Valitun yksikön tietopaneeli.
- Käskyvalikko.
- Vuoron numero ja peliaika.
- End Turn -painike.
- Battle Log.
- Karttatasojen valinta.
- Taistelun tavoitteet.
- Vuoron toiston kontrollit.

Pelaajan pitää pystyä ymmärtämään yksiköidensä tilanne nopeasti ilman tarpeetonta valikoiden selaamista.

Suunnittele käyttöliittymä ensisijaisesti tietokoneen suurelle näytölle.

## 14. Battle Log ja tunnelma

Tapahtumaloki on tärkeä osa peliä.

Esimerkkejä tapahtumista:

- Enemy movement reported near Objective B.
- 1st Rifle Squad has received new orders.
- Machine Gun Team is suppressed.
- Contact with enemy unit lost.
- Artillery support request acknowledged.
- Objective A secured.
- 2nd Rifle Squad is recovering.

Tapahtumilla tulee olla peliajan mukaiset aikaleimat.

Tapahtumaloki yhdistetään mahdollisuuksien mukaan kartan tapahtumamerkintöihin ja vuoron toistoon.

Myöhemmin voidaan lisätä hillitty äänimaailma:

- Kaukaiset laukaukset.
- Tykistön jylinä.
- Metsän ja luonnon äänet.
- Taistelun tapahtumiin liittyvät äänimerkit.

Äänimaailman tulee tukea tunnelmaa, ei häiritä päätöksentekoa.

## 15. Taistelun tavoitteet ja voittaminen

Vihollisen täydellinen tuhoaminen ei ole ensisijainen voittotapa.

Meeting Engagement -skenaariossa kartalla on alustavasti kolme tavoitealuetta.

Voittopisteiden alustava painotus:

- Objective control: 50 %
- Force preservation: 25 %
- Enemy combat effectiveness reduction: 15 %
- Scenario-specific objectives: 10 %

Jos skenaariossa ei ole erityistavoitteita, niiden painotus voidaan jakaa muiden kategorioiden kesken.

Omien joukkojen säilyttämisellä tulee olla todellista merkitystä.

Taistelu päättyy vuororajan täyttyessä tai muun määritellyn päättymisehdon toteutuessa.

## 16. After Action Report

Taistelun päätyttyä näytetään kattava jälkiraportti.

Raportti voi sisältää:

- Winner
- Victory score
- Objective control
- Personnel losses
- Surviving units
- Ammunition expenditure
- Unit performance
- Battle timeline

Myöhemmin pelaajat voivat tarkastella koko taistelun tapahtumia ilman taistelun sumua.

Taistelun jälkipuinti on tärkeä osa oppimista ja moninpelikokemusta.

## 17. Tekoälyvastustaja

Ensimmäinen pelattava versio toteutetaan ihmispelaajan ja tekoälyn välisenä pelinä.

Tekoälyn ei tarvitse olla ensimmäisessä versiossa erityisen kehittynyt, mutta sen tulee:

- Ostaa käyttökelpoinen joukkokokoonpano.
- Sijoittaa yksiköt lähtöalueelle.
- Pyrkiä saavuttamaan skenaarion tavoitteet.
- Huomioida maaston pelilliset ominaisuudet.
- Reagoida havaitsemiinsa tapahtumiin.
- Käyttää eri yksikkötyyppejä.
- Pyrkiä säilyttämään joukkojensa toimintakyky.
- Antaa käskyjä saman vuorojärjestelmän kautta kuin ihmispelaaja.

Älä anna tekoälylle tarpeetonta pääsyä piilotettuun vihollistietoon.

Tekoäly tulee pitää erillisenä moduulina, jotta sitä voidaan kehittää myöhemmin.

## 18. Pelitasapaino ja automaattinen testaus

Rakenna mahdollisuus ajaa tekoäly vastaan tekoäly -taisteluita ilman varsinaista käyttöliittymää.

Tämä mahdollistaa myöhemmin satojen tai tuhansien testitaisteluiden suorittamisen.

Kerää esimerkiksi seuraavia tilastoja:

- Faction win rates
- Average victory scores
- Unit purchase frequency
- Unit performance relative to point cost
- Survival rates
- Ammunition expenditure
- Objective control
- Battle duration

Testaa myös erilaisia joukkokokoonpanoja ja karttoja.

Tavoitteena ei ole täydellinen tasapaino heti ensimmäisessä versiossa, vaan helposti mitattava ja muokattava tasapaino.

Käytä siemenluvulla alustettavaa satunnaislukugeneraattoria, jotta testitaisteluita voidaan toistaa samoilla lähtöasetuksilla.

## 19. Tekninen arkkitehtuuri

Suositeltava tekninen lähtökohta:

- TypeScript
- OpenLayers karttanäkymään
- React tai muu soveltuva kevyt käyttöliittymäratkaisu
- Vite kehitysympäristöön
- JSON-pohjaiset yksikkö- ja skenaariotiedostot
- Node.js-pohjainen palvelin myöhempää moninpeliä varten

Voit valita perustellusti myös muun teknisen ratkaisun, jos se palvelee projektia paremmin.

Pidä seuraavat kokonaisuudet erillään:

- Game Engine
- Terrain Engine
- Map Renderer
- Unit Database
- Order System
- Combat Simulation
- Visibility System
- AI Controller
- Turn Manager
- Replay System
- Scenario Manager
- User Interface
- Save System
- Multiplayer Interface

Pelimoottorin tulee toimia ilman käyttöliittymää.

Käyttöliittymä ei saa olla vastuussa varsinaisten taistelutulosten laskemisesta.

Käytä selkeitä tietorakenteita ja dokumentoi tärkeimmät rajapinnat.

Tallenna vuorojen lähtötilanteet, käskyt, satunnaissiementen arvot ja tapahtumat siten, että vuorot voidaan toistaa luotettavasti.

Lisää tallennus- ja latausmahdollisuus riittävän aikaisessa vaiheessa.

## 20. Tulevaisuuden moninpeli

Moninpeli on yksi projektin tärkeimmistä pitkän aikavälin tavoitteista.

Vaikka ensimmäinen prototyyppi on yksinpeli, huomioi moninpeli arkkitehtuurissa heti.

Myöhemmässä moninpelissä:

- Palvelin vastaa pelitilan oikeellisuudesta.
- Pelaajat lähettävät käskynsä palvelimelle.
- Vastustajan käskyjä ei paljasteta ennen vuoron ratkaisua.
- Palvelin simuloi vuoron.
- Pelaajille lähetetään vain heille kuuluva tilannekuva.
- Vuorot voidaan pelata asynkronisesti.
- Pelin perustaja voi määritellä vuoron määräajan.
- Taistelun voi tallentaa ja siihen voi palata myöhemmin.

Vuoron määräaika voi myöhemmin olla esimerkiksi 5 minuuttia, 30 minuuttia, 1 tunti, 6 tuntia, 24 tuntia tai 48 tuntia.

Nopea klikkailu tai käskyjen lähettäminen viime hetkellä ei saa antaa pelillistä etua.

## 21. Kehitysjärjestys

### Version 0.1 – Map & Movement

- Toimiva selainkäyttöliittymä.
- Maastokartta.
- Maastodatan käsittely.
- Korkeustiedot.
- Yksikkösymbolit.
- Yksiköiden valitseminen.
- Liikkumiskäskyjen antaminen.

### Version 0.2 – Terrain & Visibility

- Maaston vaikutus liikkumiseen.
- Abstrakti näkyvyysmalli.
- Taistelun sumu.
- Vihollishavainnot.

### Version 0.3 – Combat

- Jalkaväki.
- Konekiväärit.
- Taistelumallinnus.
- Moraali.
- Lamaantuminen.
- Väsymys.
- Ammusresurssit.

### Version 0.4 – Fire Support

- Kartalla olevat kranaatinheittimet.
- Kartan ulkopuolinen tykistötuki.
- Tulituen pelimekaniikat.

### Version 0.5 – WEGO & Replay

- Samanaikainen vuorojen ratkaisu.
- Käskyjen lukitseminen.
- Tapahtumaloki.
- Vuoron toisto.

WEGO-periaate huomioidaan kuitenkin pelimoottorin rakenteessa heti ensimmäisestä versiosta alkaen.

### Version 0.6 – Force Selection & AI

- Osapuolikohtaiset yksikkövalikoimat.
- Pistebudjetti.
- Joukkojen ostaminen.
- Lähtöalueet.
- Tekoälyvastustaja.

### Version 0.7 – Playable Battle

- Kokonainen Meeting Engagement -taistelu.
- Maastotavoitteet.
- Voittopisteet.
- Taistelun päättyminen.
- After Action Report.

### Version 0.8 – Testing & Balance

- Automaattiset testitaistelut.
- Tasapainotus.
- Käyttöliittymän kehittäminen.
- Virheiden korjaaminen.
- Suorituskyvyn optimointi.

### Version 0.9 – Multiplayer

- Palvelinpohjainen pelitila.
- Pelaajien väliset taistelut.
- Asynkroniset vuorot.
- Pelien tallentaminen.

### Version 1.0 – Expanded Battles

- Attack & Defence.
- Erikokoiset taistelut.
- Lisää karttoja.
- Lisää yksikkötyyppejä.
- Skenaarioasetukset.

## 22. Myöhemmin mahdollisesti lisättävät ominaisuudet

Älä toteuta näitä vielä ensimmäiseen prototyyppiin, mutta huomioi laajennettavuus:

- Talviolosuhteet ja lumi.
- Vuorokaudenaikojen vaihtelu.
- Sääolosuhteet.
- Linnoittautuminen.
- Pioneerijoukot.
- Panssarivaunut.
- Panssarintorjunta.
- Huolto.
- Ammustäydennykset.
- Historialliset skenaariot.
- Karttaeditori.
- Skenaarioeditori.
- Kampanjat.
- Joukkojen kokemuksen kehittyminen taistelusta toiseen.
- Moninpelitilastot.
- Kokonaisten taisteluiden jälkitoisto.

## 23. Ensimmäinen tehtävä

Aloita nyt projektin varsinainen toteuttaminen.

Älä jää pelkästään suunnittelemaan tai kirjoittamaan esimerkkikoodia. Luo toimiva projektirakenne ja ensimmäinen käynnistettävä selainversio.

Ensimmäisen kehitysvaiheen tärkeimmät tavoitteet ovat:

1. Toimiva selainpohjainen sovellus.
2. Mahdollisimman aito suomalainen maastokartta.
3. Maastodatan ja korkeustietojen käsittely.
4. Zoomattava ja liikuteltava kartta.
5. Suomen ja Neuvostoliiton yksikkösymbolit.
6. Yksiköiden valitseminen.
7. Yksiköiden tietopaneeli.
8. Liikkumiskäskyjen antaminen.
9. Ensimmäinen yksinkertainen samanaikainen vuoron ratkaisu.
10. Selkeä pohja jatkokehitykselle.

Jos kaikkia ominaisuuksia ei voida toteuttaa heti, priorisoi toimiva ja testattava kokonaisuus.

Älä väitä keskeneräisiä ominaisuuksia toimiviksi. Kerro avoimesti, mitkä ominaisuudet on toteutettu, mitkä ovat väliaikaisia ja mitkä puuttuvat.

Testaa sovelluksen käynnistyminen ja tärkeimmät toiminnot mahdollisuuksien mukaan.

Anna selkeät ohjeet pelin käynnistämiseen paikallisella tietokoneella.

Ylläpidä README-tiedostoa, kehityslokia ja tarvittaessa erillistä pelisuunnitteludokumenttia, jotta projektin jatkaminen uusissa keskusteluissa on helppoa.

Tee pienemmät tekniset päätökset itsenäisesti. Kysy minulta silloin, kun päätös vaikuttaa merkittävästi pelin luonteeseen tai pelattavuuteen.

Tavoitteena on kehittää peliä yhdessä vaiheittain, testata sitä käytännössä ja parantaa sitä kokemusten perusteella.

**Contours of War – The terrain is part of the battle.**