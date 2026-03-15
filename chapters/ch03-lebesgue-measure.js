window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: 'Lebesgue Measure on \u211d',
    subtitle: 'The canonical measure on the real line: construction, properties, and the existence of non-measurable sets.',
    sections: [
        // ============================================================
        // SECTION 1: Construction of Lebesgue Measure
        // ============================================================
        {
            id: 'ch03-sec01',
            title: 'Construction of Lebesgue Measure',
            content: `

<div class="env-block intuition">
    <div class="env-title">The Crown Jewel: Lebesgue Measure</div>
    <div class="env-body">
        <p>In Chapter 2, we developed the abstract Carath&eacute;odory extension machinery. Now we put it to work on the most important special case: extending the "length of an interval" to a full-fledged measure on \\(\\mathbb{R}\\). Lebesgue measure is the canonical example that motivates and illustrates every subsequent concept in this course, from measurable functions to \\(L^p\\) spaces to the Fourier transform.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define Lebesgue outer measure via countable interval covers, apply Carath&eacute;odory's theorem to produce the Lebesgue \\(\\sigma\\)-algebra and Lebesgue measure, and verify that it assigns the expected length to intervals.</p>

                <h2>Construction of Lebesgue Measure</h2>

                <p>We now apply the Carath\u00e9odory machinery from Chapter 2 to construct the most important measure on \\\\(\\\\mathbb{R}\\\\): <strong>Lebesgue measure</strong>. The idea is beautifully simple \u2014 start with the length of intervals and extend it to as large a collection of sets as possible.</p>

                <h3>Lebesgue Outer Measure</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (Lebesgue Outer Measure)</div>
                    <div class="env-body">
                        <p>For any subset \\\\(A \\\\subseteq \\\\mathbb{R}\\\\), the <strong>Lebesgue outer measure</strong> of \\\\(A\\\\) is</p>
                        <p>\\\\[m^*(A) = \\\\inf\\\\left\\\\{\\\\sum_{k=1}^{\\\\infty} \\\\ell(I_k) : A \\\\subseteq \\\\bigcup_{k=1}^{\\\\infty} I_k,\\\\; I_k \\\\text{ open intervals}\\\\right\\\\},\\\\]</p>
                        <p>where \\\\(\\\\ell((a,b)) = b - a\\\\) is the length of the interval \\\\((a,b)\\\\).</p>
                    </div>
                </div>

                <p>In words: cover \\\\(A\\\\) by countably many open intervals, add up their lengths, and take the infimum over all such covers. This is a <em>countable interval covering</em> approach.</p>

                <div class="viz-placeholder" data-viz="interval-covering"></div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition (Basic Properties of \\\\(m^*\\\\))</div>
                    <div class="env-body">
                        <p>(a) \\\\(m^*(\\\\emptyset) = 0\\\\).</p>
                        <p>(b) <strong>Monotonicity:</strong> If \\\\(A \\\\subseteq B\\\\), then \\\\(m^*(A) \\\\le m^*(B)\\\\).</p>
                        <p>(c) <strong>Countable subadditivity:</strong> \\\\(m^*\\\\!\\\\left(\\\\bigcup_{k=1}^\\\\infty A_k\\\\right) \\\\le \\\\sum_{k=1}^\\\\infty m^*(A_k)\\\\).</p>
                        <p>(d) <strong>Interval length:</strong> For any interval \\\\(I\\\\), \\\\(m^*(I) = \\\\ell(I)\\\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch of (d)</div>
                    <div class="env-body">
                        <p>The inequality \\\\(m^*(I) \\\\le \\\\ell(I)\\\\) is clear since \\\\(\\\\{I\\\\}\\\\) is a cover. The reverse \\\\(m^*(I) \\\\ge \\\\ell(I)\\\\) for closed bounded intervals \\\\([a,b]\\\\) uses the Heine-Borel theorem: any open cover of \\\\([a,b]\\\\) has a finite subcover, and a careful analysis shows the sum of lengths of finitely many intervals covering \\\\([a,b]\\\\) is at least \\\\(b-a\\\\). The general case follows by approximation.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>Property (d) is crucial: it tells us that \\\\(m^*\\\\) genuinely extends the notion of length. But \\\\(m^*\\\\) is only an outer measure \u2014 it is subadditive, not additive. We need Carath\u00e9odory's criterion to identify the sets on which \\\\(m^*\\\\) behaves additively.</p>
                    </div>
                </div>

                <h3>Lebesgue Measurable Sets</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (Lebesgue Measurable Set)</div>
                    <div class="env-body">
                        <p>A set \\\\(E \\\\subseteq \\\\mathbb{R}\\\\) is <strong>Lebesgue measurable</strong> if it satisfies the Carath\u00e9odory condition: for every \\\\(A \\\\subseteq \\\\mathbb{R}\\\\),</p>
                        <p>\\\\[m^*(A) = m^*(A \\\\cap E) + m^*(A \\\\cap E^c).\\\\]</p>
                        <p>The collection of all Lebesgue measurable sets is denoted \\\\(\\\\mathcal{L}\\\\), and the restriction \\\\(m = m^*|_{\\\\mathcal{L}}\\\\) is called <strong>Lebesgue measure</strong>.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem (Lebesgue Measure Space)</div>
                    <div class="env-body">
                        <p>The triple \\\\((\\\\mathbb{R}, \\\\mathcal{L}, m)\\\\) is a complete measure space. In particular:</p>
                        <p>(a) \\\\(\\\\mathcal{L}\\\\) is a \\\\(\\\\sigma\\\\)-algebra containing all Borel sets: \\\\(\\\\mathcal{B}(\\\\mathbb{R}) \\\\subseteq \\\\mathcal{L}\\\\).</p>
                        <p>(b) \\\\(m\\\\) is countably additive on \\\\(\\\\mathcal{L}\\\\).</p>
                        <p>(c) \\\\(m\\\\) is <strong>complete:</strong> if \\\\(m(E) = 0\\\\) and \\\\(F \\\\subseteq E\\\\), then \\\\(F \\\\in \\\\mathcal{L}\\\\) and \\\\(m(F) = 0\\\\).</p>
                        <p>(d) \\\\(m((a,b)) = b - a\\\\) for all intervals.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Borel vs. Lebesgue</div>
                    <div class="env-body">
                        <p>The Borel \\\\(\\\\sigma\\\\)-algebra \\\\(\\\\mathcal{B}(\\\\mathbb{R})\\\\) is generated by open sets. Every Borel set is Lebesgue measurable, but not conversely: \\\\(\\\\mathcal{L}\\\\) is strictly larger because it contains all subsets of measure-zero sets. This extra completeness is one advantage of Lebesgue measure over the Borel restriction.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Countable Sets Have Measure Zero</div>
                    <div class="env-body">
                        <p>Any countable set \\\\(C = \\\\{c_1, c_2, c_3, \\\\ldots\\\\}\\\\) has \\\\(m(C) = 0\\\\). Cover each \\\\(c_k\\\\) by an interval of length \\\\(\\\\varepsilon/2^k\\\\). The total length is \\\\(\\\\sum_{k=1}^\\\\infty \\\\varepsilon/2^k = \\\\varepsilon\\\\). Since \\\\(\\\\varepsilon > 0\\\\) was arbitrary, \\\\(m^*(C) = 0\\\\). In particular, \\\\(m(\\\\mathbb{Q}) = 0\\\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'interval-covering',
                    title: 'Interval Covering for Outer Measure',
                    description: 'See how open intervals cover a set and how the infimum of total lengths gives the outer measure.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 350, scale: 70, originX: 50, originY: 175 });
                        var coverLevel = 1;
                        var targetSet = 'interval';

                        VizEngine.createButton(controls, 'Cover [0,1]', function() { targetSet = 'interval'; });
                        VizEngine.createButton(controls, 'Cover {1/n}', function() { targetSet = 'points'; });
                        VizEngine.createButton(controls, 'Cover Cantor-like', function() { targetSet = 'cantor'; });
                        var sl = VizEngine.createSlider(controls, 'Precision', 1, 8, 1, 1, function(v) { coverLevel = Math.round(v); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            // Draw number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(40, H / 2);
                            ctx.lineTo(W - 20, H / 2);
                            ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = -0.5; t <= 8; t += 0.5) {
                                var sx = 50 + t * 70;
                                if (sx < 30 || sx > W - 10) continue;
                                ctx.beginPath();
                                ctx.moveTo(sx, H / 2 - 3);
                                ctx.lineTo(sx, H / 2 + 3);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                                if (t === Math.round(t)) {
                                    ctx.fillText(t.toString(), sx, H / 2 + 6);
                                }
                            }

                            var eps = Math.pow(0.5, coverLevel);
                            var totalLength = 0;
                            var intervals = [];

                            if (targetSet === 'interval') {
                                // Cover [0,1] with one slightly larger interval
                                var extra = eps * 0.5;
                                intervals.push([-extra, 1 + extra]);
                                totalLength = 1 + 2 * extra;

                                // Draw target set
                                var sx0 = 50 + 0 * 70, sx1 = 50 + 1 * 70;
                                ctx.fillStyle = viz.colors.blue + '66';
                                ctx.fillRect(sx0, H / 2 - 8, sx1 - sx0, 16);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(sx0, H / 2, 4, 0, Math.PI * 2); ctx.fill();
                                ctx.beginPath(); ctx.arc(sx1, H / 2, 4, 0, Math.PI * 2); ctx.fill();
                            } else if (targetSet === 'points') {
                                // Cover {1/n} with tiny intervals
                                var nPts = Math.min(coverLevel + 4, 15);
                                for (var n = 1; n <= nPts; n++) {
                                    var pt = 1 / n;
                                    var halfW = eps / Math.pow(2, n);
                                    intervals.push([pt - halfW, pt + halfW]);
                                    totalLength += 2 * halfW;
                                    // Draw point
                                    var px = 50 + pt * 70;
                                    ctx.fillStyle = viz.colors.teal;
                                    ctx.beginPath();
                                    ctx.arc(px, H / 2, 3, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            } else {
                                // Cantor-like: removed middle thirds
                                var cantorIntervals = [[0, 1]];
                                var steps = Math.min(coverLevel, 5);
                                for (var s = 0; s < steps; s++) {
                                    var next = [];
                                    for (var ci = 0; ci < cantorIntervals.length; ci++) {
                                        var a = cantorIntervals[ci][0], b = cantorIntervals[ci][1];
                                        var third = (b - a) / 3;
                                        next.push([a, a + third]);
                                        next.push([b - third, b]);
                                    }
                                    cantorIntervals = next;
                                }
                                totalLength = 0;
                                for (var ci = 0; ci < cantorIntervals.length; ci++) {
                                    var a = cantorIntervals[ci][0], b = cantorIntervals[ci][1];
                                    var pad = eps * 0.01;
                                    intervals.push([a - pad, b + pad]);
                                    totalLength += (b - a) + 2 * pad;
                                    // Draw segment
                                    var sxa = 50 + a * 70, sxb = 50 + b * 70;
                                    ctx.fillStyle = viz.colors.purple + '88';
                                    ctx.fillRect(sxa, H / 2 - 4, Math.max(sxb - sxa, 1), 8);
                                }
                            }

                            // Draw covering intervals
                            for (var i = 0; i < intervals.length; i++) {
                                var a = intervals[i][0], b = intervals[i][1];
                                var sxa = 50 + a * 70, sxb = 50 + b * 70;
                                var yOff = 30 + (i % 4) * 18;
                                ctx.fillStyle = viz.colors.orange + '33';
                                ctx.fillRect(sxa, H / 2 - yOff - 8, Math.max(sxb - sxa, 2), 16);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(sxa, H / 2 - yOff - 8, Math.max(sxb - sxa, 2), 16);
                                // Open endpoints
                                ctx.beginPath();
                                ctx.arc(sxa, H / 2 - yOff, 3, 0, Math.PI * 2);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1.5;
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.arc(sxb, H / 2 - yOff, 3, 0, Math.PI * 2);
                                ctx.stroke();
                            }

                            // Info text
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            var label = targetSet === 'interval' ? 'Target: [0, 1]' : targetSet === 'points' ? 'Target: {1/n}' : 'Target: Cantor-like set';
                            ctx.fillText(label, 15, 15);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Total covering length: ' + totalLength.toFixed(4), 15, 35);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('m*(A) = inf over all such covers', 15, 55);

                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex01',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove that any countable set has Lebesgue measure zero.',
                    hint: 'Cover the \\\\(k\\\\)-th point with an interval of length \\\\(\\\\varepsilon / 2^k\\\\) and sum the geometric series.',
                    solution: 'Let \\\\(C = \\\\{c_1, c_2, \\\\ldots\\\\}\\\\). For any \\\\(\\\\varepsilon > 0\\\\), cover \\\\(c_k\\\\) by \\\\((c_k - \\\\varepsilon/2^{k+1}, c_k + \\\\varepsilon/2^{k+1})\\\\). Then \\\\(C \\\\subseteq \\\\bigcup_k I_k\\\\) and \\\\(\\\\sum \\\\ell(I_k) = \\\\sum \\\\varepsilon/2^k = \\\\varepsilon\\\\). Since \\\\(\\\\varepsilon\\\\) is arbitrary, \\\\(m^*(C) = 0\\\\).'
                },
                {
                    id: 'ch03-ex02',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Compute the Lebesgue outer measure of \\\\(A = \\\\{1/n : n \\\\in \\\\mathbb{N}\\\\} \\\\cup \\\\{0\\\\}\\\\).',
                    hint: 'This is a countable set.',
                    solution: 'Since \\\\(A\\\\) is countable, \\\\(m^*(A) = 0\\\\) by the result above. Every countable set can be covered by intervals of arbitrarily small total length.'
                },
                {
                    id: 'ch03-ex03',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove that \\\\(m^*([a,b]) = b - a\\\\) using the Heine-Borel theorem.',
                    hint: 'One direction is trivial. For the other, take any open cover \\\\(\\\\{I_k\\\\}\\\\), extract a finite subcover, and show the total length is at least \\\\(b - a\\\\).',
                    solution: 'Upper bound: \\\\(\\\\{(a - \\\\varepsilon, b + \\\\varepsilon)\\\\}\\\\) covers \\\\([a,b]\\\\) with length \\\\(b - a + 2\\\\varepsilon\\\\), so \\\\(m^* \\\\le b - a\\\\). Lower bound: Let \\\\(\\\\{(a_k, b_k)\\\\}\\\\) be any countable open cover. By Heine-Borel, finitely many suffice: \\\\([a,b] \\\\subseteq \\\\bigcup_{k=1}^N (a_k, b_k)\\\\). Reorder so \\\\(a_1 < a\\\\). Then \\\\(b_1 > a\\\\); if \\\\(b_1 \\\\ge b\\\\), done with \\\\(b_1 - a_1 > b - a\\\\). Otherwise choose \\\\(a_2 < b_1 < b_2\\\\), etc. Telescoping gives \\\\(\\\\sum (b_k - a_k) \\\\ge b - a\\\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Properties of Lebesgue Measure
        // ============================================================
        {
            id: 'ch03-sec02',
            title: 'Properties of Lebesgue Measure',
            content: `

<p class="section-bridge"><em>With Lebesgue measure constructed, we now explore the properties that make it so natural and powerful. Translation invariance, regularity, and the behavior under scaling are the features that distinguish Lebesgue measure among all measures on \\(\\mathbb{R}\\).</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Prove that Lebesgue measure is translation-invariant, establish inner and outer regularity, and show how measure behaves under affine transformations.</p>

                <h2>Properties of Lebesgue Measure</h2>

                <p>Lebesgue measure on \\\\(\\\\mathbb{R}\\\\) enjoys several remarkable properties that make it the natural extension of length. These properties are essential for integration theory.</p>

                <h3>Translation Invariance</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem (Translation Invariance)</div>
                    <div class="env-body">
                        <p>For any Lebesgue measurable set \\\\(E\\\\) and any \\\\(x \\\\in \\\\mathbb{R}\\\\), the translate \\\\(E + x = \\\\{e + x : e \\\\in E\\\\}\\\\) is Lebesgue measurable and</p>
                        <p>\\\\[m(E + x) = m(E).\\\\]</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>If \\\\(\\\\{I_k\\\\}\\\\) covers \\\\(E\\\\), then \\\\(\\\\{I_k + x\\\\}\\\\) covers \\\\(E + x\\\\) with the same total length. So \\\\(m^*(E + x) \\\\le m^*(E)\\\\). By symmetry (translate by \\\\(-x\\\\)), equality holds: \\\\(m^*(E + x) = m^*(E)\\\\). The Carath\u00e9odory condition is preserved under translation, so measurability is inherited.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="translation-invariance"></div>

                <div class="env-block remark">
                    <div class="env-title">Characterization by Translation Invariance</div>
                    <div class="env-body">
                        <p>Lebesgue measure is essentially the <em>unique</em> translation-invariant measure on \\\\(\\\\mathcal{B}(\\\\mathbb{R})\\\\) that assigns measure 1 to \\\\([0,1]\\\\). More precisely, any \\\\(\\\\sigma\\\\)-finite Borel measure that is translation-invariant is a constant multiple of Lebesgue measure. This is sometimes called the <strong>Haar measure</strong> characterization for \\\\((\\\\mathbb{R}, +)\\\\).</p>
                    </div>
                </div>

                <h3>Scaling</h3>

                <div class="env-block proposition">
                    <div class="env-title">Proposition (Scaling Property)</div>
                    <div class="env-body">
                        <p>For any measurable set \\\\(E\\\\) and \\\\(\\\\lambda \\\\neq 0\\\\),</p>
                        <p>\\\\[m(\\\\lambda E) = |\\\\lambda| \\\\, m(E),\\\\]</p>
                        <p>where \\\\(\\\\lambda E = \\\\{\\\\lambda e : e \\\\in E\\\\}\\\\).</p>
                    </div>
                </div>

                <h3>Regularity</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem (Regularity of Lebesgue Measure)</div>
                    <div class="env-body">
                        <p>For any Lebesgue measurable set \\\\(E\\\\):</p>
                        <p>(a) <strong>Outer regularity:</strong> \\\\(m(E) = \\\\inf\\\\{m(U) : E \\\\subseteq U,\\\\; U \\\\text{ open}\\\\}\\\\).</p>
                        <p>(b) <strong>Inner regularity:</strong> \\\\(m(E) = \\\\sup\\\\{m(K) : K \\\\subseteq E,\\\\; K \\\\text{ compact}\\\\}\\\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch of (a)</div>
                    <div class="env-body">
                        <p>By definition of outer measure, for any \\\\(\\\\varepsilon > 0\\\\) there exist open intervals \\\\(I_k\\\\) covering \\\\(E\\\\) with \\\\(\\\\sum \\\\ell(I_k) < m(E) + \\\\varepsilon\\\\). The union \\\\(U = \\\\bigcup I_k\\\\) is open, contains \\\\(E\\\\), and \\\\(m(U) \\\\le \\\\sum \\\\ell(I_k) < m(E) + \\\\varepsilon\\\\).</p>
                    </div>
                </div>

                <p>Regularity is incredibly useful: it says we can approximate any measurable set from outside by open sets and from inside by compact sets. This bridges the gap between topology and measure theory.</p>

                <h3>\\\\(\\\\sigma\\\\)-Finiteness</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (\\\\(\\\\sigma\\\\)-Finite)</div>
                    <div class="env-body">
                        <p>A measure \\\\(\\\\mu\\\\) on \\\\((X, \\\\mathcal{A})\\\\) is <strong>\\\\(\\\\sigma\\\\)-finite</strong> if \\\\(X = \\\\bigcup_{n=1}^\\\\infty E_n\\\\) with \\\\(\\\\mu(E_n) < \\\\infty\\\\) for all \\\\(n\\\\).</p>
                    </div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition</div>
                    <div class="env-body">
                        <p>Lebesgue measure is \\\\(\\\\sigma\\\\)-finite: \\\\(\\\\mathbb{R} = \\\\bigcup_{n=1}^\\\\infty [-n, n]\\\\) and \\\\(m([-n,n]) = 2n < \\\\infty\\\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Why \\\\(\\\\sigma\\\\)-Finiteness Matters</div>
                    <div class="env-body">
                        <p>Many key theorems (Fubini, Radon-Nikodym, uniqueness of measures) require \\\\(\\\\sigma\\\\)-finiteness. It is a mild condition that \\\\(\\\\mathbb{R}\\\\) satisfies naturally, but the counting measure on an uncountable set does not.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'translation-invariance',
                    title: 'Translation Invariance of Lebesgue Measure',
                    description: 'Drag a set along the real line and observe that its measure remains constant.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 300, scale: 60, originX: 350, originY: 150 });
                        var shift = 0;
                        var setType = 'interval';

                        VizEngine.createButton(controls, 'Interval', function() { setType = 'interval'; });
                        VizEngine.createButton(controls, 'Two Intervals', function() { setType = 'two'; });
                        VizEngine.createButton(controls, 'Fat Cantor', function() { setType = 'fatcantor'; });
                        var sl = VizEngine.createSlider(controls, 'Shift x', -3, 3, 0, 0.1, function(v) { shift = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var midY = H / 2;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(20, midY - 40);
                            ctx.lineTo(W - 20, midY - 40);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(20, midY + 40);
                            ctx.lineTo(W - 20, midY + 40);
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('E', 16, midY - 40);
                            ctx.fillText('E + x', 16, midY + 40);

                            // Tick marks
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = -5; t <= 5; t++) {
                                var sx = 350 + t * 60;
                                if (sx < 30 || sx > W - 10) continue;
                                ctx.fillText(t.toString(), sx, midY + 50);
                            }

                            var segments = [];
                            var measure = 0;
                            if (setType === 'interval') {
                                segments = [[0, 1.5]];
                                measure = 1.5;
                            } else if (setType === 'two') {
                                segments = [[-1, -0.3], [0.5, 1.5]];
                                measure = 0.7 + 1.0;
                            } else {
                                // Fat Cantor: [0,1] remove middle 1/4 from each piece
                                segments = [[0, 0.375], [0.625, 1]];
                                measure = 0.75;
                            }

                            // Draw original
                            for (var i = 0; i < segments.length; i++) {
                                var a = segments[i][0], b = segments[i][1];
                                var sxa = 350 + a * 60, sxb = 350 + b * 60;
                                ctx.fillStyle = viz.colors.blue + '66';
                                ctx.fillRect(sxa, midY - 48, sxb - sxa, 16);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(sxa, midY - 48, sxb - sxa, 16);
                            }

                            // Draw translated
                            for (var i = 0; i < segments.length; i++) {
                                var a = segments[i][0] + shift, b = segments[i][1] + shift;
                                var sxa = 350 + a * 60, sxb = 350 + b * 60;
                                ctx.fillStyle = viz.colors.teal + '66';
                                ctx.fillRect(sxa, midY + 32, sxb - sxa, 16);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(sxa, midY + 32, sxb - sxa, 16);
                            }

                            // Info
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('m(E) = ' + measure.toFixed(3), 20, 10);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('m(E + ' + shift.toFixed(1) + ') = ' + measure.toFixed(3), 20, 30);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Translation preserves measure', 20, 52);

                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex04',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove the scaling property: \\\\(m(\\\\lambda E) = |\\\\lambda| \\\\, m(E)\\\\) for \\\\(\\\\lambda \\\\neq 0\\\\).',
                    hint: 'If \\\\(\\\\{I_k\\\\}\\\\) covers \\\\(E\\\\), then \\\\(\\\\{\\\\lambda I_k\\\\}\\\\) covers \\\\(\\\\lambda E\\\\), and \\\\(\\\\ell(\\\\lambda I) = |\\\\lambda| \\\\ell(I)\\\\).',
                    solution: 'For any cover \\\\(E \\\\subseteq \\\\bigcup I_k\\\\), we have \\\\(\\\\lambda E \\\\subseteq \\\\bigcup \\\\lambda I_k\\\\) and \\\\(\\\\sum \\\\ell(\\\\lambda I_k) = |\\\\lambda| \\\\sum \\\\ell(I_k)\\\\). Taking infimum: \\\\(m^*(\\\\lambda E) \\\\le |\\\\lambda| m^*(E)\\\\). Applying this with \\\\(1/\\\\lambda\\\\) to \\\\(\\\\lambda E\\\\): \\\\(m^*(E) \\\\le |1/\\\\lambda| m^*(\\\\lambda E)\\\\), giving equality.'
                },
                {
                    id: 'ch03-ex05',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove that Lebesgue measure is outer regular: for measurable \\\\(E\\\\), \\\\(m(E) = \\\\inf\\\\{m(U) : U \\\\supseteq E, U \\\\text{ open}\\\\}\\\\).',
                    hint: 'Use the definition of outer measure directly \u2014 the union of the covering intervals is an open set.',
                    solution: 'Since \\\\(E \\\\subseteq U\\\\) implies \\\\(m(E) \\\\le m(U)\\\\), we have \\\\(m(E) \\\\le \\\\inf m(U)\\\\). For the reverse, given \\\\(\\\\varepsilon > 0\\\\), choose open intervals \\\\(I_k\\\\) with \\\\(E \\\\subseteq \\\\bigcup I_k\\\\) and \\\\(\\\\sum \\\\ell(I_k) < m^*(E) + \\\\varepsilon\\\\). Then \\\\(U = \\\\bigcup I_k\\\\) is open, \\\\(E \\\\subseteq U\\\\), and \\\\(m(U) \\\\le \\\\sum \\\\ell(I_k) < m(E) + \\\\varepsilon\\\\).'
                },
                {
                    id: 'ch03-ex06',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that the Lebesgue \\\\(\\\\sigma\\\\)-algebra \\\\(\\\\mathcal{L}\\\\) is strictly larger than the Borel \\\\(\\\\sigma\\\\)-algebra \\\\(\\\\mathcal{B}(\\\\mathbb{R})\\\\).',
                    hint: 'The Cantor set has measure zero and has \\\\(2^{\\\\mathfrak{c}}\\\\) subsets, but \\\\(|\\\\mathcal{B}| = \\\\mathfrak{c}\\\\).',
                    solution: 'The Cantor set \\\\(C\\\\) has \\\\(m(C) = 0\\\\) and \\\\(|C| = \\\\mathfrak{c}\\\\). By completeness of Lebesgue measure, every subset of \\\\(C\\\\) is in \\\\(\\\\mathcal{L}\\\\), giving \\\\(|\\\\mathcal{L}| \\\\ge 2^{\\\\mathfrak{c}}\\\\). But \\\\(|\\\\mathcal{B}| = \\\\mathfrak{c}\\\\), so \\\\(\\\\mathcal{L} \\\\supsetneq \\\\mathcal{B}\\\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Lebesgue Measurable Sets
        // ============================================================
        {
            id: 'ch03-sec03',
            title: 'Lebesgue Measurable Sets',
            content: `

<p class="section-bridge"><em>Not every subset of \\(\\mathbb{R}\\) is Lebesgue measurable. Understanding the boundary between measurable and non-measurable sets deepens our appreciation for why the \\(\\sigma\\)-algebra machinery was necessary in the first place.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Characterize Lebesgue measurable sets via approximation by open and closed sets, prove the regularity lemma, and establish the relationship between Borel and Lebesgue measurability.</p>

                <h2>Lebesgue Measurable Sets</h2>

                <p>The Carath\u00e9odory condition, while theoretically elegant, is hard to verify directly. Fortunately, Lebesgue measurability has several equivalent characterizations that are more practical.</p>

                <h3>Characterizations of Measurability</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem (Equivalent Conditions for Measurability)</div>
                    <div class="env-body">
                        <p>For \\\\(E \\\\subseteq \\\\mathbb{R}\\\\), the following are equivalent:</p>
                        <p>(i) \\\\(E \\\\in \\\\mathcal{L}\\\\) (Carath\u00e9odory condition).</p>
                        <p>(ii) For every \\\\(\\\\varepsilon > 0\\\\), there exists an open set \\\\(U \\\\supseteq E\\\\) with \\\\(m^*(U \\\\setminus E) < \\\\varepsilon\\\\).</p>
                        <p>(iii) For every \\\\(\\\\varepsilon > 0\\\\), there exists a closed set \\\\(F \\\\subseteq E\\\\) with \\\\(m^*(E \\\\setminus F) < \\\\varepsilon\\\\).</p>
                        <p>(iv) There exists a \\\\(G_\\\\delta\\\\) set \\\\(G \\\\supseteq E\\\\) with \\\\(m^*(G \\\\setminus E) = 0\\\\).</p>
                        <p>(v) There exists an \\\\(F_\\\\sigma\\\\) set \\\\(F \\\\subseteq E\\\\) with \\\\(m^*(E \\\\setminus F) = 0\\\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="open-closed-approx"></div>

                <div class="env-block definition">
                    <div class="env-title">Definition (\\\\(G_\\\\delta\\\\) and \\\\(F_\\\\sigma\\\\) Sets)</div>
                    <div class="env-body">
                        <p>A <strong>\\\\(G_\\\\delta\\\\) set</strong> is a countable intersection of open sets. An <strong>\\\\(F_\\\\sigma\\\\) set</strong> is a countable union of closed sets.</p>
                        <p>\\\\[G_\\\\delta: \\\\quad G = \\\\bigcap_{n=1}^\\\\infty U_n, \\\\quad U_n \\\\text{ open}\\\\]</p>
                        <p>\\\\[F_\\\\sigma: \\\\quad F = \\\\bigcup_{n=1}^\\\\infty K_n, \\\\quad K_n \\\\text{ closed}\\\\]</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof of (i) \\\\(\\\\Rightarrow\\\\) (iv)</div>
                    <div class="env-body">
                        <p>For each \\\\(n\\\\), by outer regularity, choose an open \\\\(U_n \\\\supseteq E\\\\) with \\\\(m(U_n) < m(E) + 1/n\\\\) (when \\\\(m(E) < \\\\infty\\\\)). Set \\\\(G = \\\\bigcap U_n\\\\). Then \\\\(G\\\\) is \\\\(G_\\\\delta\\\\), \\\\(G \\\\supseteq E\\\\), and \\\\(m(G \\\\setminus E) \\\\le m(U_n \\\\setminus E) < 1/n\\\\) for all \\\\(n\\\\), so \\\\(m(G \\\\setminus E) = 0\\\\). The \\\\(\\\\sigma\\\\)-finite case is handled by decomposing \\\\(E = \\\\bigcup (E \\\\cap [-n,n])\\\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Irrationals as a \\\\(G_\\\\delta\\\\) Set</div>
                    <div class="env-body">
                        <p>The set of irrationals \\\\(\\\\mathbb{R} \\\\setminus \\\\mathbb{Q}\\\\) is a \\\\(G_\\\\delta\\\\) set. Indeed, if \\\\(\\\\mathbb{Q} = \\\\{q_1, q_2, \\\\ldots\\\\}\\\\), then \\\\(\\\\mathbb{Q} = \\\\bigcup_n \\\\{q_n\\\\}\\\\) is \\\\(F_\\\\sigma\\\\), so its complement is \\\\(G_\\\\delta\\\\). The irrationals have full measure on any interval: \\\\(m(\\\\mathbb{R} \\\\setminus \\\\mathbb{Q} \\\\cap [0,1]) = 1\\\\).</p>
                    </div>
                </div>

                <h3>Littlewood's Three Principles</h3>

                <div class="env-block remark">
                    <div class="env-title">Littlewood's First Principle</div>
                    <div class="env-body">
                        <p><em>"Every measurable set is nearly a finite union of intervals."</em></p>
                        <p>More precisely: for every measurable \\\\(E\\\\) with \\\\(m(E) < \\\\infty\\\\) and every \\\\(\\\\varepsilon > 0\\\\), there is a finite union of open intervals \\\\(U = \\\\bigcup_{k=1}^N I_k\\\\) such that \\\\(m(E \\\\triangle U) < \\\\varepsilon\\\\), where \\\\(E \\\\triangle U = (E \\\\setminus U) \\\\cup (U \\\\setminus E)\\\\) is the symmetric difference.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>By outer regularity, choose an open \\\\(V \\\\supseteq E\\\\) with \\\\(m(V \\\\setminus E) < \\\\varepsilon/2\\\\). Write \\\\(V\\\\) as a countable disjoint union of open intervals \\\\(V = \\\\bigsqcup J_k\\\\). Since \\\\(m(V) = \\\\sum m(J_k) < \\\\infty\\\\), choose \\\\(N\\\\) large enough that \\\\(\\\\sum_{k > N} m(J_k) < \\\\varepsilon/2\\\\). Then \\\\(U = \\\\bigcup_{k=1}^N J_k\\\\) satisfies \\\\(m(E \\\\triangle U) < \\\\varepsilon\\\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'open-closed-approx',
                    title: 'Approximation by Open and Closed Sets',
                    description: 'Visualize how a measurable set can be sandwiched between an inner closed set and an outer open set with arbitrarily small gap.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 300, scale: 60, originX: 100, originY: 150 });
                        var eps = 0.5;

                        var sl = VizEngine.createSlider(controls, 'Epsilon', 0.02, 1.0, 0.5, 0.02, function(v) { eps = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            // Target set E = [1, 3] union [4, 5]
                            var setE = [[1, 3], [4, 5]];
                            var measureE = 3;

                            // Number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(40, H / 2);
                            ctx.lineTo(W - 20, H / 2);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 7; t++) {
                                var sx = 100 + t * 60;
                                ctx.fillText(t.toString(), sx, H / 2 + 6);
                            }

                            // Draw outer open set (orange, top row)
                            var yOpen = H / 2 - 50;
                            for (var i = 0; i < setE.length; i++) {
                                var a = setE[i][0] - eps * 0.5;
                                var b = setE[i][1] + eps * 0.5;
                                var sxa = 100 + a * 60, sxb = 100 + b * 60;
                                ctx.fillStyle = viz.colors.orange + '33';
                                ctx.fillRect(sxa, yOpen - 8, sxb - sxa, 16);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(sxa, yOpen - 8, sxb - sxa, 16);
                            }

                            // Draw E itself (blue, middle row)
                            var yE = H / 2;
                            for (var i = 0; i < setE.length; i++) {
                                var a = setE[i][0], b = setE[i][1];
                                var sxa = 100 + a * 60, sxb = 100 + b * 60;
                                ctx.fillStyle = viz.colors.blue + '66';
                                ctx.fillRect(sxa, yE - 8, sxb - sxa, 16);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(sxa, yE - 8, sxb - sxa, 16);
                            }

                            // Draw inner closed set (teal, bottom row)
                            var yClosed = H / 2 + 50;
                            for (var i = 0; i < setE.length; i++) {
                                var a = setE[i][0] + eps * 0.5;
                                var b = setE[i][1] - eps * 0.5;
                                if (b <= a) continue;
                                var sxa = 100 + a * 60, sxb = 100 + b * 60;
                                ctx.fillStyle = viz.colors.teal + '66';
                                ctx.fillRect(sxa, yClosed - 8, sxb - sxa, 16);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(sxa, yClosed - 8, sxb - sxa, 16);
                            }

                            // Labels
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Open U \u2283 E', 15, yOpen);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('E', 15, yE);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Closed F \u2282 E', 15, yClosed);

                            // Measures
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            var mU = measureE + 2 * eps;
                            ctx.fillText('m(E) = ' + measureE.toFixed(2), 15, 10);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('m(U) = ' + mU.toFixed(2) + '  (gap = ' + (mU - measureE).toFixed(2) + ')', 15, 28);
                            var innerMeas = 0;
                            for (var i = 0; i < setE.length; i++) {
                                var len = (setE[i][1] - eps * 0.5) - (setE[i][0] + eps * 0.5);
                                if (len > 0) innerMeas += len;
                            }
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('m(F) = ' + innerMeas.toFixed(2) + '  (gap = ' + (measureE - innerMeas).toFixed(2) + ')', 15, 46);

                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex07',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that condition (ii) implies condition (i) in the characterization of measurability: if for every \\\\(\\\\varepsilon > 0\\\\) there exists open \\\\(U \\\\supseteq E\\\\) with \\\\(m^*(U \\\\setminus E) < \\\\varepsilon\\\\), then \\\\(E\\\\) is Lebesgue measurable.',
                    hint: 'Choose \\\\(U_n\\\\) with \\\\(m^*(U_n \\\\setminus E) < 1/n\\\\). Show \\\\(G = \\\\bigcap U_n\\\\) is measurable (Borel) with \\\\(m^*(G \\\\setminus E) = 0\\\\), then use completeness.',
                    solution: 'For each \\\\(n\\\\), pick open \\\\(U_n \\\\supseteq E\\\\) with \\\\(m^*(U_n \\\\setminus E) < 1/n\\\\). Let \\\\(G = \\\\bigcap U_n\\\\), a \\\\(G_\\\\delta\\\\) set, hence Borel. Then \\\\(E \\\\subseteq G\\\\) and \\\\(G \\\\setminus E \\\\subseteq U_n \\\\setminus E\\\\) for all \\\\(n\\\\), so \\\\(m^*(G \\\\setminus E) < 1/n\\\\) for all \\\\(n\\\\), giving \\\\(m^*(G \\\\setminus E) = 0\\\\). Since \\\\(G\\\\) is measurable and \\\\(G \\\\setminus E\\\\) has outer measure zero, \\\\(E = G \\\\setminus (G \\\\setminus E)\\\\) is measurable by completeness.'
                },
                {
                    id: 'ch03-ex08',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove Littlewood\'s first principle: every measurable set of finite measure is approximately a finite union of intervals.',
                    hint: 'Use outer regularity to find an open set close to \\\\(E\\\\), then write the open set as a countable union of disjoint intervals and truncate.',
                    solution: 'Choose open \\\\(V \\\\supseteq E\\\\) with \\\\(m(V \\\\setminus E) < \\\\varepsilon/2\\\\). Write \\\\(V = \\\\bigsqcup_k J_k\\\\) (disjoint open intervals). Since \\\\(\\\\sum m(J_k) = m(V) < \\\\infty\\\\), pick \\\\(N\\\\) with \\\\(\\\\sum_{k>N} m(J_k) < \\\\varepsilon/2\\\\). Let \\\\(U = \\\\bigcup_{k=1}^N J_k\\\\). Then \\\\(m(E \\\\setminus U) \\\\le m(V \\\\setminus U) = \\\\sum_{k>N} m(J_k) < \\\\varepsilon/2\\\\) and \\\\(m(U \\\\setminus E) \\\\le m(V \\\\setminus E) < \\\\varepsilon/2\\\\). So \\\\(m(E \\\\triangle U) < \\\\varepsilon\\\\).'
                },
                {
                    id: 'ch03-ex09',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Show that the irrationals in \\\\([0,1]\\\\) form a \\\\(G_\\\\delta\\\\) set and compute its Lebesgue measure.',
                    hint: 'Write \\\\(\\\\mathbb{Q} \\\\cap [0,1] = \\\\bigcup_n \\\\{q_n\\\\}\\\\), which is \\\\(F_\\\\sigma\\\\). The complement is \\\\(G_\\\\delta\\\\).',
                    solution: 'Enumerate \\\\(\\\\mathbb{Q} \\\\cap [0,1] = \\\\{q_1, q_2, \\\\ldots\\\\}\\\\). Each singleton \\\\(\\\\{q_n\\\\}\\\\) is closed, so \\\\(\\\\mathbb{Q} \\\\cap [0,1]\\\\) is \\\\(F_\\\\sigma\\\\). Its complement (irrationals in \\\\([0,1]\\\\)) is \\\\(G_\\\\delta\\\\). The measure is \\\\(m([0,1]) - m(\\\\mathbb{Q} \\\\cap [0,1]) = 1 - 0 = 1\\\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Non-measurable Sets
        // ============================================================
        {
            id: 'ch03-sec04',
            title: 'Non-measurable Sets',
            content: `

<p class="section-bridge"><em>Vitali's construction, previewed in Chapter 0, now takes center stage. The axiom of choice produces sets that cannot be assigned a Lebesgue measure consistently. This is not a pathology but a fundamental feature of the theory.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Present the full Vitali construction, prove that non-measurable sets exist, and discuss the role of the axiom of choice.</p>

                <h2>Non-measurable Sets</h2>

                <p>A natural question arises: is every subset of \\\\(\\\\mathbb{R}\\\\) Lebesgue measurable? The answer is <strong>no</strong>, assuming the Axiom of Choice. Vitali's construction (1905) provides the classic example.</p>

                <h3>Vitali's Construction</h3>

                <div class="env-block definition">
                    <div class="env-title">Setup</div>
                    <div class="env-body">
                        <p>Define an equivalence relation on \\\\([0,1)\\\\): \\\\(x \\\\sim y\\\\) if and only if \\\\(x - y \\\\in \\\\mathbb{Q}\\\\). This partitions \\\\([0,1)\\\\) into uncountably many equivalence classes (cosets of \\\\(\\\\mathbb{Q}\\\\) in \\\\(\\\\mathbb{R}\\\\)).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition (Vitali Set)</div>
                    <div class="env-body">
                        <p>Using the <strong>Axiom of Choice</strong>, select exactly one representative from each equivalence class. The resulting set \\\\(V \\\\subseteq [0,1)\\\\) is called a <strong>Vitali set</strong>.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="vitali-set"></div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem (Vitali, 1905)</div>
                    <div class="env-body">
                        <p>The Vitali set \\\\(V\\\\) is not Lebesgue measurable.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Let \\\\(\\\\{r_k\\\\}_{k=1}^\\\\infty\\\\) enumerate \\\\(\\\\mathbb{Q} \\\\cap [-1, 1)\\\\). Define \\\\(V_k = V + r_k \\\\pmod{1}\\\\) (shift modulo 1 to stay in \\\\([0,1)\\\\)). Then:</p>
                        <p>(a) The \\\\(V_k\\\\) are <strong>pairwise disjoint</strong>: if \\\\(v_1 + r_j \\\\equiv v_2 + r_k \\\\pmod{1}\\\\), then \\\\(v_1 - v_2 \\\\in \\\\mathbb{Q}\\\\), so \\\\(v_1 \\\\sim v_2\\\\), hence \\\\(v_1 = v_2\\\\) and \\\\(r_j = r_k\\\\).</p>
                        <p>(b) \\\\(\\\\bigcup_k V_k = [0,1)\\\\): every \\\\(x \\\\in [0,1)\\\\) is equivalent to some \\\\(v \\\\in V\\\\), so \\\\(x \\\\in V + (x - v) \\\\pmod{1}\\\\).</p>
                        <p>If \\\\(V\\\\) were measurable, then each \\\\(V_k\\\\) would be measurable with \\\\(m(V_k) = m(V)\\\\) (translation invariance mod 1). By countable additivity:</p>
                        <p>\\\\[1 = m([0,1)) = \\\\sum_{k=1}^\\\\infty m(V_k) = \\\\sum_{k=1}^\\\\infty m(V).\\\\]</p>
                        <p>If \\\\(m(V) = 0\\\\), the sum is \\\\(0 \\\\neq 1\\\\). If \\\\(m(V) > 0\\\\), the sum is \\\\(\\\\infty \\\\neq 1\\\\). Contradiction.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">The Role of the Axiom of Choice</div>
                    <div class="env-body">
                        <p>The Axiom of Choice is essential here. Without it (in certain models of set theory, like Solovay's model), it is consistent that every subset of \\\\(\\\\mathbb{R}\\\\) is Lebesgue measurable. Thus non-measurable sets are inherently non-constructive: you cannot "write one down."</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Banach-Tarski and Dimension</div>
                    <div class="env-body">
                        <p>In \\\\(\\\\mathbb{R}^3\\\\), the Axiom of Choice leads to even more dramatic paradoxes: the <strong>Banach-Tarski paradox</strong> shows that a ball can be decomposed into finitely many pieces and reassembled (by rotations and translations) into two balls of the same size. This is why we cannot extend Lebesgue measure to all subsets while preserving countable additivity and translation invariance.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'vitali-set',
                    title: 'Vitali Set: Why Non-measurable Sets Exist',
                    description: 'Illustrate the Vitali construction: equivalence classes mod Q, choosing representatives, and the counting argument.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 40, originX: 50, originY: 200 });
                        var numClasses = 8;
                        var showShifts = false;
                        var animPhase = 0;

                        VizEngine.createButton(controls, 'Show shifts', function() { showShifts = !showShifts; });
                        VizEngine.createSlider(controls, 'Classes', 4, 16, 8, 1, function(v) { numClasses = Math.round(v); });

                        // Pseudo-random but deterministic representatives
                        function pseudoRand(seed) {
                            var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
                            return x - Math.floor(x);
                        }

                        function draw(t) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            animPhase = t * 0.001;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Vitali Construction on [0, 1)', 15, 10);

                            // Draw [0,1) interval at top
                            var lineY = 60;
                            var left = 80, right = W - 40;
                            var scale = right - left;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(left, lineY);
                            ctx.lineTo(right, lineY);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('0', left, lineY + 8);
                            ctx.fillText('1', right, lineY + 8);

                            // Generate equivalence classes (colored groups)
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.red, viz.colors.yellow, viz.colors.pink,
                                          viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.red, viz.colors.yellow, viz.colors.pink];

                            // For each "class", pick a representative and show a few members
                            var representatives = [];
                            for (var c = 0; c < numClasses; c++) {
                                var rep = pseudoRand(c * 3 + 7);
                                representatives.push(rep);
                                var col = colors[c % colors.length];

                                // Draw representative on the line
                                var rx = left + rep * scale;
                                ctx.fillStyle = col;
                                ctx.beginPath();
                                ctx.arc(rx, lineY, 5, 0, Math.PI * 2);
                                ctx.fill();

                                // Draw a few class members (rep + q mod 1) below
                                var rationals = [0, 0.25, -0.25, 0.5, -0.5, 0.1, -0.1];
                                var classY = 100 + c * 18;
                                ctx.fillStyle = col + '88';
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('Class ' + (c + 1), 10, classY - 4);

                                for (var q = 0; q < rationals.length; q++) {
                                    var member = (rep + rationals[q]) % 1;
                                    if (member < 0) member += 1;
                                    var mx = left + member * scale;
                                    ctx.beginPath();
                                    ctx.arc(mx, classY, 3, 0, Math.PI * 2);
                                    ctx.fillStyle = q === 0 ? col : col + '55';
                                    ctx.fill();
                                }
                            }

                            // If showing shifts, show V, V+r1, V+r2 ... filling [0,1)
                            if (showShifts) {
                                var shiftY = H - 80;
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('Shifted copies V + r fill [0,1):', 15, shiftY - 25);

                                var shifts = [0, 0.1, -0.1, 0.25, -0.25, 0.5];
                                for (var s = 0; s < shifts.length; s++) {
                                    var sy = shiftY + s * 12;
                                    for (var c = 0; c < numClasses; c++) {
                                        var pt = (representatives[c] + shifts[s]) % 1;
                                        if (pt < 0) pt += 1;
                                        var px = left + pt * scale;
                                        ctx.fillStyle = colors[c % colors.length];
                                        ctx.beginPath();
                                        ctx.arc(px, sy, 2.5, 0, Math.PI * 2);
                                        ctx.fill();
                                    }
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '9px -apple-system,sans-serif';
                                    ctx.textAlign = 'right';
                                    ctx.fillText('r=' + shifts[s].toFixed(2), left - 5, sy + 3);
                                }

                                // Contradiction text
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('If m(V)=0: sum=0\u22601. If m(V)>0: sum=\u221E\u22601. Contradiction!', W / 2, H - 10);
                            }

                            requestAnimationFrame(draw);
                        }
                        requestAnimationFrame(draw);
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex10',
                    type: 'proof',
                    difficulty: 3,
                    question: 'In the Vitali construction, verify that the translated sets \\\\(V_k = (V + r_k) \\\\bmod 1\\\\) are pairwise disjoint.',
                    hint: 'Suppose \\\\(x \\\\in V_j \\\\cap V_k\\\\). Then \\\\(x = v_1 + r_j = v_2 + r_k \\\\pmod{1}\\\\). What does this say about \\\\(v_1\\\\) and \\\\(v_2\\\\)?',
                    solution: 'If \\\\(x \\\\in V_j \\\\cap V_k\\\\), then \\\\(x \\\\equiv v_1 + r_j \\\\equiv v_2 + r_k \\\\pmod{1}\\\\) for some \\\\(v_1, v_2 \\\\in V\\\\). Thus \\\\(v_1 - v_2 = r_k - r_j + n\\\\) for some integer \\\\(n\\\\), which is rational. So \\\\(v_1 \\\\sim v_2\\\\). Since \\\\(V\\\\) contains exactly one representative per class, \\\\(v_1 = v_2\\\\), hence \\\\(r_j = r_k\\\\) and \\\\(j = k\\\\).'
                },
                {
                    id: 'ch03-ex11',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Show that any set of positive Lebesgue measure contains a non-measurable subset.',
                    hint: 'Apply the Vitali construction within the set. Use the Steinhaus theorem: if \\\\(m(E) > 0\\\\), then \\\\(E - E\\\\) contains an interval about 0.',
                    solution: 'Let \\\\(m(E) > 0\\\\). Define the same equivalence relation \\\\(x \\\\sim y \\\\iff x - y \\\\in \\\\mathbb{Q}\\\\). Restrict to \\\\(E\\\\) and choose one representative from each class that intersects \\\\(E\\\\). Call this \\\\(V_E\\\\). The same counting argument shows: if \\\\(V_E\\\\) were measurable, the countable translates \\\\(V_E + r_k\\\\) would cover \\\\(E\\\\) and be disjoint (restricted to a bounded interval), leading to the same \\\\(0 \\\\neq m(E)\\\\) or \\\\(\\\\infty \\\\neq m(E)\\\\) contradiction.'
                },
                {
                    id: 'ch03-ex12',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that \\\\(|\\\\mathcal{L}| = 2^{\\\\mathfrak{c}}\\\\), i.e., the Lebesgue \\\\(\\\\sigma\\\\)-algebra has cardinality \\\\(2^{|\\\\mathbb{R}|}\\\\).',
                    hint: 'The Cantor set has measure zero and cardinality \\\\(\\\\mathfrak{c}\\\\). Every subset of a null set is measurable.',
                    solution: 'The Cantor set \\\\(C\\\\) satisfies \\\\(m(C)=0\\\\) and \\\\(|C|=\\\\mathfrak{c}\\\\). By completeness, every subset of \\\\(C\\\\) is Lebesgue measurable. The number of subsets is \\\\(2^{\\\\mathfrak{c}}\\\\). Since \\\\(\\\\mathcal{L} \\\\subseteq \\\\mathcal{P}(\\\\mathbb{R})\\\\) and \\\\(|\\\\mathcal{P}(\\\\mathbb{R})| = 2^{\\\\mathfrak{c}}\\\\), we get \\\\(|\\\\mathcal{L}| = 2^{\\\\mathfrak{c}}\\\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 5: The Cantor Set & Singular Measures
        // ============================================================
        {
            id: 'ch03-sec05',
            title: 'The Cantor Set & Singular Measures',
            content: `

<p class="section-bridge"><em>The Cantor set reveals that uncountable sets can have measure zero, shattering the intuition that "large" cardinality implies "large" measure. The associated Cantor function (Devil's Staircase) previews the subtle interplay between continuity and measurability.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Construct the Cantor set, prove it is uncountable with measure zero, define the Cantor function, and introduce singular measures as a preview of the decomposition theorems in Chapter 11.</p>

                <h2>The Cantor Set & Singular Measures</h2>

                <p>The <strong>Cantor set</strong> is one of the most remarkable objects in analysis: it is uncountable yet has measure zero, totally disconnected yet perfect, and it gives rise to a singular continuous measure that challenges our intuition about what "continuous" and "zero derivative" can coexist.</p>

                <h3>Construction of the Cantor Set</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (Middle-Thirds Cantor Set)</div>
                    <div class="env-body">
                        <p>Start with \\\\(C_0 = [0,1]\\\\). At each step, remove the open middle third of every remaining interval:</p>
                        <p>\\\\[C_0 = [0,1], \\\\quad C_1 = \\\\left[0, \\\\tfrac{1}{3}\\\\right] \\\\cup \\\\left[\\\\tfrac{2}{3}, 1\\\\right], \\\\quad C_2 = \\\\left[0, \\\\tfrac{1}{9}\\\\right] \\\\cup \\\\left[\\\\tfrac{2}{9}, \\\\tfrac{1}{3}\\\\right] \\\\cup \\\\left[\\\\tfrac{2}{3}, \\\\tfrac{7}{9}\\\\right] \\\\cup \\\\left[\\\\tfrac{8}{9}, 1\\\\right], \\\\quad \\\\ldots\\\\]</p>
                        <p>The <strong>Cantor set</strong> is \\\\(C = \\\\bigcap_{n=0}^\\\\infty C_n\\\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="cantor-set-construction"></div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem (Properties of the Cantor Set)</div>
                    <div class="env-body">
                        <p>(a) \\\\(C\\\\) is <strong>compact</strong> (closed and bounded).</p>
                        <p>(b) \\\\(C\\\\) has <strong>Lebesgue measure zero:</strong> \\\\(m(C) = 0\\\\).</p>
                        <p>(c) \\\\(C\\\\) is <strong>uncountable:</strong> \\\\(|C| = |\\\\mathbb{R}| = \\\\mathfrak{c}\\\\).</p>
                        <p>(d) \\\\(C\\\\) is <strong>perfect:</strong> every point is a limit point (no isolated points).</p>
                        <p>(e) \\\\(C\\\\) is <strong>totally disconnected:</strong> the only connected subsets are single points.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof of (b): \\\\(m(C) = 0\\\\)</div>
                    <div class="env-body">
                        <p>At step \\\\(n\\\\), \\\\(C_n\\\\) consists of \\\\(2^n\\\\) intervals, each of length \\\\(3^{-n}\\\\). So \\\\(m(C_n) = (2/3)^n\\\\). Since \\\\(C \\\\subseteq C_n\\\\) for all \\\\(n\\\\):</p>
                        <p>\\\\[m(C) \\\\le m(C_n) = \\\\left(\\\\frac{2}{3}\\\\right)^n \\\\to 0.\\\\]</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof of (c): \\\\(|C| = \\\\mathfrak{c}\\\\)</div>
                    <div class="env-body">
                        <p>Each \\\\(x \\\\in C\\\\) has a ternary (base-3) expansion using only digits 0 and 2: \\\\(x = \\\\sum_{k=1}^\\\\infty a_k \\\\cdot 3^{-k}\\\\) with \\\\(a_k \\\\in \\\\{0, 2\\\\}\\\\). The map \\\\(x \\\\mapsto (a_1, a_2, \\\\ldots)\\\\) is a bijection from \\\\(C\\\\) to \\\\(\\\\{0, 2\\\\}^\\\\mathbb{N}\\\\), which has the same cardinality as \\\\(\\\\{0,1\\\\}^\\\\mathbb{N} = 2^{\\\\aleph_0} = \\\\mathfrak{c}\\\\).</p>
                    </div>
                </div>

                <h3>The Cantor Function (Devil's Staircase)</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (Cantor Function)</div>
                    <div class="env-body">
                        <p>The <strong>Cantor function</strong> \\\\(\\\\varphi: [0,1] \\\\to [0,1]\\\\) is defined as follows. For \\\\(x \\\\in C\\\\) with ternary expansion \\\\(x = 0.a_1 a_2 a_3\\\\ldots_3\\\\) (digits in \\\\(\\\\{0,2\\\\}\\\\)), set \\\\(b_k = a_k/2\\\\) and define</p>
                        <p>\\\\[\\\\varphi(x) = \\\\sum_{k=1}^\\\\infty b_k \\\\cdot 2^{-k} = 0.b_1 b_2 b_3\\\\ldots_2.\\\\]</p>
                        <p>On each removed interval \\\\((a,b)\\\\) with \\\\(a,b \\\\in C\\\\), set \\\\(\\\\varphi\\\\) to be the constant \\\\(\\\\varphi(a) = \\\\varphi(b)\\\\). Extend to all of \\\\([0,1]\\\\) by continuity.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="cantor-function"></div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem (Properties of the Cantor Function)</div>
                    <div class="env-body">
                        <p>(a) \\\\(\\\\varphi\\\\) is <strong>continuous</strong> and <strong>non-decreasing</strong> on \\\\([0,1]\\\\).</p>
                        <p>(b) \\\\(\\\\varphi(0) = 0\\\\) and \\\\(\\\\varphi(1) = 1\\\\).</p>
                        <p>(c) \\\\(\\\\varphi'(x) = 0\\\\) for Lebesgue-a.e. \\\\(x \\\\in [0,1]\\\\) (since \\\\(\\\\varphi\\\\) is constant on each removed interval, and the removed intervals have total measure 1).</p>
                        <p>(d) \\\\(\\\\varphi\\\\) is <strong>not absolutely continuous</strong> (despite being continuous and a.e. differentiable with derivative 0, it goes from 0 to 1).</p>
                    </div>
                </div>

                <h3>Singular Continuous Measures</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (Singular Measure)</div>
                    <div class="env-body">
                        <p>A Borel measure \\\\(\\\\nu\\\\) on \\\\(\\\\mathbb{R}\\\\) is <strong>singular</strong> with respect to Lebesgue measure \\\\(m\\\\) (written \\\\(\\\\nu \\\\perp m\\\\)) if there exists a measurable set \\\\(S\\\\) with \\\\(m(S) = 0\\\\) and \\\\(\\\\nu(S^c) = 0\\\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Cantor Measure</div>
                    <div class="env-body">
                        <p>Define \\\\(\\\\mu_C\\\\) by \\\\(\\\\mu_C([0, x]) = \\\\varphi(x)\\\\), where \\\\(\\\\varphi\\\\) is the Cantor function. Then \\\\(\\\\mu_C\\\\) is a probability measure supported on the Cantor set \\\\(C\\\\), and \\\\(\\\\mu_C \\\\perp m\\\\) since \\\\(m(C) = 0\\\\) but \\\\(\\\\mu_C(C) = 1\\\\).</p>
                        <p>This measure is <strong>singular continuous</strong>: it is singular w.r.t. Lebesgue measure, yet it has no atoms (no single point has positive mass). It concentrates its entire mass on a set of Lebesgue measure zero, spreading it continuously.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">The Lebesgue Decomposition Preview</div>
                    <div class="env-body">
                        <p>In Chapter 12, we will prove the <strong>Lebesgue Decomposition Theorem</strong>: any \\\\(\\\\sigma\\\\)-finite measure \\\\(\\\\nu\\\\) can be uniquely decomposed as \\\\(\\\\nu = \\\\nu_{ac} + \\\\nu_s\\\\), where \\\\(\\\\nu_{ac} \\\\ll m\\\\) (absolutely continuous) and \\\\(\\\\nu_s \\\\perp m\\\\) (singular). The singular part further splits into discrete (atomic) and singular continuous components. The Cantor measure shows that the singular continuous piece is genuine \u2014 not merely a theoretical curiosity.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Fat Cantor Sets</div>
                    <div class="env-body">
                        <p>If instead of removing the middle third we remove the middle \\\\(1/3^n\\\\) at step \\\\(n\\\\), we get a "fat" Cantor set with positive measure. For instance, the <strong>Smith-Volterra-Cantor set</strong> has measure \\\\(1/2\\\\) while still being nowhere dense. This shows that measure and topological "size" can behave very differently.</p>
                    </div>
                </div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 4</div>
    <div class="env-body">
        <p>We now have a powerful measure on \\(\\mathbb{R}\\). The next question is: which functions can we integrate with respect to it? Chapter 4 introduces measurable functions, the natural class of functions for Lebesgue integration. The key insight is that measurability, defined through preimages of measurable sets, is preserved under limits, making the Lebesgue integral far more flexible than the Riemann integral.</p>
    </div>
</div>

            `,
            visualizations: [
                {
                    id: 'cantor-set-construction',
                    title: 'Cantor Set Construction',
                    description: 'Watch the middle-thirds Cantor set emerge step by step, and see the measure shrink to zero.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 380, scale: 40, originX: 50, originY: 190 });
                        var maxStep = 1;
                        var animating = false;
                        var animStep = 0;

                        VizEngine.createSlider(controls, 'Steps', 0, 8, 1, 1, function(v) { maxStep = Math.round(v); animating = false; });
                        VizEngine.createButton(controls, 'Animate', function() { animating = true; animStep = 0; maxStep = 0; });

                        function getCantorIntervals(n) {
                            var intervals = [[0, 1]];
                            for (var step = 0; step < n; step++) {
                                var next = [];
                                for (var i = 0; i < intervals.length; i++) {
                                    var a = intervals[i][0], b = intervals[i][1];
                                    var third = (b - a) / 3;
                                    next.push([a, a + third]);
                                    next.push([b - third, b]);
                                }
                                intervals = next;
                            }
                            return intervals;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            if (animating) {
                                animStep += 0.02;
                                if (animStep > 1) {
                                    animStep = 0;
                                    maxStep++;
                                    if (maxStep > 8) { maxStep = 8; animating = false; }
                                }
                            }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Cantor Set Construction', 15, 8);

                            var left = 50, right = W - 30;
                            var scale = right - left;
                            var rowH = 32;

                            for (var step = 0; step <= maxStep; step++) {
                                var y = 40 + step * rowH;
                                var intervals = getCantorIntervals(step);
                                var measure = Math.pow(2 / 3, step);

                                // Row label
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('C' + step, left - 8, y + 8);

                                // Draw intervals
                                for (var i = 0; i < intervals.length; i++) {
                                    var a = intervals[i][0], b = intervals[i][1];
                                    var sxa = left + a * scale, sxb = left + b * scale;
                                    var alpha = step === maxStep ? 'cc' : '66';
                                    ctx.fillStyle = viz.colors.blue + alpha;
                                    ctx.fillRect(sxa, y, Math.max(sxb - sxa, 1), 16);
                                    if (sxb - sxa > 2) {
                                        ctx.strokeStyle = viz.colors.blue;
                                        ctx.lineWidth = 1;
                                        ctx.strokeRect(sxa, y, sxb - sxa, 16);
                                    }
                                }

                                // Measure label on right
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('m = (2/3)^' + step + ' = ' + measure.toFixed(4), right + 8, y + 8);
                            }

                            // Bottom info
                            var botY = 40 + (maxStep + 1) * rowH + 10;
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('As n \u2192 \u221E: m(C) = lim (2/3)^n = 0', 15, botY);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('But |C| = |R| (uncountable!)', 15, botY + 18);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Intervals at step ' + maxStep + ': ' + Math.pow(2, maxStep) + ', each of length 1/' + Math.pow(3, maxStep).toFixed(0), 15, botY + 38);

                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                },
                {
                    id: 'cantor-function',
                    title: 'The Cantor Function (Devil\'s Staircase)',
                    description: 'Watch the Cantor function being built: constant on removed intervals, yet continuously climbing from 0 to 1.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 40, originX: 80, originY: 350 });
                        var depth = 6;

                        VizEngine.createSlider(controls, 'Depth', 1, 10, 6, 1, function(v) { depth = Math.round(v); });

                        function cantorFunc(x, maxDepth) {
                            // Compute Cantor function via ternary expansion
                            var result = 0;
                            var power2 = 0.5;
                            for (var d = 0; d < maxDepth; d++) {
                                var digit = Math.floor(x * 3);
                                if (digit >= 3) digit = 2;
                                if (digit === 1) {
                                    result += power2;
                                    return result;
                                }
                                if (digit === 2) {
                                    result += power2;
                                }
                                x = x * 3 - digit;
                                power2 *= 0.5;
                            }
                            return result;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            var plotLeft = 80, plotRight = W - 40;
                            var plotTop = 30, plotBot = H - 40;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBot - plotTop;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotBot);
                            ctx.lineTo(plotRight, plotBot);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotBot);
                            ctx.lineTo(plotLeft, plotTop);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 10; t++) {
                                var v = t / 10;
                                var sx = plotLeft + v * plotW;
                                ctx.fillText(v.toFixed(1), sx, plotBot + 4);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var t = 0; t <= 4; t++) {
                                var v = t / 4;
                                var sy = plotBot - v * plotH;
                                ctx.fillText(v.toFixed(2), plotLeft - 6, sy);
                            }

                            // Draw the function
                            var steps = 2000;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i / steps;
                                var y = cantorFunc(x, depth);
                                var sx = plotLeft + x * plotW;
                                var sy = plotBot - y * plotH;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Highlight flat regions (removed intervals of Cantor set)
                            function drawFlats(a, b, d) {
                                if (d > Math.min(depth, 6)) return;
                                var third = (b - a) / 3;
                                var midA = a + third, midB = b - third;
                                var yVal = cantorFunc(midA, depth);

                                var sx1 = plotLeft + midA * plotW;
                                var sx2 = plotLeft + midB * plotW;
                                var sy = plotBot - yVal * plotH;

                                ctx.strokeStyle = viz.colors.orange + '66';
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(sx1, sy);
                                ctx.lineTo(sx2, sy);
                                ctx.stroke();

                                drawFlats(a, midA, d + 1);
                                drawFlats(midB, b, d + 1);
                            }
                            drawFlats(0, 1, 1);

                            // Info
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Cantor Function (Devil\'s Staircase)', 90, 8);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Continuous, non-decreasing, goes 0 \u2192 1', 90, 26);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Flat on removed intervals (orange) \u2014 derivative = 0 a.e.', 90, 42);

                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch03-ex13',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove that the Cantor set \\\\(C\\\\) is uncountable by establishing a bijection with \\\\(\\\\{0,1\\\\}^{\\\\mathbb{N}}\\\\).',
                    hint: 'Elements of \\\\(C\\\\) have ternary expansions using only digits 0 and 2. Map digit 2 to digit 1.',
                    solution: 'Each \\\\(x \\\\in C\\\\) can be written as \\\\(x = \\\\sum a_k 3^{-k}\\\\) with \\\\(a_k \\\\in \\\\{0,2\\\\}\\\\). The map \\\\(\\\\phi(x) = (a_1/2, a_2/2, \\\\ldots)\\\\) is a bijection \\\\(C \\\\to \\\\{0,1\\\\}^{\\\\mathbb{N}}\\\\). Since \\\\(|\\\\{0,1\\\\}^{\\\\mathbb{N}}| = 2^{\\\\aleph_0} = \\\\mathfrak{c}\\\\), the Cantor set is uncountable with cardinality \\\\(\\\\mathfrak{c}\\\\).'
                },
                {
                    id: 'ch03-ex14',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that the Cantor function \\\\(\\\\varphi\\\\) is continuous on \\\\([0,1]\\\\).',
                    hint: 'Show \\\\(\\\\varphi\\\\) is uniformly continuous. If \\\\(|x-y| < 3^{-n}\\\\), the first \\\\(n\\\\) ternary digits that matter agree, so \\\\(|\\\\varphi(x) - \\\\varphi(y)| \\\\le 2^{-n}\\\\).',
                    solution: 'Given \\\\(\\\\varepsilon > 0\\\\), choose \\\\(n\\\\) with \\\\(2^{-n} < \\\\varepsilon\\\\). Set \\\\(\\\\delta = 3^{-n}\\\\). If \\\\(|x - y| < \\\\delta\\\\), then \\\\(x\\\\) and \\\\(y\\\\) lie in the same or adjacent intervals of \\\\(C_n\\\\). The Cantor function changes by at most \\\\(2^{-n}\\\\) across a single interval of \\\\(C_n\\\\), so \\\\(|\\\\varphi(x) - \\\\varphi(y)| \\\\le 2^{-n} < \\\\varepsilon\\\\). On removed intervals \\\\(\\\\varphi\\\\) is constant, so the bound also holds there. Thus \\\\(\\\\varphi\\\\) is uniformly continuous.'
                },
                {
                    id: 'ch03-ex15',
                    type: 'proof',
                    difficulty: 4,
                    question: 'Construct a fat Cantor set (Smith-Volterra-Cantor set) of measure \\\\(1/2\\\\) and show it is nowhere dense.',
                    hint: 'At step \\\\(n\\\\), remove the middle interval of length \\\\(1/4^n\\\\) from each remaining piece. Compute the total removed length and show no interval is contained in the remaining set.',
                    solution: 'At step \\\\(n\\\\), we have \\\\(2^{n-1}\\\\) intervals. From each, remove a centered open interval of length \\\\(\\\\alpha_n / 2^{n-1}\\\\) where we choose \\\\(\\\\alpha_n\\\\) so \\\\(\\\\sum \\\\alpha_n = 1/2\\\\). For instance, remove length \\\\(1/4\\\\) at step 1, \\\\(1/16\\\\) from each of 2 intervals at step 2, etc. Total removed: \\\\(1/4 + 2 \\\\cdot 1/16 + 4 \\\\cdot 1/64 + \\\\cdots = \\\\sum_{n=0}^\\\\infty 1/4 \\\\cdot (1/2)^n = 1/2\\\\). The remaining set \\\\(F\\\\) has \\\\(m(F) = 1/2\\\\). It is closed (complement is a union of open intervals). It is nowhere dense: each remaining interval at step \\\\(n\\\\) has length \\\\(\\\\to 0\\\\), so \\\\(F\\\\) contains no open interval, meaning \\\\(\\\\text{int}(\\\\overline{F}) = \\\\text{int}(F) = \\\\emptyset\\\\).'
                }
            ]
        }
    ]
});
