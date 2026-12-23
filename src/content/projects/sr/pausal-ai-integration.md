---
title: AI integracija za Pausal
seoTitle: 'AI integracija preko MCP-a: studija slučaja Pausal'
seoDescription: Kako Uroš Polovina pristupa povezivanju AI asistenata sa poslovnom aplikacijom preko protokola MCP i tool calling mehanizma, uz kontrolu pristupa.
summary: Povezivanje AI asistenata sa poslovnom aplikacijom preko protokola Model Context Protocol, uz kontrolisan pristup.
category: Primenjena AI, MCP, arhitektura AI integracija
role: Tehnički projektni menadžer i vođa razvojnog tima
technologies:
  - Model Context Protocol (MCP)
  - LLM tool calling
  - Autentifikacija
  - Kontrola pristupa
  - Testiranje integracija
related: [pausal, bedem]
---

## Pregled

Ova studija slučaja opisuje rad na AI integraciji u vezi sa proizvodom Pausal, FinTech SaaS rešenjem: kako AI asistent može da koristi poslovnu aplikaciju preko protokola Model Context Protocol (MCP) i tool calling mehanizma i šta mora da postoji da bi to bilo bezbedno.

Opisani su samo opšti arhitektonski koncepti. Detalji implementacije su izostavljeni, a tekst ne govori o dostupnosti proizvoda.

## Poslovni kontekst

Ljudi sve češće prvo pitaju AI asistenta, pa tek onda otvaraju aplikaciju. Za poslovni proizvod to je nova vrsta interfejsa, u kojoj korisnik svojim rečima kaže šta želi, a asistent odlučuje koje operacije da zatraži.

## Problem

Jezički model može pogrešno da protumači zahtev, a poslovni podaci imaju posledice. Integracija mora da bude dovoljno korisna da uštedi vreme, a da asistent nikada ne može da uradi više od onoga što je dozvoljeno osobi koja ga koristi.

## Moja uloga

Na ovome sam radio kao tehnički projektni menadžer i vođa razvojnog tima, što je obuhvatilo tehničko planiranje, pristup integraciji, bezbednosne zahteve i pripremu za produkciju.

## Odgovornosti

- Prevođenje poslovne ideje u tehnički obim posla
- Rad na arhitekturi integracije i njenim granicama
- Definisanje očekivanja za autentifikaciju i kontrolu pristupa
- Planiranje testiranja i spremnosti za produkciju

## Tehnički pristup

**Standardni protokol.** MCP daje asistentima zajednički način da otkriju i pozovu operacije koje aplikacija odluči da ponudi. Aplikacija i dalje određuje šta je na tom spisku.

**Alati uske namene.** Operaciju sa jasnim imenom, strogo određenim ulazom i predvidivim rezultatom model lakše koristi ispravno, a ljudi je lakše proveravaju.

**Dozvole samog korisnika.** Asistent radi u ime prijavljene osobe. Autentifikacija utvrđuje ko je to, a aplikacija proverava dozvole pri svakom zahtevu, bez obzira na to šta je model tražio.

**Pažnja kod izmena.** Čitanje podataka i njihova izmena nose različite rizike, pa zahtevaju i različite nivoe potvrde.

**Testiranje van očekivanog toka.** Pored uobičajenih funkcionalnih testova, AI integraciji su potrebni testovi za nejasne zahteve, neispravne ulaze i pokušaje izlaska iz dozvoljenog okvira.

## Ishodi

- Praktično iskustvo sa protokolom MCP i LLM tool calling mehanizmom u kontekstu stvarne poslovne aplikacije
- Pristup AI integraciji u kom su kontrola pristupa i testiranje deo dizajna od početka

## Šta sam naučio

- Model je samo jedna komponenta. Najviše inženjerskog rada odlazi na granice oko njega.
- Dozvolama je mesto u aplikaciji, jer uputstva modelu nisu bezbednosna kontrola.
- Dobar dizajn alata liči na dobar dizajn API-ja: mali, jasan i teško ga je pogrešno upotrebiti.
