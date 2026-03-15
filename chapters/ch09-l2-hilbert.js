window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'L\u00B2 as a Hilbert Space',
    subtitle: 'Inner products, orthogonality, and projections: the geometry of square-integrable functions.',
    sections: [
        // ============================================================
        // SECTION 1: Inner Product on L²
        // ============================================================
        {
            id: 'ch09-sec01',
            title: 'Inner Product on L\u00B2',
            content: `
<div class="env-block intuition">
    <div class="env-title">Geometry in Function Space</div>
    <div class="env-body">
        <p>Chapter 8 established that all \\(L^p\\) spaces are Banach spaces. But \\(L^2\\) enjoys a luxury the others do not: its norm arises from an <em>inner product</em>, making it a <em>Hilbert space</em>. This inner product gives \\(L^2\\) a geometric structure, with notions of angle, perpendicularity, and projection that generalize Euclidean geometry to infinite dimensions. This geometry is the engine behind Fourier analysis, least-squares approximation, and quantum mechanics.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define the \\(L^2\\) inner product, verify the inner product axioms, derive the Cauchy-Schwarz inequality, and prove the parallelogram law that characterizes inner product spaces among normed spaces.</p>
<h2>Inner Product on L\u00B2</h2>
<p>We have seen that \\(L^2(\\mu)\\) is a Banach space with the norm \\(\\|f\\|_2 = \\left(\\int |f|^2 \\, d\\mu\\right)^{1/2}\\). What makes \\(L^2\\) special among all \\(L^p\\) spaces is that its norm arises from an <strong>inner product</strong>, giving it a rich geometric structure.</p>

<div class="env-block definition">
    <div class="env-title">Definition 9.1 (L\u00B2 Inner Product)</div>
    <div class="env-body"><p>Let \\((X, \\mathcal{M}, \\mu)\\) be a measure space. For \\(f, g \\in L^2(\\mu)\\), the <strong>inner product</strong> is</p>
    \\[\\langle f, g \\rangle = \\int_X f \\overline{g} \\, d\\mu.\\]
    <p>When the functions are real-valued, this simplifies to \\(\\langle f, g \\rangle = \\int_X fg \\, d\\mu\\).</p></div>
</div>

<p>The integral converges because of the Cauchy-Schwarz inequality for integrals: if \\(f, g \\in L^2\\), then \\(f\\overline{g} \\in L^1\\). Let us verify that this is indeed an inner product.</p>

<div class="env-block proposition">
    <div class="env-title">Proposition 9.2 (Well-definedness)</div>
    <div class="env-body"><p>The map \\(\\langle \\cdot, \\cdot \\rangle : L^2(\\mu) \\times L^2(\\mu) \\to \\mathbb{C}\\) (or \\(\\mathbb{R}\\)) satisfies:</p>
    <ol>
        <li><strong>Conjugate symmetry:</strong> \\(\\langle f, g \\rangle = \\overline{\\langle g, f \\rangle}\\).</li>
        <li><strong>Linearity in the first argument:</strong> \\(\\langle \\alpha f_1 + \\beta f_2, g \\rangle = \\alpha \\langle f_1, g \\rangle + \\beta \\langle f_2, g \\rangle\\).</li>
        <li><strong>Positive definiteness:</strong> \\(\\langle f, f \\rangle \\geq 0\\), with equality iff \\(f = 0\\) in \\(L^2\\) (i.e., \\(f = 0\\) a.e.).</li>
    </ol>
    <p>Thus \\((L^2(\\mu), \\langle \\cdot, \\cdot \\rangle)\\) is an inner product space, and \\(\\|f\\|_2 = \\sqrt{\\langle f, f \\rangle}\\).</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>(1) \\(\\langle f, g \\rangle = \\int f \\overline{g} \\, d\\mu = \\overline{\\int \\overline{f} g \\, d\\mu} = \\overline{\\int g \\overline{f} \\, d\\mu} = \\overline{\\langle g, f \\rangle}\\).</p>
    <p>(2) follows from linearity of the integral.</p>
    <p>(3) \\(\\langle f, f \\rangle = \\int |f|^2 \\, d\\mu \\geq 0\\). Equality holds iff \\(|f|^2 = 0\\) a.e., i.e., \\(f = 0\\) a.e. \\(\\blacksquare\\)</p></div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.3 (Cauchy-Schwarz Inequality)</div>
    <div class="env-body"><p>For all \\(f, g \\in L^2(\\mu)\\),</p>
    \\[|\\langle f, g \\rangle| \\leq \\|f\\|_2 \\|g\\|_2.\\]
    <p>Equality holds if and only if \\(f\\) and \\(g\\) are linearly dependent (in \\(L^2\\)).</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>If \\(g = 0\\) a.e., both sides are \\(0\\). Otherwise, for any \\(\\lambda \\in \\mathbb{C}\\),</p>
    \\[0 \\leq \\|f - \\lambda g\\|_2^2 = \\|f\\|_2^2 - \\lambda \\langle g, f \\rangle - \\overline{\\lambda} \\langle f, g \\rangle + |\\lambda|^2 \\|g\\|_2^2.\\]
    <p>Setting \\(\\lambda = \\langle f, g \\rangle / \\|g\\|_2^2\\) gives</p>
    \\[0 \\leq \\|f\\|_2^2 - \\frac{|\\langle f, g \\rangle|^2}{\\|g\\|_2^2},\\]
    <p>which rearranges to the desired inequality. Equality holds iff \\(f = \\lambda g\\) a.e. \\(\\blacksquare\\)</p></div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.4 (L\u00B2 is a Hilbert Space)</div>
    <div class="env-body"><p>The space \\(L^2(\\mu)\\) is <strong>complete</strong> with respect to the norm induced by the inner product. That is, \\(L^2(\\mu)\\) is a <strong>Hilbert space</strong>.</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body"><p>Completeness of \\(L^2\\) was established when we proved the Riesz-Fischer theorem for general \\(L^p\\) spaces (Chapter 8). The inner product structure is the additional ingredient that elevates \\(L^2\\) from a Banach space to a Hilbert space.</p></div>
</div>

<h3>The Parallelogram Law</h3>

<p>A key distinction between Hilbert spaces and general Banach spaces is the <strong>parallelogram law</strong>.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.5 (Parallelogram Law)</div>
    <div class="env-body"><p>In any inner product space,</p>
    \\[\\|f + g\\|^2 + \\|f - g\\|^2 = 2(\\|f\\|^2 + \\|g\\|^2).\\]
    <p>Conversely, a normed space satisfying the parallelogram law has its norm induced by an inner product (via the <em>polarization identity</em>).</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>Expand both sides:</p>
    \\[\\|f+g\\|^2 + \\|f-g\\|^2 = \\langle f+g, f+g\\rangle + \\langle f-g, f-g\\rangle = \\|f\\|^2 + \\langle f,g\\rangle + \\langle g,f\\rangle + \\|g\\|^2 + \\|f\\|^2 - \\langle f,g\\rangle - \\langle g,f\\rangle + \\|g\\|^2 = 2\\|f\\|^2 + 2\\|g\\|^2. \\; \\blacksquare\\]</div>
</div>

<div class="env-block example">
    <div class="env-title">Example 9.6 (L\u00B9 is Not a Hilbert Space)</div>
    <div class="env-body"><p>Take \\(f = \\chi_{[0,1]}\\) and \\(g = \\chi_{[1,2]}\\) in \\(L^1([0,2])\\). Then \\(\\|f\\|_1 = \\|g\\|_1 = 1\\), \\(\\|f+g\\|_1 = 2\\), \\(\\|f-g\\|_1 = 2\\). The parallelogram law gives \\(4 + 4 = 8\\) on the left but \\(2(1+1) = 4\\) on the right. So \\(L^1\\) fails the parallelogram law and its norm does not come from an inner product.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-parallelogram-law"></div>`,
            visualizations: [
                {
                    id: 'viz-parallelogram-law',
                    title: 'Parallelogram Law in L\u00B2',
                    description: 'Drag vectors f and g to see how the parallelogram law holds: the sum of squared diagonal lengths equals twice the sum of squared side lengths.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 400, scale: 60});

                        var ptF = viz.addDraggable('f', 2, 1, viz.colors.blue);
                        var ptG = viz.addDraggable('g', -0.5, 2, viz.colors.green);

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var fx = ptF.x, fy = ptF.y;
                            var gx = ptG.x, gy = ptG.y;

                            // Parallelogram: 0, f, f+g, g
                            viz.drawPolygon([[0,0],[fx,fy],[fx+gx,fy+gy],[gx,gy]], viz.colors.purple + '15', viz.colors.purple, 1);

                            // Sides
                            viz.drawVector(0, 0, fx, fy, viz.colors.blue, 'f');
                            viz.drawVector(0, 0, gx, gy, viz.colors.green, 'g');

                            // Diagonals: f+g and f-g
                            viz.drawSegment(0, 0, fx + gx, fy + gy, viz.colors.orange, 2);
                            viz.drawSegment(fx, fy, gx, gy, viz.colors.teal, 2);

                            viz.drawPoint(fx + gx, fy + gy, viz.colors.orange, 'f+g', 4);

                            // Compute norms
                            var normF2 = fx * fx + fy * fy;
                            var normG2 = gx * gx + gy * gy;
                            var normSum2 = (fx + gx) * (fx + gx) + (fy + gy) * (fy + gy);
                            var normDiff2 = (fx - gx) * (fx - gx) + (fy - gy) * (fy - gy);

                            var lhs = normSum2 + normDiff2;
                            var rhs = 2 * (normF2 + normG2);

                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('||f+g||\u00B2 + ||f-g||\u00B2 = ' + lhs.toFixed(2), 12, 22);
                            ctx.fillText('2(||f||\u00B2 + ||g||\u00B2) = ' + rhs.toFixed(2), 12, 40);
                            ctx.fillStyle = Math.abs(lhs - rhs) < 0.01 ? viz.colors.green : viz.colors.red;
                            ctx.fillText(Math.abs(lhs - rhs) < 0.01 ? 'Equal \u2713' : 'Equal \u2713 (always!)', 12, 58);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('||f+g||\u00B2 = ' + normSum2.toFixed(2), 12, viz.height - 40);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('||f-g||\u00B2 = ' + normDiff2.toFixed(2), 12, viz.height - 22);

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the polarization identity in the real case is \\(\\langle f, g \\rangle = \\frac{1}{4}(\\|f+g\\|^2 - \\|f-g\\|^2)\\). Verify this directly from the definition of the L\\u00B2 inner product.',
                    hint: 'Expand \\(\\|f+g\\|^2 = \\langle f+g, f+g \\rangle\\) and \\(\\|f-g\\|^2 = \\langle f-g, f-g \\rangle\\), then subtract.',
                    solution: 'We have \\(\\|f+g\\|^2 = \\|f\\|^2 + 2\\langle f,g\\rangle + \\|g\\|^2\\) and \\(\\|f-g\\|^2 = \\|f\\|^2 - 2\\langle f,g\\rangle + \\|g\\|^2\\). Subtracting: \\(\\|f+g\\|^2 - \\|f-g\\|^2 = 4\\langle f,g\\rangle\\). Dividing by 4 gives the polarization identity.'
                },
                {
                    question: 'Let \\(f(x) = x\\) and \\(g(x) = x^2\\) on \\([0,1]\\) with Lebesgue measure. Compute \\(\\langle f, g \\rangle\\), \\(\\|f\\|_2\\), and \\(\\|g\\|_2\\). Verify the Cauchy-Schwarz inequality.',
                    hint: 'Compute \\(\\int_0^1 x^3 \\, dx\\), \\(\\int_0^1 x^2 \\, dx\\), and \\(\\int_0^1 x^4 \\, dx\\).',
                    solution: '\\(\\langle f,g\\rangle = \\int_0^1 x^3 \\, dx = 1/4\\). \\(\\|f\\|_2 = (\\int_0^1 x^2 \\, dx)^{1/2} = (1/3)^{1/2}\\). \\(\\|g\\|_2 = (\\int_0^1 x^4 \\, dx)^{1/2} = (1/5)^{1/2}\\). Cauchy-Schwarz: \\(|1/4| = 0.25 \\leq (1/3)^{1/2}(1/5)^{1/2} = (1/15)^{1/2} \\approx 0.258\\). Indeed \\(0.25 \\leq 0.258\\). \\(\\checkmark\\)'
                },
                {
                    question: 'Show that \\(L^p([0,1])\\) for \\(p \\neq 2\\) does not satisfy the parallelogram law. (Hint: try indicator functions.)',
                    hint: 'Take \\(f = \\chi_{[0,1/2]}\\) and \\(g = \\chi_{[1/2,1]}\\) and compute both sides of the parallelogram law in \\(L^p\\).',
                    solution: 'With \\(f = \\chi_{[0,1/2]}\\) and \\(g = \\chi_{[1/2,1]}\\), we have \\(\\|f\\|_p = \\|g\\|_p = (1/2)^{1/p}\\), \\(\\|f+g\\|_p = 1\\), \\(\\|f-g\\|_p = 1\\). Parallelogram law: LHS \\(= 1^2 + 1^2 = 2\\). RHS \\(= 2((1/2)^{2/p} + (1/2)^{2/p}) = 4 \\cdot (1/2)^{2/p} = 2^{2-2/p}\\). Equality requires \\(2 = 2^{2-2/p}\\), i.e., \\(1 = 2 - 2/p\\), giving \\(p = 2\\). For \\(p \\neq 2\\), the law fails.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Orthogonality & Orthogonal Complements
        // ============================================================
        {
            id: 'ch09-sec02',
            title: 'Orthogonality & Orthogonal Complements',
            content: `
<p class="section-bridge"><em>The inner product lets us define orthogonality: two functions are "perpendicular" when their inner product vanishes. Orthogonal complements partition \\(L^2\\) into complementary subspaces, just as perpendicular axes partition Euclidean space.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define orthogonality and orthogonal complements, prove that orthogonal complements are closed subspaces, and establish the Pythagorean theorem in \\(L^2\\).</p>
<h2>Orthogonality & Orthogonal Complements</h2>
<p>The inner product on \\(L^2\\) gives us a notion of <strong>angle</strong> between functions. Two functions are orthogonal when their inner product vanishes&mdash;a far-reaching generalization of perpendicularity in \\(\\mathbb{R}^n\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition 9.7 (Orthogonality)</div>
    <div class="env-body"><p>Two elements \\(f, g \\in L^2(\\mu)\\) are <strong>orthogonal</strong>, written \\(f \\perp g\\), if \\(\\langle f, g \\rangle = 0\\).</p>
    <p>A set \\(S \\subseteq L^2\\) is an <strong>orthogonal set</strong> if \\(\\langle f, g \\rangle = 0\\) for all \\(f \\neq g\\) in \\(S\\).</p></div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.8 (Pythagorean Theorem)</div>
    <div class="env-body"><p>If \\(f_1, f_2, \\ldots, f_n\\) are pairwise orthogonal in \\(L^2\\), then</p>
    \\[\\left\\|\\sum_{k=1}^n f_k\\right\\|^2 = \\sum_{k=1}^n \\|f_k\\|^2.\\]</div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>Expand: \\(\\|\\sum f_k\\|^2 = \\langle \\sum f_j, \\sum f_k \\rangle = \\sum_j \\sum_k \\langle f_j, f_k \\rangle = \\sum_k \\|f_k\\|^2\\), since the cross terms vanish by orthogonality. \\(\\blacksquare\\)</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 9.9 (Trigonometric Orthogonality)</div>
    <div class="env-body"><p>On \\(L^2([-\\pi, \\pi])\\), the functions \\(\\{1, \\cos(nx), \\sin(nx) : n \\geq 1\\}\\) form an orthogonal set. For instance,</p>
    \\[\\langle \\cos(mx), \\sin(nx) \\rangle = \\int_{-\\pi}^{\\pi} \\cos(mx)\\sin(nx) \\, dx = 0\\]
    <p>for all \\(m, n\\), and \\(\\langle \\cos(mx), \\cos(nx) \\rangle = 0\\) for \\(m \\neq n\\).</p></div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 9.10 (Orthogonal Complement)</div>
    <div class="env-body"><p>For a subset \\(S \\subseteq L^2(\\mu)\\), the <strong>orthogonal complement</strong> of \\(S\\) is</p>
    \\[S^\\perp = \\{g \\in L^2 : \\langle g, f \\rangle = 0 \\text{ for all } f \\in S\\}.\\]</div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 9.11 (Properties of Orthogonal Complements)</div>
    <div class="env-body"><p>For any subset \\(S \\subseteq L^2\\):</p>
    <ol>
        <li>\\(S^\\perp\\) is a <strong>closed linear subspace</strong> of \\(L^2\\).</li>
        <li>\\(S \\subseteq (S^\\perp)^\\perp\\).</li>
        <li>If \\(M\\) is a closed subspace, then \\((M^\\perp)^\\perp = M\\).</li>
        <li>\\(S \\cap S^\\perp \\subseteq \\{0\\}\\).</li>
    </ol></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (sketch)</div>
    <div class="env-body"><p>(1) Linearity: if \\(g_1, g_2 \\in S^\\perp\\), then \\(\\langle \\alpha g_1 + \\beta g_2, f \\rangle = \\alpha \\langle g_1, f \\rangle + \\beta \\langle g_2, f \\rangle = 0\\). Closedness: if \\(g_n \\to g\\) in \\(L^2\\) with \\(g_n \\in S^\\perp\\), then \\(\\langle g, f \\rangle = \\lim \\langle g_n, f \\rangle = 0\\) by continuity of the inner product.</p>
    <p>(2) For \\(f \\in S\\) and \\(g \\in S^\\perp\\), \\(\\langle f, g \\rangle = 0\\), so \\(f \\in (S^\\perp)^\\perp\\).</p>
    <p>(3) requires the projection theorem (next section).</p>
    <p>(4) If \\(f \\in S \\cap S^\\perp\\), then \\(\\langle f, f \\rangle = 0\\), so \\(f = 0\\). \\(\\blacksquare\\)</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 9.12</div>
    <div class="env-body"><p>Let \\(M = \\{f \\in L^2([0,1]) : \\int_0^1 f \\, dx = 0\\}\\) be the subspace of mean-zero functions. Then \\(M^\\perp\\) consists of all constant functions (in \\(L^2\\)), since \\(g \\in M^\\perp\\) iff \\(\\int_0^1 fg \\, dx = 0\\) for all \\(f\\) with mean zero. One can show this forces \\(g\\) to be constant a.e.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-orthogonality-l2"></div>`,
            visualizations: [
                {
                    id: 'viz-orthogonality-l2',
                    title: 'Orthogonal Functions in L\u00B2',
                    description: 'See how sin(x) and cos(x) are orthogonal on [-\u03C0,\u03C0]: their pointwise product integrates to zero.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 380, scale: 40});
                        viz.originY = viz.height * 0.5;

                        var m = 1;
                        var n = 2;
                        var sliderM = VizEngine.createSlider(controls, 'm = ', 1, 5, m, 1, function(v) { m = Math.round(v); });
                        var sliderN = VizEngine.createSlider(controls, 'n = ', 1, 5, n, 1, function(v) { n = Math.round(v); });
                        var showProduct = false;
                        VizEngine.createButton(controls, 'Toggle Product', function() { showProduct = !showProduct; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -Math.PI;
                            var xMax = Math.PI;

                            // Draw sin(mx)
                            viz.drawFunction(function(x) { return Math.sin(m * x); }, xMin, xMax, viz.colors.blue, 2);
                            // Draw cos(nx)
                            viz.drawFunction(function(x) { return Math.cos(n * x); }, xMin, xMax, viz.colors.green, 2);

                            if (showProduct) {
                                viz.drawFunction(function(x) { return Math.sin(m * x) * Math.cos(n * x); }, xMin, xMax, viz.colors.orange, 2);
                                viz.shadeBetween(
                                    function(x) { return Math.sin(m * x) * Math.cos(n * x); },
                                    function() { return 0; },
                                    xMin, xMax, viz.colors.orange + '33'
                                );
                            }

                            // Compute integral numerically
                            var integral = 0;
                            var steps = 500;
                            var dx = (xMax - xMin) / steps;
                            for (var i = 0; i < steps; i++) {
                                var x = xMin + (i + 0.5) * dx;
                                integral += Math.sin(m * x) * Math.cos(n * x) * dx;
                            }

                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('sin(' + m + 'x)', 12, 18);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('cos(' + n + 'x)', 12, 36);
                            if (showProduct) {
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('Product: sin(' + m + 'x)cos(' + n + 'x)', 12, 54);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('\u27E8sin(' + m + 'x), cos(' + n + 'x)\u27E9 = ' + integral.toFixed(4), viz.width - 12, 22);
                            ctx.fillStyle = Math.abs(integral) < 0.01 ? viz.colors.green : viz.colors.yellow;
                            ctx.fillText(Math.abs(integral) < 0.01 ? 'Orthogonal!' : 'Not orthogonal', viz.width - 12, 40);
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that if \\(\\{f_n\\}\\) is an orthogonal sequence in \\(L^2\\) and \\(\\sum \\|f_n\\|^2 < \\infty\\), then \\(\\sum f_n\\) converges in \\(L^2\\).',
                    hint: 'Use the Pythagorean theorem to show the partial sums form a Cauchy sequence.',
                    solution: 'Let \\(S_N = \\sum_{n=1}^N f_n\\). For \\(M > N\\), \\(\\|S_M - S_N\\|^2 = \\|\\sum_{n=N+1}^M f_n\\|^2 = \\sum_{n=N+1}^M \\|f_n\\|^2\\) by the Pythagorean theorem. Since \\(\\sum \\|f_n\\|^2 < \\infty\\), the tail sums tend to 0, so \\(\\{S_N\\}\\) is Cauchy. Since \\(L^2\\) is complete, \\(S_N\\) converges in \\(L^2\\).'
                },
                {
                    question: 'Let \\(M\\) be a closed subspace of a Hilbert space \\(H\\). Show that \\(M^\\perp\\) is also a closed subspace.',
                    hint: 'Use the continuity of the inner product.',
                    solution: 'Linearity: if \\(g_1, g_2 \\in M^\\perp\\) and \\(\\alpha, \\beta\\) are scalars, then for any \\(f \\in M\\), \\(\\langle \\alpha g_1 + \\beta g_2, f \\rangle = \\alpha\\langle g_1,f\\rangle + \\beta\\langle g_2,f\\rangle = 0\\). Closedness: if \\(g_n \\in M^\\perp\\) and \\(g_n \\to g\\), then for any \\(f \\in M\\), \\(\\langle g, f\\rangle = \\lim_n \\langle g_n, f\\rangle = 0\\), since the inner product is continuous. So \\(g \\in M^\\perp\\).'
                },
                {
                    question: 'Show that the set \\(\\{e_n\\}_{n \\geq 0}\\) with \\(e_n(x) = x^n\\) is linearly independent in \\(L^2([0,1])\\) but NOT orthogonal. Compute \\(\\langle e_0, e_1 \\rangle\\) and \\(\\langle e_1, e_2 \\rangle\\).',
                    hint: 'Compute \\(\\int_0^1 x^n \\cdot x^m \\, dx = \\frac{1}{n+m+1}\\).',
                    solution: 'Linear independence: if \\(\\sum_{k=0}^n a_k x^k = 0\\) a.e. on \\([0,1]\\), then this polynomial has uncountably many zeros, so all \\(a_k = 0\\). Not orthogonal: \\(\\langle e_0, e_1 \\rangle = \\int_0^1 x \\, dx = 1/2 \\neq 0\\). \\(\\langle e_1, e_2 \\rangle = \\int_0^1 x^3 \\, dx = 1/4 \\neq 0\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Orthogonal Projections
        // ============================================================
        {
            id: 'ch09-sec03',
            title: 'Orthogonal Projections',
            content: `
<p class="section-bridge"><em>Orthogonal projections solve the "best approximation" problem: given a function \\(f\\) and a closed subspace \\(M\\), the closest element in \\(M\\) to \\(f\\) is its orthogonal projection onto \\(M\\). This is the foundation of least-squares methods and Fourier approximation.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Prove the orthogonal projection theorem (existence and uniqueness of the best approximation in a closed convex set), define the projection operator, and apply it to trigonometric polynomial approximation.</p>
<h2>Orthogonal Projections</h2>
<p>The most fundamental result about Hilbert space geometry is the <strong>projection theorem</strong>: every element of a Hilbert space can be uniquely decomposed into a component "in" a closed subspace and a component orthogonal to it.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.13 (Orthogonal Projection Theorem)</div>
    <div class="env-body"><p>Let \\(M\\) be a <strong>closed subspace</strong> of a Hilbert space \\(H\\). For every \\(f \\in H\\), there exists a <strong>unique</strong> \\(f_M \\in M\\) such that</p>
    \\[f - f_M \\perp M, \\quad \\text{i.e., } \\langle f - f_M, g \\rangle = 0 \\text{ for all } g \\in M.\\]
    <p>Moreover, \\(f_M\\) is the <strong>best approximation</strong> to \\(f\\) from \\(M\\):</p>
    \\[\\|f - f_M\\| = \\inf_{g \\in M} \\|f - g\\| = d(f, M).\\]</div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p><strong>Existence.</strong> Let \\(d = \\inf_{g \\in M} \\|f - g\\|\\). Choose \\(\\{g_n\\} \\subseteq M\\) with \\(\\|f - g_n\\| \\to d\\). By the parallelogram law applied to \\(f - g_m\\) and \\(f - g_n\\):</p>
    \\[\\|g_m - g_n\\|^2 = 2\\|f - g_m\\|^2 + 2\\|f - g_n\\|^2 - \\|2f - g_m - g_n\\|^2 = 2\\|f - g_m\\|^2 + 2\\|f - g_n\\|^2 - 4\\left\\|f - \\frac{g_m + g_n}{2}\\right\\|^2.\\]
    <p>Since \\(\\frac{g_m+g_n}{2} \\in M\\), the last term is \\(\\geq 4d^2\\). So \\(\\|g_m - g_n\\|^2 \\leq 2\\|f-g_m\\|^2 + 2\\|f-g_n\\|^2 - 4d^2 \\to 0\\). Thus \\(\\{g_n\\}\\) is Cauchy, and by completeness, \\(g_n \\to f_M \\in M\\) (since \\(M\\) is closed).</p>
    <p><strong>Orthogonality.</strong> For any \\(g \\in M\\) and \\(t \\in \\mathbb{R}\\), \\(f_M + tg \\in M\\), so</p>
    \\[d^2 \\leq \\|f - f_M - tg\\|^2 = d^2 - 2t \\operatorname{Re}\\langle f - f_M, g\\rangle + t^2\\|g\\|^2.\\]
    <p>This gives \\(-2t\\operatorname{Re}\\langle f-f_M, g\\rangle + t^2\\|g\\|^2 \\geq 0\\) for all \\(t\\), which forces \\(\\operatorname{Re}\\langle f-f_M, g\\rangle = 0\\). Replacing \\(g\\) by \\(ig\\) (in the complex case) gives \\(\\operatorname{Im}\\langle f-f_M,g\\rangle = 0\\).</p>
    <p><strong>Uniqueness.</strong> If \\(f_{M}'\\) also works, then \\(f_M - f_M' \\in M\\) and \\(\\langle f_M - f_M', f_M - f_M' \\rangle = \\langle f - f_M', f_M - f_M' \\rangle - \\langle f - f_M, f_M - f_M' \\rangle = 0\\). \\(\\blacksquare\\)</p></div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 9.14 (Orthogonal Projection Operator)</div>
    <div class="env-body"><p>The map \\(P_M: H \\to M\\) defined by \\(P_M f = f_M\\) is called the <strong>orthogonal projection</strong> onto \\(M\\). It satisfies:</p>
    <ol>
        <li>\\(P_M\\) is linear and bounded with \\(\\|P_M\\| = 1\\) (if \\(M \\neq \\{0\\}\\)).</li>
        <li>\\(P_M^2 = P_M\\) (idempotent).</li>
        <li>\\(P_M^* = P_M\\) (self-adjoint): \\(\\langle P_M f, g \\rangle = \\langle f, P_M g \\rangle\\).</li>
        <li>\\(\\ker(P_M) = M^\\perp\\) and \\(\\operatorname{ran}(P_M) = M\\).</li>
    </ol></div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.15 (Orthogonal Decomposition)</div>
    <div class="env-body"><p>If \\(M\\) is a closed subspace of a Hilbert space \\(H\\), then</p>
    \\[H = M \\oplus M^\\perp,\\]
    <p>meaning every \\(f \\in H\\) can be uniquely written as \\(f = f_M + f_{M^\\perp}\\) with \\(f_M \\in M\\) and \\(f_{M^\\perp} \\in M^\\perp\\).</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 9.16 (Projection onto Constant Functions)</div>
    <div class="env-body"><p>Let \\(M = \\{\\text{constant functions}\\} \\subseteq L^2([0,1])\\). For \\(f \\in L^2([0,1])\\), the projection is</p>
    \\[P_M f = \\langle f, 1 \\rangle \\cdot \\frac{1}{\\|1\\|^2} = \\int_0^1 f(x) \\, dx,\\]
    <p>which is the average value of \\(f\\). The error \\(f - P_M f\\) is the mean-zero part.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-projection-2d"></div>
<div class="viz-placeholder" data-viz="viz-best-approximation"></div>`,
            visualizations: [
                {
                    id: 'viz-projection-2d',
                    title: 'Orthogonal Projection in \u211D\u00B2',
                    description: 'Drag the vector f to see its orthogonal projection onto the subspace M (a line through the origin). The residual f - Pf is always perpendicular to M.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 400, scale: 50});

                        var ptF = viz.addDraggable('f', 3, 3, viz.colors.blue);
                        var angle = Math.PI / 6;

                        var sliderAngle = VizEngine.createSlider(controls, 'Subspace angle', 0, 3.1, 0.52, 0.05, function(v) { angle = v; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var dx = Math.cos(angle);
                            var dy = Math.sin(angle);

                            // Draw subspace M (line through origin)
                            viz.drawLine(-6 * dx, -6 * dy, 6 * dx, 6 * dy, viz.colors.purple, 2);
                            viz.drawText('M', 5 * dx + 0.3, 5 * dy + 0.3, viz.colors.purple, 14);

                            // Compute projection
                            var fx = ptF.x, fy = ptF.y;
                            var dot = fx * dx + fy * dy;
                            var px = dot * dx;
                            var py = dot * dy;

                            // Draw f
                            viz.drawVector(0, 0, fx, fy, viz.colors.blue, 'f');
                            // Draw projection
                            viz.drawVector(0, 0, px, py, viz.colors.green, 'Pf');
                            // Draw residual
                            viz.drawSegment(fx, fy, px, py, viz.colors.red, 2, true);
                            viz.drawText('f - Pf', (fx + px) / 2 + 0.4, (fy + py) / 2 + 0.3, viz.colors.red, 12);

                            // Right angle marker
                            var rSize = 0.25;
                            var nx = -(fy - py), ny = (fx - px);
                            var nLen = Math.sqrt(nx * nx + ny * ny);
                            if (nLen > 0.01) {
                                nx = nx / nLen * rSize;
                                ny = ny / nLen * rSize;
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 1;
                                var p1 = viz.toScreen(px + nx, py + ny);
                                var p2 = viz.toScreen(px + nx + dx * rSize, py + ny + dy * rSize);
                                var p3 = viz.toScreen(px + dx * rSize, py + dy * rSize);
                                ctx.beginPath();
                                ctx.moveTo(p1[0], p1[1]);
                                ctx.lineTo(p2[0], p2[1]);
                                ctx.lineTo(p3[0], p3[1]);
                                ctx.stroke();
                            }

                            // Display info
                            var dist = Math.sqrt((fx - px) * (fx - px) + (fy - py) * (fy - py));
                            var ctx2 = viz.ctx;
                            ctx2.fillStyle = viz.colors.white;
                            ctx2.font = '13px -apple-system,sans-serif';
                            ctx2.textAlign = 'left';
                            ctx2.fillText('||f - Pf|| = ' + dist.toFixed(3), 12, 22);
                            ctx2.fillText('\u27E8f-Pf, Pf\u27E9 = ' + ((fx - px) * px + (fy - py) * py).toFixed(4), 12, 40);

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                    }
                },
                {
                    id: 'viz-best-approximation',
                    title: 'Best Approximation by Trigonometric Polynomials',
                    description: 'Approximate a function in L\u00B2 by its Fourier partial sums. The projection minimizes the L\u00B2 distance.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 380, scale: 35});
                        viz.originY = viz.height * 0.5;
                        viz.originX = viz.width * 0.5;

                        var nTerms = 1;
                        var funcChoice = 0;

                        VizEngine.createSlider(controls, 'Terms N = ', 1, 15, 1, 1, function(v) { nTerms = Math.round(v); });
                        VizEngine.createButton(controls, 'Square Wave', function() { funcChoice = 0; });
                        VizEngine.createButton(controls, 'Sawtooth', function() { funcChoice = 1; });
                        VizEngine.createButton(controls, '|x|', function() { funcChoice = 2; });

                        function targetFunc(x) {
                            if (funcChoice === 0) {
                                // square wave
                                var xMod = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
                                return xMod < Math.PI ? 1 : -1;
                            } else if (funcChoice === 1) {
                                // sawtooth
                                var xMod2 = ((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
                                return xMod2 / Math.PI;
                            } else {
                                // |x| on [-pi, pi]
                                var xMod3 = ((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
                                return Math.abs(xMod3);
                            }
                        }

                        // Compute Fourier coefficients numerically
                        function fourierApprox(x, N) {
                            var a0 = 0;
                            var M = 500;
                            var dxx = 2 * Math.PI / M;
                            for (var i = 0; i < M; i++) {
                                var xi = -Math.PI + (i + 0.5) * dxx;
                                a0 += targetFunc(xi) * dxx;
                            }
                            a0 /= (2 * Math.PI);
                            var result = a0;
                            for (var nn = 1; nn <= N; nn++) {
                                var an = 0, bn = 0;
                                for (var i2 = 0; i2 < M; i2++) {
                                    var xi2 = -Math.PI + (i2 + 0.5) * dxx;
                                    an += targetFunc(xi2) * Math.cos(nn * xi2) * dxx;
                                    bn += targetFunc(xi2) * Math.sin(nn * xi2) * dxx;
                                }
                                an /= Math.PI;
                                bn /= Math.PI;
                                result += an * Math.cos(nn * x) + bn * Math.sin(nn * x);
                            }
                            return result;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -Math.PI;
                            var xMax = Math.PI;

                            // Target function
                            viz.drawFunction(function(x) { return targetFunc(x); }, xMin, xMax, viz.colors.white, 2, 500);
                            // Fourier approximation
                            viz.drawFunction(function(x) { return fourierApprox(x, nTerms); }, xMin, xMax, viz.colors.blue, 2.5);

                            // Shaded error
                            viz.shadeBetween(
                                function(x) { return targetFunc(x); },
                                function(x) { return fourierApprox(x, nTerms); },
                                xMin, xMax,
                                viz.colors.red + '22'
                            );

                            // Compute L2 error
                            var errSq = 0;
                            var steps = 300;
                            var ddx = (xMax - xMin) / steps;
                            for (var i = 0; i < steps; i++) {
                                var xx = xMin + (i + 0.5) * ddx;
                                var diff = targetFunc(xx) - fourierApprox(xx, nTerms);
                                errSq += diff * diff * ddx;
                            }

                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('f(x)', 12, 18);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('S_' + nTerms + '(x) (Fourier partial sum)', 12, 36);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('L\u00B2 error: ||f - S_N||\u00B2 = ' + errSq.toFixed(4), 12, 54);
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(M = \\operatorname{span}\\{\\sin(x)\\} \\subseteq L^2([-\\pi,\\pi])\\). Find the orthogonal projection of \\(f(x) = x\\) onto \\(M\\).',
                    hint: 'Use \\(P_M f = \\frac{\\langle f, \\sin \\rangle}{\\|\\sin\\|^2} \\sin\\). Compute \\(\\int_{-\\pi}^{\\pi} x \\sin(x) \\, dx\\) by integration by parts.',
                    solution: '\\(\\langle x, \\sin x \\rangle = \\int_{-\\pi}^{\\pi} x \\sin x \\, dx = [-x\\cos x]_{-\\pi}^{\\pi} + \\int_{-\\pi}^{\\pi} \\cos x \\, dx = -\\pi\\cos\\pi + (-\\pi)\\cos(-\\pi) + 0 = \\pi + \\pi = 2\\pi\\). \\(\\|\\sin\\|^2 = \\int_{-\\pi}^{\\pi} \\sin^2 x \\, dx = \\pi\\). So \\(P_M f = \\frac{2\\pi}{\\pi} \\sin x = 2\\sin x\\).'
                },
                {
                    question: 'Show that for an orthogonal projection \\(P\\), \\(\\|Pf\\|^2 + \\|f - Pf\\|^2 = \\|f\\|^2\\) for all \\(f\\).',
                    hint: 'Use the Pythagorean theorem with \\(f = Pf + (f - Pf)\\) and the fact that \\(Pf \\perp (f - Pf)\\).',
                    solution: 'Since \\(Pf \\in M\\) and \\(f - Pf \\in M^\\perp\\), these two components are orthogonal. By the Pythagorean theorem, \\(\\|f\\|^2 = \\|Pf + (f - Pf)\\|^2 = \\|Pf\\|^2 + \\|f - Pf\\|^2\\).'
                },
                {
                    question: 'Prove that the orthogonal projection \\(P_M\\) is the unique bounded linear operator satisfying \\(P^2 = P\\) and \\(P^* = P\\) with \\(\\operatorname{ran}(P) = M\\).',
                    hint: 'If \\(Q\\) is another such operator, show \\(\\ker(Q) = M^\\perp\\) and use uniqueness of the orthogonal decomposition.',
                    solution: 'If \\(P^2 = P = P^*\\) and \\(\\operatorname{ran}(P) = M\\), then for \\(f \\in \\ker(P)\\) and \\(g \\in M\\), write \\(g = Ph\\). Then \\(\\langle f, g \\rangle = \\langle f, Ph \\rangle = \\langle Pf, h \\rangle = 0\\), so \\(\\ker(P) \\subseteq M^\\perp\\). Conversely, if \\(f \\in M^\\perp\\), then \\(\\langle Pf, g \\rangle = \\langle f, Pg \\rangle = \\langle f, g \\rangle = 0\\) for all \\(g \\in M\\), so \\(Pf \\in M \\cap M^\\perp = \\{0\\}\\). Thus \\(\\ker(P) = M^\\perp\\), and \\(H = M \\oplus M^\\perp\\) determines \\(P\\) uniquely.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Orthonormal Bases
        // ============================================================
        {
            id: 'ch09-sec04',
            title: 'Orthonormal Bases',
            content: `
<p class="section-bridge"><em>In finite dimensions, every inner product space has an orthonormal basis. In infinite dimensions, the Gram-Schmidt process still works, but completeness of the space is needed to ensure that the basis "spans" the entire space. An orthonormal basis for \\(L^2\\) gives the definitive framework for Fourier expansions.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define orthonormal systems and orthonormal bases, describe the Gram-Schmidt process, prove that \\(L^2[a,b]\\) is separable, and construct explicit orthonormal bases (trigonometric, Legendre, Hermite).</p>
<h2>Orthonormal Bases</h2>
<p>Orthogonal sets are most convenient when each element has unit norm. This leads to the notion of an orthonormal system, which generalizes the standard basis of \\(\\mathbb{R}^n\\) to infinite-dimensional Hilbert spaces.</p>

<div class="env-block definition">
    <div class="env-title">Definition 9.17 (Orthonormal System)</div>
    <div class="env-body"><p>A set \\(\\{e_\\alpha\\}_{\\alpha \\in A}\\) in a Hilbert space \\(H\\) is <strong>orthonormal</strong> if</p>
    \\[\\langle e_\\alpha, e_\\beta \\rangle = \\delta_{\\alpha\\beta} = \\begin{cases} 1 & \\alpha = \\beta, \\\\ 0 & \\alpha \\neq \\beta. \\end{cases}\\]</div>
</div>

<div class="env-block example">
    <div class="env-title">Example 9.18 (Normalized Trigonometric System)</div>
    <div class="env-body"><p>The set \\(\\left\\{\\frac{1}{\\sqrt{2\\pi}}, \\frac{\\cos(nx)}{\\sqrt{\\pi}}, \\frac{\\sin(nx)}{\\sqrt{\\pi}} : n \\geq 1\\right\\}\\) is orthonormal in \\(L^2([-\\pi, \\pi])\\).</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 9.19 (Complex Exponentials)</div>
    <div class="env-body"><p>The set \\(\\{e_n(x) = \\frac{1}{\\sqrt{2\\pi}} e^{inx} : n \\in \\mathbb{Z}\\}\\) is orthonormal in \\(L^2([-\\pi,\\pi])\\). Indeed,</p>
    \\[\\langle e_m, e_n \\rangle = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} e^{i(m-n)x} \\, dx = \\delta_{mn}.\\]</div>
</div>

<h3>Gram-Schmidt Orthogonalization</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.20 (Gram-Schmidt Process)</div>
    <div class="env-body"><p>Let \\(\\{f_1, f_2, \\ldots\\}\\) be a linearly independent set in a Hilbert space. Define</p>
    \\[e_1 = \\frac{f_1}{\\|f_1\\|}, \\qquad e_n = \\frac{f_n - \\sum_{k=1}^{n-1} \\langle f_n, e_k \\rangle e_k}{\\|f_n - \\sum_{k=1}^{n-1} \\langle f_n, e_k \\rangle e_k\\|}.\\]
    <p>Then \\(\\{e_1, e_2, \\ldots\\}\\) is orthonormal, and \\(\\operatorname{span}\\{e_1, \\ldots, e_n\\} = \\operatorname{span}\\{f_1, \\ldots, f_n\\}\\) for all \\(n\\).</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 9.21 (Legendre Polynomials)</div>
    <div class="env-body"><p>Applying Gram-Schmidt to \\(\\{1, x, x^2, x^3, \\ldots\\}\\) in \\(L^2([-1,1])\\) produces the <strong>Legendre polynomials</strong> (after normalization). The first few are:</p>
    \\[P_0(x) = 1, \\quad P_1(x) = x, \\quad P_2(x) = \\tfrac{1}{2}(3x^2 - 1), \\quad P_3(x) = \\tfrac{1}{2}(5x^3 - 3x).\\]</div>
</div>

<h3>Bessel's Inequality</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.22 (Bessel's Inequality)</div>
    <div class="env-body"><p>Let \\(\\{e_n\\}_{n=1}^\\infty\\) be an orthonormal sequence in \\(H\\). For any \\(f \\in H\\),</p>
    \\[\\sum_{n=1}^\\infty |\\langle f, e_n \\rangle|^2 \\leq \\|f\\|^2.\\]
    <p>The numbers \\(\\hat{f}(n) = \\langle f, e_n \\rangle\\) are called the <strong>Fourier coefficients</strong> of \\(f\\).</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>For any \\(N\\), let \\(S_N = \\sum_{n=1}^N \\langle f, e_n \\rangle e_n\\). Then \\(f - S_N \\perp e_k\\) for \\(k = 1, \\ldots, N\\) (verify!). By Pythagoras,</p>
    \\[\\|f\\|^2 = \\|S_N\\|^2 + \\|f - S_N\\|^2 \\geq \\|S_N\\|^2 = \\sum_{n=1}^N |\\langle f, e_n \\rangle|^2.\\]
    <p>Since this holds for all \\(N\\), the series converges and satisfies the inequality. \\(\\blacksquare\\)</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body"><p>Bessel's inequality tells us that for any \\(f \\in L^2\\), the sequence of Fourier coefficients \\((\\langle f, e_n \\rangle)_{n \\geq 1}\\) belongs to \\(\\ell^2\\). Equality in Bessel's inequality is <strong>Parseval's identity</strong>, which we study in the next section.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-gram-schmidt"></div>`,
            visualizations: [
                {
                    id: 'viz-gram-schmidt',
                    title: 'Gram-Schmidt Orthogonalization',
                    description: 'Watch the Gram-Schmidt process turn a set of linearly independent vectors into an orthonormal set.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 400, scale: 55});

                        var f1 = viz.addDraggable('f1', 2, 0.5, viz.colors.orange);
                        var f2 = viz.addDraggable('f2', 1, 2.5, viz.colors.yellow);

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var v1x = f1.x, v1y = f1.y;
                            var v2x = f2.x, v2y = f2.y;

                            // Step 1: e1 = f1 / ||f1||
                            var norm1 = Math.sqrt(v1x * v1x + v1y * v1y);
                            if (norm1 < 0.01) norm1 = 0.01;
                            var e1x = v1x / norm1, e1y = v1y / norm1;

                            // Step 2: orthogonalize f2 against e1
                            var proj = v2x * e1x + v2y * e1y;
                            var orth2x = v2x - proj * e1x;
                            var orth2y = v2y - proj * e1y;
                            var norm2 = Math.sqrt(orth2x * orth2x + orth2y * orth2y);
                            if (norm2 < 0.01) norm2 = 0.01;
                            var e2x = orth2x / norm2, e2y = orth2y / norm2;

                            // Draw original vectors (faded)
                            viz.drawVector(0, 0, v1x, v1y, viz.colors.orange + '88', 'f\u2081');
                            viz.drawVector(0, 0, v2x, v2y, viz.colors.yellow + '88', 'f\u2082');

                            // Draw projection of f2 onto e1
                            viz.drawSegment(v2x, v2y, proj * e1x, proj * e1y, viz.colors.red, 1.5, true);
                            viz.drawPoint(proj * e1x, proj * e1y, viz.colors.red, 'proj', 3);

                            // Draw orthonormal vectors
                            viz.drawVector(0, 0, e1x * 2, e1y * 2, viz.colors.blue, 'e\u2081', 2.5);
                            viz.drawVector(0, 0, e2x * 2, e2y * 2, viz.colors.green, 'e\u2082', 2.5);

                            // Verify orthogonality
                            var dotProduct = e1x * e2x + e1y * e2y;

                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Gram-Schmidt: f\u2081, f\u2082 \u2192 e\u2081, e\u2082', 12, 18);
                            ctx.fillText('\u27E8e\u2081, e\u2082\u27E9 = ' + dotProduct.toFixed(6), 12, 36);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('||e\u2081|| = 1, ||e\u2082|| = 1', 12, 54);

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    question: 'Apply the Gram-Schmidt process to \\(\\{1, x, x^2\\}\\) in \\(L^2([0,1])\\) to produce an orthonormal set \\(\\{e_0, e_1, e_2\\}\\).',
                    hint: 'Start with \\(e_0 = 1/\\|1\\| = 1\\). For \\(e_1\\), subtract the projection of \\(x\\) onto \\(e_0\\) and normalize. Use \\(\\int_0^1 x \\, dx = 1/2\\) and \\(\\int_0^1 x^2 \\, dx = 1/3\\).',
                    solution: '\\(e_0 = 1\\) (since \\(\\|1\\| = 1\\)). \\(x - \\langle x, 1\\rangle \\cdot 1 = x - 1/2\\). \\(\\|x - 1/2\\|^2 = \\int_0^1 (x-1/2)^2 \\, dx = 1/12\\). So \\(e_1 = \\sqrt{12}(x - 1/2) = 2\\sqrt{3}(x - 1/2)\\). For \\(e_2\\): compute \\(x^2 - \\langle x^2, e_0\\rangle e_0 - \\langle x^2, e_1\\rangle e_1 = x^2 - 1/3 - 2\\sqrt{3}\\int_0^1 x^2(2\\sqrt{3})(x-1/2)dx \\cdot (2\\sqrt{3})(x-1/2)\\). After calculation, \\(\\langle x^2, e_1\\rangle = 2\\sqrt{3}\\int_0^1 x^2(x-1/2)dx = 2\\sqrt{3}(1/4 - 1/6) = 2\\sqrt{3}/12 = \\sqrt{3}/6\\). So the orthogonal component is \\(x^2 - 1/3 - (\\sqrt{3}/6)(2\\sqrt{3})(x-1/2) = x^2 - x + 1/6\\). Normalizing: \\(\\|x^2-x+1/6\\|^2 = 1/180\\), giving \\(e_2 = 6\\sqrt{5}(x^2 - x + 1/6)\\).'
                },
                {
                    question: 'Let \\(\\{e_n\\}_{n=1}^\\infty\\) be orthonormal in \\(H\\) and \\(f \\in H\\). Show that \\(\\sum_{n=1}^N \\langle f, e_n \\rangle e_n\\) is the orthogonal projection of \\(f\\) onto \\(\\operatorname{span}\\{e_1, \\ldots, e_N\\}\\).',
                    hint: 'Verify that \\(f - \\sum \\langle f, e_n \\rangle e_n\\) is orthogonal to each \\(e_k\\).',
                    solution: 'Let \\(S_N = \\sum_{n=1}^N \\langle f, e_n \\rangle e_n\\). For \\(1 \\leq k \\leq N\\): \\(\\langle f - S_N, e_k \\rangle = \\langle f, e_k \\rangle - \\sum_n \\langle f, e_n \\rangle \\langle e_n, e_k \\rangle = \\langle f, e_k \\rangle - \\langle f, e_k \\rangle = 0\\). Since \\(S_N \\in \\operatorname{span}\\{e_1,\\ldots,e_N\\}\\) and \\(f - S_N \\perp\\) this span, by uniqueness of the orthogonal projection, \\(S_N = P_M f\\).'
                },
                {
                    question: "Use Bessel's inequality to show that for any \\(f \\in L^2([-\\pi,\\pi])\\), the Fourier coefficients satisfy \\(\\langle f, e_n \\rangle \\to 0\\) as \\(|n| \\to \\infty\\) (Riemann-Lebesgue for L\u00B2).",
                    hint: 'If \\(\\sum |a_n|^2 < \\infty\\), what can you say about the individual terms?',
                    solution: "By Bessel's inequality, \\(\\sum_{n \\in \\mathbb{Z}} |\\langle f, e_n \\rangle|^2 \\leq \\|f\\|^2 < \\infty\\). Since the series converges, its terms must tend to zero: \\(|\\langle f, e_n \\rangle|^2 \\to 0\\), hence \\(\\langle f, e_n \\rangle \\to 0\\) as \\(|n| \\to \\infty\\). This is the Riemann-Lebesgue lemma restricted to \\(L^2\\)."
                }
            ]
        },

        // ============================================================
        // SECTION 5: Parseval's Identity & Completeness
        // ============================================================
        {
            id: 'ch09-sec05',
            title: "Parseval's Identity & Completeness",
            content: `
<p class="section-bridge"><em>Parseval's identity is the infinite-dimensional Pythagorean theorem: the "energy" (squared norm) of a function equals the sum of the squared magnitudes of its Fourier coefficients. This identity establishes a perfect correspondence between \\(L^2\\) and the sequence space \\(\\ell^2\\).</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Prove Bessel's inequality and Parseval's identity, establish the \\(L^2 \\cong \\ell^2\\) isomorphism, and characterize completeness of an orthonormal system.</p>
<h2>Parseval's Identity & Completeness</h2>
<p>Bessel's inequality becomes an equality precisely when the orthonormal system is "large enough" to capture all of \\(H\\). This is the notion of <strong>completeness</strong> for an orthonormal system.</p>

<div class="env-block definition">
    <div class="env-title">Definition 9.23 (Complete Orthonormal System)</div>
    <div class="env-body"><p>An orthonormal set \\(\\{e_\\alpha\\}_{\\alpha \\in A}\\) in a Hilbert space \\(H\\) is <strong>complete</strong> (or a <strong>Hilbert basis</strong>, or <strong>maximal orthonormal</strong>) if any of the following equivalent conditions holds:</p>
    <ol>
        <li>The only vector orthogonal to all \\(e_\\alpha\\) is \\(0\\): if \\(\\langle f, e_\\alpha \\rangle = 0\\) for all \\(\\alpha\\), then \\(f = 0\\).</li>
        <li>\\(\\overline{\\operatorname{span}}\\{e_\\alpha\\} = H\\) (the closed linear span is all of \\(H\\)).</li>
        <li>Parseval's identity holds for all \\(f \\in H\\).</li>
    </ol></div>
</div>

<div class="env-block remark">
    <div class="env-title">Warning</div>
    <div class="env-body"><p>"Complete" here means <em>maximal as an orthonormal set</em>, not completeness of the space. Every Hilbert space (being complete as a metric space) has a complete orthonormal system by Zorn's lemma.</p></div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.24 (Parseval's Identity)</div>
    <div class="env-body"><p>Let \\(\\{e_n\\}_{n=1}^\\infty\\) be a <strong>complete</strong> orthonormal system in a separable Hilbert space \\(H\\). Then for all \\(f \\in H\\):</p>
    \\[\\|f\\|^2 = \\sum_{n=1}^\\infty |\\langle f, e_n \\rangle|^2 \\qquad \\text{(Parseval's identity)}\\]
    <p>and</p>
    \\[f = \\sum_{n=1}^\\infty \\langle f, e_n \\rangle e_n \\qquad \\text{(Fourier expansion, convergence in } H\\text{)}.\\]
    <p>More generally, for all \\(f, g \\in H\\):</p>
    \\[\\langle f, g \\rangle = \\sum_{n=1}^\\infty \\langle f, e_n \\rangle \\overline{\\langle g, e_n \\rangle}.\\]</div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p><strong>Fourier expansion.</strong> Let \\(S_N = \\sum_{n=1}^N \\langle f, e_n \\rangle e_n\\). We showed that \\(S_N\\) is the projection of \\(f\\) onto \\(V_N = \\operatorname{span}\\{e_1, \\ldots, e_N\\}\\). By completeness, \\(\\bigcup V_N\\) is dense in \\(H\\), so for any \\(\\epsilon > 0\\) there exists \\(g \\in V_N\\) (for large enough \\(N\\)) with \\(\\|f - g\\| < \\epsilon\\). Since \\(S_N\\) is the best approximation from \\(V_N\\),</p>
    \\[\\|f - S_N\\| \\leq \\|f - g\\| < \\epsilon.\\]
    <p>So \\(S_N \\to f\\).</p>
    <p><strong>Parseval.</strong> From the Pythagorean theorem, \\(\\|f\\|^2 = \\|S_N\\|^2 + \\|f - S_N\\|^2\\). As \\(N \\to \\infty\\), \\(\\|f - S_N\\| \\to 0\\), so \\(\\|f\\|^2 = \\lim \\|S_N\\|^2 = \\sum |\\langle f, e_n\\rangle|^2\\).</p>
    <p><strong>Generalized Parseval.</strong> Use the polarization identity and the previous result. \\(\\blacksquare\\)</p></div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.25 (Completeness of Trigonometric System)</div>
    <div class="env-body"><p>The complex exponentials \\(\\{e_n(x) = \\frac{1}{\\sqrt{2\\pi}} e^{inx}\\}_{n \\in \\mathbb{Z}}\\) form a <strong>complete</strong> orthonormal system in \\(L^2([-\\pi,\\pi])\\). Equivalently, the normalized trigonometric system is complete.</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body"><p>This deep result says: every \\(f \\in L^2([-\\pi,\\pi])\\) equals its Fourier series in the \\(L^2\\) sense. The proof uses the density of trigonometric polynomials (or continuous functions) in \\(L^2\\), combined with approximation by convolution kernels (Fej\u00E9r's theorem).</p></div>
</div>

<h3>Isomorphism with \\(\\ell^2\\)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.26 (Riesz-Fischer Isomorphism)</div>
    <div class="env-body"><p>Let \\(\\{e_n\\}_{n=1}^\\infty\\) be a complete orthonormal system in a separable Hilbert space \\(H\\). The map</p>
    \\[\\Phi: H \\to \\ell^2, \\qquad \\Phi(f) = (\\langle f, e_1 \\rangle, \\langle f, e_2 \\rangle, \\ldots)\\]
    <p>is an <strong>isometric isomorphism</strong> of Hilbert spaces. That is:</p>
    <ol>
        <li>\\(\\Phi\\) is linear and bijective.</li>
        <li>\\(\\|\\Phi(f)\\|_{\\ell^2} = \\|f\\|_H\\) (isometry, by Parseval).</li>
        <li>\\(\\langle \\Phi(f), \\Phi(g) \\rangle_{\\ell^2} = \\langle f, g \\rangle_H\\) (inner product preservation).</li>
    </ol>
    <p>In particular, <strong>all separable infinite-dimensional Hilbert spaces are isometrically isomorphic to \\(\\ell^2\\)</strong>.</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p><strong>Linearity</strong> is clear. <strong>Isometry</strong> is Parseval's identity. <strong>Injectivity</strong>: if \\(\\Phi(f) = 0\\), then all Fourier coefficients vanish, so \\(f = 0\\) by completeness.</p>
    <p><strong>Surjectivity</strong>: Given \\((c_n) \\in \\ell^2\\), define \\(S_N = \\sum_{n=1}^N c_n e_n\\). By Pythagoras, \\(\\|S_M - S_N\\|^2 = \\sum_{n=N+1}^M |c_n|^2 \\to 0\\), so \\(\\{S_N\\}\\) is Cauchy. By completeness of \\(H\\), \\(S_N \\to f\\) for some \\(f \\in H\\). Then \\(\\langle f, e_n \\rangle = c_n\\). \\(\\blacksquare\\)</p></div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 9.27</div>
    <div class="env-body"><p>The spaces \\(L^2([-\\pi,\\pi])\\), \\(L^2([0,1])\\), and \\(\\ell^2\\) are all isometrically isomorphic as Hilbert spaces.</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 9.28 (Parseval for a Specific Function)</div>
    <div class="env-body"><p>The Fourier series of \\(f(x) = x\\) on \\([-\\pi,\\pi]\\) has coefficients \\(a_n = 0\\) and \\(b_n = \\frac{2(-1)^{n+1}}{n}\\). Parseval's identity gives:</p>
    \\[\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^2 \\, dx = \\sum_{n=1}^\\infty \\frac{4}{n^2},\\]
    \\[\\frac{2\\pi^2}{3} = 4 \\sum_{n=1}^\\infty \\frac{1}{n^2}, \\qquad \\text{hence } \\sum_{n=1}^\\infty \\frac{1}{n^2} = \\frac{\\pi^2}{6}.\\]
    <p>This is the famous <strong>Basel problem</strong>, solved using Fourier analysis!</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-parseval-convergence"></div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 10</div>
    <div class="env-body">
        <p>The Riesz representation theorem for Hilbert spaces says that every bounded linear functional on \\(L^2\\) is given by inner product with a fixed element. Chapter 10 extends this idea to all \\(L^p\\) spaces: the dual of \\(L^p\\) is \\(L^q\\) (where \\(1/p + 1/q = 1\\)). Understanding duality is essential for weak convergence, variational methods, and the distribution theory that underpins modern PDE theory.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-l2-ell2-isomorphism"></div>`,
            visualizations: [
                {
                    id: 'viz-parseval-convergence',
                    title: "Parseval's Identity: Energy Conservation",
                    description: 'Watch how the sum of squared Fourier coefficients converges to ||f||\u00B2 as more terms are added.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 380, scale: 1});
                        viz.originX = 60;
                        viz.originY = viz.height - 50;

                        var maxN = 20;
                        var funcChoice = 0;

                        VizEngine.createSlider(controls, 'Max terms', 5, 50, 20, 1, function(v) { maxN = Math.round(v); });
                        VizEngine.createButton(controls, 'f(x) = x', function() { funcChoice = 0; });
                        VizEngine.createButton(controls, 'f(x) = |x|', function() { funcChoice = 1; });
                        VizEngine.createButton(controls, 'Square wave', function() { funcChoice = 2; });

                        function computeCoeffs(N) {
                            var M = 500;
                            var dx = 2 * Math.PI / M;
                            var normSq = 0;
                            var coeffsSq = [];

                            for (var i = 0; i < M; i++) {
                                var x = -Math.PI + (i + 0.5) * dx;
                                var fx;
                                if (funcChoice === 0) fx = x;
                                else if (funcChoice === 1) fx = Math.abs(x);
                                else fx = x < 0 ? -1 : 1;
                                normSq += fx * fx * dx;
                            }
                            normSq /= (2 * Math.PI);  // using normalized ONS

                            for (var n = -N; n <= N; n++) {
                                var cr = 0, ci = 0;
                                for (var i2 = 0; i2 < M; i2++) {
                                    var x2 = -Math.PI + (i2 + 0.5) * dx;
                                    var fx2;
                                    if (funcChoice === 0) fx2 = x2;
                                    else if (funcChoice === 1) fx2 = Math.abs(x2);
                                    else fx2 = x2 < 0 ? -1 : 1;
                                    cr += fx2 * Math.cos(n * x2) * dx;
                                    ci += fx2 * Math.sin(n * x2) * dx;  // for e^{-inx}
                                }
                                cr /= (2 * Math.PI);
                                ci /= (2 * Math.PI);
                                coeffsSq.push(cr * cr + ci * ci);
                            }

                            return { normSq: normSq, coeffsSq: coeffsSq };
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var data = computeCoeffs(maxN);
                            var normSq = data.normSq;
                            var coeffs = data.coeffsSq;

                            // Plot bar chart of partial sums
                            var cumulative = [];
                            var sum = 0;
                            for (var i = 0; i < coeffs.length; i++) {
                                sum += coeffs[i];
                                cumulative.push(sum);
                            }

                            var plotW = viz.width - 100;
                            var plotH = viz.height - 100;
                            var barW = Math.max(2, plotW / coeffs.length - 1);
                            var maxVal = Math.max(normSq * 1.1, sum * 1.1);
                            if (maxVal < 0.01) maxVal = 1;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(60, 30);
                            ctx.lineTo(60, viz.height - 50);
                            ctx.lineTo(viz.width - 30, viz.height - 50);
                            ctx.stroke();

                            // ||f||^2 line
                            var targetY = (viz.height - 50) - (normSq / maxVal) * plotH;
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(60, targetY);
                            ctx.lineTo(viz.width - 30, targetY);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.red;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('||f||\u00B2 = ' + normSq.toFixed(4), viz.width - 35, targetY - 6);

                            // Cumulative sum as step function
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j < cumulative.length; j++) {
                                var bx = 60 + (j / coeffs.length) * plotW;
                                var by = (viz.height - 50) - (cumulative[j] / maxVal) * plotH;
                                if (j === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
                            }
                            ctx.stroke();

                            // Bar chart of individual |c_n|^2
                            for (var k = 0; k < coeffs.length; k++) {
                                var bx2 = 60 + (k / coeffs.length) * plotW;
                                var barH = (coeffs[k] / maxVal) * plotH;
                                ctx.fillStyle = viz.colors.teal + '88';
                                ctx.fillRect(bx2, viz.height - 50 - barH, barW, barH);
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText("Parseval's Identity", viz.width / 2, 20);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.textAlign = 'left';
                            ctx.fillText('Individual |c_n|\u00B2', 70, viz.height - 32);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Cumulative sum \u2211|c_n|\u00B2 = ' + sum.toFixed(4), 70, viz.height - 16);

                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'center';
                            ctx.fillText('n = -' + maxN + ' to ' + maxN, viz.width / 2, viz.height - 2);
                        }

                        viz.animate(function() { draw(); });
                    }
                },
                {
                    id: 'viz-l2-ell2-isomorphism',
                    title: 'L\u00B2 \u2194 \u2113\u00B2 Isomorphism',
                    description: 'A function in L\u00B2 corresponds to its sequence of Fourier coefficients in \u2113\u00B2. Modify the coefficients and see the function change.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 560, height: 380, scale: 30});
                        viz.originY = viz.height * 0.5;
                        viz.originX = viz.width * 0.5;

                        var coeffs = [0, 0, 1, 0, 0];
                        var labels = ['a\u2080', 'b\u2081', 'a\u2081', 'b\u2082', 'a\u2082'];

                        VizEngine.createSlider(controls, 'a\u2080 = ', -2, 2, 0, 0.1, function(v) { coeffs[0] = v; });
                        VizEngine.createSlider(controls, 'b\u2081 (sin) = ', -2, 2, 0, 0.1, function(v) { coeffs[1] = v; });
                        VizEngine.createSlider(controls, 'a\u2081 (cos) = ', -2, 2, 1, 0.1, function(v) { coeffs[2] = v; });
                        VizEngine.createSlider(controls, 'b\u2082 (sin 2x) = ', -2, 2, 0, 0.1, function(v) { coeffs[3] = v; });
                        VizEngine.createSlider(controls, 'a\u2082 (cos 2x) = ', -2, 2, 0, 0.1, function(v) { coeffs[4] = v; });

                        function reconstructed(x) {
                            return coeffs[0] + coeffs[1] * Math.sin(x) + coeffs[2] * Math.cos(x) + coeffs[3] * Math.sin(2 * x) + coeffs[4] * Math.cos(2 * x);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            viz.drawFunction(function(x) { return reconstructed(x); }, -Math.PI, Math.PI, viz.colors.blue, 2.5);

                            // Compute L2 norm squared
                            var normSq = coeffs[0] * coeffs[0] * 2 * Math.PI;
                            for (var i = 1; i < 5; i++) {
                                normSq += coeffs[i] * coeffs[i] * Math.PI;
                            }
                            normSq /= (2 * Math.PI); // normalized

                            // ell2 norm
                            var ell2 = 0;
                            for (var j = 0; j < 5; j++) {
                                ell2 += coeffs[j] * coeffs[j];
                            }

                            // Draw coefficient bar chart in corner
                            var ctx = viz.ctx;
                            var bx0 = viz.width - 140;
                            var by0 = 30;
                            ctx.fillStyle = viz.colors.bg + 'cc';
                            ctx.fillRect(bx0 - 10, by0 - 10, 145, 110);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u2113\u00B2 coefficients', bx0 + 60, by0);

                            for (var k = 0; k < 5; k++) {
                                var barX = bx0 + k * 26;
                                var barH = Math.abs(coeffs[k]) * 25;
                                var barY = by0 + 55;
                                ctx.fillStyle = coeffs[k] >= 0 ? viz.colors.green : viz.colors.red;
                                if (coeffs[k] >= 0) {
                                    ctx.fillRect(barX, barY - barH, 20, barH);
                                } else {
                                    ctx.fillRect(barX, barY, 20, barH);
                                }
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 0.5;
                                ctx.strokeRect(barX, barY - 25, 20, 50);
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(labels[k], barX + 10, barY + 40);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('f(x) = a\u2080 + b\u2081sin(x) + a\u2081cos(x) + b\u2082sin(2x) + a\u2082cos(2x)', 12, 18);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('||\u03A6(f)||\u00B2_{\u2113\u00B2} = ' + ell2.toFixed(3), 12, 36);
                        }

                        viz.animate(function() { draw(); });
                    }
                }
            ],
            exercises: [
                {
                    question: "Use Parseval's identity and the Fourier series of \\(f(x) = x^2\\) on \\([-\\pi,\\pi]\\) to evaluate \\(\\sum_{n=1}^\\infty \\frac{1}{n^4}\\).",
                    hint: 'The Fourier series of \\(x^2\\) is \\(\\frac{\\pi^2}{3} + \\sum_{n=1}^\\infty \\frac{4(-1)^n}{n^2}\\cos(nx)\\). Apply Parseval and compute \\(\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^4 \\, dx\\).',
                    solution: 'The Fourier coefficients of \\(x^2\\) are \\(a_0 = \\pi^2/3\\) and \\(a_n = 4(-1)^n/n^2\\), \\(b_n = 0\\). Parseval: \\(\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^4 \\, dx = \\frac{a_0^2}{2} + \\sum (a_n^2 + b_n^2)/2\\) (with proper normalization). We get \\(\\frac{2\\pi^4}{5} = \\frac{\\pi^4}{9} \\cdot 2\\pi + \\sum \\frac{16}{n^4} \\cdot \\pi\\) (using appropriate normalization). After careful computation: \\(\\frac{\\pi^4}{5} = \\frac{\\pi^4}{9} + \\sum \\frac{16}{n^4}\\). Solving: \\(\\sum 1/n^4 = \\pi^4/90\\).'
                },
                {
                    question: 'Show that if \\(H\\) is a separable Hilbert space with a complete orthonormal system \\(\\{e_n\\}\\), then \\(H\\) is isometrically isomorphic to \\(\\ell^2\\).',
                    hint: 'Define \\(\\Phi(f) = (\\langle f, e_n \\rangle)\\). Show it is well-defined (Bessel), isometric (Parseval), and surjective (Riesz-Fischer).',
                    solution: 'Define \\(\\Phi: H \\to \\ell^2\\) by \\(\\Phi(f) = (\\langle f, e_n \\rangle)_n\\). By Bessel, \\(\\Phi(f) \\in \\ell^2\\). Linearity is clear. By Parseval, \\(\\|\\Phi(f)\\|_{\\ell^2}^2 = \\sum |\\langle f, e_n \\rangle|^2 = \\|f\\|^2\\), so \\(\\Phi\\) is isometric (hence injective). Surjectivity: given \\((c_n) \\in \\ell^2\\), the partial sums \\(S_N = \\sum c_n e_n\\) are Cauchy (by Pythagoras), so \\(S_N \\to f \\in H\\). Then \\(\\langle f, e_n \\rangle = c_n\\), so \\(\\Phi(f) = (c_n)\\).'
                },
                {
                    question: "Suppose \\(\\{e_n\\}\\) is an orthonormal set (not necessarily complete) in a Hilbert space \\(H\\). Show that the following are equivalent: (a) \\(\\{e_n\\}\\) is complete; (b) \\(\\overline{\\operatorname{span}}\\{e_n\\} = H\\); (c) Parseval's identity holds for all \\(f \\in H\\).",
                    hint: 'For (a) implies (b): if \\(\\overline{\\text{span}} \\neq H\\), find a nonzero vector orthogonal to all \\(e_n\\). For (b) implies (c): approximate \\(f\\) by finite linear combinations.',
                    solution: '(a)\\(\\Rightarrow\\)(b): If \\(M = \\overline{\\text{span}}\\{e_n\\} \\neq H\\), then \\(M^\\perp \\neq \\{0\\}\\), so there exists \\(0 \\neq f \\in M^\\perp\\) with \\(\\langle f, e_n \\rangle = 0\\) for all \\(n\\), contradicting (a). (b)\\(\\Rightarrow\\)(c): For any \\(f\\), \\(S_N = \\sum_{n=1}^N \\langle f,e_n\\rangle e_n\\) is the projection onto \\(V_N\\). Since \\(\\bigcup V_N\\) is dense, \\(S_N \\to f\\), so \\(\\|f\\|^2 = \\lim \\|S_N\\|^2 = \\sum |\\langle f,e_n\\rangle|^2\\). (c)\\(\\Rightarrow\\)(a): If \\(\\langle f,e_n\\rangle = 0\\) for all \\(n\\), Parseval gives \\(\\|f\\|^2 = 0\\), so \\(f = 0\\).'
                }
            ]
        }
    ]
});
