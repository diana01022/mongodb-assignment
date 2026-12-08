# MongoDB e-poe andmebaas

**Autor:** Diana Bohutska

## 1. Projekti kirjeldus

Lõin MongoDB abil e-poe andmebaasi nimega `ecommerce`. See sisaldab 20 toodet neljast kategooriast: sülearvutid, telefonid, riided ja raamatud.

## 2. Kasutatud tehnoloogiad

- MongoDB
- MongoDB Shell (mongosh)
- Docker Desktop
- JavaScript

## 3. Käivitamisjuhis

1. Käivita Docker Desktop ja MongoDB konteiner.
2. Ava terminal ja käivita `mongosh`.
3. Vali andmebaas käsuga `use ecommerce`.
4. Andmete lisamiseks käivita `seed.js`.
5. Päringute tegemiseks käivita `queries.js`.

## 4. Testide tulemused

Testisin andmete lisamist eraldi kollektsioonis `testProducts`. MongoDB lubas lisada toote ilma nimeta, tekstina kirjutatud hinnaga, tühja dokumendi, uue väljaga toote ja negatiivse hinnaga toote. Korduva `_id` väärtusega dokumenti ei lubatud lisada, sest igal dokumendil peab olema unikaalne `_id` väärtus.

## 5. Uurimisküsimused

**1. Mis on database, collection ja document?**

Andmebaas salvestab andmeid, kollektsioon sisaldab dokumente ja dokument sisaldab ühe toote andmeid.

**2. Mis vahe on JSON-il ja BSON-il?**

JSON on tekstipõhine andmevorming. BSON on binaarne andmevorming, mida MongoDB kasutab andmete salvestamiseks.

**3. Milleks kasutatakse `_id` välja?**

Seda kasutatakse dokumendi unikaalseks tuvastamiseks.

**4. Kas dokumentidel peavad olema samad väljad?**

Ei pea. Dokumentidel võivad olla erinevad väljad.

**5. Kuidas lahendaksid sama ülesande relatsioonilises andmebaasis?**

Looksин `products` tabeli, kus iga toode oleks eraldi rida ja andmed oleksid veergudes.

**6. Kuidas saab MongoDB-s vigaste andmete sisestamist takistada?**

Schema Validation'i abil saab määrata andmete sisestamise reeglid.

## 6. Kokkuvõte

Töö käigus õppisin MongoDB-s dokumente lisama, otsima, muutma ja kustutama ning kasutama erinevaid andmetüüpe.