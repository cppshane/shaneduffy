import { Component, Inject, OnInit } from "@angular/core";
import { DOCUMENT } from "@angular/common";
import { Title } from "@angular/platform-browser";

type SpreadId = "razor" | "panorama" | "cross";
type RazorCut = "timeline" | "tactical";
type SuitKey = "hearts" | "clubs" | "diamonds" | "spades";
type SuitFilter = "all" | SuitKey;

interface Pip {
  rank: string;
  archetype: string;
  hearts: string;
  clubs: string;
  diamonds: string;
  spades: string;
}

interface Line {
  n: string;
  title: string;
  role: string;
  text: string;
  core?: boolean;
}

interface DealtCard {
  n: string;
  name: string;
  core?: boolean;
  area?: string;
}

interface CourtPerson {
  suit: SuitKey;
  glyph: string;
  text: string;
}

interface CourtRank {
  name: string;
  title: string;
  blurb: string;
  people: CourtPerson[];
}

const TIMELINE: Line[] = [
  { n: "1", title: "The Root", role: "Past / catalyst", text: "An earlier event that still matters here." },
  { n: "2", title: "The Pivot", role: "Present / friction", text: "The choice or difficulty you’re dealing with now." },
  { n: "3", title: "The Horizon", role: "Future / vector", text: "A likely outcome if things carry on as they are." },
];

const TACTICAL: Line[] = [
  { n: "1", title: "Situation", role: "The board", text: "What’s happening at the moment?" },
  { n: "2", title: "Obstacle", role: "The block", text: "Who or what is getting in the way?" },
  { n: "3", title: "Advice", role: "The move", text: "Something you could try next." },
];

const PANORAMA: Line[] = [
  { n: "1", title: "Distant Echo", role: "Foundation", text: "An older event or arrangement that helps explain the situation." },
  { n: "2", title: "Recent Ripple", role: "The shift", text: "What changed recently enough to make you ask about it?" },
  { n: "3", title: "The Core", role: "Center", text: "Read the other four cards in relation to this one.", core: true },
  { n: "4", title: "The Undercurrent", role: "Hidden", text: "Something affecting the situation that hasn’t come up yet." },
  { n: "5", title: "The Resolution", role: "Outcome", text: "How things are likely to turn out." },
];

const CROSS: Line[] = [
  { n: "1", title: "Heart of the Matter", role: "Center", text: "Start here with the question as it stands today.", core: true },
  { n: "2", title: "What You Carry", role: "Left", text: "Experience, obligations or resources you bring with you." },
  { n: "3", title: "The Blind Spot", role: "Above", text: "Something you may have overlooked, including what you’re hoping for." },
  { n: "4", title: "The External Force", role: "Right", text: "Another person’s plans or a deadline you have to work around." },
  { n: "5", title: "The Anchor", role: "Below", text: "A practical step you can take with what you have." },
];

@Component({
  selector: "app-cartomancy",
  templateUrl: "./cartomancy.component.html",
  styleUrls: ["./cartomancy.component.css"],
})
export class CartomancyComponent implements OnInit {
  spread: SpreadId = "razor";
  razorCut: RazorCut = "timeline";
  suit: SuitFilter = "all";

  readonly filters: { id: SuitFilter; label: string; glyph: string }[] = [
    { id: "all", label: "All houses", glyph: "" },
    { id: "hearts", label: "Hearts", glyph: "♥" },
    { id: "clubs", label: "Clubs", glyph: "♣" },
    { id: "diamonds", label: "Diamonds", glyph: "♦" },
    { id: "spades", label: "Spades", glyph: "♠" },
  ];

  readonly spreadMeta: Record<SpreadId, { code: string; name: string; best: string }> = {
    razor: {
      code: "01",
      name: "Razor",
      best: "A question about today or the next few days.",
    },
    panorama: {
      code: "02",
      name: "Panorama",
      best: "A situation you want to follow over time, such as a change of job.",
    },
    cross: {
      code: "03",
      name: "Cross",
      best: "Sorting out what’s keeping a situation the way it is.",
    },
  };

  readonly pips: Pip[] = [
    { rank: "A", archetype: "The Seed", hearts: "New affection or a welcome invitation. Sometimes this is a reconciliation.", clubs: "The start of a project you’re keen to take on.", diamonds: "A gift, a payment or a contract to sign.", spades: "A definite ending, sometimes made official in writing." },
    { rank: "2", archetype: "The Mirror", hearts: "Two people feeling the same way, or agreeing to a truce.", clubs: "Two people working through an idea together. They may disagree.", diamonds: "An exchange of money, or two jobs to balance.", spades: "A decision on hold because neither side will say much." },
    { rank: "3", archetype: "The Triad", hearts: "A celebration with friends or a third person who brings two people together.", clubs: "A project is growing and may be pulling you in several directions.", diamonds: "People pooling their skills or money to make something.", spades: "Hurt over a betrayal or something difficult that came out." },
    { rank: "4", archetype: "The Frame", hearts: "The comfort of familiar people and routines. It can be hard to let anyone else in.", clubs: "A warning about dishonesty in the group. Another reading is an enforced rest.", diamonds: "Money put aside, whether for security or because the budget is tight.", spades: "A break in an argument, or time to recover." },
    { rank: "5", archetype: "The Tremor", hearts: "Regret over a loss, sometimes mixed with jealousy.", clubs: "Several people competing for the same thing.", diamonds: "A lean spell or worries about having enough to get by.", spades: "A dispute you might be better off walking away from." },
    { rank: "6", archetype: "The Bridge", hearts: "An old friendship renewed or a kindness remembered.", clubs: "Someone notices work you’ve been doing for a while.", diamonds: "A debt repaid, a fair price or help freely given.", spades: "Leaving a difficult situation. It can also mean a journey." },
    { rank: "7", archetype: "The Veil", hearts: "Wishful thinking, especially about someone you’re attracted to.", clubs: "Having to defend your work or your position.", diamonds: "Savings or other investments that need more time.", spades: "Someone keeping their plans to themselves." },
    { rank: "8", archetype: "The Current", hearts: "Leaving a comfortable arrangement because something is missing.", clubs: "News and deadlines arriving close together.", diamonds: "Regular paid work and the skill that comes with practice.", spades: "Going over the options so often that choosing gets harder." },
    { rank: "9", archetype: "The Threshold", hearts: "The wish card. Read it against the wish you had in mind when you dealt.", clubs: "Nearly finished, though the last part is tiring.", diamonds: "Enough money of your own to live as you please.", spades: "Worry that follows you to bed." },
    { rank: "10", archetype: "The Crescendo", hearts: "Lasting contentment with the people you share your life with.", clubs: "Work has gone well enough that you now have too much of it.", diamonds: "Family assets, an inheritance or a substantial payment.", spades: "A difficult ending that leaves room to start again." },
  ];

