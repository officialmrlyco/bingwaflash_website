/*
 * Seasonal Christmas & Winter Ice controller for bingwaflash.co.ke.
 * Set SEASONAL_CHRISTMAS_ENABLED = false after the holiday season to disable
 * all seasonal overlays, snowflakes, and CSS tokens cleanly.
 */
(function () {
  "use strict";

  var SEASONAL_CHRISTMAS_ENABLED = true;
  if (!SEASONAL_CHRISTMAS_ENABLED) return;

  var path = (window.location && window.location.pathname ? window.location.pathname : "/").toLowerCase();

  // Keep Recharge Scanner and legacy noindex download stubs untouched.
  if (
    path.indexOf("/rechargescanner") === 0 ||
    path === "/download" ||
    path.indexOf("/download/") === 0 ||
    path === "/downloads" ||
    path.indexOf("/downloads/") === 0
  ) {
    return;
  }

  // Choose seasonal richness by route: /order/ gets full falling snow + ice crystals.
  var level = "subtle";
  if (path === "/order" || path.indexOf("/order/") === 0) {
    level = "rich";
  } else if (path === "/" || path.indexOf("/index.html") === 0 || path === "/clients" || path.indexOf("/clients/") === 0) {
    level = "medium";
  }

  var root = document.documentElement;
  root.setAttribute("data-season", "christmas");
  root.setAttribute("data-season-level", level);

  var SVG_NS = "http://www.w3.org/2000/svg";

  function createSvgElement(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        el.setAttribute(key, String(attrs[key]));
      });
    }
    return el;
  }

  /* Create a crisp 6-arm crystal snowflake icon for ribbons and swags. */
  function buildSnowflakeSvg(className) {
    var svg = createSvgElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.8",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    });
    if (className) svg.setAttribute("class", className);

    var lines = [
      [12, 2, 12, 22],
      [3.34, 7, 20.66, 17],
      [20.66, 7, 3.34, 17],
      [9.5, 4.5, 12, 7],
      [14.5, 4.5, 12, 7],
      [9.5, 19.5, 12, 17],
      [14.5, 19.5, 12, 17],
      [5.5, 11.2, 7.6, 9.5],
      [18.5, 12.8, 16.4, 14.5]
    ];
    lines.forEach(function (coords) {
      svg.appendChild(createSvgElement("line", {
        x1: coords[0],
        y1: coords[1],
        x2: coords[2],
        y2: coords[3]
      }));
    });
    return svg;
  }

  /* Crisp Santa hat illustration positioned on the top-right rim of the agent avatar. */
  function buildSantaHatSvg() {
    var svg = createSvgElement("svg", {
      class: "bf-xmas-santa-hat",
      viewBox: "0 0 64 56",
      fill: "none",
      "aria-hidden": "true"
    });
    // Crimson cap crown + deeper fold shadow
    svg.appendChild(createSvgElement("path", {
      d: "M10 38 C13 18, 28 7, 45 12 C51 14, 54 19, 51 24 C46 21, 39 21, 36 27 L44 37 Z",
      fill: "#dc2626"
    }));
    svg.appendChild(createSvgElement("path", {
      d: "M29 13 C38 11, 47 14, 51 24 C46 21, 39 21, 36 27 L25 25 C27 19, 28 16, 29 13 Z",
      fill: "#b91c1c",
      opacity: "0.55"
    }));
    // Fluffy snow-white pom-pom
    svg.appendChild(createSvgElement("circle", {
      cx: "52",
      cy: "24",
      r: "6.2",
      fill: "#f8fafc",
      stroke: "var(--xmas-fur-stroke)",
      "stroke-width": "1.2"
    }));
    // Fluffy snow-white fur cuff
    svg.appendChild(createSvgElement("rect", {
      x: "6",
      y: "35",
      width: "41",
      height: "11",
      rx: "5.5",
      fill: "#f8fafc",
      stroke: "var(--xmas-fur-stroke)",
      "stroke-width": "1.2"
    }));
    return svg;
  }

  /* Evergreen holly leaves & crimson berries cluster for the bottom-left avatar arc. */
  function buildHollySvg() {
    var svg = createSvgElement("svg", {
      class: "bf-xmas-holly",
      viewBox: "0 0 56 44",
      fill: "none",
      "aria-hidden": "true"
    });
    // Two scalloped holly leaves
    svg.appendChild(createSvgElement("path", {
      d: "M24 24 C17 16, 8 15, 4 21 C8 25, 8 30, 5 35 C12 36, 19 32, 24 24 Z",
      fill: "#15a76c",
      stroke: "#0d8d59",
      "stroke-width": "1.2"
    }));
    svg.appendChild(createSvgElement("path", {
      d: "M26 24 C29 13, 38 9, 46 12 C44 17, 46 22, 51 25 C43 29, 34 29, 26 24 Z",
      fill: "#0d8d59",
      stroke: "#065f46",
      "stroke-width": "1.2"
    }));
    // Leaf veins
    svg.appendChild(createSvgElement("path", {
      d: "M9 27 L21 24 M28 23 L43 17",
      stroke: "rgba(255,255,255,0.45)",
      "stroke-width": "1.1",
      "stroke-linecap": "round"
    }));
    // Three glossy berries
    var berries = [
      { cx: 22, cy: 27, r: 4.3 },
      { cx: 29, cy: 29, r: 4.1 },
      { cx: 25, cy: 21.5, r: 4.2 }
    ];
    berries.forEach(function (b) {
      svg.appendChild(createSvgElement("circle", {
        cx: b.cx,
        cy: b.cy,
        r: b.r,
        fill: "#ef4444",
        stroke: "#991b1b",
        "stroke-width": "0.9"
      }));
      svg.appendChild(createSvgElement("circle", {
        cx: b.cx - 1.2,
        cy: b.cy - 1.2,
        r: 1.1,
        fill: "#fecaca"
      }));
    });
    return svg;
  }

  /* Crisp 4-point diamond star glint for framing avatar & cards. */
  function buildSparkleSvg(className) {
    var svg = createSvgElement("svg", {
      class: className,
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "aria-hidden": "true"
    });
    svg.appendChild(createSvgElement("path", {
      d: "M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z"
    }));
    return svg;
  }

  /* Corner evergreen pine-bough swag with hanging ornament baubles and frost crystal. */
  function buildPineSwagSvg(className) {
    var svg = createSvgElement("svg", {
      class: className,
      viewBox: "0 0 88 80",
      fill: "none",
      "aria-hidden": "true"
    });
    // Evergreen bough silhouette
    svg.appendChild(createSvgElement("path", {
      d: "M0 0 L74 0 C64 12, 50 18, 36 22 C28 36, 18 52, 0 64 Z",
      fill: "rgba(21, 167, 108, 0.24)"
    }));
    svg.appendChild(createSvgElement("path", {
      d: "M2 8 Q28 10 58 4 M6 22 Q24 22 40 16 M8 36 Q18 32 26 24",
      stroke: "#15a76c",
      "stroke-width": "2",
      "stroke-linecap": "round"
    }));
    // Hanging red & gold ornaments
    svg.appendChild(createSvgElement("line", {
      x1: "46", y1: "8", x2: "46", y2: "25",
      stroke: "var(--xmas-ice)", "stroke-width": "1.2", opacity: "0.7"
    }));
    svg.appendChild(createSvgElement("circle", {
      cx: "46", cy: "30", r: "5.5",
      fill: "#ef4444", stroke: "#fca5a5", "stroke-width": "0.9"
    }));
    svg.appendChild(createSvgElement("line", {
      x1: "22", y1: "22", x2: "22", y2: "41",
      stroke: "var(--xmas-ice)", "stroke-width": "1.2", opacity: "0.7"
    }));
    svg.appendChild(createSvgElement("circle", {
      cx: "22", cy: "46", r: "4.6",
      fill: "#facc15", stroke: "#fef08a", "stroke-width": "0.9"
    }));
    // Frost accent crystal
    svg.appendChild(createSvgElement("path", {
      d: "M65 18 L65 30 M59 24 L71 24 M60.8 19.8 L69.2 28.2 M69.2 19.8 L60.8 28.2",
      stroke: "var(--xmas-ice)", "stroke-width": "1.5", "stroke-linecap": "round", opacity: "0.85"
    }));
    return svg;
  }

  /* Compact icicle & twinkling fairy-light top trim for checkout form and popups. */
  function buildCardGarland(bulbCount) {
    var garland = document.createElement("div");
    garland.className = "bf-xmas-card-garland";
    garland.setAttribute("aria-hidden", "true");

    var icicleSvg = createSvgElement("svg", {
      class: "bf-xmas-icicles",
      viewBox: "0 0 440 12",
      preserveAspectRatio: "none"
    });
    icicleSvg.appendChild(createSvgElement("path", {
      d: "M0,0 L18,0 L12,10 L6,0 L42,0 L35,7 L29,0 L70,0 L62,11 L54,0 L102,0 L95,7 L88,0 L134,0 L126,11 L118,0 L166,0 L159,6 L152,0 L200,0 L192,11 L184,0 L236,0 L229,7 L222,0 L272,0 L264,11 L256,0 L306,0 L299,7 L292,0 L342,0 L334,11 L326,0 L376,0 L369,6 L362,0 L412,0 L404,10 L396,0 L440,0 L432,7 L426,0 Z"
    }));
    garland.appendChild(icicleSvg);

    var lights = document.createElement("div");
    lights.className = "bf-xmas-lights";
    var palette = ["ice", "gold", "red", "green"];
    for (var i = 0; i < bulbCount; i++) {
      var bulb = document.createElement("span");
      bulb.className = "bf-xmas-bulb bf-xmas-bulb--" + palette[i % palette.length];
      lights.appendChild(bulb);
    }
    garland.appendChild(lights);
    return garland;
  }

  /* Inject seasonal garlands + swags onto a panel or modal card without blocking clicks. */
  function decorateCardSurface(card, bulbCount) {
    if (!card || card.querySelector(".bf-xmas-card-garland")) return;
    card.insertBefore(buildCardGarland(bulbCount), card.firstChild);
    card.appendChild(buildPineSwagSvg("bf-xmas-mini-swag bf-xmas-mini-swag--left"));
    card.appendChild(buildPineSwagSvg("bf-xmas-mini-swag bf-xmas-mini-swag--right"));
  }

  /* Inject ambient frost backdrop, header icicle garlands, and /order/ winter accents. */
  function injectDecorations() {
    if (!document.body) return;

    if (!document.querySelector(".bf-xmas-backdrop")) {
      var backdrop = document.createElement("div");
      backdrop.className = "bf-xmas-backdrop";
      backdrop.setAttribute("aria-hidden", "true");
      document.body.insertBefore(backdrop, document.body.firstChild);
    }

    if (level === "rich" || level === "medium") {
      var header = document.querySelector("header.order-header, header.home-header, header.client-header");
      if (header && !header.querySelector(".bf-xmas-garland")) {
        var garland = document.createElement("div");
        garland.className = "bf-xmas-garland";
        garland.setAttribute("aria-hidden", "true");

        var icicleSvg = createSvgElement("svg", {
          class: "bf-xmas-icicles",
          viewBox: "0 0 600 14",
          preserveAspectRatio: "none"
        });
        icicleSvg.appendChild(createSvgElement("path", {
          d: "M0,0 L16,0 L10,11 L5,0 L34,0 L28,7 L23,0 L58,0 L50,13 L43,0 L86,0 L80,8 L74,0 L118,0 L110,12 L103,0 L146,0 L140,7 L134,0 L180,0 L172,13 L165,0 L212,0 L206,8 L200,0 L248,0 L240,12 L233,0 L282,0 L276,7 L270,0 L318,0 L310,13 L303,0 L350,0 L344,8 L338,0 L386,0 L378,12 L371,0 L420,0 L414,7 L408,0 L456,0 L448,13 L441,0 L490,0 L484,8 L478,0 L526,0 L518,12 L511,0 L562,0 L556,7 L550,0 L600,0 L592,10 L585,0 Z"
        }));
        garland.appendChild(icicleSvg);

        var lights = document.createElement("div");
        lights.className = "bf-xmas-lights";
        var palette = ["ice", "gold", "red", "green"];
        var count = window.innerWidth < 540 ? 10 : 18;
        for (var i = 0; i < count; i++) {
          var bulb = document.createElement("span");
          bulb.className = "bf-xmas-bulb bf-xmas-bulb--" + palette[i % palette.length];
          lights.appendChild(bulb);
        }
        garland.appendChild(lights);
        header.appendChild(garland);
      }
    }

    if (level === "rich") {
      var content = document.getElementById("content");
      var agentBar = document.getElementById("agent-bar");
      if (content && agentBar && !content.querySelector(".bf-xmas-ribbon-wrap")) {
        var wrap = document.createElement("div");
        wrap.className = "bf-xmas-ribbon-wrap";
        var ribbon = document.createElement("div");
        ribbon.className = "bf-xmas-ribbon";
        ribbon.setAttribute("aria-label", "Festive holiday order desk");
        ribbon.appendChild(buildSnowflakeSvg(""));
        var label = document.createElement("span");
        label.textContent = "Season\u2019s Greetings \u00b7 Festive Order Desk";
        ribbon.appendChild(label);
        var dot = document.createElement("span");
        dot.className = "bf-xmas-ribbon-dot";
        dot.setAttribute("aria-hidden", "true");
        ribbon.appendChild(dot);
        wrap.appendChild(ribbon);
        content.insertBefore(wrap, agentBar);
      }

      // Wrap #ag-av safely outside its inner DOM so renderAgentAvatar() never wipes decorations.
      var avatar = document.getElementById("ag-av");
      if (agentBar && avatar && !avatar.parentElement.classList.contains("bf-xmas-avatar-stage")) {
        var stage = document.createElement("div");
        stage.className = "bf-xmas-avatar-stage";
        avatar.parentNode.insertBefore(stage, avatar);
        stage.appendChild(avatar);
        stage.appendChild(buildSantaHatSvg());
        stage.appendChild(buildHollySvg());
        stage.appendChild(buildSparkleSvg("bf-xmas-avatar-sparkle bf-xmas-avatar-sparkle--tl"));
        stage.appendChild(buildSparkleSvg("bf-xmas-avatar-sparkle bf-xmas-avatar-sparkle--br"));
      }

      if (agentBar && !agentBar.querySelector(".bf-xmas-swag")) {
        agentBar.appendChild(buildPineSwagSvg("bf-xmas-swag bf-xmas-swag--left"));
        agentBar.appendChild(buildPineSwagSvg("bf-xmas-swag bf-xmas-swag--right"));
      }

      // Decorate inline checkout form panel and both checkout popups (#stk-screen & #result-dialog).
      decorateCardSurface(document.getElementById("order-form"), 10);
      decorateCardSurface(document.querySelector("#stk-screen .stk-modal-card"), 9);
      decorateCardSurface(document.querySelector("#result-dialog .result-card"), 9);
    }
  }

  /* Canvas falling snow, rotating 6-arm ice crystals, and frost sparkles. */
  function initSnowCanvas() {
    if (!document.body || document.getElementById("bf-snow-canvas")) return;

    var canvas = document.createElement("canvas");
    canvas.id = "bf-snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var particles = [];
    var rafId = 0;
    var lastTime = 0;
    var resizeTimer = 0;

    var motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var reducedMotion = motionQuery ? motionQuery.matches : false;

    function isLightMode() {
      return root.getAttribute("data-theme") === "light";
    }

    function targetParticleCount() {
      var narrow = width < 640;
      if (level === "rich") return narrow ? 42 : 70;
      if (level === "medium") return narrow ? 24 : 40;
      return narrow ? 12 : 20;
    }

    function createParticle(randomY) {
      var roll = Math.random();
      var crystalThreshold = level === "rich" ? 0.28 : 0.16;
      var sparkleThreshold = level === "rich" ? 0.44 : 0.26;
      var kind = roll < crystalThreshold ? "crystal" : (roll < sparkleThreshold ? "sparkle" : "snow");
      var depth = 0.45 + Math.random() * 0.75;

      return {
        kind: kind,
        x: Math.random() * Math.max(width, 320),
        y: randomY ? Math.random() * Math.max(height, 480) : -14 - Math.random() * 40,
        size: kind === "crystal" ? (4.5 + Math.random() * 4.5) * depth : (kind === "sparkle" ? 2.4 + Math.random() * 2.2 : (1.5 + Math.random() * 2.6) * depth),
        vy: (level === "rich" ? 24 : 18) + Math.random() * 28 * depth,
        vx: (Math.random() - 0.5) * 14,
        swayAmp: 8 + Math.random() * 18,
        swayFreq: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.7,
        alpha: 0.35 + Math.random() * 0.5,
        tone: Math.random()
      };
    }

    function populateParticles() {
      var count = targetParticleCount();
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push(createParticle(true));
      }
    }

    function resizeCanvas() {
      width = window.innerWidth || document.documentElement.clientWidth || 360;
      height = window.innerHeight || document.documentElement.clientHeight || 640;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populateParticles();
    }

    function drawCrystal(p, color) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1, p.size * 0.16);
      ctx.lineCap = "round";
      var r = p.size;
      for (var arm = 0; arm < 6; arm++) {
        ctx.save();
        ctx.rotate((Math.PI / 3) * arm);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.58);
        ctx.lineTo(-r * 0.25, -r * 0.78);
        ctx.moveTo(0, -r * 0.58);
        ctx.lineTo(r * 0.25, -r * 0.78);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    function drawSparkle(p, color) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = color;
      var s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.35, -s * 0.35);
      ctx.lineTo(s, 0);
      ctx.lineTo(s * 0.35, s * 0.35);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.35, s * 0.35);
      ctx.lineTo(-s, 0);
      ctx.lineTo(-s * 0.35, -s * 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function particleColor(p, light) {
      var a = p.alpha;
      if (light) {
        if (p.kind === "sparkle" && p.tone > 0.85) return "rgba(217, 119, 6, " + (a * 0.72).toFixed(2) + ")";
        if (p.kind === "crystal") return "rgba(2, 132, 199, " + (a * 0.72).toFixed(2) + ")";
        return "rgba(14, 165, 233, " + (a * 0.58).toFixed(2) + ")";
      }
      if (p.kind === "sparkle" && p.tone > 0.88) return "rgba(250, 204, 21, " + (a * 0.85).toFixed(2) + ")";
      if (p.kind === "crystal") return "rgba(186, 230, 253, " + (a * 0.88).toFixed(2) + ")";
      return "rgba(255, 255, 255, " + (a * 0.82).toFixed(2) + ")";
    }

    function renderFrame(dt, elapsedSec) {
      ctx.clearRect(0, 0, width, height);
      var light = isLightMode();

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        if (dt > 0) {
          p.y += p.vy * dt;
          p.x += (p.vx + Math.sin(elapsedSec * p.swayFreq + p.phase) * p.swayAmp) * dt;
          p.rot += p.rotSpeed * dt;

          if (p.y > height + 20) {
            particles[i] = createParticle(false);
            p = particles[i];
          } else if (p.x < -20) {
            p.x = width + 18;
          } else if (p.x > width + 20) {
            p.x = -18;
          }
        }

        var color = particleColor(p, light);
        if (p.kind === "crystal") {
          drawCrystal(p, color);
        } else if (p.kind === "sparkle") {
          drawSparkle(p, color);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function step(now) {
      if (reducedMotion || document.hidden) {
        rafId = 0;
        return;
      }
      if (!lastTime) lastTime = now;
      var dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      renderFrame(dt, now / 1000);
      rafId = window.requestAnimationFrame(step);
    }

    function startOrDraw() {
      stopLoop();
      lastTime = 0;
      if (reducedMotion) {
        renderFrame(0, 0);
        return;
      }
      if (!document.hidden) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    resizeCanvas();
    startOrDraw();

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopLoop();
      } else {
        startOrDraw();
      }
    });

    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resizeCanvas();
        if (reducedMotion) renderFrame(0, 0);
      }, 150);
    });

    if (window.MutationObserver) {
      var themeObserver = new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          if (mutations[i].attributeName === "data-theme" && reducedMotion) {
            renderFrame(0, 0);
            break;
          }
        }
      });
      themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    }

    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener("change", function (event) {
        reducedMotion = event.matches;
        startOrDraw();
      });
    }
  }

  function boot() {
    injectDecorations();
    initSnowCanvas();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
