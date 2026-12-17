/* r.World US Reuse Legislation Map: Webflow version (plain JS, no modules).
 * Paste inside a script tag (Page Settings > Custom Code > Before body end tag, or an Embed element).
 * To update the map: edit MAP_CATEGORIES / STATE_STATUSES / WASH_HUBS below.
 * The state SVG is loaded from the URL in data-svg-src on #reuse-map (see map-embed.html),
 * or skipped if you paste the SVG inline inside #reuse-map. */
(function () {
const MAP_CATEGORIES = [
  {
    id: "passed",
    label: "EPR Legislation Passed (7 states) as of [month 2026]",
    color: "#8a2be2", // r.World Purple
    description: "Extended Producer Responsibility legislation enacted requiring reuse infrastructure."
  },
  {
    id: "pending",
    label: "Bills Introduced / In Process (12+ states)",
    color: "#ff0099", // r.World Magenta
    description: "Active EPR or reuse legislation currently introduced or moving through committee."
  },
  {
    id: "other",
    label: "Other States",
    color: "#d5dae0", // Neutral Slate Grey with clear visibility against white
    description: "Monitoring reuse policy or preparing legislation."
  }
];

const STATE_STATUSES = {
  // Enacted / Passed EPR Laws (7 states)
  ca: "passed",
  co: "passed",
  me: "passed",
  or: "passed",
  mn: "passed",
  md: "passed",
  wa: "passed",

  // Bills Introduced / In Process (12 states)
  ct: "pending",
  ga: "pending",
  hi: "pending",
  il: "pending",
  ma: "pending",
  ne: "pending",
  nj: "pending",
  ny: "pending",
  nc: "pending",
  ri: "pending",
  tn: "pending",
  wi: "pending"
};

const WASH_HUBS = [
  { id: "la", name: "Los Angeles", x: 86, y: 355 },
  { id: "sf", name: "San Francisco Bay Area", x: 38, y: 257 },
  { id: "den", name: "Denver", x: 328, y: 258 },
  { id: "msp", name: "Minneapolis", x: 526, y: 150 },
  { id: "dc", name: "Baltimore / D.C.", x: 804, y: 249 }
];

const STATE_NAMES = {
  al: "Alabama", ak: "Alaska", az: "Arizona", ar: "Arkansas", ca: "California",
  co: "Colorado", ct: "Connecticut", de: "Delaware", dc: "District of Columbia",
  fl: "Florida", ga: "Georgia", hi: "Hawaii", id: "Idaho", il: "Illinois",
  in: "Indiana", ia: "Iowa", ks: "Kansas", ky: "Kentucky", la: "Louisiana",
  me: "Maine", md: "Maryland", ma: "Massachusetts", mi: "Michigan", mn: "Minnesota",
  ms: "Mississippi", mo: "Missouri", mt: "Montana", ne: "Nebraska", nv: "Nevada",
  nh: "New Hampshire", nj: "New Jersey", nm: "New Mexico", ny: "New York",
  nc: "North Carolina", nd: "North Dakota", oh: "Ohio", ok: "Oklahoma", or: "Oregon",
  pa: "Pennsylvania", ri: "Rhode Island", sc: "South Carolina", sd: "South Dakota",
  tn: "Tennessee", tx: "Texas", ut: "Utah", vt: "Vermont", va: "Virginia",
  wa: "Washington", wv: "West Virginia", wi: "Wisconsin", wy: "Wyoming"
};

const RWORLD_LOGO_PATHS = `
<path d="M63.2319 0C36.2623 0 14.3432 21.6161 13.7372 48.3836C10.8079 48.7877 8.58569 51.3129 8.58569 54.2422C8.58569 57.5755 11.2119 60.2018 14.5453 60.2018C17.8786 60.2018 20.5048 57.5755 20.5048 54.2422C20.5048 51.4139 18.4846 48.9897 15.8584 48.3836C15.9594 42.3231 17.1715 36.4645 19.5957 30.909C22.02 25.2524 25.3533 20.2019 29.6967 15.8585C34.0401 11.5151 39.0906 8.08077 44.7472 5.75755C50.6057 3.33332 56.7673 2.02019 63.1309 2.02019C69.4945 2.02019 75.7571 3.23231 81.5147 5.75755C87.1712 8.18178 92.2217 11.5151 96.5651 15.8585C100.909 20.2019 104.343 25.2524 106.666 30.909C107.474 32.7271 108.08 34.6463 108.585 36.5655C109.292 36.3635 109.898 36.1615 110.605 36.0605C105.151 15.2525 85.9591 0 63.2319 0Z" class="wash-hub-path" fill="white"/>
<path d="M5.65654 60.3037H0V49.4956C0 43.233 5.15149 38.0815 11.4141 38.0815V43.7381C8.18178 43.7381 5.55553 46.3643 5.55553 49.5966V60.3037H5.65654Z" class="wash-hub-path" fill="white"/>
<path d="M65.2522 38.0815C58.9896 38.0815 53.8381 43.233 53.8381 49.4956C53.8381 55.7582 58.9896 60.9097 65.2522 60.9097C71.5148 60.9097 76.6663 55.7582 76.6663 49.4956C76.6663 43.233 71.5148 38.0815 65.2522 38.0815ZM65.2522 55.3542C62.0199 55.3542 59.3937 52.7279 59.3937 49.4956C59.3937 46.2633 62.0199 43.6371 65.2522 43.6371C68.4845 43.6371 71.1108 46.2633 71.1108 49.4956C71.1108 52.7279 68.4845 55.3542 65.2522 55.3542Z" class="wash-hub-path" fill="white"/>
<path d="M98.7874 31.1118H93.1309V60.2026H98.7874V31.1118Z" class="wash-hub-path" fill="white"/>
<path d="M46.1613 52.2223C46.1613 53.9395 44.7472 55.3536 43.03 55.3536C41.3129 55.3536 39.8987 53.9395 39.8987 52.2223V38.687H34.3432V52.1213C34.3432 53.8385 32.9291 55.2526 31.2119 55.2526C29.4947 55.2526 28.0806 53.8385 28.0806 52.1213V38.687H22.4241V52.1213C22.4241 56.9698 26.3634 60.9091 31.2119 60.9091C33.5351 60.9091 35.5553 60.0001 37.1715 58.5859C38.6866 60.0001 40.8078 60.9091 43.1311 60.9091C47.9795 60.9091 51.9189 56.9698 51.9189 52.1213V38.687H46.2624V52.2223H46.1613Z" class="wash-hub-path" fill="white"/>
<path d="M78.6868 49.4951V60.3031H84.3433V49.4951C84.3433 46.2628 86.9696 43.6365 90.2019 43.6365H91.212V37.98H90.2019C83.8383 38.081 78.6868 43.2325 78.6868 49.4951Z" class="wash-hub-path" fill="white"/>
<path d="M117.979 31.1113V39.8992C116.464 38.6871 114.141 37.98 112.121 37.98C105.858 37.98 100.707 43.1315 100.707 49.3941C100.707 54.7476 104.343 59.192 109.292 60.5051C108.686 63.0304 107.878 65.4546 106.868 67.8788C104.444 73.5354 101.111 78.5859 96.7673 82.9293C92.4238 87.2727 87.3734 90.707 81.7168 93.0303C75.8583 95.4545 69.6967 96.7676 63.3331 96.7676C56.9694 96.7676 50.7068 95.5555 44.9493 93.0303C39.2928 90.606 34.2423 87.2727 29.8989 82.9293C25.5554 78.5859 22.1211 73.5354 19.7979 67.8788C18.9898 65.8587 18.2827 63.8385 17.6767 61.7173C17.0706 62.0203 16.3636 62.2223 15.6565 62.3233C21.212 83.5354 40.4039 98.9898 63.232 98.9898C86.6663 98.9898 106.262 82.7273 111.414 60.9092C111.717 60.9092 111.919 60.9092 112.222 60.9092C118.484 60.9092 123.636 55.7577 123.636 49.4951V31.1113H117.979ZM112.222 55.3537C108.989 55.3537 106.363 52.7274 106.363 49.4951C106.363 46.2628 108.989 43.6365 112.222 43.6365C115.454 43.6365 118.08 46.2628 118.08 49.4951C117.979 52.7274 115.454 55.3537 112.222 55.3537Z" class="wash-hub-path" fill="white"/>
<path d="M36.768 72.0197C36.768 70.3025 38.0811 69.1914 39.6973 69.1914C40.1013 69.1914 40.6064 69.2924 40.9094 69.3934L40.5054 70.7066C40.3033 70.6055 39.8993 70.6055 39.5963 70.6055C38.7882 70.6055 38.2831 71.2116 38.2831 72.0197V76.7671H36.667V72.0197H36.768Z" class="wash-hub-path" fill="white"/>
<path d="M41.4146 72.2217C41.4146 70.2015 42.7277 69.1914 44.3438 69.1914C45.96 69.1914 47.2731 70.3025 47.2731 72.0197V73.6358H43.0307V73.9389C43.0307 75.05 43.6368 75.656 44.5458 75.656C45.2529 75.656 45.859 75.555 46.566 75.353L46.8691 76.7671C46.061 77.0702 45.4549 77.1712 44.5458 77.1712C42.6267 77.1712 41.4146 76.0601 41.4146 74.0399V72.2217ZM45.5559 72.3227V72.0197C45.5559 71.2116 45.0509 70.7066 44.2428 70.7066C43.5358 70.7066 42.9297 71.2116 42.9297 72.1207V72.3227H45.5559Z" class="wash-hub-path" fill="white"/>
<path d="M48.5862 69.3936H50.2023V73.838C50.2023 74.9491 50.7074 75.5552 51.5155 75.5552C52.3235 75.5552 52.8286 74.9491 52.8286 73.838V69.3936H54.5458V73.939C54.5458 75.9592 53.2326 76.9693 51.6165 76.9693C50.0003 76.9693 48.6872 75.9592 48.6872 73.939V69.3936H48.5862Z" class="wash-hub-path" fill="white"/>
<path d="M55.9603 75.1514C56.5663 75.3534 57.2734 75.4544 57.8794 75.4544C58.4855 75.4544 58.9905 75.1514 58.9905 74.6464C58.9905 73.2322 55.8592 73.7373 55.8592 71.212C55.8592 69.9999 56.8693 69.0908 58.4855 69.0908C59.1926 69.0908 59.7986 69.1918 60.5057 69.3938L60.1017 70.808C59.5966 70.606 59.0916 70.505 58.4855 70.505C57.7784 70.505 57.5764 70.808 57.5764 71.212C57.5764 72.5251 60.7077 71.9191 60.7077 74.6464C60.7077 75.7575 59.7986 76.8686 57.8794 76.8686C57.0714 76.8686 56.3643 76.7676 55.6572 76.4645L55.9603 75.1514Z" class="wash-hub-path" fill="white"/>
<path d="M64.2423 72.2223H65.4544V71.9192C65.4544 71.1111 65.0503 70.6061 64.2423 70.6061C63.5352 70.6061 62.9291 70.8081 62.2221 71.0101L61.818 69.697C62.6261 69.495 63.3332 69.293 64.1413 69.293C65.8584 69.293 66.9695 70.4041 66.9695 72.0202V74.5455C66.9695 75.9596 65.6564 77.0707 64.1413 77.0707C62.5251 77.0707 61.313 75.9596 61.313 74.5455C61.414 73.0303 62.6261 72.2223 64.2423 72.2223ZM64.2423 75.5556C64.9493 75.5556 65.3534 75.0505 65.3534 74.5455V73.5354H64.1413C63.3332 73.5354 63.0302 74.0404 63.0302 74.5455C63.1312 75.0505 63.5352 75.5556 64.2423 75.5556Z" class="wash-hub-path" fill="white"/>
<path d="M68.2827 66.3631L69.9999 66.0601V69.4944C70.3029 69.2924 70.909 69.0903 71.515 69.0903C73.0302 69.0903 74.4443 70.1004 74.4443 72.2216V73.8378C74.4443 75.858 73.0302 76.9691 71.414 76.9691C69.7979 76.9691 68.3837 75.858 68.3837 73.8378V66.3631H68.2827ZM71.313 75.555C72.1211 75.555 72.6261 74.9489 72.6261 73.8378V72.4237C72.6261 71.1105 72.0201 70.7065 71.313 70.7065C70.808 70.7065 70.4039 70.9085 69.9999 71.1105V73.9388C69.9999 74.9489 70.5049 75.555 71.313 75.555Z" class="wash-hub-path" fill="white"/>
<path d="M75.7581 66.4642L77.4752 66.1611V76.7671H75.7581V66.4642Z" class="wash-hub-path" fill="white"/>
<path d="M78.8892 72.2217C78.8892 70.2015 80.2023 69.1914 81.8184 69.1914C83.4346 69.1914 84.7477 70.3025 84.7477 72.0197V73.6358H80.5053V73.9389C80.5053 75.05 81.1114 75.656 82.0205 75.656C82.7275 75.656 83.3336 75.555 84.0407 75.353L84.3437 76.7671C83.5356 77.0702 82.9295 77.1712 82.0205 77.1712C80.1013 77.1712 78.8892 76.0601 78.8892 74.0399V72.2217ZM83.1316 72.3227V72.0197C83.1316 71.2116 82.6265 70.7066 81.8184 70.7066C81.1114 70.7066 80.5053 71.2116 80.5053 72.1207V72.3227H83.1316Z" class="wash-hub-path" fill="white"/>
<path d="M85.96 75.1514C86.5661 75.3534 87.2731 75.4544 87.8792 75.4544C88.4853 75.4544 88.9903 75.1514 88.9903 74.6464C88.9903 73.2322 85.859 73.7373 85.859 71.212C85.859 69.9999 86.8691 69.0908 88.4852 69.0908C89.1923 69.0908 89.7984 69.1918 90.5054 69.3938L90.1014 70.808C89.5964 70.606 89.0913 70.505 88.4852 70.505C87.7782 70.505 87.5762 70.808 87.5762 71.212C87.5762 72.5251 90.7075 71.9191 90.7075 74.6464C90.7075 75.7575 89.7984 76.8686 87.8792 76.8686C87.0711 76.8686 86.3641 76.7676 85.657 76.4645L85.96 75.1514Z" class="wash-hub-path" fill="white"/>
<path d="M125.758 33.6361V31.616H125.051V31.2119H126.97L126.869 31.616H126.162V33.6361H125.758ZM129.394 33.6361L129.192 31.919L128.687 33.3331H128.283L127.778 31.919L127.576 33.6361H127.172L127.475 31.2119H127.98L128.586 32.7271L129.192 31.2119H129.697L130 33.6361H129.394Z" class="wash-hub-path" fill="white"/>
`.trim();

function initReuseMap() {
  const mapSvg = document.querySelector(".reuse-map-svg");
  const legendContainer = document.getElementById("reuse-map-legend");
  if (!mapSvg) return;

  const stateElements = mapSvg.querySelectorAll("[data-state]");

  // Color each state based on STATE_STATUSES and MAP_CATEGORIES
  stateElements.forEach((el) => {
    const code = el.getAttribute("data-state")?.toLowerCase();
    const status = STATE_STATUSES[code] || "other";
    el.classList.add(`status-${status}`);
    const cat = MAP_CATEGORIES.find((c) => c.id === status);
    if (cat) {
      el.setAttribute("fill", cat.color);
    }
  });

  // Render dynamic legend
  if (legendContainer) {
    const categoriesHtml = MAP_CATEGORIES.map((cat) => `
      <div class="reuse-legend-item reuse-legend-item--${cat.id}" data-category="${cat.id}" title="${cat.description}">
        <span class="reuse-legend-swatch reuse-legend-swatch--${cat.id}" style="background-color: ${cat.color};"></span>
        <span class="reuse-legend-label"><strong>${cat.label}</strong></span>
      </div>
    `).join("");

const hubLegendHtml = `
      <div class="reuse-legend-item reuse-legend-item--hubs" data-category="hubs" title="r.World regional wash hubs operating in 5 major metro areas.">
        <span class="reuse-legend-swatch reuse-legend-swatch--hub" aria-hidden="true">
          <svg viewBox="-20 -15 170 130" width="100%" height="100%" fill="none" aria-hidden="true">
            ${RWORLD_LOGO_PATHS}
          </svg>
        </span>
        <span class="reuse-legend-label"><strong>r.World Wash Hubs (5 locations)</strong></span>
      </div>
    `;

    legendContainer.innerHTML = categoriesHtml + hubLegendHtml;

    // Interactive highlight on legend hover & keyboard focus
    legendContainer.querySelectorAll(".reuse-legend-item").forEach((item) => {
      const catId = item.getAttribute("data-category");
      item.setAttribute("tabindex", "0");
      item.setAttribute("role", "button");
      item.setAttribute("aria-label", `Filter map by ${item.textContent.trim()}`);

      const activate = () => {
        if (catId === "hubs") {
          const hubsGroup = mapSvg.querySelector(".wash-hubs-group");
          if (hubsGroup) hubsGroup.classList.add("is-legend-active");
          return;
        }
        stateElements.forEach((el) => {
          const code = el.getAttribute("data-state")?.toLowerCase();
          const stateCat = STATE_STATUSES[code] || "other";
          el.style.opacity = stateCat === catId ? "1" : "0.35";
        });
      };

      const deactivate = () => {
        if (catId === "hubs") {
          const hubsGroup = mapSvg.querySelector(".wash-hubs-group");
          if (hubsGroup) hubsGroup.classList.remove("is-legend-active");
          return;
        }
        stateElements.forEach((el) => {
          el.style.opacity = "1";
        });
      };

      item.addEventListener("mouseenter", activate);
      item.addEventListener("mouseleave", deactivate);
      item.addEventListener("focus", activate);
      item.addEventListener("blur", deactivate);
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        } else if (e.key === "Escape") {
          deactivate();
        }
      });
    });
  }

  // Layer r.World wash hub locations onto the map
  if (WASH_HUBS && WASH_HUBS.length) {
    let hubsGroup = mapSvg.querySelector(".wash-hubs-group");
    if (!hubsGroup) {
      hubsGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
      hubsGroup.setAttribute("class", "wash-hubs-group");
      mapSvg.appendChild(hubsGroup);
    }
    hubsGroup.innerHTML = "";

    WASH_HUBS.forEach((hub) => {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "wash-hub-marker");
      g.setAttribute("data-hub", hub.id);
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `r.World Wash Hub: ${hub.name}`);

      // Pulse ring (decorative, pointer-events: none in CSS)
      const pulse = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      pulse.setAttribute("class", "wash-hub-pulse");
      pulse.setAttribute("cx", hub.x);
      pulse.setAttribute("cy", hub.y);
      pulse.setAttribute("r", "24");
      pulse.setAttribute("fill", "none");
      pulse.setAttribute("stroke", "rgba(255, 255, 255, 0.7)");
      pulse.setAttribute("stroke-width", "2");

      // Pin body with subtle grey circle underneath + r.World logo
      const pin = document.createElementNS("http://www.w3.org/2000/svg", "g");
      pin.setAttribute("class", "wash-hub-pin");
      pin.setAttribute("transform", `translate(${hub.x}, ${hub.y}) scale(0.51)`);
      pin.innerHTML = `
        <circle class="wash-hub-bg" cx="0" cy="0" r="46" />
        <g class="wash-hub-logo" transform="translate(-36.4, -27.7) scale(0.56)">
          ${RWORLD_LOGO_PATHS}
        </g>
      `;

      // Snug stationary hit target matching the marker (never transforms)
      const hitArea = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      hitArea.setAttribute("class", "wash-hub-hit");
      hitArea.setAttribute("cx", hub.x);
      hitArea.setAttribute("cy", hub.y);
      hitArea.setAttribute("r", "26");
      hitArea.setAttribute("fill", "transparent");
      hitArea.setAttribute("stroke", "none");

      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = `r.World Wash Hub: ${hub.name}`;
      g.appendChild(title);
      g.appendChild(pulse);
      g.appendChild(pin);
      g.appendChild(hitArea);

      // Anchored tooltip: locks firmly above the hub without cursor jitter/waggling
      const showTooltip = () => {
        let tt = document.querySelector(".reuse-map__tooltip");
        if (tt) {
          tt.textContent = `r.World Wash Hub: ${hub.name}`;
          const rect = hitArea.getBoundingClientRect();
          tt.style.left = `${rect.left + rect.width / 2 + window.scrollX}px`;
          tt.style.top = `${rect.top + window.scrollY - 6}px`;
          tt.style.opacity = "1";
        }
      };

      const hideTooltip = () => {
        let tt = document.querySelector(".reuse-map__tooltip");
        if (tt) {
          tt.style.opacity = "0";
        }
      };

      g.addEventListener("mouseenter", showTooltip);
      g.addEventListener("mouseleave", hideTooltip);
      g.addEventListener("focus", showTooltip);
      g.addEventListener("blur", hideTooltip);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          showTooltip();
        } else if (e.key === "Escape") {
          hideTooltip();
        }
      });

      hubsGroup.appendChild(g);
    });
  }

  // Floating hover tooltip
  let tooltip = document.querySelector(".reuse-map__tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.className = "reuse-map__tooltip";
    document.body.appendChild(tooltip);
  }

  stateElements.forEach((el) => {
    const code = el.getAttribute("data-state")?.toLowerCase();
    const stateName = STATE_NAMES[code] || code.toUpperCase();
    const statusId = STATE_STATUSES[code] || "other";
    const category = MAP_CATEGORIES.find((c) => c.id === statusId);
    const statusText = category ? category.label.replace(/\s*\(\d+\s*states\)/i, "") : "Other";

    const showStateTooltip = (x, y) => {
      tooltip.textContent = `${stateName}: ${statusText}`;
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
      tooltip.style.opacity = "1";
    };

    const hideStateTooltip = () => {
      tooltip.style.opacity = "0";
    };

    el.addEventListener("mouseenter", (e) => showStateTooltip(e.pageX, e.pageY));
    el.addEventListener("mousemove", (e) => {
      tooltip.style.left = `${e.pageX}px`;
      tooltip.style.top = `${e.pageY}px`;
    });
    el.addEventListener("mouseleave", hideStateTooltip);
  });
}


function loadThenInit() {
  var host = document.getElementById("reuse-map");
  if (!host) return;
  if (host.querySelector(".reuse-map-svg")) return initReuseMap();
  var src = host.getAttribute("data-svg-src");
  if (!src) return console.error("reuse-map: set data-svg-src or paste the SVG inline");
  fetch(src).then(function (r) { return r.text(); }).then(function (t) {
    host.insertAdjacentHTML("afterbegin", t);
    initReuseMap();
  }).catch(function (err) { console.error("reuse-map: SVG failed to load", err); });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", loadThenInit);
else loadThenInit();
})();
