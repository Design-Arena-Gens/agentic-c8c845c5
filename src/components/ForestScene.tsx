"use client";

import { useState } from "react";

type TreeProfile = {
  id: string;
  name: string;
  species: string;
  ugliness: string;
  beauty: string;
  textures: string[];
  gradient: string;
  uglyScore: number;
  beautyScore: number;
  rings: number;
  tilt: string;
  footnote: string;
};

const treeProfiles: TreeProfile[] = [
  {
    id: "gnarled-matriarch",
    name: "Gnarled Matriarch",
    species: "Warped Cedar",
    ugliness:
      "Bark spirals bruise into violet knots, every scar a stubborn memory clinging to the trunk.",
    beauty:
      "Shelters a velvet moss amphitheater where sunbeams stage golden concerts for patient robins.",
    textures: [
      "Hollow echo chamber for midnight owls",
      "Ferns sprouting from old lightning wounds",
      "Roots laced with quartz-veined soil",
    ],
    gradient: "from-emerald-500/40 via-lime-200/30 to-emerald-700/40",
    uglyScore: 84,
    beautyScore: 93,
    rings: 213,
    tilt: "leans 9° toward the story brook",
    footnote:
      "Local hikers tuck secret wishes inside her hollows every solstice dusk.",
  },
  {
    id: "lopsided-dreamer",
    name: "Lopsided Dreamer",
    species: "Soft-Needle Pine",
    ugliness:
      "Crown droops like a soaked feather, branches tangled in unapologetic elbows.",
    beauty:
      "Projects perfect crescent shadows on the forest floor, guiding fireflies into safe flight lanes.",
    textures: [
      "Sap drips that crystallize into amber bells",
      "Needles whisper scales in 5/4 rhythm",
      "Knots shaped like sleeping foxes",
    ],
    gradient: "from-emerald-400/40 via-teal-200/25 to-sky-300/40",
    uglyScore: 71,
    beautyScore: 88,
    rings: 147,
    tilt: "sways 14° chasing moonlight",
    footnote:
      "Night campers chart constellations by tracing the tilt of its highest branch.",
  },
  {
    id: "scorched-survivor",
    name: "Scorched Survivor",
    species: "Charred Birch",
    ugliness:
      "Jagged bark flakes off in charcoal scrolls, trunk split open like a healed seam.",
    beauty:
      "Nurtures neon-green lichens that glow softly whenever storms grumble over the valley.",
    textures: [
      "Iridescent beetle boroughs",
      "New shoots threaded through burn marks",
      "Sap smells of smoked cedar and honey",
    ],
    gradient: "from-amber-400/45 via-orange-100/40 to-emerald-400/35",
    uglyScore: 92,
    beautyScore: 95,
    rings: 89,
    tilt: "stretches 4° toward the rekindled sun",
    footnote:
      "Fire wardens use this trunk to teach apprentices how resilience ages gracefully.",
  },
  {
    id: "laughing-twins",
    name: "Laughing Twins",
    species: "Siamese Aspen",
    ugliness:
      "Two trunks fused clumsily, bark puckered where they argue over who gets the sunlight.",
    beauty:
      "Their intertwined canopy sways in duet, flinging mirrored patterns across the forest pond.",
    textures: [
      "Mirrored leaf freckles that change daily",
      "Shared heartbeat audible against the bark",
      "Mushrooms growing like audience chairs",
    ],
    gradient: "from-emerald-500/35 via-sky-200/30 to-emerald-600/35",
    uglyScore: 78,
    beautyScore: 90,
    rings: 132,
    tilt: "weaves 6° around each other",
    footnote:
      "Old storytellers swear the trunks giggle whenever wolves harmonize at night.",
  },
];

const observationNotes = [
  {
    icon: "🌫️",
    title: "Mist Sketches",
    detail:
      "Dawn vapor outlines crooked branches like apology letters the river sends upstream.",
  },
  {
    icon: "🦋",
    title: "Moth Choreography",
    detail:
      "Bruised bark patterns attract lunar moths that rehearse gentle spirals after sunset.",
  },
  {
    icon: "🎨",
    title: "Feral Palette",
    detail:
      "Decaying leaves sprinkle copper freckles over the moss, toning down emerald arrogance.",
  },
];

