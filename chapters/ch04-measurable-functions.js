window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Measurable Functions',
    subtitle: 'The right class of functions for integration: measurability, simple functions, and approximation theorems.',
    sections: [
        // ============================================================
        // SECTION 1: Measurable Functions
        // ============================================================
        {
            id: 'ch04-sec01',
            title: 'Measurable Functions',
            content: `

<div class="env-block intuition">
    <div class="env-title">The Right Functions for the Right Integral</div>
    <div class="env-body">
        <p>Chapters 0 through 3 built the measure: we know <em>which</em> sets can be measured and <em>how much</em> they measure. Now we turn to <em>functions</em>. The Lebesgue integral will be defined for measurable functions, a class far broader than continuous or Riemann-integrable functions. This chapter identifies the correct notion of measurability, proves that the class is closed under all the limit operations we need, and develops the simple-function approximation that will serve as the foundation of the integral.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define measurable functions via preimages of Borel sets, prove equivalent characterizations using super-level sets, and show that continuous functions are always measurable.</p>

<h2>1 &mdash; Measurable Functions</h2>

<h3>1.1 Motivation</h3>

<p>Having built Lebesgue measure in the previous chapters, we now ask: which functions can we integrate? The Riemann integral works with continuous functions but stumbles on limits of functions and characteristic functions of complicated sets. We need a class of functions broad enough to be closed under limits yet structured enough for a coherent integration theory. The answer is <strong>measurable functions</strong>.</p>

<h3>1.2 Definition</h3>

<p>Let \\((X, \\mathcal{M})\\) be a measurable space (a set equipped with a \\(\\sigma\\)-algebra). A function \\(f: X \\to [-\\infty, \\infty]\\) (we allow extended real values) is called <strong>\\(\\mathcal{M}\\)-measurable</strong> if for every Borel set \\(B \\subseteq [-\\infty, \\infty]\\),</p>
\\[f^{-1}(B) = \\{x \\in X : f(x) \\in B\\} \\in \\mathcal{M}.\\]

<p>In the most common setting \\(X = \\mathbb{R}\\) and \\(\\mathcal{M} = \\mathcal{L}\\) (Lebesgue measurable sets), we speak of <strong>Lebesgue measurable functions</strong>. When \\(\\mathcal{M} = \\mathcal{B}(\\mathbb{R})\\) (Borel sets), the function is called <strong>Borel measurable</strong>.</p>

<h3>1.3 Equivalent Characterizations</h3>

<p>Checking preimages of all Borel sets is unwieldy. Fortunately, it suffices to check a much smaller collection.</p>

<div class="theorem">
<strong>Theorem 1.1 (Equivalent Conditions for Measurability).</strong> Let \\(f: X \\to [-\\infty, \\infty]\\). The following are equivalent:
<ol>
<li>\\(f\\) is \\(\\mathcal{M}\\)-measurable.</li>
<li>For every \\(a \\in \\mathbb{R}\\), \\(\\{x : f(x) > a\\} \\in \\mathcal{M}\\).</li>
<li>For every \\(a \\in \\mathbb{R}\\), \\(\\{x : f(x) \\geq a\\} \\in \\mathcal{M}\\).</li>
<li>For every \\(a \\in \\mathbb{R}\\), \\(\\{x : f(x) < a\\} \\in \\mathcal{M}\\).</li>
<li>For every \\(a \\in \\mathbb{R}\\), \\(\\{x : f(x) \\leq a\\} \\in \\mathcal{M}\\).</li>
</ol>
</div>

<div class="proof">
<strong>Proof sketch.</strong> The sets \\((a, \\infty]\\) generate the Borel \\(\\sigma\\)-algebra on \\([-\\infty, \\infty]\\). If preimages of all such sets lie in \\(\\mathcal{M}\\), then since \\(\\mathcal{M}\\) is a \\(\\sigma\\)-algebra, preimages of all Borel sets lie in \\(\\mathcal{M}\\). The equivalence among (2)&ndash;(5) follows from complementation and the identities
\\[\\{f \\geq a\\} = \\bigcap_{n=1}^\\infty \\{f > a - 1/n\\}, \\quad \\{f > a\\} = \\bigcup_{n=1}^\\infty \\{f \\geq a + 1/n\\},\\]
and \\(\\{f < a\\} = \\{f \\geq a\\}^c\\). \\(\\square\\)
</div>

<p>In practice, condition (2) is the most commonly used: to verify measurability, show that the <strong>super-level set</strong> \\(\\{f > a\\}\\) is measurable for every real \\(a\\).</p>

<h3>1.4 Key Examples</h3>

<div class="theorem">
<strong>Proposition 1.2.</strong>
<ol>
<li>Every <strong>continuous</strong> function \\(f: \\mathbb{R} \\to \\mathbb{R}\\) is Borel measurable (hence Lebesgue measurable).</li>
<li>Every <strong>monotone</strong> function on \\(\\mathbb{R}\\) is Borel measurable.</li>
<li>The <strong>characteristic function</strong> \\(\\chi_E\\) of a set \\(E\\) is \\(\\mathcal{M}\\)-measurable if and only if \\(E \\in \\mathcal{M}\\).</li>
</ol>
</div>

<div class="proof">
<strong>Proof.</strong>
(1) If \\(f\\) is continuous, then \\(\\{f > a\\} = f^{-1}((a, \\infty))\\) is open (preimage of open set under continuous map), hence Borel.

(2) If \\(f\\) is non-decreasing, \\(\\{f > a\\}\\) is either empty, all of \\(\\mathbb{R}\\), or a ray \\((c, \\infty)\\) or \\([c, \\infty)\\)&mdash;all Borel sets.

(3) \\(\\chi_E^{-1}((a, \\infty))\\) equals \\(E\\) if \\(a < 1\\) and \\(a \\geq 0\\), equals \\(X\\) if \\(a < 0\\), and equals \\(\\emptyset\\) if \\(a \\geq 1\\). So measurability of \\(\\chi_E\\) is equivalent to \\(E \\in \\mathcal{M}\\). \\(\\square\\)
</div>

<h3>1.5 Level Sets and Preimages</h3>

<p>The <strong>level set</strong> at height \\(c\\) is \\(\\{x : f(x) = c\\} = \\{f \\leq c\\} \\cap \\{f \\geq c\\}\\), an intersection of two measurable sets. More generally, for a measurable function:</p>
<ul>
<li>\\(\\{f = c\\}\\), \\(\\{f \\neq c\\}\\) are measurable for every \\(c\\).</li>
<li>\\(\\{a < f < b\\} = \\{f > a\\} \\cap \\{f < b\\}\\) is measurable for all \\(a < b\\).</li>
<li>\\(\\{f = \\pm\\infty\\}\\) are measurable.</li>
</ul>

<p>Thus, measurable functions give us complete control over the set-theoretic structure of their values.</p>
`,
            visualizations: [
                {
                    id: 'viz-level-sets',
                    title: 'Level Sets & Super-Level Sets',
                    description: 'Drag the horizontal threshold to see how the super-level set {f > a} changes. The highlighted region on the x-axis shows the preimage.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 40, originX: 60, originY: 260 });
                        var threshold = viz.addDraggable('a', 0, 2.5, viz.colors.yellow, 8);
                        threshold._lockX = true;

                        function f(x) {
                            return 2 * Math.sin(0.8 * x) + 0.3 * x + 1;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            threshold.x = 0;
                            var a = threshold.y;

                            // Shade super-level set on x-axis
                            var ctx = viz.ctx;
                            var xMin = -1, xMax = 14;
                            ctx.fillStyle = viz.colors.teal + '33';
                            for (var i = 0; i < 600; i++) {
                                var x = xMin + (xMax - xMin) * i / 600;
                                if (f(x) > a) {
                                    var sx = viz.toScreen(x, 0)[0];
                                    var sy0 = viz.toScreen(0, 0)[1];
                                    ctx.fillRect(sx, sy0 - 8, (xMax - xMin) / 600 * viz.scale + 1, 16);
                                }
                            }

                            // Draw function
                            viz.drawFunction(f, xMin, xMax, viz.colors.blue, 2.5);

                            // Threshold line
                            var syA = viz.toScreen(0, a)[1];
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(0, syA);
                            ctx.lineTo(viz.width, syA);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            viz.drawText('f(x)', 12.5, f(12.5) + 0.5, viz.colors.blue, 13, 'left');
                            viz.screenText('a = ' + a.toFixed(2), viz.width - 80, syA - 12, viz.colors.yellow, 12);
                            viz.screenText('{f > a}', viz.width / 2, viz.toScreen(0, 0)[1] + 20, viz.colors.teal, 12);

                            viz.drawDraggables();
                            requestAnimationFrame(draw);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch04-ex01',
                    question: 'Show that if f and g are measurable functions, then the set {x : f(x) > g(x)} is measurable.',
                    hint: 'Write {f > g} as a countable union involving rationals: {f > g} = union over r in Q of ({f > r} intersect {r > g}).',
                    solution: 'We have {f > g} = union_{r in Q} ({f > r} cap {g < r}). Each set {f > r} and {g < r} is measurable (by measurability of f and g). Their intersection is measurable, and a countable union of measurable sets is measurable. Hence {f > g} is in the sigma-algebra.'
                },
                {
                    id: 'ch04-ex02',
                    question: 'Let f: R -> R be Lebesgue measurable and g: R -> R be continuous. Is g composed with f necessarily Lebesgue measurable? What about f composed with g?',
                    hint: 'For g(f(x)): the preimage of an open set under g is open. For f(g(x)): be careful about Lebesgue vs Borel measurability.',
                    solution: 'g(f(x)) is Lebesgue measurable: {g(f) > a} = f^{-1}(g^{-1}((a,inf))) = f^{-1}(open set). Since open sets are Borel, and f is Lebesgue measurable, this preimage is Lebesgue measurable. For f(g(x)): this is NOT necessarily Lebesgue measurable. The preimage (f circ g)^{-1}(B) = g^{-1}(f^{-1}(B)). Here f^{-1}(B) is Lebesgue measurable but g^{-1}(Lebesgue set) need not be Lebesgue measurable (a continuous image of a Lebesgue set can fail to be Lebesgue measurable). However, if f is Borel measurable, then f circ g is Borel measurable.'
                },
                {
                    id: 'ch04-ex03',
                    question: 'Prove that every Borel measurable function is Lebesgue measurable, but not conversely.',
                    hint: 'Borel sets are a subset of Lebesgue measurable sets. For the converse, consider the characteristic function of a Lebesgue measurable set that is not Borel.',
                    solution: 'If f is Borel measurable, then {f > a} is a Borel set for all a. Since every Borel set is Lebesgue measurable (the Lebesgue sigma-algebra contains the Borel sigma-algebra), f is Lebesgue measurable. For the converse: there exist Lebesgue measurable sets that are not Borel sets (the cardinality of Lebesgue measurable sets is 2^c while Borel sets have cardinality c). The characteristic function of such a set is Lebesgue measurable but not Borel measurable.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Properties of Measurable Functions
        // ============================================================
        {
            id: 'ch04-sec02',
            title: 'Properties of Measurable Functions',
            content: `

<p class="section-bridge"><em>A single measurable function is useful, but analysis requires us to build new functions from old ones, take limits, suprema, and infima. The closure properties we prove here are what make measurable functions the right class for integration.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Show that sums, products, suprema, infima, limits, and compositions of measurable functions are measurable. These closure results are the engine that powers all of Lebesgue integration.</p>

<h2>2 &mdash; Properties of Measurable Functions</h2>

<h3>2.1 Algebraic Operations</h3>

<p>The class of measurable functions is remarkably well-behaved under standard operations.</p>

<div class="theorem">
<strong>Theorem 2.1 (Algebra of Measurable Functions).</strong> Let \\(f, g: X \\to [-\\infty, \\infty]\\) be \\(\\mathcal{M}\\)-measurable and \\(c \\in \\mathbb{R}\\). Then:
<ol>
<li>\\(cf\\) is measurable.</li>
<li>\\(f + g\\) is measurable (where defined).</li>
<li>\\(fg\\) is measurable.</li>
<li>\\(f/g\\) is measurable on \\(\\{g \\neq 0\\}\\).</li>
<li>\\(|f|\\), \\(f^2\\), \\(f^+= \\max(f, 0)\\), \\(f^- = \\max(-f, 0)\\) are measurable.</li>
<li>\\(\\max(f, g)\\) and \\(\\min(f, g)\\) are measurable.</li>
</ol>
</div>

<div class="proof">
<strong>Proof of (2).</strong> We use the characterization via super-level sets and the density of rationals:
\\[\\{f + g > a\\} = \\bigcup_{r \\in \\mathbb{Q}} \\big(\\{f > r\\} \\cap \\{g > a - r\\}\\big).\\]
Each set on the right is a countable intersection of measurable sets, hence measurable. The countable union is then measurable.

<strong>Proof of (3).</strong> Write \\(fg = \\frac{1}{4}[(f + g)^2 - (f - g)^2]\\). Since sums and squares of measurable functions are measurable, the result follows.

<strong>Proof of (5).</strong> \\(\\{|f| > a\\} = \\{f > a\\} \\cup \\{f < -a\\}\\) for \\(a \\geq 0\\). For \\(f^+\\): \\(\\{f^+ > a\\} = \\{f > a\\}\\) for \\(a \\geq 0\\), and \\(\\{f^+ > a\\} = X\\) for \\(a < 0\\).

<strong>Proof of (6).</strong> \\(\\max(f, g) = \\frac{1}{2}(f + g + |f - g|)\\). \\(\\square\\)
</div>

<h3>2.2 Limits of Measurable Functions</h3>

<p>This is the most important property: measurability is preserved under limits. This is where the Lebesgue theory decisively surpasses the Riemann theory.</p>

<div class="theorem">
<strong>Theorem 2.2 (Limits Preserve Measurability).</strong> Let \\(\\{f_n\\}\\) be a sequence of measurable functions. Then the following are all measurable:
<ol>
<li>\\(\\sup_n f_n\\) and \\(\\inf_n f_n\\).</li>
<li>\\(\\limsup_{n \\to \\infty} f_n\\) and \\(\\liminf_{n \\to \\infty} f_n\\).</li>
<li>If \\(f_n \\to f\\) pointwise, then \\(f\\) is measurable.</li>
</ol>
</div>

<div class="proof">
<strong>Proof.</strong>
(1) \\(\\{\\sup_n f_n > a\\} = \\bigcup_{n=1}^\\infty \\{f_n > a\\}\\), which is a countable union of measurable sets.

(2) \\(\\limsup f_n = \\inf_{n \\geq 1} \\sup_{k \\geq n} f_k\\), which is an inf of sups of measurable functions.

(3) If \\(f_n \\to f\\) pointwise, then \\(f = \\limsup f_n = \\liminf f_n\\), both of which are measurable. \\(\\square\\)
</div>

<p>This theorem has profound consequences. Unlike the Riemann integral, where the pointwise limit of Riemann integrable functions may not be Riemann integrable, the Lebesgue measurable functions form a <em>sequentially closed</em> class under pointwise convergence.</p>

<h3>2.3 Composition with Continuous Functions</h3>

<div class="theorem">
<strong>Proposition 2.3.</strong> If \\(f: X \\to \\mathbb{R}\\) is measurable and \\(\\varphi: \\mathbb{R} \\to \\mathbb{R}\\) is continuous, then \\(\\varphi \\circ f\\) is measurable.
</div>

<div class="proof">
<strong>Proof.</strong> For any \\(a \\in \\mathbb{R}\\), \\(\\{\\varphi \\circ f > a\\} = f^{-1}(\\varphi^{-1}((a, \\infty)))\\). Now \\(\\varphi^{-1}((a, \\infty))\\) is open (continuous preimage of open set), hence Borel. Since \\(f\\) is measurable, \\(f^{-1}(\\text{Borel}) \\in \\mathcal{M}\\). \\(\\square\\)
</div>

<p>Common applications: \\(e^f\\), \\(\\sin(f)\\), \\(|f|^p\\) are all measurable whenever \\(f\\) is.</p>

<h3>2.4 A.E. Equivalence</h3>

<p>Two measurable functions \\(f\\) and \\(g\\) are <strong>equal almost everywhere</strong> (written \\(f = g\\) a.e.) if \\(\\mu(\\{f \\neq g\\}) = 0\\). A key fact:</p>

<div class="theorem">
<strong>Proposition 2.4.</strong> If \\(f\\) is measurable and \\(f = g\\) a.e., then \\(g\\) is measurable (assuming the measure space is complete).
</div>

<p>Completeness is essential here&mdash;without it, the set \\(\\{g \\neq f\\}\\) might not contain all necessary null subsets. This is one reason we prefer the Lebesgue \\(\\sigma\\)-algebra (which is complete) over the Borel \\(\\sigma\\)-algebra.</p>
`,
            visualizations: [
                {
                    id: 'viz-sup-inf-sequence',
                    title: 'Supremum and Infimum of Function Sequences',
                    description: 'Watch how sup and inf of a sequence of measurable functions remain measurable. Use the slider to add more functions to the sequence.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 40, originX: 60, originY: 240 });
                        var controls = document.createElement('div');
                        controls.className = 'viz-controls';
                        container.appendChild(controls);

                        var nVal = 3;
                        VizEngine.createSlider(controls, 'n (functions)', 1, 8, 3, 1, function(v) {
                            nVal = Math.round(v);
                        });

                        function fn(x, k) {
                            return Math.sin(x + k * 0.5) * (1 + 0.3 * k) + 0.5 * Math.cos(0.3 * x * k);
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -1, xMax = 12;
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.purple, viz.colors.pink,
                                          viz.colors.green, viz.colors.yellow, viz.colors.red, viz.colors.orange];

                            // Draw individual functions
                            for (var k = 0; k < nVal; k++) {
                                viz.drawFunction(function(x) { return fn(x, k + 1); }, xMin, xMax, colors[k % 8] + '66', 1);
                            }

                            // Draw sup and inf
                            var n = nVal;
                            viz.drawFunction(function(x) {
                                var s = -Infinity;
                                for (var k = 0; k < n; k++) s = Math.max(s, fn(x, k + 1));
                                return s;
                            }, xMin, xMax, viz.colors.yellow, 3);

                            viz.drawFunction(function(x) {
                                var inf = Infinity;
                                for (var k = 0; k < n; k++) inf = Math.min(inf, fn(x, k + 1));
                                return inf;
                            }, xMin, xMax, viz.colors.red, 3);

                            viz.screenText('sup (yellow)', 100, 20, viz.colors.yellow, 12, 'left');
                            viz.screenText('inf (red)', 100, 36, viz.colors.red, 12, 'left');
                            viz.screenText('Individual f_k (faded)', 100, 52, viz.colors.text, 11, 'left');
                        });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch04-ex04',
                    question: 'Prove that if f is measurable, then f^2 is measurable, directly from the definition (without using the product rule).',
                    hint: 'Consider the cases a >= 0 and a < 0 separately for {f^2 > a}.',
                    solution: 'If a < 0, then {f^2 > a} = X, which is measurable. If a >= 0, then {f^2 > a} = {f > sqrt(a)} union {f < -sqrt(a)}. Both sets are measurable since f is measurable, and a union of two measurable sets is measurable.'
                },
                {
                    id: 'ch04-ex05',
                    question: 'Let {f_n} be measurable functions converging pointwise to f. Show that the set where convergence is NOT happening, {x : f_n(x) does not converge}, is measurable.',
                    hint: 'The set of non-convergence is {limsup f_n > liminf f_n}.',
                    solution: 'The set where f_n does not converge is {x : limsup f_n(x) > liminf f_n(x)} = {limsup f_n - liminf f_n > 0}. Since limsup f_n and liminf f_n are both measurable (Theorem 2.2), their difference is measurable, and the super-level set {h > 0} of a measurable function h is measurable.'
                },
                {
                    id: 'ch04-ex06',
                    question: 'Give an example showing that the composition f(g(x)) of a Lebesgue measurable function f with a continuous function g need not be Lebesgue measurable.',
                    hint: 'Consider the Cantor function (which maps [0,1] onto [0,1]) and a non-Borel Lebesgue measurable set.',
                    solution: 'Let g be the Cantor function (continuous, maps [0,1] to [0,1]). The Cantor function maps the Cantor set (measure 0) onto a set of measure 1. By the structure of the Cantor function, we can construct a Lebesgue measurable set A such that g^{-1}(A) is not Lebesgue measurable. Then f = chi_A is Lebesgue measurable but f(g(x)) = chi_{g^{-1}(A)}(x) is not Lebesgue measurable. (More precisely: there exists a non-Borel Lebesgue measurable set A in [0,1]; then the preimage under the Cantor function can fail to be measurable.)'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Simple Functions & Approximation
        // ============================================================
        {
            id: 'ch04-sec03',
            title: 'Simple Functions & Approximation',
            content: `

<p class="section-bridge"><em>The Lebesgue integral will be built by first integrating simple functions (finite linear combinations of characteristic functions) and then approximating general functions by simple ones. The approximation theorem is the bridge from the definition of measurability to the definition of the integral.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define simple functions, prove the simple function approximation theorem (every non-negative measurable function is the pointwise limit of an increasing sequence of simple functions), and see why this makes the integral well-defined.</p>

<h2>3 &mdash; Simple Functions &amp; Approximation</h2>

<h3>3.1 Simple Functions</h3>

<p>A <strong>simple function</strong> is a measurable function that takes only finitely many values. If \\(\\varphi: X \\to \\mathbb{R}\\) takes the distinct values \\(c_1, c_2, \\ldots, c_N\\), we can write</p>
\\[\\varphi = \\sum_{i=1}^{N} c_i \\, \\chi_{E_i},\\]
<p>where \\(E_i = \\{x : \\varphi(x) = c_i\\} = \\varphi^{-1}(\\{c_i\\})\\). The sets \\(E_1, \\ldots, E_N\\) are pairwise disjoint and their union is \\(X\\). This is the <strong>canonical (or standard) representation</strong>.</p>

<div class="theorem">
<strong>Proposition 3.1.</strong> A function \\(\\varphi: X \\to \\mathbb{R}\\) is a simple function if and only if it can be written as \\(\\varphi = \\sum_{i=1}^N a_i \\chi_{A_i}\\) for measurable sets \\(A_i\\) (not necessarily disjoint) and constants \\(a_i\\). In the canonical form, the \\(c_i\\) are distinct and the \\(E_i\\) partition \\(X\\).
</div>

<h3>3.2 Algebra of Simple Functions</h3>

<p>Simple functions form a vector space and are closed under products:</p>
<ul>
<li>If \\(\\varphi\\) and \\(\\psi\\) are simple, so are \\(\\alpha\\varphi + \\beta\\psi\\) and \\(\\varphi\\psi\\).</li>
<li>\\(\\max(\\varphi, \\psi)\\) and \\(\\min(\\varphi, \\psi)\\) are simple.</li>
</ul>

<p>This is because the level sets of combinations are finite Boolean combinations of the original level sets, and there are still finitely many distinct values.</p>

<h3>3.3 The Simple Function Approximation Theorem</h3>

<p>This is one of the most important results in measure theory&mdash;it says that measurable functions can always be built from simple functions.</p>

<div class="theorem">
<strong>Theorem 3.2 (Simple Approximation Theorem).</strong> Let \\(f: X \\to [0, \\infty]\\) be measurable. Then there exists a sequence \\(\\{\\varphi_n\\}\\) of simple functions such that:
<ol>
<li>\\(0 \\leq \\varphi_1 \\leq \\varphi_2 \\leq \\cdots \\leq f\\).</li>
<li>\\(\\varphi_n(x) \\to f(x)\\) for every \\(x \\in X\\).</li>
<li>If \\(f\\) is bounded, the convergence is uniform.</li>
</ol>
For a general measurable \\(f\\) (possibly taking negative values), write \\(f = f^+ - f^-\\) and approximate each part.
</div>

<div class="proof">
<strong>Proof.</strong> For each \\(n \\geq 1\\), partition \\([0, n)\\) into \\(n \\cdot 2^n\\) intervals of length \\(2^{-n}\\):
\\[[0, n) = \\bigcup_{k=0}^{n 2^n - 1} \\big[k 2^{-n}, (k+1) 2^{-n}\\big).\\]
Define
\\[\\varphi_n(x) = \\begin{cases} k 2^{-n} & \\text{if } k 2^{-n} \\leq f(x) < (k+1) 2^{-n}, \\quad k = 0, 1, \\ldots, n2^n - 1, \\\\ n & \\text{if } f(x) \\geq n.\\end{cases}\\]

Each \\(\\varphi_n\\) is simple (finitely many values) and measurable (each level set is an intersection of super- and sub-level sets of \\(f\\)). The sequence is non-decreasing since refinement of the partition only raises the approximation.

For convergence: if \\(f(x) < \\infty\\), for \\(n > f(x)\\) we have \\(0 \\leq f(x) - \\varphi_n(x) < 2^{-n} \\to 0\\). If \\(f(x) = \\infty\\), then \\(\\varphi_n(x) = n \\to \\infty\\).

For uniform convergence when \\(f\\) is bounded by \\(M\\): for \\(n > M\\), \\(\\|f - \\varphi_n\\|_\\infty \\leq 2^{-n}\\). \\(\\square\\)
</div>

<h3>3.4 Consequences</h3>

<p>The approximation theorem is the foundation for the Lebesgue integral. We will first define the integral for simple functions (which is easy: it is a finite sum), and then extend to general nonnegative measurable functions by taking limits. The monotone increasing nature of the approximation ensures everything works cleanly.</p>

<p>Another consequence: any measurable function \\(f\\) can be written as a pointwise limit of functions each taking finitely many values. This is a strikingly effective way to reduce problems about arbitrary measurable functions to problems about simple (finite-valued) functions.</p>
`,
            visualizations: [
                {
                    id: 'viz-simple-approximation',
                    title: 'Simple Function Approximation',
                    description: 'Watch how the simple function approximation from Theorem 3.2 converges to a target function as n increases. Each step refines the partition of the y-axis.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 40, originX: 60, originY: 280 });
                        var controls = document.createElement('div');
                        controls.className = 'viz-controls';
                        container.appendChild(controls);

                        var nVal = 1;
                        VizEngine.createSlider(controls, 'n (refinement)', 1, 6, 1, 1, function(v) {
                            nVal = Math.round(v);
                        });

                        function target(x) {
                            return Math.max(0, 2.5 * Math.exp(-0.15 * (x - 5) * (x - 5)) + 0.8 * Math.sin(x));
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -0.5, xMax = 12;
                            var n = nVal;
                            var steps = 500;
                            var ctx = viz.ctx;

                            // Draw simple function approximation as step function
                            var nIntervals = n * Math.pow(2, n);
                            var dy = 1.0 / Math.pow(2, n);

                            ctx.fillStyle = viz.colors.teal + '44';
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1.5;

                            // For each x, compute phi_n(x)
                            var prevVal = -1;
                            var segStartX = xMin;
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var fx = target(x);
                                var phiVal;
                                if (fx >= n) {
                                    phiVal = n;
                                } else {
                                    phiVal = Math.floor(fx / dy) * dy;
                                }
                                if (phiVal < 0) phiVal = 0;

                                if (i > 0 && (Math.abs(phiVal - prevVal) > 1e-10 || i === steps)) {
                                    // Draw the rectangle for previous segment
                                    if (prevVal > 0.001) {
                                        var sx1 = viz.toScreen(segStartX, 0)[0];
                                        var sx2 = viz.toScreen(x, 0)[0];
                                        var syTop = viz.toScreen(0, prevVal)[1];
                                        var syBot = viz.toScreen(0, 0)[1];
                                        ctx.fillRect(sx1, syTop, sx2 - sx1, syBot - syTop);
                                        ctx.beginPath();
                                        ctx.moveTo(sx1, syTop);
                                        ctx.lineTo(sx2, syTop);
                                        ctx.stroke();
                                    }
                                    segStartX = x;
                                }
                                prevVal = phiVal;
                            }

                            // Draw target function on top
                            viz.drawFunction(target, xMin, xMax, viz.colors.blue, 2.5);

                            // Info text
                            var maxErr = (1.0 / Math.pow(2, n)).toFixed(4);
                            viz.screenText('f(x) (blue)    phi_n (teal)', 130, 18, viz.colors.white, 12, 'left');
                            viz.screenText('n = ' + n + '   intervals: ' + nIntervals + '   max error <= ' + maxErr, 130, 36, viz.colors.text, 11, 'left');
                        });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch04-ex07',
                    question: 'Show that the canonical representation of a simple function is unique.',
                    hint: 'If phi = sum c_i chi_{E_i} = sum d_j chi_{F_j} are two canonical forms, show c_i = d_j when E_i intersect F_j is nonempty.',
                    solution: 'In the canonical representation, the values c_1, ..., c_N are the distinct elements of the range of phi, and E_i = phi^{-1}({c_i}). Since the range is determined by phi, the values are unique. Since E_i = phi^{-1}({c_i}) is determined by phi and c_i, the sets are unique. Thus the canonical representation is unique.'
                },
                {
                    id: 'ch04-ex08',
                    question: 'Construct explicitly the simple function approximations phi_1, phi_2, phi_3 for f(x) = x^2 on [0, 2].',
                    hint: 'For phi_n, partition [0, n) into n * 2^n subintervals. Compute the values and level sets.',
                    solution: 'phi_1: partition [0,1) into [0, 1/2), [1/2, 1). For f(x)=x^2: phi_1(x) = 0 if x^2 in [0,1/2) (i.e. x in [0, 1/sqrt(2))), phi_1(x) = 1/2 if x^2 in [1/2, 1) (i.e. x in [1/sqrt(2), 1)), phi_1(x) = 1 if x^2 >= 1 (i.e. x in [1, 2]). phi_2: partition [0,2) into 8 intervals of length 1/4. phi_2(x) = k/4 when k/4 <= x^2 < (k+1)/4, for k=0,...,7, and phi_2(x)=2 when x^2 >= 2. phi_3: partition [0,3) into 24 intervals of length 1/8. Similar construction with finer resolution. The max error decreases: 1/2, 1/4, 1/8.'
                },
                {
                    id: 'ch04-ex09',
                    question: 'Prove that any measurable function f: X -> R can be written as f = f^+ - f^- where f^+ and f^- are nonnegative measurable functions with f^+ * f^- = 0 everywhere.',
                    hint: 'Define f^+ = max(f, 0) and f^- = max(-f, 0). Show f = f^+ - f^- and that they have disjoint supports.',
                    solution: 'Define f^+(x) = max(f(x), 0) and f^-(x) = max(-f(x), 0). Both are measurable (max of measurable functions). They are nonnegative by construction. For any x: if f(x) >= 0, then f^+(x) = f(x), f^-(x) = 0, so f^+(x) - f^-(x) = f(x) and f^+ * f^- = 0. If f(x) < 0, then f^+(x) = 0, f^-(x) = -f(x) > 0, so f^+(x) - f^-(x) = 0 - (-f(x)) = f(x) and f^+ * f^- = 0. Thus f = f^+ - f^- and f^+ * f^- = 0 everywhere.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Egorov's Theorem
        // ============================================================
        {
            id: 'ch04-sec04',
            title: "Egorov's Theorem",
            content: `

<p class="section-bridge"><em>Pointwise convergence a.e. is the natural mode of convergence for measurable functions, but it can be "wild" at the micro level. Egorov's theorem reveals a surprising regularity: on most of the domain, convergence is actually uniform.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Egorov's theorem: on a finite measure space, pointwise a.e. convergence implies almost-uniform convergence. Explore counterexamples showing why finite measure is needed.</p>

<h2>4 &mdash; Egorov's Theorem</h2>

<h3>4.1 Motivation: Pointwise vs. Uniform Convergence</h3>

<p>Pointwise convergence is natural but can be poorly behaved: the convergence rate may vary wildly from point to point. Uniform convergence is much stronger and more useful (it preserves continuity, interchanges limits with integrals for bounded functions, etc.), but it rarely holds.</p>

<p>Egorov's theorem bridges this gap with a beautiful compromise: on a set of <em>finite measure</em>, pointwise convergence is <em>almost</em> uniform convergence.</p>

<h3>4.2 Statement</h3>

<div class="theorem">
<strong>Theorem 4.1 (Egorov's Theorem).</strong> Let \\((X, \\mathcal{M}, \\mu)\\) be a measure space with \\(\\mu(X) < \\infty\\). Let \\(f_n, f: X \\to \\mathbb{R}\\) be measurable functions such that \\(f_n \\to f\\) pointwise a.e. Then for every \\(\\varepsilon > 0\\), there exists a measurable set \\(A \\subseteq X\\) with \\(\\mu(X \\setminus A) < \\varepsilon\\) such that \\(f_n \\to f\\) <strong>uniformly</strong> on \\(A\\).
</div>

<p>In words: we can remove a set of arbitrarily small measure, and on the rest, convergence is uniform. This is called <strong>almost uniform convergence</strong>.</p>

<h3>4.3 Proof</h3>

<div class="proof">
<strong>Proof.</strong> Without loss of generality, assume \\(f_n \\to f\\) everywhere (modify on a null set).

For each \\(n, k \\in \\mathbb{N}\\), define
\\[E_n^k = \\bigcup_{j=n}^{\\infty} \\left\\{x : |f_j(x) - f(x)| \\geq \\frac{1}{k}\\right\\}.\\]

For fixed \\(k\\), the sets \\(E_n^k\\) decrease as \\(n \\to \\infty\\): \\(E_1^k \\supseteq E_2^k \\supseteq \\cdots\\). Since \\(f_n \\to f\\) everywhere, for each \\(x\\) and each \\(k\\), there exists \\(N\\) such that \\(|f_j(x) - f(x)| < 1/k\\) for all \\(j \\geq N\\), meaning \\(x \\notin E_N^k\\). Therefore
\\[\\bigcap_{n=1}^\\infty E_n^k = \\emptyset.\\]

Since \\(\\mu(X) < \\infty\\) and \\(E_1^k\\) has finite measure, the continuity of measure from above gives
\\[\\mu(E_n^k) \\searrow 0 \\quad \\text{as } n \\to \\infty.\\]

For each \\(k\\), choose \\(n_k\\) such that \\(\\mu(E_{n_k}^k) < \\varepsilon / 2^k\\). Set
\\[A = X \\setminus \\bigcup_{k=1}^\\infty E_{n_k}^k.\\]

Then \\(\\mu(X \\setminus A) \\leq \\sum_{k=1}^\\infty \\mu(E_{n_k}^k) < \\sum_{k=1}^\\infty \\varepsilon/2^k = \\varepsilon\\).

On \\(A\\): for any \\(k\\), \\(A \\cap E_{n_k}^k = \\emptyset\\), so for all \\(x \\in A\\) and \\(j \\geq n_k\\), \\(|f_j(x) - f(x)| < 1/k\\). This is precisely uniform convergence on \\(A\\). \\(\\square\\)
</div>

<h3>4.4 The Role of Finite Measure</h3>

<p>The hypothesis \\(\\mu(X) < \\infty\\) is essential. Without it, Egorov's theorem can fail.</p>

<div class="theorem">
<strong>Counterexample.</strong> On \\((\\mathbb{R}, \\mathcal{L}, m)\\) with Lebesgue measure, let \\(f_n = \\chi_{[n, \\infty)}\\). Then \\(f_n \\to 0\\) pointwise everywhere, but convergence is not almost uniform: for any set \\(A\\) with \\(m(\\mathbb{R} \\setminus A) < \\infty\\), the set \\(A\\) must contain points arbitrarily far to the right, so \\(f_n\\) cannot converge uniformly on \\(A\\).
</div>

<p>The proof breaks down because continuity of measure from above requires \\(\\mu(E_1^k) < \\infty\\), which relies on \\(\\mu(X) < \\infty\\).</p>

<h3>4.5 Consequences</h3>

<p>Egorov's theorem is a key tool in the theory of \\(L^p\\) spaces and in proving the equivalence of various modes of convergence on finite measure spaces. It is also used in the proof of Lusin's theorem (Section 5).</p>
`,
            visualizations: [
                {
                    id: 'viz-egorov-convergence',
                    title: "Egorov's Theorem: Almost Uniform Convergence",
                    description: 'The sequence f_n(x) = x^n on [0,1] converges to 0 for x in [0,1) and to 1 at x=1. Use the slider to increase n and see how convergence is uniform on [0, 1-epsilon] but slow near x=1. The red zone shows the "bad" set of measure < epsilon.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 250, originX: 80, originY: 320 });
                        var controls = document.createElement('div');
                        controls.className = 'viz-controls';
                        container.appendChild(controls);

                        var nVal = 2;
                        var epsVal = 0.1;
                        VizEngine.createSlider(controls, 'n', 1, 50, 2, 1, function(v) { nVal = Math.round(v); });
                        VizEngine.createSlider(controls, 'epsilon', 0.01, 0.3, 0.1, 0.01, function(v) { epsVal = v; });

                        viz.animate(function() {
                            viz.clear();

                            var ctx = viz.ctx;
                            var n = nVal;
                            var eps = epsVal;

                            // Draw axes manually for [0,1] x [0,1]
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            var ox = viz.originX, oy = viz.originY;
                            var sc = viz.scale;

                            // x-axis
                            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + sc, oy); ctx.stroke();
                            // y-axis
                            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy - sc); ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('0', ox, oy + 4);
                            ctx.fillText('1', ox + sc, oy + 4);
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('1', ox - 6, oy - sc);

                            // Shade the "bad set" near x=1
                            var badStart = 1 - eps;
                            var bsx = ox + badStart * sc;
                            ctx.fillStyle = viz.colors.red + '22';
                            ctx.fillRect(bsx, oy - sc, sc * eps, sc);
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(bsx, oy); ctx.lineTo(bsx, oy - sc); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw f_n(x) = x^n
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = i / 300;
                                var y = Math.pow(x, n);
                                var px = ox + x * sc;
                                var py = oy - y * sc;
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw the limit function (0 on [0,1), 1 at x=1)
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            ctx.moveTo(ox, oy);
                            ctx.lineTo(ox + sc - 2, oy);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.arc(ox + sc, oy - sc, 3, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fill();
                            ctx.setLineDash([]);

                            // Compute max error on the "good" set
                            var maxErrGood = Math.pow(badStart, n);
                            viz.screenText('f_n(x) = x^n, n = ' + n, ox + sc / 2, 20, viz.colors.blue, 13);
                            viz.screenText('Good set: [0, ' + badStart.toFixed(2) + '], max |f_n - 0| = ' + maxErrGood.toExponential(2), ox + sc / 2, 40, viz.colors.teal, 11);
                            viz.screenText('Bad set (red): measure = ' + eps.toFixed(2), ox + sc / 2, 56, viz.colors.red, 11);
                        });
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch04-ex10',
                    question: 'Show that the conclusion of Egorov\'s theorem fails for the sequence f_n = chi_{[n, n+1]} on (R, Lebesgue measure).',
                    hint: 'f_n -> 0 pointwise. Show that for any set A with m(R \\ A) < 1, f_n cannot converge uniformly to 0 on A.',
                    solution: 'f_n(x) = chi_{[n,n+1]}(x) -> 0 for all x (since each x is eventually not in [n,n+1]). However, suppose A is measurable with m(R \\ A) < 1. Then for each n, m(A cap [n,n+1]) = 1 - m([n,n+1] \\ A) >= 1 - m(R \\ A) > 0. So A intersects [n,n+1] for all n, meaning sup_{x in A} |f_n(x)| = 1 for all n. Convergence on A is not uniform. This shows Egorov fails without finite total measure.'
                },
                {
                    id: 'ch04-ex11',
                    question: 'Verify Egorov\'s theorem explicitly for f_n(x) = x^n on [0,1] with epsilon = 0.01. Find a suitable set A.',
                    hint: 'f_n -> f where f(x)=0 on [0,1) and f(1)=1. Choose A = [0, 1-delta] for appropriate delta.',
                    solution: 'f_n(x) = x^n converges pointwise to f(x) = 0 for x in [0,1) and f(1) = 1. Take A = [0, 1 - 0.01] = [0, 0.99]. Then m([0,1] \\ A) = 0.01 = epsilon. On A, |f_n(x) - 0| = x^n <= 0.99^n -> 0 uniformly. Indeed, sup_{x in A} |f_n(x)| = 0.99^n, and we need 0.99^n < delta; this happens for all sufficiently large n. The convergence is uniform on A, confirming Egorov.'
                },
                {
                    id: 'ch04-ex12',
                    question: 'Prove that almost uniform convergence implies convergence in measure (on a finite measure space).',
                    hint: 'Given epsilon > 0, find A with mu(X \\ A) < epsilon such that f_n -> f uniformly on A. Use uniform convergence to control mu({|f_n - f| > delta}).',
                    solution: 'Let epsilon > 0 and delta > 0 be given. By almost uniform convergence, there exists A with mu(X \\ A) < epsilon such that f_n -> f uniformly on A. So there exists N such that for n >= N and all x in A, |f_n(x) - f(x)| < delta. Then {|f_n - f| >= delta} is contained in X \\ A, so mu({|f_n - f| >= delta}) <= mu(X \\ A) < epsilon for n >= N. Since epsilon was arbitrary, mu({|f_n - f| >= delta}) -> 0 for each delta > 0. This is convergence in measure.'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Lusin's Theorem
        // ============================================================
        {
            id: 'ch04-sec05',
            title: "Lusin's Theorem",
            content: `

<p class="section-bridge"><em>Lusin's theorem completes Littlewood's three principles, showing that measurable functions are "nearly continuous." Together with Egorov's theorem and regularity of Lebesgue measure, these results paint a coherent picture: measure-theoretic objects are well-approximated by their classical counterparts.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Lusin's theorem, summarize Littlewood's three principles, and reflect on the relationship between measurability and continuity.</p>

<h2>5 &mdash; Lusin's Theorem</h2>

<h3>5.1 Measurable Functions Are "Nearly Continuous"</h3>

<p>Continuous functions are measurable, but the converse is far from true. However, Lusin's remarkable theorem says that measurable functions are, in a precise sense, <em>almost</em> continuous. Just as Egorov's theorem says pointwise convergence is almost uniform, Lusin's theorem says measurability is almost continuity.</p>

<p>This is one of <strong>Littlewood's three principles</strong>:</p>
<blockquote>
"Every measurable function is nearly continuous."
</blockquote>

<h3>5.2 Statement</h3>

<div class="theorem">
<strong>Theorem 5.1 (Lusin's Theorem).</strong> Let \\(f: \\mathbb{R} \\to \\mathbb{R}\\) be a Lebesgue measurable function, and let \\(E\\) be a measurable set with \\(m(E) < \\infty\\). For every \\(\\varepsilon > 0\\), there exists a closed set \\(F \\subseteq E\\) with \\(m(E \\setminus F) < \\varepsilon\\) such that \\(f|_F\\) (the restriction of \\(f\\) to \\(F\\)) is continuous.
</div>

<p>Equivalently: after removing a set of arbitrarily small measure, the function becomes continuous on what remains.</p>

<h3>5.3 Proof Outline</h3>

<div class="proof">
<strong>Proof idea.</strong> The proof proceeds in stages:

<strong>Step 1: Simple functions.</strong> If \\(\\varphi = \\sum c_i \\chi_{E_i}\\) is simple, the sets \\(E_i\\) are measurable. By regularity of Lebesgue measure, approximate each \\(E_i \\cap E\\) from inside by a closed set \\(F_i\\) with \\(m((E_i \\cap E) \\setminus F_i) < \\varepsilon / N\\). The sets \\(F_i\\) can be made disjoint (by slight shrinking). On \\(F = \\bigcup F_i\\), the function \\(\\varphi\\) is continuous (it is constant on each \\(F_i\\), and the \\(F_i\\) are disjoint closed sets at positive distance from each other).

<strong>Step 2: General measurable functions.</strong> By the approximation theorem, choose simple functions \\(\\varphi_n \\to f\\) pointwise. By Egorov's theorem, find \\(A\\) with \\(m(E \\setminus A) < \\varepsilon/2\\) on which \\(\\varphi_n \\to f\\) uniformly. By Step 1, for each \\(\\varphi_n\\), find closed \\(F_n\\) with \\(m(A \\setminus F_n) < \\varepsilon / 2^{n+1}\\) on which \\(\\varphi_n\\) is continuous. Take \\(F = \\bigcap F_n\\). The uniform limit of continuous functions on \\(F\\) is continuous, so \\(f|_F\\) is continuous. \\(\\square\\)
</div>

<h3>5.4 Tietze Extension</h3>

<p>A common strengthening uses the <strong>Tietze Extension Theorem</strong>: the continuous function \\(f|_F\\) from Lusin's theorem extends to a continuous function \\(g: \\mathbb{R} \\to \\mathbb{R}\\) with \\(g = f\\) on \\(F\\) and \\(\\|g\\|_\\infty \\leq \\|f\\|_\\infty\\). So a measurable function agrees with a globally-defined continuous function outside a set of small measure.</p>

<h3>5.5 Littlewood's Three Principles</h3>

<p>Lusin's theorem completes the trifecta of Littlewood's principles, which provide powerful intuition for working in measure theory:</p>

<ol>
<li><strong>Every measurable set is nearly an open set</strong> (regularity of Lebesgue measure).</li>
<li><strong>Every pointwise convergent sequence is nearly uniformly convergent</strong> (Egorov's theorem).</li>
<li><strong>Every measurable function is nearly continuous</strong> (Lusin's theorem).</li>
</ol>

<p>These principles are not merely heuristic&mdash;they are precise theorems with \\(\\varepsilon\\) quantification. Together, they show that measure theory, despite its generality, stays close to the familiar world of open sets, uniform convergence, and continuous functions.</p>

<h3>5.6 The Converse Direction</h3>

<p>Lusin's theorem has a converse: if for every \\(\\varepsilon > 0\\) there is a closed \\(F \\subseteq E\\) with \\(m(E \\setminus F) < \\varepsilon\\) and \\(f|_F\\) continuous, then \\(f\\) is measurable on \\(E\\). This characterizes Lebesgue measurable functions among all functions.</p>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 5</div>
    <div class="env-body">
        <p>We now have the two ingredients for the Lebesgue integral: a measure (from Chapters 1-3) and measurable functions (this chapter). In Chapter 5, we will define the integral itself, building it layer by layer from simple functions to non-negative functions to general integrable functions, and prove the first great convergence theorem: the Monotone Convergence Theorem.</p>
    </div>
</div>

`,
            visualizations: [
                {
                    id: 'viz-lusin-theorem',
                    title: "Lusin's Theorem: Nearly Continuous",
                    description: 'A measurable function (Dirichlet-like) that is 1 on a fat Cantor set and 0 elsewhere. By removing a small set, the restriction becomes continuous. Adjust epsilon to see how the closed set F grows.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 250, originX: 80, originY: 320 });
                        var controls = document.createElement('div');
                        controls.className = 'viz-controls';
                        container.appendChild(controls);

                        var epsVal = 0.3;
                        VizEngine.createSlider(controls, 'epsilon', 0.05, 0.5, 0.3, 0.01, function(v) { epsVal = v; });

                        // Create a function that is piecewise: oscillates but is "nice" on most of [0,1]
                        // We simulate Lusin by showing a discontinuous measurable function
                        // and highlighting a closed set where it's continuous
                        function measFunc(x) {
                            // A function with many discontinuities
                            if (x < 0 || x > 1) return 0;
                            var s = Math.sin(30 * x);
                            // Add jumps at rationals-like points
                            if (Math.abs(x - 0.25) < 0.02) return 1.5;
                            if (Math.abs(x - 0.5) < 0.03) return -0.5;
                            if (Math.abs(x - 0.75) < 0.015) return 1.8;
                            if (Math.abs(x - 0.1) < 0.01) return -1;
                            if (Math.abs(x - 0.9) < 0.02) return 2;
                            if (Math.abs(x - 0.33) < 0.01) return -0.8;
                            if (Math.abs(x - 0.66) < 0.012) return 1.3;
                            return 0.5 * s + 0.3 * Math.cos(5 * x);
                        }

                        // "Bad" intervals that we remove
                        var badIntervals = [
                            [0.08, 0.12], [0.23, 0.27], [0.32, 0.34],
                            [0.47, 0.53], [0.648, 0.672], [0.735, 0.765], [0.88, 0.92]
                        ];

                        viz.animate(function() {
                            viz.clear();

                            var ctx = viz.ctx;
                            var ox = viz.originX, oy = viz.originY, sc = viz.scale;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + sc, oy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox, oy + 50); ctx.lineTo(ox, oy - sc * 0.9); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('0', ox, oy + 4); ctx.fillText('1', ox + sc, oy + 4);

                            // Determine how many bad intervals to remove based on epsilon
                            var numRemove = Math.max(1, Math.round((1 - epsVal / 0.5) * badIntervals.length));
                            numRemove = Math.min(numRemove, badIntervals.length);
                            var removed = badIntervals.slice(0, numRemove);

                            // Shade removed intervals
                            ctx.fillStyle = viz.colors.red + '22';
                            for (var i = 0; i < removed.length; i++) {
                                var lx = ox + removed[i][0] * sc;
                                var w = (removed[i][1] - removed[i][0]) * sc;
                                ctx.fillRect(lx, oy - sc * 0.9, w, sc * 0.9 + 50);
                            }

                            // Draw full function in faded color
                            ctx.strokeStyle = viz.colors.blue + '44';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            var started = false;
                            for (var j = 0; j <= 400; j++) {
                                var x = j / 400;
                                var y = measFunc(x);
                                var px = ox + x * sc;
                                var py = oy - y * sc * 0.35;
                                if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw function on the good set in bright color
                            function inBad(x) {
                                for (var k = 0; k < removed.length; k++) {
                                    if (x >= removed[k][0] && x <= removed[k][1]) return true;
                                }
                                return false;
                            }

                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var drawing = false;
                            for (var j2 = 0; j2 <= 400; j2++) {
                                var x2 = j2 / 400;
                                if (inBad(x2)) { drawing = false; continue; }
                                var y2 = measFunc(x2);
                                var px2 = ox + x2 * sc;
                                var py2 = oy - y2 * sc * 0.35;
                                if (!drawing) { ctx.moveTo(px2, py2); drawing = true; } else ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();

                            // Compute measure of removed
                            var removedMeas = 0;
                            for (var r = 0; r < removed.length; r++) removedMeas += removed[r][1] - removed[r][0];

                            viz.screenText('Full f (faded blue) | f|_F continuous (teal)', ox + sc / 2, 16, viz.colors.white, 12);
                            viz.screenText('Removed measure: ' + removedMeas.toFixed(3) + ' < eps = ' + epsVal.toFixed(2), ox + sc / 2, 34, viz.colors.red, 11);
                            viz.screenText('On the closed set F, f is continuous!', ox + sc / 2, 52, viz.colors.teal, 11);
                        });
                    }
                },
                {
                    id: 'viz-littlewood-principles',
                    title: "Littlewood's Three Principles",
                    description: 'An overview diagram of the three principles: sets are nearly open, convergence is nearly uniform, functions are nearly continuous.',
                    setup: function(container) {
                        var viz = new VizEngine(container, { scale: 40, originX: 300, originY: 200 });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var boxW = 200, boxH = 80, gap = 30;
                            var startX = (W - boxW) / 2;
                            var startY = 30;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText("Littlewood's Three Principles", W / 2, 22);

                            var principles = [
                                { title: 'Principle 1', text: 'Every measurable set', text2: 'is nearly open', color: viz.colors.blue, thm: '(Regularity)' },
                                { title: 'Principle 2', text: 'Every a.e. convergent seq.', text2: 'is nearly uniformly conv.', color: viz.colors.teal, thm: "(Egorov's Thm)" },
                                { title: 'Principle 3', text: 'Every measurable function', text2: 'is nearly continuous', color: viz.colors.orange, thm: "(Lusin's Thm)" }
                            ];

                            for (var i = 0; i < 3; i++) {
                                var p = principles[i];
                                var y = startY + i * (boxH + gap) + 20;

                                // Box
                                ctx.fillStyle = p.color + '15';
                                ctx.strokeStyle = p.color;
                                ctx.lineWidth = 2;
                                var r = 8;
                                ctx.beginPath();
                                ctx.moveTo(startX + r, y);
                                ctx.lineTo(startX + boxW - r, y);
                                ctx.quadraticCurveTo(startX + boxW, y, startX + boxW, y + r);
                                ctx.lineTo(startX + boxW, y + boxH - r);
                                ctx.quadraticCurveTo(startX + boxW, y + boxH, startX + boxW - r, y + boxH);
                                ctx.lineTo(startX + r, y + boxH);
                                ctx.quadraticCurveTo(startX, y + boxH, startX, y + boxH - r);
                                ctx.lineTo(startX, y + r);
                                ctx.quadraticCurveTo(startX, y, startX + r, y);
                                ctx.closePath();
                                ctx.fill();
                                ctx.stroke();

                                // Text
                                ctx.fillStyle = p.color;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(p.title + ' ' + p.thm, startX + boxW / 2, y + 20);

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText(p.text, startX + boxW / 2, y + 42);
                                ctx.fillText(p.text2, startX + boxW / 2, y + 58);
                            }

                            // Connecting arrows
                            ctx.strokeStyle = viz.colors.text + '66';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            for (var j = 0; j < 2; j++) {
                                var y1 = startY + j * (boxH + gap) + 20 + boxH;
                                var y2 = startY + (j + 1) * (boxH + gap) + 20;
                                ctx.beginPath();
                                ctx.moveTo(W / 2, y1);
                                ctx.lineTo(W / 2, y2);
                                ctx.stroke();
                            }
                            ctx.setLineDash([]);
                        }
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch04-ex13',
                    question: 'Let f: [0,1] -> R be Lebesgue measurable. Use Lusin\'s theorem to show that there exist continuous functions g_n: [0,1] -> R such that g_n -> f a.e.',
                    hint: 'Apply Lusin with epsilon = 1/n to get closed sets F_n and continuous restrictions. Extend using Tietze.',
                    solution: 'For each n, apply Lusin to get a closed F_n with m([0,1] \\ F_n) < 1/n and f|_{F_n} continuous. By Tietze, extend f|_{F_n} to a continuous g_n on [0,1]. Let G = limsup F_n. For x in G, x is in F_n for infinitely many n, so g_n(x) = f(x) for infinitely many n. Actually, we need a.e. convergence. Consider F = union_N intersection_{n>=N} F_n. Then m([0,1] \\ F) = 0 by Borel-Cantelli (sum 1/n diverges so this needs care). Instead: let E_n = F_1 cap ... cap F_n. Then m([0,1] \\ E_n) <= sum_{k=1}^n 1/k, which diverges. Better approach: use epsilon_n = 1/2^n. Then m([0,1] \\ F_n) < 1/2^n. Let A = limsup F_n^c. By Borel-Cantelli, m(A) = 0. For x not in A, x is in F_n for all large n, so g_n(x) = f(x) eventually, giving g_n -> f a.e.'
                },
                {
                    id: 'ch04-ex14',
                    question: 'Show that the Dirichlet function f = chi_Q (1 on rationals, 0 on irrationals) satisfies Lusin\'s theorem on [0,1].',
                    hint: 'Q cap [0,1] has measure 0. Remove a neighborhood of Q with small measure.',
                    solution: 'The set Q cap [0,1] has Lebesgue measure 0. Given epsilon > 0, choose an open set U containing Q cap [0,1] with m(U) < epsilon (possible since m(Q cap [0,1]) = 0 and outer regularity). Let F = [0,1] \\ U. Then F is closed, m([0,1] \\ F) = m(U cap [0,1]) < epsilon, and F contains no rationals. On F, f is identically 0, which is continuous. This verifies Lusin\'s theorem for the Dirichlet function.'
                },
                {
                    id: 'ch04-ex15',
                    question: 'Give an example of a function f: [0,1] -> R that is NOT measurable. Explain why Lusin\'s theorem does not apply.',
                    hint: 'Use a Vitali set V (a non-measurable subset of [0,1]).',
                    solution: 'Let V be a Vitali set (a subset of [0,1] that is not Lebesgue measurable, constructed using the axiom of choice by selecting one representative from each equivalence class of R/Q in [0,1]). Define f = chi_V. The set {f > 1/2} = V is not measurable, so f is not measurable. Lusin\'s theorem does not apply because its hypothesis requires f to be measurable. Indeed, for f = chi_V, there is no closed F with m([0,1] \\ F) < 1 and f|_F continuous, because the restriction of chi_V to any set of positive measure will fail to be continuous (both V and V^c are dense in [0,1] in a measure-theoretic sense).'
                }
            ]
        }
    ]
});