  readonly court: CourtRank[] = [
    {
      name: "Jacks",
      title: "The Messengers",
      blurb: "A jack often brings news or represents someone young and on the move.",
      people: [
        { suit: "hearts", glyph: "♥", text: "A romantic admirer or a poetic friend." },
        { suit: "clubs", glyph: "♣", text: "A hustler, a collaborator, or an urgent pitch." },
        { suit: "diamonds", glyph: "♦", text: "A financial courier, a student, a pragmatic helper." },
        { suit: "spades", glyph: "♠", text: "A sharp critic, an observer, or blunt news." },
      ],
    },
    {
      name: "Queens",
      title: "The Vessels",
      blurb: "A queen often knows the people involved well enough to influence a decision.",
      people: [
        { suit: "hearts", glyph: "♥", text: "Empathic confidante. Emotional intelligence." },
        { suit: "clubs", glyph: "♣", text: "Someone who gets people interested in a project and prefers to run it herself." },
        { suit: "diamonds", glyph: "♦", text: "Grounded, sensual, financially sharp, resourceful." },
        { suit: "spades", glyph: "♠", text: "Someone you trust to give you a straight answer." },
      ],
    },
    {
      name: "Kings",
      title: "The Architects",
      blurb: "Look for the person who can give permission, commit money or make the final call.",
      people: [
        { suit: "hearts", glyph: "♥", text: "Warm leader. An emotionally steady mentor or partner." },
        { suit: "clubs", glyph: "♣", text: "Visionary entrepreneur. A bold risk-taker." },
        { suit: "diamonds", glyph: "♦", text: "Someone who handles the budget or keeps a household supplied." },
        { suit: "spades", glyph: "♠", text: "Strategist, judge, or an authority governed by logic." },
      ],
    },
  ];

  constructor(
    private titleService: Title,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit() {
    this.titleService.setTitle("The 52-Card Oracle");
  }

  get meta() {
    return this.spreadMeta[this.spread];
  }

  get fiveOpen(): boolean {
    return this.spread !== "razor";
  }

  get layoutNote(): string {
    if (this.spread === "razor" && this.razorCut === "tactical") {
      return "Deal from left to right for situation, obstacle and advice.";
    }
    if (this.spread === "razor") return "Three cards, left to right. Root, pivot, horizon.";
    if (this.spread === "panorama") return "Lay five in a row. Give the middle card the most weight.";
    return "Place the first card in the center, then deal left, above, right and below.";
  }

  get lines(): Line[] {
    if (this.spread === "panorama") return PANORAMA;
    if (this.spread === "cross") return CROSS;
    return this.razorCut === "tactical" ? TACTICAL : TIMELINE;
  }

  get dealt(): DealtCard[] {
    if (this.spread === "panorama") {
      return [
        { n: "1", name: "Echo" },
        { n: "2", name: "Ripple" },
        { n: "3", name: "Core", core: true },
        { n: "4", name: "Under" },
        { n: "5", name: "End" },
      ];
    }
    if (this.spread === "cross") {
      return [
        { n: "3", name: "Crown", area: "crown" },
        { n: "2", name: "Carry", area: "carry" },
        { n: "1", name: "Heart", area: "heart", core: true },
        { n: "4", name: "Force", area: "force" },
        { n: "5", name: "Anchor", area: "anchor" },
      ];
    }
    if (this.razorCut === "tactical") {
      return [
        { n: "1", name: "Situation" },
        { n: "2", name: "Obstacle" },
        { n: "3", name: "Advice" },
      ];
    }
    return [
      { n: "1", name: "Root" },
      { n: "2", name: "Pivot" },
      { n: "3", name: "Horizon" },
    ];
  }

  meaning(row: Pip): string {
    if (this.suit === "all") return "";
    return row[this.suit];
  }

  choose(next: SpreadId) {
    this.spread = next;
    if (next === "razor") this.razorCut = "timeline";
    const view = this.document.defaultView;
    const stage = this.document.getElementById("stage");
    if (!stage || !view || !view.matchMedia("(max-width: 720px)").matches) return;
    const reduce = view.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
}