const rewildingRituals = [
  {
    window: "Sunrise",
    focus: "Mist weaving",
    detail: "Guide the fog through hollow trunks to moisturize the stubborn scars.",
  },
  {
    window: "Midday",
    focus: "Canopy chorus",
    detail:
      "Let songbirds modulate between major and minor to keep the forest honest.",
  },
  {
    window: "Blue hour",
    focus: "Bioluminal check-in",
    detail:
      "Chart the lichen glow—any dimming signals a story that still needs telling.",
  },
];

const soundScapes = [
  {
    label: "Wind hum",
    note: "A low E that relaxes by half a step whenever rain approaches.",
  },
  {
    label: "Root whispers",
    note: "Crackling clicks reminiscent of vinyl static slowed to moss tempo.",
  },
  {
    label: "Owls overtones",
    note: "Layered thirds drifting through cavities, a lullaby for nervous saplings.",
  },
];

export default function ForestScene() {
  const [showBeauty, setShowBeauty] = useState(false);

  const narrative = showBeauty
    ? "Flip the script: what looks awkward also houses choreography, glow, and secret orchestras."
    : "First impressions sting—warped silhouettes, blistered bark, and branches that refuse polite symmetry.";

  const scoreLabel = showBeauty ? "Hidden Beauty Index" : "Perceived Ugliness Index";

  return (
    <section className="relative isolate w-full overflow-hidden rounded-[44px] border border-emerald-200/60 bg-white/75 p-8 shadow-2xl shadow-emerald-700/10 backdrop-blur-xl sm:p-12 lg:p-16">
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(120%_140%_at_0%_0%,rgba(16,185,129,0.20),transparent_60%),radial-gradient(120%_120%_at_100%_0%,rgba(253,230,138,0.28),transparent_60%),radial-gradient(100%_100%_at_50%_100%,rgba(125,211,252,0.24),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-4 -z-10 rounded-[36px] border border-emerald-300/40 bg-white/40 shadow-inner shadow-emerald-800/5" />

      <header className="relative z-10 flex flex-col gap-6 text-emerald-950">
        <div className="inline-flex w-fit items-center gap-3 rounded-full border border-emerald-400/50 bg-emerald-50/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.38em] text-emerald-700/80">
          <span>Ugly Trees</span>
          <span className="h-1 w-12 rounded-full bg-emerald-400/60" />
          <span>Beautiful Forest</span>
        </div>
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-emerald-950 sm:text-5xl lg:text-[3.35rem]">
            The imperfect pillars holding together a quietly luminous woodland.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-emerald-900/80 sm:text-lg">
            Walk past the postcard pines and you will meet trunks that bend weird,
            glow oddly, and hum off-key. They are the honest skeleton of this forest—
            stubborn, caring, and splendid in the most unconventional ways.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-emerald-900/80">{narrative}</p>
          <button
            type="button"
            onClick={() => setShowBeauty((prev) => !prev)}
            className="group inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/60 bg-white/70 px-5 py-2 text-sm font-semibold text-emerald-800 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-600/70 hover:bg-emerald-50 hover:shadow-lg hover:shadow-emerald-300/30"
          >
            <span className="text-lg leading-none group-hover:scale-110">
              {showBeauty ? "🌲" : "✨"}
            </span>
            {showBeauty ? "Show the scars again" : "Reveal the hidden glow"}
          </button>
        </div>
      </header>

      <div className="relative z-10 mt-12 grid gap-6 lg:grid-cols-2">
        {treeProfiles.map((tree) => {
          const scoreValue = showBeauty ? tree.beautyScore : tree.uglyScore;

          return (
            <article
              key={tree.id}
              className="group relative overflow-hidden rounded-[32px] border border-emerald-300/30 bg-white/85 p-6 shadow-xl shadow-emerald-900/5 transition-transform duration-500 hover:-translate-y-1.5 lg:p-8"
            >
              <div
                className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${tree.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <div className="flex flex-wrap items-start justify-between gap-4 text-emerald-950">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-emerald-800/60">
                    Aversion study
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {tree.name}
                  </h2>
                  <p className="text-sm text-emerald-900/70">{tree.species}</p>
                </div>
                <div className="flex flex-col items-end gap-2 text-right">
                  <span className="rounded-full bg-emerald-500/15 px-4 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.34em] text-emerald-700">
                    {showBeauty ? "Gentle awe" : "Brutal honesty"}
                  </span>
                  <span className="text-3xl font-semibold text-emerald-900">
                    {scoreValue}
                    <span className="ml-1 text-base font-normal text-emerald-800/70">
                      /100
                    </span>
                  </span>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-emerald-900/80 sm:text-base">
                {showBeauty ? tree.beauty : tree.ugliness}
              </p>

              <ul className="mt-6 grid gap-3 text-sm text-emerald-900/75">
                {tree.textures.map((texture) => (
                  <li
                    key={texture}
                    className="flex items-center gap-3 rounded-2xl border border-emerald-300/30 bg-emerald-50/50 px-4 py-2"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-semibold text-emerald-700">
                      •
                    </span>
                    <span>{texture}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-emerald-900/60">
                <span className="rounded-full bg-emerald-500/12 px-4 py-1">
                  {tree.rings} rings logged
                </span>
                <span className="rounded-full bg-emerald-500/12 px-4 py-1">
                  {tree.tilt}
                </span>
              </div>

              <p className="mt-4 text-xs leading-5 text-emerald-900/60">{tree.footnote}</p>

              <div className="mt-6">
                <div className="flex items-center justify-between text-[0.6rem] font-semibold uppercase tracking-[0.34em] text-emerald-900/60">
                  <span>{scoreLabel}</span>
                  <span>{scoreValue}/100</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-emerald-900/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-amber-300 transition-all duration-500"
                    style={{ width: `${Math.min(Math.max(scoreValue, 0), 100)}%` }}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section className="relative z-10 mt-14">
        <h2 className="text-xs font-semibold uppercase tracking-[0.42em] text-emerald-900/60">
          Field notebook
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {observationNotes.map((note) => (
            <div
              key={note.title}
              className="flex flex-col gap-3 rounded-3xl border border-emerald-300/30 bg-emerald-50/60 p-6 text-emerald-900 shadow-inner shadow-emerald-600/10"
            >
              <span className="text-3xl">{note.icon}</span>
              <h3 className="text-lg font-semibold tracking-tight">{note.title}</h3>
              <p className="text-sm leading-6 text-emerald-900/75">{note.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mt-14 grid gap-6 lg:grid-cols-[1.35fr,1fr]">
        <div className="flex flex-col gap-6 rounded-3xl border border-emerald-300/30 bg-white/80 p-6 shadow-xl shadow-emerald-800/5 sm:p-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold tracking-tight text-emerald-950">
              Rewilding rituals
            </h3>
            <span className="rounded-full bg-emerald-500/15 px-4 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.34em] text-emerald-800">
              Daily cadence
            </span>
          </div>
          <ul className="space-y-4">
            {rewildingRituals.map((ritual) => (
              <li
                key={ritual.window}
                className="rounded-[24px] border border-emerald-300/30 bg-emerald-50/60 p-4"
              >
                <div className="flex flex-col gap-1 text-emerald-900">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.34em] text-emerald-800/70">
                    <span>{ritual.window}</span>
                    <span>{ritual.focus}</span>
                  </div>
                  <p className="text-sm leading-6 text-emerald-900/75">{ritual.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5 rounded-3xl border border-emerald-300/30 bg-emerald-50/70 p-6 shadow-xl shadow-emerald-800/5 sm:p-8">
          <h3 className="text-xl font-semibold tracking-tight text-emerald-950">
            Sound chart
          </h3>
          <ul className="space-y-4 text-sm text-emerald-900/75">
            {soundScapes.map((sound) => (
              <li
                key={sound.label}
                className="rounded-2xl border border-emerald-300/30 bg-white/80 px-4 py-3 shadow-inner shadow-emerald-600/10"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-emerald-800/70">
                  {sound.label}
                </p>
                <p className="mt-1 leading-6">{sound.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-auto rounded-2xl border border-emerald-300/40 bg-gradient-to-br from-emerald-500/20 via-emerald-200/25 to-white/60 px-4 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-emerald-900/70">
            Trust the crooked resonance; the forest sings through fractures.
          </div>
        </div>
      </section>

      <footer className="relative z-10 mt-16 flex flex-col items-start gap-4 rounded-[28px] border border-emerald-400/40 bg-emerald-500/15 px-6 py-5 text-sm text-emerald-950 shadow-inner shadow-emerald-800/10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl leading-6">
          Every so-called ugly tree performs quiet maintenance: cradling moss,
          cranking oxygen, and offering crooked shelters for the shyest creatures.
          Celebrate their uneven grace before you leave.
        </p>
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/40 bg-white/80 px-5 py-2 text-xs font-semibold uppercase tracking-[0.34em] text-emerald-800">
          <span>Take nothing</span>
          <span className="h-1 w-10 rounded-full bg-emerald-500/60" />
          <span>Leave gratitude</span>
        </div>
      </footer>
    </section>
  );
}
