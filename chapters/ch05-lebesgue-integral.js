window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: 'The Lebesgue Integral',
    subtitle: 'A more powerful notion of integration: from simple functions to the great convergence theorems.',
    sections: [
        // ============================================================
        // SECTION 1: Integration of Simple Functions
        // ============================================================
        {
            id: 'ch05-sec01',
            title: 'Integration of Simple Functions',
            content: `
<div class="env-block intuition">
    <div class="env-title">Building the Integral</div>
    <div class="env-body">
        <p>After four chapters of preparation, establishing \\(\\sigma\\)-algebras, measures, and measurable functions, we arrive at the main event: the Lebesgue integral. Unlike the Riemann integral, which partitions the <em>domain</em>, the Lebesgue integral partitions the <em>range</em>, summing up the measures of level sets. This "horizontal slicing" approach makes it naturally compatible with limits and produces a far more powerful theory.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define the integral of simple functions via \\(\\sum a_i \\mu(A_i)\\), prove linearity and monotonicity, and establish the foundation on which all subsequent integration rests.</p>
<h2>Integration of Simple Functions</h2>
<p>Having developed the Lebesgue measure and the theory of measurable functions, we now turn to <strong>integration</strong>. The Lebesgue integral is built in stages: first for simple functions, then for non-negative measurable functions, and finally for general measurable functions. This bottom-up construction is one of the great architectural achievements of modern analysis.</p>

<h3>Simple Functions Revisited</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Simple Function)</div>
    <div class="env-body"><p>Let \\((X, \\mathcal{M}, \\mu)\\) be a measure space. A <strong>simple function</strong> is a measurable function \\(\\varphi: X \\to \\mathbb{R}\\) that takes only finitely many values. Every simple function can be written in <strong>standard (canonical) representation</strong>:</p>
    <p>\\[\\varphi = \\sum_{i=1}^{n} a_i \\chi_{E_i},\\]</p>
    <p>where \\(a_1, \\ldots, a_n\\) are the <em>distinct</em> values of \\(\\varphi\\) and \\(E_i = \\varphi^{-1}(\\{a_i\\})\\) are pairwise disjoint measurable sets with \\(\\bigcup_{i=1}^{n} E_i = X\\).</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body"><p>A simple function can also be written as \\(\\varphi = \\sum_{j=1}^{m} b_j \\chi_{F_j}\\) where the \\(F_j\\) need not be disjoint and the \\(b_j\\) need not be distinct. Such a representation is called a <strong>non-standard representation</strong>. The standard representation is unique; non-standard representations are not.</p></div>
</div>

<h3>The Integral of a Non-negative Simple Function</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Integral of a Non-negative Simple Function)</div>
    <div class="env-body"><p>Let \\(\\varphi = \\sum_{i=1}^{n} a_i \\chi_{E_i}\\) be a non-negative simple function in standard representation. We define the <strong>Lebesgue integral</strong> of \\(\\varphi\\) with respect to \\(\\mu\\) as:</p>
    <p>\\[\\int_X \\varphi \\, d\\mu = \\sum_{i=1}^{n} a_i \\, \\mu(E_i),\\]</p>
    <p>with the convention that \\(0 \\cdot \\infty = 0\\). The integral takes values in \\([0, \\infty]\\).</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Convention: \\(0 \\cdot \\infty = 0\\)</div>
    <div class="env-body"><p>Why \\(0 \\cdot \\infty = 0\\)? If \\(\\varphi = 0 \\cdot \\chi_E\\) where \\(\\mu(E) = \\infty\\), the function is identically zero and its integral should be zero. This convention ensures that \\(\\int_X 0 \\, d\\mu = 0\\) regardless of the measure space.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-simple-integral"></div>

<h3>Well-definedness and Alternative Representations</h3>

<div class="env-block proposition">
    <div class="env-title">Proposition (Representation Independence)</div>
    <div class="env-body"><p>If \\(\\varphi = \\sum_{j=1}^{m} b_j \\chi_{F_j}\\) is any representation of a non-negative simple function \\(\\varphi\\) (where the \\(F_j\\) are measurable but need not be disjoint), then</p>
    <p>\\[\\int_X \\varphi \\, d\\mu = \\sum_{j=1}^{m} b_j \\, \\mu(F_j)\\]</p>
    <p>provided the \\(F_j\\) are pairwise disjoint and cover \\(X\\).</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body"><p>Refine both representations by intersecting. If \\(\\varphi = \\sum a_i \\chi_{E_i} = \\sum b_j \\chi_{F_j}\\) with both in standard form with disjoint sets, consider \\(C_{ij} = E_i \\cap F_j\\). On \\(C_{ij}\\), we have \\(a_i = b_j\\) (if \\(C_{ij} \\neq \\emptyset\\)). Then \\(\\sum a_i \\mu(E_i) = \\sum_{i,j} a_i \\mu(C_{ij}) = \\sum_{i,j} b_j \\mu(C_{ij}) = \\sum b_j \\mu(F_j)\\).</p></div>
</div>

<h3>Fundamental Properties</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem (Properties of the Simple Integral)</div>
    <div class="env-body"><p>Let \\(\\varphi, \\psi\\) be non-negative simple functions and \\(c \\geq 0\\). Then:</p>
    <ol>
        <li><strong>Linearity:</strong> \\(\\int_X (c\\varphi + \\psi) \\, d\\mu = c \\int_X \\varphi \\, d\\mu + \\int_X \\psi \\, d\\mu\\).</li>
        <li><strong>Monotonicity:</strong> If \\(\\varphi \\leq \\psi\\) pointwise, then \\(\\int_X \\varphi \\, d\\mu \\leq \\int_X \\psi \\, d\\mu\\).</li>
        <li><strong>Integration over subsets:</strong> For \\(E \\in \\mathcal{M}\\), \\(\\int_E \\varphi \\, d\\mu := \\int_X \\varphi \\chi_E \\, d\\mu\\).</li>
        <li><strong>Set function property:</strong> The map \\(E \\mapsto \\int_E \\varphi \\, d\\mu\\) is a measure on \\(\\mathcal{M}\\).</li>
    </ol></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Linearity)</div>
    <div class="env-body"><p>Write \\(\\varphi = \\sum a_i \\chi_{E_i}\\) and \\(\\psi = \\sum b_j \\chi_{F_j}\\) in standard form. The sets \\(\\{E_i \\cap F_j\\}\\) form a partition of \\(X\\). On each piece, \\(c\\varphi + \\psi = ca_i + b_j\\). Thus:</p>
    <p>\\[\\int (c\\varphi + \\psi) \\, d\\mu = \\sum_{i,j} (ca_i + b_j)\\mu(E_i \\cap F_j) = c\\sum_i a_i \\sum_j \\mu(E_i \\cap F_j) + \\sum_j b_j \\sum_i \\mu(E_i \\cap F_j).\\]</p>
    <p>Since \\(\\sum_j \\mu(E_i \\cap F_j) = \\mu(E_i)\\) and \\(\\sum_i \\mu(E_i \\cap F_j) = \\mu(F_j)\\), this equals \\(c\\int \\varphi \\, d\\mu + \\int \\psi \\, d\\mu\\).</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example</div>
    <div class="env-body"><p>Let \\(\\varphi = 3\\chi_{[0,1]} + 2\\chi_{(1,4]} + 5\\chi_{(4,7]}\\) on \\((\\mathbb{R}, \\mathcal{L}, m)\\) where \\(m\\) is Lebesgue measure. Then:</p>
    <p>\\[\\int_{\\mathbb{R}} \\varphi \\, dm = 3 \\cdot m([0,1]) + 2 \\cdot m((1,4]) + 5 \\cdot m((4,7]) = 3 \\cdot 1 + 2 \\cdot 3 + 5 \\cdot 3 = 24.\\]</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-simple-properties"></div>`,
            visualizations: [
                {
                    id: 'viz-simple-integral',
                    title: 'Integral of a Simple Function',
                    description: 'A simple function takes finitely many values. Its integral is the sum of value times measure of each level set. Adjust the heights to see how the integral changes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 40, originX: 80, originY: 340});
                        var ctx = viz.ctx;
                        var h1 = 3, h2 = 1, h3 = 4, h4 = 2;

                        VizEngine.createSlider(controls, 'a1', 0, 6, h1, 0.5, function(v) { h1 = v; });
                        VizEngine.createSlider(controls, 'a2', 0, 6, h2, 0.5, function(v) { h2 = v; });
                        VizEngine.createSlider(controls, 'a3', 0, 6, h3, 0.5, function(v) { h3 = v; });
                        VizEngine.createSlider(controls, 'a4', 0, 6, h4, 0.5, function(v) { h4 = v; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var intervals = [
                                {a: 0, b: 2, h: h1, color: viz.colors.blue},
                                {a: 2, b: 3, h: h2, color: viz.colors.teal},
                                {a: 3, b: 5, h: h3, color: viz.colors.orange},
                                {a: 5, b: 7, h: h4, color: viz.colors.purple}
                            ];

                            var total = 0;
                            for (var i = 0; i < intervals.length; i++) {
                                var iv = intervals[i];
                                var w = iv.b - iv.a;
                                total += iv.h * w;

                                // Filled rectangle
                                var s1 = viz.toScreen(iv.a, iv.h);
                                var s2 = viz.toScreen(iv.b, 0);
                                ctx.fillStyle = iv.color + '44';
                                ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                ctx.strokeStyle = iv.color;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);

                                // Height label
                                var mid = viz.toScreen((iv.a + iv.b) / 2, iv.h / 2);
                                ctx.fillStyle = iv.color;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(iv.h.toFixed(1) + ' x ' + w, mid[0], mid[1]);
                            }

                            viz.screenText('Integral = ' + total.toFixed(1), viz.width / 2, 24, viz.colors.white, 16);
                            viz.screenText('phi = sum a_i * chi_{E_i},   integral = sum a_i * mu(E_i)', viz.width / 2, 48, viz.colors.text, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-simple-properties',
                    title: 'Linearity and Monotonicity of the Simple Integral',
                    description: 'Two simple functions phi (blue) and psi (orange). Observe how their sum integral equals the sum of integrals (linearity), and phi <= psi implies integral(phi) <= integral(psi) (monotonicity).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 40, originX: 80, originY: 340});
                        var ctx = viz.ctx;
                        var c = 1.0;

                        VizEngine.createSlider(controls, 'c (scalar)', 0, 3, c, 0.1, function(v) { c = v; });

                        function phi(x) {
                            if (x >= 0 && x < 2) return 2;
                            if (x >= 2 && x < 4) return 1;
                            if (x >= 4 && x < 6) return 3;
                            return 0;
                        }
                        function psi(x) {
                            if (x >= 0 && x < 2) return 1;
                            if (x >= 2 && x < 4) return 3;
                            if (x >= 4 && x < 6) return 2;
                            return 0;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Draw c*phi
                            var intervals = [[0,2],[2,4],[4,6]];
                            var intPhi = 0, intPsi = 0;
                            for (var i = 0; i < intervals.length; i++) {
                                var a = intervals[i][0], b = intervals[i][1];
                                var w = b - a;
                                var hp = c * phi(a + 0.5);
                                var hs = psi(a + 0.5);
                                intPhi += hp * w;
                                intPsi += hs * w;

                                // c*phi rectangles
                                var s1 = viz.toScreen(a, hp);
                                var s2 = viz.toScreen(b, 0);
                                ctx.fillStyle = viz.colors.blue + '33';
                                ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);

                                // psi outlines (dashed)
                                var t1 = viz.toScreen(a, hs);
                                var t2 = viz.toScreen(b, 0);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([5, 3]);
                                ctx.strokeRect(t1[0], t1[1], t2[0] - t1[0], t2[1] - t1[1]);
                                ctx.setLineDash([]);
                            }

                            var total = intPhi + intPsi;
                            viz.screenText('c = ' + c.toFixed(1), 140, 24, viz.colors.white, 14);
                            viz.screenText('integral(c*phi) = ' + intPhi.toFixed(1), viz.width / 2, 24, viz.colors.blue, 14);
                            viz.screenText('integral(psi) = ' + intPsi.toFixed(1), viz.width / 2, 44, viz.colors.orange, 14);
                            viz.screenText('integral(c*phi + psi) = ' + total.toFixed(1) + ' = ' + intPhi.toFixed(1) + ' + ' + intPsi.toFixed(1), viz.width / 2, 68, viz.colors.teal, 14);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch05-ex01',
                    type: 'computation',
                    difficulty: 1,
                    question: 'Compute \\(\\int_{\\mathbb{R}} \\varphi \\, dm\\) where \\(\\varphi = 5\\chi_{[0,2]} + 3\\chi_{(2,5)} + \\chi_{[5,10]}\\) and \\(m\\) is Lebesgue measure.',
                    hint: 'Apply the definition directly: multiply each value by the measure of the corresponding set.',
                    solution: '\\(\\int \\varphi \\, dm = 5 \\cdot m([0,2]) + 3 \\cdot m((2,5)) + 1 \\cdot m([5,10]) = 5 \\cdot 2 + 3 \\cdot 3 + 1 \\cdot 5 = 10 + 9 + 5 = 24\\).'
                },
                {
                    id: 'ch05-ex02',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove that the map \\(E \\mapsto \\int_E \\varphi \\, d\\mu\\) is a measure on \\(\\mathcal{M}\\) for any non-negative simple function \\(\\varphi\\).',
                    hint: 'Write \\(\\varphi = \\sum a_i \\chi_{E_i}\\) in standard form. Then \\(\\int_E \\varphi \\, d\\mu = \\sum a_i \\mu(E \\cap E_i)\\). Use countable additivity of \\(\\mu\\).',
                    solution: 'Let \\(\\nu(E) = \\int_E \\varphi \\, d\\mu = \\sum_{i=1}^n a_i \\mu(E \\cap E_i)\\). Clearly \\(\\nu(\\emptyset) = 0\\). For disjoint \\(\\{F_k\\}_{k=1}^\\infty\\), \\(\\nu(\\bigcup_k F_k) = \\sum_i a_i \\mu((\\bigcup_k F_k) \\cap E_i) = \\sum_i a_i \\sum_k \\mu(F_k \\cap E_i) = \\sum_k \\sum_i a_i \\mu(F_k \\cap E_i) = \\sum_k \\nu(F_k)\\). The interchange of sums is justified since all terms are non-negative.'
                },
                {
                    id: 'ch05-ex03',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Explain why the convention \\(0 \\cdot \\infty = 0\\) is necessary. Give a concrete example where this convention is used.',
                    hint: 'Consider the zero function on a measure space with infinite total measure, or a simple function that is zero on a set of infinite measure.',
                    solution: 'Consider \\(\\varphi = 0\\) on \\((\\mathbb{R}, \\mathcal{L}, m)\\). In standard form, \\(\\varphi = 0 \\cdot \\chi_{\\mathbb{R}}\\). Without the convention, \\(\\int \\varphi \\, dm = 0 \\cdot m(\\mathbb{R}) = 0 \\cdot \\infty\\) would be undefined. The convention \\(0 \\cdot \\infty = 0\\) gives \\(\\int 0 \\, dm = 0\\), which is the only sensible answer since the function is identically zero. Another example: \\(\\varphi = 3\\chi_{[0,1]}\\) in standard form is \\(3\\chi_{[0,1]} + 0 \\cdot \\chi_{\\mathbb{R} \\setminus [0,1]}\\), requiring \\(0 \\cdot \\infty = 0\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Integration of Non-negative Functions
        // ============================================================
        {
            id: 'ch05-sec02',
            title: 'Integration of Non-negative Functions',
            content: `
<p class="section-bridge"><em>Simple functions can only take finitely many values. To integrate a general non-negative measurable function, we approximate it from below by an increasing sequence of simple functions and take the supremum. This definition is clean, canonical, and well-defined thanks to the simple function approximation theorem from Chapter 4.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define \\(\\int f \\, d\\mu\\) for non-negative measurable \\(f\\) as the supremum over simple function integrals, compare with the Riemann approach, and prove basic properties.</p>
<h2>Integration of Non-negative Functions</h2>
<p>With the integral defined for non-negative simple functions, we extend it to <em>all</em> non-negative measurable functions by a supremum construction. This is the conceptual heart of the Lebesgue integral: instead of partitioning the domain (as Riemann does), we approximate from below using simple functions.</p>

<h3>The Definition</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Lebesgue Integral of a Non-negative Function)</div>
    <div class="env-body"><p>Let \\(f: X \\to [0, \\infty]\\) be a measurable function on the measure space \\((X, \\mathcal{M}, \\mu)\\). We define:</p>
    <p>\\[\\int_X f \\, d\\mu = \\sup \\left\\{ \\int_X \\varphi \\, d\\mu \\;:\\; 0 \\leq \\varphi \\leq f, \\; \\varphi \\text{ simple} \\right\\}.\\]</p>
    <p>The integral takes values in \\([0, \\infty]\\).</p></div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition: Horizontal vs. Vertical Slicing</div>
    <div class="env-body"><p>The Riemann integral partitions the <strong>domain</strong> (vertical slicing). The Lebesgue integral partitions the <strong>range</strong> (horizontal slicing). We ask: "for each height \\(t\\), how large is the set \\(\\{x : f(x) > t\\}\\)?" This is what makes the Lebesgue integral more flexible: it can handle functions with wild oscillations, as long as the level sets are measurable.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-horizontal-slicing"></div>

<h3>The Standard Approximation Theorem</h3>

<p>The supremum definition would be hard to work with if we could not produce explicit approximating sequences. The following foundational result guarantees this.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem (Simple Function Approximation)</div>
    <div class="env-body"><p>Let \\(f: X \\to [0, \\infty]\\) be measurable. There exists a sequence \\((\\varphi_n)\\) of non-negative simple functions such that:</p>
    <ol>
        <li>\\(0 \\leq \\varphi_1 \\leq \\varphi_2 \\leq \\cdots \\leq f\\),</li>
        <li>\\(\\varphi_n(x) \\to f(x)\\) for every \\(x \\in X\\).</li>
    </ol>
    <p>If \\(f\\) is bounded, the convergence is uniform.</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Explicit Construction)</div>
    <div class="env-body"><p>For each \\(n \\geq 1\\), define:</p>
    <p>\\[\\varphi_n(x) = \\begin{cases} \\frac{k}{2^n} & \\text{if } \\frac{k}{2^n} \\leq f(x) < \\frac{k+1}{2^n}, \\quad k = 0, 1, \\ldots, n2^n - 1, \\\\ n & \\text{if } f(x) \\geq n. \\end{cases}\\]</p>
    <p>Each \\(\\varphi_n\\) rounds \\(f\\) down to the nearest multiple of \\(1/2^n\\), with a cap at \\(n\\). Properties:</p>
    <ul>
        <li><strong>Monotone:</strong> \\(\\varphi_n \\leq \\varphi_{n+1}\\) since \\(\\varphi_{n+1}\\) uses a finer partition and a higher cap.</li>
        <li><strong>Pointwise convergence:</strong> If \\(f(x) < \\infty\\), then for \\(n > f(x)\\) we have \\(0 \\leq f(x) - \\varphi_n(x) < 1/2^n \\to 0\\). If \\(f(x) = \\infty\\), then \\(\\varphi_n(x) = n \\to \\infty\\).</li>
        <li><strong>Uniform convergence when bounded:</strong> If \\(f \\leq M\\), then for \\(n > M\\), \\(\\|f - \\varphi_n\\|_\\infty \\leq 1/2^n\\).</li>
    </ul></div>
</div>

<div class="viz-placeholder" data-viz="viz-simple-approx"></div>

<h3>Properties of the Integral for Non-negative Functions</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem (Basic Properties)</div>
    <div class="env-body"><p>Let \\(f, g: X \\to [0, \\infty]\\) be measurable and \\(c \\geq 0\\). Then:</p>
    <ol>
        <li><strong>Monotonicity:</strong> \\(f \\leq g\\) a.e. \\(\\Rightarrow\\) \\(\\int f \\, d\\mu \\leq \\int g \\, d\\mu\\).</li>
        <li><strong>Scalar multiplication:</strong> \\(\\int cf \\, d\\mu = c\\int f \\, d\\mu\\).</li>
        <li><strong>Null sets:</strong> If \\(\\mu(E) = 0\\), then \\(\\int_E f \\, d\\mu = 0\\).</li>
        <li><strong>Zero integral:</strong> \\(\\int f \\, d\\mu = 0\\) if and only if \\(f = 0\\) a.e.</li>
    </ol></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (\\(f = 0\\) a.e. \\(\\Leftrightarrow\\) \\(\\int f = 0\\))</div>
    <div class="env-body"><p>(\\(\\Rightarrow\\)) If \\(f = 0\\) a.e., then every simple \\(\\varphi \\leq f\\) satisfies \\(\\varphi = 0\\) a.e., so \\(\\int \\varphi = 0\\), hence \\(\\int f = \\sup 0 = 0\\).</p>
    <p>(\\(\\Leftarrow\\)) Let \\(E_n = \\{f > 1/n\\}\\). Then \\((1/n)\\chi_{E_n} \\leq f\\), so \\((1/n)\\mu(E_n) \\leq \\int f = 0\\), giving \\(\\mu(E_n) = 0\\). Since \\(\\{f > 0\\} = \\bigcup_n E_n\\), we get \\(\\mu(\\{f > 0\\}) = 0\\).</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Markov's Inequality</div>
    <div class="env-body"><p>For non-negative measurable \\(f\\) and \\(\\alpha > 0\\):</p>
    <p>\\[\\mu(\\{f \\geq \\alpha\\}) \\leq \\frac{1}{\\alpha} \\int f \\, d\\mu.\\]</p>
    <p>This follows since \\(\\alpha \\chi_{\\{f \\geq \\alpha\\}} \\leq f\\). Markov's inequality is a fundamental tool throughout probability and analysis.</p></div>
</div>`,
            visualizations: [
                {
                    id: 'viz-horizontal-slicing',
                    title: 'Horizontal Slicing: Riemann vs. Lebesgue',
                    description: 'The Riemann integral slices vertically (partitioning the domain). The Lebesgue integral slices horizontally (partitioning the range). Toggle between views.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 80, originY: 360});
                        var ctx = viz.ctx;
                        var mode = 0; // 0 = Riemann, 1 = Lebesgue
                        var nSlices = 8;

                        VizEngine.createButton(controls, 'Toggle View', function() { mode = 1 - mode; });
                        VizEngine.createSlider(controls, 'Slices', 3, 30, nSlices, 1, function(v) { nSlices = Math.round(v); });

                        function f(x) { return 2 * Math.sin(x) + 0.3 * x + 0.5; }
                        var xMin = 0, xMax = 6;

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            if (mode === 0) {
                                // Riemann: vertical slicing
                                var dx = (xMax - xMin) / nSlices;
                                for (var i = 0; i < nSlices; i++) {
                                    var xl = xMin + i * dx;
                                    var h = f(xl + dx / 2);
                                    if (h < 0) h = 0;
                                    var s1 = viz.toScreen(xl, h);
                                    var s2 = viz.toScreen(xl + dx, 0);
                                    ctx.fillStyle = viz.colors.blue + '44';
                                    ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                    ctx.strokeStyle = viz.colors.blue;
                                    ctx.lineWidth = 1;
                                    ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                }
                                viz.screenText('Riemann: Vertical Slicing (partition the domain)', viz.width / 2, 24, viz.colors.blue, 14);
                            } else {
                                // Lebesgue: horizontal slicing
                                var yMax = 4.5;
                                var dy = yMax / nSlices;
                                for (var j = 0; j < nSlices; j++) {
                                    var yLo = j * dy;
                                    var yHi = (j + 1) * dy;
                                    var yMid = (yLo + yHi) / 2;
                                    var clr = 'hsl(' + (j * 360 / nSlices) + ',70%,55%)';
                                    // Find superlevel set {x: f(x) >= yLo}
                                    var s1 = viz.toScreen(xMin, yHi);
                                    var s2 = viz.toScreen(xMax, yLo);

                                    // Draw horizontal band
                                    ctx.fillStyle = clr + '33';
                                    ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);

                                    // Draw horizontal lines
                                    ctx.strokeStyle = clr;
                                    ctx.lineWidth = 0.5;
                                    var sy = viz.toScreen(0, yLo)[1];
                                    ctx.beginPath(); ctx.moveTo(viz.toScreen(xMin, 0)[0], sy); ctx.lineTo(viz.toScreen(xMax, 0)[0], sy); ctx.stroke();
                                }
                                viz.screenText('Lebesgue: Horizontal Slicing (partition the range)', viz.width / 2, 24, viz.colors.orange, 14);
                            }

                            // Draw the function
                            viz.drawFunction(f, xMin, xMax, viz.colors.white, 2.5);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-simple-approx',
                    title: 'Simple Function Approximation',
                    description: 'Watch the standard approximation sequence converge to f from below. Increase n to see finer and finer step-function approximations.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 80, originY: 360});
                        var ctx = viz.ctx;
                        var nLevel = 2;

                        VizEngine.createSlider(controls, 'n', 1, 8, nLevel, 1, function(v) { nLevel = Math.round(v); });

                        function f(x) {
                            if (x < 0 || x > 5) return 0;
                            return Math.exp(-0.2 * x) * (2 + Math.sin(3 * x));
                        }

                        function phiN(x, n) {
                            var val = f(x);
                            if (val >= n) return n;
                            var k = Math.floor(val * Math.pow(2, n));
                            return k / Math.pow(2, n);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -0.5, xMax = 5.5;
                            var steps = 500;

                            // Shade area under phi_n
                            ctx.beginPath();
                            var startSc = viz.toScreen(0, 0);
                            ctx.moveTo(startSc[0], startSc[1]);
                            for (var i = 0; i <= steps; i++) {
                                var x = 0 + 5 * i / steps;
                                var y = phiN(x, nLevel);
                                var sc = viz.toScreen(x, y);
                                ctx.lineTo(sc[0], sc[1]);
                            }
                            var endSc = viz.toScreen(5, 0);
                            ctx.lineTo(endSc[0], endSc[1]);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.teal + '33';
                            ctx.fill();

                            // Draw phi_n as step function
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var prevY = phiN(0, nLevel);
                            var prevSc = viz.toScreen(0, prevY);
                            ctx.moveTo(prevSc[0], prevSc[1]);
                            for (var i = 1; i <= steps; i++) {
                                var x = 0 + 5 * i / steps;
                                var y = phiN(x, nLevel);
                                if (Math.abs(y - prevY) > 1e-10) {
                                    var sc1 = viz.toScreen(x, prevY);
                                    ctx.lineTo(sc1[0], sc1[1]);
                                    var sc2 = viz.toScreen(x, y);
                                    ctx.lineTo(sc2[0], sc2[1]);
                                    prevY = y;
                                } else {
                                    var sc = viz.toScreen(x, y);
                                    ctx.lineTo(sc[0], sc[1]);
                                }
                            }
                            ctx.stroke();

                            // Draw f
                            viz.drawFunction(f, xMin, xMax, viz.colors.white, 2.5);

                            // Compute integrals
                            var intF = 0, intPhi = 0;
                            var dx = 5 / 1000;
                            for (var i = 0; i < 1000; i++) {
                                var x = dx * (i + 0.5);
                                intF += f(x) * dx;
                                intPhi += phiN(x, nLevel) * dx;
                            }

                            viz.screenText('n = ' + nLevel + '    Step size = 1/' + Math.pow(2, nLevel), viz.width / 2, 24, viz.colors.white, 14);
                            viz.screenText('integral(phi_n) = ' + intPhi.toFixed(3) + '    integral(f) ~ ' + intF.toFixed(3), viz.width / 2, 48, viz.colors.teal, 13);
                            viz.screenText('Error: ' + (intF - intPhi).toFixed(4), viz.width / 2, 68, viz.colors.orange, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch05-ex04',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Write down the explicit simple function \\(\\varphi_2\\) from the standard approximation for \\(f(x) = x^2\\) on \\([0, 2]\\). How many distinct values does \\(\\varphi_2\\) take?',
                    hint: 'With \\(n = 2\\), the step size is \\(1/4\\), and the cap is at \\(2\\). Round \\(x^2\\) down to the nearest \\(1/4\\) for \\(x^2 < 2\\), and set \\(\\varphi_2 = 2\\) for \\(x^2 \\geq 2\\).',
                    solution: 'For \\(n=2\\), \\(\\varphi_2(x) = k/4\\) if \\(k/4 \\leq x^2 < (k+1)/4\\) for \\(k = 0, 1, \\ldots, 7\\), and \\(\\varphi_2(x) = 2\\) if \\(x^2 \\geq 2\\). The values are \\(0, 1/4, 1/2, 3/4, 1, 5/4, 3/2, 7/4, 2\\), giving 9 distinct values. For example: \\(\\varphi_2(0.6) = 0\\) (since \\(0.36 < 0.5\\)), \\(\\varphi_2(1) = 1\\) (since \\(1 = 4/4\\)), \\(\\varphi_2(1.5) = 2\\) (since \\(2.25 \\geq 2\\)).'
                },
                {
                    id: 'ch05-ex05',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove Markov\'s inequality: for non-negative measurable \\(f\\) and \\(\\alpha > 0\\), \\(\\mu(\\{f \\geq \\alpha\\}) \\leq \\frac{1}{\\alpha}\\int f \\, d\\mu\\).',
                    hint: 'The simple function \\(\\alpha \\chi_{\\{f \\geq \\alpha\\}}\\) is dominated by \\(f\\).',
                    solution: 'Let \\(E = \\{f \\geq \\alpha\\}\\). Since \\(f \\geq \\alpha\\) on \\(E\\) and \\(f \\geq 0\\) everywhere, \\(f \\geq \\alpha \\chi_E\\). By monotonicity of the integral, \\(\\int f \\, d\\mu \\geq \\int \\alpha \\chi_E \\, d\\mu = \\alpha \\mu(E)\\). Dividing by \\(\\alpha > 0\\) gives \\(\\mu(E) \\leq \\frac{1}{\\alpha}\\int f \\, d\\mu\\).'
                },
                {
                    id: 'ch05-ex06',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove that if \\(f: X \\to [0, \\infty]\\) is measurable and \\(\\int_X f \\, d\\mu < \\infty\\), then \\(\\{f = \\infty\\}\\) has measure zero.',
                    hint: 'Use Markov\'s inequality with \\(\\alpha = n\\) and let \\(n \\to \\infty\\).',
                    solution: 'For each \\(n \\geq 1\\), \\(\\{f = \\infty\\} \\subseteq \\{f \\geq n\\}\\), so by Markov\'s inequality, \\(\\mu(\\{f = \\infty\\}) \\leq \\mu(\\{f \\geq n\\}) \\leq \\frac{1}{n}\\int f \\, d\\mu\\). Since \\(\\int f < \\infty\\), letting \\(n \\to \\infty\\) gives \\(\\mu(\\{f = \\infty\\}) = 0\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: The Monotone Convergence Theorem
        // ============================================================
        {
            id: 'ch05-sec03',
            title: 'The Monotone Convergence Theorem',
            content: `
<p class="section-bridge"><em>The Monotone Convergence Theorem (MCT) is the first of three great convergence theorems. It says that for increasing sequences of non-negative functions, the limit of the integrals equals the integral of the limit. This interchange of limit and integral is the fundamental reason the Lebesgue integral outperforms the Riemann integral.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the MCT, derive the corollary on interchanging sums and integrals, and see the first applications.</p>
<h2>The Monotone Convergence Theorem</h2>
<p>The Monotone Convergence Theorem (MCT) is the <strong>first of the three great convergence theorems</strong> of Lebesgue integration (alongside Fatou's Lemma and the Dominated Convergence Theorem). It tells us that for monotone increasing sequences of non-negative functions, the integral of the limit equals the limit of the integrals.</p>

<h3>Statement</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem (Monotone Convergence Theorem — MCT)</div>
    <div class="env-body"><p>Let \\((f_n)\\) be a sequence of measurable functions \\(f_n: X \\to [0, \\infty]\\) such that:</p>
    <ol>
        <li>\\(0 \\leq f_1 \\leq f_2 \\leq \\cdots\\) (monotone increasing),</li>
        <li>\\(f_n \\to f\\) pointwise, where \\(f(x) = \\lim_{n \\to \\infty} f_n(x)\\).</li>
    </ol>
    <p>Then:</p>
    <p>\\[\\int_X f \\, d\\mu = \\lim_{n \\to \\infty} \\int_X f_n \\, d\\mu.\\]</p></div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body"><p>The MCT says: <em>monotone limits commute with integration</em>. This is remarkable because in general, limits and integrals do not interchange freely. The key hypotheses are: (1) non-negativity, (2) monotonicity. Both are essential and cannot be dropped.</p></div>
</div>

<h3>Proof</h3>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
    <p><strong>Step 1 (\\(\\leq\\) direction).</strong> Since \\(f_n \\leq f\\) for all \\(n\\), monotonicity gives \\(\\int f_n \\leq \\int f\\). Taking limits: \\(\\lim \\int f_n \\leq \\int f\\).</p>

    <p><strong>Step 2 (\\(\\geq\\) direction).</strong> Fix a simple function \\(\\varphi\\) with \\(0 \\leq \\varphi \\leq f\\), and fix \\(0 < \\alpha < 1\\). Define \\(E_n = \\{x : f_n(x) \\geq \\alpha \\varphi(x)\\}\\). Then:</p>
    <ul>
        <li>\\(E_1 \\subseteq E_2 \\subseteq \\cdots\\) (since \\(f_n\\) increases).</li>
        <li>\\(\\bigcup_n E_n = X\\) (since \\(f_n \\to f \\geq \\varphi > \\alpha \\varphi\\) wherever \\(\\varphi > 0\\), and trivially on \\(\\{\\varphi = 0\\}\\)).</li>
    </ul>
    <p>Now \\(\\int f_n \\geq \\int_{E_n} f_n \\geq \\alpha \\int_{E_n} \\varphi\\). The measure \\(\\nu(E) = \\int_E \\varphi\\) is a measure, so by continuity from below: \\(\\int_{E_n} \\varphi \\to \\int_X \\varphi\\).</p>
    <p>Thus \\(\\lim \\int f_n \\geq \\alpha \\int \\varphi\\). Let \\(\\alpha \\uparrow 1\\) to get \\(\\lim \\int f_n \\geq \\int \\varphi\\). Since \\(\\varphi\\) was arbitrary with \\(\\varphi \\leq f\\), taking the supremum gives \\(\\lim \\int f_n \\geq \\int f\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-mct"></div>

<h3>Key Consequences</h3>

<div class="env-block corollary">
    <div class="env-title">Corollary (Additivity for Non-negative Functions)</div>
    <div class="env-body"><p>If \\(f, g: X \\to [0, \\infty]\\) are measurable, then:</p>
    <p>\\[\\int (f + g) \\, d\\mu = \\int f \\, d\\mu + \\int g \\, d\\mu.\\]</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>Choose simple functions \\(\\varphi_n \\uparrow f\\) and \\(\\psi_n \\uparrow g\\). Then \\(\\varphi_n + \\psi_n\\) are simple, \\(\\varphi_n + \\psi_n \\uparrow f + g\\), and by linearity of the simple integral plus MCT:</p>
    <p>\\[\\int (f + g) = \\lim \\int (\\varphi_n + \\psi_n) = \\lim \\left( \\int \\varphi_n + \\int \\psi_n \\right) = \\int f + \\int g.\\]</p></div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary (Series of Non-negative Functions)</div>
    <div class="env-body"><p>If \\(f_n: X \\to [0, \\infty]\\) are measurable, then:</p>
    <p>\\[\\int_X \\sum_{n=1}^{\\infty} f_n \\, d\\mu = \\sum_{n=1}^{\\infty} \\int_X f_n \\, d\\mu.\\]</p>
    <p>In words: for non-negative functions, <strong>summation and integration can always be interchanged</strong>.</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>Let \\(S_N = \\sum_{n=1}^{N} f_n\\). Then \\(S_N \\uparrow \\sum_{n=1}^{\\infty} f_n\\) pointwise. By MCT and induction on finite additivity:</p>
    <p>\\[\\int \\sum_{n=1}^{\\infty} f_n = \\lim_{N} \\int S_N = \\lim_{N} \\sum_{n=1}^{N} \\int f_n = \\sum_{n=1}^{\\infty} \\int f_n.\\]</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example (Borel-Cantelli application)</div>
    <div class="env-body"><p>Let \\(E_n \\in \\mathcal{M}\\). By MCT applied to series:</p>
    <p>\\[\\int \\sum_{n=1}^{\\infty} \\chi_{E_n} \\, d\\mu = \\sum_{n=1}^{\\infty} \\mu(E_n).\\]</p>
    <p>If \\(\\sum \\mu(E_n) < \\infty\\), then \\(\\sum \\chi_{E_n}(x) < \\infty\\) for a.e. \\(x\\), meaning a.e. \\(x\\) belongs to only finitely many \\(E_n\\). This is the <strong>first Borel-Cantelli lemma</strong>.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-series-interchange"></div>`,
            visualizations: [
                {
                    id: 'viz-mct',
                    title: 'Monotone Convergence Theorem',
                    description: 'An increasing sequence of non-negative functions converging to f. Watch how the integrals (shaded areas) converge to the integral of the limit.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 80, originY: 370});
                        var ctx = viz.ctx;
                        var nIdx = 1;

                        VizEngine.createSlider(controls, 'n', 1, 20, nIdx, 1, function(v) { nIdx = Math.round(v); });

                        function fLimit(x) {
                            if (x < 0 || x > 5) return 0;
                            return 2 * (1 - Math.exp(-x)) * Math.exp(-0.1 * x);
                        }

                        function fn(x, n) {
                            var val = fLimit(x);
                            // f_n = f * (1 - e^{-nx}) truncated
                            var factor = 1 - Math.exp(-n * Math.max(x, 0));
                            return val * factor;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -0.3, xMax = 5.5;

                            // Shade integral of f_n
                            ctx.beginPath();
                            var s0 = viz.toScreen(0, 0);
                            ctx.moveTo(s0[0], s0[1]);
                            for (var i = 0; i <= 300; i++) {
                                var x = 5 * i / 300;
                                var sc = viz.toScreen(x, fn(x, nIdx));
                                ctx.lineTo(sc[0], sc[1]);
                            }
                            var sEnd = viz.toScreen(5, 0);
                            ctx.lineTo(sEnd[0], sEnd[1]);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.teal + '33';
                            ctx.fill();

                            // Draw f_n
                            viz.drawFunction(function(x) { return fn(x, nIdx); }, xMin, xMax, viz.colors.teal, 2.5);

                            // Draw limit f
                            viz.drawFunction(fLimit, xMin, xMax, viz.colors.white, 1.5);

                            // Compute integrals numerically
                            var intN = 0, intF = 0;
                            var dx = 5 / 500;
                            for (var i = 0; i < 500; i++) {
                                var x = dx * (i + 0.5);
                                intN += fn(x, nIdx) * dx;
                                intF += fLimit(x) * dx;
                            }

                            viz.screenText('f (white) = limit,   f_' + nIdx + ' (teal) = approximation', viz.width / 2, 24, viz.colors.text, 13);
                            viz.screenText('integral(f_' + nIdx + ') = ' + intN.toFixed(4) + '    integral(f) = ' + intF.toFixed(4), viz.width / 2, 48, viz.colors.teal, 14);
                            viz.screenText('MCT: integral(f_n) -> integral(f) as n -> infinity', viz.width / 2, 72, viz.colors.orange, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-series-interchange',
                    title: 'Interchanging Sum and Integral',
                    description: 'For non-negative functions, the integral of the sum equals the sum of the integrals. Watch partial sums build up.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 50, originX: 80, originY: 350});
                        var ctx = viz.ctx;
                        var N = 1;

                        VizEngine.createSlider(controls, 'N (terms)', 1, 12, N, 1, function(v) { N = Math.round(v); });

                        function gn(x, n) {
                            if (x < 0 || x > 5) return 0;
                            return Math.exp(-n * 0.3) * Math.sin(n * x * 0.5) * Math.sin(n * x * 0.5) * Math.exp(-x * 0.2);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Shade partial sum
                            ctx.beginPath();
                            var s0 = viz.toScreen(0, 0);
                            ctx.moveTo(s0[0], s0[1]);
                            var steps = 300;
                            for (var i = 0; i <= steps; i++) {
                                var x = 5 * i / steps;
                                var total = 0;
                                for (var n = 1; n <= N; n++) total += gn(x, n);
                                var sc = viz.toScreen(x, total);
                                ctx.lineTo(sc[0], sc[1]);
                            }
                            var sEnd = viz.toScreen(5, 0);
                            ctx.lineTo(sEnd[0], sEnd[1]);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.blue + '33';
                            ctx.fill();

                            // Draw partial sum
                            viz.drawFunction(function(x) {
                                var total = 0;
                                for (var n = 1; n <= N; n++) total += gn(x, n);
                                return total;
                            }, -0.3, 5.5, viz.colors.blue, 2);

                            // Draw individual terms faintly
                            var colors = [viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink, viz.colors.green, viz.colors.yellow];
                            for (var n = 1; n <= Math.min(N, 6); n++) {
                                viz.drawFunction(function(x) { return gn(x, n); }, 0, 5, colors[(n - 1) % colors.length] + '88', 1);
                            }

                            // Compute integrals
                            var dx = 5 / 500;
                            var intTotal = 0;
                            var intParts = 0;
                            for (var i = 0; i < 500; i++) {
                                var x = dx * (i + 0.5);
                                var total = 0;
                                for (var n = 1; n <= N; n++) {
                                    var val = gn(x, n);
                                    total += val;
                                    intParts += val * dx;
                                }
                                intTotal += total * dx;
                            }

                            viz.screenText('N = ' + N + ' terms', 120, 24, viz.colors.white, 14);
                            // Reset intParts as sum over individual integrals
                            var sumInt = 0;
                            for (var n = 1; n <= N; n++) {
                                var intN = 0;
                                for (var i = 0; i < 500; i++) {
                                    intN += gn(dx * (i + 0.5), n) * dx;
                                }
                                sumInt += intN;
                            }
                            viz.screenText('integral(sum f_n) = ' + intTotal.toFixed(4) + '  =  sum integral(f_n) = ' + sumInt.toFixed(4), viz.width / 2, 24, viz.colors.teal, 13);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch05-ex07',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Give an example showing that the MCT can fail without the monotonicity hypothesis, even if \\(f_n \\to f\\) pointwise and all functions are non-negative.',
                    hint: 'Consider functions that "escape to infinity" — a bump of height \\(n\\) and width \\(1/n\\) sliding to the right.',
                    solution: 'Let \\(f_n = n \\chi_{[n, n+1/n]}\\) on \\((\\mathbb{R}, \\mathcal{L}, m)\\). Then \\(f_n(x) \\to 0\\) for every \\(x\\) (for each fixed \\(x\\), eventually \\(x \\notin [n, n+1/n]\\)). So \\(f = 0\\) and \\(\\int f = 0\\). But \\(\\int f_n = n \\cdot (1/n) = 1\\) for all \\(n\\), so \\(\\lim \\int f_n = 1 \\neq 0 = \\int f\\). The sequence is not monotone, so MCT does not apply.'
                },
                {
                    id: 'ch05-ex08',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Use the MCT to prove that for a non-negative measurable function \\(f\\), \\(\\int f \\, d\\mu = \\int_0^\\infty \\mu(\\{f > t\\}) \\, dt\\) (the layer cake formula).',
                    hint: 'Write \\(f(x) = \\int_0^{f(x)} 1 \\, dt = \\int_0^\\infty \\chi_{\\{f > t\\}}(x) \\, dt\\) and integrate over \\(x\\), using Tonelli/MCT to interchange.',
                    solution: 'For each \\(x\\), \\(f(x) = \\int_0^\\infty \\chi_{\\{f > t\\}}(x) \\, dt\\). Integrating over \\(x\\): \\(\\int_X f(x) \\, d\\mu(x) = \\int_X \\int_0^\\infty \\chi_{\\{f > t\\}}(x) \\, dt \\, d\\mu(x)\\). The integrand is non-negative and jointly measurable. By Tonelli\'s theorem (or by approximating with Riemann sums and applying MCT), we can interchange: \\(= \\int_0^\\infty \\int_X \\chi_{\\{f > t\\}}(x) \\, d\\mu(x) \\, dt = \\int_0^\\infty \\mu(\\{f > t\\}) \\, dt\\).'
                },
                {
                    id: 'ch05-ex09',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Use the interchange of sum and integral to evaluate \\(\\int_0^1 \\sum_{n=0}^{\\infty} x^n \\, dx\\).',
                    hint: 'The terms \\(x^n\\) are non-negative on \\([0,1]\\), so you can interchange. Then compute each \\(\\int_0^1 x^n \\, dx\\).',
                    solution: 'Since \\(x^n \\geq 0\\) on \\([0,1]\\), by MCT (series corollary): \\(\\int_0^1 \\sum_{n=0}^\\infty x^n \\, dx = \\sum_{n=0}^\\infty \\int_0^1 x^n \\, dx = \\sum_{n=0}^\\infty \\frac{1}{n+1} = \\sum_{k=1}^\\infty \\frac{1}{k}\\). This diverges. Alternatively, \\(\\sum x^n = 1/(1-x)\\) for \\(x \\in [0,1)\\), and \\(\\int_0^1 1/(1-x) \\, dx = \\infty\\), confirming the result.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Fatou's Lemma
        // ============================================================
        {
            id: 'ch05-sec04',
            title: 'Fatou\'s Lemma',
            content: `
<p class="section-bridge"><em>Fatou's lemma is the second convergence theorem, and it handles sequences that are not necessarily monotone. It provides an inequality rather than an equality: the integral of the \\(\\liminf\\) is at most the \\(\\liminf\\) of the integrals. This "mass can escape to infinity but cannot be created" principle is indispensable.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Fatou's lemma, illustrate with examples where strict inequality holds (mass escaping to infinity), and explore the reverse Fatou lemma.</p>
<h2>Fatou's Lemma</h2>
<p>Fatou's Lemma is the second of the great convergence theorems. It applies to sequences of non-negative functions <em>without</em> requiring monotonicity, but at the cost of yielding only an <strong>inequality</strong> rather than an equality.</p>

<h3>Statement</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem (Fatou's Lemma)</div>
    <div class="env-body"><p>Let \\((f_n)\\) be a sequence of non-negative measurable functions on \\((X, \\mathcal{M}, \\mu)\\). Then:</p>
    <p>\\[\\int_X \\liminf_{n \\to \\infty} f_n \\, d\\mu \\leq \\liminf_{n \\to \\infty} \\int_X f_n \\, d\\mu.\\]</p></div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body"><p>Fatou says: <em>"the integral of the limit is at most the limit of the integrals."</em> Mass can <strong>escape</strong> in the limit (e.g., slide off to infinity, or spread and flatten), causing the integral to decrease. Mass cannot spontaneously <strong>appear</strong>, so the inequality goes one way. Think of it as a conservation-of-mass principle with possible leakage.</p></div>
</div>

<h3>Proof</h3>

<div class="env-block proof">
    <div class="env-title">Proof (via MCT)</div>
    <div class="env-body"><p>Define \\(g_n(x) = \\inf_{k \\geq n} f_k(x)\\). Then:</p>
    <ul>
        <li>\\(0 \\leq g_n \\leq f_n\\) (since \\(g_n = \\inf_{k \\geq n} f_k \\leq f_n\\)),</li>
        <li>\\(g_n \\leq g_{n+1}\\) (infimum over a smaller set is larger),</li>
        <li>\\(g_n \\uparrow \\liminf f_n\\) pointwise (by definition of liminf).</li>
    </ul>
    <p>By the MCT applied to the monotone sequence \\((g_n)\\):</p>
    <p>\\[\\int \\liminf f_n = \\int \\lim g_n = \\lim \\int g_n \\leq \\liminf \\int f_n,\\]</p>
    <p>where the last step uses \\(\\int g_n \\leq \\int f_n\\) (monotonicity) and the general fact that if \\(a_n \\leq b_n\\) then \\(\\lim a_n \\leq \\liminf b_n\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-fatou"></div>

<h3>When is Fatou's Inequality Strict?</h3>

<p>The inequality in Fatou's Lemma can be <strong>strict</strong>. Here are illuminating examples.</p>

<div class="env-block example">
    <div class="env-title">Example 1: Escaping Mass</div>
    <div class="env-body"><p>Let \\(f_n = \\chi_{[n, n+1]}\\) on \\((\\mathbb{R}, m)\\). Then \\(f_n(x) \\to 0\\) for all \\(x\\) (each point is eventually left behind). So \\(\\liminf f_n = 0\\) and \\(\\int \\liminf f_n = 0\\). But \\(\\int f_n = 1\\) for all \\(n\\), so \\(\\liminf \\int f_n = 1\\). Strict inequality: \\(0 < 1\\). Mass "escaped to infinity."</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2: Concentrating Mass</div>
    <div class="env-body"><p>Let \\(f_n = n\\chi_{[0,1/n]}\\) on \\((\\mathbb{R}, m)\\). Then \\(f_n(x) \\to 0\\) for \\(x > 0\\) (and \\(f_n(0) = n \\to \\infty\\)). So \\(\\liminf f_n = 0\\) a.e. and \\(\\int \\liminf f_n = 0\\). But \\(\\int f_n = n \\cdot (1/n) = 1\\), so \\(\\liminf \\int f_n = 1\\). Again strict: \\(0 < 1\\). Mass concentrated at one point and "escaped into a delta."</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 3: Oscillating</div>
    <div class="env-body"><p>Let \\(f_n = \\chi_{[0,1]}\\) if \\(n\\) is odd, \\(f_n = \\chi_{[1,2]}\\) if \\(n\\) is even. Then \\(\\liminf f_n = 0\\) everywhere, so \\(\\int \\liminf f_n = 0\\). But \\(\\int f_n = 1\\) for all \\(n\\), so \\(\\liminf \\int f_n = 1\\). Strict inequality arises from oscillation.</p></div>
</div>

<h3>A Useful Variant</h3>

<div class="env-block corollary">
    <div class="env-title">Corollary (Reverse Fatou)</div>
    <div class="env-body"><p>If \\(f_n \\leq g\\) with \\(\\int g < \\infty\\), then:</p>
    <p>\\[\\limsup_{n \\to \\infty} \\int f_n \\leq \\int \\limsup_{n \\to \\infty} f_n.\\]</p>
    <p>Apply Fatou to \\(g - f_n \\geq 0\\).</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body"><p>Combining Fatou and reverse Fatou: if \\(f_n \\to f\\) pointwise and \\(|f_n| \\leq g\\) with \\(\\int g < \\infty\\), then \\(\\int f_n \\to \\int f\\). This is exactly the <strong>Dominated Convergence Theorem</strong>, which we treat in the next chapter.</p></div>
</div>`,
            visualizations: [
                {
                    id: 'viz-fatou',
                    title: 'Fatou\'s Lemma: Mass Escape',
                    description: 'Watch how mass can escape in the limit. Toggle between three classic examples where Fatou\'s inequality is strict.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 30, originX: 80, originY: 360});
                        var ctx = viz.ctx;
                        var nIdx = 1;
                        var example = 0;

                        VizEngine.createSlider(controls, 'n', 1, 20, nIdx, 1, function(v) { nIdx = Math.round(v); });
                        VizEngine.createButton(controls, 'Next Example', function() { example = (example + 1) % 3; });

                        var titles = ['Escaping mass: chi_{[n,n+1]}', 'Concentrating mass: n*chi_{[0,1/n]}', 'Oscillating: alternating intervals'];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var n = nIdx;

                            if (example === 0) {
                                // f_n = chi_{[n, n+1]}
                                var a = n, b = n + 1;
                                var s1 = viz.toScreen(a, 1);
                                var s2 = viz.toScreen(b, 0);
                                ctx.fillStyle = viz.colors.blue + '55';
                                ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);

                                viz.screenText('integral(f_' + n + ') = 1', viz.width / 2, 48, viz.colors.blue, 14);
                                viz.screenText('liminf f_n = 0,  integral(liminf f_n) = 0 < 1 = liminf integral(f_n)', viz.width / 2, 72, viz.colors.orange, 12);
                            } else if (example === 1) {
                                // f_n = n * chi_{[0, 1/n]}
                                var a = 0, b = 1 / n;
                                var h = n;
                                var s1 = viz.toScreen(a, Math.min(h, 12));
                                var s2 = viz.toScreen(b, 0);
                                ctx.fillStyle = viz.colors.teal + '55';
                                ctx.fillRect(s1[0], s1[1], Math.max(s2[0] - s1[0], 2), s2[1] - s1[1]);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(s1[0], s1[1], Math.max(s2[0] - s1[0], 2), s2[1] - s1[1]);

                                viz.screenText('height = ' + n + ', width = 1/' + n, viz.width / 2, 48, viz.colors.teal, 14);
                                viz.screenText('integral(f_' + n + ') = 1,  but liminf f_n = 0 a.e.', viz.width / 2, 72, viz.colors.orange, 12);
                            } else {
                                // Oscillating
                                var a, b;
                                if (n % 2 === 1) { a = 0; b = 1; }
                                else { a = 1; b = 2; }
                                var s1 = viz.toScreen(a, 1);
                                var s2 = viz.toScreen(b, 0);
                                ctx.fillStyle = viz.colors.purple + '55';
                                ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                ctx.strokeStyle = viz.colors.purple;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);

                                viz.screenText('n=' + n + (n % 2 === 1 ? ' (odd): chi_{[0,1]}' : ' (even): chi_{[1,2]}'), viz.width / 2, 48, viz.colors.purple, 14);
                                viz.screenText('liminf f_n = 0,  liminf integral(f_n) = 1', viz.width / 2, 72, viz.colors.orange, 12);
                            }

                            viz.screenText(titles[example], viz.width / 2, 24, viz.colors.white, 15);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch05-ex10',
                    type: 'computation',
                    difficulty: 2,
                    question: 'Let \\(f_n = (1 + x/n)^{-n} \\chi_{[0, \\infty)}\\). Show that \\(f_n \\to e^{-x}\\) pointwise and verify that Fatou\'s lemma gives a non-trivial lower bound on \\(\\liminf \\int f_n\\).',
                    hint: 'For each fixed \\(x \\geq 0\\), \\((1 + x/n)^{-n} \\to e^{-x}\\). Then \\(\\int_0^\\infty e^{-x} \\, dx = 1\\).',
                    solution: 'Pointwise: \\((1 + x/n)^{-n} \\to e^{-x}\\) for \\(x \\geq 0\\). By Fatou: \\(\\int_0^\\infty e^{-x} \\, dx \\leq \\liminf \\int_0^\\infty (1 + x/n)^{-n} \\, dx\\). The left side is \\(1\\). By substitution \\(u = x/n\\), \\(\\int_0^\\infty (1 + x/n)^{-n} dx = n \\int_0^\\infty (1+u)^{-n} du = n \\cdot \\frac{1}{n-1} = \\frac{n}{n-1} \\to 1\\). So Fatou gives \\(1 \\leq 1\\), with equality holding.'
                },
                {
                    id: 'ch05-ex11',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Construct a sequence \\((f_n)\\) of non-negative measurable functions on \\([0,1]\\) such that \\(\\int \\liminf f_n = 0\\) but \\(\\liminf \\int f_n = c\\) for any prescribed \\(c > 0\\).',
                    hint: 'Scale the "concentrating mass" example appropriately.',
                    solution: 'Let \\(f_n = cn \\chi_{[0, 1/n]}\\). Then \\(\\int f_n = c\\) for all \\(n\\), so \\(\\liminf \\int f_n = c\\). For \\(x > 0\\), eventually \\(x > 1/n\\) so \\(f_n(x) = 0\\); at \\(x = 0\\), \\(f_n(0) = cn \\to \\infty\\). Thus \\(\\liminf f_n(x) = 0\\) for \\(x > 0\\) and \\(= \\infty\\) at \\(x = 0\\). Since \\(\\{0\\}\\) has measure zero, \\(\\liminf f_n = 0\\) a.e., giving \\(\\int \\liminf f_n = 0\\). Fatou gives \\(0 \\leq c\\), which is strict.'
                },
                {
                    id: 'ch05-ex12',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove the Reverse Fatou Lemma: if \\(0 \\leq f_n \\leq g\\) with \\(g\\) integrable, then \\(\\limsup \\int f_n \\leq \\int \\limsup f_n\\).',
                    hint: 'Apply Fatou to \\(g - f_n \\geq 0\\), using \\(\\liminf(g - f_n) = g - \\limsup f_n\\).',
                    solution: 'Since \\(g - f_n \\geq 0\\), Fatou gives \\(\\int \\liminf(g - f_n) \\leq \\liminf \\int(g - f_n)\\). The left side: \\(\\liminf(g - f_n) = g - \\limsup f_n\\), so \\(\\int g - \\int \\limsup f_n \\leq \\liminf(\\int g - \\int f_n) = \\int g - \\limsup \\int f_n\\). Since \\(\\int g < \\infty\\), cancel to get \\(-\\int \\limsup f_n \\leq -\\limsup \\int f_n\\), i.e., \\(\\limsup \\int f_n \\leq \\int \\limsup f_n\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 5: The General Lebesgue Integral
        // ============================================================
        {
            id: 'ch05-sec05',
            title: 'The General Lebesgue Integral',
            content: `
<p class="section-bridge"><em>So far we have only integrated non-negative functions. To handle functions that take both positive and negative values, we decompose \\(f = f^+ - f^-\\) and integrate each part separately. This extends the Lebesgue integral to its full generality.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define the integral of general measurable functions via \\(\\int f = \\int f^+ - \\int f^-\\), define the space \\(L^1\\) of integrable functions, compare Riemann and Lebesgue integrability, and prove basic properties.</p>
<h2>The General Lebesgue Integral</h2>
<p>So far we have integrated only non-negative functions. To handle functions that take both positive and negative values, we decompose them into positive and negative parts.</p>

<h3>Positive and Negative Parts</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Positive and Negative Parts)</div>
    <div class="env-body"><p>For a measurable function \\(f: X \\to [-\\infty, \\infty]\\), define:</p>
    <p>\\[f^+(x) = \\max(f(x), 0), \\qquad f^-(x) = \\max(-f(x), 0).\\]</p>
    <p>Then \\(f^+, f^- \\geq 0\\), both are measurable, and:</p>
    <p>\\[f = f^+ - f^-, \\qquad |f| = f^+ + f^-.\\]</p></div>
</div>

<h3>The Lebesgue Integral of a General Function</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Lebesgue Integral)</div>
    <div class="env-body"><p>A measurable function \\(f\\) is <strong>Lebesgue integrable</strong> (or \\(f \\in L^1(\\mu)\\)) if \\(\\int f^+ \\, d\\mu < \\infty\\) and \\(\\int f^- \\, d\\mu < \\infty\\), equivalently if \\(\\int |f| \\, d\\mu < \\infty\\). In this case, we define:</p>
    <p>\\[\\int_X f \\, d\\mu = \\int_X f^+ \\, d\\mu - \\int_X f^- \\, d\\mu.\\]</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark (Avoiding \\(\\infty - \\infty\\))</div>
    <div class="env-body"><p>The requirement that both \\(\\int f^+\\) and \\(\\int f^-\\) be finite ensures we never form the meaningless expression \\(\\infty - \\infty\\). Note that \\(\\int |f| < \\infty\\) is equivalent to \\(\\int f^+ < \\infty\\) and \\(\\int f^- < \\infty\\) since \\(|f| = f^+ + f^-\\) and all quantities are non-negative.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-pos-neg-parts"></div>

<h3>The Space \\(L^1(\\mu)\\)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem (Properties of \\(L^1\\))</div>
    <div class="env-body"><p>Let \\(f, g \\in L^1(\\mu)\\) and \\(\\alpha \\in \\mathbb{R}\\). Then:</p>
    <ol>
        <li><strong>Linearity:</strong> \\(\\alpha f + g \\in L^1\\) and \\(\\int (\\alpha f + g) = \\alpha \\int f + \\int g\\).</li>
        <li><strong>Triangle inequality:</strong> \\(\\left| \\int f \\right| \\leq \\int |f|\\).</li>
        <li><strong>Null sets:</strong> If \\(f = g\\) a.e., then \\(\\int f = \\int g\\).</li>
        <li><strong>Completeness:</strong> \\(L^1(\\mu)\\) with the norm \\(\\|f\\|_1 = \\int |f| \\, d\\mu\\) is a complete normed space (a Banach space), where we identify functions equal a.e.</li>
    </ol></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Triangle Inequality)</div>
    <div class="env-body"><p>Since \\(-|f| \\leq f \\leq |f|\\), we have \\(f^+ \\leq |f|\\) and \\(f^- \\leq |f|\\). Thus:</p>
    <p>\\[\\left| \\int f \\right| = \\left| \\int f^+ - \\int f^- \\right| \\leq \\max\\left( \\int f^+, \\int f^- \\right) \\leq \\int f^+ + \\int f^- = \\int |f|.\\]</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Linearity Sketch)</div>
    <div class="env-body"><p>The main difficulty is showing additivity. For \\(f, g \\in L^1\\), write \\(f + g = (f+g)^+ - (f+g)^-\\). We know \\((f+g)^+ \\leq f^+ + g^+\\), so \\(\\int (f+g)^+ < \\infty\\), and similarly for the negative part. Adding \\(f^+ + g^+ + (f+g)^- = f^- + g^- + (f+g)^+\\) (both sides equal \\(\\max(f,0) + \\max(g,0) + \\max(-(f+g),0)\\), rearranging), then integrating (all non-negative, so MCT/additivity applies):</p>
    <p>\\[\\int f^+ + \\int g^+ + \\int(f+g)^- = \\int f^- + \\int g^- + \\int(f+g)^+.\\]</p>
    <p>Rearranging: \\(\\int(f+g)^+ - \\int(f+g)^- = (\\int f^+ - \\int f^-) + (\\int g^+ - \\int g^-)\\), which is \\(\\int(f+g) = \\int f + \\int g\\).</p></div>
</div>

<h3>Comparison with the Riemann Integral</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem (Lebesgue extends Riemann)</div>
    <div class="env-body"><p>Let \\(f: [a,b] \\to \\mathbb{R}\\) be bounded. If \\(f\\) is Riemann integrable, then \\(f\\) is Lebesgue measurable, \\(f \\in L^1(m)\\), and:</p>
    <p>\\[\\int_a^b f(x) \\, dx \\;\\text{(Riemann)} = \\int_{[a,b]} f \\, dm \\;\\text{(Lebesgue)}.\\]</p>
    <p>The converse is false: the characteristic function of the rationals \\(\\chi_{\\mathbb{Q} \\cap [0,1]}\\) is Lebesgue integrable (with integral 0) but not Riemann integrable.</p></div>
</div>

<div class="env-block theorem">
    <div class="env-title">Lebesgue's Criterion for Riemann Integrability</div>
    <div class="env-body"><p>A bounded function \\(f: [a,b] \\to \\mathbb{R}\\) is Riemann integrable if and only if it is continuous almost everywhere (the set of discontinuities has Lebesgue measure zero).</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example: What Lebesgue Can Do That Riemann Cannot</div>
    <div class="env-body"><p>1. \\(\\chi_{\\mathbb{Q} \\cap [0,1]}\\): Lebesgue integral = 0, Riemann integral undefined.</p>
    <p>2. The function \\(f = \\lim_{n \\to \\infty} f_n\\) where \\(f_n\\) are Riemann integrable: Lebesgue integration provides powerful convergence theorems (MCT, Fatou, DCT) that Riemann integration lacks.</p>
    <p>3. Improper integrals: \\(f(x) = \\sin(x)/x\\) on \\([1, \\infty)\\) is improperly Riemann integrable but not Lebesgue integrable (\\(\\int |\\sin x / x| = \\infty\\)), showing Lebesgue integration is <em>absolute</em>.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-riemann-vs-lebesgue"></div>

<h3>Summary of the Construction</h3>

<div class="env-block remark">
    <div class="env-title">The Architecture of Lebesgue Integration</div>
    <div class="env-body"><p>The construction proceeded in four stages:</p>
    <ol>
        <li><strong>Simple functions:</strong> Direct definition via \\(\\sum a_i \\mu(E_i)\\).</li>
        <li><strong>Non-negative measurable functions:</strong> Supremum over simple functions below.</li>
        <li><strong>General measurable functions:</strong> Decompose \\(f = f^+ - f^-\\) and subtract integrals.</li>
        <li><strong>Convergence theorems:</strong> MCT, Fatou, and (next chapter) DCT govern passage to limits.</li>
    </ol>
    <p>This layered approach — building from simple pieces, controlled by convergence theorems — is a paradigm that recurs throughout modern analysis.</p></div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 6</div>
    <div class="env-body">
        <p>The MCT handles increasing sequences; Fatou's lemma handles arbitrary non-negative sequences. But what about general sequences that oscillate and change sign? Chapter 6 presents the Dominated Convergence Theorem, the most widely used convergence result in analysis: under a single integrability condition on a dominating function, limits pass freely under the integral sign.</p>
    </div>
</div>

</div>`,
            visualizations: [
                {
                    id: 'viz-pos-neg-parts',
                    title: 'Positive and Negative Parts of a Function',
                    description: 'Decompose f = f+ - f- and see how |f| = f+ + f-. The integral of f is the blue area minus the red area.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 40, originX: 80, originY: 220});
                        var ctx = viz.ctx;
                        var mode = 0;

                        VizEngine.createButton(controls, 'Toggle: f / f+ / f- / |f|', function() { mode = (mode + 1) % 4; });

                        function f(x) {
                            if (x < 0 || x > 6) return 0;
                            return 2 * Math.sin(1.5 * x) + 0.5 * Math.cos(3 * x) - 0.3;
                        }

                        var labels = ['f (the function)', 'f+ = max(f, 0)', 'f- = max(-f, 0)', '|f| = f+ + f-'];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -0.3, xMax = 6.5;

                            if (mode === 0) {
                                // Show f with pos/neg shading
                                viz.shadeBetween(function(x) { return Math.max(f(x), 0); }, function() { return 0; }, 0, 6, viz.colors.blue + '44');
                                viz.shadeBetween(function() { return 0; }, function(x) { return Math.min(f(x), 0); }, 0, 6, viz.colors.red + '44');
                                viz.drawFunction(f, xMin, xMax, viz.colors.white, 2.5);
                            } else if (mode === 1) {
                                viz.shadeBetween(function(x) { return Math.max(f(x), 0); }, function() { return 0; }, 0, 6, viz.colors.blue + '44');
                                viz.drawFunction(function(x) { return Math.max(f(x), 0); }, xMin, xMax, viz.colors.blue, 2.5);
                            } else if (mode === 2) {
                                viz.shadeBetween(function(x) { return Math.max(-f(x), 0); }, function() { return 0; }, 0, 6, viz.colors.red + '44');
                                viz.drawFunction(function(x) { return Math.max(-f(x), 0); }, xMin, xMax, viz.colors.red, 2.5);
                            } else {
                                viz.shadeBetween(function(x) { return Math.abs(f(x)); }, function() { return 0; }, 0, 6, viz.colors.purple + '44');
                                viz.drawFunction(function(x) { return Math.abs(f(x)); }, xMin, xMax, viz.colors.purple, 2.5);
                            }

                            // Compute integrals
                            var dx = 6 / 500;
                            var intPos = 0, intNeg = 0;
                            for (var i = 0; i < 500; i++) {
                                var x = dx * (i + 0.5);
                                var v = f(x);
                                if (v > 0) intPos += v * dx;
                                else intNeg += (-v) * dx;
                            }

                            viz.screenText(labels[mode], viz.width / 2, 24, viz.colors.white, 15);
                            viz.screenText('integral(f+) = ' + intPos.toFixed(3) + '    integral(f-) = ' + intNeg.toFixed(3), viz.width / 2, viz.height - 40, viz.colors.text, 12);
                            viz.screenText('integral(f) = ' + (intPos - intNeg).toFixed(3) + '    integral(|f|) = ' + (intPos + intNeg).toFixed(3), viz.width / 2, viz.height - 20, viz.colors.teal, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-riemann-vs-lebesgue',
                    title: 'Riemann vs. Lebesgue: The Dirichlet Function',
                    description: 'The characteristic function of the rationals is Lebesgue integrable (integral 0) but not Riemann integrable: every Riemann sum is either 0 or 1 depending on sampling.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 380, scale: 60, originX: 80, originY: 280});
                        var ctx = viz.ctx;
                        var nBars = 10;
                        var rational = true;

                        VizEngine.createSlider(controls, 'Partition size', 4, 40, nBars, 1, function(v) { nBars = Math.round(v); });
                        VizEngine.createButton(controls, 'Toggle Sampling', function() { rational = !rational; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Draw the Dirichlet function as dots
                            // Rationals at y=1, irrationals at y=0 (show a few)
                            var rationals = [0, 0.1, 0.2, 0.25, 1/3, 0.4, 0.5, 0.6, 2/3, 0.75, 0.8, 0.9, 1.0];
                            for (var i = 0; i < rationals.length; i++) {
                                viz.drawPoint(rationals[i], 1, viz.colors.blue, null, 3);
                            }
                            // Some irrationals
                            var irrationals = [Math.sqrt(2)/2, Math.PI/4, Math.E - 2, (Math.sqrt(5)-1)/2, Math.sqrt(3)/2];
                            for (var i = 0; i < irrationals.length; i++) {
                                if (irrationals[i] > 0 && irrationals[i] < 1) {
                                    viz.drawPoint(irrationals[i], 0, viz.colors.orange, null, 3);
                                }
                            }

                            // Draw Riemann sum bars
                            var dx = 1.0 / nBars;
                            var riemannSum = 0;
                            for (var i = 0; i < nBars; i++) {
                                var xL = i * dx;
                                var xR = xL + dx;
                                var h = rational ? 1 : 0;
                                riemannSum += h * dx;

                                var s1 = viz.toScreen(xL, h);
                                var s2 = viz.toScreen(xR, 0);
                                ctx.fillStyle = (rational ? viz.colors.blue : viz.colors.orange) + '22';
                                ctx.fillRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                                ctx.strokeStyle = (rational ? viz.colors.blue : viz.colors.orange) + '88';
                                ctx.lineWidth = 1;
                                ctx.strokeRect(s1[0], s1[1], s2[0] - s1[0], s2[1] - s1[1]);
                            }

                            viz.screenText('chi_Q on [0,1]:  Sampling ' + (rational ? 'rationals' : 'irrationals'), viz.width / 2, 24, viz.colors.white, 14);
                            viz.screenText('Riemann sum = ' + riemannSum.toFixed(2) + ' (depends on sampling!)', viz.width / 2, 48, rational ? viz.colors.blue : viz.colors.orange, 13);
                            viz.screenText('Lebesgue integral = 0  (m(Q) = 0)', viz.width / 2, 72, viz.colors.teal, 13);
                            viz.screenText('Upper Riemann sum = 1, Lower Riemann sum = 0: not Riemann integrable', viz.width / 2, viz.height - 16, viz.colors.text, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch05-ex13',
                    type: 'proof',
                    difficulty: 2,
                    question: 'Prove that if \\(f \\in L^1(\\mu)\\), then \\(\\{|f| = \\infty\\}\\) has measure zero and \\(f\\) is finite almost everywhere.',
                    hint: 'Apply the result from Section 2 about functions with finite integral.',
                    solution: 'Since \\(f \\in L^1(\\mu)\\), we have \\(\\int |f| \\, d\\mu < \\infty\\). By the result from Section 2 (applied to \\(|f|\\)), \\(\\mu(\\{|f| = \\infty\\}) = 0\\). Thus \\(f\\) is finite a.e.'
                },
                {
                    id: 'ch05-ex14',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Prove the triangle inequality for the Lebesgue integral: \\(|\\int f \\, d\\mu| \\leq \\int |f| \\, d\\mu\\) for \\(f \\in L^1(\\mu)\\).',
                    hint: 'Use \\(f = f^+ - f^-\\) and \\(|f| = f^+ + f^-\\), and \\(|a - b| \\leq a + b\\) for non-negative \\(a, b\\).',
                    solution: '\\(\\left|\\int f\\right| = \\left|\\int f^+ - \\int f^-\\right| \\leq \\int f^+ + \\int f^- = \\int (f^+ + f^-) = \\int |f|\\). The inequality \\(|a-b| \\leq a+b\\) holds for \\(a = \\int f^+ \\geq 0\\) and \\(b = \\int f^- \\geq 0\\).'
                },
                {
                    id: 'ch05-ex15',
                    type: 'proof',
                    difficulty: 3,
                    question: 'Show that \\(f(x) = \\sin(x)/x\\) is improperly Riemann integrable on \\([1, \\infty)\\) but not Lebesgue integrable. What does this tell us about the Lebesgue integral?',
                    hint: 'For Riemann: integrate by parts or use the alternating series test on \\(\\int_{n\\pi}^{(n+1)\\pi} |\\sin x / x| \\, dx\\). For Lebesgue: bound \\(\\int_{n\\pi}^{(n+1)\\pi} |\\sin x / x| \\, dx \\geq c/n\\).',
                    solution: 'The improper Riemann integral \\(\\int_1^\\infty \\sin x / x \\, dx\\) converges conditionally (by Dirichlet\'s test). However, \\(\\int_1^\\infty |\\sin x / x| \\, dx = \\sum_{n=0}^\\infty \\int_{1+n\\pi}^{1+(n+1)\\pi} |\\sin x| / x \\, dx \\geq \\sum_{n=1}^\\infty \\frac{1}{(n+1)\\pi} \\int_0^\\pi |\\sin t| \\, dt = \\frac{2}{\\pi} \\sum \\frac{1}{n+1} = \\infty\\). So \\(\\sin x / x \\notin L^1[1,\\infty)\\). This shows the Lebesgue integral is an <em>absolute</em> integral: it requires \\(\\int |f| < \\infty\\), and thus does not handle conditionally convergent improper integrals directly.'
                }
            ]
        }
    ]
});
