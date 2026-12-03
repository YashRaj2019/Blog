import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "./palette.css";
import "./detail.css";
import "./quad.css";
import "./context.css";
import "./context-enhance.css";
import "./ending.css";
import "./ending-fix.css";

const timeline = [
  [
    "1947",
    "Independence and recognition",
    "Diplomacy",
    "The United States recognises India as an independent state amid decolonisation and competing visions of the postwar order.",
  ],
  [
    "1954",
    "US–Pakistan defence arrangements",
    "Security",
    "Washington’s alliance with Pakistan becomes a lasting source of Indian distrust.",
  ],
  [
    "1962",
    "The Sino-Indian War",
    "Conflict",
    "US emergency assistance creates a short-lived security convergence.",
  ],
  [
    "1971",
    "Bangladesh crisis",
    "Conflict",
    "The war and India–Soviet treaty expose the depth of strategic distance.",
  ],
  [
    "1974",
    "Pokhran-I",
    "Nuclear",
    "India’s first nuclear test triggers technology restrictions and non-proliferation tensions.",
  ],
  [
    "1991",
    "Economic liberalisation",
    "Trade",
    "Reform opens India to greater US investment, commerce and technology exchange.",
  ],
  [
    "1998",
    "Pokhran-II",
    "Nuclear",
    "Sanctions follow, but diplomacy begins a difficult strategic reset.",
  ],
  [
    "1999",
    "Kargil conflict",
    "Conflict",
    "US diplomacy reinforces the principle that the Line of Control should not change by force.",
  ],
  [
    "2000",
    "Clinton’s landmark visit",
    "Summit",
    "The five-day visit publicly marks the strategic transformation.",
  ],
  [
    "2002",
    "GSOMIA",
    "Agreement",
    "A protected baseline for defence information-sharing.",
  ],
  [
    "2004",
    "NSSP",
    "Agreement",
    "A pathway for civil space, high technology and strategic trade.",
  ],
  [
    "2005",
    "Civil nuclear initiative",
    "Agreement",
    "The July 18 statement changes the ceiling on cooperation after decades of estrangement.",
  ],
  [
    "2006",
    "Separation plan",
    "Nuclear",
    "Civil–military separation moves the nuclear initiative toward implementation.",
  ],
  [
    "2016",
    "LEMOA",
    "Defence",
    "Logistics cooperation deepens practical security ties without a treaty alliance.",
  ],
  [
    "2020",
    "BECA",
    "Defence",
    "Geospatial cooperation expands maritime security.",
  ],
  [
    "2023",
    "iCET and INDUS-X",
    "Technology",
    "Technology and innovation move to the centre of the partnership.",
  ],
];
const agreements = [
  ["GSOMIA", "2002", "Information security", "https://www.defense.gov/"],
  ["NSSP", "2004", "Strategic technology roadmap", "https://www.mea.gov.in/"],
  [
    "123 Agreement",
    "2008",
    "Civil nuclear commerce",
    "https://www.congress.gov/crs-product/RL33072",
  ],
  ["LEMOA", "2016", "Logistics access by consent", "https://www.defense.gov/"],
  ["COMCASA", "2018", "Secure communications", "https://www.defense.gov/"],
  ["BECA", "2020", "Geospatial cooperation", "https://www.defense.gov/"],
  [
    "iCET / INDUS-X",
    "2023",
    "Critical technology",
    "https://www.whitehouse.gov/briefing-room/statements-releases/",
  ],
];
function RelationshipContext() {
  return (
    <section className="relationship-context">
      <div>
        <label>RELATIONSHIP STATUS · AN ANALYTICAL FRAME</label>
        <h2>Partners where interests meet. Rivals where choices diverge.</h2>
        <p>
          India and the United States have built a dense partnership across
          defence, technology, trade, maritime security, energy, space and
          education. But the relationship is not a conventional alliance: India
          continues to protect strategic autonomy, diversify partnerships and
          make decisions according to its own national interests.
        </p>
        <p>
          That is why cooperation and friction can exist at the same time. The
          two countries may train together, build technology together and
          coordinate in the Indo-Pacific while disagreeing over Russia, tariffs,
          market access, visas and the limits of American power.
        </p>
        <div className="context-links">
          <a href="https://www.mea.gov.in/" target="_blank">
            MEA record ↗
          </a>
          <a href="https://history.state.gov/countries/india" target="_blank">
            US historical record ↗
          </a>
          <a href="https://crsreports.congress.gov/" target="_blank">
            CRS research ↗
          </a>
        </div>
      </div>
      <aside>
        <span>THE WORKING FORMULA</span>
        <strong>Cooperate without becoming dependent.</strong>
        <small>
          2025–26 developments remain subject to final verification against
          primary documents.
        </small>
      </aside>
    </section>
  );
}
function App() {
  const [filter, setFilter] = useState("All"),
    [open, setOpen] = useState("");
  const shown = timeline.filter((e) => filter === "All" || e[2] === filter);
  return (
    <>
      <header>
        <a className="brand" href="#top">
          FRONTIERS <small>OF POWER</small>
        </a>
        <nav>
          <a href="#context">Context</a>
          <a href="#argument">Argument</a>
          <a href="#timeline">Timeline</a>
          <a href="#agreements">Agreements</a>
          <a href="#wider-context">Wider context</a>
        </nav>
        <a className="cta" href="#agreements" onClick={(event) => { event.preventDefault(); document.getElementById("agreements")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
          References ↗
        </a>
      </header>
      <main id="top">
        <section className="hero">
          <div className="art">
            <div className="globe">
              INDIA
              <br />
              <b>↔</b>
              <br />
              UNITED STATES
            </div>
          </div>
          <label>SPECIAL REPORT · 03 DECEMBER 2026</label>
          <h1>
            India–US Relations
            <br />
            <i>in a Changing</i>
            <br />
            Global Order
          </h1>
          <p className="dek">
            From strategic partnership to global influence — a historical
            journey through mistrust, transformation and multi-alignment.
          </p>
          <div className="meta">
            1947—2026　 ◷ 24 MIN READ　 GEOPOLITICS / ANALYSIS
          </div>
          <a className="scroll" href="#context">
            ↓ Begin the exploration
          </a>
        </section>
        <RelationshipContext />
        <section id="argument" className="thesis">
          <div className="no">01 / CENTRAL ARGUMENT</div>
          <div>
            <p className="lead">
              The distance between New Delhi and Washington has narrowed
              dramatically. It has not disappeared.
            </p>
            <p>
              From the uncertainties of the Cold War to the complexities of a
              multipolar world, India–US relations have moved through diplomatic
              differences, ideological disagreements, nuclear tension and
              strategic convergence.
            </p>
            <p>
              Today, the partnership’s value lies in its ability to convert
              overlapping interests into practical cooperation without erasing
              disagreement.
            </p>
          </div>
          <aside>
            “
            <p>
              The central question is how effectively both countries can shape
              the global order while preserving strategic choice.
            </p>
          </aside>
        </section>
        <section id="timeline" className="module dark">
          <label>02 / HISTORICAL ARCHIVE</label>
          <h2>A relationship in motion</h2>
          <div className="filters">
            {[
              "All",
              "Diplomacy",
              "Agreement",
              "Defence",
              "Nuclear",
              "Technology",
              "Conflict",
              "Summit",
              "Indo-Pacific",
              "Trade",
            ].map((x) => (
              <button
                className={filter === x ? "active" : ""}
                onClick={() => setFilter(x)}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="timeline">
            {shown.map((e) => (
              <div className="event">
                <span>{e[0]}</span>
                <i />
                <div onClick={() => setOpen(open === e[1] ? "" : e[1])}>
                  <small>{e[2]}</small>
                  <h3>
                    {e[1]} <em>{open === e[1] ? "−" : "+"}</em>
                  </h3>
                  {open === e[1] && (
                    <p>
                      {e[3]}
                      <br />
                      <a
                        href="https://history.state.gov/countries/india"
                        target="_blank"
                      >
                        Open source pathway ↗
                      </a>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="agreements" className="module agreements">
          <label>03 / INSTRUMENTS</label>
          <h2>From access to interoperability</h2>
          <p className="module-intro">
            Each instrument adds a layer of trust, access or capability. None
            creates an automatic defence obligation.
          </p>
          <div className="table">
            {agreements.map((a) => (
              <div>
                <strong>
                  {a[0]}
                  <small>{a[2]}</small>
                </strong>
                <span>{a[1]}</span>
                <p>
                  {a[2]} is one part of the partnership’s wider institutional
                  architecture.
                </p>
                <a className="reference-button" href={a[3]} target="_blank">
                  View reference ↗
                </a>
              </div>
            ))}
          </div>
          <p>
            India is a US-designated Major Defense Partner, not a treaty ally or
            NATO member.
          </p>
        </section>
        <QuadSection />
        <StrategicContexts />
        <EndingSection />
      </main>
      <footer>
        FRONTIERS OF POWER · Independent editorial research · Author: Yash Raj
      </footer>
    </>
  );
}
function QuadSection() {
  return (
    <section id="quad" className="quad-section">
      <div className="quad-intro">
        <label>04 / QUAD & INDO-PACIFIC</label>
        <h2>A network for a maritime century</h2>
        <p>
          The Quad—India, the United States, Japan and Australia—is not NATO in
          the Indo-Pacific. Its influence comes from repeated consultation and
          practical cooperation: maritime awareness, resilient supply chains,
          critical technologies, health security and disaster response.
        </p>
        <div className="quad-links">
          <a
            href="https://www.whitehouse.gov/briefing-room/statements-releases/"
            target="_blank"
          >
            White House statements ↗
          </a>
          <a href="https://www.state.gov/" target="_blank">
            US State Department ↗
          </a>
          <a href="https://www.mea.gov.in/" target="_blank">
            MEA sources ↗
          </a>
        </div>
      </div>
      <div className="quad-diagram">
        <svg
          viewBox="0 0 800 470"
          role="img"
          aria-label="Quad and Indo-Pacific strategic diagram"
        >
          <ellipse cx="400" cy="235" rx="315" ry="175" />
          <path d="M155 235 Q400 65 645 235 Q400 405 155 235" />
          <path d="M155 235 Q400 405 645 235" />
          <line x1="155" y1="235" x2="645" y2="235" />
          <circle className="qnode india" cx="155" cy="235" r="25" />
          <circle className="qnode usa" cx="400" cy="80" r="25" />
          <circle className="qnode japan" cx="645" cy="235" r="25" />
          <circle className="qnode aus" cx="400" cy="390" r="25" />
          <text x="112" y="290">
            INDIA
          </text>
          <text x="354" y="45">
            UNITED STATES
          </text>
          <text x="618" y="290">
            JAPAN
          </text>
          <text x="370" y="445">
            AUSTRALIA
          </text>
          <text x="315" y="230">
            INDO–PACIFIC
          </text>
          <text x="330" y="255">
            coordination
          </text>
        </svg>
        <div className="quad-key">
          <span>● member node</span>
          <span>— practical cooperation</span>
          <span>○ wider maritime theatre</span>
        </div>
      </div>
      <div className="indo-grid">
        <article>
          <b>MARITIME SECURITY</b>
          <h3>Sea lanes are strategic infrastructure</h3>
          <p>
            The Indian Ocean links energy, trade and naval mobility.
            Information-sharing and maritime domain awareness can reduce
            uncertainty without requiring a treaty.
          </p>
        </article>
        <article>
          <b>SUPPLY CHAINS</b>
          <h3>Resilience beyond a China-only frame</h3>
          <p>
            Critical minerals, semiconductors, batteries and trusted
            telecommunications turn economic geography into a strategic
            question.
          </p>
        </article>
        <article>
          <b>INDIA’S POSITION</b>
          <h3>Multi-alignment with a coastline</h3>
          <p>
            India can cooperate with the Quad while retaining relationships with
            Russia, BRICS, the Gulf and the wider Global South.
          </p>
        </article>
      </div>
    </section>
  );
}
function EndingSection(){return <section className="ending"><div className="ending-copy"><label>CONCLUSION · THE UNFINISHED PARTNERSHIP</label><h2>From mistrust to influence—without becoming an alliance.</h2><p>India and the United States have travelled a long distance since 1947. The relationship has moved through non-alignment, nuclear disagreement, economic opening, defence cooperation and technology partnership.</p><p>Its future will not be decided by the disappearance of differences. It will be decided by whether both countries can make cooperation durable while allowing each other strategic choice.</p><div className="ending-rule"/><strong>India’s place in the emerging order will depend on its ability to be useful to many powers and dependent on none.</strong><div className="ending-actions"><a href="#top">Back to beginning ↑</a><a href="https://www.mea.gov.in/" target="_blank">Research sources ↗</a></div></div><div className="ending-visuals"><figure><img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1000&q=80" alt="Satellite view of a connected world"/><figcaption>Interdependence is strategic geography.</figcaption></figure><figure><img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=80" alt="Ocean horizon representing the Indo-Pacific"/><figcaption>The horizon remains open.</figcaption></figure></div></section>}
function StrategicContexts() {
  const cards = [
    [
      "05",
      "Trade & economic relations",
      "Trade creates ballast through goods, services and investment, while tariffs, agriculture, market access and digital rules create friction.",
      "Why it matters: commerce turns strategic intent into jobs, capital and supply-chain choices. The unresolved question is how to expand market access without making domestic politics invisible.",
      "Watch: goods and services balances, investment flows, technology transfer and the terms of future trade negotiations.",
    ],
    [
      "06",
      "Defence & security",
      "The relationship has moved from limited contact to exercises, logistics, secure communications and geospatial cooperation.",
      "Why it matters: LEMOA, COMCASA and BECA create habits of interoperability while India remains outside a treaty alliance.",
      "Watch: co-production, maintenance capacity, exercises, maritime awareness and the balance between access and autonomy.",
    ],
    [
      "07",
      "Technology & innovation",
      "Semiconductors, AI, quantum systems, space and defence start-ups now define the next layer of partnership.",
      "Why it matters: critical technology is becoming infrastructure for economic power, military capability and resilience.",
      "Watch: whether announcements become laboratories, factories, talent networks and deployable systems.",
    ],
    [
      "08",
      "Energy & climate",
      "Civil nuclear history now sits beside solar manufacturing, clean energy, LNG, climate finance and energy security.",
      "Why it matters: India’s growth and the global transition require reliable, affordable energy as well as lower emissions.",
      "Watch: finance, regulation, nuclear implementation, renewables, storage and vulnerability to maritime shocks.",
    ],
    [
      "09",
      "People & education",
      "Students, universities, researchers, entrepreneurs and the diaspora make the relationship socially durable.",
      "Why it matters: human networks create continuity beyond leaders and formal agreements.",
      "Watch: student mobility, research collaboration, skilled migration, visas and the politics of the diaspora.",
    ],
    [
      "10",
      "Strategic autonomy",
      "India can cooperate with Washington while retaining relationships with Russia, BRICS, the Gulf and the Global South.",
      "Why it matters: autonomy is not isolation; it is the ability to choose partners issue by issue.",
      "Watch: how India manages defence dependence, sanctions risk and diplomatic room during crises.",
    ],
    [
      "11",
      "China & power transition",
      "China’s rise is an important context, but India–US relations cannot be reduced to a single balancing exercise.",
      "Why it matters: border tensions, maritime competition and supply-chain dependence connect the bilateral relationship to a wider power transition.",
      "Watch: whether cooperation produces public goods or becomes an exclusively military response to Beijing.",
    ],
    [
      "12",
      "Global order",
      "The relationship reflects a move from bipolarity and unipolarity toward a more contested, networked multipolar order.",
      "Why it matters: India and the US are negotiating not only a partnership but also the rules and institutions of the next system.",
      "Watch: the G20, BRICS, the Global South, multilateral reform and the limits of power politics.",
    ],
  ];
  return (
    <section id="wider-context" className="strategic-contexts">
      <label>05–12 / THE WIDER CONTEXT</label>
      <h2>Eight lenses for reading the partnership</h2>
      <div className="context-cards">
        {cards.map((c) => (
          <article>
            <span>{c[0]}</span>
            <h3>{c[1]}</h3>
            <p>{c[2]}</p>
            <div className="context-detail">
              <b>WHY IT MATTERS</b>
              <p>{c[3]}</p>
              <b>WHAT TO WATCH</b>
              <p>{c[4]}</p>
            </div>
            <a href="https://www.mea.gov.in/" target="_blank">
              Reference pathway ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
createRoot(document.getElementById("root")!).render(
  <>
    <App />
  </>,
);
