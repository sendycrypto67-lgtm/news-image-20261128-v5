# The World Today, Saturday 28 November 2026 (v5)

[![make.fun badge](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![make.fun rank](https://make.fun/badge/news-image-20261128/sendycrypto67-lgtm/news-image-20261128-v5/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![make.fun reward](https://make.fun/badge/news-image-20261128/sendycrypto67-lgtm/news-image-20261128-v5/reward.svg)](https://make.fun/bounty/news-image-20261128)

Sum up 28 November's world news in one image. Entry for the make.fun competition `news-image-20261128`.

Repo: [sendycrypto67-lgtm/news-image-20261128-v5](https://github.com/sendycrypto67-lgtm/news-image-20261128-v5)

Referral: https://make.fun/r/y8skhesk

## The image

A multi-story broadsheet, 41 stories from 33 regions, all verified against reports from Reuters, BBC and AP on 28 and 29 November 2026:

- Lead story, hero panel: Myanmar military jets strike a village school in Sinbaungwe, Magway Region. At least 30 killed, including an infant and schoolchildren. Nine rebel fighters also killed. Reported Saturday; the strike itself was Thursday 26 Nov, 3 pm.
- Afghanistan: blast at an explosives depot beside a school in Kunar kills 10 students, over 100 hurt, mostly children. The blast was at 10 am local time, 05:30 UTC.
- Ukraine: Russia says it downed a near-record 1,246 Ukrainian drones overnight, more than 400 aimed at Moscow.
- USA: regulators shut Indiana's United Fidelity Bank on Friday 27 Nov, the biggest US bank failure since 2024, cost $1.83bn. First Citizens takes over the deposits.
- USA: the postponed 100th Macy's Thanksgiving parade is held on Saturday, 100 balloons, 1,000 clowns, LL Cool J and Gloria Gaynor. Postponed from Thursday by a nor'easter, a historic first.
- Gaza: Israeli strike outside a Gaza City clinic kills two MSF staff late Friday 27 Nov. MSF toll now 17.
- Gulf: Saudi defences stop a Houthi cruise missile aimed at Riyadh, the third weapon type in 72 hours.
- Taiwan: local elections in 22 cities and counties, plus a referendum on reversing the nuclear-free policy. China sends 33 warplanes and 8 warships around the island.
- Spain: snap election on Sunday 29 Nov. The conservative People's Party leads, far-right Vox close behind. 38.7m voters.
- Also today (32 briefs, every one dated 27 or 28 Nov right on the brief): Albania protests turn violent in Tirana, Netanyahu offers a unity deal and goes second to Eisenkot, Argentina loses its Falklands drilling bid, Greece rescues 41 migrants off Gavdos with 2 dead, Peru helicopter crash kills 8, Kenya cult leader guilty of 123 more deaths, Brazil rebuffs Macron's "doped" meat remark (27 Nov), Iran's rial nears 3 million per dollar (28 Nov), Kamchatka quake 6.7 with no damage, Google told to halt a Belgium data centre, Canada upholds the Quebec symbols ban, Myanmar rejects parts of the ICJ ruling, Lebanon plans to keep UN troops past December (27 Nov), Trump calls GDP figures fake, Germany passes a record 556bn budget, Wall Street has its best week in over a year (27 Nov), UK benefits still down after a cyber hit, the US disables another Iran blockade ship, Pakistan hails its first astronaut, GB miss the Davis Cup final, Zelensky hits the Trump-Putin friendship, PJ Gallagher dies aged 51, El Nino floods hit Peru and Ecuador, Zapatistas begin a Tour for Life, Victoria landslide ends 12 years of Labor rule, China stocks jump the most in two years (27 Nov), WHO keeps the Congo Ebola emergency, UN warns of famine risk in Sudan, two planes clip wings at Reagan airport, 14 dead on a Canary migrant boat, Pakistan and Turkey back Saudi Arabia, France marches draw 44,500. The footer lists the stories deliberately left out as other days' news: Kuwait drone attack (26 Nov), Bangkok refinery fire (26 Nov), EU budget talks end no deal (26 Nov), Mali toll (24 Nov), Hong Kong fire toll (Nov 2025), UN Emissions Gap Report (21 Oct).
- Plus a world map with 19 labelled places in boxed labels with real leader lines (new in v5: Tehran, Brasilia, Beijing, one per new region), a UTC timeline and a date check.

The pictures are drawn illustrations, labelled as such in the image, not photographs of the events. The broadsheet was composed with PIL; the build script is in `../work/build_broadsheet_v5.py`.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.png`, a 1024 by 1024 image, 316,283 bytes. Node 22, standard library only, no network. Two runs produce byte-identical output (md5 9cd14891aaffebf8c8ebbacc681bf819).

## License

MIT, see LICENSE.
