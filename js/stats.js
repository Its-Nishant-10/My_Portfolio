/* Live Coding Stats & Error Handling: LeetCode, Codeforces, GitHub & Offline Banner */
"use strict";

window.initPortfolioStats = function () {
  // Each loader updates the matching IDs in sections/activity.html; keep those IDs in sync when editing the cards.
  async function loadLeetCode() {
    const USERNAME = "its_nishant";

    const loadingEl = document.getElementById("lc-loading");
    const statsEl = document.getElementById("lc-stats");
    const errorEl = document.getElementById("lc-error");
    const totalEl = document.getElementById("lc-total-num");
    const easyEl = document.getElementById("lc-easy");
    const mediumEl = document.getElementById("lc-medium");
    const hardEl = document.getElementById("lc-hard");

    if (loadingEl) loadingEl.style.display = "block";
    if (statsEl) statsEl.style.display = "none";
    if (errorEl) errorEl.style.display = "none";

    /* LeetCode API endpoints (in priority order; update USERNAME above if needed) */
    const ENDPOINTS = [
      {
        url: `https://leetcode-api-faisalshohag.vercel.app/${USERNAME}`,
        parse: (j) => ({
          total: j.totalSolved,
          easy: j.easySolved ?? 0,
          medium: j.mediumSolved ?? 0,
          hard: j.hardSolved ?? 0,
          rank: j.ranking ?? null,
        }),
        check: (j) => typeof j.totalSolved === "number",
      },
      {
        url: `https://alfa-leetcode-api.onrender.com/userProfile/${USERNAME}`,
        parse: (j) => ({
          total: j.solvedProblem ?? j.totalSolved,
          easy: j.easySolved ?? 0,
          medium: j.mediumSolved ?? 0,
          hard: j.hardSolved ?? 0,
          rank: j.ranking ?? null,
        }),
        check: (j) => typeof (j.solvedProblem ?? j.totalSolved) === "number",
      },
      {
        url: `https://leetcode-stats-api.herokuapp.com/${USERNAME}`,
        parse: (j) => ({
          total: j.totalSolved,
          easy: j.easySolved ?? 0,
          medium: j.mediumSolved ?? 0,
          hard: j.hardSolved ?? 0,
          rank: j.ranking ?? null,
        }),
        check: (j) => typeof j.totalSolved === "number",
      },
    ];

    let stats = null;

    for (const ep of ENDPOINTS) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        const res = await fetch(ep.url, { signal: controller.signal });
        clearTimeout(timer);

        if (!res.ok) continue;
        const json = await res.json();
        if (ep.check(json)) {
          stats = ep.parse(json);
          break;
        }
      } catch (_) {}
    }

    if (!stats) {
      if (loadingEl) loadingEl.style.display = "none";
      if (errorEl) errorEl.style.display = "flex";
      showNetBanner();
      return;
    }

    const { total, easy, medium, hard, rank } = stats;

    if (totalEl) totalEl.textContent = total;
    if (easyEl) easyEl.textContent = easy;
    if (mediumEl) mediumEl.textContent = medium;
    if (hardEl) hardEl.textContent = hard;

    const rankBadgeEl = document.getElementById("lc-rank-badge");
    if (rankBadgeEl) {
      rankBadgeEl.textContent = rank
        ? `#${Number(rank).toLocaleString()}`
        : "—";
    }

    const heroLcEl = document.getElementById("hero-lc-num");
    if (heroLcEl) heroLcEl.textContent = total + "+";

    const rankEl = document.getElementById("lc-rank");
    if (rankEl) {
      rankEl.textContent = rank ? `#${Number(rank).toLocaleString()}` : "";
      if (rank) rankEl.classList.add("visible");
    }

    loadingEl.style.display = "none";
    statsEl.style.display = "flex";
  }

  async function loadCodeforces() {
    const CF_HANDLE = "yours_nishant";

    const cfLoading = document.getElementById("cf-loading");
    const cfStats = document.getElementById("cf-stats");
    const cfError = document.getElementById("cf-error");
    const cfTotalEl = document.getElementById("cf-total-num");
    const cfEasyEl = document.getElementById("cf-easy");
    const cfMedEl = document.getElementById("cf-medium");
    const cfHardEl = document.getElementById("cf-hard");
    const cfRatingEl = document.getElementById("cf-rating");
    const cfMaxRatingEl = document.getElementById("cf-max-rating");
    const cfRankTextEl = document.getElementById("cf-rank-text");
    const cfRankBadgeEl = document.getElementById("cf-rank-badge");
    const cfContestsEl = document.getElementById("cf-contests");
    const cfContribEl = document.getElementById("cf-contribution");

    const hide = (el) => el && (el.style.display = "none");
    const show = (el) => el && (el.style.display = "");

    async function cfFetch(url) {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 10000);
      try {
        const r = await fetch(url, { signal: ctrl.signal });
        clearTimeout(t);
        if (!r.ok) return null;
        return await r.json();
      } catch (_) {
        clearTimeout(t);
        return null;
      }
    }

    const [infoData, ratingData, statusData] = await Promise.all([
      cfFetch(`https://codeforces.com/api/user.info?handles=${CF_HANDLE}`),
      cfFetch(`https://codeforces.com/api/user.rating?handle=${CF_HANDLE}`),
      cfFetch(
        `https://codeforces.com/api/user.status?handle=${CF_HANDLE}&from=1&count=10000`,
      ),
    ]);

    if (!infoData || infoData.status !== "OK" || !infoData.result?.[0]) {
      hide(cfLoading);
      if (cfError) cfError.style.display = "flex";
      showNetBanner();
      return;
    }

    const u = infoData.result[0];

    let easy = 0,
      medium = 0,
      hard = 0;
    if (statusData?.status === "OK") {
      const seen = new Set();
      for (const s of statusData.result) {
        if (s.verdict !== "OK") continue;
        const key = `${s.problem.contestId ?? ""}:${s.problem.index}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const r = s.problem.rating ?? 0;
        if (r === 0 || r <= 1199) easy++;
        else if (r <= 1899) medium++;
        else hard++;
      }
    }
    const total = easy + medium + hard;

    if (cfTotalEl) cfTotalEl.textContent = total || "—";
    if (cfEasyEl) cfEasyEl.textContent = easy;
    if (cfMedEl) cfMedEl.textContent = medium;
    if (cfHardEl) cfHardEl.textContent = hard;

    const currentRating = u.rating;
    const maxRating = u.maxRating;
    const rank = (u.rank ?? "unrated").toLowerCase();

    if (cfRatingEl) {
      cfRatingEl.textContent = currentRating ?? "N/A";
      if (!currentRating) cfRatingEl.classList.add("unrated");
    }
    if (cfMaxRatingEl) cfMaxRatingEl.textContent = maxRating ?? "N/A";

    const displayRank = currentRating ? rank : "unrated";
    if (cfRankBadgeEl) cfRankBadgeEl.setAttribute("data-rank", displayRank);
    if (cfRankTextEl) {
      cfRankTextEl.textContent =
        displayRank === "unrated"
          ? "Unrated"
          : displayRank.charAt(0).toUpperCase() + displayRank.slice(1);
    }

    const contestCount =
      ratingData?.status === "OK" ? ratingData.result.length : "—";
    if (cfContestsEl) cfContestsEl.textContent = contestCount;
    if (cfContribEl) cfContribEl.textContent = u.contribution ?? 0;

    hide(cfLoading);
    show(cfStats);
  }

  async function loadGitHubStats() {
    const USERNAME = "Its-Nishant-10";
    const reposEl = document.getElementById("gh-repos");
    const starsEl = document.getElementById("gh-stars");
    const ghChartWrap = document.getElementById("gh-graph-wrap");
    const ghChartImg = document.getElementById("gh-chart-img");
    const ghError = document.getElementById("gh-error");

    if (ghChartImg && !ghChartImg.dataset.bound) {
      ghChartImg.dataset.bound = "1";
      ghChartImg.addEventListener("error", () => {
        if (ghChartWrap) ghChartWrap.style.display = "none";
        if (ghError) ghError.style.display = "flex";
        showNetBanner();
      });
    }

    try {
      const res = await fetch(`https://api.github.com/users/${USERNAME}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (reposEl) reposEl.textContent = data.public_repos || 0;

      const reposRes = await fetch(
        `https://api.github.com/users/${USERNAME}/repos?per_page=100`,
      );
      if (reposRes.ok) {
        const reposData = await reposRes.json();
        const totalStars = reposData.reduce(
          (acc, repo) => acc + repo.stargazers_count,
          0,
        );
        if (starsEl) starsEl.textContent = totalStars;
      }
    } catch (e) {
      if (reposEl) reposEl.textContent = "—";
      if (starsEl) starsEl.textContent = "—";
      if (ghError) ghError.style.display = "flex";
      showNetBanner();
    }
  }

  /* Global Offline / Load Error Banner & Retry Controls */
  const netBanner = document.getElementById("net-error-banner");
  let netDismissed = false;

  function showNetBanner() {
    if (netBanner && !netDismissed) {
      netBanner.style.display = "flex";
    }
  }

  function retryAllStats() {
    netDismissed = false;
    if (netBanner) netBanner.style.display = "none";
    const ghWrap = document.getElementById("gh-graph-wrap");
    const ghErr = document.getElementById("gh-error");
    const ghImg = document.getElementById("gh-chart-img");
    if (ghWrap) ghWrap.style.display = "";
    if (ghErr) ghErr.style.display = "none";
    if (ghImg)
      ghImg.src = `https://ghchart.rshah.org/121212/Its-Nishant-10?t=${Date.now()}`;
    loadGitHubStats();
    loadLeetCode();
    loadCodeforces();
  }

  document.getElementById("net-dismiss")?.addEventListener("click", () => {
    netDismissed = true;
    if (netBanner) netBanner.style.display = "none";
  });
  document
    .getElementById("net-retry-all")
    ?.addEventListener("click", retryAllStats);
  document.getElementById("gh-retry")?.addEventListener("click", retryAllStats);
  document.getElementById("lc-retry")?.addEventListener("click", loadLeetCode);
  document
    .getElementById("cf-retry")
    ?.addEventListener("click", loadCodeforces);

  window.addEventListener("offline", showNetBanner);
  window.addEventListener("online", retryAllStats);
  if (!navigator.onLine) showNetBanner();

  loadLeetCode();
  loadCodeforces();
  loadGitHubStats();
};
