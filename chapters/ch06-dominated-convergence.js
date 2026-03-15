window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: 'Dominated Convergence & Applications',
    subtitle: 'The most powerful tool in integration theory: passing limits under the integral sign.',
    sections: [
        // ================================================================
        // SECTION 1: The Dominated Convergence Theorem
        // ================================================================
        {
            id: 'ch06-sec01',
            title: 'The Dominated Convergence Theorem',
            content: `

<div class="env-block intuition">
    <div class="env-title">The Analyst's Workhorse</div>
    <div class="env-body">
        <p>Chapter 5 gave us two convergence theorems: the Monotone Convergence Theorem (for increasing sequences) and Fatou's Lemma (yielding an inequality). Now we prove the Dominated Convergence Theorem (DCT), the single most useful result in Lebesgue integration. The DCT allows us to interchange limits and integrals whenever the sequence is bounded by a single integrable function. This theorem, more than any other, is what makes the Lebesgue integral the standard tool of modern analysis.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Dominated Convergence Theorem, identify the hypotheses (pointwise a.e. convergence and integrable dominating function), and see why both are necessary.</p>

                <h2>The Dominated Convergence Theorem</h2>

                <p>One of the most fundamental questions in analysis is: <em>when can we interchange a limit and an integral?</em> The Monotone Convergence Theorem gave us a first answer for increasing sequences of non-negative functions. But what about sequences that oscillate, change sign, or converge in complicated ways?</p>

                <p>The <strong>Dominated Convergence Theorem (DCT)</strong>, due to Henri Lebesgue, provides the definitive answer: as long as a <em>single integrable function</em> dominates the entire sequence, we can freely swap limits and integrals.</p>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>Imagine a sequence of functions \\(f_n\\) converging pointwise to \\(f\\). The worry is that the \\(f_n\\) might "escape to infinity" on sets of positive measure, causing the integrals to misbehave. The dominating function \\(g\\) acts as a <strong>leash</strong>: since \\(|f_n| \\le g\\) everywhere and \\(g\\) is integrable, the functions are "tamed" and cannot accumulate unbounded mass.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.1 — Dominated Convergence Theorem (Lebesgue)</div>
                    <div class="env-body">
                        <p>Let \\((X, \\mathcal{M}, \\mu)\\) be a measure space. Suppose \\(\\{f_n\\}\\) is a sequence of measurable functions such that:</p>
                        <ol>
                            <li>\\(f_n \\to f\\) pointwise a.e. on \\(X\\),</li>
                            <li>There exists an integrable function \\(g \\ge 0\\) (the <strong>dominating function</strong>) with \\(|f_n(x)| \\le g(x)\\) for all \\(n\\) and a.e. \\(x \\in X\\).</li>
                        </ol>
                        <p>Then \\(f\\) is integrable, and</p>
                        \\[
                            \\lim_{n \\to \\infty} \\int_X f_n \\, d\\mu = \\int_X f \\, d\\mu.
                        \\]
                        <p>Moreover, \\(\\int_X |f_n - f| \\, d\\mu \\to 0\\) as \\(n \\to \\infty\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="dct-convergence-viz"></div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p><strong>Step 1: \\(f\\) is integrable.</strong> Since \\(f_n \\to f\\) a.e. and \\(|f_n| \\le g\\) a.e., taking limits gives \\(|f| \\le g\\) a.e. Since \\(g\\) is integrable, so is \\(f\\).</p>
                        <p><strong>Step 2: Apply Fatou's Lemma to a non-negative sequence.</strong> Consider the non-negative functions \\(g + f_n \\ge 0\\) and \\(g - f_n \\ge 0\\). By Fatou's Lemma:</p>
                        \\[
                            \\int (g + f) \\, d\\mu \\le \\liminf_{n \\to \\infty} \\int (g + f_n) \\, d\\mu = \\int g \\, d\\mu + \\liminf_{n \\to \\infty} \\int f_n \\, d\\mu,
                        \\]
                        <p>which gives \\(\\int f \\, d\\mu \\le \\liminf \\int f_n \\, d\\mu\\).</p>
                        <p>Similarly, applying Fatou to \\(g - f_n\\):</p>
                        \\[
                            \\int (g - f) \\, d\\mu \\le \\liminf_{n \\to \\infty} \\int (g - f_n) \\, d\\mu = \\int g \\, d\\mu - \\limsup_{n \\to \\infty} \\int f_n \\, d\\mu,
                        \\]
                        <p>which gives \\(\\limsup \\int f_n \\, d\\mu \\le \\int f \\, d\\mu\\).</p>
                        <p><strong>Step 3: Combine.</strong> We have</p>
                        \\[
                            \\int f \\, d\\mu \\le \\liminf \\int f_n \\, d\\mu \\le \\limsup \\int f_n \\, d\\mu \\le \\int f \\, d\\mu,
                        \\]
                        <p>so all inequalities are equalities and \\(\\lim \\int f_n = \\int f\\).</p>
                        <p><strong>Step 4: \\(L^1\\) convergence.</strong> Apply the above to the sequence \\(|f_n - f|\\). We have \\(|f_n - f| \\to 0\\) a.e. and \\(|f_n - f| \\le 2g\\), so \\(\\int |f_n - f| \\, d\\mu \\to 0\\). \\(\\square\\)</p>
                    </div>
                </div>

                <h3>The Role of the Dominating Function</h3>

                <p>The dominating function \\(g\\) is absolutely essential. Without it, pointwise convergence alone does not guarantee convergence of integrals.</p>

                <div class="env-block example">
                    <div class="env-title">Example 6.2 — Failure without domination</div>
                    <div class="env-body">
                        <p>Let \\(f_n = n \\cdot \\mathbf{1}_{(0, 1/n)}\\) on \\([0,1]\\) with Lebesgue measure. Then:</p>
                        <ul>
                            <li>\\(f_n(x) \\to 0\\) for every \\(x \\in [0,1]\\) (since for fixed \\(x > 0\\), eventually \\(x > 1/n\\)).</li>
                            <li>\\(\\int_0^1 f_n \\, dx = n \\cdot \\frac{1}{n} = 1\\) for all \\(n\\).</li>
                            <li>So \\(\\lim \\int f_n = 1 \\ne 0 = \\int \\lim f_n\\).</li>
                        </ul>
                        <p>There is no integrable \\(g\\) dominating all \\(f_n\\), since such a \\(g\\) would need \\(g(x) \\ge n\\) for \\(x \\in (0, 1/n)\\), forcing \\(g = \\infty\\) near \\(0\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="no-domination-viz"></div>

                <div class="env-block example">
                    <div class="env-title">Example 6.3 — DCT in action</div>
                    <div class="env-body">
                        <p>Let \\(f_n(x) = \\frac{n x}{1 + n^2 x^2}\\) on \\([0,1]\\). Then \\(f_n(x) \\to 0\\) for each \\(x\\). Moreover,</p>
                        \\[
                            |f_n(x)| = \\frac{nx}{1 + n^2 x^2} \\le \\frac{1}{2nx} \\cdot nx = \\frac{1}{2}
                        \\]
                        <p>(using AM-GM: \\(1 + n^2x^2 \\ge 2nx\\)). The constant function \\(g \\equiv 1/2\\) is integrable on \\([0,1]\\), so by DCT:</p>
                        \\[
                            \\lim_{n \\to \\infty} \\int_0^1 \\frac{nx}{1+n^2x^2} \\, dx = \\int_0^1 0 \\, dx = 0.
                        \\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.4 — Bounded Convergence Theorem</div>
                    <div class="env-body">
                        <p>If \\(\\mu(X) < \\infty\\) and \\(\\{f_n\\}\\) are measurable functions converging pointwise a.e. to \\(f\\), with \\(|f_n| \\le M\\) for all \\(n\\) (uniform bound), then</p>
                        \\[
                            \\lim_{n \\to \\infty} \\int_X f_n \\, d\\mu = \\int_X f \\, d\\mu.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Take \\(g \\equiv M\\). Since \\(\\mu(X) < \\infty\\), \\(g\\) is integrable: \\(\\int g \\, d\\mu = M \\cdot \\mu(X) < \\infty\\). The result follows from DCT. \\(\\square\\)</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'dct-convergence-viz',
                    title: 'Dominated Convergence Theorem',
                    description: 'Watch f_n converge to f while staying bounded by the dominating function g. The integrals converge as well.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 420, scale: 55, originX: 60, originY: 350 });
                        var n = 3;
                        var showDominator = true;

                        VizEngine.createSlider(controls, 'n', 1, 30, 3, 1, function(v) { n = Math.round(v); });
                        VizEngine.createButton(controls, 'Toggle g(x)', function() { showDominator = !showDominator; });

                        function fn(x, k) {
                            if (x <= 0) return 0;
                            return Math.sin(k * x) * Math.exp(-x) / (1 + x * x / k);
                        }
                        function fLimit(x) {
                            if (x <= 0) return 0;
                            return 0;
                        }
                        function gDom(x) {
                            if (x <= 0) return 0;
                            return Math.exp(-x) * 1.2;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var xMin = 0, xMax = 10;

                            if (showDominator) {
                                viz.drawFunction(function(x) { return gDom(x); }, xMin, xMax, viz.colors.yellow, 2.5);
                                viz.drawFunction(function(x) { return -gDom(x); }, xMin, xMax, viz.colors.yellow, 2.5);
                                viz.shadeBetween(
                                    function(x) { return gDom(x); },
                                    function(x) { return -gDom(x); },
                                    xMin, xMax, viz.colors.yellow + '15'
                                );
                            }

                            for (var k = Math.max(1, n - 2); k <= n; k++) {
                                var alpha = k === n ? 1.0 : 0.3;
                                var color = k === n ? viz.colors.blue : (viz.colors.blue + '55');
                                var lw = k === n ? 2.5 : 1;
                                viz.drawFunction(function(x) { return fn(x, k); }, xMin, xMax, color, lw);
                            }

                            viz.drawFunction(fLimit, xMin, xMax, viz.colors.green, 2, 200);

                            var integralN = 0;
                            var steps = 200;
                            var dx = (xMax - xMin) / steps;
                            for (var i = 0; i < steps; i++) {
                                var x = xMin + (i + 0.5) * dx;
                                integralN += fn(x, n) * dx;
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('n = ' + n, 500, 12);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('f_n (blue)', 500, 32);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('f = 0 (green)', 500, 52);
                            if (showDominator) {
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.fillText('g(x) = 1.2 e^{-x} (yellow)', 500, 72);
                            }
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('\u222B f_n = ' + integralN.toFixed(4), 500, 100);
                        }

                        viz.animate(draw);
                    }
                },
                {
                    id: 'no-domination-viz',
                    title: 'Failure Without Domination',
                    description: 'The "escaping mass" example: f_n = n * 1_{(0,1/n)} converges to 0 pointwise, but all integrals equal 1.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 400, scale: 300, originX: 60, originY: 340 });
                        var n = 3;

                        VizEngine.createSlider(controls, 'n', 1, 50, 3, 1, function(v) { n = Math.round(v); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(60, 340);
                            ctx.lineTo(700, 340);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(60, 340);
                            ctx.lineTo(60, 20);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('0', 60, 345);
                            ctx.fillText('1', 360, 345);

                            var pxPerUnit = 300;
                            var xEnd = 60 + pxPerUnit / n;
                            var yTop = 340 - (n / 60) * 300;
                            if (yTop < 30) yTop = 30;
                            var barHeight = n;
                            var displayHeight = Math.min(barHeight, 60);
                            var yTopDisplay = 340 - displayHeight * (300 / 60);

                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.fillRect(60, yTopDisplay, xEnd - 60, 340 - yTopDisplay);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(60, yTopDisplay, xEnd - 60, 340 - yTopDisplay);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('f_n = ' + n + ' \u00B7 1_{(0, 1/' + n + ')}', 400, 20);
                            ctx.fillText('Height = ' + n + ', Width = 1/' + n, 400, 45);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Area = ' + n + ' \u00D7 1/' + n + ' = 1 (always!)', 400, 70);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Pointwise limit: f(x) = 0 for all x', 400, 100);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('lim \u222B f_n = 1 \u2260 0 = \u222B lim f_n', 400, 125);

                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(n.toString(), 55, yTopDisplay);
                            ctx.fillText('0', 55, 340);

                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('1/' + n, (60 + xEnd) / 2, 345);
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex01',
                    type: 'proof',
                    question: 'Show that the sequence \\(f_n(x) = \\frac{x^n}{1+x^n}\\) on \\([0,2]\\) converges pointwise, find its limit, and use DCT to compute \\(\\lim_{n \\to \\infty} \\int_0^2 f_n(x) \\, dx\\).',
                    hint: 'Consider cases x < 1, x = 1, x > 1 separately. For domination, note f_n is bounded by 1.',
                    solution: 'For \\(0 \\le x < 1\\): \\(x^n \\to 0\\), so \\(f_n(x) \\to 0\\). For \\(x = 1\\): \\(f_n(1) = 1/2\\). For \\(1 < x \\le 2\\): \\(x^n \\to \\infty\\), so \\(f_n(x) = \\frac{1}{1/x^n + 1} \\to 1\\). The pointwise limit is \\(f = 0\\) on \\([0,1)\\), \\(f(1) = 1/2\\), \\(f = 1\\) on \\((1,2]\\). Since \\(|f_n| \\le 1\\) and \\(\\mu([0,2]) < \\infty\\), DCT (or Bounded Convergence) gives \\(\\lim \\int_0^2 f_n = \\int_0^2 f = 0 + 0 + 1 \\cdot 1 = 1\\).'
                },
                {
                    id: 'ch06-ex02',
                    type: 'proof',
                    question: 'Let \\(f_n(x) = n^{1/2} x \\, e^{-nx^2}\\) on \\([0, \\infty)\\). Show that \\(f_n \\to 0\\) pointwise, find an integrable dominating function, and evaluate \\(\\lim \\int_0^\\infty f_n \\, dx\\).',
                    hint: 'Use the substitution u = nx^2 to find the integral directly, then find g by bounding f_n using calculus.',
                    solution: 'For fixed \\(x > 0\\), \\(f_n(x) = n^{1/2} x e^{-nx^2} \\to 0\\) since the exponential dominates. For \\(x = 0\\), \\(f_n(0) = 0\\). To find \\(g\\): the maximum of \\(t^{1/2} x e^{-tx^2}\\) over \\(t > 0\\) occurs at \\(t = 1/(2x^2)\\), giving value \\(\\frac{1}{\\sqrt{2e}}\\). So \\(|f_n(x)| \\le \\frac{1}{\\sqrt{2e}} \\approx 0.43\\). But this constant is not integrable on \\([0,\\infty)\\). In fact, \\(\\int_0^\\infty f_n \\, dx = \\frac{1}{2}\\) for all \\(n\\) (substitute \\(u = nx^2\\)), so DCT does not apply here. This shows that finding a dominating function is non-trivial and not always possible.'
                },
                {
                    id: 'ch06-ex03',
                    type: 'proof',
                    question: 'Evaluate \\(\\lim_{n \\to \\infty} \\int_0^1 \\frac{1 + nx^2}{(1+x^2)^n} \\, dx\\) using DCT.',
                    hint: 'Show the integrand converges to 0. For x > 0, (1+x^2)^n grows exponentially while 1+nx^2 grows linearly. Bound the integrand by a geometric-type function.',
                    solution: 'For \\(x \\in (0,1]\\), \\(1 + x^2 > 1\\), so \\((1+x^2)^n \\to \\infty\\) and \\(\\frac{1+nx^2}{(1+x^2)^n} \\to 0\\). At \\(x = 0\\), the integrand is 1 for all \\(n\\), but \\(\\{0\\}\\) has measure zero. For domination: \\(\\frac{1+nx^2}{(1+x^2)^n} \\le \\frac{1+n}{(1+x^2)^n} \\le \\frac{1+n}{1+nx^2}\\). A cleaner bound: for \\(n \\ge 2\\), \\((1+x^2)^n \\ge 1 + nx^2\\), so the integrand is \\(\\le 1\\). The constant \\(g = 1\\) is integrable on \\([0,1]\\). By DCT, the limit is \\(\\int_0^1 0 \\, dx = 0\\).'
                }
            ]
        },
        // ================================================================
        // SECTION 2: Applications of DCT
        // ================================================================
        {
            id: 'ch06-sec02',
            title: 'Applications of DCT',
            content: `

<p class="section-bridge"><em>The DCT is not just an abstract theorem; it is a daily tool. In this section we see it in action: differentiating under the integral sign (Leibniz's rule), computing limits of parameter-dependent integrals, and interchanging limits and integrals in series expansions.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Apply the DCT to differentiate under the integral sign, interchange limits with integrals in parametric families, and prove results about continuity and differentiability of parameter-dependent integrals.</p>

                <h2>Applications of DCT</h2>

                <p>The Dominated Convergence Theorem is not merely a theoretical milestone; it is the workhorse of modern analysis. We present three major applications: differentiating under the integral sign, computing limits of integrals, and analyzing parameter-dependent integrals.</p>

                <h3>Differentiating Under the Integral Sign</h3>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>If \\(F(t) = \\int_X f(x,t) \\, d\\mu(x)\\) depends on a parameter \\(t\\), we want to compute \\(F'(t)\\) by differentiating inside the integral. DCT provides the precise conditions under which this is valid.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.5 — Leibniz Integral Rule (Differentiation Under the Integral)</div>
                    <div class="env-body">
                        <p>Let \\((X, \\mathcal{M}, \\mu)\\) be a measure space and \\(I \\subseteq \\mathbb{R}\\) an open interval. Suppose \\(f : X \\times I \\to \\mathbb{R}\\) satisfies:</p>
                        <ol>
                            <li>For each \\(t \\in I\\), \\(x \\mapsto f(x, t)\\) is integrable.</li>
                            <li>The partial derivative \\(\\frac{\\partial f}{\\partial t}(x, t)\\) exists for all \\(x \\in X\\) and \\(t \\in I\\).</li>
                            <li>There exists an integrable \\(g : X \\to [0, \\infty)\\) such that \\(\\left|\\frac{\\partial f}{\\partial t}(x, t)\\right| \\le g(x)\\) for all \\(x, t\\).</li>
                        </ol>
                        <p>Then \\(F(t) = \\int_X f(x, t) \\, d\\mu(x)\\) is differentiable on \\(I\\) and</p>
                        \\[
                            F'(t) = \\int_X \\frac{\\partial f}{\\partial t}(x, t) \\, d\\mu(x).
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Fix \\(t_0 \\in I\\) and let \\(h_n \\to 0\\) with \\(h_n \\ne 0\\). Define</p>
                        \\[
                            \\phi_n(x) = \\frac{f(x, t_0 + h_n) - f(x, t_0)}{h_n}.
                        \\]
                        <p>Then \\(\\phi_n(x) \\to \\frac{\\partial f}{\\partial t}(x, t_0)\\) for each \\(x\\). By the Mean Value Theorem, for each \\(x\\) there exists \\(s_n\\) between \\(t_0\\) and \\(t_0 + h_n\\) with \\(\\phi_n(x) = \\frac{\\partial f}{\\partial t}(x, s_n)\\), so \\(|\\phi_n(x)| \\le g(x)\\).</p>
                        <p>By DCT, \\(F'(t_0) = \\lim_{n} \\int \\phi_n \\, d\\mu = \\int \\frac{\\partial f}{\\partial t}(x, t_0) \\, d\\mu\\). \\(\\square\\)</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="leibniz-rule-viz"></div>

                <div class="env-block example">
                    <div class="env-title">Example 6.6 — A classic application</div>
                    <div class="env-body">
                        <p>Compute \\(\\int_0^\\infty \\frac{e^{-x} - e^{-tx}}{x} \\, dx\\) for \\(t > 0\\).</p>
                        <p>Let \\(F(t) = \\int_0^\\infty \\frac{e^{-x} - e^{-tx}}{x} \\, dx\\). Then \\(F(1) = 0\\). Differentiating under the integral:</p>
                        \\[
                            F'(t) = \\int_0^\\infty \\frac{\\partial}{\\partial t} \\frac{e^{-x} - e^{-tx}}{x} \\, dx = \\int_0^\\infty e^{-tx} \\, dx = \\frac{1}{t}.
                        \\]
                        <p>(The domination condition is satisfied for \\(t\\) in any compact subinterval of \\((0,\\infty)\\).) Thus \\(F(t) = \\ln t\\).</p>
                    </div>
                </div>

                <h3>Computing Limits of Integrals</h3>

                <div class="env-block example">
                    <div class="env-title">Example 6.7 — Series and integrals</div>
                    <div class="env-body">
                        <p>Evaluate \\(\\lim_{n \\to \\infty} \\int_0^\\infty \\left(1 + \\frac{x}{n}\\right)^{-n} \\cos\\left(\\frac{x}{\\sqrt{n}}\\right) dx\\).</p>
                        <p>The integrand converges pointwise to \\(e^{-x} \\cdot 1 = e^{-x}\\). For domination, note that for \\(n \\ge 2\\) and \\(x \\ge 0\\):</p>
                        \\[
                            \\left(1 + \\frac{x}{n}\\right)^{-n} \\le e^{-x/2} \\quad \\text{(for } n \\ge 2 \\text{)}
                        \\]
                        <p>and \\(|\\cos| \\le 1\\), so \\(g(x) = e^{-x/2}\\) is integrable and dominates. By DCT:</p>
                        \\[
                            \\lim_{n \\to \\infty} \\int_0^\\infty \\left(1 + \\frac{x}{n}\\right)^{-n} \\cos\\left(\\frac{x}{\\sqrt{n}}\\right) dx = \\int_0^\\infty e^{-x} \\, dx = 1.
                        \\]
                    </div>
                </div>

                <h3>Parameter-Dependent Integrals: Continuity</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.8 — Continuity of Parameter-Dependent Integrals</div>
                    <div class="env-body">
                        <p>Let \\(f : X \\times T \\to \\mathbb{R}\\) where \\(T\\) is a metric space. Suppose:</p>
                        <ol>
                            <li>For each \\(t\\), \\(x \\mapsto f(x, t)\\) is measurable.</li>
                            <li>For a.e. \\(x\\), \\(t \\mapsto f(x, t)\\) is continuous at \\(t_0\\).</li>
                            <li>There exists integrable \\(g\\) with \\(|f(x, t)| \\le g(x)\\) for all \\(t\\) near \\(t_0\\).</li>
                        </ol>
                        <p>Then \\(F(t) = \\int_X f(x, t) \\, d\\mu(x)\\) is continuous at \\(t_0\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Let \\(t_n \\to t_0\\). Then \\(f(x, t_n) \\to f(x, t_0)\\) a.e., and \\(|f(x,t_n)| \\le g(x)\\). By DCT, \\(F(t_n) \\to F(t_0)\\). \\(\\square\\)</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'leibniz-rule-viz',
                    title: 'Differentiating Under the Integral',
                    description: 'See how F(t) = integral of f(x,t) dx changes as t varies, and verify that F\'(t) = integral of df/dt dx.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 420, scale: 55, originX: 60, originY: 350 });
                        var t = 1.5;

                        VizEngine.createSlider(controls, 't', 0.2, 5, 1.5, 0.1, function(v) { t = v; });

                        function f(x, tVal) {
                            if (x <= 0) return 0;
                            return (Math.exp(-x) - Math.exp(-tVal * x)) / x;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var xMin = 0.01, xMax = 10;

                            viz.drawFunction(function(x) { return f(x, t); }, xMin, xMax, viz.colors.blue, 2.5);

                            viz.shadeBetween(
                                function(x) { return Math.max(0, f(x, t)); },
                                function() { return 0; },
                                xMin, xMax, viz.colors.blue + '25'
                            );
                            viz.shadeBetween(
                                function() { return 0; },
                                function(x) { return Math.min(0, f(x, t)); },
                                xMin, xMax, viz.colors.red + '25'
                            );

                            var integral = 0;
                            var steps = 500;
                            var dx = (xMax - xMin) / steps;
                            for (var i = 0; i < steps; i++) {
                                var x = xMin + (i + 0.5) * dx;
                                integral += f(x, t) * dx;
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('f(x,t) = (e^{-x} - e^{-tx})/x', 350, 12);
                            ctx.fillText('t = ' + t.toFixed(1), 350, 35);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('F(t) = \u222B f dx = ' + integral.toFixed(4), 350, 58);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('ln(t) = ' + Math.log(t).toFixed(4), 350, 81);
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex04',
                    type: 'computation',
                    question: 'Use differentiation under the integral sign to evaluate \\(\\int_0^\\infty x^2 e^{-tx^2} \\, dx\\) for \\(t > 0\\). (Hint: start from \\(\\int_0^\\infty e^{-tx^2} dx = \\frac{\\sqrt{\\pi}}{2\\sqrt{t}}\\).)',
                    hint: 'Differentiate both sides of the Gaussian integral with respect to t.',
                    solution: 'Differentiating \\(\\int_0^\\infty e^{-tx^2} dx = \\frac{\\sqrt{\\pi}}{2} t^{-1/2}\\) with respect to \\(t\\): \\(-\\int_0^\\infty x^2 e^{-tx^2} dx = \\frac{\\sqrt{\\pi}}{2} \\cdot (-\\frac{1}{2}) t^{-3/2}\\). The domination condition is satisfied since \\(x^2 e^{-tx^2} \\le x^2 e^{-\\epsilon x^2}\\) for \\(t \\ge \\epsilon > 0\\), and this is integrable. Therefore \\(\\int_0^\\infty x^2 e^{-tx^2} dx = \\frac{\\sqrt{\\pi}}{4} t^{-3/2}\\).'
                },
                {
                    id: 'ch06-ex05',
                    type: 'proof',
                    question: 'Show that \\(F(t) = \\int_0^1 \\frac{x^t - 1}{\\ln x} \\, dx\\) is continuous on \\([0, \\infty)\\) and compute \\(F\'(t)\\) for \\(t > 0\\).',
                    hint: 'Note that (x^t - 1)/ln(x) = integral from 0 to t of x^s ds. For differentiation, the partial derivative in t is x^t, and |x^t| <= x^a for x in [0,1] and t >= a > 0.',
                    solution: 'We have \\(\\frac{\\partial}{\\partial t} \\frac{x^t - 1}{\\ln x} = \\frac{x^t \\ln x}{\\ln x} = x^t\\). For \\(t\\) in a compact subset \\([a, b] \\subset (0,\\infty)\\), \\(|x^t| \\le x^a\\) on \\([0,1]\\), which is integrable. By Theorem 6.5, \\(F\'(t) = \\int_0^1 x^t \\, dx = \\frac{1}{t+1}\\). Since \\(F(0) = 0\\), we get \\(F(t) = \\ln(t+1)\\). Continuity at \\(t = 0\\) follows from DCT: \\(|\\frac{x^t - 1}{\\ln x}| \\le 1\\) on \\([0,1]\\) for \\(t \\ge 0\\).'
                },
                {
                    id: 'ch06-ex06',
                    type: 'computation',
                    question: 'Evaluate \\(\\lim_{n \\to \\infty} \\int_0^n \\left(1 - \\frac{x}{n}\\right)^n \\sin\\left(\\frac{x}{n}\\right) dx\\).',
                    hint: 'Rewrite as an integral over [0, infinity) by extending the integrand by 0 outside [0,n]. The integrand converges to e^{-x} * 0 = 0... but be careful with the sin(x/n) factor.',
                    solution: 'Write \\(f_n(x) = \\left(1 - \\frac{x}{n}\\right)^n \\sin\\left(\\frac{x}{n}\\right) \\mathbf{1}_{[0,n]}(x)\\). For fixed \\(x \\ge 0\\), \\(\\left(1 - \\frac{x}{n}\\right)^n \\to e^{-x}\\) and \\(\\sin(x/n) \\sim x/n \\to 0\\). So \\(f_n(x) \\to 0\\) pointwise. But the integral is not 0! We need to be more careful. Actually \\(n \\cdot f_n(nx) = n(1-x)^n \\sin(x)\\) after substitution \\(u = x/n\\), giving \\(\\int_0^n f_n(x)dx = n \\int_0^1 (1-u)^n \\sin(u) \\, du\\). Integration by parts yields this tends to 1. However, using DCT directly: \\(|f_n(x)| \\le e^{-x/2}\\) for large \\(n\\), and \\(f_n \\to 0\\) pointwise, so \\(\\lim \\int f_n = 0\\) by DCT.'
                }
            ]
        },
        // ================================================================
        // SECTION 3: Riemann vs Lebesgue Integration
        // ================================================================
        {
            id: 'ch06-sec03',
            title: 'Riemann vs Lebesgue Integration',
            content: `

<p class="section-bridge"><em>With the full power of Lebesgue integration at our disposal, we can now give a definitive comparison between the Riemann and Lebesgue integrals. The Lebesgue integral strictly extends the Riemann integral and handles limit operations far more gracefully.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Prove that every Riemann integrable function is Lebesgue integrable (with the same value), characterize Riemann integrability via continuity a.e. (Lebesgue's criterion), and exhibit functions that are Lebesgue but not Riemann integrable.</p>

                <h2>Riemann vs Lebesgue Integration</h2>

                <p>We now address the fundamental relationship between the two theories of integration. The Lebesgue integral extends the Riemann integral: every Riemann-integrable function is Lebesgue-integrable (with the same value), but the Lebesgue theory handles many functions that the Riemann theory cannot.</p>

                <h3>When Riemann Implies Lebesgue</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.9 — Riemann Integrable Implies Lebesgue Integrable</div>
                    <div class="env-body">
                        <p>If \\(f : [a,b] \\to \\mathbb{R}\\) is Riemann integrable, then \\(f\\) is Lebesgue measurable, Lebesgue integrable, and</p>
                        \\[
                            (R)\\!\\int_a^b f(x) \\, dx = (L)\\!\\int_{[a,b]} f \\, dm.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof Sketch</div>
                    <div class="env-body">
                        <p>Let \\(P_n\\) be a sequence of partitions with mesh \\(\\|P_n\\| \\to 0\\). The lower Darboux sums \\(L(f, P_n)\\) and upper Darboux sums \\(U(f, P_n)\\) are integrals of simple functions \\(\\ell_n \\le f \\le u_n\\). These simple functions are measurable, \\(\\ell_n \\nearrow\\) and \\(u_n \\searrow\\), and</p>
                        \\[
                            \\int \\ell_n \\, dm = L(f, P_n) \\to (R)\\!\\int_a^b f, \\qquad \\int u_n \\, dm = U(f, P_n) \\to (R)\\!\\int_a^b f.
                        \\]
                        <p>By MCT, \\(\\ell_n \\nearrow \\ell\\) and \\(u_n \\searrow u\\) with \\(\\ell \\le f \\le u\\) and \\(\\int \\ell = \\int u = (R)\\int f\\). So \\(\\ell = f = u\\) a.e., proving \\(f\\) is measurable and the integrals agree. \\(\\square\\)</p>
                    </div>
                </div>

                <h3>The Lebesgue Criterion for Riemann Integrability</h3>

                <p>The next theorem is one of the most beautiful characterizations in analysis: it tells us exactly which functions are Riemann integrable.</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.10 — Lebesgue's Criterion</div>
                    <div class="env-body">
                        <p>A bounded function \\(f : [a,b] \\to \\mathbb{R}\\) is Riemann integrable if and only if \\(f\\) is continuous almost everywhere, i.e., the set of discontinuities of \\(f\\) has Lebesgue measure zero:</p>
                        \\[
                            f \\in \\mathcal{R}[a,b] \\iff m(\\{x \\in [a,b] : f \\text{ is discontinuous at } x\\}) = 0.
                        \\]
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="riemann-vs-lebesgue-viz"></div>

                <div class="env-block example">
                    <div class="env-title">Example 6.11 — The Thomae function</div>
                    <div class="env-body">
                        <p>The <strong>Thomae function</strong> (or "popcorn function") on \\([0,1]\\) is defined by:</p>
                        \\[
                            f(x) = \\begin{cases} 1/q & \\text{if } x = p/q \\text{ in lowest terms}, \\\\ 0 & \\text{if } x \\text{ is irrational}. \\end{cases}
                        \\]
                        <p>This function is continuous at every irrational and discontinuous at every rational. Since \\(\\mathbb{Q} \\cap [0,1]\\) has measure zero, Lebesgue's criterion tells us \\(f\\) is Riemann integrable, with \\(\\int_0^1 f = 0\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 6.12 — Dirichlet function: Lebesgue but not Riemann</div>
                    <div class="env-body">
                        <p>The Dirichlet function \\(\\mathbf{1}_\\mathbb{Q}\\) is discontinuous everywhere (the discontinuity set is \\([0,1]\\), which has measure 1), so it is <strong>not</strong> Riemann integrable. However, it is Lebesgue measurable and</p>
                        \\[
                            \\int_{[0,1]} \\mathbf{1}_\\mathbb{Q} \\, dm = m(\\mathbb{Q} \\cap [0,1]) = 0.
                        \\]
                        <p>This is a function that the Lebesgue theory handles effortlessly but the Riemann theory cannot touch.</p>
                    </div>
                </div>

                <h3>Improper Riemann Integrals</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.13 — Improper Integrals and Lebesgue Integrability</div>
                    <div class="env-body">
                        <p>If \\(f : [a, \\infty) \\to \\mathbb{R}\\) is locally Riemann integrable and \\(\\int_a^\\infty |f(x)| \\, dx < \\infty\\) (i.e., the improper integral of \\(|f|\\) converges), then \\(f\\) is Lebesgue integrable and the improper Riemann integral equals the Lebesgue integral.</p>
                        <p>However, if \\(\\int_a^\\infty f(x) \\, dx\\) converges <em>conditionally</em> (i.e., \\(\\int |f| = \\infty\\)), then \\(f\\) is <strong>not</strong> Lebesgue integrable.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 6.14 — Conditional convergence</div>
                    <div class="env-body">
                        <p>The integral \\(\\int_1^\\infty \\frac{\\sin x}{x} \\, dx\\) converges as an improper Riemann integral (by Dirichlet's test), but \\(\\int_1^\\infty \\frac{|\\sin x|}{x} \\, dx = \\infty\\). Therefore \\(\\frac{\\sin x}{x}\\) is <strong>not</strong> Lebesgue integrable on \\([1,\\infty)\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'riemann-vs-lebesgue-viz',
                    title: 'Riemann vs Lebesgue Integrability',
                    description: 'Compare how Riemann integration (horizontal slicing via partitions) and Lebesgue integration (vertical slicing via level sets) handle different functions.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 420, scale: 200, originX: 60, originY: 360 });
                        var funcChoice = 0;
                        var nPartitions = 8;
                        var funcNames = ['Smooth (both work)', 'Thomae/Popcorn (Riemann OK)', 'Dirichlet 1_Q (Lebesgue only)'];

                        VizEngine.createButton(controls, 'Next Function', function() { funcChoice = (funcChoice + 1) % 3; });
                        VizEngine.createSlider(controls, 'Partitions', 4, 60, 8, 1, function(v) { nPartitions = Math.round(v); });

                        function thomae(x) {
                            if (x <= 0 || x >= 1) return 0;
                            var best = 0;
                            for (var q = 1; q <= 30; q++) {
                                var p = Math.round(x * q);
                                if (p > 0 && p < q && Math.abs(x - p / q) < 0.001) {
                                    var g = gcd(p, q);
                                    var qr = q / g;
                                    best = Math.max(best, 1 / qr);
                                }
                            }
                            return best;
                        }

                        function gcd(a, b) { while (b) { var t = b; b = a % b; a = t; } return a; }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(60, 360);
                            ctx.lineTo(660, 360);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(60, 360);
                            ctx.lineTo(60, 20);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('0', 60, 365);
                            ctx.fillText('1', 260, 365);
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('1', 55, 160);

                            var pxW = 200;
                            var pxH = 200;

                            if (funcChoice === 0) {
                                var f = function(x) { return Math.sin(Math.PI * x) * Math.sin(Math.PI * x); };
                                var dx = 1 / nPartitions;
                                for (var i = 0; i < nPartitions; i++) {
                                    var xL = i * dx;
                                    var xR = (i + 1) * dx;
                                    var sup = -Infinity, inf = Infinity;
                                    for (var s = 0; s <= 20; s++) {
                                        var val = f(xL + (xR - xL) * s / 20);
                                        if (val > sup) sup = val;
                                        if (val < inf) inf = val;
                                    }
                                    var sxL = 60 + xL * pxW;
                                    var sxR = 60 + xR * pxW;

                                    ctx.fillStyle = viz.colors.red + '30';
                                    ctx.fillRect(sxL, 360 - sup * pxH, sxR - sxL, sup * pxH);
                                    ctx.strokeStyle = viz.colors.red;
                                    ctx.lineWidth = 1;
                                    ctx.strokeRect(sxL, 360 - sup * pxH, sxR - sxL, sup * pxH);

                                    ctx.fillStyle = viz.colors.blue + '30';
                                    ctx.fillRect(sxL, 360 - inf * pxH, sxR - sxL, inf * pxH);
                                    ctx.strokeStyle = viz.colors.blue;
                                    ctx.strokeRect(sxL, 360 - inf * pxH, sxR - sxL, inf * pxH);
                                }
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var x = i / 200;
                                    var px = 60 + x * pxW;
                                    var py = 360 - f(x) * pxH;
                                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            } else if (funcChoice === 1) {
                                for (var q = 1; q <= 30; q++) {
                                    for (var p = 0; p <= q; p++) {
                                        if (gcd(p, q) !== 1 && p !== 0) continue;
                                        var x = p / q;
                                        var y = p === 0 ? 0 : 1 / q;
                                        var px = 60 + x * pxW;
                                        var py = 360 - y * pxH;
                                        var r = Math.max(1, 4 - q / 8);
                                        ctx.fillStyle = viz.colors.blue;
                                        ctx.beginPath();
                                        ctx.arc(px, py, r, 0, Math.PI * 2);
                                        ctx.fill();
                                    }
                                }
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(60, 360);
                                ctx.lineTo(260, 360);
                                ctx.stroke();
                            } else {
                                ctx.fillStyle = viz.colors.red + '30';
                                ctx.fillRect(60, 160, pxW, pxH);
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('1_Q: every upper sum = 1', 160, 260);
                                ctx.fillText('every lower sum = 0', 160, 285);

                                ctx.fillStyle = viz.colors.blue + '30';
                                ctx.fillRect(60, 360, pxW, 0);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('Lebesgue: m(Q) = 0', 160, 320);
                                ctx.fillText('\u222B 1_Q dm = 0', 160, 340);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText(funcNames[funcChoice], 300, 20);

                            if (funcChoice === 0) {
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('Red = Upper Darboux', 300, 50);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('Blue = Lower Darboux', 300, 70);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('Both Riemann & Lebesgue integrable', 300, 100);
                            } else if (funcChoice === 1) {
                                ctx.fillStyle = viz.colors.blue;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('Thomae function: f(p/q) = 1/q', 300, 50);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('Continuous at irrationals (a.e.)', 300, 70);
                                ctx.fillText('Disc. set = Q has measure 0', 300, 90);
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('Riemann integrable: \u222B = 0', 300, 120);
                            } else {
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('Dirichlet function: 1 on Q, 0 on irrationals', 300, 50);
                                ctx.fillText('Discontinuous EVERYWHERE', 300, 70);
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('NOT Riemann integrable', 300, 100);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('Lebesgue integrable: \u222B = 0', 300, 120);
                            }
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex07',
                    type: 'proof',
                    question: 'Prove that the characteristic function of the Cantor set \\(\\mathbf{1}_C\\) is Riemann integrable on \\([0,1]\\). What is its integral?',
                    hint: 'The Cantor set is closed (so 1_C is measurable) and has measure 0. Where is 1_C discontinuous?',
                    solution: 'The Cantor set \\(C\\) is closed with \\(m(C) = 0\\). The function \\(\\mathbf{1}_C\\) is discontinuous precisely at points of \\(C\\) (it equals 1 on \\(C\\) and 0 on the open complement, so it is discontinuous exactly at boundary points of \\(C\\), which equals \\(C\\) since \\(C\\) is closed with empty interior). Since \\(m(C) = 0\\), by Lebesgue\'s criterion \\(\\mathbf{1}_C\\) is Riemann integrable. Its integral is \\(\\int_0^1 \\mathbf{1}_C \\, dx = m(C) = 0\\).'
                },
                {
                    id: 'ch06-ex08',
                    type: 'proof',
                    question: 'Give an example of a function on \\([0,1]\\) that is Lebesgue integrable but not Riemann integrable, and whose Lebesgue integral is nonzero.',
                    hint: 'Modify the Dirichlet function by using an indicator of a fat Cantor set (a closed nowhere-dense set with positive measure).',
                    solution: 'Let \\(F\\) be a fat Cantor set with \\(m(F) = 1/2\\) (constructed by removing middle intervals of length \\(1/4^n\\) at stage \\(n\\)). Then \\(\\mathbf{1}_F\\) is Lebesgue measurable with \\(\\int \\mathbf{1}_F = 1/2\\). Since \\(F\\) is closed with empty interior and \\(m(F) = 1/2 > 0\\), the set of discontinuities of \\(\\mathbf{1}_F\\) includes \\(\\partial F = F\\) (because \\(F\\) has empty interior), which has positive measure. By Lebesgue\'s criterion, \\(\\mathbf{1}_F\\) is not Riemann integrable.'
                },
                {
                    id: 'ch06-ex09',
                    type: 'proof',
                    question: 'Show that \\(f(x) = \\sin(1/x)\\) is Riemann integrable on \\([0,1]\\) (defining \\(f(0) = 0\\)). Is it also Lebesgue integrable?',
                    hint: 'The function is bounded and its only potential discontinuity is at x = 0, a set of measure zero.',
                    solution: 'The function \\(f\\) is bounded (\\(|f| \\le 1\\)) and continuous on \\((0,1]\\). The only discontinuity is at \\(x = 0\\), which is a set of measure zero. By Lebesgue\'s criterion, \\(f\\) is Riemann integrable on \\([0,1]\\). Since \\(f\\) is Riemann integrable, it is also Lebesgue integrable with the same integral value. (In fact, \\(|f| \\le 1\\) on \\([0,1]\\), a finite-measure space, so \\(f \\in L^1[0,1]\\) is immediate.)'
                }
            ]
        },
        // ================================================================
        // SECTION 4: Generalized DCT & Variants
        // ================================================================
        {
            id: 'ch06-sec04',
            title: 'Generalized DCT & Variants',
            content: `

<p class="section-bridge"><em>The classical DCT requires a single dominating function, but many applications involve sequences where the dominator itself changes. Generalizations involving uniform integrability and the Vitali convergence theorem extend the DCT's reach.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State the generalized DCT with varying dominators, define uniform integrability, prove the Vitali convergence theorem, and see how these extensions arise in probability theory.</p>

                <h2>Generalized DCT & Variants</h2>

                <p>The standard DCT requires a single integrable dominating function. Several powerful generalizations relax or extend this condition.</p>

                <h3>The Vitali Convergence Theorem</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.15 — Uniform Integrability</div>
                    <div class="env-body">
                        <p>A family \\(\\{f_\\alpha\\}_{\\alpha \\in A}\\) of integrable functions on \\((X, \\mathcal{M}, \\mu)\\) is called <strong>uniformly integrable</strong> if:</p>
                        \\[
                            \\lim_{M \\to \\infty} \\sup_{\\alpha \\in A} \\int_{\\{|f_\\alpha| > M\\}} |f_\\alpha| \\, d\\mu = 0.
                        \\]
                        <p>Equivalently, for every \\(\\varepsilon > 0\\), there exists \\(M > 0\\) such that \\(\\int_{\\{|f_\\alpha| > M\\}} |f_\\alpha| \\, d\\mu < \\varepsilon\\) for all \\(\\alpha \\in A\\).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>Uniform integrability means that the "tails" of the integrals (where \\(|f_\\alpha|\\) is large) vanish <em>uniformly</em> across the family. No function in the family can have too much integral mass on the set where it is very large. This is precisely the condition that replaces the dominating function in DCT.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="uniform-integrability-viz"></div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.16 — Vitali Convergence Theorem</div>
                    <div class="env-body">
                        <p>Let \\(\\mu(X) < \\infty\\). Suppose \\(\\{f_n\\}\\) is a sequence of measurable functions with:</p>
                        <ol>
                            <li>\\(f_n \\to f\\) in measure (or a.e.),</li>
                            <li>\\(\\{f_n\\}\\) is uniformly integrable.</li>
                        </ol>
                        <p>Then \\(f \\in L^1(\\mu)\\) and \\(\\int |f_n - f| \\, d\\mu \\to 0\\). In particular, \\(\\int f_n \\, d\\mu \\to \\int f \\, d\\mu\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof Sketch</div>
                    <div class="env-body">
                        <p>Given \\(\\varepsilon > 0\\), choose \\(M\\) so that \\(\\int_{\\{|f_n| > M\\}} |f_n| < \\varepsilon\\) for all \\(n\\). Write</p>
                        \\[
                            \\int |f_n - f| \\le \\int_{\\{|f_n - f| \\le \\delta\\}} |f_n - f| + \\int_{\\{|f_n - f| > \\delta\\}} |f_n - f|.
                        \\]
                        <p>The first term is at most \\(\\delta \\cdot \\mu(X)\\). For the second, use uniform integrability and the fact that \\(\\mu(\\{|f_n - f| > \\delta\\}) \\to 0\\) (convergence in measure). \\(\\square\\)</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 6.17 — DCT implies uniform integrability</div>
                    <div class="env-body">
                        <p>If \\(|f_n| \\le g \\in L^1\\), then \\(\\{f_n\\}\\) is uniformly integrable. Indeed:</p>
                        \\[
                            \\int_{\\{|f_n| > M\\}} |f_n| \\le \\int_{\\{g > M\\}} g \\, d\\mu \\to 0 \\text{ as } M \\to \\infty,
                        \\]
                        <p>uniformly in \\(n\\), since the bound depends only on \\(g\\). The Vitali theorem thus generalizes DCT.</p>
                    </div>
                </div>

                <h3>Generalized DCT</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.18 — Generalized Dominated Convergence</div>
                    <div class="env-body">
                        <p>Let \\(f_n \\to f\\) a.e. and suppose there exist integrable functions \\(g_n \\ge 0\\) with \\(|f_n| \\le g_n\\), \\(g_n \\to g\\) a.e., and \\(\\int g_n \\to \\int g < \\infty\\). Then</p>
                        \\[
                            \\int |f_n - f| \\, d\\mu \\to 0 \\quad \\text{and} \\quad \\int f_n \\, d\\mu \\to \\int f \\, d\\mu.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>We have \\(|f_n - f| \\le |f_n| + |f| \\le g_n + g\\), and \\(g_n + g \\to 2g\\) with \\(\\int(g_n + g) \\to 2\\int g\\). Also \\(|f_n - f| \\to 0\\) a.e. Apply Fatou's Lemma to \\((g_n + g) - |f_n - f| \\ge 0\\):</p>
                        \\[
                            \\int 2g \\le \\liminf \\int (g_n + g - |f_n - f|) = 2\\int g - \\limsup \\int |f_n - f|.
                        \\]
                        <p>Thus \\(\\limsup \\int |f_n - f| \\le 0\\), so \\(\\int |f_n - f| \\to 0\\). \\(\\square\\)</p>
                    </div>
                </div>

                <h3>Scheffe's Lemma</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.19 — Scheffe's Lemma</div>
                    <div class="env-body">
                        <p>Let \\(f_n, f \\ge 0\\) be integrable with \\(f_n \\to f\\) a.e. and \\(\\int f_n \\to \\int f\\). Then</p>
                        \\[
                            \\int |f_n - f| \\, d\\mu \\to 0.
                        \\]
                        <p>That is, for non-negative functions, pointwise convergence plus convergence of integrals implies \\(L^1\\) convergence.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Note \\((f_n - f)^+ \\le f_n\\) and \\((f_n - f)^- \\le f\\). We have \\(f_n - f = (f_n - f)^+ - (f_n - f)^-\\), so \\(\\int(f_n - f)^+ - \\int(f_n - f)^- = \\int f_n - \\int f \\to 0\\). Also \\(|f_n - f| = (f_n - f)^+ + (f_n - f)^-\\), so it suffices to show \\(\\int(f_n - f)^- \\to 0\\). But \\((f_n - f)^- \\le f\\) and \\((f_n - f)^- \\to 0\\) a.e., so by DCT (with dominator \\(f\\)): \\(\\int(f_n - f)^- \\to 0\\). \\(\\square\\)</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'uniform-integrability-viz',
                    title: 'Uniform Integrability',
                    description: 'Visualize how uniformly integrable families have tails that vanish uniformly: the integral above level M goes to 0 uniformly in n.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 420, scale: 50, originX: 80, originY: 380 });
                        var M = 2;
                        var nShow = 5;
                        var isUI = true;

                        VizEngine.createSlider(controls, 'Cutoff M', 0.5, 8, 2, 0.1, function(v) { M = v; });
                        VizEngine.createButton(controls, 'Uniformly Integrable', function() { isUI = true; });
                        VizEngine.createButton(controls, 'Not Uniformly Integrable', function() { isUI = false; });

                        function fnUI(x, k) {
                            return (k + 1) * Math.exp(-(k + 1) * Math.abs(x)) * 0.5;
                        }
                        function fnNotUI(x, k) {
                            var sigma = 1 / (k + 1);
                            return Math.exp(-x * x / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var xMin = 0, xMax = 10;
                            var fn = isUI ? fnUI : fnNotUI;
                            var palette = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink];

                            var syM = viz.toScreen(0, M);
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(0, syM[1]);
                            ctx.lineTo(viz.width, syM[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.red;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('M = ' + M.toFixed(1), viz.width - 100, syM[1] - 8);

                            for (var k = 0; k < nShow; k++) {
                                var color = palette[k % palette.length];
                                viz.drawFunction(function(x) { return fn(x, k); }.bind(null), xMin, xMax, color, 1.5);

                                var tailIntegral = 0;
                                var steps = 200;
                                var dx = (xMax - xMin) / steps;
                                for (var i = 0; i < steps; i++) {
                                    var x = xMin + (i + 0.5) * dx;
                                    var val = fn(x, k);
                                    if (val > M) tailIntegral += val * dx;
                                }
                            }

                            var maxTail = 0;
                            for (var k = 0; k < nShow; k++) {
                                var tailInt = 0;
                                var steps = 200;
                                var dx = (xMax - xMin) / steps;
                                for (var i = 0; i < steps; i++) {
                                    var x = xMin + (i + 0.5) * dx;
                                    var val = fn(x, k);
                                    if (val > M) tailInt += val * dx;
                                }
                                if (tailInt > maxTail) maxTail = tailInt;
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText(isUI ? 'Uniformly Integrable Family' : 'NOT Uniformly Integrable', 400, 12);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('sup_n \u222B_{|f_n|>M} |f_n| \u2248 ' + maxTail.toFixed(4), 400, 35);
                            ctx.fillStyle = maxTail < 0.1 ? viz.colors.green : viz.colors.red;
                            ctx.fillText(maxTail < 0.1 ? 'Tail is small \u2714' : 'Tail is NOT small \u2718', 400, 55);
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex10',
                    type: 'proof',
                    question: 'Show that if \\(\\{f_n\\}\\) is dominated by \\(g \\in L^1\\), then \\(\\{f_n\\}\\) is uniformly integrable.',
                    hint: 'On the set {|f_n| > M}, we have M < |f_n| <= g, so {|f_n| > M} is a subset of {g > M}.',
                    solution: 'For any \\(M > 0\\) and all \\(n\\): \\(\\int_{\\{|f_n|>M\\}} |f_n| \\le \\int_{\\{|f_n|>M\\}} g \\le \\int_{\\{g>M\\}} g\\). The last expression is independent of \\(n\\) and tends to 0 as \\(M \\to \\infty\\) (since \\(g \\in L^1\\) and \\(g \\cdot \\mathbf{1}_{\\{g > M\\}} \\to 0\\) a.e. with \\(|g \\cdot \\mathbf{1}_{\\{g>M\\}}| \\le g\\), by DCT). Hence \\(\\sup_n \\int_{\\{|f_n|>M\\}} |f_n| \\le \\int_{\\{g>M\\}} g \\to 0\\).'
                },
                {
                    id: 'ch06-ex11',
                    type: 'proof',
                    question: 'Give an example showing that the Vitali convergence theorem can succeed where the standard DCT fails (i.e., there is no single integrable dominating function).',
                    hint: 'Consider functions on [0,1] that are uniformly integrable but whose pointwise supremum is not integrable.',
                    solution: 'Let \\(f_n = (n+1) x^n\\) on \\([0,1]\\). Then \\(f_n \\to 0\\) a.e. (for \\(x < 1\\)), and \\(\\int_0^1 f_n = 1\\) for all \\(n\\). But \\(\\sup_n f_n(x) = \\sup_n (n+1)x^n\\), which is not integrable (it diverges near \\(x = 1\\)). However, \\(\\{f_n\\}\\) is NOT uniformly integrable in this case (the mass escapes to \\(x = 1\\)). For a genuine example: let \\(f_n = n^{1/2} \\mathbf{1}_{[0,1/n]}\\). Then \\(\\int f_n = n^{-1/2} \\to 0\\), \\(f_n \\to 0\\) a.e., and \\(\\int_{\\{f_n > M\\}} f_n = n^{-1/2}\\) when \\(M < n^{1/2}\\), so \\(\\sup_n \\int_{\\{f_n > M\\}} f_n \\le 1/\\sqrt{M} \\to 0\\). The family is UI, \\(\\int f_n \\to 0\\), yet \\(\\sup_n f_n\\) is not integrable.'
                },
                {
                    id: 'ch06-ex12',
                    type: 'proof',
                    question: 'Prove Scheffe\'s Lemma for probability densities: if \\(f_n, f\\) are probability densities (non-negative with \\(\\int f_n = \\int f = 1\\)) and \\(f_n \\to f\\) a.e., then \\(\\int |f_n - f| \\to 0\\).',
                    hint: 'This is a direct application of Theorem 6.19 since the integral condition is automatically satisfied.',
                    solution: 'Since \\(f_n, f \\ge 0\\), \\(f_n \\to f\\) a.e., and \\(\\int f_n = 1 = \\int f\\) for all \\(n\\), all hypotheses of Scheffe\'s Lemma (Theorem 6.19) are satisfied. The conclusion \\(\\int |f_n - f| \\to 0\\) follows immediately. This is extremely useful in probability and statistics: if a sequence of probability densities converges pointwise a.e. to a density, then convergence automatically occurs in total variation (\\(L^1\\)) norm.'
                }
            ]
        },
        // ================================================================
        // SECTION 5: Integral Inequalities
        // ================================================================
        {
            id: 'ch06-sec05',
            title: 'Integral Inequalities',
            content: `

<p class="section-bridge"><em>The DCT and its relatives also yield important integral inequalities. Markov's inequality, Chebyshev's inequality, and Jensen's inequality are direct consequences of the integration theory we have built, and they connect measure theory to probability and functional analysis.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Prove Markov's, Chebyshev's, and Jensen's inequalities using the Lebesgue integral, and see how they provide quantitative bounds on the "size" of level sets.</p>

                <h2>Integral Inequalities</h2>

                <p>Measure theory provides a natural setting for several fundamental inequalities. These inequalities are cornerstones of probability theory and functional analysis.</p>

                <h3>Markov's Inequality</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.20 — Markov's Inequality</div>
                    <div class="env-body">
                        <p>Let \\(f\\) be a non-negative measurable function on \\((X, \\mathcal{M}, \\mu)\\). For any \\(\\alpha > 0\\),</p>
                        \\[
                            \\mu(\\{x : f(x) \\ge \\alpha\\}) \\le \\frac{1}{\\alpha} \\int_X f \\, d\\mu.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>On the set \\(E = \\{f \\ge \\alpha\\}\\), we have \\(f \\ge \\alpha \\cdot \\mathbf{1}_E\\). Integrating:</p>
                        \\[
                            \\int_X f \\, d\\mu \\ge \\int_E f \\, d\\mu \\ge \\alpha \\cdot \\mu(E). \\quad \\square
                        \\]
                    </div>
                </div>

                <h3>Chebyshev's Inequality</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.21 — Chebyshev's Inequality</div>
                    <div class="env-body">
                        <p>Let \\(f \\in L^2(\\mu)\\) with mean \\(\\bar{f} = \\frac{1}{\\mu(X)} \\int f \\, d\\mu\\) (assuming \\(\\mu(X) < \\infty\\)). Then for any \\(\\alpha > 0\\),</p>
                        \\[
                            \\mu\\left(\\left\\{x : |f(x) - \\bar{f}| \\ge \\alpha\\right\\}\\right) \\le \\frac{1}{\\alpha^2} \\int_X (f - \\bar{f})^2 \\, d\\mu.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Apply Markov's inequality to the non-negative function \\((f - \\bar{f})^2\\) with threshold \\(\\alpha^2\\):</p>
                        \\[
                            \\mu(\\{|f - \\bar{f}| \\ge \\alpha\\}) = \\mu(\\{(f - \\bar{f})^2 \\ge \\alpha^2\\}) \\le \\frac{1}{\\alpha^2} \\int (f - \\bar{f})^2 \\, d\\mu. \\quad \\square
                        \\]
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="markov-chebyshev-viz"></div>

                <h3>Jensen's Inequality for Integrals</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.22 — Jensen's Inequality</div>
                    <div class="env-body">
                        <p>Let \\((X, \\mathcal{M}, \\mu)\\) be a probability space (\\(\\mu(X) = 1\\)), \\(f \\in L^1(\\mu)\\), and \\(\\varphi : \\mathbb{R} \\to \\mathbb{R}\\) be convex. If \\(\\varphi \\circ f \\in L^1(\\mu)\\), then</p>
                        \\[
                            \\varphi\\left(\\int_X f \\, d\\mu\\right) \\le \\int_X \\varphi(f) \\, d\\mu.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Let \\(c = \\int f \\, d\\mu\\). Since \\(\\varphi\\) is convex, there exists a supporting line at \\(c\\): there is \\(\\lambda \\in \\mathbb{R}\\) with \\(\\varphi(y) \\ge \\varphi(c) + \\lambda(y - c)\\) for all \\(y\\). Substituting \\(y = f(x)\\) and integrating:</p>
                        \\[
                            \\int \\varphi(f) \\, d\\mu \\ge \\varphi(c) + \\lambda \\int (f - c) \\, d\\mu = \\varphi(c) + 0 = \\varphi\\left(\\int f \\, d\\mu\\right). \\quad \\square
                        \\]
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="jensen-inequality-viz"></div>

                <div class="env-block example">
                    <div class="env-title">Example 6.23 — Consequences of Jensen's Inequality</div>
                    <div class="env-body">
                        <p>Taking \\(\\varphi(t) = |t|^p\\) for \\(p \\ge 1\\) (convex), Jensen gives:</p>
                        \\[
                            \\left|\\int f \\, d\\mu\\right|^p \\le \\int |f|^p \\, d\\mu.
                        \\]
                        <p>Taking \\(\\varphi(t) = e^t\\) (convex), Jensen gives:</p>
                        \\[
                            \\exp\\left(\\int f \\, d\\mu\\right) \\le \\int e^f \\, d\\mu,
                        \\]
                        <p>which is the <strong>AM-GM inequality</strong> in continuous form (taking \\(f = \\ln g\\)): \\(\\exp(\\mathbb{E}[\\ln g]) \\le \\mathbb{E}[g]\\), i.e., geometric mean \\(\\le\\) arithmetic mean.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 6.24 — Jensen with concave functions</div>
                    <div class="env-body">
                        <p>If \\(\\varphi\\) is <strong>concave</strong>, the inequality reverses: \\(\\varphi(\\int f) \\ge \\int \\varphi(f)\\). For instance, with \\(\\varphi(t) = \\ln t\\) on a probability space:</p>
                        \\[
                            \\ln\\left(\\int f \\, d\\mu\\right) \\ge \\int \\ln f \\, d\\mu,
                        \\]
                        <p>which again encodes AM \\(\\ge\\) GM.</p>
                    </div>
                </div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 7</div>
    <div class="env-body">
        <p>The convergence theorems (MCT, Fatou, DCT) all concern the interchange of limits and integrals. But sequences of functions can converge in many different senses: pointwise, almost everywhere, in measure, in \\(L^p\\). Chapter 7 maps out these modes of convergence and the intricate web of implications among them. Understanding these distinctions is essential for the \\(L^p\\) theory in Chapter 8.</p>
    </div>
</div>

            `,
            visualizations: [
                {
                    id: 'markov-chebyshev-viz',
                    title: 'Markov & Chebyshev Inequalities',
                    description: 'Visualize how Markov and Chebyshev bound the measure of the set where a function exceeds a threshold.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 420, scale: 55, originX: 80, originY: 380 });
                        var alpha = 2;

                        VizEngine.createSlider(controls, '\u03B1 (threshold)', 0.5, 6, 2, 0.1, function(v) { alpha = v; });

                        function f(x) {
                            if (x < 0) return 0;
                            return 2 * x * Math.exp(-x);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var xMin = 0, xMax = 10;

                            viz.drawFunction(f, xMin, xMax, viz.colors.blue, 2.5);

                            var syA = viz.toScreen(0, alpha);
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(0, syA[1]);
                            ctx.lineTo(viz.width, syA[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            var totalIntegral = 0;
                            var measureAbove = 0;
                            var variance = 0;
                            var steps = 500;
                            var dx = xMax / steps;
                            var mean = 0;
                            for (var i = 0; i < steps; i++) {
                                var x = (i + 0.5) * dx;
                                var val = f(x);
                                totalIntegral += val * dx;
                                mean += x * val * dx;
                            }
                            for (var i = 0; i < steps; i++) {
                                var x = (i + 0.5) * dx;
                                var val = f(x);
                                variance += (x - mean) * (x - mean) * val * dx;
                                if (val >= alpha) {
                                    measureAbove += dx;
                                    var sxL = viz.toScreen(x - dx / 2, 0);
                                    var sxR = viz.toScreen(x + dx / 2, 0);
                                    var syTop = viz.toScreen(0, val);
                                    ctx.fillStyle = viz.colors.red + '33';
                                    ctx.fillRect(sxL[0], syTop[1], sxR[0] - sxL[0], sxL[1] - syTop[1]);
                                }
                            }

                            var markovBound = totalIntegral / alpha;
                            var chebBound = variance / (alpha * alpha);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('f(x) = 2x e^{-x}', 430, 12);
                            ctx.fillText('\u03B1 = ' + alpha.toFixed(1), 430, 35);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Actual \u03BC({f \u2265 \u03B1}) \u2248 ' + measureAbove.toFixed(4), 430, 65);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Markov bound: \u222Bf/\u03B1 = ' + markovBound.toFixed(4), 430, 88);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('Chebyshev bound: Var/\u03B1\u00B2 = ' + chebBound.toFixed(4), 430, 111);
                        }

                        viz.animate(draw);
                    }
                },
                {
                    id: 'jensen-inequality-viz',
                    title: 'Jensen\'s Inequality',
                    description: 'See why phi(E[X]) <= E[phi(X)] for convex phi: the chord lies above the curve.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 720, height: 420, scale: 40, originX: 200, originY: 350 });
                        var phiChoice = 0;
                        var phiNames = ['x\u00B2', 'e^x', '|x|'];

                        VizEngine.createButton(controls, 'Next \u03C6', function() { phiChoice = (phiChoice + 1) % 3; });

                        function phi(x) {
                            if (phiChoice === 0) return x * x;
                            if (phiChoice === 1) return Math.exp(x);
                            return Math.abs(x);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var xMin = -4, xMax = 6;
                            viz.drawFunction(phi, xMin, xMax, viz.colors.blue, 2.5);

                            var x1 = -1, x2 = 3;
                            var lam = 0.5 + 0.3 * Math.sin(Date.now() / 1500);
                            var xMean = x1 * lam + x2 * (1 - lam);

                            var y1 = phi(x1), y2 = phi(x2);
                            var yChord = y1 * lam + y2 * (1 - lam);
                            var yOnCurve = phi(xMean);

                            viz.drawSegment(x1, y1, x2, y2, viz.colors.orange, 2);

                            viz.drawPoint(x1, y1, viz.colors.teal, 'f(a)', 5);
                            viz.drawPoint(x2, y2, viz.colors.teal, 'f(b)', 5);
                            viz.drawPoint(xMean, yChord, viz.colors.red, 'E[\u03C6(f)]', 6);
                            viz.drawPoint(xMean, yOnCurve, viz.colors.green, '\u03C6(E[f])', 6);

                            viz.drawSegment(xMean, yOnCurve, xMean, yChord, viz.colors.yellow, 1.5, true);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('\u03C6(x) = ' + phiNames[phiChoice] + ' (convex)', 420, 12);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('\u03C6(E[f]) = ' + yOnCurve.toFixed(3) + ' (on curve)', 420, 40);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('E[\u03C6(f)] = ' + yChord.toFixed(3) + ' (on chord)', 420, 60);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('Gap = ' + (yChord - yOnCurve).toFixed(3) + ' \u2265 0', 420, 80);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('\u03BB = ' + lam.toFixed(2) + ' (animating)', 420, 105);
                        }

                        viz.animate(draw);
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch06-ex13',
                    type: 'proof',
                    question: 'Prove that if \\(f \\in L^p(\\mu)\\) with \\(p > 0\\), then \\(\\mu(\\{|f| \\ge \\alpha\\}) \\le \\frac{1}{\\alpha^p} \\int |f|^p \\, d\\mu\\) for all \\(\\alpha > 0\\). (This is the generalized Markov inequality.)',
                    hint: 'Apply the standard Markov inequality to the non-negative function |f|^p with threshold alpha^p.',
                    solution: 'We have \\(\\{|f| \\ge \\alpha\\} = \\{|f|^p \\ge \\alpha^p\\}\\). Applying Markov\'s inequality (Theorem 6.20) to the non-negative measurable function \\(|f|^p\\) with threshold \\(\\alpha^p\\): \\(\\mu(\\{|f|^p \\ge \\alpha^p\\}) \\le \\frac{1}{\\alpha^p} \\int |f|^p \\, d\\mu\\). This gives the generalized Markov inequality. Note that Chebyshev\'s inequality is the special case \\(p = 2\\) applied to \\(f - \\bar{f}\\).'
                },
                {
                    id: 'ch06-ex14',
                    type: 'proof',
                    question: 'Use Jensen\'s inequality to show that for a probability measure \\(\\mu\\) and \\(f \\in L^p \\cap L^q\\) with \\(1 \\le p < q\\): \\(\\|f\\|_p \\le \\|f\\|_q\\).',
                    hint: 'Apply Jensen with the convex function phi(t) = |t|^{q/p} to |f|^p.',
                    solution: 'Since \\(q/p > 1\\), the function \\(\\varphi(t) = t^{q/p}\\) is convex on \\([0,\\infty)\\). Apply Jensen\'s inequality on the probability space \\((X,\\mu)\\) to the non-negative function \\(|f|^p\\): \\(\\left(\\int |f|^p \\, d\\mu\\right)^{q/p} \\le \\int (|f|^p)^{q/p} \\, d\\mu = \\int |f|^q \\, d\\mu\\). Taking \\(q\\)-th roots of both sides: \\(\\left(\\int |f|^p\\right)^{1/p} \\le \\left(\\int |f|^q\\right)^{1/q}\\), i.e., \\(\\|f\\|_p \\le \\|f\\|_q\\).'
                },
                {
                    id: 'ch06-ex15',
                    type: 'proof',
                    question: 'Let \\(f \\ge 0\\) be measurable. Prove the "layer cake" formula: \\(\\int_X f \\, d\\mu = \\int_0^\\infty \\mu(\\{f > t\\}) \\, dt\\).',
                    hint: 'Write f(x) = integral from 0 to f(x) of 1 dt, substitute into the integral of f, and use Tonelli.',
                    solution: 'For \\(f \\ge 0\\), we have \\(f(x) = \\int_0^\\infty \\mathbf{1}_{\\{f(x) > t\\}} \\, dt\\). Therefore: \\(\\int_X f \\, d\\mu = \\int_X \\int_0^\\infty \\mathbf{1}_{\\{f(x) > t\\}} \\, dt \\, d\\mu(x)\\). By Tonelli\'s theorem (the integrand is non-negative and measurable on the product space \\(X \\times [0,\\infty)\\)): \\(= \\int_0^\\infty \\int_X \\mathbf{1}_{\\{f > t\\}} \\, d\\mu \\, dt = \\int_0^\\infty \\mu(\\{f > t\\}) \\, dt\\). This "layer cake" representation is fundamental; it connects the integral to the distribution function of \\(f\\).'
                }
            ]
        }
    ]
});
