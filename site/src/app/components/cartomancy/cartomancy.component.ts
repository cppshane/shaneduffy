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
    { rank: "A", archetype: "The Seed",
      hearts: "Home, new affection or a love letter. Nearby diamonds bring money or news from afar, clubs suggest a gathering, and spades point to a quarrel.",
      clubs: "A promising enterprise, a peaceful home or money arriving by cheque.",
      diamonds: "A ring, a contract, a valuable gift or cash.",
      spades: "A separation or legal decision. In a question about property, persistence may secure it.",
    },
    { rank: "2", archetype: "The Mirror",
      hearts: "Affection on both sides, sometimes an engagement. Favorable neighbors suggest the couple will have what they need.",
      clubs: "Two people working on an idea. It may be worth keeping their plans quiet for now.",
      diamonds: "An exchange of money. In a love reading, the family may object to the match.",
      spades: "A stalemate, a guarded choice or a move away.",
    },
    { rank: "3", archetype: "The Triad",
      hearts: "A celebration with friends. At a gathering, take care what you say.",
      clubs: "Several ventures getting under way. A partnership or marriage may bring money.",
      diamonds: "People pooling money or skills. At home it can point to a dispute, sometimes a legal one.",
      spades: "A painful truth or separation. A journey is another possibility.",
    },
    { rank: "4", archetype: "The Frame",
      hearts: "Familiar comforts and a reluctance to let anyone new in. In courtship it can mean being hard to please.",
      clubs: "Double-dealing within a group, or a spell of enforced rest.",
      diamonds: "A tight budget or money held in reserve. It can also mean someone has let a confidence slip.",
      spades: "A truce, or time to recover after illness or a difficult period at work.",
    },
    { rank: "5", archetype: "The Tremor",
      hearts: "Regret, uneasiness or jealousy with little to go on.",
      clubs: "Competition for a position, sometimes settled by joining forces.",
      diamonds: "Unexpected business news. A temporary dip may give way to steady growth.",
      spades: "A costly win. A temper or someone else’s interference may be reason to cut your losses.",
    },
    { rank: "6", archetype: "The Bridge",
      hearts: "Courtship and freely given help. Someone generous may be too ready to trust a stranger.",
      clubs: "Recognition or business success after a long stretch of work.",
      diamonds: "Generosity or a debt repaid. In a marriage reading it can suggest an early wedding or hesitation about marrying again.",
      spades: "Leaving trouble behind and getting some rest after hard work.",
    },
    { rank: "7", archetype: "The Veil",
      hearts: "Wishful thinking, or a friend whose affections change.",
      clubs: "Holding your ground with some luck. In courtship there may be a minor disagreement.",
      diamonds: "Slow returns that call for planning. Among people it can mean unkind gossip.",
      spades: "A private plan, a hidden motive or the loss of a friendship.",
    },
    { rank: "8", archetype: "The Current",
      hearts: "Company around a table, a good meal or talk of marriage.",
      clubs: "Messages and deadlines arriving together. Depending on the question, it can mean speculation or affection returned.",
      diamonds: "Skilled work, travel or marriage later in life.",
      spades: "Worry that makes it hard to choose. Look again at the risks of a current undertaking.",
    },
    { rank: "9", archetype: "The Threshold",
      hearts: "The wish card. A desire fulfilled, or the satisfaction of being well regarded.",
      clubs: "Keeping at a difficult job. It can also mean an unexpected inheritance or a choice your friends oppose.",
      diamonds: "Financial independence, an earned comfort or an unexpected payment.",
      spades: "Worry that follows you to bed, sometimes over a loss or a family quarrel.",
    },
    { rank: "10", archetype: "The Crescendo",
      hearts: "Lasting happiness at home. It softens the reading of difficult cards beside it.",
      clubs: "Heavy responsibilities, sometimes the result of sudden wealth.",
      diamonds: "Family wealth, a windfall or a substantial journey.",
      spades: "Grief, confinement or the end of a difficult period. It makes neighboring cards less favorable.",
    },
  ];

  readonly repeatedRanks = [
    { rank: "Aces", pair: "A union. Hearts with clubs suggests agreement, diamonds with spades a difficult match.", three: "Good news after a brief setback.", four: "A major change, sometimes a separation." },
    { rank: "Kings", pair: "A sound business partnership.", three: "A serious undertaking carried through.", four: "Honors, promotion or influential backing." },
    { rank: "Queens", pair: "A shared secret or a quiet rivalry.", three: "Visits and conversation among friends.", four: "A lively gathering or a committee." },
    { rank: "Jacks", pair: "A scheme in the works, or restlessness.", three: "Chatter or friction among acquaintances.", four: "A noisy gathering or several messages at once." },
    { rank: "Tens", pair: "Unexpected luck or a change of work.", three: "Legal or administrative complications.", four: "Wealth and the completion of an undertaking." },
    { rank: "Nines", pair: "Contentment or business settled.", three: "Health, prosperity and happiness.", four: "Events coming together unexpectedly." },
    { rank: "Eights", pair: "A passing fancy or sudden news.", three: "Thoughts of love, marriage or a new tie.", four: "Mixed results on a journey or in a new role." },
    { rank: "Sevens", pair: "Affection on both sides or an unexpected turn.", three: "Regret or tiredness after overdoing it.", four: "Intrigue and competing interests." },
  ];

  readonly court: CourtRank[] = [
    {
      name: "Jacks (knaves)",
      title: "The Messengers",
      blurb: "A jack often brings news or represents someone young and on the move.",
      people: [
        { suit: "hearts", glyph: "♥", text: "A poetic friend or an admirer. Older readings also use this jack for a fair-haired person’s thoughts." },
        { suit: "clubs", glyph: "♣", text: "A clever, dependable collaborator, or the thoughts of a dark-haired person in an older reading." },
        { suit: "diamonds", glyph: "♦", text: "A messenger with practical news, sometimes a relative with an interest in the answer." },
        { suit: "spades", glyph: "♠", text: "A keen observer with a legal or medical turn of mind who waits for a reason to act." },
      ],
    },
    {
      name: "Queens",
      title: "The Vessels",
      blurb: "A queen often knows the people involved well enough to influence a decision.",
      people: [
        { suit: "hearts", glyph: "♥", text: "A loyal friend you can confide in." },
        { suit: "clubs", glyph: "♣", text: "An independent, passionate person whose temper usually passes quickly." },
        { suit: "diamonds", glyph: "♦", text: "Someone good with money who enjoys company and attention." },
        { suit: "spades", glyph: "♠", text: "A perceptive person who speaks frankly. Older readings sometimes assign this card to a widow or rival." },
      ],
    },
    {
      name: "Kings",
      title: "The Architects",
      blurb: "Look for the person who can give permission, commit money or make the final call.",
      people: [
        { suit: "hearts", glyph: "♥", text: "A generous person who lets affection guide a decision." },
        { suit: "clubs", glyph: "♣", text: "A loyal business partner willing to back an idea on principle." },
        { suit: "diamonds", glyph: "♦", text: "A determined planner who builds wealth and resists being crossed." },
        { suit: "spades", glyph: "♠", text: "A judge or other ambitious decision-maker who gives the facts most weight." },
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
