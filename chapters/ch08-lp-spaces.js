window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: 'Lp Spaces',
    subtitle: 'Function spaces with p-integrable norms: the backbone of modern analysis and PDEs.',
    sections: [
        // ============================================================
        // SECTION 1: The Lp Norm
        // ============================================================
        {
            id: 'ch08-sec01',
            title: 'The Lp Norm',
            content: `

<div class="env-block intuition">
    <div class="env-title">Function Spaces Enter the Stage</div>
    <div class="env-body">
        <p>Chapters 4 through 7 developed the Lebesgue integral and explored how sequences of functions can converge. Now we shift perspective: instead of studying individual functions, we study <em>spaces</em> of functions. The \\(L^p\\) spaces, for \\(1 \\le p \\le \\infty\\), are Banach spaces of functions whose \\(p\\)-th power is integrable. They are the central objects in modern analysis, providing the natural framework for PDEs, Fourier analysis, and probability. This chapter establishes their fundamental structure.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define the \\(L^p\\) norm, show it is well-defined on equivalence classes of a.e.-equal functions, introduce the essential supremum for \\(L^\\infty\\), and explore the inclusion relations among \\(L^p\\) spaces.</p>

                <h2>The L<sup>p</sup> Norm</h2>

                <p>Having developed the Lebesgue integral in earlier chapters, we are now ready to build <em>function spaces</em>: structured collections of functions equipped with a notion of distance. The L<sup>p</sup> spaces are the most important such spaces in analysis, providing the natural habitat for solutions to PDEs, Fourier analysis, and probability theory.</p>

                <h3>Definition of L<sup>p</sup></h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.1 (L<sup>p</sup> Space)</div>
                    <div class="env-body">
                        <p>Let \\((X, \\mathcal{M}, \\mu)\\) be a measure space and \\(1 \\leq p < \\infty\\). The space \\(L^p(X, \\mu)\\) consists of all measurable functions \\(f : X \\to \\mathbb{R}\\) (or \\(\\mathbb{C}\\)) such that</p>
                        \\[\\int_X |f|^p \\, d\\mu < \\infty.\\]
                        <p>The <strong>\\(L^p\\) norm</strong> is defined by</p>
                        \\[\\|f\\|_p = \\left( \\int_X |f|^p \\, d\\mu \\right)^{1/p}.\\]
                    </div>
                </div>

                <p>The notation \\(\\|f\\|_p\\) is suggestive: it looks like a norm. But is it really one? There is a subtlety.</p>

                <h3>The Problem with Pointwise Equality</h3>

                <p>A norm must satisfy \\(\\|f\\|_p = 0 \\Rightarrow f = 0\\). But \\(\\|f\\|_p = 0\\) only implies \\(f = 0\\) <em>almost everywhere</em>, not pointwise. For example, the function that is \\(1\\) at a single point and \\(0\\) elsewhere has \\(\\|f\\|_1 = 0\\) (with respect to Lebesgue measure), yet \\(f \\neq 0\\).</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.2 (Equivalence Classes)</div>
                    <div class="env-body">
                        <p>We identify functions that agree almost everywhere: \\(f \\sim g\\) if \\(f = g\\) \\(\\mu\\)-a.e. Formally, \\(L^p(X, \\mu)\\) is the quotient space of \\(p\\)-integrable functions modulo this equivalence relation. Each element of \\(L^p\\) is an equivalence class \\([f]\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>In practice, we write \\(f \\in L^p\\) and treat it as a function, with the understanding that any statement about \\(f\\) holds only up to a set of measure zero. This is one of the philosophical shifts that distinguishes measure-theoretic analysis from classical analysis.</p>
                    </div>
                </div>

                <h3>Basic Properties of the Norm</h3>

                <p>The \\(L^p\\) norm satisfies two of the three norm axioms immediately:</p>
                <ul>
                    <li><strong>Positive definiteness:</strong> \\(\\|f\\|_p \\geq 0\\), and \\(\\|f\\|_p = 0 \\iff f = 0\\) a.e. (hence \\([f] = [0]\\) in the quotient).</li>
                    <li><strong>Homogeneity:</strong> \\(\\|\\alpha f\\|_p = |\\alpha| \\cdot \\|f\\|_p\\) for all scalars \\(\\alpha\\).</li>
                    <li><strong>Triangle inequality:</strong> \\(\\|f + g\\|_p \\leq \\|f\\|_p + \\|g\\|_p\\). This is <em>Minkowski's inequality</em>, which requires proof (Section 3).</li>
                </ul>

                <p>The first two properties follow directly from properties of the integral. The triangle inequality is the deep result that requires the machinery of Holder's inequality.</p>

                <div class="viz-placeholder" data-viz="lp-norm-comparison"></div>

                <h3>Special Cases</h3>

                <div class="env-block example">
                    <div class="env-title">Example 8.3 (Important cases of \\(p\\))</div>
                    <div class="env-body">
                        <p><strong>\\(p = 1\\):</strong> \\(\\|f\\|_1 = \\int |f| \\, d\\mu\\). The space of absolutely integrable functions. The norm is simply the total area under \\(|f|\\).</p>
                        <p><strong>\\(p = 2\\):</strong> \\(\\|f\\|_2 = \\left(\\int |f|^2 \\, d\\mu\\right)^{1/2}\\). This is the most important case: \\(L^2\\) is a <strong>Hilbert space</strong> with inner product \\(\\langle f, g \\rangle = \\int f \\overline{g} \\, d\\mu\\). The norm comes from the inner product: \\(\\|f\\|_2 = \\sqrt{\\langle f, f \\rangle}\\).</p>
                        <p><strong>\\(p = \\infty\\):</strong> The essential supremum norm (covered in Section 5).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 8.4 (A function in \\(L^p\\) for some but not all \\(p\\))</div>
                    <div class="env-body">
                        <p>On \\((0, 1]\\) with Lebesgue measure, consider \\(f(x) = x^{-1/3}\\). Then:</p>
                        \\[\\int_0^1 x^{-p/3} \\, dx = \\frac{x^{1 - p/3}}{1 - p/3}\\Big|_0^1\\]
                        <p>converges if and only if \\(1 - p/3 > 0\\), i.e., \\(p < 3\\). So \\(f \\in L^p(0,1)\\) for \\(p < 3\\) but \\(f \\notin L^p(0,1)\\) for \\(p \\geq 3\\).</p>
                    </div>
                </div>

                <h3>The Inclusion Structure</h3>

                <p>For a finite measure space \\(\\mu(X) < \\infty\\) and \\(1 \\leq p \\leq q \\leq \\infty\\), we have the continuous embedding</p>
                \\[L^q(X) \\subseteq L^p(X), \\quad \\|f\\|_p \\leq \\mu(X)^{1/p - 1/q} \\|f\\|_q.\\]
                <p>In words: on a finite measure space, higher integrability implies lower integrability. This is a consequence of Holder's inequality applied to \\(|f|^p\\) and \\(1\\).</p>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>On \\(\\mathbb{R}\\) with Lebesgue measure (an infinite measure space), neither \\(L^p \\subseteq L^q\\) nor \\(L^q \\subseteq L^p\\) holds in general. For example, \\(f(x) = (1+|x|)^{-1}\\) is in \\(L^2(\\mathbb{R})\\) but not in \\(L^1(\\mathbb{R})\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="lp-inclusions"></div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>Think of the exponent \\(p\\) as a "magnifier": raising \\(|f|\\) to the \\(p\\)-th power amplifies large values of \\(|f|\\) and shrinks small values. As \\(p\\) increases, the norm becomes more sensitive to the peaks of \\(f\\) and less sensitive to the tails. In the limit \\(p \\to \\infty\\), only the essential supremum matters.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'lp-norm-comparison',
                    title: 'Lp Norms of a Function',
                    description: 'Compare the Lp norm of a function for different values of p. Drag the slider to see how |f|^p changes shape.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 60, originX: 80, originY: 320 });
                        var p = 2;

                        function theFunc(x) {
                            if (x < 0 || x > 1) return 0;
                            return Math.sin(Math.PI * x) + 0.5 * Math.sin(3 * Math.PI * x);
                        }

                        function draw() {
                            viz.clear();
                            // Manual axes
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            // x-axis
                            ctx.beginPath();
                            var sx0 = 80, sy0 = 320, sx1 = 680, sy1 = 320;
                            ctx.moveTo(sx0, sy0); ctx.lineTo(sx1, sy1); ctx.stroke();
                            // y-axis
                            ctx.beginPath();
                            ctx.moveTo(sx0, sy0); ctx.lineTo(sx0, 20); ctx.stroke();

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 10; i++) {
                                var xv = i / 10;
                                var sxi = 80 + xv * 600;
                                if (i % 2 === 0) ctx.fillText(xv.toFixed(1), sxi, 325);
                            }

                            // y-axis labels
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var j = 0; j <= 5; j++) {
                                var yv = j * 0.5;
                                var syj = 320 - yv * 120;
                                if (syj > 15) ctx.fillText(yv.toFixed(1), 74, syj);
                            }

                            // Draw |f(x)|
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var k = 0; k <= 300; k++) {
                                var xk = k / 300;
                                var yk = Math.abs(theFunc(xk));
                                var sxk = 80 + xk * 600;
                                var syk = 320 - yk * 120;
                                if (k === 0) ctx.moveTo(sxk, syk); else ctx.lineTo(sxk, syk);
                            }
                            ctx.stroke();

                            // Draw |f(x)|^p and shade
                            ctx.fillStyle = viz.colors.orange + '33';
                            ctx.beginPath();
                            ctx.moveTo(80, 320);
                            for (var m = 0; m <= 300; m++) {
                                var xm = m / 300;
                                var ym = Math.pow(Math.abs(theFunc(xm)), p);
                                var sxm = 80 + xm * 600;
                                var sym = 320 - ym * 120;
                                ctx.lineTo(sxm, sym);
                            }
                            ctx.lineTo(680, 320);
                            ctx.closePath();
                            ctx.fill();

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var n = 0; n <= 300; n++) {
                                var xn = n / 300;
                                var yn = Math.pow(Math.abs(theFunc(xn)), p);
                                var sxn = 80 + xn * 600;
                                var syn = 320 - yn * 120;
                                if (n === 0) ctx.moveTo(sxn, syn); else ctx.lineTo(sxn, syn);
                            }
                            ctx.stroke();

                            // Compute norm
                            var integral = 0;
                            var N = 1000;
                            for (var q = 0; q < N; q++) {
                                var xq = (q + 0.5) / N;
                                integral += Math.pow(Math.abs(theFunc(xq)), p) / N;
                            }
                            var norm = Math.pow(integral, 1 / p);

                            // Labels
                            viz.screenText('|f(x)|', 640, 180, viz.colors.blue, 14, 'left');
                            viz.screenText('|f(x)|^p', 640, 130, viz.colors.orange, 14, 'left');
                            viz.screenText('p = ' + p.toFixed(1) + '    ||f||_p = ' + norm.toFixed(3), 350, 380, viz.colors.white, 14);
                        }

                        VizEngine.createSlider(controls, 'p', 0.5, 6, 2, 0.1, function(v) { p = v; draw(); });
                        draw();
                    }
                },
                {
                    id: 'lp-inclusions',
                    title: 'Lp Inclusion on Finite Measure Spaces',
                    description: 'On [0,1], higher p means smaller Lp space. A function with a singularity may belong to Lp for small p but not large p.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 60, originX: 80, originY: 320 });
                        var alpha = 0.33;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(80, 320); ctx.lineTo(680, 320); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 320); ctx.lineTo(80, 20); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 10; i += 2) {
                                ctx.fillText((i / 10).toFixed(1), 80 + i * 60, 325);
                            }

                            // Draw f(x) = x^{-alpha} for different clipping
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple];
                            var ps = [1, 2, 3, 5];

                            for (var pi = 0; pi < ps.length; pi++) {
                                var pVal = ps[pi];
                                var inLp = (1 - pVal * alpha > 0);
                                ctx.strokeStyle = colors[pi];
                                ctx.lineWidth = inLp ? 2 : 1;
                                if (!inLp) ctx.setLineDash([4, 4]);

                                // Compute norm
                                var integ = 0;
                                var N = 2000;
                                for (var q = 0; q < N; q++) {
                                    var xq = (q + 0.5) / N;
                                    integ += Math.pow(Math.max(xq, 0.001), -pVal * alpha) / N;
                                }

                                var label = 'p=' + pVal;
                                if (inLp) {
                                    label += ' (in Lp, norm=' + Math.pow(integ, 1 / pVal).toFixed(2) + ')';
                                } else {
                                    label += ' (NOT in Lp)';
                                }

                                viz.screenText(label, 500, 30 + pi * 20, colors[pi], 12, 'left');
                                ctx.setLineDash([]);
                            }

                            // Draw the function
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var k = 1; k <= 300; k++) {
                                var xk = k / 300;
                                var yk = Math.pow(Math.max(xk, 0.003), -alpha);
                                var sxk = 80 + xk * 600;
                                var syk = 320 - Math.min(yk, 2.5) * 120;
                                if (k === 1) ctx.moveTo(sxk, syk); else ctx.lineTo(sxk, syk);
                            }
                            ctx.stroke();

                            var critP = (1 / alpha).toFixed(2);
                            viz.screenText('f(x) = x^{-' + alpha.toFixed(2) + '}  on (0,1]', 350, 15, viz.colors.white, 14);
                            viz.screenText('Critical p = 1/alpha = ' + critP, 350, 380, viz.colors.yellow, 13);
                        }

                        VizEngine.createSlider(controls, 'alpha', 0.05, 0.95, 0.33, 0.01, function(v) { alpha = v; draw(); });
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex01',
                    type: 'proof',
                    question: 'Prove that the Lp norm is homogeneous: for any scalar c and f in Lp, we have ||cf||_p = |c| ||f||_p.',
                    hint: 'Use the property |cf|^p = |c|^p |f|^p and linearity of the integral.',
                    solution: 'We compute: ||cf||_p = (integral |cf|^p dmu)^{1/p} = (integral |c|^p |f|^p dmu)^{1/p} = (|c|^p integral |f|^p dmu)^{1/p} = |c| (integral |f|^p dmu)^{1/p} = |c| ||f||_p. The key step is pulling the constant |c|^p out of the integral.'
                },
                {
                    id: 'ch08-ex02',
                    type: 'computation',
                    question: 'Let f(x) = x^{-1/4} on (0,1] with Lebesgue measure. For which values of p in [1, infinity) is f in Lp(0,1)?',
                    hint: 'Compute the integral of |f|^p = x^{-p/4} on (0,1]. When does it converge?',
                    solution: 'We need integral_0^1 x^{-p/4} dx < infinity. The integral equals x^{1-p/4}/(1-p/4) evaluated at 0 and 1, which converges if and only if 1 - p/4 > 0, i.e., p < 4. So f is in Lp(0,1) for 1 <= p < 4.'
                },
                {
                    id: 'ch08-ex03',
                    type: 'proof',
                    question: 'Show that on a probability space (mu(X) = 1), if 1 <= p <= q < infinity then Lq(X) is contained in Lp(X) and ||f||_p <= ||f||_q.',
                    hint: 'Apply Jensen\'s inequality to the convex function t -> t^{q/p} with the probability measure mu.',
                    solution: 'Since q/p >= 1, the function phi(t) = t^{q/p} is convex. By Jensen\'s inequality applied to |f|^p: (integral |f|^p dmu)^{q/p} <= integral |f|^q dmu. Taking q/p-th roots (which preserves the inequality since q/p >= 1): (integral |f|^p dmu)^{1/p} <= (integral |f|^q dmu)^{1/q}, i.e., ||f||_p <= ||f||_q. If f is in Lq then ||f||_q < infinity, hence ||f||_p < infinity and f is in Lp.'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Holder's Inequality
        // ============================================================
        {
            id: 'ch08-sec02',
            title: 'Holder\'s Inequality',
            content: `

<p class="section-bridge"><em>To prove that the \\(L^p\\) norm satisfies the triangle inequality (making \\(L^p\\) a normed space), we need H&ouml;lder's inequality, the fundamental link between \\(L^p\\) and its dual exponent \\(L^q\\). This inequality is the single most important tool in \\(L^p\\) theory.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove H&ouml;lder's inequality using Young's inequality, introduce conjugate exponents \\(1/p + 1/q = 1\\), and characterize the equality case.</p>

                <h2>Holder's Inequality</h2>

                <p>Holder's inequality is the fundamental tool for estimating integrals of products. It generalizes the Cauchy-Schwarz inequality from \\(L^2\\) to arbitrary \\(L^p\\) spaces and is the key ingredient in proving that \\(L^p\\) is a normed vector space.</p>

                <h3>Conjugate Exponents</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.5 (Conjugate Exponents)</div>
                    <div class="env-body">
                        <p>We say \\(p\\) and \\(q\\) are <strong>conjugate exponents</strong> (or Holder conjugates) if \\(1 \\leq p \\leq \\infty\\) and</p>
                        \\[\\frac{1}{p} + \\frac{1}{q} = 1.\\]
                        <p>Equivalently, \\(q = \\frac{p}{p-1}\\). We write \\(p' = q\\). The extreme cases are: \\(p = 1 \\Leftrightarrow q = \\infty\\) and \\(p = 2 \\Leftrightarrow q = 2\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="holder-conjugates"></div>

                <h3>Young's Inequality</h3>

                <p>The proof of Holder's inequality relies on a simple but elegant inequality about real numbers:</p>

                <div class="env-block theorem">
                    <div class="env-title">Lemma 8.6 (Young's Inequality)</div>
                    <div class="env-body">
                        <p>For \\(a, b \\geq 0\\) and conjugate exponents \\(p, q\\) (with \\(1 < p < \\infty\\)):</p>
                        \\[ab \\leq \\frac{a^p}{p} + \\frac{b^q}{q}.\\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The function \\(t \\mapsto e^t\\) is convex. With \\(\\frac{1}{p} + \\frac{1}{q} = 1\\):</p>
                        \\[ab = e^{\\ln a} \\cdot e^{\\ln b} = e^{\\ln a + \\ln b}.\\]
                        <p>By convexity of the exponential:</p>
                        \\[e^{\\frac{1}{p}(p \\ln a) + \\frac{1}{q}(q \\ln b)} \\leq \\frac{1}{p} e^{p \\ln a} + \\frac{1}{q} e^{q \\ln b} = \\frac{a^p}{p} + \\frac{b^q}{q}.\\]
                        <p>If \\(a = 0\\) or \\(b = 0\\), the inequality is trivial.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Geometric Interpretation</div>
                    <div class="env-body">
                        <p>Young's inequality says the rectangle with sides \\(a\\) and \\(b\\) has area at most \\(\\frac{a^p}{p} + \\frac{b^q}{q}\\). Equality holds precisely when \\(a^p = b^q\\), i.e., the "power areas" are balanced.</p>
                    </div>
                </div>

                <h3>Holder's Inequality</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.7 (Holder's Inequality)</div>
                    <div class="env-body">
                        <p>Let \\(1 < p < \\infty\\) and \\(\\frac{1}{p} + \\frac{1}{q} = 1\\). If \\(f \\in L^p\\) and \\(g \\in L^q\\), then \\(fg \\in L^1\\) and</p>
                        \\[\\|fg\\|_1 = \\int |fg| \\, d\\mu \\leq \\|f\\|_p \\cdot \\|g\\|_q.\\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>If \\(\\|f\\|_p = 0\\) or \\(\\|g\\|_q = 0\\), then \\(f = 0\\) or \\(g = 0\\) a.e., so \\(fg = 0\\) a.e. and the inequality is trivial.</p>
                        <p>Otherwise, define the normalized functions \\(\\tilde{f} = f / \\|f\\|_p\\) and \\(\\tilde{g} = g / \\|g\\|_q\\). Apply Young's inequality pointwise:</p>
                        \\[|\\tilde{f}(x)| \\cdot |\\tilde{g}(x)| \\leq \\frac{|\\tilde{f}(x)|^p}{p} + \\frac{|\\tilde{g}(x)|^q}{q}.\\]
                        <p>Integrate both sides:</p>
                        \\[\\int \\frac{|f| \\cdot |g|}{\\|f\\|_p \\|g\\|_q} \\, d\\mu \\leq \\frac{1}{p} \\cdot \\frac{\\|f\\|_p^p}{\\|f\\|_p^p} + \\frac{1}{q} \\cdot \\frac{\\|g\\|_q^q}{\\|g\\|_q^q} = \\frac{1}{p} + \\frac{1}{q} = 1.\\]
                        <p>Multiplying both sides by \\(\\|f\\|_p \\|g\\|_q\\) gives the result.</p>
                    </div>
                </div>

                <h3>Equality Conditions</h3>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 8.8 (Equality in Holder)</div>
                    <div class="env-body">
                        <p>Equality holds in Holder's inequality if and only if \\(|f|^p\\) and \\(|g|^q\\) are proportional a.e., that is, there exist constants \\(\\alpha, \\beta \\geq 0\\) (not both zero) such that</p>
                        \\[\\alpha |f(x)|^p = \\beta |g(x)|^q \\quad \\text{a.e.}\\]
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 8.9 (Cauchy-Schwarz as a special case)</div>
                    <div class="env-body">
                        <p>When \\(p = q = 2\\), Holder's inequality becomes the <strong>Cauchy-Schwarz inequality</strong>:</p>
                        \\[\\int |fg| \\, d\\mu \\leq \\|f\\|_2 \\cdot \\|g\\|_2.\\]
                        <p>Equality holds when \\(f\\) and \\(g\\) are proportional a.e.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>Holder's inequality says: the integral of a product can be controlled by the individual Lp and Lq norms. The exponents must be "complementary" (\\(1/p + 1/q = 1\\)), ensuring that f and g share the integrability burden. If f lives in Lp, then multiplying by a function in the conjugate space Lq always produces something integrable.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'holder-conjugates',
                    title: 'Holder Conjugate Exponents',
                    description: 'Explore the relationship 1/p + 1/q = 1. Drag p to see how q changes. The curve shows the conjugate pair on a hyperbola.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 420, scale: 55, originX: 80, originY: 340 });
                        var pVal = 2;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Custom axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(80, 340); ctx.lineTo(680, 340); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 340); ctx.lineTo(80, 20); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 1; i <= 10; i++) {
                                ctx.fillText(i, 80 + i * 55, 345);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var j = 1; j <= 5; j++) {
                                ctx.fillText(j, 74, 340 - j * 55);
                            }

                            viz.screenText('p', 680, 355, viz.colors.text, 13);
                            viz.screenText('q', 65, 20, viz.colors.text, 13);

                            // Draw the curve 1/p + 1/q = 1, i.e., q = p/(p-1)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var k = 0; k <= 500; k++) {
                                var pk = 1.01 + k * 9.99 / 500;
                                var qk = pk / (pk - 1);
                                if (qk > 10 || qk < 1) continue;
                                var sx = 80 + pk * 55;
                                var sy = 340 - qk * 55;
                                if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Current point
                            var qVal = pVal / (pVal - 1);
                            if (qVal > 0 && qVal <= 10) {
                                var spx = 80 + pVal * 55;
                                var spy = 340 - qVal * 55;

                                // Dashed lines to axes
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath(); ctx.moveTo(spx, 340); ctx.lineTo(spx, spy); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(80, spy); ctx.lineTo(spx, spy); ctx.stroke();
                                ctx.setLineDash([]);

                                // Point
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(spx, spy, 6, 0, Math.PI * 2); ctx.fill();
                            }

                            // Draw p=2, q=2 marker
                            var s2x = 80 + 2 * 55;
                            var s2y = 340 - 2 * 55;
                            ctx.fillStyle = viz.colors.teal + '55';
                            ctx.beginPath(); ctx.arc(s2x, s2y, 4, 0, Math.PI * 2); ctx.fill();

                            // Info
                            var qDisp = pVal > 1 ? qVal.toFixed(3) : 'infinity';
                            viz.screenText('p = ' + pVal.toFixed(2) + ',  q = p/(p-1) = ' + qDisp, 400, 385, viz.colors.white, 14);
                            viz.screenText('1/p + 1/q = ' + (pVal > 1 ? (1 / pVal + 1 / qVal).toFixed(4) : '1'), 400, 405, viz.colors.teal, 12);
                            viz.screenText('Holder conjugates: 1/p + 1/q = 1', 400, 15, viz.colors.blue, 13);
                        }

                        VizEngine.createSlider(controls, 'p', 1.01, 10, 2, 0.01, function(v) { pVal = v; draw(); });
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex04',
                    type: 'computation',
                    question: 'Find the conjugate exponent q for p = 3, p = 4, and p = 3/2.',
                    hint: 'Use q = p/(p-1).',
                    solution: 'For p = 3: q = 3/(3-1) = 3/2. For p = 4: q = 4/(4-1) = 4/3. For p = 3/2: q = (3/2)/((3/2)-1) = (3/2)/(1/2) = 3. Notice that conjugation is symmetric: if q is conjugate to p, then p is conjugate to q.'
                },
                {
                    id: 'ch08-ex05',
                    type: 'proof',
                    question: 'Prove Young\'s inequality ab <= a^p/p + b^q/q for a,b >= 0 using the concavity of the logarithm.',
                    hint: 'Since ln is concave, ln(a^p/p + b^q/q) >= (1/p) ln(a^p) + (1/q) ln(b^q) = ln(a) + ln(b) = ln(ab). Now exponentiate.',
                    solution: 'If a = 0 or b = 0, the result is trivial. For a, b > 0, note that ln is concave, so for weights 1/p and 1/q (summing to 1): ln(a^p/p + b^q/q) >= (1/p) ln(a^p) + (1/q) ln(b^q). Wait -- this is not quite right because ln is concave so ln(tx + (1-t)y) >= t ln(x) + (1-t)ln(y). Set x = a^p, y = b^q, t = 1/p: ln((1/p)a^p + (1/q)b^q) >= (1/p) ln(a^p) + (1/q) ln(b^q) = ln(a) + ln(b) = ln(ab). Exponentiating: a^p/p + b^q/q >= ab.'
                },
                {
                    id: 'ch08-ex06',
                    type: 'proof',
                    question: 'Let f(x) = x^{-1/3} on (0,1]. Find g in Lq(0,1) (with 1/p + 1/q = 1 and p = 2) such that equality holds in Holder\'s inequality. Verify by direct computation.',
                    hint: 'Equality requires |f|^p proportional to |g|^q. With p = 2, q = 2, we need |f|^2 = c|g|^2, so g = c\'f for some constant.',
                    solution: 'With p = q = 2, equality in Cauchy-Schwarz holds when g = cf for some constant c > 0. Take g(x) = x^{-1/3}. Then integral fg = integral x^{-2/3} dx = 3x^{1/3}|_0^1 = 3. Also ||f||_2 = (integral x^{-2/3} dx)^{1/2} = sqrt(3) and ||g||_2 = sqrt(3). Indeed 3 = sqrt(3) * sqrt(3) = ||f||_2 * ||g||_2, confirming equality.'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Minkowski's Inequality
        // ============================================================
        {
            id: 'ch08-sec03',
            title: 'Minkowski\'s Inequality',
            content: `

<p class="section-bridge"><em>H&ouml;lder's inequality bounds the integral of a product. Minkowski's inequality, which follows from it, shows that the \\(L^p\\) "norm" truly is a norm: it satisfies the triangle inequality. This makes \\(L^p\\) a normed vector space.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove Minkowski's inequality (the triangle inequality for \\(L^p\\)), examine the geometry of \\(L^p\\) unit balls, and verify all the norm axioms.</p>

                <h2>Minkowski's Inequality</h2>

                <p>With Holder's inequality established, we can now prove the triangle inequality for the \\(L^p\\) norm. This result, known as Minkowski's inequality, completes the proof that \\(L^p\\) is a normed vector space.</p>

                <h3>Statement</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.10 (Minkowski's Inequality)</div>
                    <div class="env-body">
                        <p>Let \\(1 \\leq p < \\infty\\). If \\(f, g \\in L^p(X, \\mu)\\), then \\(f + g \\in L^p\\) and</p>
                        \\[\\|f + g\\|_p \\leq \\|f\\|_p + \\|g\\|_p.\\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p><strong>Case \\(p = 1\\):</strong> This is the ordinary triangle inequality for the integral:</p>
                        \\[\\|f + g\\|_1 = \\int |f + g| \\, d\\mu \\leq \\int (|f| + |g|) \\, d\\mu = \\|f\\|_1 + \\|g\\|_1.\\]

                        <p><strong>Case \\(1 < p < \\infty\\):</strong> We may assume \\(\\|f + g\\|_p > 0\\) (otherwise the inequality is trivial). Write</p>
                        \\[|f + g|^p = |f + g| \\cdot |f + g|^{p-1} \\leq (|f| + |g|) \\cdot |f + g|^{p-1}.\\]

                        <p>Integrate:</p>
                        \\[\\int |f + g|^p \\, d\\mu \\leq \\int |f| \\cdot |f + g|^{p-1} \\, d\\mu + \\int |g| \\cdot |f + g|^{p-1} \\, d\\mu.\\]

                        <p>Apply Holder's inequality to each term with exponents \\(p\\) and \\(q = p/(p-1)\\). Note that \\(|f+g|^{p-1} \\in L^q\\) because \\((p-1)q = p\\):</p>
                        \\[\\leq \\|f\\|_p \\cdot \\||f+g|^{p-1}\\|_q + \\|g\\|_p \\cdot \\||f+g|^{p-1}\\|_q.\\]

                        <p>Since \\(\\||f+g|^{p-1}\\|_q = \\|f+g\\|_p^{p/q}\\), we get</p>
                        \\[\\|f+g\\|_p^p \\leq (\\|f\\|_p + \\|g\\|_p) \\cdot \\|f+g\\|_p^{p/q}.\\]

                        <p>Dividing both sides by \\(\\|f+g\\|_p^{p/q}\\) (which is finite and positive) and using \\(p - p/q = 1\\):</p>
                        \\[\\|f+g\\|_p \\leq \\|f\\|_p + \\|g\\|_p.\\]
                    </div>
                </div>

                <h3>Consequences</h3>

                <div class="env-block theorem">
                    <div class="env-title">Corollary 8.11 (\\(L^p\\) is a normed space)</div>
                    <div class="env-body">
                        <p>For \\(1 \\leq p \\leq \\infty\\), the space \\(L^p(X, \\mu)\\) with the \\(L^p\\) norm is a normed vector space. Specifically:</p>
                        <ol>
                            <li>\\(\\|f\\|_p \\geq 0\\) with equality iff \\(f = 0\\) a.e.</li>
                            <li>\\(\\|\\alpha f\\|_p = |\\alpha| \\, \\|f\\|_p\\).</li>
                            <li>\\(\\|f + g\\|_p \\leq \\|f\\|_p + \\|g\\|_p\\) (Minkowski).</li>
                        </ol>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="lp-unit-balls"></div>

                <h3>Equality in Minkowski's Inequality</h3>

                <p>Equality holds in Minkowski's inequality if and only if \\(f\\) and \\(g\\) are non-negative scalar multiples of each other a.e. (for \\(1 < p < \\infty\\)). That is, there exist constants \\(\\alpha, \\beta \\geq 0\\) with \\(\\alpha f = \\beta g\\) a.e.</p>

                <div class="env-block example">
                    <div class="env-title">Example 8.12 (The case \\(p < 1\\): not a norm)</div>
                    <div class="env-body">
                        <p>For \\(0 < p < 1\\), Minkowski's inequality <strong>reverses</strong>:</p>
                        \\[\\|f + g\\|_p \\geq \\|f\\|_p + \\|g\\|_p \\quad \\text{(for } f, g \\geq 0\\text{)}.\\]
                        <p>This means \\(\\|\\cdot\\|_p\\) is <em>not</em> a norm when \\(p < 1\\). However, \\(d(f,g) = \\|f - g\\|_p^p\\) <em>is</em> a metric on \\(L^p\\) for \\(0 < p < 1\\).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>Minkowski's inequality is the "triangle inequality for integrals." Just as \\(|a + b| \\leq |a| + |b|\\) for numbers, and \\(\\|u + v\\| \\leq \\|u\\| + \\|v\\|\\) for vectors, the integrated version holds for functions. The proof cleverly reduces to Holder's inequality by peeling off a factor of \\(|f+g|^{p-1}\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'lp-unit-balls',
                    title: 'Unit Balls in Lp (Finite Dimensional)',
                    description: 'Visualize the unit ball {(x,y) : |x|^p + |y|^p <= 1} in R^2 for varying p. See how the shape changes from a diamond (p=1) to a circle (p=2) to a square (p=infinity).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 420, scale: 120, originX: 350, originY: 210 });
                        var p = 2;

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Draw the unit ball boundary: |x|^p + |y|^p = 1
                            var points = [];
                            var N = 400;
                            for (var i = 0; i <= N; i++) {
                                var theta = 2 * Math.PI * i / N;
                                var cosT = Math.cos(theta);
                                var sinT = Math.sin(theta);
                                // On the unit sphere: |x|^p + |y|^p = 1
                                // Parametrize: x = r cos(theta), y = r sin(theta)
                                // r^p (|cos|^p + |sin|^p) = 1
                                // r = (|cos|^p + |sin|^p)^{-1/p}
                                var sum = Math.pow(Math.abs(cosT), p) + Math.pow(Math.abs(sinT), p);
                                var r = Math.pow(sum, -1 / p);
                                points.push([r * cosT, r * sinT]);
                            }

                            // Fill
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.beginPath();
                            for (var j = 0; j < points.length; j++) {
                                var sc = viz.toScreen(points[j][0], points[j][1]);
                                if (j === 0) ctx.moveTo(sc[0], sc[1]); else ctx.lineTo(sc[0], sc[1]);
                            }
                            ctx.closePath();
                            ctx.fill();

                            // Stroke
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var k = 0; k < points.length; k++) {
                                var sc2 = viz.toScreen(points[k][0], points[k][1]);
                                if (k === 0) ctx.moveTo(sc2[0], sc2[1]); else ctx.lineTo(sc2[0], sc2[1]);
                            }
                            ctx.closePath();
                            ctx.stroke();

                            // Reference shapes (dashed)
                            // p=2 circle for reference when p != 2
                            if (Math.abs(p - 2) > 0.15) {
                                ctx.strokeStyle = viz.colors.teal + '44';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                var sc3 = viz.toScreen(0, 0);
                                ctx.arc(sc3[0], sc3[1], 120, 0, Math.PI * 2);
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            var label = 'p = ' + p.toFixed(1);
                            if (p >= 50) label = 'p = ' + p.toFixed(0) + ' (approaching infinity)';
                            viz.screenText(label, 350, 20, viz.colors.white, 15);
                            viz.screenText('Unit ball: |x|^p + |y|^p <= 1', 350, 405, viz.colors.blue, 12);
                        }

                        VizEngine.createSlider(controls, 'p', 0.5, 50, 2, 0.1, function(v) { p = v; draw(); });
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex07',
                    type: 'proof',
                    question: 'Verify Minkowski\'s inequality directly for p = 1: show that ||f + g||_1 <= ||f||_1 + ||g||_1.',
                    hint: 'Use the pointwise triangle inequality |f(x) + g(x)| <= |f(x)| + |g(x)| and monotonicity of the integral.',
                    solution: '||f + g||_1 = integral |f + g| dmu <= integral (|f| + |g|) dmu = integral |f| dmu + integral |g| dmu = ||f||_1 + ||g||_1. The first inequality is the pointwise triangle inequality, and the second step is linearity of the integral.'
                },
                {
                    id: 'ch08-ex08',
                    type: 'proof',
                    question: 'Show that for 0 < p < 1, the "triangle inequality" reverses for non-negative functions: if f, g >= 0, then ||f + g||_p^p <= ||f||_p^p + ||g||_p^p (but ||f+g||_p may exceed ||f||_p + ||g||_p).',
                    hint: 'For 0 < p < 1, (a+b)^p <= a^p + b^p for a, b >= 0 (subadditivity of t^p).',
                    solution: 'Since 0 < p < 1, the function t -> t^p is concave on [0, infinity). For a, b >= 0 we have (a+b)^p <= a^p + b^p. Applying this pointwise: |f(x) + g(x)|^p <= |f(x)|^p + |g(x)|^p. Integrating: ||f + g||_p^p <= ||f||_p^p + ||g||_p^p. However, this does NOT give ||f+g||_p <= ||f||_p + ||g||_p. In fact, take f = g = 1 on [0,1]: ||f||_p = ||g||_p = 1, but ||f+g||_p = 2^{1/p-1} * 2 > 2 for p < 1.'
                },
                {
                    id: 'ch08-ex09',
                    type: 'computation',
                    question: 'Let f(x) = 1 and g(x) = x on [0,1] with Lebesgue measure. Compute ||f||_2, ||g||_2, ||f+g||_2, and verify that Minkowski\'s inequality holds.',
                    hint: 'Compute each integral directly. ||f||_2 = 1, ||g||_2 = 1/sqrt(3), and ||f+g||_2 = sqrt(integral (1+x)^2 dx).',
                    solution: '||f||_2 = (integral_0^1 1 dx)^{1/2} = 1. ||g||_2 = (integral_0^1 x^2 dx)^{1/2} = (1/3)^{1/2} = 1/sqrt(3) approx 0.577. ||f+g||_2 = (integral_0^1 (1+x)^2 dx)^{1/2} = (integral_0^1 (1 + 2x + x^2) dx)^{1/2} = (1 + 1 + 1/3)^{1/2} = (7/3)^{1/2} approx 1.528. Minkowski: 1.528 <= 1 + 0.577 = 1.577. Verified.'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Completeness: Riesz-Fischer Theorem
        // ============================================================
        {
            id: 'ch08-sec04',
            title: 'Completeness: Riesz-Fischer Theorem',
            content: `

<p class="section-bridge"><em>A normed space is useful; a <em>complete</em> normed space (Banach space) is essential. Completeness guarantees that Cauchy sequences converge, which is the foundation for solving equations, performing approximations, and applying the Baire category theorem. The Riesz-Fischer theorem establishes that \\(L^p\\) is complete.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Riesz-Fischer theorem: every Cauchy sequence in \\(L^p\\) converges in \\(L^p\\) to some function, and a subsequence converges pointwise a.e. This is the cornerstone of \\(L^p\\) as a Banach space.</p>

                <h2>Completeness: Riesz-Fischer Theorem</h2>

                <p>We have shown that \\(L^p\\) is a normed space. The next natural question is: is it <em>complete</em>? That is, does every Cauchy sequence converge? The affirmative answer is one of the crown jewels of Lebesgue integration theory.</p>

                <h3>Cauchy Sequences in \\(L^p\\)</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.13 (Cauchy sequence in \\(L^p\\))</div>
                    <div class="env-body">
                        <p>A sequence \\(\\{f_n\\}\\) in \\(L^p\\) is <strong>Cauchy</strong> if for every \\(\\varepsilon > 0\\), there exists \\(N\\) such that</p>
                        \\[m, n \\geq N \\implies \\|f_m - f_n\\|_p < \\varepsilon.\\]
                    </div>
                </div>

                <p>Recall from Chapter 7 that convergence in \\(L^p\\) does <em>not</em> imply pointwise convergence (or vice versa). The proof of completeness therefore requires care: we must extract a pointwise a.e. limit from a Cauchy sequence.</p>

                <h3>The Key Lemma</h3>

                <div class="env-block theorem">
                    <div class="env-title">Lemma 8.14 (Rapidly convergent subsequence)</div>
                    <div class="env-body">
                        <p>Every Cauchy sequence \\(\\{f_n\\}\\) in \\(L^p\\) has a subsequence \\(\\{f_{n_k}\\}\\) such that \\(\\|f_{n_{k+1}} - f_{n_k}\\|_p < 2^{-k}\\) for all \\(k\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Choose \\(n_1\\) such that \\(\\|f_m - f_n\\|_p < 1/2\\) for \\(m, n \\geq n_1\\). Then choose \\(n_2 > n_1\\) such that \\(\\|f_m - f_n\\|_p < 1/4\\) for \\(m, n \\geq n_2\\). Continue inductively.</p>
                    </div>
                </div>

                <h3>The Riesz-Fischer Theorem</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.15 (Riesz-Fischer)</div>
                    <div class="env-body">
                        <p>For \\(1 \\leq p < \\infty\\), the space \\(L^p(X, \\mu)\\) is <strong>complete</strong>. That is, every Cauchy sequence in \\(L^p\\) converges in the \\(L^p\\) norm to a function in \\(L^p\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (outline)</div>
                    <div class="env-body">
                        <p><strong>Step 1: Extract a fast subsequence.</strong> Let \\(\\{f_{n_k}\\}\\) be a subsequence with \\(\\|f_{n_{k+1}} - f_{n_k}\\|_p < 2^{-k}\\).</p>

                        <p><strong>Step 2: Define the limit candidate.</strong> Set \\(g_K = \\sum_{k=1}^{K} |f_{n_{k+1}} - f_{n_k}|\\). By Minkowski:</p>
                        \\[\\|g_K\\|_p \\leq \\sum_{k=1}^{K} \\|f_{n_{k+1}} - f_{n_k}\\|_p < \\sum_{k=1}^{\\infty} 2^{-k} = 1.\\]
                        <p>Let \\(g = \\lim_{K \\to \\infty} g_K = \\sum_{k=1}^{\\infty} |f_{n_{k+1}} - f_{n_k}|\\). By MCT, \\(g \\in L^p\\) with \\(\\|g\\|_p \\leq 1\\). In particular, \\(g(x) < \\infty\\) a.e.</p>

                        <p><strong>Step 3: The telescoping series converges a.e.</strong> Where \\(g(x) < \\infty\\), the series \\(\\sum_{k=1}^{\\infty} (f_{n_{k+1}}(x) - f_{n_k}(x))\\) converges absolutely. Therefore</p>
                        \\[f(x) = f_{n_1}(x) + \\sum_{k=1}^{\\infty} (f_{n_{k+1}}(x) - f_{n_k}(x)) = \\lim_{k \\to \\infty} f_{n_k}(x)\\]
                        <p>exists a.e. Set \\(f = 0\\) on the null set where the limit does not exist.</p>

                        <p><strong>Step 4: \\(f \\in L^p\\) and \\(f_{n_k} \\to f\\) in \\(L^p\\).</strong> We have \\(|f_{n_k} - f|^p \\to 0\\) a.e. and \\(|f_{n_k} - f|^p \\leq (2g)^p \\in L^1\\). By DCT, \\(\\|f_{n_k} - f\\|_p \\to 0\\).</p>

                        <p><strong>Step 5: The full sequence converges.</strong> Since \\(\\{f_n\\}\\) is Cauchy and a subsequence converges to \\(f\\), the full sequence converges to \\(f\\) in \\(L^p\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="riesz-fischer"></div>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.16 (Banach space)</div>
                    <div class="env-body">
                        <p>A normed vector space that is complete (every Cauchy sequence converges) is called a <strong>Banach space</strong>. The Riesz-Fischer theorem states: \\(L^p\\) is a Banach space for all \\(1 \\leq p \\leq \\infty\\).</p>
                    </div>
                </div>

                <h3>Significance</h3>

                <p>The completeness of \\(L^p\\) is what makes it suitable as a function space for analysis. Many important theorems in functional analysis (e.g., the open mapping theorem, the Banach fixed-point theorem, the uniform boundedness principle) require completeness. The Riemann integrable functions do <em>not</em> form a complete space under the \\(L^p\\) norm, which is one of the reasons the Lebesgue integral is preferred.</p>

                <div class="env-block example">
                    <div class="env-title">Example 8.17 (Cauchy but not convergent in \\(\\mathcal{R}[0,1]\\))</div>
                    <div class="env-body">
                        <p>The space of Riemann integrable functions on \\([0,1]\\) with the \\(L^2\\) norm is <em>not</em> complete. Consider indicator functions \\(f_n = \\mathbf{1}_{[0, r_n]}\\) where \\(\\{r_n\\}\\) enumerates the rationals in \\([0,1]\\). The limit function \\(\\mathbf{1}_{\\mathbb{Q} \\cap [0,1]}\\)  is Lebesgue integrable but not Riemann integrable.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>The proof strategy is: (1) find a rapidly converging subsequence, (2) show it converges pointwise a.e. via absolute convergence, (3) use DCT to upgrade pointwise convergence to \\(L^p\\) convergence, (4) use the Cauchy property to extend from the subsequence to the full sequence. This "subsequence + Cauchy" trick is a workhorse of functional analysis.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'riesz-fischer',
                    title: 'Riesz-Fischer: Cauchy Sequence Convergence',
                    description: 'Watch a Cauchy sequence in Lp converge. The functions get closer together (in Lp norm) as n increases, and the limiting function emerges.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 60, originX: 80, originY: 340 });
                        var nTerms = 5;
                        var p = 2;

                        function basisFunc(x, k) {
                            return Math.sin((2 * k + 1) * Math.PI * x) / Math.pow(2 * k + 1, 1.2);
                        }

                        function partialSum(x, n) {
                            var s = 0;
                            for (var k = 0; k < n; k++) {
                                s += basisFunc(x, k);
                            }
                            return s;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(80, 200); ctx.lineTo(680, 200); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 380); ctx.lineTo(80, 20); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 10; i += 2) {
                                ctx.fillText((i / 10).toFixed(1), 80 + i * 60, 205);
                            }

                            var colors = [viz.colors.purple + '44', viz.colors.teal + '55', viz.colors.green + '66', viz.colors.orange + '77', viz.colors.blue + '88',
                                viz.colors.purple + '99', viz.colors.teal + 'aa', viz.colors.green + 'bb', viz.colors.orange + 'cc', viz.colors.blue + 'dd'];

                            // Draw partial sums
                            for (var n = 1; n <= nTerms; n++) {
                                var col = colors[(n - 1) % colors.length];
                                ctx.strokeStyle = col;
                                ctx.lineWidth = n === nTerms ? 3 : 1.5;
                                ctx.beginPath();
                                for (var j = 0; j <= 300; j++) {
                                    var xj = j / 300;
                                    var yj = partialSum(xj, n);
                                    var sxj = 80 + xj * 600;
                                    var syj = 200 - yj * 200;
                                    if (j === 0) ctx.moveTo(sxj, syj); else ctx.lineTo(sxj, syj);
                                }
                                ctx.stroke();
                            }

                            // Draw "limiting" function (large N)
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            for (var m = 0; m <= 300; m++) {
                                var xm = m / 300;
                                var ym = partialSum(xm, 30);
                                var sxm = 80 + xm * 600;
                                var sym = 200 - ym * 200;
                                if (m === 0) ctx.moveTo(sxm, sym); else ctx.lineTo(sxm, sym);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Compute Lp distance from f_n to f
                            var dist = 0;
                            var NN = 500;
                            for (var q = 0; q < NN; q++) {
                                var xq = (q + 0.5) / NN;
                                var diff = Math.abs(partialSum(xq, nTerms) - partialSum(xq, 30));
                                dist += Math.pow(diff, p) / NN;
                            }
                            dist = Math.pow(dist, 1 / p);

                            viz.screenText('f_n (colored) vs f (dashed white)', 400, 15, viz.colors.white, 13);
                            viz.screenText('n = ' + nTerms + '    ||f_n - f||_' + p.toFixed(0) + ' = ' + dist.toFixed(4), 400, 380, viz.colors.teal, 13);
                        }

                        VizEngine.createSlider(controls, 'n (terms)', 1, 20, 5, 1, function(v) { nTerms = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'p', 1, 4, 2, 0.5, function(v) { p = v; draw(); });
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex10',
                    type: 'proof',
                    question: 'In the proof of Riesz-Fischer, why is the Dominated Convergence Theorem needed in Step 4? Why not just use Fatou\'s lemma?',
                    hint: 'We want to show ||f_{n_k} - f||_p -> 0, not just that f is in Lp. DCT gives convergence of the integrals, while Fatou only gives an inequality.',
                    solution: 'Fatou\'s lemma applied to |f_{n_k} - f|^p would give lim inf of the integrals is at least the integral of the lim inf, but we need the reverse inequality: that the integrals converge to 0. The DCT applies because |f_{n_k} - f|^p -> 0 a.e. and |f_{n_k} - f|^p <= (2g)^p which is in L^1. DCT then gives integral |f_{n_k} - f|^p dmu -> 0, which is exactly ||f_{n_k} - f||_p^p -> 0.'
                },
                {
                    id: 'ch08-ex11',
                    type: 'proof',
                    question: 'Prove that if {f_n} is Cauchy in Lp and a subsequence {f_{n_k}} converges to f in Lp, then the entire sequence converges to f in Lp.',
                    hint: 'Use the triangle inequality: ||f_n - f||_p <= ||f_n - f_{n_k}||_p + ||f_{n_k} - f||_p.',
                    solution: 'Given epsilon > 0, choose N such that ||f_m - f_n||_p < epsilon/2 for all m, n >= N (Cauchy property). Choose k large enough so that n_k >= N and ||f_{n_k} - f||_p < epsilon/2 (subsequence convergence). Then for n >= N: ||f_n - f||_p <= ||f_n - f_{n_k}||_p + ||f_{n_k} - f||_p < epsilon/2 + epsilon/2 = epsilon.'
                },
                {
                    id: 'ch08-ex12',
                    type: 'proof',
                    question: 'Show that L^p convergence implies convergence in measure. That is, if f_n -> f in Lp, then for every epsilon > 0, mu({x : |f_n(x) - f(x)| > epsilon}) -> 0.',
                    hint: 'Use Chebyshev\'s (Markov\'s) inequality: mu({|g| > epsilon}) <= (1/epsilon^p) integral |g|^p dmu.',
                    solution: 'By Chebyshev\'s inequality: mu({|f_n - f| > epsilon}) <= (1/epsilon^p) integral |f_n - f|^p dmu = ||f_n - f||_p^p / epsilon^p. Since f_n -> f in Lp, ||f_n - f||_p -> 0, so ||f_n - f||_p^p -> 0, and therefore mu({|f_n - f| > epsilon}) -> 0.'
                }
            ]
        },
        // ============================================================
        // SECTION 5: L-infinity and Dense Subsets
        // ============================================================
        {
            id: 'ch08-sec05',
            title: 'L-infinity & Dense Subsets',
            content: `

<p class="section-bridge"><em>The case \\(p = \\infty\\) requires special treatment, as the essential supremum norm behaves quite differently from finite \\(p\\). We also identify important dense subsets (simple functions, continuous functions with compact support), which are the key to approximation arguments throughout analysis.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Study \\(L^\\infty\\) and its distinct features, prove density of simple functions and \\(C_c\\) in \\(L^p\\) for \\(p < \\infty\\), and see why \\(L^\\infty\\) is not separable while \\(L^p\\) is for \\(p < \\infty\\).</p>

                <h2>\\(L^\\infty\\) and Dense Subsets</h2>

                <p>The limiting case \\(p = \\infty\\) plays a special role. Instead of controlling the integral of \\(|f|^p\\), we control the <em>essential supremum</em> of \\(|f|\\). We also study which "nice" subsets are dense in \\(L^p\\), a question crucial for approximation theory.</p>

                <h3>The Essential Supremum</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.18 (Essential supremum)</div>
                    <div class="env-body">
                        <p>Let \\(f : X \\to \\mathbb{R}\\) be measurable. The <strong>essential supremum</strong> of \\(|f|\\) is</p>
                        \\[\\|f\\|_\\infty = \\text{ess sup}\\, |f| = \\inf \\{ M \\geq 0 : |f(x)| \\leq M \\text{ for } \\mu\\text{-a.e. } x \\}.\\]
                        <p>Equivalently, \\(\\|f\\|_\\infty\\) is the smallest constant \\(M\\) such that \\(\\mu(\\{x : |f(x)| > M\\}) = 0\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.19 (\\(L^\\infty\\) space)</div>
                    <div class="env-body">
                        <p>The space \\(L^\\infty(X, \\mu)\\) consists of all measurable functions \\(f\\) with \\(\\|f\\|_\\infty < \\infty\\). These are the <strong>essentially bounded</strong> functions.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 8.20</div>
                    <div class="env-body">
                        <p>Let \\(f(x) = \\begin{cases} 1/x & x \\in (0,1] \\\\ 42 & x = 0 \\end{cases}\\) on \\([0,1]\\). Then \\(\\|f\\|_\\infty = \\infty\\) because \\(f\\) is unbounded on a set of positive measure (indeed, \\(\\{|f| > M\\} = (0, 1/M)\\) has positive measure for all \\(M\\)).</p>
                        <p>However, if \\(g(x) = \\sin(x)\\) for \\(x \\neq 0\\) and \\(g(0) = 1000\\), then \\(\\|g\\|_\\infty = 1\\) (not \\(1000\\)) because the set \\(\\{|g| > 1\\} = \\{0\\}\\) has measure zero.</p>
                    </div>
                </div>

                <h3>\\(L^\\infty\\) is a Banach Space</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.21</div>
                    <div class="env-body">
                        <p>\\(L^\\infty(X, \\mu)\\) with the essential supremum norm is a Banach space.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch</div>
                    <div class="env-body">
                        <p>The norm axioms are straightforward. For completeness: if \\(\\{f_n\\}\\) is Cauchy in \\(L^\\infty\\), there exist null sets \\(N_n\\) and \\(N_{mn}\\) such that the pointwise bounds hold off these sets. Let \\(N = \\bigcup_n N_n \\cup \\bigcup_{m,n} N_{mn}\\) (a countable union of null sets, hence null). On \\(X \\setminus N\\), \\(\\{f_n(x)\\}\\) is a Cauchy sequence of real numbers for each \\(x\\), so it converges pointwise. The limit function \\(f\\) is in \\(L^\\infty\\) and \\(\\|f_n - f\\|_\\infty \\to 0\\).</p>
                    </div>
                </div>

                <h3>Relation to \\(L^p\\) as \\(p \\to \\infty\\)</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.22</div>
                    <div class="env-body">
                        <p>If \\(\\mu(X) < \\infty\\) and \\(f \\in L^\\infty\\), then</p>
                        \\[\\lim_{p \\to \\infty} \\|f\\|_p = \\|f\\|_\\infty.\\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch</div>
                    <div class="env-body">
                        <p><strong>Upper bound:</strong> \\(\\|f\\|_p = (\\int |f|^p)^{1/p} \\leq (\\|f\\|_\\infty^p \\cdot \\mu(X))^{1/p} = \\|f\\|_\\infty \\cdot \\mu(X)^{1/p} \\to \\|f\\|_\\infty\\).</p>
                        <p><strong>Lower bound:</strong> For any \\(M < \\|f\\|_\\infty\\), the set \\(E_M = \\{|f| > M\\}\\) has \\(\\mu(E_M) > 0\\). Then \\(\\|f\\|_p \\geq (M^p \\cdot \\mu(E_M))^{1/p} = M \\cdot \\mu(E_M)^{1/p} \\to M\\). Since \\(M\\) is arbitrary, \\(\\liminf \\|f\\|_p \\geq \\|f\\|_\\infty\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="lp-to-linfty"></div>

                <h3>Dense Subsets of \\(L^p\\)</h3>

                <p>A key question in analysis: which "nice" classes of functions are dense in \\(L^p\\)? The answer is remarkably generous.</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.23 (Dense subsets of \\(L^p(\\mathbb{R}^n)\\))</div>
                    <div class="env-body">
                        <p>For \\(1 \\leq p < \\infty\\), the following sets are dense in \\(L^p(\\mathbb{R}^n)\\):</p>
                        <ol>
                            <li><strong>Simple functions</strong> (finite linear combinations of indicator functions of measurable sets of finite measure).</li>
                            <li><strong>Step functions</strong> (simple functions where the sets are rectangles).</li>
                            <li><strong>Continuous functions with compact support</strong>, \\(C_c(\\mathbb{R}^n)\\).</li>
                            <li><strong>Smooth functions with compact support</strong>, \\(C_c^\\infty(\\mathbb{R}^n)\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>These density results <strong>fail for \\(L^\\infty\\)</strong>. Continuous functions are <em>not</em> dense in \\(L^\\infty\\): the indicator function \\(\\mathbf{1}_{[0,1]}\\) cannot be approximated in the \\(L^\\infty\\) norm by continuous functions (the approximating function must jump from near 0 to near 1, violating the intermediate value theorem).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch (density of simple functions)</div>
                    <div class="env-body">
                        <p>Given \\(f \\in L^p\\), approximate by truncation: let \\(f_n = f \\cdot \\mathbf{1}_{\\{|f| \\leq n\\}} \\cdot \\mathbf{1}_{B(0,n)}\\). Then \\(f_n \\to f\\) pointwise and \\(|f_n| \\leq |f|\\), so \\(f_n \\to f\\) in \\(L^p\\) by DCT. Each \\(f_n\\) is bounded and supported on a set of finite measure, hence can be approximated by simple functions (as in Chapter 4).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>The density results say: every \\(L^p\\) function, no matter how wild, can be approximated arbitrarily well (in the \\(L^p\\) norm) by smooth, compactly supported functions. This is the foundation of distribution theory and weak solutions to PDEs. The failure for \\(L^\\infty\\) reflects the fact that the \\(L^\\infty\\) norm is too rigid: it demands uniform approximation almost everywhere.</p>
                    </div>
                </div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 9</div>
    <div class="env-body">
        <p>Among all \\(L^p\\) spaces, \\(L^2\\) is uniquely special: its norm comes from an inner product, making it a Hilbert space. Chapter 9 explores this richer geometric structure: inner products, orthogonality, projections, orthonormal bases, and Parseval's identity. The Hilbert space structure of \\(L^2\\) is the foundation of Fourier analysis (Chapters 16-17) and quantum mechanics.</p>
    </div>
</div>

            `,
            visualizations: [
                {
                    id: 'lp-to-linfty',
                    title: 'Lp Norm Converging to L-infinity Norm',
                    description: 'Watch ||f||_p approach ||f||_infinity = ess sup |f| as p increases. The Lp norm emphasizes peaks more and more.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 700, height: 400, scale: 60, originX: 80, originY: 320 });
                        var pVal = 2;

                        function theFunc(x) {
                            if (x < 0 || x > 1) return 0;
                            return 0.8 * Math.sin(Math.PI * x) + 0.5 * Math.sin(5 * Math.PI * x) * Math.exp(-3 * (x - 0.5) * (x - 0.5));
                        }

                        // Compute ess sup
                        var essMax = 0;
                        for (var q = 0; q <= 2000; q++) {
                            var xq = q / 2000;
                            essMax = Math.max(essMax, Math.abs(theFunc(xq)));
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(80, 320); ctx.lineTo(680, 320); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 320); ctx.lineTo(80, 20); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 10; i += 2) {
                                ctx.fillText((i / 10).toFixed(1), 80 + i * 60, 325);
                            }

                            // Draw |f(x)|
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var k = 0; k <= 300; k++) {
                                var xk = k / 300;
                                var yk = Math.abs(theFunc(xk));
                                var sxk = 80 + xk * 600;
                                var syk = 320 - yk * 200;
                                if (k === 0) ctx.moveTo(sxk, syk); else ctx.lineTo(sxk, syk);
                            }
                            ctx.stroke();

                            // ess sup line
                            var essSy = 320 - essMax * 200;
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([5, 5]);
                            ctx.beginPath(); ctx.moveTo(80, essSy); ctx.lineTo(680, essSy); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('ess sup = ' + essMax.toFixed(3), 600, essSy - 15, viz.colors.red, 11);

                            // Compute Lp norm
                            var integral = 0;
                            var NN = 1000;
                            for (var n = 0; n < NN; n++) {
                                var xn = (n + 0.5) / NN;
                                integral += Math.pow(Math.abs(theFunc(xn)), pVal) / NN;
                            }
                            var norm = Math.pow(integral, 1 / pVal);

                            // Lp norm line
                            var normSy = 320 - norm * 200;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(80, normSy); ctx.lineTo(680, normSy); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('||f||_' + pVal.toFixed(0) + ' = ' + norm.toFixed(4), 400, normSy + 5, viz.colors.teal, 12);
                            viz.screenText('p = ' + pVal.toFixed(0) + '    ||f||_p -> ||f||_inf as p -> inf', 400, 385, viz.colors.white, 13);
                        }

                        VizEngine.createSlider(controls, 'p', 1, 100, 2, 1, function(v) { pVal = v; draw(); });
                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch08-ex13',
                    type: 'computation',
                    question: 'Let f(x) = sin(x) on [0, 2pi]. What is ||f||_infinity? What about g(x) = sin(x) for x in (0,2pi) and g(0) = g(2pi) = 100?',
                    hint: 'The essential supremum ignores values on sets of measure zero.',
                    solution: '||f||_infinity = ess sup |sin(x)| = 1, since |sin(x)| <= 1 and |sin(pi/2)| = 1. For g, since g differs from f only at x = 0 and x = 2pi (a set of Lebesgue measure zero), ||g||_infinity = ||f||_infinity = 1, not 100. The essential supremum ignores behavior on null sets.'
                },
                {
                    id: 'ch08-ex14',
                    type: 'proof',
                    question: 'Prove that continuous functions with compact support are NOT dense in L^infinity(R).',
                    hint: 'Consider f = 1_{[0,1]}. If g is continuous and ||f - g||_infinity < 1/2, then g(x) > 1/2 for all x in [0,1] and g(x) < 1/2 for all x outside [0,1] a.e. But g must be continuous...',
                    solution: 'Let f = 1_{[0,1]} and suppose g is continuous with ||f - g||_infinity < 1/4. Then |g(x) - 1| < 1/4 for a.e. x in [0,1], so g(x) > 3/4 for a.e. x in [0,1]. By continuity, g(1) >= 3/4. Also |g(x)| < 1/4 for a.e. x > 1, so by continuity g(1) <= 1/4. Contradiction. Therefore no continuous function can approximate f within L^infinity distance 1/4.'
                },
                {
                    id: 'ch08-ex15',
                    type: 'proof',
                    question: 'Prove that for a finite measure space with mu(X) < infinity and f in L^infinity, we have ||f||_p <= mu(X)^{1/p} ||f||_infinity for all 1 <= p < infinity.',
                    hint: 'Since |f(x)| <= ||f||_infinity a.e., we have |f(x)|^p <= ||f||_infinity^p a.e. Integrate.',
                    solution: 'Since |f(x)| <= ||f||_infinity for mu-a.e. x, we have |f(x)|^p <= ||f||_infinity^p a.e. Integrating: integral |f|^p dmu <= ||f||_infinity^p * mu(X). Taking p-th roots: ||f||_p = (integral |f|^p dmu)^{1/p} <= ||f||_infinity * mu(X)^{1/p}. This also shows that L^infinity(X) is contained in Lp(X) for finite measure spaces, since ||f||_p < infinity whenever ||f||_infinity < infinity.'
                }
            ]
        }
    ]
});
