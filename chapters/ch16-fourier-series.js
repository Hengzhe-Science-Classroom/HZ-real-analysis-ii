window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'Fourier Series',
    subtitle: 'Decomposing periodic functions into sines and cosines: L\u00B2 convergence and classical results.',
    sections: [
        // ================================================================
        // SECTION 1: Trigonometric System
        // ================================================================
        {
            id: 'ch16-sec01',
            title: 'Trigonometric System',
            content: `

<div class="env-block intuition">
    <div class="env-title">Decomposing Functions into Frequencies</div>
    <div class="env-body">
        <p>All the machinery we have built, measure theory, the Lebesgue integral, \\(L^p\\) spaces, and the \\(L^2\\) Hilbert space structure, now converges on one of the most beautiful applications in all of mathematics: Fourier series. The idea, that any "reasonable" periodic function can be written as a superposition of sines and cosines, originated with Fourier's work on heat conduction in 1807. Making this idea rigorous required the entire measure-theoretic framework of this course. In this chapter, we prove \\(L^2\\) convergence, study pointwise convergence via the Dirichlet kernel, and encounter the Gibbs phenomenon.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Introduce the trigonometric system \\(\\{e^{inx}\\}_{n \\in \\mathbb{Z}}\\), prove orthonormality with respect to the \\(L^2[-\\pi, \\pi]\\) inner product, and establish the basic framework for Fourier expansions.</p>

                <h2>Trigonometric System</h2>

                <p>Fourier analysis rests on a beautifully simple idea: the complex exponentials \\(e^{inx}\\) form an orthonormal basis for the Hilbert space \\(L^2[-\\pi, \\pi]\\). Every square-integrable function can be decomposed into a superposition of pure frequencies, just as white light splits into its spectral colours.</p>

                <h3>The Complex Exponentials</h3>

                <p>For each integer \\(n \\in \\mathbb{Z}\\), define</p>
                \\[
                    e_n(x) = \\frac{1}{\\sqrt{2\\pi}}\\,e^{inx}, \\qquad x \\in [-\\pi, \\pi].
                \\]
                <p>These are \\(2\\pi\\)-periodic functions. The factor \\(1/\\sqrt{2\\pi}\\) is chosen so that each \\(e_n\\) has unit norm in \\(L^2[-\\pi,\\pi]\\).</p>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 16.1 &mdash; Orthonormality</div>
                    <div class="env-body">
                        <p>The system \\(\\{e_n\\}_{n \\in \\mathbb{Z}}\\) is orthonormal in \\(L^2[-\\pi, \\pi]\\):</p>
                        \\[
                            \\langle e_m, e_n \\rangle = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} e^{imx}\\,\\overline{e^{inx}}\\,dx = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} e^{i(m-n)x}\\,dx = \\delta_{mn}.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>If \\(m = n\\), the integrand is \\(1\\), so the integral equals \\(2\\pi\\), and dividing by \\(2\\pi\\) gives \\(1\\). If \\(m \\neq n\\), we compute directly:</p>
                        \\[
                            \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} e^{i(m-n)x}\\,dx = \\frac{1}{2\\pi}\\cdot\\frac{e^{i(m-n)x}}{i(m-n)}\\bigg|_{-\\pi}^{\\pi} = \\frac{e^{i(m-n)\\pi} - e^{-i(m-n)\\pi}}{2\\pi i(m-n)} = \\frac{\\sin((m-n)\\pi)}{(m-n)\\pi} = 0,
                        \\]
                        <p>since \\(m - n\\) is a nonzero integer. \\(\\square\\)</p>
                    </div>
                </div>

                <h3>Real Trigonometric System</h3>

                <p>Equivalently, we can work with the real-valued system. The set</p>
                \\[
                    \\left\\{\\frac{1}{\\sqrt{2\\pi}}\\right\\} \\cup \\left\\{\\frac{\\cos(nx)}{\\sqrt{\\pi}}\\right\\}_{n=1}^{\\infty} \\cup \\left\\{\\frac{\\sin(nx)}{\\sqrt{\\pi}}\\right\\}_{n=1}^{\\infty}
                \\]
                <p>is an orthonormal system in \\(L^2[-\\pi,\\pi]\\). The verification uses the product-to-sum identities and the fact that \\(\\int_{-\\pi}^{\\pi} \\cos(mx)\\sin(nx)\\,dx = 0\\) for all \\(m, n\\).</p>

                <div class="viz-placeholder" data-viz="trig-orthonormality"></div>

                <h3>Trigonometric Polynomials</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.2 &mdash; Trigonometric Polynomial</div>
                    <div class="env-body">
                        <p>A <strong>trigonometric polynomial</strong> of degree at most \\(N\\) is a function of the form</p>
                        \\[
                            T_N(x) = \\sum_{n=-N}^{N} c_n\\, e^{inx} = \\frac{a_0}{2} + \\sum_{n=1}^{N}\\big(a_n \\cos(nx) + b_n \\sin(nx)\\big),
                        \\]
                        <p>where \\(c_n \\in \\mathbb{C}\\) (or equivalently \\(a_n, b_n \\in \\mathbb{R}\\)), and the two representations are related by \\(c_n = (a_n - ib_n)/2\\), \\(c_{-n} = (a_n + ib_n)/2\\).</p>
                    </div>
                </div>

                <p>The space of all trigonometric polynomials is a dense subspace of \\(L^2[-\\pi,\\pi]\\) &mdash; and in fact of \\(C[-\\pi,\\pi]\\) in the uniform norm, by the Weierstrass approximation theorem for periodic functions. This density is the engine behind Fourier analysis.</p>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>Think of the complex exponentials as the "coordinate axes" of \\(L^2\\). Just as any vector in \\(\\mathbb{R}^n\\) can be written uniquely as a sum of its projections onto the standard basis vectors, any \\(L^2\\) function can be decomposed into its projections onto the \\(e_n\\). The "coordinates" are the Fourier coefficients.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 16.3 &mdash; Completeness of the Trigonometric System</div>
                    <div class="env-body">
                        <p>The orthonormal system \\(\\{e_n\\}_{n \\in \\mathbb{Z}}\\) is <strong>complete</strong> (i.e., a maximal orthonormal set) in \\(L^2[-\\pi, \\pi]\\). Equivalently, if \\(f \\in L^2[-\\pi,\\pi]\\) satisfies \\(\\langle f, e_n \\rangle = 0\\) for all \\(n \\in \\mathbb{Z}\\), then \\(f = 0\\) a.e.</p>
                    </div>
                </div>

                <p>We will prove this via Parseval's identity in Section 3. For now, we take it as motivation: the trigonometric system is not just orthonormal, but a genuine <strong>orthonormal basis</strong>.</p>
            `,
            visualizations: [
                {
                    id: 'trig-orthonormality',
                    title: 'Orthonormality of Trigonometric Functions',
                    description: 'Visualize the inner product of two trigonometric basis functions. When m = n, the product integrates to a positive value; when m != n, the oscillations cancel perfectly.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 400, scale: 55, originX: 60, originY: 200 });
                        var m = 1, n = 2;
                        var useReal = true;

                        VizEngine.createSlider(controls, 'Frequency m', 0, 8, 1, 1, function(v) { m = Math.round(v); });
                        VizEngine.createSlider(controls, 'Frequency n', 0, 8, 2, 1, function(v) { n = Math.round(v); });
                        VizEngine.createButton(controls, 'cos / sin toggle', function() { useReal = !useReal; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Custom coordinate system for [-pi, pi] x [-1.5, 1.5]
                            var leftM = 70, rightM = 20, topM = 40, botM = 50;
                            var plotW = viz.width - leftM - rightM;
                            var plotH = viz.height - topM - botM;
                            var xMin = -Math.PI, xMax = Math.PI;
                            var yMin = -1.8, yMax = 1.8;

                            function toPlot(x, y) {
                                var px = leftM + (x - xMin) / (xMax - xMin) * plotW;
                                var py = topM + (1 - (y - yMin) / (yMax - yMin)) * plotH;
                                return [px, py];
                            }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gy = -1; gy <= 1; gy++) {
                                var pt = toPlot(0, gy);
                                ctx.beginPath(); ctx.moveTo(leftM, pt[1]); ctx.lineTo(leftM + plotW, pt[1]); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            var zeroY = toPlot(0, 0)[1];
                            ctx.beginPath(); ctx.moveTo(leftM, zeroY); ctx.lineTo(leftM + plotW, zeroY); ctx.stroke();
                            var zeroX = toPlot(0, 0)[0];
                            ctx.beginPath(); ctx.moveTo(zeroX, topM); ctx.lineTo(zeroX, topM + plotH); ctx.stroke();

                            // X labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var labels = [[-Math.PI, '-\u03C0'], [-Math.PI/2, '-\u03C0/2'], [0, '0'], [Math.PI/2, '\u03C0/2'], [Math.PI, '\u03C0']];
                            for (var li = 0; li < labels.length; li++) {
                                var lpt = toPlot(labels[li][0], 0);
                                ctx.fillText(labels[li][1], lpt[0], zeroY + 4);
                            }

                            // Y labels
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var gy = -1; gy <= 1; gy++) {
                                var pt = toPlot(0, gy);
                                ctx.fillText(gy.toString(), leftM - 6, pt[1]);
                            }

                            var steps = 400;
                            // Functions
                            var fm = function(x) { return useReal ? Math.cos(m * x) : Math.sin(m * x); };
                            var fn = function(x) { return useReal ? Math.cos(n * x) : Math.sin(n * x); };
                            var prod = function(x) { return fm(x) * fn(x); };

                            // Shade product area
                            ctx.beginPath();
                            var basePt = toPlot(xMin, 0);
                            ctx.moveTo(basePt[0], basePt[1]);
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var pt = toPlot(x, prod(x));
                                ctx.lineTo(pt[0], pt[1]);
                            }
                            var endPt = toPlot(xMax, 0);
                            ctx.lineTo(endPt[0], endPt[1]);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.teal + '33';
                            ctx.fill();

                            // Draw f_m
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var pt = toPlot(x, fm(x));
                                i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Draw f_n
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var pt = toPlot(x, fn(x));
                                i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Draw product
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var pt = toPlot(x, prod(x));
                                i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Compute integral numerically
                            var integral = 0;
                            for (var i = 0; i < steps; i++) {
                                var x = xMin + (xMax - xMin) * (i + 0.5) / steps;
                                integral += prod(x) * (xMax - xMin) / steps;
                            }

                            // Title and legend
                            var funcName = useReal ? 'cos' : 'sin';
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Orthonormality of Trigonometric Functions', viz.width / 2, 5);

                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText(funcName + '(' + m + 'x)', leftM + 8, topM + 8);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText(funcName + '(' + n + 'x)', leftM + 8, topM + 24);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('product', leftM + 8, topM + 40);

                            ctx.fillStyle = viz.colors.white;
                            ctx.textAlign = 'right';
                            var intText = (integral / Math.PI).toFixed(4);
                            ctx.fillText('\u222B product dx / \u03C0 = ' + intText, leftM + plotW, topM + 8);
                            ctx.fillText(m === n ? '(= \u03B4_mn = 1)' : '(= \u03B4_mn = 0)', leftM + plotW, topM + 24);
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify directly that \\(\\int_{-\\pi}^{\\pi} \\cos(mx)\\cos(nx)\\,dx = \\pi\\,\\delta_{mn}\\) for \\(m, n \\ge 1\\) using the product-to-sum formula.',
                    hint: 'Use \\(\\cos(mx)\\cos(nx) = \\frac{1}{2}[\\cos((m-n)x) + \\cos((m+n)x)]\\).',
                    solution: 'By the product-to-sum formula, \\(\\int_{-\\pi}^{\\pi} \\cos(mx)\\cos(nx)\\,dx = \\frac{1}{2}\\int_{-\\pi}^{\\pi}[\\cos((m-n)x) + \\cos((m+n)x)]\\,dx\\). If \\(m \\neq n\\), both \\(m-n\\) and \\(m+n\\) are nonzero integers, so both integrals vanish. If \\(m = n\\), the first term gives \\(\\frac{1}{2}\\int_{-\\pi}^{\\pi} 1\\,dx = \\pi\\), and the second integral vanishes since \\(2m \\neq 0\\).'
                },
                {
                    question: 'Show that \\(\\int_{-\\pi}^{\\pi} \\cos(mx)\\sin(nx)\\,dx = 0\\) for all integers \\(m, n \\ge 0\\).',
                    hint: 'The integrand is an odd function.',
                    solution: 'For any \\(m, n\\), \\(\\cos(mx)\\) is even and \\(\\sin(nx)\\) is odd, so their product is odd. The integral of an odd function over a symmetric interval is zero.'
                },
                {
                    question: 'Express the trigonometric polynomial \\(T(x) = 3 + 2\\cos(x) - 5\\sin(3x)\\) in complex exponential form \\(\\sum c_n e^{inx}\\).',
                    hint: 'Use \\(\\cos(x) = (e^{ix} + e^{-ix})/2\\) and \\(\\sin(3x) = (e^{3ix} - e^{-3ix})/(2i)\\).',
                    solution: '\\(T(x) = 3 + (e^{ix} + e^{-ix}) + \\frac{5}{2i}(e^{-3ix} - e^{3ix}) = 3 + e^{ix} + e^{-ix} + \\frac{5i}{2}e^{-3ix} - \\frac{5i}{2}e^{3ix}\\). So \\(c_0 = 3\\), \\(c_1 = c_{-1} = 1\\), \\(c_3 = -5i/2\\), \\(c_{-3} = 5i/2\\), and all other coefficients are zero.'
                }
            ]
        },
        // ================================================================
        // SECTION 2: Fourier Coefficients
        // ================================================================
        {
            id: 'ch16-sec02',
            title: 'Fourier Coefficients',
            content: `

<p class="section-bridge"><em>With the orthonormal system in hand, we define the Fourier coefficients of a function by projecting onto each basis element. These coefficients capture how much of each frequency is present in the function, and the partial sums of the Fourier series are the best \\(L^2\\) approximations by trigonometric polynomials.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define Fourier coefficients, write the Fourier partial sums, prove that partial sums are the best \\(L^2\\) approximation by trigonometric polynomials (via the orthogonal projection theorem from Chapter 9), and compute Fourier series for key examples.</p>

                <h2>Fourier Coefficients</h2>

                <p>Given a function \\(f \\in L^1[-\\pi, \\pi]\\) (and in particular any \\(f \\in L^2[-\\pi, \\pi]\\)), we can project it onto each basis function \\(e_n\\). The resulting "coordinates" are the <strong>Fourier coefficients</strong>.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.4 &mdash; Fourier Coefficients</div>
                    <div class="env-body">
                        <p>Let \\(f \\in L^1[-\\pi, \\pi]\\). The <strong>Fourier coefficients</strong> of \\(f\\) are</p>
                        \\[
                            \\hat{f}(n) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(x)\\,e^{-inx}\\,dx, \\qquad n \\in \\mathbb{Z}.
                        \\]
                        <p>Equivalently, in real form:</p>
                        \\[
                            a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\cos(nx)\\,dx, \\quad b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx.
                        \\]
                        <p>The <strong>Fourier series</strong> of \\(f\\) is the formal series</p>
                        \\[
                            f \\sim \\sum_{n=-\\infty}^{\\infty} \\hat{f}(n)\\,e^{inx} = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}(a_n \\cos(nx) + b_n \\sin(nx)).
                        \\]
                    </div>
                </div>

                <p>The symbol \\(\\sim\\) indicates formal association &mdash; we do not yet claim equality. The central questions of Fourier analysis are: in what sense does this series converge, and does it converge to \\(f\\)?</p>

                <h3>The Nth Partial Sum</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.5 &mdash; Partial Sums</div>
                    <div class="env-body">
                        <p>The <strong>\\(N\\)th partial sum</strong> of the Fourier series of \\(f\\) is</p>
                        \\[
                            S_N f(x) = \\sum_{n=-N}^{N} \\hat{f}(n)\\,e^{inx} = \\frac{a_0}{2} + \\sum_{n=1}^{N}(a_n \\cos(nx) + b_n \\sin(nx)).
                        \\]
                    </div>
                </div>

                <h3>Example: Square Wave</h3>

                <p>Let \\(f(x) = \\text{sgn}(x)\\) on \\((-\\pi, \\pi)\\): \\(f(x) = 1\\) for \\(x > 0\\) and \\(f(x) = -1\\) for \\(x < 0\\). Since \\(f\\) is odd, all \\(a_n = 0\\). For the sine coefficients:</p>
                \\[
                    b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx = \\frac{2}{\\pi}\\int_0^{\\pi} \\sin(nx)\\,dx = \\frac{2}{n\\pi}(1 - \\cos(n\\pi)) = \\begin{cases} \\frac{4}{n\\pi} & n \\text{ odd} \\\\ 0 & n \\text{ even} \\end{cases}.
                \\]
                <p>So the Fourier series of the square wave is</p>
                \\[
                    f \\sim \\frac{4}{\\pi}\\left(\\sin(x) + \\frac{\\sin(3x)}{3} + \\frac{\\sin(5x)}{5} + \\cdots\\right).
                \\]

                <div class="viz-placeholder" data-viz="fourier-partial-sums"></div>

                <h3>Example: Sawtooth Wave</h3>

                <p>Let \\(f(x) = x\\) on \\((-\\pi, \\pi)\\). Again \\(f\\) is odd, so \\(a_n = 0\\). The sine coefficients are:</p>
                \\[
                    b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} x\\sin(nx)\\,dx = \\frac{2(-1)^{n+1}}{n}.
                \\]
                <p>So \\(f \\sim 2\\left(\\sin(x) - \\frac{\\sin(2x)}{2} + \\frac{\\sin(3x)}{3} - \\cdots\\right)\\).</p>

                <h3>Example: Triangle Wave</h3>

                <p>Let \\(f(x) = |x|\\) on \\((-\\pi, \\pi)\\). Since \\(f\\) is even, all \\(b_n = 0\\). We compute:</p>
                \\[
                    a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} |x|\\,dx = \\pi, \\qquad a_n = \\frac{2}{\\pi}\\int_0^{\\pi} x\\cos(nx)\\,dx = \\frac{2((-1)^n - 1)}{\\pi n^2}.
                \\]
                <p>So \\(a_n = 0\\) for \\(n\\) even, \\(a_n = -4/(\\pi n^2)\\) for \\(n\\) odd, and</p>
                \\[
                    f \\sim \\frac{\\pi}{2} - \\frac{4}{\\pi}\\left(\\cos(x) + \\frac{\\cos(3x)}{9} + \\frac{\\cos(5x)}{25} + \\cdots\\right).
                \\]

                <div class="env-block remark">
                    <div class="env-title">Remark &mdash; Coefficient Decay</div>
                    <div class="env-body">
                        <p>Notice a pattern: the square wave (a discontinuous function) has coefficients decaying like \\(1/n\\). The triangle wave (continuous but not differentiable) has coefficients decaying like \\(1/n^2\\). In general, smoother functions have faster-decaying Fourier coefficients. If \\(f \\in C^k\\) and is \\(2\\pi\\)-periodic, then \\(\\hat{f}(n) = O(|n|^{-k})\\). This is made precise by integration by parts.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'fourier-partial-sums',
                    title: 'Fourier Partial Sums',
                    description: 'Watch the Fourier partial sums S_N converge to various waveforms as N increases. Choose between the square wave, sawtooth, and triangle wave.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 420, scale: 55, originX: 60, originY: 210 });
                        var N = 3;
                        var waveType = 0;
                        var waveNames = ['Square wave', 'Sawtooth wave', 'Triangle wave'];

                        VizEngine.createSlider(controls, 'N (terms)', 1, 50, 3, 1, function(v) { N = Math.round(v); });
                        VizEngine.createButton(controls, 'Next Waveform', function() { waveType = (waveType + 1) % 3; });

                        function targetFunc(x) {
                            // Map to (-pi, pi)
                            if (waveType === 0) return x > 0 ? 1 : (x < 0 ? -1 : 0);
                            if (waveType === 1) return x;
                            return Math.abs(x);
                        }

                        function fourierSum(x, terms) {
                            if (waveType === 0) {
                                // Square wave: (4/pi) * sum sin((2k-1)x)/(2k-1)
                                var s = 0;
                                for (var k = 1; k <= terms; k++) {
                                    var n = 2 * k - 1;
                                    s += Math.sin(n * x) / n;
                                }
                                return s * 4 / Math.PI;
                            }
                            if (waveType === 1) {
                                // Sawtooth: 2 * sum (-1)^(n+1) sin(nx)/n
                                var s = 0;
                                for (var n = 1; n <= terms; n++) {
                                    s += Math.pow(-1, n + 1) * Math.sin(n * x) / n;
                                }
                                return s * 2;
                            }
                            // Triangle wave: pi/2 - (4/pi) sum cos((2k-1)x)/(2k-1)^2
                            var s = Math.PI / 2;
                            for (var k = 1; k <= terms; k++) {
                                var n = 2 * k - 1;
                                s -= (4 / (Math.PI * n * n)) * Math.cos(n * x);
                            }
                            return s;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var leftM = 70, rightM = 20, topM = 40, botM = 50;
                            var plotW = viz.width - leftM - rightM;
                            var plotH = viz.height - topM - botM;
                            var xMin = -Math.PI - 0.3, xMax = Math.PI + 0.3;
                            var yMinMap, yMaxMap;

                            if (waveType === 0) { yMinMap = -1.8; yMaxMap = 1.8; }
                            else if (waveType === 1) { yMinMap = -4; yMaxMap = 4; }
                            else { yMinMap = -0.5; yMaxMap = 4; }

                            function toPlot(x, y) {
                                var px = leftM + (x - xMin) / (xMax - xMin) * plotW;
                                var py = topM + (1 - (y - yMinMap) / (yMaxMap - yMinMap)) * plotH;
                                return [px, py];
                            }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            var zeroY = toPlot(0, 0);
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(leftM, zeroY[1]); ctx.lineTo(leftM + plotW, zeroY[1]); ctx.stroke();
                            var zeroX = toPlot(0, 0);
                            ctx.beginPath(); ctx.moveTo(zeroX[0], topM); ctx.lineTo(zeroX[0], topM + plotH); ctx.stroke();

                            // X labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var xlabels = [[-Math.PI, '-\u03C0'], [0, '0'], [Math.PI, '\u03C0']];
                            for (var li = 0; li < xlabels.length; li++) {
                                var lpt = toPlot(xlabels[li][0], 0);
                                ctx.fillText(xlabels[li][1], lpt[0], zeroY[1] + 4);
                            }

                            var steps = 600;

                            // Draw target function (dashed)
                            ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= steps; i++) {
                                var x = -Math.PI + 2 * Math.PI * i / steps;
                                var y = targetFunc(x);
                                if (!isFinite(y)) { started = false; continue; }
                                var pt = toPlot(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; } else { ctx.lineTo(pt[0], pt[1]); }
                            }
                            ctx.stroke(); ctx.setLineDash([]);

                            // Draw Fourier partial sum
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = -Math.PI + 2 * Math.PI * i / steps;
                                var y = fourierSum(x, N);
                                var pt = toPlot(x, y);
                                i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Title and legend
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText(waveNames[waveType] + ': Fourier partial sum S_' + N, viz.width / 2, 5);

                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('-- target f(x)', leftM + 8, topM + 8);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('\u2014 S_N f(x)', leftM + 8, topM + 24);
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute all Fourier coefficients of \\(f(x) = x^2\\) on \\((-\\pi, \\pi)\\).',
                    hint: '\\(f\\) is even, so \\(b_n = 0\\). For \\(a_0\\), compute \\(\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^2\\,dx\\). For \\(a_n\\) with \\(n \\ge 1\\), integrate by parts twice.',
                    solution: '\\(a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^2\\,dx = \\frac{2\\pi^2}{3}\\). For \\(n \\ge 1\\): \\(a_n = \\frac{2}{\\pi}\\int_0^{\\pi} x^2 \\cos(nx)\\,dx\\). Integrating by parts twice gives \\(a_n = \\frac{4(-1)^n}{n^2}\\). All \\(b_n = 0\\). So \\(x^2 \\sim \\frac{\\pi^2}{3} + \\sum_{n=1}^{\\infty} \\frac{4(-1)^n}{n^2}\\cos(nx)\\).'
                },
                {
                    question: 'Use the Fourier series of \\(f(x) = x^2\\) to derive the identity \\(\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}\\).',
                    hint: 'Evaluate the Fourier series at \\(x = \\pi\\) (or \\(x = 0\\)).',
                    solution: 'Setting \\(x = 0\\): \\(0 = \\frac{\\pi^2}{3} + 4\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n^2}\\), so \\(\\sum \\frac{(-1)^{n+1}}{n^2} = \\frac{\\pi^2}{12}\\). Setting \\(x = \\pi\\): \\(\\pi^2 = \\frac{\\pi^2}{3} + 4\\sum_{n=1}^{\\infty} \\frac{1}{n^2}\\), which gives \\(\\sum \\frac{1}{n^2} = \\frac{\\pi^2}{6}\\).'
                },
                {
                    question: 'If \\(f\\) is \\(2\\pi\\)-periodic and \\(C^1\\), show that \\(\\widehat{f\\,\'}(n) = in\\,\\hat{f}(n)\\) for all \\(n\\).',
                    hint: 'Integrate by parts: \\(\\int_{-\\pi}^{\\pi} f\'(x) e^{-inx}\\,dx = \\ldots\\)',
                    solution: '\\(\\widehat{f\\,\'}(n) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f\'(x)e^{-inx}\\,dx = \\frac{1}{2\\pi}[f(x)e^{-inx}]_{-\\pi}^{\\pi} + \\frac{in}{2\\pi}\\int_{-\\pi}^{\\pi} f(x)e^{-inx}\\,dx\\). The boundary term vanishes by periodicity, so \\(\\widehat{f\\,\'}(n) = in\\,\\hat{f}(n)\\). This shows that differentiation in the space domain corresponds to multiplication by \\(in\\) in the frequency domain.'
                }
            ]
        },
        // ================================================================
        // SECTION 3: L2 Convergence
        // ================================================================
        {
            id: 'ch16-sec03',
            title: 'L\u00B2 Convergence',
            content: `

<p class="section-bridge"><em>The deepest result of this chapter is that the Fourier series converges to \\(f\\) in the \\(L^2\\) norm. This is a direct consequence of the completeness of the trigonometric system as an orthonormal basis, and it is the Fourier-analytic incarnation of Parseval's identity from Chapter 9.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Prove that the trigonometric system is complete in \\(L^2[-\\pi, \\pi]\\), establish Parseval's identity for Fourier series, and derive the \\(L^2\\) convergence of Fourier series to \\(f\\).</p>

                <h2>L&sup2; Convergence</h2>

                <p>The deepest fact about the trigonometric system is that Fourier series converge in the \\(L^2\\) norm. This section develops the theory through Bessel's inequality, Parseval's identity, and the \\(L^2\\) convergence theorem.</p>

                <h3>Best Approximation</h3>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 16.6 &mdash; Best Approximation Property</div>
                    <div class="env-body">
                        <p>Among all trigonometric polynomials of degree at most \\(N\\), the partial sum \\(S_N f\\) is the <strong>closest</strong> to \\(f\\) in the \\(L^2\\) norm. That is, for any trigonometric polynomial \\(T_N\\) of degree \\(\\le N\\),</p>
                        \\[
                            \\|f - S_N f\\|_2 \\le \\|f - T_N\\|_2.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Write \\(T_N(x) = \\sum_{|n| \\le N} c_n e^{inx}\\). Then</p>
                        \\[
                            \\|f - T_N\\|_2^2 = \\|f\\|_2^2 - 2\\pi\\sum_{|n| \\le N}(\\overline{c_n}\\hat{f}(n) + c_n\\overline{\\hat{f}(n)}) + 2\\pi\\sum_{|n| \\le N} |c_n|^2.
                        \\]
                        <p>Completing the square in each \\(c_n\\), this is minimized when \\(c_n = \\hat{f}(n)\\) for all \\(|n| \\le N\\), i.e., when \\(T_N = S_N f\\). \\(\\square\\)</p>
                    </div>
                </div>

                <p>This is the Hilbert space projection theorem at work: \\(S_N f\\) is the orthogonal projection of \\(f\\) onto the subspace spanned by \\(\\{e_n : |n| \\le N\\}\\).</p>

                <h3>Bessel's Inequality</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 16.7 &mdash; Bessel's Inequality</div>
                    <div class="env-body">
                        <p>For any \\(f \\in L^2[-\\pi, \\pi]\\),</p>
                        \\[
                            \\sum_{n=-\\infty}^{\\infty} |\\hat{f}(n)|^2 \\le \\frac{1}{2\\pi}\\|f\\|_2^2.
                        \\]
                        <p>In real form: \\(\\frac{a_0^2}{4} + \\frac{1}{2}\\sum_{n=1}^{\\infty}(a_n^2 + b_n^2) \\le \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} |f(x)|^2\\,dx\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Since \\(S_N f\\) is the best approximation, \\(0 \\le \\|f - S_N f\\|_2^2 = \\|f\\|_2^2 - 2\\pi \\sum_{|n| \\le N} |\\hat{f}(n)|^2\\). Rearranging: \\(\\sum_{|n| \\le N} |\\hat{f}(n)|^2 \\le \\frac{1}{2\\pi}\\|f\\|_2^2\\). Let \\(N \\to \\infty\\). \\(\\square\\)</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>Bessel's inequality says that the "energy" in the Fourier coefficients cannot exceed the total energy of the function. The sum of the squares of the coordinates is at most the square of the length of the vector. Equality &mdash; Parseval's identity &mdash; means no energy is lost.</p>
                    </div>
                </div>

                <h3>Parseval's Identity and L&sup2; Convergence</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 16.8 &mdash; Parseval's Identity</div>
                    <div class="env-body">
                        <p>For any \\(f \\in L^2[-\\pi, \\pi]\\),</p>
                        \\[
                            \\sum_{n=-\\infty}^{\\infty} |\\hat{f}(n)|^2 = \\frac{1}{2\\pi}\\|f\\|_2^2 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|f(x)|^2\\,dx.
                        \\]
                        <p>In real form: \\(\\frac{a_0^2}{4} + \\frac{1}{2}\\sum_{n=1}^{\\infty}(a_n^2 + b_n^2) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|f(x)|^2\\,dx\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>By the density of trigonometric polynomials in \\(L^2\\), for any \\(\\varepsilon > 0\\), there exists a trigonometric polynomial \\(T_M\\) with \\(\\|f - T_M\\|_2 < \\varepsilon\\). Since \\(S_N f\\) is the best approximation,</p>
                        \\[
                            \\|f - S_N f\\|_2 \\le \\|f - T_M\\|_2 < \\varepsilon \\qquad \\text{for all } N \\ge M.
                        \\]
                        <p>Hence \\(S_N f \\to f\\) in \\(L^2\\). But \\(\\|f - S_N f\\|_2^2 = \\|f\\|_2^2 - 2\\pi\\sum_{|n| \\le N}|\\hat{f}(n)|^2\\), and this tends to zero. \\(\\square\\)</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="parseval-energy"></div>

                <div class="env-block corollary">
                    <div class="env-title">Corollary 16.9 &mdash; L&sup2; Convergence</div>
                    <div class="env-body">
                        <p>For any \\(f \\in L^2[-\\pi, \\pi]\\), the Fourier partial sums converge to \\(f\\) in \\(L^2\\):</p>
                        \\[
                            \\lim_{N \\to \\infty} \\|f - S_N f\\|_2 = 0.
                        \\]
                    </div>
                </div>

                <p>This is the fundamental convergence result: in the \\(L^2\\) sense, every square-integrable function <em>equals</em> its Fourier series. However, \\(L^2\\) convergence does not imply pointwise convergence &mdash; a more delicate matter addressed in the next section.</p>

                <div class="env-block theorem">
                    <div class="env-title">Corollary 16.10 &mdash; Generalized Parseval</div>
                    <div class="env-body">
                        <p>For \\(f, g \\in L^2[-\\pi, \\pi]\\),</p>
                        \\[
                            \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(x)\\overline{g(x)}\\,dx = \\sum_{n=-\\infty}^{\\infty}\\hat{f}(n)\\overline{\\hat{g}(n)}.
                        \\]
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'parseval-energy',
                    title: 'Parseval\'s Identity: Energy Conservation',
                    description: 'Watch how the cumulative energy in Fourier coefficients approaches the total L2 energy of the function. The gap shrinks to zero as N increases.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 400, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var waveType = 0;
                        var waveNames = ['Square wave', 'Sawtooth', 'Triangle wave', 'x^2'];
                        var maxN = 60;

                        VizEngine.createButton(controls, 'Next Function', function() { waveType = (waveType + 1) % waveNames.length; });

                        function getCoeffs(type, n) {
                            // Returns |c_n|^2 (using convention with 1/(2pi) normalization)
                            if (type === 0) {
                                // Square wave: b_n = 4/(n*pi) for odd n
                                if (n === 0) return 0;
                                if (n % 2 === 0) return 0;
                                var bn = 4 / (n * Math.PI);
                                return bn * bn / 2; // |c_n|^2 + |c_{-n}|^2 = b_n^2 / 2 each
                            }
                            if (type === 1) {
                                // Sawtooth: b_n = 2*(-1)^(n+1)/n
                                if (n === 0) return 0;
                                var bn = 2 / n;
                                return bn * bn / 2;
                            }
                            if (type === 2) {
                                // Triangle: a_0 = pi, a_n = -4/(pi*n^2) for odd n
                                if (n === 0) return Math.PI * Math.PI / 4;
                                if (n % 2 === 0) return 0;
                                var an = 4 / (Math.PI * n * n);
                                return an * an / 2;
                            }
                            // x^2: a_0 = 2pi^2/3, a_n = 4*(-1)^n/n^2
                            if (n === 0) return Math.pow(2 * Math.PI * Math.PI / 3, 2) / 4;
                            var an = 4 / (n * n);
                            return an * an / 2;
                        }

                        function totalEnergy(type) {
                            // (1/2pi) * integral |f|^2
                            if (type === 0) return 1; // square wave: 1/(2pi) * 2pi = 1
                            if (type === 1) return Math.PI * Math.PI / 3; // sawtooth
                            if (type === 2) return Math.PI * Math.PI / 3; // |x|: integral = 2pi^3/3, /2pi
                            return Math.pow(Math.PI, 4) / 5; // x^2: integral = 2pi^5/5, /2pi
                        }

                        function draw() {
                            viz.clear();
                            var leftM = 70, rightM = 30, topM = 50, botM = 55;
                            var plotW = viz.width - leftM - rightM;
                            var plotH = viz.height - topM - botM;

                            var total = totalEnergy(waveType);
                            var cumulative = [];
                            var sum = 0;
                            for (var k = 0; k <= maxN; k++) {
                                sum += getCoeffs(waveType, k);
                                cumulative.push(sum);
                            }
                            var yMax = total * 1.15;

                            function toPlot(n, y) {
                                return [leftM + (n / maxN) * plotW, topM + plotH - (y / yMax) * plotH];
                            }

                            // Draw total energy line
                            var totalPt = toPlot(0, total);
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
                            ctx.beginPath(); ctx.moveTo(leftM, totalPt[1]); ctx.lineTo(leftM + plotW, totalPt[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            // Shade gap
                            ctx.beginPath();
                            for (var k = 0; k <= maxN; k++) {
                                var pt = toPlot(k, cumulative[k]);
                                k === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.lineTo(toPlot(maxN, total)[0], toPlot(maxN, total)[1]);
                            ctx.lineTo(toPlot(0, total)[0], toPlot(0, total)[1]);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.red + '22';
                            ctx.fill();

                            // Draw cumulative curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var k = 0; k <= maxN; k++) {
                                var pt = toPlot(k, cumulative[k]);
                                k === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Draw individual coefficient bars
                            for (var k = 1; k <= maxN; k++) {
                                var c = getCoeffs(waveType, k);
                                if (c < 1e-10) continue;
                                var barH = (c / yMax) * plotH;
                                var xPos = leftM + (k / maxN) * plotW;
                                var barW = Math.max(1, plotW / maxN * 0.6);
                                ctx.fillStyle = viz.colors.teal + '88';
                                ctx.fillRect(xPos - barW / 2, topM + plotH - barH, barW, barH);
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(leftM, topM); ctx.lineTo(leftM, topM + plotH); ctx.lineTo(leftM + plotW, topM + plotH); ctx.stroke();

                            // X axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var x = 10; x <= maxN; x += 10) {
                                var pt = toPlot(x, 0);
                                ctx.fillText(x.toString(), pt[0], topM + plotH + 6);
                            }
                            ctx.fillText('n (frequency)', leftM + plotW / 2, topM + plotH + 25);

                            // Y axis labels
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            var yStep = Math.pow(10, Math.floor(Math.log10(yMax)));
                            if (yMax / yStep < 3) yStep /= 2;
                            for (var y = 0; y <= yMax; y += yStep) {
                                var pt = toPlot(0, y);
                                ctx.fillText(y.toFixed(2), leftM - 6, pt[1]);
                            }

                            // Title and legend
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText("Parseval's Identity: " + waveNames[waveType], viz.width / 2, 5);

                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('-- total L\u00B2 energy = ' + total.toFixed(4), leftM + 10, topM + 8);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('\u2014 cumulative = ' + cumulative[maxN].toFixed(4), leftM + 10, topM + 24);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('| individual |c_n|\u00B2', leftM + 10, topM + 40);
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use Parseval\'s identity for \\(f(x) = x^2\\) to compute \\(\\sum_{n=1}^{\\infty} \\frac{1}{n^4}\\).',
                    hint: 'You already know \\(a_0 = \\frac{2\\pi^2}{3}\\) and \\(a_n = \\frac{4(-1)^n}{n^2}\\). Apply the real form of Parseval: \\(\\frac{a_0^2}{4} + \\frac{1}{2}\\sum a_n^2 = \\frac{1}{2\\pi}\\int |f|^2\\).',
                    solution: 'We have \\(\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} x^4\\,dx = \\frac{\\pi^4}{5}\\). Parseval gives \\(\\frac{1}{4}\\cdot\\frac{4\\pi^4}{9} + \\frac{1}{2}\\sum_{n=1}^{\\infty}\\frac{16}{n^4} = \\frac{\\pi^4}{5}\\). So \\(\\frac{\\pi^4}{9} + \\frac{8}{1}\\sum\\frac{1}{n^4} = \\frac{\\pi^4}{5}\\), hence \\(\\sum\\frac{1}{n^4} = \\frac{\\pi^4}{8}(\\frac{1}{5} - \\frac{1}{9}) = \\frac{\\pi^4}{8}\\cdot\\frac{4}{45} = \\frac{\\pi^4}{90}\\).'
                },
                {
                    question: 'Show that for any \\(f \\in L^2[-\\pi,\\pi]\\), the Fourier coefficients satisfy \\(\\hat{f}(n) \\to 0\\) as \\(|n| \\to \\infty\\).',
                    hint: 'This follows from the convergence of the series \\(\\sum |\\hat{f}(n)|^2\\).',
                    solution: 'By Parseval (or even Bessel), \\(\\sum_{n \\in \\mathbb{Z}} |\\hat{f}(n)|^2 < \\infty\\). The convergence of this series implies that the general term tends to zero: \\(|\\hat{f}(n)|^2 \\to 0\\), hence \\(\\hat{f}(n) \\to 0\\). (This is a special case of the Riemann-Lebesgue lemma, which holds even for \\(f \\in L^1\\).)'
                },
                {
                    question: 'Let \\(f(x) = \\text{sgn}(x)\\) on \\((-\\pi, \\pi)\\). Verify Parseval\'s identity directly by computing both sides.',
                    hint: 'Left side: \\(\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} 1\\,dx = 1\\). Right side: \\(\\sum |\\hat{f}(n)|^2\\). Use \\(b_n = 4/(n\\pi)\\) for odd \\(n\\).',
                    solution: 'LHS: \\(\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} 1\\,dx = 1\\). RHS: \\(\\sum_{k=0}^{\\infty} 2\\cdot\\frac{1}{4}b_{2k+1}^2 = \\sum_{k=0}^{\\infty}\\frac{8}{\\pi^2(2k+1)^2}\\). We need \\(\\sum \\frac{1}{(2k+1)^2} = \\frac{\\pi^2}{8}\\). Indeed \\(\\sum_{k=0}^{\\infty}\\frac{1}{(2k+1)^2} = \\sum_{n=1}^{\\infty}\\frac{1}{n^2} - \\frac{1}{4}\\sum_{n=1}^{\\infty}\\frac{1}{n^2} = \\frac{3}{4}\\cdot\\frac{\\pi^2}{6} = \\frac{\\pi^2}{8}\\). So RHS \\(= \\frac{8}{\\pi^2}\\cdot\\frac{\\pi^2}{8} = 1 = \\) LHS.'
                }
            ]
        },
        // ================================================================
        // SECTION 4: Pointwise Convergence
        // ================================================================
        {
            id: 'ch16-sec04',
            title: 'Pointwise Convergence',
            content: `

<p class="section-bridge"><em>\\(L^2\\) convergence tells us the Fourier series converges "on average." But does the partial sum \\(S_N f(x)\\) converge to \\(f(x)\\) at each point? Pointwise convergence is a much subtler question, governed by the behavior of the Dirichlet kernel and the regularity of \\(f\\).</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Study the Dirichlet kernel, prove pointwise convergence for piecewise smooth functions, and present du Bois-Reymond's result that continuous functions can have divergent Fourier series at a point.</p>

                <h2>Pointwise Convergence</h2>

                <p>\\(L^2\\) convergence is a norm statement &mdash; it says nothing about what happens at individual points. Pointwise convergence of Fourier series is much more subtle and depends on the local regularity of \\(f\\).</p>

                <h3>The Dirichlet Kernel</h3>

                <p>The key to studying pointwise convergence is the observation that \\(S_N f\\) can be written as a convolution:</p>
                \\[
                    S_N f(x) = \\sum_{n=-N}^{N} \\hat{f}(n)\\,e^{inx} = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(t)\\,D_N(x - t)\\,dt = (f * D_N)(x),
                \\]
                <p>where \\(D_N\\) is the <strong>Dirichlet kernel</strong>.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.11 &mdash; Dirichlet Kernel</div>
                    <div class="env-body">
                        <p>The \\(N\\)th <strong>Dirichlet kernel</strong> is</p>
                        \\[
                            D_N(t) = \\sum_{n=-N}^{N} e^{int} = \\frac{\\sin\\big((N + \\tfrac{1}{2})t\\big)}{\\sin(t/2)}.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Derivation of the Closed Form</div>
                    <div class="env-body">
                        <p>For \\(t \\neq 0\\), \\(D_N(t) = \\sum_{n=-N}^{N} e^{int}\\) is a geometric series with ratio \\(e^{it}\\):</p>
                        \\[
                            D_N(t) = e^{-iNt}\\cdot\\frac{e^{i(2N+1)t} - 1}{e^{it} - 1} = \\frac{e^{i(N+1/2)t} - e^{-i(N+1/2)t}}{e^{it/2} - e^{-it/2}} = \\frac{\\sin((N+\\tfrac{1}{2})t)}{\\sin(t/2)}.
                        \\]
                        <p>At \\(t = 0\\), \\(D_N(0) = 2N + 1\\). \\(\\square\\)</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="dirichlet-kernel"></div>

                <p>Key properties of \\(D_N\\):</p>
                <ul>
                    <li>\\(D_N\\) is even and \\(2\\pi\\)-periodic.</li>
                    <li>\\(\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} D_N(t)\\,dt = 1\\) (only the \\(n = 0\\) term survives).</li>
                    <li>\\(D_N\\) is <strong>not</strong> nonnegative and \\(\\int |D_N| \\to \\infty\\) as \\(N \\to \\infty\\) (this is why pointwise convergence is hard).</li>
                </ul>

                <h3>The Riemann-Lebesgue Lemma</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 16.12 &mdash; Riemann-Lebesgue Lemma</div>
                    <div class="env-body">
                        <p>If \\(f \\in L^1[-\\pi, \\pi]\\), then \\(\\hat{f}(n) \\to 0\\) as \\(|n| \\to \\infty\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>For \\(L^2\\) functions this follows from Bessel's inequality. For general \\(L^1\\) functions, approximate \\(f\\) by a step function \\(g\\) with \\(\\|f - g\\|_1 < \\varepsilon\\). Then \\(|\\hat{f}(n)| \\le |\\hat{f}(n) - \\hat{g}(n)| + |\\hat{g}(n)| \\le \\frac{1}{2\\pi}\\varepsilon + |\\hat{g}(n)|\\). Since \\(g\\) is a step function, \\(\\hat{g}(n)\\) can be computed explicitly and tends to \\(0\\). \\(\\square\\)</p>
                    </div>
                </div>

                <h3>Dini's Test for Pointwise Convergence</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 16.13 &mdash; Dini's Test</div>
                    <div class="env-body">
                        <p>Let \\(f \\in L^1[-\\pi, \\pi]\\) be \\(2\\pi\\)-periodic, and let \\(x_0\\) be a point such that</p>
                        \\[
                            \\int_0^{\\pi} \\frac{|f(x_0 + t) + f(x_0 - t) - 2s|}{t}\\,dt < \\infty
                        \\]
                        <p>for some value \\(s\\). Then \\(S_N f(x_0) \\to s\\) as \\(N \\to \\infty\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof Sketch</div>
                    <div class="env-body">
                        <p>Write \\(S_N f(x_0) - s = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}[f(x_0 - t) - s]D_N(t)\\,dt\\). Using the symmetry of \\(D_N\\) and the fact that \\(\\frac{1}{2\\pi}\\int D_N = 1\\), this becomes \\(\\frac{1}{2\\pi}\\int_0^{\\pi}[f(x_0+t)+f(x_0-t)-2s]\\frac{\\sin((N+1/2)t)}{\\sin(t/2)}\\,dt\\). The Dini condition ensures the function \\(g(t) = [f(x_0+t)+f(x_0-t)-2s]/\\sin(t/2)\\) is in \\(L^1[0,\\pi]\\), and the Riemann-Lebesgue lemma gives the result. \\(\\square\\)</p>
                    </div>
                </div>

                <div class="env-block corollary">
                    <div class="env-title">Corollary 16.14 &mdash; Piecewise Smooth Functions</div>
                    <div class="env-body">
                        <p>If \\(f\\) is piecewise smooth (i.e., piecewise \\(C^1\\)) on \\([-\\pi, \\pi]\\), then at every point \\(x_0\\),</p>
                        \\[
                            S_N f(x_0) \\to \\frac{f(x_0^+) + f(x_0^-)}{2}
                        \\]
                        <p>as \\(N \\to \\infty\\). In particular, at points of continuity, \\(S_N f(x_0) \\to f(x_0)\\).</p>
                    </div>
                </div>

                <p>At a jump discontinuity, the Fourier series converges to the midpoint of the jump. This is geometrically natural: the partial sums "split the difference."</p>

                <div class="env-block remark">
                    <div class="env-title">Remark &mdash; Failure of Pointwise Convergence</div>
                    <div class="env-body">
                        <p>In 1966, Lennart Carleson proved the stunning result that the Fourier series of any \\(L^2\\) function converges pointwise <strong>almost everywhere</strong> (the Carleson theorem). However, for \\(L^1\\) functions, the Fourier series can diverge at every point (Kolmogorov, 1926). Even for continuous functions, the Fourier series can diverge at some points (du Bois-Reymond, 1873), though Carleson's theorem guarantees convergence a.e.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'dirichlet-kernel',
                    title: 'The Dirichlet Kernel',
                    description: 'Visualize the Dirichlet kernel D_N for various values of N. Notice the central peak grows taller and narrower, but the oscillations never die out.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 400, scale: 55, originX: 60, originY: 200 });
                        var N = 5;

                        VizEngine.createSlider(controls, 'N', 1, 40, 5, 1, function(v) { N = Math.round(v); });

                        function dirichlet(t, n) {
                            if (Math.abs(t) < 1e-10) return 2 * n + 1;
                            return Math.sin((n + 0.5) * t) / Math.sin(t / 2);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var leftM = 70, rightM = 20, topM = 40, botM = 50;
                            var plotW = viz.width - leftM - rightM;
                            var plotH = viz.height - topM - botM;
                            var xMin = -Math.PI, xMax = Math.PI;
                            var peak = 2 * N + 1;
                            var yMin = -peak * 0.35, yMax = peak * 1.1;

                            function toPlot(x, y) {
                                var px = leftM + (x - xMin) / (xMax - xMin) * plotW;
                                var py = topM + (1 - (y - yMin) / (yMax - yMin)) * plotH;
                                return [px, py];
                            }

                            // Zero line
                            var zeroY = toPlot(0, 0)[1];
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(leftM, zeroY); ctx.lineTo(leftM + plotW, zeroY); ctx.stroke();

                            // Shade area
                            var steps = 800;
                            ctx.beginPath();
                            ctx.moveTo(toPlot(xMin, 0)[0], zeroY);
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var y = dirichlet(x, N);
                                var pt = toPlot(x, y);
                                ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.lineTo(toPlot(xMax, 0)[0], zeroY);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.fill();

                            // Draw kernel
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var y = dirichlet(x, N);
                                var pt = toPlot(x, y);
                                i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Draw 1/(2pi) * D_N for comparison (normalized)
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + (xMax - xMin) * i / steps;
                                var y = dirichlet(x, N) / (2 * Math.PI) * Math.PI; // scale for visibility
                                var pt = toPlot(x, y);
                                i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke(); ctx.setLineDash([]);

                            // X labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var xlabs = [[-Math.PI, '-\u03C0'], [0, '0'], [Math.PI, '\u03C0']];
                            for (var i = 0; i < xlabs.length; i++) {
                                var pt = toPlot(xlabs[i][0], 0);
                                ctx.fillText(xlabs[i][1], pt[0], topM + plotH + 6);
                            }

                            // Title and legend
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Dirichlet Kernel D_' + N + '(t)', viz.width / 2, 5);

                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('D_' + N + '(0) = ' + peak, leftM + 10, topM + 8);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Main lobe width \u2248 2\u03C0/(2N+1) = ' + (2 * Math.PI / peak).toFixed(3), leftM + 10, topM + 24);
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} D_N(t)\\,dt = 1\\) directly from the definition \\(D_N(t) = \\sum_{n=-N}^{N} e^{int}\\).',
                    hint: 'Integrate term by term.',
                    solution: '\\(\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} D_N(t)\\,dt = \\frac{1}{2\\pi}\\sum_{n=-N}^{N}\\int_{-\\pi}^{\\pi} e^{int}\\,dt\\). For \\(n \\neq 0\\), \\(\\int_{-\\pi}^{\\pi} e^{int}\\,dt = 0\\). For \\(n = 0\\), \\(\\int_{-\\pi}^{\\pi} 1\\,dt = 2\\pi\\). So the total is \\(\\frac{1}{2\\pi} \\cdot 2\\pi = 1\\).'
                },
                {
                    question: 'Use Dini\'s test to show that if \\(f\\) has a left and right derivative at \\(x_0\\), then \\(S_N f(x_0) \\to \\frac{f(x_0^+) + f(x_0^-)}{2}\\).',
                    hint: 'If the one-sided derivatives exist, then \\(f(x_0 + t) - f(x_0^+) = O(t)\\) and \\(f(x_0 - t) - f(x_0^-) = O(t)\\) as \\(t \\to 0^+\\).',
                    solution: 'Set \\(s = (f(x_0^+) + f(x_0^-))/2\\). Then \\(|f(x_0+t) + f(x_0-t) - 2s| = |[f(x_0+t) - f(x_0^+)] + [f(x_0-t) - f(x_0^-)]| \\le Ct\\) near \\(t = 0\\) for some constant \\(C\\). So \\(|f(x_0+t) + f(x_0-t) - 2s|/t \\le C\\) near \\(0\\), which is integrable on \\([0, \\pi]\\). The Dini condition is satisfied, and \\(S_N f(x_0) \\to s\\).'
                },
                {
                    question: 'State and prove the Riemann-Lebesgue lemma for functions in \\(L^1(\\mathbb{R})\\) (not just \\([-\\pi, \\pi]\\)).',
                    hint: 'First prove it for characteristic functions of intervals, then extend by linearity and density.',
                    solution: 'For \\(f = \\mathbf{1}_{[a,b]}\\): \\(\\int_a^b e^{-int}\\,dt = \\frac{e^{-inb} - e^{-ina}}{-in} \\to 0\\). By linearity, the result holds for step functions. For general \\(f \\in L^1(\\mathbb{R})\\), given \\(\\varepsilon > 0\\), choose a step function \\(g\\) with \\(\\|f - g\\|_1 < \\varepsilon\\). Then \\(|\\int f\\,e^{-int}\\,dt| \\le \\|f - g\\|_1 + |\\int g\\,e^{-int}\\,dt| < \\varepsilon + o(1)\\) as \\(|n| \\to \\infty\\).'
                }
            ]
        },
        // ================================================================
        // SECTION 5: Fejer's Theorem & Gibbs Phenomenon
        // ================================================================
        {
            id: 'ch16-sec05',
            title: "Fej\u00E9r's Theorem & Gibbs Phenomenon",
            content: `

<p class="section-bridge"><em>The Dirichlet kernel has slow decay, leading to overshoot near discontinuities (the Gibbs phenomenon). The Ces&agrave;ro means, computed via the Fej&eacute;r kernel, have much better convergence properties: they converge uniformly for continuous functions and in \\(L^p\\) for \\(L^p\\) functions.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define Ces&agrave;ro means and the Fej&eacute;r kernel, prove Fej&eacute;r's theorem on uniform convergence, describe the Gibbs phenomenon quantitatively, and use Fej&eacute;r's theorem to give an alternative proof of the completeness of the trigonometric system.</p>

                <h2>Fej&eacute;r's Theorem &amp; Gibbs Phenomenon</h2>

                <p>The Dirichlet kernel's oscillatory behavior means that Fourier partial sums can converge slowly or exhibit overshoot near discontinuities. Fej&eacute;r's brilliant insight was to use <strong>Ces&agrave;ro means</strong> &mdash; averaging the partial sums &mdash; to obtain a much better-behaved approximation.</p>

                <h3>Ces&agrave;ro Means and the Fej&eacute;r Kernel</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 16.15 &mdash; Ces&agrave;ro Means</div>
                    <div class="env-body">
                        <p>The \\(N\\)th <strong>Ces&agrave;ro mean</strong> (or <strong>Fej&eacute;r mean</strong>) of the Fourier series of \\(f\\) is</p>
                        \\[
                            \\sigma_N f(x) = \\frac{1}{N+1}\\sum_{k=0}^{N} S_k f(x) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(t)\\,F_N(x - t)\\,dt,
                        \\]
                        <p>where \\(F_N\\) is the <strong>Fej&eacute;r kernel</strong>:</p>
                        \\[
                            F_N(t) = \\frac{1}{N+1}\\sum_{k=0}^{N} D_k(t) = \\frac{1}{N+1}\\cdot\\frac{\\sin^2\\big(\\frac{(N+1)t}{2}\\big)}{\\sin^2(t/2)}.
                        \\]
                    </div>
                </div>

                <p>The Fej&eacute;r kernel has three crucial properties that the Dirichlet kernel lacks:</p>
                <ol>
                    <li>\\(F_N(t) \\ge 0\\) for all \\(t\\) (it is a <strong>positive kernel</strong>).</li>
                    <li>\\(\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} F_N(t)\\,dt = 1\\) (normalization).</li>
                    <li>For any \\(\\delta > 0\\), \\(F_N(t) \\to 0\\) uniformly on \\(\\delta \\le |t| \\le \\pi\\) as \\(N \\to \\infty\\) (concentration at the origin).</li>
                </ol>

                <p>In other words, \\(\\{F_N\\}\\) is an <strong>approximate identity</strong> (or "good kernel").</p>

                <div class="viz-placeholder" data-viz="fejer-kernel"></div>

                <h3>Fej&eacute;r's Theorem</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 16.16 &mdash; Fej&eacute;r's Theorem</div>
                    <div class="env-body">
                        <p>If \\(f\\) is continuous and \\(2\\pi\\)-periodic, then \\(\\sigma_N f \\to f\\) <strong>uniformly</strong> on \\([-\\pi, \\pi]\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Since \\(f\\) is continuous on the compact set \\([-\\pi,\\pi]\\) (with periodic endpoints), it is uniformly continuous. Given \\(\\varepsilon > 0\\), choose \\(\\delta > 0\\) so that \\(|t| < \\delta \\Rightarrow |f(x-t) - f(x)| < \\varepsilon\\) for all \\(x\\).</p>
                        <p>Using \\(\\frac{1}{2\\pi}\\int F_N = 1\\) and \\(F_N \\ge 0\\):</p>
                        \\[
                            |\\sigma_N f(x) - f(x)| = \\left|\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}[f(x-t) - f(x)]F_N(t)\\,dt\\right| \\le \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|f(x-t)-f(x)|\\,F_N(t)\\,dt.
                        \\]
                        <p>Split into \\(|t| < \\delta\\) and \\(|t| \\ge \\delta\\). The first part is at most \\(\\varepsilon\\). The second part is at most \\(2\\|f\\|_\\infty \\cdot \\frac{1}{2\\pi}\\int_{\\delta \\le |t| \\le \\pi} F_N(t)\\,dt \\le 2\\|f\\|_\\infty \\cdot \\frac{1}{(N+1)\\sin^2(\\delta/2)} \\to 0\\). \\(\\square\\)</p>
                    </div>
                </div>

                <div class="env-block corollary">
                    <div class="env-title">Corollary 16.17 &mdash; Density of Trigonometric Polynomials</div>
                    <div class="env-body">
                        <p>The trigonometric polynomials are dense in \\(C(\\mathbb{T})\\) (continuous \\(2\\pi\\)-periodic functions) in the uniform norm, and dense in \\(L^p[-\\pi,\\pi]\\) for \\(1 \\le p < \\infty\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Each \\(\\sigma_N f\\) is a trigonometric polynomial (a specific linear combination of \\(e_0, \\ldots, e_N\\)), and \\(\\sigma_N f \\to f\\) uniformly for continuous \\(f\\). The \\(L^p\\) density follows because continuous functions are dense in \\(L^p\\) and uniform convergence implies \\(L^p\\) convergence on a finite interval. \\(\\square\\)</p>
                    </div>
                </div>

                <p>Fej&eacute;r's theorem is, in a sense, stronger than the \\(L^2\\) convergence theorem: it gives <strong>uniform</strong> convergence for continuous functions. The trade-off is that \\(\\sigma_N f\\) is the average of the first \\(N\\) partial sums, not the \\(N\\)th partial sum itself.</p>

                <h3>The Gibbs Phenomenon</h3>

                <p>Return to the square wave. Near the jump at \\(x = 0\\), the partial sums \\(S_N f\\) overshoot the target value. The surprising fact is that this overshoot does <strong>not</strong> diminish as \\(N \\to \\infty\\) &mdash; it converges to a fixed percentage.</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 16.18 &mdash; Gibbs Phenomenon</div>
                    <div class="env-body">
                        <p>For the square wave \\(f(x) = \\text{sgn}(x)\\), the maximum overshoot of \\(S_N f\\) near the discontinuity converges to</p>
                        \\[
                            \\frac{2}{\\pi}\\int_0^{\\pi} \\frac{\\sin t}{t}\\,dt - 1 \\approx 0.0895 \\ldots \\approx 8.95\\%.
                        \\]
                        <p>The partial sums overshoot the jump by about \\(9\\%\\) on each side, and this overshoot persists for all \\(N\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="gibbs-phenomenon"></div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>The Gibbs phenomenon arises because the Dirichlet kernel has significant negative sidelobes. Near a discontinuity, these sidelobes create a "ringing" effect. By contrast, the Fej&eacute;r kernel is nonnegative, so the Ces&agrave;ro means \\(\\sigma_N f\\) do not overshoot &mdash; they approach the jump monotonically, though with a "rounded" transition.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark &mdash; Uniform Convergence and Differentiability</div>
                    <div class="env-body">
                        <p>For \\(C^1\\) periodic functions, the Fourier series converges not just pointwise but <strong>uniformly</strong>. More generally, if \\(f \\in C^k(\\mathbb{T})\\), then \\(\\hat{f}(n) = O(|n|^{-k})\\) and the Fourier series converges uniformly (and absolutely for \\(k \\ge 2\\)). The Gibbs phenomenon occurs precisely because the square wave is not continuous.</p>
                    </div>
                </div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 17</div>
    <div class="env-body">
        <p>Fourier series decompose <em>periodic</em> functions into discrete frequencies. What about non-periodic functions? Chapter 17 introduces the Fourier transform, which passes from sums to integrals and from periodic to non-periodic settings. The Plancherel theorem, the non-periodic analogue of Parseval's identity, establishes the Fourier transform as an isometry on \\(L^2(\\mathbb{R})\\). This final chapter brings the entire course full circle: the measure theory, integration, \\(L^p\\) spaces, and Hilbert space structure all come together in the Fourier transform.</p>
    </div>
</div>

            `,
            visualizations: [
                {
                    id: 'fejer-kernel',
                    title: 'Fej\u00E9r Kernel vs Dirichlet Kernel',
                    description: 'Compare the Fejer and Dirichlet kernels side by side. The Fejer kernel is always nonnegative, making it a "good kernel" (approximate identity).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 400, scale: 55, originX: 60, originY: 200 });
                        var N = 8;
                        var showDirichlet = true;
                        var showFejer = true;

                        VizEngine.createSlider(controls, 'N', 1, 40, 8, 1, function(v) { N = Math.round(v); });
                        VizEngine.createButton(controls, 'Toggle Dirichlet', function() { showDirichlet = !showDirichlet; });
                        VizEngine.createButton(controls, 'Toggle Fej\u00E9r', function() { showFejer = !showFejer; });

                        function dirichlet(t, n) {
                            if (Math.abs(t) < 1e-10) return 2 * n + 1;
                            return Math.sin((n + 0.5) * t) / Math.sin(t / 2);
                        }

                        function fejer(t, n) {
                            if (Math.abs(t) < 1e-10) return n + 1;
                            var halfT = t / 2;
                            var sinHalf = Math.sin(halfT);
                            if (Math.abs(sinHalf) < 1e-10) return n + 1;
                            var sinN = Math.sin((n + 1) * halfT);
                            return sinN * sinN / ((n + 1) * sinHalf * sinHalf);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var leftM = 70, rightM = 20, topM = 40, botM = 50;
                            var plotW = viz.width - leftM - rightM;
                            var plotH = viz.height - topM - botM;
                            var xMin = -Math.PI, xMax = Math.PI;

                            var dPeak = 2 * N + 1;
                            var fPeak = N + 1;
                            var peak = Math.max(dPeak, fPeak);
                            var yMin = -peak * 0.3, yMax = peak * 1.15;

                            function toPlot(x, y) {
                                var px = leftM + (x - xMin) / (xMax - xMin) * plotW;
                                var py = topM + (1 - (y - yMin) / (yMax - yMin)) * plotH;
                                return [px, py];
                            }

                            // Zero line
                            var zeroY = toPlot(0, 0)[1];
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(leftM, zeroY); ctx.lineTo(leftM + plotW, zeroY); ctx.stroke();

                            var steps = 800;

                            // Draw Dirichlet
                            if (showDirichlet) {
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var x = xMin + (xMax - xMin) * i / steps;
                                    var y = dirichlet(x, N);
                                    var pt = toPlot(x, y);
                                    i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                                }
                                ctx.stroke(); ctx.setLineDash([]);
                            }

                            // Draw Fejer (filled)
                            if (showFejer) {
                                ctx.beginPath();
                                ctx.moveTo(toPlot(xMin, 0)[0], zeroY);
                                for (var i = 0; i <= steps; i++) {
                                    var x = xMin + (xMax - xMin) * i / steps;
                                    var y = fejer(x, N);
                                    var pt = toPlot(x, y);
                                    ctx.lineTo(pt[0], pt[1]);
                                }
                                ctx.lineTo(toPlot(xMax, 0)[0], zeroY);
                                ctx.closePath();
                                ctx.fillStyle = viz.colors.blue + '22';
                                ctx.fill();

                                ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var x = xMin + (xMax - xMin) * i / steps;
                                    var y = fejer(x, N);
                                    var pt = toPlot(x, y);
                                    i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                                }
                                ctx.stroke();
                            }

                            // X labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var xlabs = [[-Math.PI, '-\u03C0'], [0, '0'], [Math.PI, '\u03C0']];
                            for (var i = 0; i < xlabs.length; i++) {
                                var pt = toPlot(xlabs[i][0], 0);
                                ctx.fillText(xlabs[i][1], pt[0], topM + plotH + 6);
                            }

                            // Title and legend
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Fej\u00E9r Kernel vs Dirichlet Kernel (N = ' + N + ')', viz.width / 2, 5);

                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            if (showFejer) { ctx.fillStyle = viz.colors.blue; ctx.fillText('\u2014 Fej\u00E9r F_' + N + ' (peak = ' + fPeak + ', always \u2265 0)', leftM + 10, topM + 8); }
                            if (showDirichlet) { ctx.fillStyle = viz.colors.red; ctx.fillText('-- Dirichlet D_' + N + ' (peak = ' + dPeak + ', oscillates)', leftM + 10, topM + 24); }
                        }

                        viz.animate(draw);
                    }
                },
                {
                    id: 'gibbs-phenomenon',
                    title: 'Gibbs Phenomenon',
                    description: 'See the ~9% overshoot near jump discontinuities that persists even as N grows. The overshoot narrows but never vanishes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 420, scale: 55, originX: 60, originY: 210 });
                        var N = 10;
                        var showCesaro = false;

                        VizEngine.createSlider(controls, 'N (terms)', 1, 120, 10, 1, function(v) { N = Math.round(v); });
                        VizEngine.createButton(controls, 'Toggle Ces\u00E0ro Mean', function() { showCesaro = !showCesaro; });

                        function squareWave(x) {
                            if (x > 0 && x < Math.PI) return 1;
                            if (x < 0 && x > -Math.PI) return -1;
                            return 0;
                        }

                        function fourierSquare(x, terms) {
                            var s = 0;
                            for (var k = 0; k < terms; k++) {
                                var n = 2 * k + 1;
                                s += Math.sin(n * x) / n;
                            }
                            return s * 4 / Math.PI;
                        }

                        function cesaroSquare(x, terms) {
                            // Average of S_0, S_1, ..., S_N
                            var total = 0;
                            var partialSum = 0;
                            for (var k = 0; k <= terms; k++) {
                                // S_k: partial sum with frequencies up to k
                                // For the square wave, only odd harmonics contribute
                                // Add the k-th harmonic if it contributes
                                if (k > 0 && k % 2 === 1) {
                                    partialSum += (4 / (Math.PI * k)) * Math.sin(k * x);
                                }
                                total += partialSum;
                            }
                            return total / (terms + 1);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var leftM = 70, rightM = 20, topM = 40, botM = 50;
                            var plotW = viz.width - leftM - rightM;
                            var plotH = viz.height - topM - botM;
                            var xMin = -Math.PI - 0.3, xMax = Math.PI + 0.3;
                            var yMin = -1.5, yMax = 1.5;

                            function toPlot(x, y) {
                                var px = leftM + (x - xMin) / (xMax - xMin) * plotW;
                                var py = topM + (1 - (y - yMin) / (yMax - yMin)) * plotH;
                                return [px, py];
                            }

                            // Axes
                            var zeroY = toPlot(0, 0)[1];
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(leftM, zeroY); ctx.lineTo(leftM + plotW, zeroY); ctx.stroke();
                            var zeroX = toPlot(0, 0)[0];
                            ctx.beginPath(); ctx.moveTo(zeroX, topM); ctx.lineTo(zeroX, topM + plotH); ctx.stroke();

                            // Overshoot reference lines at ~1.0895 and -1.0895
                            var overshoot = 1.0895;
                            ctx.strokeStyle = viz.colors.yellow + '66'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            var osY1 = toPlot(0, overshoot)[1];
                            var osY2 = toPlot(0, -overshoot)[1];
                            ctx.beginPath(); ctx.moveTo(leftM, osY1); ctx.lineTo(leftM + plotW, osY1); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(leftM, osY2); ctx.lineTo(leftM + plotW, osY2); ctx.stroke();
                            // Lines at +/-1
                            var oneY = toPlot(0, 1)[1];
                            var negOneY = toPlot(0, -1)[1];
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.beginPath(); ctx.moveTo(leftM, oneY); ctx.lineTo(leftM + plotW, oneY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(leftM, negOneY); ctx.lineTo(leftM + plotW, negOneY); ctx.stroke();
                            ctx.setLineDash([]);

                            var steps = 800;

                            // Draw target (dashed)
                            ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
                            // Left segment
                            var pt1 = toPlot(-Math.PI, -1), pt2 = toPlot(0, -1);
                            ctx.beginPath(); ctx.moveTo(pt1[0], pt1[1]); ctx.lineTo(pt2[0], pt2[1]); ctx.stroke();
                            // Right segment
                            pt1 = toPlot(0, 1); pt2 = toPlot(Math.PI, 1);
                            ctx.beginPath(); ctx.moveTo(pt1[0], pt1[1]); ctx.lineTo(pt2[0], pt2[1]); ctx.stroke();
                            // Jump
                            ctx.beginPath(); ctx.moveTo(toPlot(0, -1)[0], toPlot(0, -1)[1]); ctx.lineTo(toPlot(0, 1)[0], toPlot(0, 1)[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw Fourier partial sum
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = -Math.PI + 2 * Math.PI * i / steps;
                                var y = fourierSquare(x, N);
                                var pt = toPlot(x, y);
                                i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();

                            // Draw Cesaro mean if toggled
                            if (showCesaro) {
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var x = -Math.PI + 2 * Math.PI * i / steps;
                                    var y = cesaroSquare(x, N);
                                    var pt = toPlot(x, y);
                                    i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                                }
                                ctx.stroke();
                            }

                            // X labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('-\u03C0', toPlot(-Math.PI, 0)[0], topM + plotH + 6);
                            ctx.fillText('0', toPlot(0, 0)[0], topM + plotH + 6);
                            ctx.fillText('\u03C0', toPlot(Math.PI, 0)[0], topM + plotH + 6);

                            // Y labels
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('1', leftM - 6, oneY);
                            ctx.fillText('-1', leftM - 6, negOneY);

                            // Overshoot label
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                            ctx.fillText('\u22481.089 (\u22489% overshoot)', leftM + plotW - 200, osY1 - 2);

                            // Find actual max near 0+
                            var maxVal = 0;
                            for (var i = 1; i < 200; i++) {
                                var x = Math.PI * i / 200 / N;
                                var y = fourierSquare(x, N);
                                if (y > maxVal) maxVal = y;
                            }

                            // Title and legend
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Gibbs Phenomenon: S_' + N + ' (square wave)', viz.width / 2, 5);

                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('\u2014 S_' + N + ' f  (max \u2248 ' + maxVal.toFixed(4) + ')', leftM + 10, topM + 8);
                            if (showCesaro) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('\u2014 \u03C3_' + N + ' f (Ces\u00E0ro mean, no overshoot)', leftM + 10, topM + 24);
                            }
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the Fej\\(\\text{\\\'e}\\)r kernel \\(F_N(t) \\ge 0\\) for all \\(t\\).',
                    hint: 'Use the closed form \\(F_N(t) = \\frac{1}{N+1}\\cdot\\frac{\\sin^2((N+1)t/2)}{\\sin^2(t/2)}\\).',
                    solution: 'From the closed form, \\(F_N(t) = \\frac{1}{N+1}\\cdot\\frac{\\sin^2((N+1)t/2)}{\\sin^2(t/2)}\\). Both numerator and denominator are squares, hence nonnegative, and the denominator is zero only when \\(t\\) is a multiple of \\(2\\pi\\), where \\(F_N\\) is defined by continuity. So \\(F_N(t) \\ge 0\\) everywhere.'
                },
                {
                    question: 'Prove that \\(\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} F_N(t)\\,dt = 1\\).',
                    hint: 'Use the definition \\(F_N = \\frac{1}{N+1}\\sum_{k=0}^{N} D_k\\) and the fact that each Dirichlet kernel integrates to \\(2\\pi\\).',
                    solution: '\\(\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} F_N(t)\\,dt = \\frac{1}{N+1}\\sum_{k=0}^{N} \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} D_k(t)\\,dt = \\frac{1}{N+1}\\sum_{k=0}^{N} 1 = 1\\).'
                },
                {
                    question: 'Use Fej\\(\\text{\\\'e}\\)r\'s theorem to prove that if \\(f\\) is continuous and \\(2\\pi\\)-periodic with \\(\\hat{f}(n) = 0\\) for all \\(n\\), then \\(f = 0\\).',
                    hint: 'What are the Ces\\(\\text{\\`a}\\)ro means \\(\\sigma_N f\\) in terms of the Fourier coefficients?',
                    solution: 'The Ces\\(\\text{\\`a}\\)ro means are \\(\\sigma_N f(x) = \\sum_{|n| \\le N}(1 - \\frac{|n|}{N+1})\\hat{f}(n)e^{inx}\\). If all \\(\\hat{f}(n) = 0\\), then \\(\\sigma_N f = 0\\) for all \\(N\\). By Fej\\(\\text{\\\'e}\\)r\'s theorem, \\(\\sigma_N f \\to f\\) uniformly, so \\(f = 0\\).'
                },
                {
                    question: 'Show that the Gibbs overshoot value \\(\\frac{2}{\\pi}\\int_0^{\\pi}\\frac{\\sin t}{t}\\,dt\\) is approximately \\(1.179\\). What percentage overshoot does this represent for a unit jump?',
                    hint: 'The value of the sine integral \\(\\text{Si}(\\pi) = \\int_0^{\\pi}\\frac{\\sin t}{t}\\,dt \\approx 1.8519\\ldots\\)',
                    solution: '\\(\\frac{2}{\\pi}\\cdot\\text{Si}(\\pi) = \\frac{2}{\\pi}\\cdot 1.8519\\ldots \\approx 1.1790\\). For the square wave with jump from \\(-1\\) to \\(1\\) (total jump height \\(2\\)), the partial sums overshoot to approximately \\(1.179\\) instead of \\(1\\). The overshoot above the target value is \\(0.179\\), which is \\(0.179/2 \\approx 8.95\\%\\) of the total jump height.'
                },
                {
                    question: 'Show that if \\(f\\) is \\(2\\pi\\)-periodic and Lipschitz continuous (\\(|f(x) - f(y)| \\le M|x-y|\\) for some \\(M\\)), then \\(S_N f \\to f\\) uniformly.',
                    hint: 'A Lipschitz function satisfies the Dini condition uniformly. Alternatively, show \\(\\hat{f}(n) = O(1/n)\\) by integration by parts, and use the fact that \\(\\sum |\\hat{f}(n)| < \\infty\\) is not quite enough &mdash; but the Dirichlet-Jordan test applies.',
                    solution: 'Since \\(f\\) is Lipschitz, \\(|f(x_0+t)+f(x_0-t)-2f(x_0)| \\le 2Mt\\), so \\(\\int_0^{\\pi}\\frac{|f(x_0+t)+f(x_0-t)-2f(x_0)|}{t}\\,dt \\le 2M\\pi < \\infty\\). Dini\'s test gives pointwise convergence at every \\(x_0\\). Since the Lipschitz bound is uniform in \\(x_0\\), a careful analysis of the proof shows the convergence is uniform. Alternatively, \\(f\\) is of bounded variation, so the Dirichlet-Jordan theorem gives uniform convergence.'
                },
                {
                    question: 'Compute the Ces\\(\\text{\\`a}\\)ro means \\(\\sigma_N f(x)\\) for the square wave \\(f(x) = \\text{sgn}(x)\\) using the Fej\\(\\text{\\\'e}\\)r kernel, and verify that \\(|\\sigma_N f(x)| \\le 1\\) for all \\(x\\) and \\(N\\).',
                    hint: 'Use the fact that \\(F_N \\ge 0\\) and \\(\\frac{1}{2\\pi}\\int F_N = 1\\).',
                    solution: '\\(\\sigma_N f(x) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(t) F_N(x-t)\\,dt\\). Since \\(|f(t)| \\le 1\\) and \\(F_N \\ge 0\\): \\(|\\sigma_N f(x)| \\le \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|f(t)|F_N(x-t)\\,dt \\le \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} F_N(x-t)\\,dt = 1\\). The nonnegativity of the Fej\\(\\text{\\\'e}\\)r kernel prevents overshoot, unlike the Dirichlet kernel.'
                }
            ]
        }
    ]
});
