// ================================================================
// Chapter 2 — Outer Measure & Carathéodory
// Theme: "Constructing measures from scratch"
//   We begin with outer measures — crude but universal — then refine
//   them via Carathéodory's measurability criterion to extract a
//   genuine σ-algebra and a complete measure.  The Carathéodory
//   extension theorem ties everything together, showing how a
//   pre-measure on an algebra extends uniquely to a σ-algebra.
// ================================================================
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Outer Measure & Carathéodory',
    subtitle: 'Constructing measures from scratch: outer measures and the Carathéodory extension theorem.',
    sections: [
        // ============================================================
        //  SECTION 1 — Outer Measures
        // ============================================================
        {
            id: 'ch02-sec01',
            title: 'Outer Measures',
            content: `

<div class="env-block intuition">
    <div class="env-title">Constructing Measures: The Grand Strategy</div>
    <div class="env-body">
        <p>Chapter 1 told us what a measure <em>is</em>; this chapter shows how to <em>build</em> one. The strategy is elegant: start with a crude "outer measure" defined on all subsets (ignoring additivity), then use Carath&eacute;odory's criterion to carve out the measurable sets on which the outer measure is genuinely additive. This pipeline is one of the most important constructions in all of analysis, producing Lebesgue measure, Hausdorff measures, and many others as special cases.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define outer measures axiomatically (monotone, countably subadditive, zero on the empty set), and show how to build them by covering sets with elements from a simpler collection.</p>

<h2>2.1 Outer Measures</h2>

<p>In the previous chapter we studied measures defined on \\(\\sigma\\)-algebras. But how do we <em>build</em> such measures in the first place? The strategy is to start with a cruder notion — an <strong>outer measure</strong> — that assigns a "size" to <em>every</em> subset of a set \\(X\\), without worrying about additivity. We then carve out the well-behaved subsets via Carath&eacute;odory's criterion.</p>

<div class="env-block definition">
<div class="env-title">Definition 2.1 &mdash; Outer Measure</div>
<div class="env-body">
<p>Let \\(X\\) be a set. A function \\(\\mu^* : \\mathcal{P}(X) \\to [0, \\infty]\\) is called an <strong>outer measure</strong> if:</p>
<ol>
<li><strong>Null empty set:</strong> \\(\\mu^*(\\varnothing) = 0\\).</li>
<li><strong>Monotonicity:</strong> If \\(A \\subseteq B\\), then \\(\\mu^*(A) \\le \\mu^*(B)\\).</li>
<li><strong>Countable subadditivity:</strong> For any sequence \\(\\{A_n\\}_{n=1}^\\infty \\subseteq \\mathcal{P}(X)\\),
\\[
\\mu^*\\!\\left(\\bigcup_{n=1}^\\infty A_n\\right) \\le \\sum_{n=1}^\\infty \\mu^*(A_n).
\\]</li>
</ol>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">Why "Outer"?</div>
<div class="env-body">
<p>Think of \\(\\mu^*(A)\\) as the cheapest way to <em>cover</em> \\(A\\) from the outside using simple building blocks whose sizes we already know. Just as you might estimate the area of a lake by covering it with rectangles, the outer measure over-counts (or exactly counts) but never under-counts. The subadditivity condition says covering a union costs at most the sum of covering each piece.</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">Remark &mdash; Outer Measures vs. Measures</div>
<div class="env-body">
<p>Note what is <em>not</em> required: countable <em>additivity</em>. An outer measure only needs subadditivity. Also, \\(\\mu^*\\) is defined on <em>all</em> subsets \\(\\mathcal{P}(X)\\), not just on a \\(\\sigma\\)-algebra. This generality comes at a price: \\(\\mu^*\\) may behave badly on "irregular" sets.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 2.2 &mdash; The Lebesgue Outer Measure on \\(\\mathbb{R}\\)</div>
<div class="env-body">
<p>For any \\(A \\subseteq \\mathbb{R}\\), define</p>
\\[
\\lambda^*(A) = \\inf\\!\\left\\{\\sum_{n=1}^\\infty (b_n - a_n) : A \\subseteq \\bigcup_{n=1}^\\infty (a_n, b_n)\\right\\}.
\\]
<p>This is the <strong>Lebesgue outer measure</strong>. The infimum is over all countable covers of \\(A\\) by open intervals. One checks:</p>
<ul>
<li>\\(\\lambda^*(\\varnothing) = 0\\) (cover by intervals of total length \\(< \\varepsilon\\) for any \\(\\varepsilon > 0\\)).</li>
<li>Monotonicity: if \\(A \\subseteq B\\), every cover of \\(B\\) covers \\(A\\), so \\(\\lambda^*(A) \\le \\lambda^*(B)\\).</li>
<li>Countable subadditivity follows from an \\(\\varepsilon/2^n\\) trick on optimal covers.</li>
</ul>
</div>
</div>

<div class="viz-placeholder" data-viz="outer-measure-covering"></div>

<div class="env-block theorem">
<div class="env-title">Proposition 2.3 &mdash; Properties of Lebesgue Outer Measure</div>
<div class="env-body">
<ol>
<li>For any interval \\(I\\) (open, closed, half-open), \\(\\lambda^*(I) = |I|\\) (the length of \\(I\\)).</li>
<li>\\(\\lambda^*\\) is translation invariant: \\(\\lambda^*(A + x) = \\lambda^*(A)\\) for all \\(x \\in \\mathbb{R}\\).</li>
<li>For any countable set \\(C\\), \\(\\lambda^*(C) = 0\\).</li>
</ol>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof sketch (3)</div>
<div class="env-body">
<p>Let \\(C = \\{c_1, c_2, \\ldots\\}\\). For each \\(\\varepsilon > 0\\), cover \\(c_n\\) by an interval of length \\(\\varepsilon / 2^n\\). The total length is \\(\\sum_{n=1}^\\infty \\varepsilon/2^n = \\varepsilon\\). Since \\(\\varepsilon\\) is arbitrary, \\(\\lambda^*(C) = 0\\). \\(\\square\\)</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 2.4 &mdash; Other Outer Measures</div>
<div class="env-body">
<p><strong>Counting outer measure:</strong> \\(\\mu^*(A) = |A|\\) (cardinality, possibly \\(\\infty\\)) on any set \\(X\\). Monotonicity and subadditivity are trivial.</p>
<p><strong>Hausdorff outer measure:</strong> \\(\\mathcal{H}^s\\) on \\(\\mathbb{R}^n\\) measures "\\(s\\)-dimensional content" and is the key tool in fractal geometry.</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">Warning &mdash; Outer Measures Are Not Additive</div>
<div class="env-body">
<p>In general, \\(\\mu^*(A \\cup B) \\neq \\mu^*(A) + \\mu^*(B)\\) even when \\(A \\cap B = \\varnothing\\). This is the whole point: outer measures are too generous. We need Carath&eacute;odory's criterion (Section 2) to identify the sets on which additivity holds.</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Proposition 2.5 &mdash; Method I Construction</div>
<div class="env-body">
<p>Let \\(\\mathcal{E} \\subseteq \\mathcal{P}(X)\\) with \\(\\varnothing \\in \\mathcal{E}\\), and let \\(\\rho : \\mathcal{E} \\to [0, \\infty]\\) with \\(\\rho(\\varnothing) = 0\\). Define for any \\(A \\subseteq X\\):
\\[
\\mu^*(A) = \\inf\\!\\left\\{\\sum_{n=1}^\\infty \\rho(E_n) : E_n \\in \\mathcal{E},\\; A \\subseteq \\bigcup_{n=1}^\\infty E_n \\right\\}.
\\]
(Set \\(\\mu^*(A) = \\infty\\) if no such cover exists.) Then \\(\\mu^*\\) is an outer measure on \\(X\\).</p>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof</div>
<div class="env-body">
<p><em>Null empty set:</em> \\(\\varnothing \\subseteq \\bigcup \\{\\varnothing, \\varnothing, \\ldots\\}\\), so \\(\\mu^*(\\varnothing) \\le \\sum \\rho(\\varnothing) = 0\\).</p>
<p><em>Monotonicity:</em> If \\(A \\subseteq B\\), every cover of \\(B\\) covers \\(A\\), so \\(\\mu^*(A) \\le \\mu^*(B)\\).</p>
<p><em>Countable subadditivity:</em> Let \\(A = \\bigcup_{n} A_n\\). If \\(\\sum \\mu^*(A_n) = \\infty\\), done. Otherwise, for each \\(n\\) and \\(\\varepsilon > 0\\), pick a cover \\(\\{E_{n,k}\\}_k\\) of \\(A_n\\) with \\(\\sum_k \\rho(E_{n,k}) < \\mu^*(A_n) + \\varepsilon/2^n\\). Then \\(\\{E_{n,k}\\}_{n,k}\\) covers \\(A\\), and
\\[
\\mu^*(A) \\le \\sum_{n,k} \\rho(E_{n,k}) < \\sum_n \\mu^*(A_n) + \\varepsilon.
\\]
Since \\(\\varepsilon > 0\\) was arbitrary, \\(\\mu^*(A) \\le \\sum \\mu^*(A_n)\\). \\(\\square\\)</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'outer-measure-covering',
                    title: 'Covering a Set with Intervals',
                    description: 'Drag the slider to change the number of covering intervals. Watch how the total length of the cover approaches the outer measure.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 300, scale: 70,
                            originX: 50, originY: 200
                        });
                        var ctx = viz.ctx;
                        var numIntervals = 5;
                        var coverType = 0; // 0 = single interval, 1 = Cantor-like set

                        VizEngine.createSlider(controls, 'Intervals', 1, 30, 5, 1, function(v) { numIntervals = Math.round(v); });
                        VizEngine.createButton(controls, 'Toggle Set', function() { coverType = 1 - coverType; });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Covering a Set with Open Intervals', W / 2, 20);

                            // Number line
                            var lineY = 150;
                            var x0 = 60, x1 = W - 60;
                            var mathLeft = 0, mathRight = 8;
                            var toPixel = function(t) { return x0 + (t - mathLeft) / (mathRight - mathLeft) * (x1 - x0); };

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(x0, lineY);
                            ctx.lineTo(x1, lineY);
                            ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 8; t++) {
                                var px = toPixel(t);
                                ctx.beginPath();
                                ctx.moveTo(px, lineY - 5);
                                ctx.lineTo(px, lineY + 5);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                                ctx.fillText(t, px, lineY + 8);
                            }

                            if (coverType === 0) {
                                // Cover [1, 5] with intervals
                                var setLeft = 1, setRight = 5;
                                var pxL = toPixel(setLeft), pxR = toPixel(setRight);

                                // Draw the target set
                                ctx.fillStyle = viz.colors.blue + '55';
                                ctx.fillRect(pxL, lineY - 15, pxR - pxL, 30);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(pxL, lineY - 15, pxR - pxL, 30);

                                ctx.fillStyle = viz.colors.blue;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textBaseline = 'bottom';
                                ctx.fillText('A = [1, 5]', (pxL + pxR) / 2, lineY - 20);

                                // Cover with n intervals
                                var n = numIntervals;
                                var overlap = 0.3 / n;
                                var intervalLen = (setRight - setLeft) / n + overlap * 2;
                                var totalLen = 0;
                                var coverY = lineY + 45;

                                for (var i = 0; i < n; i++) {
                                    var iLeft = setLeft + i * (setRight - setLeft) / n - overlap;
                                    var iRight = iLeft + intervalLen;
                                    var cpxL = toPixel(iLeft);
                                    var cpxR = toPixel(iRight);
                                    var hue = (i * 360 / n) % 360;
                                    var color = 'hsl(' + hue + ', 70%, 60%)';

                                    ctx.fillStyle = color + '33';
                                    ctx.fillRect(cpxL, coverY - 8 + i * 3, cpxR - cpxL, 16);
                                    ctx.strokeStyle = color;
                                    ctx.lineWidth = 1.5;
                                    ctx.strokeRect(cpxL, coverY - 8 + i * 3, cpxR - cpxL, 16);

                                    totalLen += (iRight - iLeft);
                                }

                                // Info text
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'top';
                                ctx.fillText('n = ' + n + ' intervals', 15, H - 60);
                                ctx.fillText('Total cover length = ' + totalLen.toFixed(3), 15, H - 40);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('Outer measure = ' + (setRight - setLeft).toFixed(1) + ' (infimum over all covers)', 15, H - 20);
                            } else {
                                // Middle-thirds Cantor set approximation
                                var segments = [[0, 6]];
                                var level = Math.min(numIntervals, 7);
                                for (var step = 0; step < level; step++) {
                                    var next = [];
                                    for (var j = 0; j < segments.length; j++) {
                                        var sL = segments[j][0], sR = segments[j][1];
                                        var third = (sR - sL) / 3;
                                        next.push([sL, sL + third]);
                                        next.push([sR - third, sR]);
                                    }
                                    segments = next;
                                }

                                // Draw segments
                                for (var k = 0; k < segments.length; k++) {
                                    var cpL = toPixel(segments[k][0] + 1);
                                    var cpR = toPixel(segments[k][1] + 1);
                                    ctx.fillStyle = viz.colors.purple + '88';
                                    ctx.fillRect(cpL, lineY - 8, cpR - cpL, 16);
                                }

                                var totalMeasure = 6 * Math.pow(2 / 3, level);
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'top';
                                ctx.fillText('Cantor-type construction, level ' + level, 15, H - 60);
                                ctx.fillText('Number of segments: ' + segments.length, 15, H - 40);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('Remaining measure: 6 * (2/3)^' + level + ' = ' + totalMeasure.toFixed(4), 15, H - 20);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch02-ex01',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Show that if \\(\\mu^*\\) is an outer measure on \\(X\\) and \\(A \\subseteq B \\subseteq X\\), then \\(\\mu^*(A) \\le \\mu^*(B)\\). (This is the monotonicity property.)',
                    hint: 'Write \\(B = A \\cup (B \\setminus A)\\) and use subadditivity.',
                    solution: 'Since \\(A \\subseteq B\\), we have \\(B = A \\cup (B \\setminus A)\\). By countable subadditivity, \\(\\mu^*(B) \\le \\mu^*(A) + \\mu^*(B \\setminus A)\\). Since \\(\\mu^*(B \\setminus A) \\ge 0\\), we get \\(\\mu^*(A) \\le \\mu^*(B)\\). Alternatively, note that any cover of \\(B\\) is also a cover of \\(A\\), so the infimum over covers of \\(A\\) is at most the infimum over covers of \\(B\\).'
                },
                {
                    id: 'ch02-ex02',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove that the Lebesgue outer measure \\(\\lambda^*\\) is countably subadditive: for any sequence \\(\\{A_n\\} \\subseteq \\mathcal{P}(\\mathbb{R})\\), \\(\\lambda^*(\\bigcup A_n) \\le \\sum \\lambda^*(A_n)\\).',
                    hint: 'For each \\(A_n\\), choose a cover by intervals with total length at most \\(\\lambda^*(A_n) + \\varepsilon/2^n\\). Combine all covers.',
                    solution: 'If \\(\\sum \\lambda^*(A_n) = \\infty\\), the inequality is trivial. Otherwise, fix \\(\\varepsilon > 0\\). For each \\(n\\), choose open intervals \\(\\{(a_{n,k}, b_{n,k})\\}_{k=1}^\\infty\\) covering \\(A_n\\) with \\(\\sum_k (b_{n,k} - a_{n,k}) < \\lambda^*(A_n) + \\varepsilon / 2^n\\). Then \\(\\{(a_{n,k}, b_{n,k})\\}_{n,k}\\) is a countable cover of \\(\\bigcup A_n\\), so \\(\\lambda^*(\\bigcup A_n) \\le \\sum_{n,k}(b_{n,k} - a_{n,k}) < \\sum_n \\lambda^*(A_n) + \\varepsilon\\). Since \\(\\varepsilon\\) is arbitrary, the result follows.'
                },
                {
                    id: 'ch02-ex03',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\(C\\) be the standard middle-thirds Cantor set. Show that \\(\\lambda^*(C) = 0\\).',
                    hint: 'At step \\(n\\) of the construction, \\(C\\) is contained in \\(2^n\\) intervals each of length \\(3^{-n}\\). What is the total length?',
                    solution: 'At step \\(n\\), the Cantor set \\(C\\) is contained in \\(C_n\\), a union of \\(2^n\\) closed intervals each of length \\(3^{-n}\\). Thus \\(\\lambda^*(C) \\le \\lambda^*(C_n) \\le 2^n \\cdot 3^{-n} = (2/3)^n\\). As \\(n \\to \\infty\\), \\((2/3)^n \\to 0\\), so \\(\\lambda^*(C) = 0\\).'
                }
            ]
        },

        // ============================================================
        //  SECTION 2 — Carathéodory Measurability
        // ============================================================
        {
            id: 'ch02-sec02',
            title: 'Carathéodory Measurability',
            content: `

<p class="section-bridge"><em>An outer measure is defined on all subsets but is only subadditive, not additive. Carath&eacute;odory's brilliant idea is to test each set for a "splitting" property: a set is measurable if it splits every test set cleanly into two parts whose outer measures add up.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State Carath&eacute;odory's measurability criterion, prove that the collection of Carath&eacute;odory-measurable sets forms a \\(\\sigma\\)-algebra, and show that the outer measure restricted to this \\(\\sigma\\)-algebra is a genuine measure.</p>

<h2>2.2 Carath&eacute;odory Measurability</h2>

<p>We now face the central question: given an outer measure \\(\\mu^*\\) on \\(X\\), which subsets should we call "measurable"? Carath&eacute;odory's brilliant idea is to declare a set \\(E\\) measurable if it <em>splits every test set cleanly</em>.</p>

<div class="env-block definition">
<div class="env-title">Definition 2.6 &mdash; Carath&eacute;odory Measurability</div>
<div class="env-body">
<p>Let \\(\\mu^*\\) be an outer measure on \\(X\\). A set \\(E \\subseteq X\\) is called <strong>\\(\\mu^*\\)-measurable</strong> (or <strong>Carath&eacute;odory measurable</strong>) if for every \\(A \\subseteq X\\),</p>
\\[
\\mu^*(A) = \\mu^*(A \\cap E) + \\mu^*(A \\cap E^c).
\\]
<p>We denote by \\(\\mathcal{M}^*\\) the collection of all \\(\\mu^*\\)-measurable sets.</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">The Splitting Test</div>
<div class="env-body">
<p>Since we always have \\(\\mu^*(A) \\le \\mu^*(A \\cap E) + \\mu^*(A \\cap E^c)\\) by subadditivity, Carath&eacute;odory's condition demands the reverse inequality: \\(E\\) must not "create extra mass" when used as a divider. Think of it as a fairness test: the set \\(E\\) partitions every test set \\(A\\) into two pieces whose outer measures add up exactly.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="caratheodory-splitting"></div>

<div class="env-block remark">
<div class="env-title">Remark &mdash; Sufficiency of Testing with \\(\\le\\)</div>
<div class="env-body">
<p>By subadditivity, \\(\\mu^*(A) \\le \\mu^*(A \\cap E) + \\mu^*(A \\cap E^c)\\) always holds. So to verify measurability, it suffices to show the <em>reverse</em> inequality:
\\[
\\mu^*(A) \\ge \\mu^*(A \\cap E) + \\mu^*(A \\cap E^c).
\\]
Moreover, one may restrict to test sets \\(A\\) with \\(\\mu^*(A) < \\infty\\).</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 2.7 &mdash; \\(\\mathcal{M}^*\\) is a \\(\\sigma\\)-Algebra</div>
<div class="env-body">
<p>Let \\(\\mu^*\\) be an outer measure on \\(X\\). Then the collection \\(\\mathcal{M}^*\\) of \\(\\mu^*\\)-measurable sets is a \\(\\sigma\\)-algebra on \\(X\\).</p>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof</div>
<div class="env-body">
<p>We verify the three \\(\\sigma\\)-algebra axioms.</p>

<p><strong>Step 1 (\\(X \\in \\mathcal{M}^*\\)):</strong> For any \\(A\\), \\(A \\cap X = A\\) and \\(A \\cap X^c = \\varnothing\\), so \\(\\mu^*(A \\cap X) + \\mu^*(A \\cap X^c) = \\mu^*(A) + 0 = \\mu^*(A)\\). \\(\\checkmark\\)</p>

<p><strong>Step 2 (Complements):</strong> If \\(E \\in \\mathcal{M}^*\\), then \\(E^c \\in \\mathcal{M}^*\\), since the definition is symmetric in \\(E\\) and \\(E^c\\). \\(\\checkmark\\)</p>

<p><strong>Step 3 (Countable unions):</strong> Let \\(E_1, E_2, \\ldots \\in \\mathcal{M}^*\\). We show \\(\\bigcup_{n=1}^\\infty E_n \\in \\mathcal{M}^*\\).</p>

<p><em>Finite unions first:</em> Suppose \\(E, F \\in \\mathcal{M}^*\\). For any \\(A\\), apply the measurability of \\(E\\) to the test set \\(A \\cap (E \\cup F)\\):
\\[
\\mu^*(A \\cap (E \\cup F)) = \\mu^*(A \\cap (E \\cup F) \\cap E) + \\mu^*(A \\cap (E \\cup F) \\cap E^c).
\\]
Note \\(A \\cap (E \\cup F) \\cap E = A \\cap E\\) and \\(A \\cap (E \\cup F) \\cap E^c = A \\cap F \\cap E^c\\). Thus
\\[
\\mu^*(A \\cap (E \\cup F)) + \\mu^*(A \\cap (E \\cup F)^c) = \\mu^*(A \\cap E) + \\mu^*(A \\cap F \\cap E^c) + \\mu^*(A \\cap E^c \\cap F^c).
\\]
But \\(\\mu^*(A \\cap E) + \\mu^*(A \\cap E^c) = \\mu^*(A)\\) and \\(A \\cap E^c = (A \\cap F \\cap E^c) \\cup (A \\cap E^c \\cap F^c)\\), and by applying measurability of \\(F\\) to \\(A \\cap E^c\\) we get the needed identity. So \\(E \\cup F \\in \\mathcal{M}^*\\).</p>

<p><em>Countable case:</em> Set \\(F_n = E_n \\setminus \\bigcup_{k=1}^{n-1} E_k\\) (disjoint). Let \\(G_n = \\bigcup_{k=1}^n F_k\\). For any \\(A\\), by induction:
\\[
\\mu^*(A \\cap G_n) = \\sum_{k=1}^n \\mu^*(A \\cap F_k).
\\]
Since \\(G_n \\in \\mathcal{M}^*\\), \\(\\mu^*(A) = \\mu^*(A \\cap G_n) + \\mu^*(A \\cap G_n^c) \\ge \\sum_{k=1}^n \\mu^*(A \\cap F_k) + \\mu^*(A \\cap G^c)\\)
where \\(G = \\bigcup F_k\\). Letting \\(n \\to \\infty\\) and using subadditivity on \\(A \\cap G\\):
\\[
\\mu^*(A) \\ge \\sum_{k=1}^\\infty \\mu^*(A \\cap F_k) + \\mu^*(A \\cap G^c) \\ge \\mu^*(A \\cap G) + \\mu^*(A \\cap G^c).
\\]
Combined with subadditivity, \\(G \\in \\mathcal{M}^*\\). \\(\\square\\)</p>
</div>
</div>

<div class="env-block lemma">
<div class="env-title">Lemma 2.8 &mdash; Null Sets Are Measurable</div>
<div class="env-body">
<p>If \\(\\mu^*(N) = 0\\), then \\(N \\in \\mathcal{M}^*\\).</p>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof</div>
<div class="env-body">
<p>For any \\(A\\), \\(\\mu^*(A \\cap N) \\le \\mu^*(N) = 0\\), so \\(\\mu^*(A \\cap N) = 0\\). Then \\(\\mu^*(A \\cap N) + \\mu^*(A \\cap N^c) = \\mu^*(A \\cap N^c) \\le \\mu^*(A)\\). The reverse inequality holds by subadditivity. \\(\\square\\)</p>
</div>
</div>

<div class="env-block corollary">
<div class="env-title">Corollary 2.9</div>
<div class="env-body">
<p>The restriction \\(\\mu = \\mu^*|_{\\mathcal{M}^*}\\) is a <strong>complete measure</strong>: if \\(\\mu(E) = 0\\) and \\(F \\subseteq E\\), then \\(F \\in \\mathcal{M}^*\\) and \\(\\mu(F) = 0\\).</p>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof</div>
<div class="env-body">
<p>By monotonicity, \\(\\mu^*(F) \\le \\mu^*(E) = 0\\), so \\(\\mu^*(F) = 0\\). By Lemma 2.8, \\(F \\in \\mathcal{M}^*\\). \\(\\square\\)</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'caratheodory-splitting',
                    title: 'The Carath&eacute;odory Splitting Test',
                    description: 'A measurable set E splits every test set A so that the pieces add up. Drag to reposition E.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 340, scale: 40,
                            originX: 350, originY: 170
                        });
                        var ctx = viz.ctx;

                        // Draggable: position of the splitting line E
                        var splitX = viz.addDraggable('split', 1.0, 0, viz.colors.teal, 8);

                        function draw() {
                            viz.clear();

                            var W = viz.width, H = viz.height;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Caratheodory Splitting: A = (A n E) u (A n E^c)', W / 2, 20);

                            // Draw "test set" A as a large ellipse centered at origin
                            var aCx = 0, aCy = 0, aRx = 4, aRy = 2.5;

                            // Fill A
                            var sx0 = viz.toScreen(aCx, aCy);
                            ctx.save();
                            ctx.translate(sx0[0], sx0[1]);
                            ctx.beginPath();
                            ctx.ellipse(0, 0, aRx * viz.scale, aRy * viz.scale, 0, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.stroke();
                            ctx.restore();

                            // Draw vertical splitting "set" E at splitX.x
                            var sx = viz.toScreen(splitX.x, 0)[0];

                            // Left half (A n E^c) with orange
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(0, 0, sx, H);
                            ctx.clip();
                            ctx.translate(sx0[0], sx0[1]);
                            ctx.beginPath();
                            ctx.ellipse(0, 0, aRx * viz.scale, aRy * viz.scale, 0, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.orange + '33';
                            ctx.fill();
                            ctx.restore();

                            // Right half (A n E) with green
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(sx, 0, W - sx, H);
                            ctx.clip();
                            ctx.translate(sx0[0], sx0[1]);
                            ctx.beginPath();
                            ctx.ellipse(0, 0, aRx * viz.scale, aRy * viz.scale, 0, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.green + '33';
                            ctx.fill();
                            ctx.restore();

                            // Redraw ellipse border
                            ctx.save();
                            ctx.translate(sx0[0], sx0[1]);
                            ctx.beginPath();
                            ctx.ellipse(0, 0, aRx * viz.scale, aRy * viz.scale, 0, 0, Math.PI * 2);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.stroke();
                            ctx.restore();

                            // Draw the splitting line E
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 3;
                            ctx.setLineDash([8, 4]);
                            ctx.beginPath();
                            ctx.moveTo(sx, 0);
                            ctx.lineTo(sx, H);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('A', sx0[0], sx0[1] - aRy * viz.scale - 15);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('E', sx + 12, 45);

                            // Compute approximate areas (using ellipse formula)
                            var totalArea = Math.PI * aRx * aRy;

                            // Approximate the fraction of ellipse left of splitX.x
                            var clampedX = Math.max(-aRx, Math.min(aRx, splitX.x - aCx));
                            // Area of ellipse to the left of x = clampedX
                            // integral from -aRx to clampedX of 2*aRy*sqrt(1 - (t/aRx)^2) dt
                            var theta = Math.asin(clampedX / aRx);
                            var leftFraction = (theta + Math.PI / 2) / Math.PI + (clampedX * aRy * Math.sqrt(1 - (clampedX / aRx) * (clampedX / aRx))) / (Math.PI * aRx * aRy);
                            var areaLeft = totalArea * leftFraction;
                            var areaRight = totalArea - areaLeft;

                            // Display measures
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('mu*(A n E^c) ~ ' + areaLeft.toFixed(2), 15, H - 65);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('mu*(A n E)  ~ ' + areaRight.toFixed(2), 15, H - 45);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('Sum = ' + (areaLeft + areaRight).toFixed(2) + '  vs  mu*(A) = ' + totalArea.toFixed(2), 15, H - 25);

                            var diff = Math.abs((areaLeft + areaRight) - totalArea);
                            if (diff < 0.01) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.textAlign = 'right';
                                ctx.fillText('Measurable! (additive split)', W - 15, H - 25);
                            }

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch02-ex04',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove that \\(\\varnothing\\) and \\(X\\) are \\(\\mu^*\\)-measurable for any outer measure \\(\\mu^*\\) on \\(X\\).',
                    hint: 'Check the Caratheodory condition directly. For \\(E = \\varnothing\\), one piece is empty and the other is all of \\(A\\).',
                    solution: 'For \\(E = \\varnothing\\): \\(A \\cap \\varnothing = \\varnothing\\) and \\(A \\cap \\varnothing^c = A \\cap X = A\\). So \\(\\mu^*(A \\cap \\varnothing) + \\mu^*(A \\cap X) = 0 + \\mu^*(A) = \\mu^*(A)\\). For \\(E = X\\): \\(A \\cap X = A\\) and \\(A \\cap X^c = \\varnothing\\), so \\(\\mu^*(A) + 0 = \\mu^*(A)\\).'
                },
                {
                    id: 'ch02-ex05',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that if \\(E_1, E_2 \\in \\mathcal{M}^*\\) are disjoint, then for any \\(A \\subseteq X\\): \\(\\mu^*(A \\cap (E_1 \\cup E_2)) = \\mu^*(A \\cap E_1) + \\mu^*(A \\cap E_2)\\).',
                    hint: 'Apply the Caratheodory condition for \\(E_1\\) to the test set \\(A \\cap (E_1 \\cup E_2)\\), using disjointness.',
                    solution: 'Apply the measurability of \\(E_1\\) to the test set \\(B = A \\cap (E_1 \\cup E_2)\\): \\(\\mu^*(B) = \\mu^*(B \\cap E_1) + \\mu^*(B \\cap E_1^c)\\). Now \\(B \\cap E_1 = A \\cap E_1\\) (since \\(E_1 \\subseteq E_1 \\cup E_2\\)) and \\(B \\cap E_1^c = A \\cap (E_1 \\cup E_2) \\cap E_1^c = A \\cap E_2\\) (since \\(E_1, E_2\\) are disjoint). Therefore \\(\\mu^*(A \\cap (E_1 \\cup E_2)) = \\mu^*(A \\cap E_1) + \\mu^*(A \\cap E_2)\\).'
                },
                {
                    id: 'ch02-ex06',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove that if \\(\\{E_n\\}\\) are pairwise disjoint sets in \\(\\mathcal{M}^*\\) and \\(E = \\bigsqcup_{n=1}^\\infty E_n\\), then \\(\\mu^*(A \\cap E) = \\sum_{n=1}^\\infty \\mu^*(A \\cap E_n)\\) for any \\(A \\subseteq X\\).',
                    hint: 'Use the finite version from the previous exercise and monotonicity. Take limits.',
                    solution: 'Let \\(G_n = \\bigsqcup_{k=1}^n E_k\\). By induction (using Exercise 5 repeatedly), \\(\\mu^*(A \\cap G_n) = \\sum_{k=1}^n \\mu^*(A \\cap E_k)\\). Since \\(G_n \\subseteq E\\), monotonicity gives \\(\\mu^*(A \\cap G_n) \\le \\mu^*(A \\cap E)\\), so \\(\\sum_{k=1}^n \\mu^*(A \\cap E_k) \\le \\mu^*(A \\cap E)\\). Letting \\(n \\to \\infty\\): \\(\\sum_{k=1}^\\infty \\mu^*(A \\cap E_k) \\le \\mu^*(A \\cap E)\\). Conversely, \\(A \\cap E = \\bigcup (A \\cap E_k)\\), so by subadditivity \\(\\mu^*(A \\cap E) \\le \\sum \\mu^*(A \\cap E_k)\\). Combining gives equality.'
                }
            ]
        },

        // ============================================================
        //  SECTION 3 — The Carathéodory Extension Theorem
        // ============================================================
        {
            id: 'ch02-sec03',
            title: 'The Carathéodory Extension Theorem',
            content: `

<p class="section-bridge"><em>We now have a powerful machine: given any outer measure, Carath&eacute;odory's theorem produces a measure space. But in practice we start with even simpler data, a pre-measure on an algebra. The extension theorem shows this is enough.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Carath&eacute;odory extension theorem: every pre-measure on an algebra extends to a measure on the generated \\(\\sigma\\)-algebra. Prove uniqueness under \\(\\sigma\\)-finiteness (Hahn's uniqueness theorem).</p>

<h2>2.3 The Carath&eacute;odory Extension Theorem</h2>

<p>Combining Sections 1 and 2, we arrive at one of the foundational results of measure theory.</p>

<div class="env-block theorem">
<div class="env-title">Theorem 2.10 &mdash; Carath&eacute;odory's Theorem</div>
<div class="env-body">
<p>Let \\(\\mu^*\\) be an outer measure on a set \\(X\\), and let
\\[
\\mathcal{M}^* = \\{E \\subseteq X : \\mu^*(A) = \\mu^*(A \\cap E) + \\mu^*(A \\cap E^c) \\text{ for all } A \\subseteq X\\}.
\\]
Then:</p>
<ol>
<li>\\(\\mathcal{M}^*\\) is a \\(\\sigma\\)-algebra on \\(X\\).</li>
<li>The restriction \\(\\mu = \\mu^*|_{\\mathcal{M}^*}\\) is a <strong>complete measure</strong> on \\((X, \\mathcal{M}^*)\\).</li>
</ol>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof (summary)</div>
<div class="env-body">
<p>Part (1) was proved in Theorem 2.7. For Part (2), we need to verify that \\(\\mu\\) is countably additive on \\(\\mathcal{M}^*\\). Let \\(\\{E_n\\}\\) be pairwise disjoint in \\(\\mathcal{M}^*\\) and \\(E = \\bigsqcup E_n\\). Taking \\(A = E\\) in the identity from Exercise 6:
\\[
\\mu(E) = \\mu^*(E) = \\sum_{n=1}^\\infty \\mu^*(E \\cap E_n) = \\sum_{n=1}^\\infty \\mu(E_n).
\\]
Completeness follows from Lemma 2.8 and Corollary 2.9. \\(\\square\\)</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">The Big Picture</div>
<div class="env-body">
<p>Carath&eacute;odory's theorem transforms the construction of measures into a two-step recipe:</p>
<ol>
<li><strong>Build an outer measure</strong> \\(\\mu^*\\) (e.g., using Method I from Proposition 2.5).</li>
<li><strong>Restrict to \\(\\mathcal{M}^*\\)</strong> to obtain a genuine complete measure.</li>
</ol>
<p>The hard work is in Step 1: choosing the right covering class \\(\\mathcal{E}\\) and function \\(\\rho\\). Once that is done, Carath&eacute;odory's theorem delivers the measure automatically.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="caratheodory-pipeline"></div>

<div class="env-block example">
<div class="env-title">Example 2.11 &mdash; Lebesgue Measure (Preview)</div>
<div class="env-body">
<p>Apply Carath&eacute;odory to the Lebesgue outer measure \\(\\lambda^*\\) on \\(\\mathbb{R}\\):</p>
<ul>
<li>The \\(\\sigma\\)-algebra \\(\\mathcal{M}^*\\) obtained is the <strong>Lebesgue \\(\\sigma\\)-algebra</strong> \\(\\mathcal{L}\\).</li>
<li>The measure \\(\\lambda = \\lambda^*|_{\\mathcal{L}}\\) is the <strong>Lebesgue measure</strong>.</li>
<li>\\(\\mathcal{L}\\) strictly contains the Borel \\(\\sigma\\)-algebra \\(\\mathcal{B}(\\mathbb{R})\\).</li>
<li>\\(\\lambda\\) is <em>complete</em> (subsets of null sets are measurable), whereas the Borel restriction \\(\\lambda|_{\\mathcal{B}}\\) is not.</li>
</ul>
<p>We will construct \\(\\lambda\\) rigorously in Chapter 3.</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 2.12 &mdash; Continuity Properties</div>
<div class="env-body">
<p>Let \\(\\mu = \\mu^*|_{\\mathcal{M}^*}\\) be the measure from Carath&eacute;odory's theorem. Then:</p>
<ol>
<li><strong>Continuity from below:</strong> If \\(E_1 \\subseteq E_2 \\subseteq \\cdots\\) in \\(\\mathcal{M}^*\\), then \\(\\mu(\\bigcup E_n) = \\lim_{n\\to\\infty} \\mu(E_n)\\).</li>
<li><strong>Continuity from above:</strong> If \\(E_1 \\supseteq E_2 \\supseteq \\cdots\\) in \\(\\mathcal{M}^*\\) and \\(\\mu(E_1) < \\infty\\), then \\(\\mu(\\bigcap E_n) = \\lim_{n\\to\\infty} \\mu(E_n)\\).</li>
</ol>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof</div>
<div class="env-body">
<p><em>(1)</em> Write \\(E = \\bigcup E_n\\) as a disjoint union: \\(E = E_1 \\sqcup (E_2 \\setminus E_1) \\sqcup (E_3 \\setminus E_2) \\sqcup \\cdots\\). Let \\(F_1 = E_1\\) and \\(F_n = E_n \\setminus E_{n-1}\\) for \\(n \\ge 2\\). Then:
\\[
\\mu(E) = \\sum_{n=1}^\\infty \\mu(F_n) = \\lim_{N \\to \\infty} \\sum_{n=1}^N \\mu(F_n) = \\lim_{N \\to \\infty} \\mu(E_N).
\\]</p>
<p><em>(2)</em> Set \\(F_n = E_1 \\setminus E_n\\). Then \\(F_1 \\subseteq F_2 \\subseteq \\cdots\\) and \\(\\bigcup F_n = E_1 \\setminus \\bigcap E_n\\). By part (1):
\\[
\\mu(E_1 \\setminus \\bigcap E_n) = \\lim \\mu(F_n) = \\lim (\\mu(E_1) - \\mu(E_n)).
\\]
Since \\(\\mu(E_1) < \\infty\\), we can subtract: \\(\\mu(\\bigcap E_n) = \\lim \\mu(E_n)\\). \\(\\square\\)</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">Warning &mdash; Finite Measure Hypothesis</div>
<div class="env-body">
<p>Continuity from above <em>requires</em> \\(\\mu(E_1) < \\infty\\). Counterexample: \\(E_n = [n, \\infty)\\). Then \\(\\lambda(E_n) = \\infty\\) for all \\(n\\), but \\(\\bigcap E_n = \\varnothing\\), so \\(\\lambda(\\bigcap E_n) = 0 \\neq \\lim \\lambda(E_n) = \\infty\\).</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'caratheodory-pipeline',
                    title: 'The Carath&eacute;odory Pipeline',
                    description: 'The two-step process from covering class to complete measure, visualized as a flowchart.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 320, scale: 40,
                            originX: 350, originY: 160
                        });
                        var ctx = viz.ctx;

                        var animPhase = 0;

                        function drawBox(x, y, w, h, color, text, subtext) {
                            ctx.fillStyle = color + '22';
                            ctx.strokeStyle = color;
                            ctx.lineWidth = 2;
                            var rx = 8;
                            ctx.beginPath();
                            ctx.moveTo(x + rx, y);
                            ctx.lineTo(x + w - rx, y);
                            ctx.quadraticCurveTo(x + w, y, x + w, y + rx);
                            ctx.lineTo(x + w, y + h - rx);
                            ctx.quadraticCurveTo(x + w, y + h, x + w - rx, y + h);
                            ctx.lineTo(x + rx, y + h);
                            ctx.quadraticCurveTo(x, y + h, x, y + h - rx);
                            ctx.lineTo(x, y + rx);
                            ctx.quadraticCurveTo(x, y, x + rx, y);
                            ctx.closePath();
                            ctx.fill();
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(text, x + w / 2, y + h / 2 - (subtext ? 8 : 0));
                            if (subtext) {
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(subtext, x + w / 2, y + h / 2 + 10);
                            }
                        }

                        function drawArrow(x1, y1, x2, y2, color, progress) {
                            var dx = x2 - x1, dy = y2 - y1;
                            var ex = x1 + dx * progress, ey = y1 + dy * progress;
                            ctx.strokeStyle = color;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(x1, y1);
                            ctx.lineTo(ex, ey);
                            ctx.stroke();

                            if (progress > 0.95) {
                                var angle = Math.atan2(dy, dx);
                                ctx.fillStyle = color;
                                ctx.beginPath();
                                ctx.moveTo(x2, y2);
                                ctx.lineTo(x2 - 10 * Math.cos(angle - 0.4), y2 - 10 * Math.sin(angle - 0.4));
                                ctx.lineTo(x2 - 10 * Math.cos(angle + 0.4), y2 - 10 * Math.sin(angle + 0.4));
                                ctx.closePath();
                                ctx.fill();
                            }
                        }

                        function draw(t) {
                            viz.clear();
                            animPhase = (t / 3000) % 4;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('The Caratheodory Construction Pipeline', 350, 20);

                            // Step 1: Covering class
                            var p1 = Math.min(1, animPhase);
                            if (p1 > 0) {
                                drawBox(20, 50, 140, 55, viz.colors.blue, 'Covering Class', '(E, rho)');
                            }

                            // Arrow 1
                            var p2 = Math.min(1, Math.max(0, animPhase - 0.5));
                            if (p2 > 0) {
                                drawArrow(160, 78, 200, 78, viz.colors.text, p2);
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.text;
                                ctx.textAlign = 'center';
                                ctx.fillText('Method I', 180, 68);
                            }

                            // Step 2: Outer Measure
                            var p3 = Math.min(1, Math.max(0, animPhase - 1.0));
                            if (p3 > 0) {
                                drawBox(205, 50, 140, 55, viz.colors.orange, 'Outer Measure', 'mu* on P(X)');
                            }

                            // Arrow 2
                            var p4 = Math.min(1, Math.max(0, animPhase - 1.5));
                            if (p4 > 0) {
                                drawArrow(345, 78, 385, 78, viz.colors.text, p4);
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.text;
                                ctx.textAlign = 'center';
                                ctx.fillText('Splitting', 365, 68);
                            }

                            // Step 3: sigma-algebra
                            var p5 = Math.min(1, Math.max(0, animPhase - 2.0));
                            if (p5 > 0) {
                                drawBox(390, 50, 140, 55, viz.colors.teal, 'sigma-Algebra', 'M* (measurable)');
                            }

                            // Arrow 3
                            var p6 = Math.min(1, Math.max(0, animPhase - 2.5));
                            if (p6 > 0) {
                                drawArrow(530, 78, 545, 78, viz.colors.text, p6);
                            }

                            // Step 4: Complete Measure
                            var p7 = Math.min(1, Math.max(0, animPhase - 3.0));
                            if (p7 > 0) {
                                drawBox(550, 50, 130, 55, viz.colors.green, 'Complete Measure', 'mu on (X, M*)');
                            }

                            // Details row
                            var detY = 150;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';

                            if (animPhase >= 0.5) {
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('1. Choose building blocks', 20, detY);
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('Intervals, rectangles, etc.', 30, detY + 18);
                                ctx.fillText('with known "sizes" rho', 30, detY + 34);
                            }
                            if (animPhase >= 1.5) {
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('2. Cover & infimize', 220, detY);
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('mu*(A) = inf sum rho(E_n)', 230, detY + 18);
                                ctx.fillText('over all covers of A', 230, detY + 34);
                            }
                            if (animPhase >= 2.5) {
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('3. Caratheodory test', 420, detY);
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('E meas. iff splits all test', 430, detY + 18);
                                ctx.fillText('sets additively', 430, detY + 34);
                            }
                            if (animPhase >= 3.5) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('4. Restrict', 575, detY);
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('mu = mu*|M*', 575, detY + 18);
                                ctx.fillText('complete & sigma-additive', 575, detY + 34);
                            }

                            // Example: Lebesgue
                            ctx.fillStyle = viz.colors.purple;
                            ctx.font = 'italic 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Example: intervals -> Lebesgue outer measure -> Lebesgue sigma-algebra -> Lebesgue measure', 350, 280);
                        }

                        viz.animate(function(t) { draw(t); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch02-ex07',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove the continuity from below property: if \\(E_1 \\subseteq E_2 \\subseteq \\cdots\\) are measurable and \\(E = \\bigcup E_n\\), then \\(\\mu(E) = \\lim \\mu(E_n)\\).',
                    hint: 'Write \\(E\\) as a disjoint union by subtracting: \\(F_n = E_n \\setminus E_{n-1}\\). Use countable additivity.',
                    solution: 'Define \\(F_1 = E_1\\) and \\(F_n = E_n \\setminus E_{n-1}\\) for \\(n \\ge 2\\). The \\(F_n\\) are pairwise disjoint and \\(E = \\bigsqcup F_n\\). Also \\(E_N = \\bigsqcup_{n=1}^N F_n\\). By countable additivity: \\(\\mu(E) = \\sum_{n=1}^\\infty \\mu(F_n) = \\lim_{N \\to \\infty} \\sum_{n=1}^N \\mu(F_n) = \\lim_{N \\to \\infty} \\mu(E_N)\\).'
                },
                {
                    id: 'ch02-ex08',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Give an example showing that continuity from above can fail without the hypothesis \\(\\mu(E_1) < \\infty\\).',
                    hint: 'Consider \\(E_n = [n, \\infty)\\) with Lebesgue measure.',
                    solution: 'Let \\(E_n = [n, \\infty) \\subseteq \\mathbb{R}\\) with Lebesgue measure. Then \\(E_1 \\supseteq E_2 \\supseteq \\cdots\\) and \\(\\lambda(E_n) = \\infty\\) for all \\(n\\). But \\(\\bigcap E_n = \\varnothing\\) (no real number belongs to all \\([n,\\infty)\\)), so \\(\\lambda(\\bigcap E_n) = 0\\). Here \\(\\lim \\lambda(E_n) = \\infty \\neq 0 = \\lambda(\\bigcap E_n)\\). The failure arises because \\(\\lambda(E_1) = \\infty\\).'
                },
                {
                    id: 'ch02-ex09',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Let \\(\\mu^*\\) be an outer measure on \\(X\\). Suppose \\(E, F \\subseteq X\\) with \\(\\operatorname{dist}(E, F) > 0\\) (when \\(X\\) is a metric space and \\(\\mu^*\\) is a metric outer measure). Show that \\(\\mu^*(E \\cup F) = \\mu^*(E) + \\mu^*(F)\\).',
                    hint: 'A metric outer measure satisfies \\(\\mu^*(A \\cup B) = \\mu^*(A) + \\mu^*(B)\\) whenever \\(\\operatorname{dist}(A, B) > 0\\). Show this by considering covers whose elements have diameter less than \\(\\operatorname{dist}(E, F)\\).',
                    solution: 'Let \\(d = \\operatorname{dist}(E, F) > 0\\). For any cover \\(\\{C_n\\}\\) of \\(E \\cup F\\), we may assume each \\(C_n\\) has diameter less than \\(d\\) (subdivide if necessary). Then each \\(C_n\\) meets at most one of \\(E, F\\). Let \\(I = \\{n : C_n \\cap E \\neq \\varnothing\\}\\) and \\(J = \\{n : C_n \\cap F \\neq \\varnothing\\}\\). These are disjoint. So \\(\\sum \\rho(C_n) \\ge \\sum_{I} \\rho(C_n) + \\sum_J \\rho(C_n) \\ge \\mu^*(E) + \\mu^*(F)\\). Taking the infimum: \\(\\mu^*(E \\cup F) \\ge \\mu^*(E) + \\mu^*(F)\\). Combined with subadditivity, we get equality.'
                }
            ]
        },

        // ============================================================
        //  SECTION 4 — Pre-measures & Extension
        // ============================================================
        {
            id: 'ch02-sec04',
            title: 'Pre-measures & Extension',
            content: `

<p class="section-bridge"><em>The extension theorem requires a pre-measure on an algebra as input. This section examines what pre-measures are, how to verify the pre-measure axioms, and the relationship between the abstract extension and the concrete covering construction.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define pre-measures, verify that "length on intervals" is a pre-measure on the algebra of finite disjoint unions of intervals, and trace the full pipeline from pre-measure to measure.</p>

<h2>2.4 Pre-measures &amp; Extension</h2>

<p>Carath&eacute;odory's theorem turns an outer measure into a complete measure. But in practice, we often start not from an outer measure but from a <strong>pre-measure</strong> defined on an algebra. This section builds the bridge.</p>

<div class="env-block definition">
<div class="env-title">Definition 2.13 &mdash; Algebra (Field) of Sets</div>
<div class="env-body">
<p>A collection \\(\\mathcal{A} \\subseteq \\mathcal{P}(X)\\) is an <strong>algebra</strong> (or <strong>field</strong>) if:</p>
<ol>
<li>\\(\\varnothing \\in \\mathcal{A}\\).</li>
<li>\\(A \\in \\mathcal{A} \\implies A^c \\in \\mathcal{A}\\).</li>
<li>\\(A, B \\in \\mathcal{A} \\implies A \\cup B \\in \\mathcal{A}\\).</li>
</ol>
<p>An algebra is closed under <em>finite</em> unions and intersections but not necessarily countable ones.</p>
</div>
</div>

<div class="env-block definition">
<div class="env-title">Definition 2.14 &mdash; Pre-measure</div>
<div class="env-body">
<p>Let \\(\\mathcal{A}\\) be an algebra on \\(X\\). A function \\(\\mu_0 : \\mathcal{A} \\to [0, \\infty]\\) is a <strong>pre-measure</strong> if:</p>
<ol>
<li>\\(\\mu_0(\\varnothing) = 0\\).</li>
<li><strong>Countable additivity on \\(\\mathcal{A}\\):</strong> If \\(\\{A_n\\}_{n=1}^\\infty \\subseteq \\mathcal{A}\\) are pairwise disjoint and \\(\\bigsqcup_{n=1}^\\infty A_n \\in \\mathcal{A}\\), then
\\[
\\mu_0\\!\\left(\\bigsqcup_{n=1}^\\infty A_n\\right) = \\sum_{n=1}^\\infty \\mu_0(A_n).
\\]</li>
</ol>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 2.15 &mdash; Length on Finite Unions of Intervals</div>
<div class="env-body">
<p>Let \\(\\mathcal{A}\\) be the algebra of all finite unions of half-open intervals \\((a, b]\\) in \\(\\mathbb{R}\\) (including \\(\\varnothing\\) and \\(\\mathbb{R}\\) via conventions). Define \\(\\mu_0((a,b]) = b - a\\) and extend to finite disjoint unions additively. This is a pre-measure on \\(\\mathcal{A}\\).</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 2.16 &mdash; Carath&eacute;odory Extension Theorem</div>
<div class="env-body">
<p>Let \\(\\mu_0\\) be a pre-measure on an algebra \\(\\mathcal{A}\\) on \\(X\\). Define the outer measure:
\\[
\\mu^*(A) = \\inf\\!\\left\\{\\sum_{n=1}^\\infty \\mu_0(A_n) : A_n \\in \\mathcal{A},\\; A \\subseteq \\bigcup_{n=1}^\\infty A_n\\right\\}.
\\]
Then:</p>
<ol>
<li>\\(\\mu^*\\) is an outer measure on \\(X\\).</li>
<li>Every set in \\(\\mathcal{A}\\) is \\(\\mu^*\\)-measurable: \\(\\mathcal{A} \\subseteq \\mathcal{M}^*\\).</li>
<li>\\(\\mu^*|_{\\mathcal{A}} = \\mu_0\\) (the outer measure agrees with the pre-measure on \\(\\mathcal{A}\\)).</li>
<li>\\(\\mu = \\mu^*|_{\\mathcal{M}^*}\\) is a complete measure extending \\(\\mu_0\\) to \\(\\sigma(\\mathcal{A}) \\subseteq \\mathcal{M}^*\\).</li>
</ol>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof sketch</div>
<div class="env-body">
<p><em>(1)</em> follows from Proposition 2.5 (Method I).</p>
<p><em>(2)</em> We must show every \\(E \\in \\mathcal{A}\\) passes the Carath&eacute;odory test. Fix \\(A \\subseteq X\\) and \\(\\varepsilon > 0\\). Choose \\(\\{A_n\\} \\subseteq \\mathcal{A}\\) covering \\(A\\) with \\(\\sum \\mu_0(A_n) < \\mu^*(A) + \\varepsilon\\). Since \\(\\mathcal{A}\\) is an algebra, \\(A_n \\cap E\\) and \\(A_n \\cap E^c\\) can be decomposed into finitely many \\(\\mathcal{A}\\)-sets, and by finite additivity of \\(\\mu_0\\): \\(\\mu_0(A_n) = \\mu_0(A_n \\cap E) + \\mu_0(A_n \\cap E^c)\\). Summing:
\\[
\\mu^*(A) + \\varepsilon > \\sum \\mu_0(A_n \\cap E) + \\sum \\mu_0(A_n \\cap E^c) \\ge \\mu^*(A \\cap E) + \\mu^*(A \\cap E^c).
\\]</p>
<p><em>(3)</em> For \\(E \\in \\mathcal{A}\\), \\(\\mu^*(E) \\le \\mu_0(E)\\) (cover \\(E\\) by \\(\\{E, \\varnothing, \\varnothing, \\ldots\\}\\)). The reverse \\(\\mu^*(E) \\ge \\mu_0(E)\\) uses countable subadditivity of \\(\\mu_0\\) on \\(\\mathcal{A}\\).</p>
<p><em>(4)</em> By (2), \\(\\mathcal{A} \\subseteq \\mathcal{M}^*\\). Since \\(\\mathcal{M}^*\\) is a \\(\\sigma\\)-algebra, \\(\\sigma(\\mathcal{A}) \\subseteq \\mathcal{M}^*\\). \\(\\square\\)</p>
</div>
</div>

<div class="viz-placeholder" data-viz="premeasure-extension"></div>

<div class="env-block definition">
<div class="env-title">Definition 2.17 &mdash; Semiring</div>
<div class="env-body">
<p>A collection \\(\\mathcal{S} \\subseteq \\mathcal{P}(X)\\) is a <strong>semiring</strong> if:</p>
<ol>
<li>\\(\\varnothing \\in \\mathcal{S}\\).</li>
<li>\\(A, B \\in \\mathcal{S} \\implies A \\cap B \\in \\mathcal{S}\\).</li>
<li>If \\(A, B \\in \\mathcal{S}\\) with \\(B \\subseteq A\\), then \\(A \\setminus B = C_1 \\sqcup \\cdots \\sqcup C_n\\) for some finite collection \\(C_i \\in \\mathcal{S}\\).</li>
</ol>
<p>Example: the collection of half-open intervals \\((a, b]\\) (including \\(\\varnothing\\)) forms a semiring on \\(\\mathbb{R}\\).</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 2.18 &mdash; Uniqueness (Hahn)</div>
<div class="env-body">
<p>If \\(\\mu_0\\) is \\(\\sigma\\)-finite on \\(\\mathcal{A}\\) (i.e., \\(X = \\bigcup_{n=1}^\\infty A_n\\) with \\(A_n \\in \\mathcal{A}\\) and \\(\\mu_0(A_n) < \\infty\\)), then there is a <strong>unique</strong> measure on \\(\\sigma(\\mathcal{A})\\) extending \\(\\mu_0\\).</p>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof idea</div>
<div class="env-body">
<p>Suppose \\(\\nu\\) is another measure on \\(\\sigma(\\mathcal{A})\\) with \\(\\nu|_{\\mathcal{A}} = \\mu_0\\). On the \\(\\sigma\\)-finite pieces \\(A_n\\), use a monotone class argument (or Dynkin's \\(\\pi\\)-\\(\\lambda\\) theorem): the collection \\(\\{E \\in \\sigma(\\mathcal{A}) : \\nu(E \\cap A_n) = \\mu(E \\cap A_n)\\}\\) is a \\(\\lambda\\)-system containing the \\(\\pi\\)-system \\(\\mathcal{A}\\), hence equals \\(\\sigma(\\mathcal{A})\\). Patching over \\(n\\) gives \\(\\nu = \\mu\\) on \\(\\sigma(\\mathcal{A})\\). \\(\\square\\)</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">Remark &mdash; \\(\\sigma\\)-Finiteness is Essential</div>
<div class="env-body">
<p>Without \\(\\sigma\\)-finiteness, uniqueness can fail. For instance, on an uncountable set with the co-countable \\(\\sigma\\)-algebra, counting measure and "modified" counting measures can agree on a generating algebra but differ on the full \\(\\sigma\\)-algebra.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'premeasure-extension',
                    title: 'From Pre-measure to Measure',
                    description: 'See how a pre-measure on intervals extends to a full measure. Drag interval endpoints.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 320, scale: 60,
                            originX: 50, originY: 160
                        });
                        var ctx = viz.ctx;

                        // Three intervals for the pre-measure
                        var intervals = [
                            { a: 0, b: 2, color: viz.colors.blue },
                            { a: 3, b: 5, color: viz.colors.teal },
                            { a: 6, b: 9, color: viz.colors.purple }
                        ];

                        var showExtension = false;
                        VizEngine.createButton(controls, 'Show Extension', function() { showExtension = !showExtension; });

                        // Slider for point to evaluate outer measure at
                        var testPoint = 4.5;
                        var testRadius = 1.5;
                        VizEngine.createSlider(controls, 'Test center', 0, 9, 4.5, 0.1, function(v) { testPoint = v; });
                        VizEngine.createSlider(controls, 'Test radius', 0.1, 5, 1.5, 0.1, function(v) { testRadius = v; });

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Pre-measure on Intervals -> Outer Measure', W / 2, 20);

                            var lineY = 100;
                            var x0 = 60, x1 = W - 40;
                            var mathLeft = -0.5, mathRight = 10;
                            var toPixel = function(t) { return x0 + (t - mathLeft) / (mathRight - mathLeft) * (x1 - x0); };

                            // Number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(x0, lineY);
                            ctx.lineTo(x1, lineY);
                            ctx.stroke();

                            // Ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 9; t++) {
                                var px = toPixel(t);
                                ctx.beginPath();
                                ctx.moveTo(px, lineY - 4);
                                ctx.lineTo(px, lineY + 4);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                                ctx.fillText(t, px, lineY + 7);
                            }

                            // Draw intervals (pre-measure elements)
                            for (var i = 0; i < intervals.length; i++) {
                                var iv = intervals[i];
                                var pxA = toPixel(iv.a), pxB = toPixel(iv.b);
                                ctx.fillStyle = iv.color + '44';
                                ctx.fillRect(pxA, lineY - 20, pxB - pxA, 40);
                                ctx.strokeStyle = iv.color;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(pxA, lineY - 20, pxB - pxA, 40);

                                ctx.fillStyle = iv.color;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textBaseline = 'bottom';
                                ctx.textAlign = 'center';
                                ctx.fillText('mu_0 = ' + (iv.b - iv.a), (pxA + pxB) / 2, lineY - 22);
                            }

                            // Test set
                            if (showExtension) {
                                var tL = testPoint - testRadius;
                                var tR = testPoint + testRadius;
                                var tpxL = toPixel(tL), tpxR = toPixel(tR);
                                var testY = lineY + 60;

                                ctx.fillStyle = viz.colors.orange + '22';
                                ctx.fillRect(tpxL, testY - 12, tpxR - tpxL, 24);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(tpxL, testY - 12, tpxR - tpxL, 24);

                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                ctx.fillText('Test set: [' + tL.toFixed(1) + ', ' + tR.toFixed(1) + ']', (tpxL + tpxR) / 2, testY + 16);

                                // Compute outer measure: how much of the test set overlaps with the intervals
                                var outerMeas = 0;
                                // Best cover: the test interval itself has length 2*testRadius
                                // For a true outer measure, we just compute the "infimum" cover
                                outerMeas = tR - tL; // The test interval's own length as upper bound

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'top';
                                ctx.fillText('mu*(test set) = ' + outerMeas.toFixed(2) + ' (= length of interval)', 15, H - 55);
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('The outer measure of any interval equals its length.', 15, H - 35);
                                ctx.fillText('Pre-measure extends uniquely to Lebesgue measure (sigma-finite!).', 15, H - 15);
                            }

                            // Label
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            if (!showExtension) {
                                ctx.fillText('Pre-measure: defined only on intervals in the algebra', 15, H - 35);
                                ctx.fillText('Click "Show Extension" to see the outer measure on arbitrary test sets', 15, H - 15);
                            }
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch02-ex10',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Verify that the collection of finite unions of half-open intervals \\((a, b]\\) in \\(\\mathbb{R}\\) (including \\(\\varnothing\\)) forms an algebra.',
                    hint: 'Check closure under complement and finite union. The complement of \\((a, b]\\) is \\((-\\infty, a] \\cup (b, \\infty)\\), which needs careful handling.',
                    solution: 'Clearly \\(\\varnothing\\) is a finite union (of zero intervals). If \\(A = \\bigsqcup_{i=1}^n (a_i, b_i]\\) is a disjoint union of half-open intervals, its complement \\(A^c\\) is also a finite union of half-open intervals (or of the form \\((-\\infty, c]\\) and \\((d, \\infty)\\), which we handle by convention or by working in a bounded interval). For \\(A, B\\) in the algebra, \\(A \\cup B\\) is a finite union of half-open intervals (merge overlapping ones). Hence the collection is an algebra.'
                },
                {
                    id: 'ch02-ex11',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Let \\(\\mu_0\\) be a pre-measure on an algebra \\(\\mathcal{A}\\). Show that the induced outer measure \\(\\mu^*\\) satisfies \\(\\mu^*(E) = \\mu_0(E)\\) for all \\(E \\in \\mathcal{A}\\).',
                    hint: 'One direction (\\(\\le\\)) is trivial. For the other, use countable subadditivity of \\(\\mu_0\\) on \\(\\mathcal{A}\\).',
                    solution: 'The inequality \\(\\mu^*(E) \\le \\mu_0(E)\\) is immediate: cover \\(E\\) by \\(\\{E, \\varnothing, \\varnothing, \\ldots\\}\\). For \\(\\mu^*(E) \\ge \\mu_0(E)\\): let \\(\\{A_n\\} \\subseteq \\mathcal{A}\\) cover \\(E\\). Since \\(E \\subseteq \\bigcup A_n\\), we have \\(E = \\bigcup (E \\cap A_n)\\). Define \\(B_1 = E \\cap A_1\\), \\(B_n = (E \\cap A_n) \\setminus \\bigcup_{k<n}(E \\cap A_k)\\). Then \\(E = \\bigsqcup B_n\\) (disjoint). Each \\(B_n \\subseteq A_n\\), and since \\(\\mu_0\\) is countably additive on \\(\\mathcal{A}\\) when the union is in \\(\\mathcal{A}\\), and finitely additive in general, we get \\(\\mu_0(E) = \\sum \\mu_0(B_n) \\le \\sum \\mu_0(A_n)\\). Taking the infimum: \\(\\mu_0(E) \\le \\mu^*(E)\\).'
                },
                {
                    id: 'ch02-ex12',
                    type: 'proof',
                    difficulty: 3,
                    question: 'State and prove the uniqueness part of the Caratheodory extension: if \\(\\mu_0\\) is a \\(\\sigma\\)-finite pre-measure on an algebra \\(\\mathcal{A}\\), then the extension to \\(\\sigma(\\mathcal{A})\\) is unique.',
                    hint: 'Use the pi-lambda theorem (Dynkin). Show that \\(\\mathcal{A}\\) is a \\(\\pi\\)-system and the sets where two extensions agree form a \\(\\lambda\\)-system.',
                    solution: 'Let \\(\\mu, \\nu\\) be two measures on \\(\\sigma(\\mathcal{A})\\) extending \\(\\mu_0\\). Since \\(\\mu_0\\) is \\(\\sigma\\)-finite, write \\(X = \\bigcup A_n\\) with \\(A_n \\in \\mathcal{A}\\), \\(\\mu_0(A_n) < \\infty\\). Fix \\(n\\) and consider \\(\\mathcal{D}_n = \\{E \\in \\sigma(\\mathcal{A}) : \\mu(E \\cap A_n) = \\nu(E \\cap A_n)\\}\\). The algebra \\(\\mathcal{A}\\) is a \\(\\pi\\)-system (closed under intersections), and one checks that \\(\\mathcal{D}_n\\) is a \\(\\lambda\\)-system (using finiteness of \\(\\mu(\\cdot \\cap A_n)\\) for the complementation axiom). Since \\(\\mathcal{A} \\subseteq \\mathcal{D}_n\\), by the \\(\\pi\\)-\\(\\lambda\\) theorem, \\(\\sigma(\\mathcal{A}) \\subseteq \\mathcal{D}_n\\). Thus \\(\\mu(E \\cap A_n) = \\nu(E \\cap A_n)\\) for all \\(E \\in \\sigma(\\mathcal{A})\\). Letting \\(n \\to \\infty\\) via continuity from below: \\(\\mu(E) = \\nu(E)\\).'
                }
            ]
        },

        // ============================================================
        //  SECTION 5 — Applications & Examples
        // ============================================================
        {
            id: 'ch02-sec05',
            title: 'Applications & Examples',
            content: `

<p class="section-bridge"><em>With the abstract machinery complete, we now see it in action. The Carath&eacute;odory pipeline produces not only Lebesgue measure but a whole family of Lebesgue-Stieltjes measures and illustrates regularity properties that will be essential in later chapters.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Construct Lebesgue-Stieltjes measures from distribution functions, explore inner and outer regularity, and preview the detailed study of Lebesgue measure in Chapter 3.</p>

<h2>2.5 Applications &amp; Examples</h2>

<p>With the Carath&eacute;odory extension theorem in hand, we can now construct a rich family of measures.</p>

<div class="env-block definition">
<div class="env-title">Definition 2.19 &mdash; Lebesgue-Stieltjes Measure</div>
<div class="env-body">
<p>Let \\(F : \\mathbb{R} \\to \\mathbb{R}\\) be <strong>right-continuous</strong> and <strong>nondecreasing</strong>. The <strong>Lebesgue-Stieltjes pre-measure</strong> on the algebra of finite unions of half-open intervals is:
\\[
\\mu_F((a, b]) = F(b) - F(a).
\\]
By the Carath&eacute;odory extension theorem (with \\(\\sigma\\)-finiteness), this extends uniquely to a measure \\(\\mu_F\\) on the Borel \\(\\sigma\\)-algebra \\(\\mathcal{B}(\\mathbb{R})\\), called the <strong>Lebesgue-Stieltjes measure</strong> associated to \\(F\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 2.20 &mdash; Special Cases</div>
<div class="env-body">
<ul>
<li><strong>Lebesgue measure:</strong> \\(F(x) = x\\). Then \\(\\mu_F((a,b]) = b - a\\).</li>
<li><strong>Point mass (Dirac):</strong> \\(F(x) = \\mathbf{1}_{[0,\\infty)}(x)\\). Then \\(\\mu_F = \\delta_0\\), the Dirac measure at \\(0\\).</li>
<li><strong>Step function:</strong> \\(F(x) = \\sum_{n : c_n \\le x} w_n\\) for atoms \\(c_n\\) with weights \\(w_n > 0\\). Then \\(\\mu_F = \\sum w_n \\delta_{c_n}\\), a discrete (atomic) measure.</li>
<li><strong>Cantor function:</strong> \\(F\\) = the "devil's staircase" (continuous, nondecreasing, \\(F(0)=0\\), \\(F(1)=1\\), constant on each removed interval). The resulting \\(\\mu_F\\) is <em>singular continuous</em>: it gives full mass to the Cantor set (which has Lebesgue measure zero).</li>
</ul>
</div>
</div>

<div class="viz-placeholder" data-viz="lebesgue-stieltjes"></div>

<div class="env-block theorem">
<div class="env-title">Theorem 2.21 &mdash; Correspondence Between Measures and Distribution Functions</div>
<div class="env-body">
<p>There is a one-to-one correspondence between:</p>
<ul>
<li>Borel measures \\(\\mu\\) on \\(\\mathbb{R}\\) that are finite on bounded sets, and</li>
<li>Right-continuous, nondecreasing functions \\(F : \\mathbb{R} \\to \\mathbb{R}\\) (up to additive constants).</li>
</ul>
<p>Given \\(\\mu\\), define \\(F(x) = \\mu((0, x])\\) for \\(x \\ge 0\\), \\(F(x) = -\\mu((x, 0])\\) for \\(x < 0\\). Then \\(\\mu_F = \\mu\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 2.22 &mdash; Borel Measures on \\(\\mathbb{R}^n\\)</div>
<div class="env-body">
<p>The same strategy works in \\(\\mathbb{R}^n\\). Take the algebra generated by half-open rectangles \\((a_1, b_1] \\times \\cdots \\times (a_n, b_n]\\), define the pre-measure as the product of edge lengths, and extend via Carath&eacute;odory. This produces the \\(n\\)-dimensional Lebesgue measure \\(\\lambda^n\\) on \\(\\mathcal{B}(\\mathbb{R}^n)\\).</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 2.23 &mdash; Regularity of Lebesgue Measure</div>
<div class="env-body">
<p>The Lebesgue measure \\(\\lambda\\) on \\(\\mathbb{R}\\) is <strong>regular</strong>: for every Lebesgue measurable set \\(E\\),</p>
<ol>
<li><strong>Outer regularity:</strong> \\(\\lambda(E) = \\inf\\{\\lambda(U) : U \\supseteq E,\\, U \\text{ open}\\}\\).</li>
<li><strong>Inner regularity:</strong> \\(\\lambda(E) = \\sup\\{\\lambda(K) : K \\subseteq E,\\, K \\text{ compact}\\}\\).</li>
</ol>
</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof sketch (outer regularity)</div>
<div class="env-body">
<p>By definition of \\(\\lambda^*\\), for any \\(\\varepsilon > 0\\), there exist open intervals \\((a_n, b_n)\\) covering \\(E\\) with \\(\\sum(b_n - a_n) < \\lambda(E) + \\varepsilon\\). Then \\(U = \\bigcup(a_n, b_n)\\) is open, \\(U \\supseteq E\\), and \\(\\lambda(U) \\le \\sum(b_n - a_n) < \\lambda(E) + \\varepsilon\\). \\(\\square\\)</p>
</div>
</div>

<div class="viz-placeholder" data-viz="regularity-demo"></div>

<div class="env-block remark">
<div class="env-title">Summary of the Carath&eacute;odory Program</div>
<div class="env-body">
<p>The entire construction proceeds as follows:</p>
<ol>
<li><strong>Start</strong> with a pre-measure \\(\\mu_0\\) on an algebra \\(\\mathcal{A}\\) (e.g., length on intervals).</li>
<li><strong>Induce</strong> an outer measure \\(\\mu^*\\) via infimal covers from \\(\\mathcal{A}\\).</li>
<li><strong>Apply Carath&eacute;odory:</strong> extract the \\(\\sigma\\)-algebra \\(\\mathcal{M}^*\\) of measurable sets via the splitting criterion.</li>
<li><strong>Restrict:</strong> \\(\\mu = \\mu^*|_{\\mathcal{M}^*}\\) is a complete measure extending \\(\\mu_0\\).</li>
<li><strong>Uniqueness:</strong> if \\(\\mu_0\\) is \\(\\sigma\\)-finite, the extension to \\(\\sigma(\\mathcal{A})\\) is the <em>only</em> one.</li>
</ol>
<p>In the next chapter, we specialize this machinery to construct Lebesgue measure and study its properties in depth.</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">Warning &mdash; Not Every Set is Measurable</div>
<div class="env-body">
<p>Vitali's theorem (Chapter 3) shows that, assuming the axiom of choice, there exist subsets of \\(\\mathbb{R}\\) that are <em>not</em> Lebesgue measurable. The Carath&eacute;odory \\(\\sigma\\)-algebra \\(\\mathcal{M}^*\\) is strictly smaller than \\(\\mathcal{P}(\\mathbb{R})\\). This is not a defect but a necessity: no translation-invariant, countably additive measure on \\(\\mathbb{R}\\) can be defined on all subsets.</p>
</div>
</div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 3</div>
    <div class="env-body">
        <p>The Carath&eacute;odory machine is now fully assembled. In Chapter 3, we feed it the simplest possible input, interval length, and out comes Lebesgue measure on \\(\\mathbb{R}\\). We will study its remarkable properties (translation invariance, regularity, the existence of non-measurable sets) and meet the Cantor set, a set that is uncountable yet has measure zero.</p>
    </div>
</div>

`,
            visualizations: [
                {
                    id: 'lebesgue-stieltjes',
                    title: 'Lebesgue-Stieltjes Measures',
                    description: 'Compare different distribution functions and their associated measures.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 350, scale: 50,
                            originX: 100, originY: 260
                        });
                        var ctx = viz.ctx;

                        var funcType = 0; // 0=identity, 1=step, 2=cantor, 3=x^2
                        VizEngine.createButton(controls, 'F(x) = x (Lebesgue)', function() { funcType = 0; });
                        VizEngine.createButton(controls, 'Step function', function() { funcType = 1; });
                        VizEngine.createButton(controls, 'Cantor function', function() { funcType = 2; });
                        VizEngine.createButton(controls, 'F(x) = x^2', function() { funcType = 3; });

                        var intervalA = 1, intervalB = 3;
                        VizEngine.createSlider(controls, 'a', 0, 5, 1, 0.1, function(v) { intervalA = v; });
                        VizEngine.createSlider(controls, 'b', 0, 5, 3, 0.1, function(v) { intervalB = v; });

                        // Cantor function approximation
                        function cantorFunc(x, depth) {
                            if (x <= 0) return 0;
                            if (x >= 1) return 1;
                            depth = depth || 10;
                            var lo = 0, hi = 1, vLo = 0, vHi = 1;
                            for (var i = 0; i < depth; i++) {
                                var third1 = lo + (hi - lo) / 3;
                                var third2 = lo + 2 * (hi - lo) / 3;
                                var mid = (vLo + vHi) / 2;
                                if (x < third1) {
                                    hi = third1;
                                    vHi = mid;
                                } else if (x > third2) {
                                    lo = third2;
                                    vLo = mid;
                                } else {
                                    return mid;
                                }
                            }
                            return (vLo + vHi) / 2;
                        }

                        function getF(x) {
                            switch (funcType) {
                                case 0: return x;
                                case 1: return (x < 1 ? 0 : (x < 2 ? 1 : (x < 3.5 ? 2.5 : 4)));
                                case 2: return cantorFunc(x / 5) * 5;
                                case 3: return x * x / 5;
                                default: return x;
                            }
                        }

                        function getFName() {
                            switch (funcType) {
                                case 0: return 'F(x) = x  (Lebesgue measure)';
                                case 1: return 'F(x) = step function  (discrete measure)';
                                case 2: return 'F(x) = Cantor function  (singular continuous)';
                                case 3: return 'F(x) = x^2/5  (absolutely continuous)';
                                default: return '';
                            }
                        }

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            // Axes
                            viz.drawGrid();
                            viz.drawAxes();

                            // Draw F
                            viz.drawFunction(function(x) { return getF(x); }, -0.5, 7, viz.colors.blue, 2.5, 500);

                            // Highlight interval (a, b] and show measure
                            var a = Math.min(intervalA, intervalB);
                            var b = Math.max(intervalA, intervalB);

                            var fa = getF(a), fb = getF(b);
                            var measure = fb - fa;

                            // Shade the interval on x-axis
                            var sxA = viz.toScreen(a, 0);
                            var sxB = viz.toScreen(b, 0);
                            ctx.fillStyle = viz.colors.orange + '33';
                            ctx.fillRect(sxA[0], sxA[1] - 5, sxB[0] - sxA[0], 10);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(sxA[0], sxA[1]);
                            ctx.lineTo(sxB[0], sxB[1]);
                            ctx.stroke();

                            // Dashed lines from a and b up to F
                            var ptA = viz.toScreen(a, fa);
                            var ptB = viz.toScreen(b, fb);

                            ctx.setLineDash([4, 3]);
                            ctx.strokeStyle = viz.colors.orange + '88';
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(sxA[0], sxA[1]); ctx.lineTo(ptA[0], ptA[1]); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(sxB[0], sxB[1]); ctx.lineTo(ptB[0], ptB[1]); ctx.stroke();

                            // Horizontal lines for F(a) and F(b)
                            var syFa = viz.toScreen(0, fa);
                            var syFb = viz.toScreen(0, fb);
                            ctx.beginPath(); ctx.moveTo(ptA[0], ptA[1]); ctx.lineTo(syFa[0], syFa[1]); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ptB[0], ptB[1]); ctx.lineTo(syFb[0], syFb[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            // Mark F(a) and F(b)
                            viz.drawPoint(a, fa, viz.colors.orange, null, 4);
                            viz.drawPoint(b, fb, viz.colors.orange, null, 4);

                            // Shade F(b) - F(a) on y-axis
                            ctx.fillStyle = viz.colors.green + '33';
                            ctx.fillRect(syFa[0] - 8, Math.min(syFa[1], syFb[1]), 16, Math.abs(syFb[1] - syFa[1]));

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'bottom';
                            ctx.fillText(getFName(), W / 2, 22);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('(' + a.toFixed(1) + ', ' + b.toFixed(1) + ']', (sxA[0] + sxB[0]) / 2, sxA[1] + 8);

                            ctx.fillStyle = viz.colors.green;
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('mu_F = F(' + b.toFixed(1) + ') - F(' + a.toFixed(1) + ') = ' + measure.toFixed(3), 15, H - 30);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'regularity-demo',
                    title: 'Regularity of Lebesgue Measure',
                    description: 'Approximate a set from outside by open sets and from inside by compact sets.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 700, height: 280, scale: 60,
                            originX: 60, originY: 140
                        });
                        var ctx = viz.ctx;

                        var epsilon = 0.5;
                        VizEngine.createSlider(controls, 'epsilon', 0.01, 2.0, 0.5, 0.01, function(v) { epsilon = v; });

                        var showInner = false;
                        VizEngine.createButton(controls, 'Toggle Inner Approx', function() { showInner = !showInner; });

                        // Target set: [1, 4] union [5, 7]
                        var targetSets = [[1, 4], [5, 7]];
                        var totalMeasure = 3 + 2; // = 5

                        function draw() {
                            viz.clear();
                            var W = viz.width, H = viz.height;

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Regularity: Approximating from Outside and Inside', W / 2, 18);

                            var lineY = 100;

                            // Number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(50, lineY);
                            ctx.lineTo(W - 30, lineY);
                            ctx.stroke();

                            var toPixel = function(t) { return 60 + t * viz.scale; };

                            // Ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 9; t++) {
                                var px = toPixel(t);
                                ctx.beginPath();
                                ctx.moveTo(px, lineY - 4);
                                ctx.lineTo(px, lineY + 4);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                                ctx.fillText(t, px, lineY + 7);
                            }

                            // Draw target sets
                            for (var i = 0; i < targetSets.length; i++) {
                                var s = targetSets[i];
                                var pL = toPixel(s[0]), pR = toPixel(s[1]);
                                ctx.fillStyle = viz.colors.blue + '55';
                                ctx.fillRect(pL, lineY - 18, pR - pL, 36);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(pL, lineY - 18, pR - pL, 36);
                            }

                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textBaseline = 'bottom';
                            ctx.textAlign = 'center';
                            ctx.fillText('E = [1,4] u [5,7], lambda(E) = 5', (toPixel(1) + toPixel(7)) / 2, lineY - 22);

                            // Outer approximation: open sets
                            var outerY = lineY - 40;
                            for (var j = 0; j < targetSets.length; j++) {
                                var sj = targetSets[j];
                                var oL = toPixel(sj[0] - epsilon);
                                var oR = toPixel(sj[1] + epsilon);
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([6, 3]);
                                ctx.strokeRect(oL, outerY, oR - oL, 12);
                                ctx.setLineDash([]);
                            }

                            var outerMeas = totalMeasure + 4 * epsilon;
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('Outer: lambda(U) = ' + outerMeas.toFixed(2), W - 15, outerY + 6);

                            // Inner approximation
                            if (showInner) {
                                var innerY = lineY + 30;
                                for (var k = 0; k < targetSets.length; k++) {
                                    var sk = targetSets[k];
                                    var len = sk[1] - sk[0];
                                    var shrink = Math.min(epsilon, len / 2 - 0.01);
                                    var iL = toPixel(sk[0] + shrink);
                                    var iR = toPixel(sk[1] - shrink);
                                    if (iR > iL) {
                                        ctx.fillStyle = viz.colors.purple + '44';
                                        ctx.fillRect(iL, innerY, iR - iL, 12);
                                        ctx.strokeStyle = viz.colors.purple;
                                        ctx.lineWidth = 2;
                                        ctx.strokeRect(iL, innerY, iR - iL, 12);
                                    }
                                }

                                var innerMeas = 0;
                                for (var m = 0; m < targetSets.length; m++) {
                                    var sm = targetSets[m];
                                    var lm = sm[1] - sm[0];
                                    var shr = Math.min(epsilon, lm / 2 - 0.01);
                                    innerMeas += Math.max(0, lm - 2 * shr);
                                }
                                ctx.fillStyle = viz.colors.purple;
                                ctx.textAlign = 'right';
                                ctx.fillText('Inner: lambda(K) = ' + innerMeas.toFixed(2), W - 15, innerY + 6);
                            }

                            // Info
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('As epsilon -> 0: outer approx -> lambda(E) from above, inner approx -> lambda(E) from below', 15, H - 25);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch02-ex13',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\(F(x) = \\lfloor x \\rfloor\\) (the floor function). Describe the Lebesgue-Stieltjes measure \\(\\mu_F\\).',
                    hint: 'Compute \\(\\mu_F((a,b])\\) for various intervals. What happens at integer points?',
                    solution: 'Note \\(F(x) = \\lfloor x \\rfloor\\) is right-continuous and nondecreasing. For \\((a, b]\\), \\(\\mu_F((a,b]) = \\lfloor b \\rfloor - \\lfloor a \\rfloor\\), which counts the number of integers in \\((a, b]\\). So \\(\\mu_F = \\sum_{n \\in \\mathbb{Z}} \\delta_n\\) is the counting measure on the integers (each integer gets mass 1). It is a purely atomic (discrete) measure.'
                },
                {
                    id: 'ch02-ex14',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that every open set \\(U \\subseteq \\mathbb{R}\\) is Lebesgue measurable and can be written as a countable disjoint union of open intervals.',
                    hint: 'For each \\(x \\in U\\), consider the maximal open interval containing \\(x\\) and contained in \\(U\\). Use the fact that each such interval contains a rational.',
                    solution: 'For each \\(x \\in U\\), let \\(I_x\\) be the largest open interval containing \\(x\\) with \\(I_x \\subseteq U\\) (i.e., \\(I_x = (\\inf A_x, \\sup A_x)\\) where \\(A_x = \\{a : (a,x) \\subseteq U\\}\\)). The intervals \\(\\{I_x\\}\\) are either disjoint or identical. Choose one rational from each distinct \\(I_x\\) to index them, giving a countable collection \\(\\{I_n\\}\\) with \\(U = \\bigsqcup I_n\\). Each open interval is Borel (hence Lebesgue measurable), and a countable union of measurable sets is measurable.'
                },
                {
                    id: 'ch02-ex15',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Prove the outer regularity of Lebesgue measure: for every Lebesgue measurable set \\(E\\), \\(\\lambda(E) = \\inf\\{\\lambda(U) : U \\supseteq E,\\, U \\text{ open}\\}\\).',
                    hint: 'Use the definition of \\(\\lambda^*\\) via open interval covers. The union of the covering intervals is an open set.',
                    solution: 'Since \\(\\lambda(E) \\le \\lambda(U)\\) for any open \\(U \\supseteq E\\) (monotonicity), we need \\(\\lambda(E) \\ge \\inf\\{\\lambda(U)\\}\\), i.e., for every \\(\\varepsilon > 0\\) there exists open \\(U \\supseteq E\\) with \\(\\lambda(U) < \\lambda(E) + \\varepsilon\\). By definition of \\(\\lambda^*\\), choose open intervals \\(\\{(a_n, b_n)\\}\\) covering \\(E\\) with \\(\\sum(b_n - a_n) < \\lambda(E) + \\varepsilon\\). Let \\(U = \\bigcup(a_n, b_n)\\). Then \\(U\\) is open, \\(U \\supseteq E\\), and \\(\\lambda(U) \\le \\sum \\lambda((a_n, b_n)) = \\sum(b_n - a_n) < \\lambda(E) + \\varepsilon\\).'
                }
            ]
        }
    ]
});
