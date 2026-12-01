# DjB CCTV

*[English](README.md)*

Gledanje kamera s Reolink NVR-a na rootanom LG webOS televizoru. Aplikacija se spaja preko **UID-a** NVR-a,
pa udaljenu lokaciju gledaš bez otvaranja portova, VPN-a ili dodatnog računala.

Neslužbeni projekt, nije povezan s tvrtkama Reolink ni LG. **app by DjBeNI**

![Split screen](docs/screenshots/04-split-screen.jpg)

*Slike kamera na svim snimkama zaslona su nacrtane demo slike. Snimke su na engleskom sučelju.*

## Što ima
- Jedna kamera preko cijelog ekrana, lijevo/desno za sljedeću
- Split screen do 4 kamere, može i s različitih NVR-a
- Više lokacija (do 9 NVR-a, do 36 kanala po NVR-u)
- **Snimke** s NVR-a (plava tipka): izbor dana i snimke, pauza, skok ±5 min, traka napretka. Radi, ali ne jednako dobro na svakom NVR-u, vidi Ograničenja
- Preimenovanje, redoslijed i skrivanje kamera; svaki NVR ima svoj popis
- Ime kamere na slici se može isključiti
- Prijava kod prvog paljenja, uz upute za daljinski
- Pita prije zatvaranja
- Hrvatski i engleski (jezik se bira u Postavkama)

## Tipke na daljinskom
| Tipka | Radnja |
|---|---|
| Crvena | Split screen s trenutnom kamerom. U splitu: izbor kamera |
| Zelena | Postavke |
| Žuta | Preimenovanje kamere na ekranu |
| Plava | Snimke trenutne kamere. Tijekom snimke: povratak na live |
| Lijevo / desno | Prethodna / sljedeća kamera. Tijekom snimke: skok 5 min |
| OK | Popis kamera. Tijekom snimke: pauza / nastavi |
| Natrag | Korak unatrag; na kraju pita za izlaz |

## Na čemu je testirano
- TV: LG OLED65C11LB (C1), webOS 6.5.3-47, rootan, s Homebrew Channelom
- NVR: Reolink RLN16-410 (živa slika; snimke prespore)
- NVR: Reolink NVS4 (snimke teku gotovo u stvarnom vremenu)
- Instalacija s macOS računala

Autor koristi hrvatsku inačicu složenu iz istog koda i potvrđuje da radi. Ovdje objavljena engleska skripta
`install.sh` isprobana je samo na simuliranom TV-u. Ostali televizori i NVR modeli nisu testirani.

## Što treba
- **Rootan** LG webOS TV s [Homebrew Channelom](https://www.webosbrew.org/) i uključenim SSH-om. Bez roota ne radi.
- Mac ili Linux računalo na istoj mreži (Linux nije isproban)
- UID, korisničko ime i lozinka NVR-a
- Internet na strani TV-a i NVR-a

## Instalacija s TV-a (Homebrew Channel)
Bez računala.
1. Homebrew Channel → Settings → **Add repository** i upiši:
   ```
   https://raw.githubusercontent.com/DjBeNI/DjB-CCTV/main/hb/apps.json
   ```
2. Na popisu aplikacija instaliraj **DjB CCTV**.
3. Otvori je. Pri prvom paljenju sama skida Neolink, go2rtc i FFmpeg (oko 25 MB, uz provjeru), pa prikazuje prijavu.

## Instalacija s računala (SSH)
1. Skini repozitorij (**Code → Download ZIP**) i raspakiraj.
2. S [Releases](../../releases) skini `neolink` i stavi ga u istu mapu gdje je `install.sh`.
3. Na TV-u u postavkama Homebrew Channela uključi SSH i zapiši IP adresu TV-a.
4. U Terminalu, u toj mapi, pokreni (s IP adresom svog TV-a):
   ```
   bash install.sh 192.168.1.50
   ```
   Upiši SSH lozinku TV-a (tvornička na rootanim TV-ima je `alpine`). Ako pita `yes/no`, upiši `yes`.
5. Na TV-u otvori **DjB CCTV**, upiši UID, korisnika i lozinku i odaberi **Prijavi se**.

Za novu verziju samo opet pokreni `install.sh`; spremljene kamere ostaju.

## Ograničenja
- Nema zvuka ni upravljanja kamerom (PTZ)
- Snimke se s NVR-a skidaju preko interneta (relay), a brzina ovisi o NVR-u. Na NVS4 teku gotovo u stvarnom vremenu. Na RLN16-410 bile su prespore za gledanje (H.265 glavni stream, djelić potrebne brzine). Početak snimke traje oko 20 sekundi. Pauza drži vezu oko 45 sekundi, nakon toga se snimka ponovno spaja od iste minute
- Snimke se prikazuju do 10 sličica u sekundi, bez zvuka
- Koristi se pomoćni stream (niža rezolucija)
- Split screen je niz sličica, oko 8 u sekundi
- Imena kanala ne povlače se s NVR-a
- Veza ide preko Reolinkovih relay poslužitelja

## Sigurnost
- Lozinka NVR-a sprema se na TV **nekriptirana**.
- Svatko tko koristi TV može gledati kamere; nema PIN-a.
- Nakon instalacije promijeni tvorničku SSH lozinku ili isključi SSH.
