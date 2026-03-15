window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
  id: 'ch11',
  number: 11,
  title: 'Signed Measures',
  subtitle: 'Measures that can take negative values: Hahn and Jordan decompositions.',
  sections: [

    // ── Section 1: Signed Measures ──────────────────────────────────────────
    {
      id: 'ch11-sec01',
      title: 'Signed Measures',
      content: `

<div class="env-block intuition">
    <div class="env-title">Measures That Can Be Negative</div>
    <div class="env-body">
        <p>In Chapters 1 through 10, every measure was non-negative: \\(\\mu(A) \\ge 0\\) for all measurable \\(A\\). But the integral \\(\\nu(A) = \\int_A f \\, d\\mu\\) can be negative when \\(f\\) takes negative values, and differences of measures arise naturally in many contexts. Chapter 11 extends our theory to <em>signed measures</em>, which are countably additive set functions taking values in \\((-\\infty, \\infty]\\) or \\([-\\infty, \\infty)\\). The Hahn and Jordan decompositions reduce signed measures to pairs of positive measures, providing the structural foundation for the Radon-Nikodym theorem.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define signed measures formally, distinguish them from charges (which allow both \\(+\\infty\\) and \\(-\\infty\\)), and see how integration with respect to a signed measure works.</p>

<h2>Signed Measures</h2>

<p>Throughout measure theory so far, we have worked with measures that assign <strong>nonnegative</strong> values to measurable sets. But many natural situations call for measures that can take <strong>negative values</strong> as well. For instance, if we subtract one measure from another, the result is not a measure in the classical sense, yet it behaves like one in many respects.</p>

<div class="concept-block">
  <h3>Definition: Signed Measure</h3>
  <p>Let \\((X, \\mathcal{M})\\) be a measurable space. A <strong>signed measure</strong> is a function \\(\\nu : \\mathcal{M} \\to [-\\infty, +\\infty]\\) such that:</p>
  <ol>
    <li>\\(\\nu(\\varnothing) = 0\\)</li>
    <li>\\(\\nu\\) assumes <em>at most one</em> of the values \\(+\\infty\\) and \\(-\\infty\\)</li>
    <li><strong>Countable additivity:</strong> If \\(\\{E_j\\}_{j=1}^{\\infty}\\) are pairwise disjoint sets in \\(\\mathcal{M}\\), then
      \\[ \\nu\\!\\left(\\bigcup_{j=1}^{\\infty} E_j\\right) = \\sum_{j=1}^{\\infty} \\nu(E_j) \\]
      where the series on the right converges absolutely when the left side is finite.</li>
  </ol>
</div>

<p>Condition (2) is essential: if \\(\\nu\\) could take both \\(+\\infty\\) and \\(-\\infty\\), we might encounter the undefined expression \\(\\infty - \\infty\\) in the countable additivity condition.</p>

<h3>The Fundamental Example: Difference of Measures</h3>

<p>The most important source of signed measures is the <strong>difference of two positive measures</strong>. If \\(\\mu_1\\) and \\(\\mu_2\\) are positive measures on \\((X, \\mathcal{M})\\) with at least one of them finite, then</p>

\\[ \\nu = \\mu_1 - \\mu_2 \\]

<p>is a signed measure. This is indeed the prototypical example: we will see (via the Jordan decomposition) that <em>every</em> signed measure arises this way.</p>

<div class="concept-block">
  <h3>Example: Weighted Integrals</h3>
  <p>Let \\(f\\) be a measurable function on \\((X, \\mathcal{M}, \\mu)\\) that is integrable (or at least has \\(\\int f^+ \\, d\\mu < \\infty\\) or \\(\\int f^- \\, d\\mu < \\infty\\)). Define</p>
  \\[ \\nu(E) = \\int_E f \\, d\\mu \\]
  <p>for all \\(E \\in \\mathcal{M}\\). Then \\(\\nu\\) is a signed measure. Where \\(f > 0\\), the signed measure \\(\\nu\\) assigns positive values; where \\(f < 0\\), it assigns negative values.</p>
</div>

<h3>Finite and \\(\\sigma\\)-Finite Signed Measures</h3>

<p>A signed measure \\(\\nu\\) is called:</p>
<ul>
  <li><strong>Finite</strong> if \\(|\\nu(E)| < \\infty\\) for all \\(E \\in \\mathcal{M}\\) (equivalently, \\(\\nu\\) takes values in \\(\\mathbb{R}\\)).</li>
  <li><strong>\\(\\sigma\\)-finite</strong> if \\(X = \\bigcup_{j=1}^{\\infty} E_j\\) where each \\(|\\nu(E_j)| < \\infty\\).</li>
</ul>

<p>Every finite signed measure is bounded: there exist real numbers \\(m \\le M\\) such that \\(m \\le \\nu(E) \\le M\\) for all \\(E \\in \\mathcal{M}\\).</p>

<h3>Basic Properties</h3>

<p>Signed measures satisfy many properties analogous to those of positive measures:</p>

<div class="concept-block">
  <h3>Continuity Properties</h3>
  <ul>
    <li><strong>Continuity from below:</strong> If \\(E_1 \\subset E_2 \\subset \\cdots\\), then \\(\\nu\\!\\left(\\bigcup E_j\\right) = \\lim_{j \\to \\infty} \\nu(E_j)\\).</li>
    <li><strong>Continuity from above:</strong> If \\(E_1 \\supset E_2 \\supset \\cdots\\) and \\(|\\nu(E_1)| < \\infty\\), then \\(\\nu\\!\\left(\\bigcap E_j\\right) = \\lim_{j \\to \\infty} \\nu(E_j)\\).</li>
  </ul>
</div>

<p><strong>Caution:</strong> Unlike positive measures, signed measures do <em>not</em> satisfy monotonicity in general: \\(E \\subset F\\) does not imply \\(\\nu(E) \\le \\nu(F)\\). This is because \\(\\nu(F \\setminus E)\\) could be negative.</p>
`,
      visualizations: [
        {
          id: 'viz-signed-measure-intro',
          title: 'Signed Measure as Difference of Measures',
          setup(container) {
            const viz = new VizEngine(container, { width: 700, height: 400, scale: 50, originX: 80, originY: 350 });
            const ctx = viz.ctx;

            let splitPos = 0.5;
            const slider = VizEngine.createSlider(container, 'Partition boundary', 0.05, 0.95, splitPos, 0.01, v => { splitPos = v; draw(); });

            function draw() {
              viz.clear();

              const barWidth = 520;
              const barLeft = 100;
              const barTop = 40;
              const barHeight = 70;

              // Title
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 14px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'top';
              ctx.fillText('Signed Measure: nu = mu1 - mu2', 350, 10);

              // mu1 bar
              ctx.fillStyle = viz.colors.blue + '55';
              ctx.fillRect(barLeft, barTop, barWidth, barHeight);
              ctx.strokeStyle = viz.colors.blue;
              ctx.lineWidth = 2;
              ctx.strokeRect(barLeft, barTop, barWidth, barHeight);

              // Partition line for mu1
              const splitX = barLeft + barWidth * splitPos;
              ctx.strokeStyle = viz.colors.white;
              ctx.lineWidth = 1;
              ctx.setLineDash([4, 3]);
              ctx.beginPath(); ctx.moveTo(splitX, barTop); ctx.lineTo(splitX, barTop + barHeight); ctx.stroke();
              ctx.setLineDash([]);

              // mu1 labels
              ctx.fillStyle = viz.colors.blue;
              ctx.font = '13px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('mu1(A) = ' + (splitPos * 3).toFixed(2), (barLeft + splitX) / 2, barTop + barHeight / 2 + 2);
              ctx.fillText('mu1(B) = ' + ((1 - splitPos) * 3).toFixed(2), (splitX + barLeft + barWidth) / 2, barTop + barHeight / 2 + 2);

              ctx.fillStyle = viz.colors.blue;
              ctx.font = 'bold 13px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('mu1', barLeft - 40, barTop + barHeight / 2 + 2);

              // mu2 bar
              const bar2Top = barTop + barHeight + 20;
              ctx.fillStyle = viz.colors.orange + '55';
              ctx.fillRect(barLeft, bar2Top, barWidth, barHeight);
              ctx.strokeStyle = viz.colors.orange;
              ctx.lineWidth = 2;
              ctx.strokeRect(barLeft, bar2Top, barWidth, barHeight);

              // Partition line for mu2
              ctx.strokeStyle = viz.colors.white;
              ctx.lineWidth = 1;
              ctx.setLineDash([4, 3]);
              ctx.beginPath(); ctx.moveTo(splitX, bar2Top); ctx.lineTo(splitX, bar2Top + barHeight); ctx.stroke();
              ctx.setLineDash([]);

              // mu2 labels
              ctx.fillStyle = viz.colors.orange;
              ctx.font = '13px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('mu2(A) = ' + (splitPos * 1.5).toFixed(2), (barLeft + splitX) / 2, bar2Top + barHeight / 2 + 2);
              ctx.fillText('mu2(B) = ' + ((1 - splitPos) * 4).toFixed(2), (splitX + barLeft + barWidth) / 2, bar2Top + barHeight / 2 + 2);

              ctx.fillStyle = viz.colors.orange;
              ctx.font = 'bold 13px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('mu2', barLeft - 40, bar2Top + barHeight / 2 + 2);

              // nu = mu1 - mu2 bar chart
              const chartTop = bar2Top + barHeight + 40;
              const chartHeight = 120;
              const chartMid = chartTop + chartHeight / 2;

              // Zero line
              ctx.strokeStyle = viz.colors.axis;
              ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(barLeft, chartMid); ctx.lineTo(barLeft + barWidth, chartMid); ctx.stroke();

              ctx.fillStyle = viz.colors.text;
              ctx.font = '11px -apple-system,sans-serif';
              ctx.textAlign = 'right';
              ctx.fillText('0', barLeft - 8, chartMid + 3);

              // nu(A) = mu1(A) - mu2(A)
              const nuA = splitPos * 3 - splitPos * 1.5;
              const nuB = (1 - splitPos) * 3 - (1 - splitPos) * 4;
              const maxVal = 3;
              const barScale = (chartHeight / 2) / maxVal;

              // Draw nu(A) bar
              const aBarWidth = (splitX - barLeft) * 0.7;
              const aBarCenter = (barLeft + splitX) / 2;
              if (nuA >= 0) {
                ctx.fillStyle = viz.colors.green + '88';
                ctx.fillRect(aBarCenter - aBarWidth / 2, chartMid - nuA * barScale, aBarWidth, nuA * barScale);
                ctx.strokeStyle = viz.colors.green;
              } else {
                ctx.fillStyle = viz.colors.red + '88';
                ctx.fillRect(aBarCenter - aBarWidth / 2, chartMid, aBarWidth, -nuA * barScale);
                ctx.strokeStyle = viz.colors.red;
              }
              ctx.lineWidth = 2;
              ctx.strokeRect(aBarCenter - aBarWidth / 2, nuA >= 0 ? chartMid - nuA * barScale : chartMid, aBarWidth, Math.abs(nuA) * barScale);

              // Draw nu(B) bar
              const bBarWidth = (barLeft + barWidth - splitX) * 0.7;
              const bBarCenter = (splitX + barLeft + barWidth) / 2;
              if (nuB >= 0) {
                ctx.fillStyle = viz.colors.green + '88';
                ctx.fillRect(bBarCenter - bBarWidth / 2, chartMid - nuB * barScale, bBarWidth, nuB * barScale);
                ctx.strokeStyle = viz.colors.green;
              } else {
                ctx.fillStyle = viz.colors.red + '88';
                ctx.fillRect(bBarCenter - bBarWidth / 2, chartMid, bBarWidth, -nuB * barScale);
                ctx.strokeStyle = viz.colors.red;
              }
              ctx.lineWidth = 2;
              ctx.strokeRect(bBarCenter - bBarWidth / 2, nuB >= 0 ? chartMid - nuB * barScale : chartMid, bBarWidth, Math.abs(nuB) * barScale);

              // Labels for nu
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillStyle = nuA >= 0 ? viz.colors.green : viz.colors.red;
              ctx.fillText('nu(A) = ' + nuA.toFixed(2), aBarCenter, chartTop + chartHeight + 16);
              ctx.fillStyle = nuB >= 0 ? viz.colors.green : viz.colors.red;
              ctx.fillText('nu(B) = ' + nuB.toFixed(2), bBarCenter, chartTop + chartHeight + 16);

              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 13px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('nu = mu1 - mu2', barLeft - 50, chartMid - 50);

              // Legend: positive vs negative
              ctx.font = '11px -apple-system,sans-serif';
              ctx.fillStyle = viz.colors.green;
              ctx.textAlign = 'left';
              ctx.fillText('Positive', barLeft + barWidth + 10, chartMid - 20);
              ctx.fillStyle = viz.colors.red;
              ctx.fillText('Negative', barLeft + barWidth + 10, chartMid + 20);
            }

            draw();
          }
        }
      ],
      exercises: [
        {
          id: 'ch11-ex01',
          question: 'Show that if nu is a signed measure and E1 is a subset of E2 with |nu(E2)| < infinity, then |nu(E1)| < infinity.',
          hint: 'Write E2 = E1 union (E2 \\ E1) and use countable additivity. Since nu(E2) is finite, the sum nu(E1) + nu(E2 \\ E1) must be finite, so both terms are finite.',
          solution: 'Since E2 = E1 union (E2 \\ E1) is a disjoint union, countable additivity gives nu(E2) = nu(E1) + nu(E2 \\ E1). Since |nu(E2)| < infinity, the right side must converge, meaning nu(E1) and nu(E2 \\ E1) are both finite. Therefore |nu(E1)| < infinity.'
        },
        {
          id: 'ch11-ex02',
          question: 'Let mu be Lebesgue measure on [0, 1] and let f(x) = x - 1/2. Define nu(E) = integral_E f d mu. Is nu a signed measure? Compute nu([0, 1/2]) and nu([1/2, 1]).',
          hint: 'Check the three defining properties. For the values, compute the integrals directly.',
          solution: 'Since f is integrable on [0,1], nu is a signed measure (it inherits countable additivity from the integral). We have nu([0, 1/2]) = integral_0^{1/2} (x - 1/2) dx = [x^2/2 - x/2]_0^{1/2} = 1/8 - 1/4 = -1/8. Similarly nu([1/2, 1]) = integral_{1/2}^1 (x - 1/2) dx = [x^2/2 - x/2]_{1/2}^1 = (1/2 - 1/2) - (1/8 - 1/4) = 1/8. Note nu([0,1]) = 0.'
        },
        {
          id: 'ch11-ex03',
          question: 'Give an example of two sets E subset F with nu(E) > nu(F) for some signed measure nu. Why does this not contradict countable additivity?',
          hint: 'Consider nu = mu1 - mu2 where mu2 assigns large mass to F \\ E.',
          solution: 'Let X = {a, b}, let mu1({a}) = 3, mu1({b}) = 0, mu2({a}) = 0, mu2({b}) = 5. Then nu = mu1 - mu2 gives nu({a}) = 3 and nu(X) = 3 - 5 = -2. So {a} subset X but nu({a}) = 3 > -2 = nu(X). This does not contradict additivity: nu(X) = nu({a}) + nu({b}) = 3 + (-5) = -2 checks out. Monotonicity fails because nu({b}) = -5 is negative.'
        }
      ]
    },

    // ── Section 2: The Hahn Decomposition ──────────────────────────────────
    {
      id: 'ch11-sec02',
      title: 'The Hahn Decomposition',
      content: `

<p class="section-bridge"><em>A signed measure assigns positive values to some sets and negative values to others. The Hahn decomposition theorem shows that this dichotomy is global: the entire space can be split into a "positive part" and a "negative part" where the signed measure is consistently non-negative or non-positive.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Hahn decomposition theorem: every signed measure \\(\\nu\\) induces a partition \\(X = P \\cup N\\) where \\(\\nu\\) is non-negative on measurable subsets of \\(P\\) and non-positive on measurable subsets of \\(N\\).</p>

<h2>The Hahn Decomposition</h2>

<p>The <strong>Hahn Decomposition Theorem</strong> is one of the fundamental results about signed measures. It tells us that for any signed measure, the space \\(X\\) can be split into two pieces: one where the signed measure is nonnegative, and one where it is nonpositive. This clean separation is remarkably powerful.</p>

<div class="concept-block">
  <h3>Definition: Positive and Negative Sets</h3>
  <p>Let \\(\\nu\\) be a signed measure on \\((X, \\mathcal{M})\\).</p>
  <ul>
    <li>A set \\(P \\in \\mathcal{M}\\) is <strong>positive</strong> (for \\(\\nu\\)) if \\(\\nu(E) \\ge 0\\) for every measurable \\(E \\subset P\\).</li>
    <li>A set \\(N \\in \\mathcal{M}\\) is <strong>negative</strong> (for \\(\\nu\\)) if \\(\\nu(E) \\le 0\\) for every measurable \\(E \\subset N\\).</li>
    <li>A set is <strong>null</strong> (for \\(\\nu\\)) if \\(\\nu(E) = 0\\) for every measurable \\(E \\subset N\\).</li>
  </ul>
</div>

<p><strong>Key point:</strong> A positive set is <em>not</em> just a set with \\(\\nu(P) \\ge 0\\); it requires that <em>every</em> measurable subset has nonnegative measure. For example, if \\(\\nu(P) = 0\\) but \\(P\\) contains subsets of both positive and negative measure, then \\(P\\) is <em>not</em> a positive set.</p>

<div class="concept-block">
  <h3>Lemma (Extracting Negative Subsets)</h3>
  <p>If \\(\\nu(E) < 0\\), then \\(E\\) contains a negative set \\(N\\) with \\(\\nu(N) < 0\\).</p>
  <p>The proof proceeds by repeatedly removing subsets of maximal positive measure: if \\(E\\) itself is negative, we are done. Otherwise, find \\(E_1 \\subset E\\) with \\(\\nu(E_1) \\ge 1/n_1\\) for the smallest such \\(n_1\\), remove it, and repeat. The procedure terminates because the partial sums of positive measures are bounded by \\(|\\nu(E)|\\).</p>
</div>

<h3>The Hahn Decomposition Theorem</h3>

<div class="concept-block">
  <h3>Theorem (Hahn Decomposition)</h3>
  <p>Let \\(\\nu\\) be a signed measure on \\((X, \\mathcal{M})\\). There exist sets \\(P, N \\in \\mathcal{M}\\) such that:</p>
  <ol>
    <li>\\(P\\) is a positive set and \\(N\\) is a negative set for \\(\\nu\\)</li>
    <li>\\(X = P \\cup N\\) and \\(P \\cap N = \\varnothing\\)</li>
  </ol>
  <p>The pair \\((P, N)\\) is called a <strong>Hahn decomposition</strong> of \\(X\\) with respect to \\(\\nu\\).</p>
</div>

<h3>Proof Sketch</h3>

<p>Assume \\(\\nu\\) does not take the value \\(+\\infty\\) (the other case is symmetric). Define</p>
\\[ s = \\inf\\{\\nu(N) : N \\text{ is a negative set}\\} \\]
<p>Since \\(\\varnothing\\) is negative and \\(\\nu(\\varnothing) = 0\\), we have \\(-\\infty \\le s \\le 0\\).</p>

<p>Choose negative sets \\(N_1, N_2, \\ldots\\) with \\(\\nu(N_j) \\to s\\). Set \\(N = \\bigcup_{j=1}^{\\infty} N_j\\). One shows that \\(N\\) is a negative set (any measurable subset of \\(N\\) has nonpositive measure). Then \\(P = X \\setminus N\\) must be a positive set. If \\(P\\) contained a subset \\(E\\) with \\(\\nu(E) < 0\\), the extraction lemma would produce a negative set \\(A \\subset E\\) with \\(\\nu(A) < 0\\), and \\(N \\cup A\\) would be a negative set with \\(\\nu(N \\cup A) = \\nu(N) + \\nu(A) < s\\), contradicting the definition of \\(s\\).</p>

<h3>Uniqueness (Almost)</h3>

<p>The Hahn decomposition is <strong>unique up to null sets</strong>: if \\((P, N)\\) and \\((P', N')\\) are both Hahn decompositions, then \\(P \\triangle P' = (P \\setminus P') \\cup (P' \\setminus P)\\) is a null set for \\(\\nu\\). This means:</p>
<ul>
  <li>\\(\\nu(E) = 0\\) for every measurable \\(E \\subset P \\triangle P'\\)</li>
  <li>For any measurable set \\(E\\), \\(\\nu(E \\cap P) = \\nu(E \\cap P')\\)</li>
</ul>
`,
      visualizations: [
        {
          id: 'viz-hahn-decomposition',
          title: 'Hahn Decomposition of the Real Line',
          setup(container) {
            const viz = new VizEngine(container, { width: 700, height: 400, scale: 55, originX: 350, originY: 260 });
            const ctx = viz.ctx;

            let boundary = 0;
            const drag = viz.addDraggable('bdy', 0, 0, viz.colors.white, 8);

            function f(x) { return Math.sin(x) + 0.3 * x; }

            viz.animate(function() {
              boundary = drag.x;
              boundary = Math.max(-5, Math.min(5, boundary));
              drag.x = boundary;
              drag.y = 0;

              viz.clear();
              viz.drawGrid(1);
              viz.drawAxes();

              // Draw the function f
              viz.drawFunction(f, -6, 6, viz.colors.white, 2);

              // Shade positive region (P set: where f > 0 relative to boundary)
              // Here we illustrate: P is the half where nu is positive
              const steps = 300;
              const xMin = -6, xMax = 6;

              // Shade left half and right half with different colors based on boundary
              for (let i = 0; i < steps; i++) {
                var x0 = xMin + (xMax - xMin) * i / steps;
                var x1 = xMin + (xMax - xMin) * (i + 1) / steps;
                var y0 = f(x0);
                var y1 = f(x1);
                var xMid = (x0 + x1) / 2;
                var yMid = f(xMid);

                var s0 = viz.toScreen(x0, Math.max(y0, 0));
                var s1 = viz.toScreen(x1, Math.max(y1, 0));
                var sb0 = viz.toScreen(x0, Math.min(y0, 0));
                var sb1 = viz.toScreen(x1, Math.min(y1, 0));
                var szero0 = viz.toScreen(x0, 0);
                var szero1 = viz.toScreen(x1, 0);

                if (xMid < boundary) {
                  // Negative set region
                  if (yMid < 0) {
                    ctx.fillStyle = viz.colors.red + '33';
                    ctx.fillRect(szero0[0], szero0[1], szero1[0] - szero0[0] + 1, sb0[1] - szero0[1]);
                  } else {
                    ctx.fillStyle = viz.colors.red + '15';
                    ctx.fillRect(s0[0], s0[1], s1[0] - s0[0] + 1, szero0[1] - s0[1]);
                  }
                } else {
                  // Positive set region
                  if (yMid > 0) {
                    ctx.fillStyle = viz.colors.green + '33';
                    ctx.fillRect(s0[0], s0[1], s1[0] - s0[0] + 1, szero0[1] - s0[1]);
                  } else {
                    ctx.fillStyle = viz.colors.green + '15';
                    ctx.fillRect(szero0[0], szero0[1], szero1[0] - szero0[0] + 1, sb0[1] - szero0[1]);
                  }
                }
              }

              // Draw boundary line
              var bScreen = viz.toScreen(boundary, 0);
              ctx.strokeStyle = viz.colors.yellow;
              ctx.lineWidth = 2;
              ctx.setLineDash([6, 4]);
              ctx.beginPath();
              ctx.moveTo(bScreen[0], 0);
              ctx.lineTo(bScreen[0], viz.height);
              ctx.stroke();
              ctx.setLineDash([]);

              // Redraw function on top
              viz.drawFunction(f, -6, 6, viz.colors.white, 2);

              // Labels
              ctx.fillStyle = viz.colors.red;
              ctx.font = 'bold 14px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('N (negative set)', bScreen[0] / 2, 25);

              ctx.fillStyle = viz.colors.green;
              ctx.fillText('P (positive set)', (bScreen[0] + viz.width) / 2, 25);

              ctx.fillStyle = viz.colors.yellow;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.fillText('Drag boundary', bScreen[0], viz.height - 15);

              // Draw draggable
              viz.drawDraggables();

              // Compute approximate nu values
              var nuLeft = 0, nuRight = 0;
              var dx = 0.01;
              for (var xx = -6; xx < boundary; xx += dx) { nuLeft += f(xx) * dx; }
              for (var xx2 = boundary; xx2 < 6; xx2 += dx) { nuRight += f(xx2) * dx; }

              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('nu(N) = ' + nuLeft.toFixed(2), 10, viz.height - 40);
              ctx.textAlign = 'right';
              ctx.fillText('nu(P) = ' + nuRight.toFixed(2), viz.width - 10, viz.height - 40);
            });
          }
        }
      ],
      exercises: [
        {
          id: 'ch11-ex04',
          question: 'Prove that any measurable subset of a positive set is positive.',
          hint: 'If P is positive and E subset P is measurable, consider any measurable F subset E. Then F subset P as well.',
          solution: 'Let P be a positive set for nu and let E subset P be measurable. For any measurable F subset E, we have F subset P. Since P is positive, nu(F) >= 0. Since F was an arbitrary measurable subset of E, the set E is positive.'
        },
        {
          id: 'ch11-ex05',
          question: 'Show that the countable union of positive sets is positive.',
          hint: 'Let P = union of P_n. Make the P_n disjoint first (Q_n = P_n \\ union_{j<n} P_j), and use countable additivity.',
          solution: 'Let P_1, P_2, ... be positive sets. Define Q_1 = P_1 and Q_n = P_n \\ (P_1 union ... union P_{n-1}) for n >= 2. Each Q_n subset P_n is positive (subsets of positive sets are positive). Let E subset union P_n = union Q_n be measurable. Then E = union (E intersect Q_n) disjoint, so nu(E) = sum nu(E intersect Q_n) >= 0 since each E intersect Q_n subset Q_n and Q_n is positive. Thus the union is positive.'
        },
        {
          id: 'ch11-ex06',
          question: 'Show that the Hahn decomposition is essentially unique: if (P, N) and (P\', N\') are two Hahn decompositions, then for any measurable set E, nu(E intersect P) = nu(E intersect P\').',
          hint: 'Note E intersect P intersect N\' is a subset of both P (positive set) and N\' (negative set).',
          solution: 'For any measurable E, write E intersect P = (E intersect P intersect P\') union (E intersect P intersect N\'). The set E intersect P intersect N\' is a subset of P (positive) and a subset of N\' (negative), so nu(E intersect P intersect N\') = 0. Similarly, E intersect P\' = (E intersect P\' intersect P) union (E intersect P\' intersect N), and nu(E intersect P\' intersect N) = 0. Thus nu(E intersect P) = nu(E intersect P intersect P\') = nu(E intersect P\').'
        }
      ]
    },

    // ── Section 3: The Jordan Decomposition ────────────────────────────────
    {
      id: 'ch11-sec03',
      title: 'The Jordan Decomposition',
      content: `

<p class="section-bridge"><em>The Hahn decomposition splits the <em>space</em>. The Jordan decomposition splits the <em>measure</em>: every signed measure is the difference of two positive measures, \\(\\nu = \\nu^+ - \\nu^-\\). This canonical representation is the key to extending all of measure theory to signed measures.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define the Jordan decomposition \\(\\nu = \\nu^+ - \\nu^-\\), prove existence and minimality, and show how it arises from the Hahn decomposition.</p>

<h2>The Jordan Decomposition</h2>

<p>The Hahn decomposition splits the <em>space</em> into positive and negative parts. The <strong>Jordan decomposition</strong> does something complementary: it splits the <em>signed measure itself</em> into a positive part and a negative part.</p>

<div class="concept-block">
  <h3>Definition: Positive and Negative Variations</h3>
  <p>Let \\(\\nu\\) be a signed measure on \\((X, \\mathcal{M})\\) and let \\((P, N)\\) be a Hahn decomposition of \\(X\\). Define:</p>
  \\[ \\nu^+(E) = \\nu(E \\cap P), \\qquad \\nu^-(E) = -\\nu(E \\cap N) \\]
  <p>for all \\(E \\in \\mathcal{M}\\).</p>
  <ul>
    <li>\\(\\nu^+\\) is called the <strong>positive variation</strong> of \\(\\nu\\)</li>
    <li>\\(\\nu^-\\) is called the <strong>negative variation</strong> of \\(\\nu\\)</li>
  </ul>
</div>

<p>Both \\(\\nu^+\\) and \\(\\nu^-\\) are <strong>positive measures</strong> (they take values in \\([0, +\\infty]\\)). By the essential uniqueness of the Hahn decomposition, they do not depend on the particular choice of \\((P, N)\\).</p>

<div class="concept-block">
  <h3>Theorem (Jordan Decomposition)</h3>
  <p>Every signed measure \\(\\nu\\) can be written as</p>
  \\[ \\nu = \\nu^+ - \\nu^- \\]
  <p>where \\(\\nu^+\\) and \\(\\nu^-\\) are positive measures, at least one of which is finite. Moreover, this decomposition is <strong>minimal</strong> in the following sense: if \\(\\nu = \\mu_1 - \\mu_2\\) for positive measures \\(\\mu_1, \\mu_2\\), then \\(\\mu_1 \\ge \\nu^+\\) and \\(\\mu_2 \\ge \\nu^-\\).</p>
</div>

<h3>Proof</h3>

<p>The decomposition \\(\\nu = \\nu^+ - \\nu^-\\) follows immediately from the definitions. For any \\(E \\in \\mathcal{M}\\):</p>
\\[ \\nu^+(E) - \\nu^-(E) = \\nu(E \\cap P) - (-\\nu(E \\cap N)) = \\nu(E \\cap P) + \\nu(E \\cap N) = \\nu(E) \\]
<p>since \\(E = (E \\cap P) \\cup (E \\cap N)\\) is a disjoint union.</p>

<p>For minimality: if \\(\\nu = \\mu_1 - \\mu_2\\), then for any \\(E\\):
\\[ \\nu^+(E) = \\nu(E \\cap P) = \\mu_1(E \\cap P) - \\mu_2(E \\cap P) \\le \\mu_1(E \\cap P) \\le \\mu_1(E) \\]
so \\(\\mu_1 \\ge \\nu^+\\). Similarly \\(\\mu_2 \\ge \\nu^-\\).</p>

<h3>Important Properties</h3>

<ul>
  <li><strong>Mutual singularity:</strong> \\(\\nu^+ \\perp \\nu^-\\) (they live on disjoint sets \\(P\\) and \\(N\\)).</li>
  <li><strong>Finiteness:</strong> \\(\\nu\\) is finite if and only if both \\(\\nu^+\\) and \\(\\nu^-\\) are finite.</li>
  <li><strong>For the integral signed measure:</strong> If \\(\\nu(E) = \\int_E f \\, d\\mu\\), then \\(\\nu^+(E) = \\int_E f^+ \\, d\\mu\\) and \\(\\nu^-(E) = \\int_E f^- \\, d\\mu\\), where \\(f^+ = \\max(f, 0)\\) and \\(f^- = \\max(-f, 0)\\).</li>
</ul>

<div class="concept-block">
  <h3>Analogy: Jordan Decomposition of Functions</h3>
  <p>Just as any function of bounded variation \\(f\\) on \\([a,b]\\) can be written as \\(f = g - h\\) with \\(g, h\\) increasing (the Jordan decomposition of functions), any signed measure can be written as a difference of positive measures. The "positive part" and "negative part" of a signed measure are exactly analogous to the increasing components of a BV function.</p>
</div>
`,
      visualizations: [
        {
          id: 'viz-jordan-decomposition',
          title: 'Jordan Decomposition of a Signed Measure',
          setup(container) {
            const viz = new VizEngine(container, { width: 700, height: 420, scale: 40, originX: 80, originY: 280 });
            const ctx = viz.ctx;

            let alpha = 1.0;
            VizEngine.createSlider(container, 'Parameter alpha', 0.2, 3.0, alpha, 0.1, v => { alpha = v; draw(); });

            function draw() {
              viz.clear();

              var barLeft = 100;
              var barWidth = 520;
              var numBars = 8;
              var barW = barWidth / numBars - 4;

              function density(x) {
                return Math.sin(alpha * x) * Math.exp(-0.1 * x * x);
              }

              // Compute nu, nu+, nu- for 8 intervals
              var intervals = [];
              for (var i = 0; i < numBars; i++) {
                var xLow = -4 + i;
                var xHigh = xLow + 1;
                var val = 0;
                var dx = 0.01;
                for (var xx = xLow; xx < xHigh; xx += dx) {
                  val += density(xx) * dx;
                }
                intervals.push({ x: xLow, w: 1, nu: val, nuPlus: Math.max(val, 0), nuMinus: Math.max(-val, 0) });
              }

              var maxVal = 0;
              for (var j = 0; j < intervals.length; j++) {
                maxVal = Math.max(maxVal, Math.abs(intervals[j].nu), intervals[j].nuPlus, intervals[j].nuMinus);
              }
              if (maxVal < 0.01) maxVal = 1;

              // Title
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 14px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Jordan Decomposition: nu = nu+ - nu-', 350, 18);

              // Draw three rows of bar charts
              var rowHeight = 110;
              var chartLabels = ['nu (signed)', 'nu+ (positive variation)', 'nu- (negative variation)'];
              var chartColors = [null, viz.colors.green, viz.colors.red];

              for (var row = 0; row < 3; row++) {
                var rowTop = 40 + row * (rowHeight + 15);
                var midY = rowTop + rowHeight / 2;

                // Zero line
                ctx.strokeStyle = viz.colors.axis;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(barLeft, midY);
                ctx.lineTo(barLeft + barWidth, midY);
                ctx.stroke();

                // Label
                ctx.fillStyle = viz.colors.text;
                ctx.font = '12px -apple-system,sans-serif';
                ctx.textAlign = 'right';
                ctx.fillText(chartLabels[row], barLeft - 8, midY);

                var barScale = (rowHeight / 2 - 5) / maxVal;

                for (var k = 0; k < numBars; k++) {
                  var bx = barLeft + k * (barW + 4);
                  var val2;
                  if (row === 0) val2 = intervals[k].nu;
                  else if (row === 1) val2 = intervals[k].nuPlus;
                  else val2 = intervals[k].nuMinus;

                  var color;
                  if (row === 0) color = val2 >= 0 ? viz.colors.green : viz.colors.red;
                  else color = chartColors[row];

                  var barH = Math.abs(val2) * barScale;

                  if (val2 >= 0) {
                    ctx.fillStyle = color + '77';
                    ctx.fillRect(bx, midY - barH, barW, barH);
                    ctx.strokeStyle = color;
                    ctx.lineWidth = 1.5;
                    ctx.strokeRect(bx, midY - barH, barW, barH);
                  } else {
                    ctx.fillStyle = color + '77';
                    ctx.fillRect(bx, midY, barW, barH);
                    ctx.strokeStyle = color;
                    ctx.lineWidth = 1.5;
                    ctx.strokeRect(bx, midY, barW, barH);
                  }
                }
              }
            }

            draw();
          }
        }
      ],
      exercises: [
        {
          id: 'ch11-ex07',
          question: 'Let nu(E) = integral_E (x^2 - 1) dx on ([0, 2], Borel sets, Lebesgue measure). Find nu+, nu-, and verify that nu = nu+ - nu-.',
          hint: 'The Hahn decomposition is P = [1, 2] (where x^2 - 1 >= 0) and N = [0, 1) (where x^2 - 1 < 0). Then nu+ and nu- are integrals of the positive and negative parts.',
          solution: 'The function f(x) = x^2 - 1 is negative on [0, 1) and nonnegative on [1, 2]. So P = [1, 2], N = [0, 1). For measurable E: nu+(E) = integral_{E intersect [1,2]} (x^2 - 1) dx and nu-(E) = -integral_{E intersect [0,1)} (x^2 - 1) dx = integral_{E intersect [0,1)} (1 - x^2) dx. Total: nu+([0,2]) = integral_1^2 (x^2-1)dx = [x^3/3 - x]_1^2 = (8/3 - 2) - (1/3 - 1) = 2/3 + 2/3 = 4/3. nu-([0,2]) = integral_0^1 (1-x^2)dx = [x - x^3/3]_0^1 = 2/3. Check: nu = 4/3 - 2/3 = 2/3 = integral_0^2 (x^2-1)dx = [x^3/3 - x]_0^2 = 8/3 - 2 = 2/3.'
        },
        {
          id: 'ch11-ex08',
          question: 'Prove the minimality of the Jordan decomposition: if nu = mu1 - mu2 for positive measures mu1, mu2, then mu1 >= nu+ and mu2 >= nu-.',
          hint: 'For any measurable E, use the Hahn decomposition (P, N) and the fact that mu2 is nonneg.',
          solution: 'Let (P, N) be a Hahn decomposition. For any measurable E: mu1(E) >= mu1(E intersect P) = nu(E intersect P) + mu2(E intersect P) >= nu(E intersect P) = nu+(E), where we used mu2(E intersect P) >= 0. So mu1 >= nu+. Similarly: mu2(E) >= mu2(E intersect N) = -nu(E intersect N) + mu1(E intersect N) >= -nu(E intersect N) = nu-(E). So mu2 >= nu-.'
        },
        {
          id: 'ch11-ex09',
          question: 'Show that nu+ and nu- are mutually singular: nu+ perpendicular to nu-.',
          hint: 'The Hahn decomposition (P, N) provides the disjoint sets needed for the definition of mutual singularity.',
          solution: 'By definition, nu+(E) = nu(E intersect P) and nu-(E) = -nu(E intersect N). For any E subset N: nu+(E) = nu(E intersect P) = nu(empty) = 0 (since E subset N implies E intersect P = empty). So nu+ is concentrated on P. For any E subset P: nu-(E) = -nu(E intersect N) = -nu(empty) = 0. So nu- is concentrated on N. Since X = P union N disjoint, with nu+ living on P and nu- living on N, we have nu+ perpendicular to nu-.'
        }
      ]
    },

    // ── Section 4: Total Variation ──────────────────────────────────────────
    {
      id: 'ch11-sec04',
      title: 'Total Variation',
      content: `

<p class="section-bridge"><em>The total variation measure \\(|\\nu| = \\nu^+ + \\nu^-\\) captures the "absolute size" of a signed measure. It plays the same role for signed measures that the absolute value plays for real numbers, and the total variation norm \\(\\|\\nu\\| = |\\nu|(X)\\) makes the space of signed measures a Banach space.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define the total variation measure and total variation norm, prove the partition characterization of total variation, and see the connection to BV functions in Chapter 13.</p>

<h2>Total Variation</h2>

<p>The <strong>total variation</strong> of a signed measure captures its "total magnitude," ignoring signs. It plays a role analogous to the absolute value of a real number, or the total variation of a function of bounded variation.</p>

<div class="concept-block">
  <h3>Definition: Total Variation Measure</h3>
  <p>Let \\(\\nu\\) be a signed measure with Jordan decomposition \\(\\nu = \\nu^+ - \\nu^-\\). The <strong>total variation measure</strong> is</p>
  \\[ |\\nu| = \\nu^+ + \\nu^- \\]
  <p>This is a positive measure.</p>
</div>

<h3>Alternative Characterization</h3>

<p>The total variation can also be defined directly, without reference to the Jordan decomposition:</p>

\\[ |\\nu|(E) = \\sup\\left\\{\\sum_{j=1}^{n} |\\nu(E_j)| : E = \\bigsqcup_{j=1}^{n} E_j \\text{ is a finite measurable partition}\\right\\} \\]

<p>This formula says: to compute \\(|\\nu|(E)\\), partition \\(E\\) into finitely many measurable pieces, sum up the absolute values \\(|\\nu(E_j)|\\), and take the supremum over all such partitions. The supremum agrees with \\(\\nu^+(E) + \\nu^-(E)\\).</p>

<div class="concept-block">
  <h3>Properties of Total Variation</h3>
  <ul>
    <li>\\(|\\nu|\\) is a positive measure on \\((X, \\mathcal{M})\\)</li>
    <li>\\(|\\nu(E)| \\le |\\nu|(E)\\) for all \\(E \\in \\mathcal{M}\\) (the "triangle inequality")</li>
    <li>\\(\\nu \\ll |\\nu|\\) (\\(\\nu\\) is absolutely continuous with respect to \\(|\\nu|\\))</li>
    <li>\\(|\\nu|(E) = 0\\) if and only if \\(\\nu(F) = 0\\) for every measurable \\(F \\subset E\\)</li>
    <li>\\(\\nu\\) is finite if and only if \\(|\\nu|(X) < \\infty\\), in which case \\(|\\nu|(X)\\) is called the <strong>total variation</strong> of \\(\\nu\\)</li>
  </ul>
</div>

<h3>Relationship to the Hahn Decomposition</h3>

<p>If \\((P, N)\\) is a Hahn decomposition, then for any \\(E\\):</p>
\\[ |\\nu|(E) = \\nu(E \\cap P) - \\nu(E \\cap N) \\]

<p>This is because \\(\\nu^+(E) = \\nu(E \\cap P)\\) and \\(\\nu^-(E) = -\\nu(E \\cap N)\\), so their sum equals \\(\\nu(E \\cap P) - \\nu(E \\cap N)\\). In particular:</p>
\\[ |\\nu|(X) = \\nu(P) - \\nu(N) = \\nu(P) + |\\nu(N)| \\]

<h3>The Total Variation Norm</h3>

<p>The quantity \\(\\|\\nu\\| = |\\nu|(X)\\) defines a norm on the space of finite signed measures. This makes the space of finite signed measures on \\((X, \\mathcal{M})\\) into a Banach space.</p>

<div class="concept-block">
  <h3>Example</h3>
  <p>Let \\(\\nu(E) = \\int_E \\sin(x) \\, dx\\) on \\([0, 2\\pi]\\). Then \\(\\nu^+(E) = \\int_E \\sin^+(x) \\, dx\\) and \\(\\nu^-(E) = \\int_E \\sin^-(x) \\, dx\\), so:</p>
  \\[ |\\nu|([0, 2\\pi]) = \\int_0^{2\\pi} |\\sin(x)| \\, dx = 4 \\]
  <p>Even though \\(\\nu([0, 2\\pi]) = 0\\), the total variation is 4, reflecting the total "oscillation" of the signed measure.</p>
</div>
`,
      visualizations: [
        {
          id: 'viz-total-variation',
          title: 'Total Variation of a Signed Measure',
          setup(container) {
            const viz = new VizEngine(container, { width: 700, height: 400, scale: 30, originX: 60, originY: 220 });
            const ctx = viz.ctx;

            let freq = 1.0;
            VizEngine.createSlider(container, 'Frequency', 0.5, 3.0, freq, 0.1, v => { freq = v; draw(); });

            function draw() {
              viz.clear();

              var left = 80;
              var right = 660;
              var chartWidth = right - left;
              var topY = 30;
              var midY = 200;
              var botY = 370;
              var chartH = 150;

              // x range [0, 2pi]
              var xMin = 0, xMax = 2 * Math.PI;

              function density(x) { return Math.sin(freq * x); }

              function toPixelX(x) { return left + (x - xMin) / (xMax - xMin) * chartWidth; }

              // Draw density curve and shaded regions
              var steps = 300;
              var posArea = 0, negArea = 0;
              var dx = (xMax - xMin) / steps;

              // Shade positive and negative parts
              for (var i = 0; i < steps; i++) {
                var x0 = xMin + (xMax - xMin) * i / steps;
                var x1 = xMin + (xMax - xMin) * (i + 1) / steps;
                var y = density((x0 + x1) / 2);
                var px0 = toPixelX(x0);
                var px1 = toPixelX(x1);
                var barH = Math.abs(y) / 1.5 * (chartH / 2);

                if (y >= 0) {
                  ctx.fillStyle = viz.colors.green + '44';
                  ctx.fillRect(px0, midY - barH, px1 - px0 + 1, barH);
                  posArea += y * dx;
                } else {
                  ctx.fillStyle = viz.colors.red + '44';
                  ctx.fillRect(px0, midY, px1 - px0 + 1, barH);
                  negArea += (-y) * dx;
                }
              }

              // Zero line
              ctx.strokeStyle = viz.colors.axis;
              ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(left, midY); ctx.lineTo(right, midY); ctx.stroke();

              // Density curve
              ctx.strokeStyle = viz.colors.white;
              ctx.lineWidth = 2;
              ctx.beginPath();
              for (var j = 0; j <= steps; j++) {
                var xc = xMin + (xMax - xMin) * j / steps;
                var yc = density(xc);
                var px = toPixelX(xc);
                var py = midY - yc / 1.5 * (chartH / 2);
                j === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
              }
              ctx.stroke();

              // Title
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 14px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('nu(E) = integral_E sin(' + freq.toFixed(1) + 'x) dx on [0, 2pi]', 370, 15);

              // Info panel
              ctx.font = '13px -apple-system,sans-serif';
              ctx.textAlign = 'left';

              ctx.fillStyle = viz.colors.green;
              ctx.fillText('nu+([0,2pi]) = ' + posArea.toFixed(3), left, botY - 15);

              ctx.fillStyle = viz.colors.red;
              ctx.fillText('nu-([0,2pi]) = ' + negArea.toFixed(3), left + 200, botY - 15);

              ctx.fillStyle = viz.colors.yellow;
              ctx.fillText('|nu|([0,2pi]) = ' + (posArea + negArea).toFixed(3), left + 420, botY - 15);

              ctx.fillStyle = viz.colors.text;
              ctx.fillText('nu([0,2pi]) = ' + (posArea - negArea).toFixed(3), left, botY + 5);
            }

            draw();
          }
        },
        {
          id: 'viz-total-variation-partition',
          title: 'Total Variation via Partitions',
          setup(container) {
            const viz = new VizEngine(container, { width: 700, height: 380, scale: 30, originX: 60, originY: 200 });
            const ctx = viz.ctx;

            let numParts = 4;
            VizEngine.createSlider(container, 'Partition size n', 2, 16, numParts, 1, v => { numParts = Math.round(v); draw(); });

            function density(x) { return Math.sin(x) * (1 + 0.3 * Math.cos(2 * x)); }

            function draw() {
              viz.clear();

              var left = 80, right = 660, chartWidth = right - left;
              var midY = 190;
              var xMin = 0, xMax = 2 * Math.PI;
              var chartH = 140;
              var maxAbsVal = 1.5;

              function toPixelX(x) { return left + (x - xMin) / (xMax - xMin) * chartWidth; }

              // Zero line
              ctx.strokeStyle = viz.colors.axis;
              ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(left, midY); ctx.lineTo(right, midY); ctx.stroke();

              // Draw partition bars and compute sum |nu(E_j)|
              var totalVar = 0;
              var dx = (xMax - xMin) / numParts;
              var barColors = [viz.colors.blue, viz.colors.teal, viz.colors.purple, viz.colors.orange, viz.colors.green, viz.colors.pink, viz.colors.yellow, viz.colors.red];

              for (var i = 0; i < numParts; i++) {
                var xL = xMin + i * dx;
                var xR = xL + dx;
                var nuVal = 0;
                var subSteps = 100;
                var subDx = dx / subSteps;
                for (var s = 0; s < subSteps; s++) {
                  nuVal += density(xL + (s + 0.5) * subDx) * subDx;
                }

                totalVar += Math.abs(nuVal);

                var px0 = toPixelX(xL);
                var px1 = toPixelX(xR);
                var barH = Math.abs(nuVal) / maxAbsVal * (chartH / 2);
                var col = barColors[i % barColors.length];

                if (nuVal >= 0) {
                  ctx.fillStyle = col + '55';
                  ctx.fillRect(px0 + 1, midY - barH, px1 - px0 - 2, barH);
                  ctx.strokeStyle = col;
                  ctx.lineWidth = 2;
                  ctx.strokeRect(px0 + 1, midY - barH, px1 - px0 - 2, barH);
                } else {
                  ctx.fillStyle = col + '55';
                  ctx.fillRect(px0 + 1, midY, px1 - px0 - 2, barH);
                  ctx.strokeStyle = col;
                  ctx.lineWidth = 2;
                  ctx.strokeRect(px0 + 1, midY, px1 - px0 - 2, barH);
                }

                // Label
                ctx.fillStyle = col;
                ctx.font = '10px -apple-system,sans-serif';
                ctx.textAlign = 'center';
                var labelY = nuVal >= 0 ? midY - barH - 10 : midY + barH + 12;
                ctx.fillText(nuVal.toFixed(2), (px0 + px1) / 2, labelY);
              }

              // Draw the density curve on top
              ctx.strokeStyle = viz.colors.white;
              ctx.lineWidth = 2;
              ctx.beginPath();
              var steps = 300;
              for (var j = 0; j <= steps; j++) {
                var xc = xMin + (xMax - xMin) * j / steps;
                var yc = density(xc);
                var px = toPixelX(xc);
                var py = midY - yc / maxAbsVal * (chartH / 2);
                j === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
              }
              ctx.stroke();

              // Title
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 14px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('|nu|(E) = sup over partitions of sum |nu(E_j)|', 370, 15);

              // Show the total variation sum
              ctx.fillStyle = viz.colors.yellow;
              ctx.font = '14px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('sum |nu(E_j)| = ' + totalVar.toFixed(4) + '  (n = ' + numParts + ' parts)', 370, midY + chartH / 2 + 40);

              ctx.fillStyle = viz.colors.text;
              ctx.font = '11px -apple-system,sans-serif';
              ctx.fillText('Increase n to approach the true total variation |nu|(X)', 370, midY + chartH / 2 + 60);
            }

            draw();
          }
        }
      ],
      exercises: [
        {
          id: 'ch11-ex10',
          question: 'Prove that |nu(E)| <= |nu|(E) for every measurable set E.',
          hint: 'Use the Jordan decomposition nu = nu+ - nu- and the triangle inequality for real numbers.',
          solution: '|nu(E)| = |nu+(E) - nu-(E)| <= nu+(E) + nu-(E) = |nu|(E). The first equality is the Jordan decomposition, the inequality is the real triangle inequality, and the last equality is the definition of |nu|.'
        },
        {
          id: 'ch11-ex11',
          question: 'Show that for a finite signed measure nu, the map E -> |nu|(E) is the smallest positive measure mu such that |nu(E)| <= mu(E) for all E.',
          hint: 'If |nu(E)| <= mu(E), apply this to E intersect P and E intersect N from the Hahn decomposition.',
          solution: 'Suppose mu is a positive measure with |nu(E)| <= mu(E) for all E. Let (P, N) be a Hahn decomposition. Then: |nu|(E) = nu+(E) + nu-(E) = nu(E intersect P) + (-nu(E intersect N)) = |nu(E intersect P)| + |nu(E intersect N)| <= mu(E intersect P) + mu(E intersect N) = mu(E). So |nu| <= mu.'
        },
        {
          id: 'ch11-ex12',
          question: 'Compute |nu|([-pi, pi]) where nu(E) = integral_E cos(x) dx (Lebesgue measure).',
          hint: 'Find the Hahn decomposition: where is cos(x) >= 0 and where is cos(x) < 0 on [-pi, pi]?',
          solution: 'On [-pi, pi], cos(x) >= 0 on [-pi/2, pi/2] and cos(x) <= 0 on [-pi, -pi/2) union (pi/2, pi]. The Hahn decomposition is P = [-pi/2, pi/2], N = [-pi, -pi/2) union (pi/2, pi]. Thus |nu|([-pi, pi]) = integral_{-pi/2}^{pi/2} cos(x) dx + integral of |cos(x)| over N = [sin(x)]_{-pi/2}^{pi/2} + integral_{-pi}^{-pi/2} (-cos x) dx + integral_{pi/2}^{pi} (-cos x) dx = 2 + 1 + 1 = 4.'
        }
      ]
    },

    // ── Section 5: Mutually Singular Measures ──────────────────────────────
    {
      id: 'ch11-sec05',
      title: 'Mutually Singular Measures',
      content: `

<p class="section-bridge"><em>Two measures are mutually singular when they "live on different parts" of the space, each concentrating on a set that is null for the other. Mutual singularity and absolute continuity are the two extreme relationships between measures, and they will be the protagonists of the Lebesgue decomposition in Chapter 12.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define mutual singularity (\\(\\mu \\perp \\nu\\)), prove basic properties, explore geometric examples, and motivate the Lebesgue decomposition as a synthesis of singularity and absolute continuity.</p>

<h2>Mutually Singular Measures</h2>

<p>The concept of <strong>mutual singularity</strong> formalizes the idea that two measures "live on disjoint parts" of the space. This notion is central to the Jordan decomposition and to the Lebesgue decomposition theorem that we will encounter in the next chapter.</p>

<div class="concept-block">
  <h3>Definition: Mutual Singularity</h3>
  <p>Two positive measures \\(\\mu\\) and \\(\\nu\\) on \\((X, \\mathcal{M})\\) are <strong>mutually singular</strong>, written \\(\\mu \\perp \\nu\\), if there exist disjoint measurable sets \\(A, B\\) with \\(X = A \\cup B\\) such that:</p>
  \\[ \\mu(B) = 0 \\quad \\text{and} \\quad \\nu(A) = 0 \\]
  <p>Equivalently, \\(\\mu\\) is concentrated on \\(A\\) and \\(\\nu\\) is concentrated on \\(B\\).</p>
</div>

<p>The notation \\(\\mu \\perp \\nu\\) is suggestive of orthogonality. Indeed, in the Hilbert space \\(L^2\\), if \\(\\mu \\perp \\nu\\) and both are absolutely continuous with respect to some reference measure, then their Radon-Nikodym derivatives are "orthogonal" in a natural sense.</p>

<h3>Examples</h3>

<div class="concept-block">
  <h3>Example 1: Discrete vs. Continuous</h3>
  <p>Let \\(\\mu\\) be Lebesgue measure on \\(\\mathbb{R}\\) and \\(\\nu = \\sum_{n=1}^{\\infty} 2^{-n} \\delta_{q_n}\\) where \\(\\{q_n\\}\\) is an enumeration of the rationals. Then \\(\\mu \\perp \\nu\\): take \\(A = \\mathbb{R} \\setminus \\mathbb{Q}\\) (irrationals) and \\(B = \\mathbb{Q}\\). We have \\(\\mu(B) = 0\\) (rationals have Lebesgue measure zero) and \\(\\nu(A) = 0\\) (\\(\\nu\\) charges only rationals).</p>
</div>

<div class="concept-block">
  <h3>Example 2: The Cantor Measure</h3>
  <p>The <strong>Cantor measure</strong> (the distribution of a \\(\\text{Uniform}([0,1])\\) random variable filtered through the Cantor function) is mutually singular to Lebesgue measure. The Cantor measure is concentrated on the Cantor set \\(C\\), which has Lebesgue measure zero. So \\(\\mu_C \\perp m\\) where \\(m\\) is Lebesgue measure.</p>
</div>

<div class="concept-block">
  <h3>Example 3: Jordan Decomposition</h3>
  <p>For any signed measure \\(\\nu\\), the positive and negative variations satisfy \\(\\nu^+ \\perp \\nu^-\\). The Hahn decomposition \\((P, N)\\) provides the witnessing sets: \\(\\nu^+\\) is concentrated on \\(P\\) and \\(\\nu^-\\) is concentrated on \\(N\\).</p>
</div>

<h3>Properties</h3>

<ul>
  <li><strong>Symmetry:</strong> \\(\\mu \\perp \\nu\\) if and only if \\(\\nu \\perp \\mu\\).</li>
  <li><strong>The zero measure:</strong> \\(\\mu \\perp 0\\) for every measure \\(\\mu\\).</li>
  <li><strong>Absolute continuity vs. singularity:</strong> If \\(\\mu \\perp \\nu\\) and \\(\\mu \\ll \\nu\\) (\\(\\mu\\) is absolutely continuous w.r.t. \\(\\nu\\)), then \\(\\mu = 0\\). These are "opposite" relationships.</li>
  <li><strong>Characterization via Hahn:</strong> If \\(\\nu\\) is a signed measure, then \\(\\nu \\perp \\mu\\) (for a positive measure \\(\\mu\\)) if and only if there exists a measurable set \\(A\\) such that \\(A\\) is null for \\(\\nu\\) (i.e., \\(|\\nu|(A) = 0\\)) and \\(\\mu(A^c) = 0\\).</li>
</ul>

<h3>Connection to the Lebesgue Decomposition</h3>

<p>The <strong>Lebesgue Decomposition Theorem</strong> (next chapter) states that any \\(\\sigma\\)-finite measure \\(\\nu\\) can be uniquely decomposed as \\(\\nu = \\nu_{ac} + \\nu_s\\) where \\(\\nu_{ac} \\ll \\mu\\) and \\(\\nu_s \\perp \\mu\\). The absolutely continuous and singular parts together account for all of \\(\\nu\\). This is the measure-theoretic analog of decomposing a function into a "smooth part" and a "rough part."</p>

<div class="concept-block">
  <h3>Summary of Chapter 11</h3>
  <p>We have developed a complete toolkit for working with signed measures:</p>
  <table class="data-table">
    <thead><tr><th>Concept</th><th>What it does</th></tr></thead>
    <tbody>
      <tr><td>Signed measure \\(\\nu\\)</td><td>Extends measures to allow negative values</td></tr>
      <tr><td>Hahn decomposition \\((P, N)\\)</td><td>Splits the <em>space</em> into positive and negative parts</td></tr>
      <tr><td>Jordan decomposition \\(\\nu = \\nu^+ - \\nu^-\\)</td><td>Splits the <em>measure</em> into positive and negative parts</td></tr>
      <tr><td>Total variation \\(|\\nu| = \\nu^+ + \\nu^-\\)</td><td>Measures the total magnitude, ignoring sign</td></tr>
      <tr><td>Mutual singularity \\(\\mu \\perp \\nu\\)</td><td>Two measures live on disjoint parts of the space</td></tr>
    </tbody>
  </table>
</div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 12</div>
    <div class="env-body">
        <p>With signed measures, Hahn and Jordan decompositions, total variation, and mutual singularity in our toolkit, we are ready for the crown jewel of the decomposition arc: the Radon-Nikodym theorem. Chapter 12 shows that if \\(\\nu\\) is absolutely continuous with respect to \\(\\mu\\), then \\(\\nu\\) has a "density" with respect to \\(\\mu\\). The Lebesgue decomposition then writes any \\(\\nu\\) as the sum of an absolutely continuous part and a singular part.</p>
    </div>
</div>

`,
      visualizations: [
        {
          id: 'viz-mutual-singularity',
          title: 'Mutually Singular Measures',
          setup(container) {
            const viz = new VizEngine(container, { width: 700, height: 380, scale: 30, originX: 60, originY: 200 });
            const ctx = viz.ctx;

            let t = 0;

            viz.animate(function(ts) {
              t = (ts || 0) * 0.001;
              viz.clear();

              // Title
              ctx.fillStyle = viz.colors.white;
              ctx.font = 'bold 14px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Mutually Singular Measures: mu perpendicular nu', 350, 20);

              // Draw X as a rectangle
              var xLeft = 60, xRight = 640, xTop = 50, xBot = 330;
              ctx.strokeStyle = viz.colors.axis;
              ctx.lineWidth = 2;
              ctx.strokeRect(xLeft, xTop, xRight - xLeft, xBot - xTop);

              // Dividing line (animated gentle wave)
              var midX = 350;
              ctx.strokeStyle = viz.colors.white;
              ctx.lineWidth = 2;
              ctx.beginPath();
              for (var y = xTop; y <= xBot; y++) {
                var waveX = midX + 15 * Math.sin(y * 0.03 + t);
                y === xTop ? ctx.moveTo(waveX, y) : ctx.lineTo(waveX, y);
              }
              ctx.stroke();

              // Fill A (left) with mu's color
              ctx.save();
              ctx.beginPath();
              ctx.moveTo(xLeft, xTop);
              for (var y2 = xTop; y2 <= xBot; y2++) {
                var wX = midX + 15 * Math.sin(y2 * 0.03 + t);
                ctx.lineTo(wX, y2);
              }
              ctx.lineTo(xLeft, xBot);
              ctx.closePath();
              ctx.fillStyle = viz.colors.blue + '33';
              ctx.fill();
              ctx.restore();

              // Fill B (right) with nu's color
              ctx.save();
              ctx.beginPath();
              for (var y3 = xTop; y3 <= xBot; y3++) {
                var wX2 = midX + 15 * Math.sin(y3 * 0.03 + t);
                y3 === xTop ? ctx.moveTo(wX2, y3) : ctx.lineTo(wX2, y3);
              }
              ctx.lineTo(xRight, xBot);
              ctx.lineTo(xRight, xTop);
              ctx.closePath();
              ctx.fillStyle = viz.colors.orange + '33';
              ctx.fill();
              ctx.restore();

              // Draw some "mass dots" for mu in A
              var rng = function(seed) { var x0 = Math.sin(seed) * 10000; return x0 - Math.floor(x0); };
              for (var i = 0; i < 30; i++) {
                var dx2 = rng(i * 7 + 1) * (midX - xLeft - 30) + xLeft + 10;
                var dy2 = rng(i * 13 + 2) * (xBot - xTop - 20) + xTop + 10;
                var sz = 2 + rng(i * 3 + 5) * 4;
                ctx.fillStyle = viz.colors.blue + '99';
                ctx.beginPath();
                ctx.arc(dx2, dy2, sz, 0, Math.PI * 2);
                ctx.fill();
              }

              // Draw some "mass dots" for nu in B
              for (var j = 0; j < 30; j++) {
                var dx3 = midX + 30 + rng(j * 11 + 3) * (xRight - midX - 50);
                var dy3 = rng(j * 17 + 4) * (xBot - xTop - 20) + xTop + 10;
                var sz2 = 2 + rng(j * 5 + 7) * 4;
                ctx.fillStyle = viz.colors.orange + '99';
                ctx.beginPath();
                ctx.arc(dx3, dy3, sz2, 0, Math.PI * 2);
                ctx.fill();
              }

              // Labels
              ctx.font = 'bold 16px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillStyle = viz.colors.blue;
              ctx.fillText('A', (xLeft + midX) / 2, xBot + 25);
              ctx.fillText('mu concentrated here', (xLeft + midX) / 2, xBot + 45);

              ctx.fillStyle = viz.colors.orange;
              ctx.fillText('B', (midX + xRight) / 2, xBot + 25);
              ctx.fillText('nu concentrated here', (midX + xRight) / 2, xBot + 45);

              ctx.fillStyle = viz.colors.text;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.fillText('mu(B) = 0', (midX + xRight) / 2, xTop - 10);
              ctx.fillText('nu(A) = 0', (xLeft + midX) / 2, xTop - 10);

              ctx.fillStyle = viz.colors.white;
              ctx.font = '12px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('X = A union B (disjoint)', xLeft, xTop - 30);
            });
          }
        }
      ],
      exercises: [
        {
          id: 'ch11-ex13',
          question: 'Prove that if mu perpendicular nu and mu is absolutely continuous with respect to nu (mu << nu), then mu = 0.',
          hint: 'mu perpendicular nu gives X = A union B with mu(B) = 0 and nu(A) = 0. Now use mu << nu on the set A.',
          solution: 'Since mu perpendicular nu, there exist disjoint A, B with X = A union B, mu(B) = 0, and nu(A) = 0. Since mu << nu, for any measurable E subset A, nu(E) <= nu(A) = 0, so nu(E) = 0, hence mu(E) = 0. Therefore mu(A) = 0. For any measurable E: mu(E) = mu(E intersect A) + mu(E intersect B) = 0 + 0 = 0. So mu = 0.'
        },
        {
          id: 'ch11-ex14',
          question: 'Let mu be the counting measure on N = {1, 2, 3, ...} and let nu be the measure that assigns mass 1/2^n to {n}. Are mu and nu mutually singular?',
          hint: 'If mu perpendicular nu, then there exists B with mu(B) = 0. What does mu(B) = 0 mean for counting measure?',
          solution: 'If mu perpendicular nu, there exist disjoint A, B with N = A union B, mu(B) = 0, nu(A) = 0. Counting measure mu(B) = 0 implies B = empty set. But then A = N and nu(A) = sum 1/2^n = 1 != 0. Contradiction. So mu and nu are NOT mutually singular. In fact, nu << mu (since mu(E) = 0 iff E = empty implies nu(E) = 0), so mu and nu are "aligned" rather than singular.'
        },
        {
          id: 'ch11-ex15',
          question: 'Show that the Cantor measure mu_C is singular with respect to Lebesgue measure m on [0,1]. Hint: What is m(C) where C is the Cantor set?',
          hint: 'The Cantor set has Lebesgue measure zero, and the Cantor measure is concentrated on the Cantor set.',
          solution: 'The Cantor set C has Lebesgue measure m(C) = 0 (since at each step of construction, we remove 1/3 of the remaining length, and the total removed length is sum_{n=0}^{infinity} 2^n/3^{n+1} = 1). The Cantor measure mu_C is concentrated on C, meaning mu_C([0,1] \\ C) = 0. Take A = [0,1] \\ C and B = C. Then m(B) = m(C) = 0 and mu_C(A) = 0. So mu_C perpendicular m.'
        }
      ]
    }
  ]
});
