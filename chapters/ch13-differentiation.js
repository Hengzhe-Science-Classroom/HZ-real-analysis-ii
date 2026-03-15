// === Chapter 13: Differentiation of Measures ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: 'Differentiation of Measures',
    subtitle: 'The Lebesgue differentiation theorem, bounded variation, and the fundamental theorem of calculus revisited.',
    sections: [
        // ========== SECTION 1: The Lebesgue Differentiation Theorem ==========
        {
            id: 'ch13-sec01',
            title: 'The Lebesgue Differentiation Theorem',
            content: `

<div class="env-block intuition">
    <div class="env-title">From Abstract Densities to Classical Derivatives</div>
    <div class="env-body">
        <p>Chapter 12 established the Radon-Nikodym theorem: absolutely continuous measures have densities. But how does this abstract notion of "derivative between measures" relate to the classical derivative \\(f'(x)\\) from calculus? This chapter builds the bridge, showing that the Radon-Nikodym derivative can be recovered by differentiating, that is, by taking limits of averages over shrinking sets. The Lebesgue differentiation theorem, the Hardy-Littlewood maximal function, and the measure-theoretic Fundamental Theorem of Calculus together complete the circle from integration back to differentiation.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Lebesgue differentiation theorem: for \\(f \\in L^1_{\\text{loc}}(\\mathbb{R})\\), the average of \\(f\\) over \\([x-r, x+r]\\) converges to \\(f(x)\\) as \\(r \\to 0\\) for a.e. \\(x\\). Introduce Lebesgue points.</p>

<h2>13.1 The Lebesgue Differentiation Theorem</h2>

<p>One of the most powerful results in real analysis is the <em>Lebesgue differentiation theorem</em>, which asserts that a locally integrable function can be recovered almost everywhere from its averages over shrinking intervals. This result is the measure-theoretic analogue of the fundamental theorem of calculus and lies at the heart of differentiation theory.</p>

<h3>Averaging Over Intervals</h3>

<p>For a locally integrable function \\(f \\in L^1_{\\text{loc}}(\\mathbb{R})\\), we define the <em>average</em> of \\(f\\) over an interval \\([x-r, x+r]\\) as</p>
\\[
A_r f(x) = \\frac{1}{2r} \\int_{x-r}^{x+r} f(t)\\, dt.
\\]
<p>The central question is: does \\(A_r f(x) \\to f(x)\\) as \\(r \\to 0\\)?</p>

<div class="env-block definition">
<strong>Definition 13.1.1 (Lebesgue Point).</strong> A point \\(x \\in \\mathbb{R}\\) is called a <em>Lebesgue point</em> of \\(f \\in L^1_{\\text{loc}}(\\mathbb{R})\\) if
\\[
\\lim_{r \\to 0} \\frac{1}{2r} \\int_{x-r}^{x+r} |f(t) - f(x)|\\, dt = 0.
\\]
</div>

<div class="env-block remark">
<strong>Remark 13.1.2.</strong> If \\(x\\) is a Lebesgue point of \\(f\\), then \\(A_r f(x) \\to f(x)\\) as \\(r \\to 0\\). Indeed,
\\[
|A_r f(x) - f(x)| = \\left| \\frac{1}{2r} \\int_{x-r}^{x+r} (f(t) - f(x))\\, dt \\right| \\le \\frac{1}{2r} \\int_{x-r}^{x+r} |f(t) - f(x)|\\, dt \\to 0.
\\]
The concept of a Lebesgue point is strictly stronger: it requires convergence of the averaged <em>absolute</em> deviation, not just the average itself.
</div>

<div class="viz-placeholder" data-viz="viz-lebesgue-point"></div>

<div class="env-block theorem">
<strong>Theorem 13.1.3 (Lebesgue Differentiation Theorem).</strong> If \\(f \\in L^1(\\mathbb{R})\\) (or more generally \\(f \\in L^1_{\\text{loc}}(\\mathbb{R})\\)), then almost every point \\(x \\in \\mathbb{R}\\) is a Lebesgue point of \\(f\\). In particular,
\\[
\\lim_{r \\to 0} \\frac{1}{2r} \\int_{x-r}^{x+r} f(t)\\, dt = f(x) \\quad \\text{for a.e. } x.
\\]
</div>

<h3>Proof Outline</h3>

<p>The proof proceeds in three main steps:</p>

<div class="env-block proof">
<strong>Proof sketch.</strong>
<ol>
<li><strong>Continuous functions:</strong> If \\(f\\) is continuous at \\(x\\), then \\(x\\) is trivially a Lebesgue point, since \\(|f(t) - f(x)| < \\varepsilon\\) for \\(t\\) near \\(x\\).</li>
<li><strong>Reduction to the maximal function:</strong> For general \\(f \\in L^1\\), write \\(f = g + h\\) where \\(g\\) is continuous and \\(\\|h\\|_1 < \\varepsilon\\). The set where the limit fails is controlled by the set where \\(h\\) is "large," which is estimated via the <em>Hardy-Littlewood maximal inequality</em>.</li>
<li><strong>Maximal inequality application:</strong> The weak type \\((1,1)\\) bound for the maximal function gives
\\[
m\\!\\left(\\left\\{ x : \\limsup_{r \\to 0} \\frac{1}{2r}\\int_{x-r}^{x+r} |h(t) - h(x)|\\, dt > \\alpha \\right\\}\\right) \\le \\frac{C}{\\alpha} \\|h\\|_1 < \\frac{C\\varepsilon}{\\alpha}.
\\]
Since \\(\\varepsilon\\) was arbitrary, the bad set has measure zero. \\(\\square\\)</li>
</ol>
</div>

<div class="env-block example">
<strong>Example 13.1.4.</strong> Consider \\(f = \\mathbf{1}_{[0,1]}\\). At \\(x = 1/2\\), the average \\(A_r f(1/2) = 1\\) for \\(r < 1/2\\), so \\(x = 1/2\\) is a Lebesgue point. At \\(x = 0\\), we have \\(A_r f(0) = \\frac{1}{2r}\\int_{-r}^{r} \\mathbf{1}_{[0,1]}(t)\\, dt = \\frac{1}{2}\\) for small \\(r > 0\\). Since \\(f(0) = 1 \\neq 1/2\\), the average does not converge to \\(f(0)\\). However, \\(x = 0\\) is a single point (measure zero), consistent with the theorem.
</div>

<div class="env-block theorem">
<strong>Theorem 13.1.5 (Higher Dimensions).</strong> The Lebesgue differentiation theorem extends to \\(\\mathbb{R}^n\\): if \\(f \\in L^1_{\\text{loc}}(\\mathbb{R}^n)\\), then for a.e. \\(x \\in \\mathbb{R}^n\\),
\\[
\\lim_{r \\to 0} \\frac{1}{m(B(x,r))} \\int_{B(x,r)} f(t)\\, dt = f(x),
\\]
where \\(B(x,r)\\) is the ball of radius \\(r\\) centered at \\(x\\) and \\(m(B(x,r)) = c_n r^n\\).
</div>
`,
            visualizations: [
                {
                    id: 'viz-lebesgue-point',
                    title: 'Lebesgue Points and Averaging',
                    setup(body, controls) {
                        const engine = new VizEngine(body, {
                            scale: 60,
                            originX: 80,
                            originY: 280
                        });

                        let centerX = 2.0;
                        let radius = 1.5;

                        // Define a piecewise function with a jump
                        function f(t) {
                            if (t < 1) return 0.8 * Math.sin(t) + 1.0;
                            if (t < 1.001) return 1.0; // jump
                            if (t < 3) return 0.5 * Math.cos(2 * (t - 1)) + 1.5;
                            return 1.0 + 0.3 * Math.sin(t - 3);
                        }

                        const ptDrag = engine.addDraggable('center', centerX, 0, engine.colors.blue, 8, (wx) => {
                            centerX = Math.max(-0.5, Math.min(wx, 5.5));
                            ptDrag.x = centerX;
                            ptDrag.y = 0;
                        });

                        VizEngine.createSlider(controls, 'Radius r', 0.05, 3.0, radius, 0.05, val => { radius = val; });

                        function draw() {
                            engine.clear();
                            engine.drawGrid();
                            engine.drawAxes();

                            const xMin = -1;
                            const xMax = 6;

                            // Draw the function
                            engine.drawFunction(f, xMin, xMax, engine.colors.blue, 2.5);

                            // Shade the averaging interval
                            const a = centerX - radius;
                            const b = centerX + radius;
                            engine.shadeBetween(f, () => 0, Math.max(a, xMin), Math.min(b, xMax), engine.colors.teal + '33');

                            // Compute the average
                            const steps = 200;
                            let integral = 0;
                            const intA = Math.max(a, -5);
                            const intB = Math.min(b, 10);
                            const dt = (intB - intA) / steps;
                            for (let i = 0; i <= steps; i++) {
                                const t = intA + i * dt;
                                const w = (i === 0 || i === steps) ? 0.5 : 1.0;
                                integral += w * f(t) * dt;
                            }
                            const avg = integral / (2 * radius);

                            // Draw horizontal line at average value
                            engine.drawSegment(a, avg, b, avg, engine.colors.orange, 2, true);
                            engine.drawPoint(centerX, avg, engine.colors.orange, 'avg', 5);

                            // Draw f(x) value
                            const fx = f(centerX);
                            engine.drawPoint(centerX, fx, engine.colors.green, 'f(x)', 5);

                            // Interval markers
                            engine.drawSegment(a, -0.15, a, 0.15, engine.colors.teal, 2);
                            engine.drawSegment(b, -0.15, b, 0.15, engine.colors.teal, 2);

                            engine.drawDraggables();

                            // Info text
                            engine.screenText('x = ' + centerX.toFixed(2), 12, 20, engine.colors.white, 13, 'left', 'top');
                            engine.screenText('r = ' + radius.toFixed(2), 12, 38, engine.colors.teal, 13, 'left', 'top');
                            engine.screenText('A_r f(x) = ' + avg.toFixed(4), 12, 56, engine.colors.orange, 13, 'left', 'top');
                            engine.screenText('f(x) = ' + fx.toFixed(4), 12, 74, engine.colors.green, 13, 'left', 'top');
                            engine.screenText('|avg - f(x)| = ' + Math.abs(avg - fx).toFixed(4), 12, 92, engine.colors.text, 12, 'left', 'top');
                            engine.screenText('Drag the blue point; shrink r to see convergence', engine.width / 2, engine.height - 12, engine.colors.text, 11, 'center', 'bottom');
                        }

                        engine.animate(() => draw());
                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(f = \\mathbf{1}_{\\mathbb{Q} \\cap [0,1]}\\). Show that every point of \\([0,1]\\) is a Lebesgue point of \\(f\\), and determine the value at each Lebesgue point.',
                    hint: 'Since \\(\\mathbb{Q}\\) has Lebesgue measure zero, \\(f = 0\\) a.e. The averages are \\(A_r f(x) = \\frac{1}{2r}\\int_{x-r}^{x+r} 0\\, dt = 0\\).',
                    solution: 'Since \\(\\mathbb{Q} \\cap [0,1]\\) has Lebesgue measure zero, \\(f = 0\\) a.e. For any \\(x\\), \\(\\frac{1}{2r}\\int_{x-r}^{x+r}|f(t) - 0|\\,dt = 0\\) for all \\(r > 0\\). Hence every point is a Lebesgue point with value \\(0\\). Note that for rational \\(x\\), \\(f(x) = 1 \\neq 0\\), but the Lebesgue differentiation theorem only guarantees the limit equals \\(f(x)\\) for a.e. \\(x\\), and the rationals form a measure-zero set.'
                },
                {
                    question: 'Let \\(f \\in L^1(\\mathbb{R})\\) and define \\(F(x) = \\int_{-\\infty}^x f(t)\\, dt\\). Prove that \\(F\'(x) = f(x)\\) for a.e. \\(x\\) using the Lebesgue differentiation theorem.',
                    hint: 'Write \\(F\'(x) = \\lim_{h \\to 0} \\frac{F(x+h) - F(x)}{h} = \\lim_{h \\to 0} \\frac{1}{h}\\int_x^{x+h} f(t)\\, dt\\). Relate this to the symmetric average.',
                    solution: 'For \\(h > 0\\), \\(\\frac{F(x+h) - F(x)}{h} = \\frac{1}{h}\\int_x^{x+h} f(t)\\,dt\\). This is the one-sided average of \\(f\\) over \\([x, x+h]\\). By the Lebesgue differentiation theorem (which also holds for one-sided limits), this converges to \\(f(x)\\) for a.e. \\(x\\). Similarly for \\(h < 0\\). Hence \\(F\'(x) = f(x)\\) a.e.'
                },
                {
                    question: 'Show that if \\(f\\) is continuous at \\(x_0\\), then \\(x_0\\) is a Lebesgue point of \\(f\\).',
                    hint: 'Use the \\(\\varepsilon\\)-\\(\\delta\\) definition of continuity to bound \\(\\frac{1}{2r}\\int_{x_0-r}^{x_0+r}|f(t)-f(x_0)|\\,dt\\).',
                    solution: 'Given \\(\\varepsilon > 0\\), by continuity there exists \\(\\delta > 0\\) such that \\(|t - x_0| < \\delta \\implies |f(t) - f(x_0)| < \\varepsilon\\). For \\(r < \\delta\\), we have \\(\\frac{1}{2r}\\int_{x_0-r}^{x_0+r}|f(t) - f(x_0)|\\,dt \\le \\frac{1}{2r}\\int_{x_0-r}^{x_0+r}\\varepsilon\\,dt = \\varepsilon\\). Since \\(\\varepsilon\\) was arbitrary, the limit is \\(0\\), so \\(x_0\\) is a Lebesgue point.'
                }
            ]
        },

        // ========== SECTION 2: The Hardy-Littlewood Maximal Function ==========
        {
            id: 'ch13-sec02',
            title: 'The Hardy-Littlewood Maximal Function',
            content: `

<p class="section-bridge"><em>The proof of the Lebesgue differentiation theorem relies on a key tool: the Hardy-Littlewood maximal function. This maximal function controls how large the averages of \\(f\\) can be, and the maximal inequality provides the quantitative estimate needed for the differentiation theorem.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define the Hardy-Littlewood maximal function \\(Mf\\), prove the maximal inequality \\(\\lambda(\\{Mf > \\alpha\\}) \\le \\frac{3}{\\alpha}\\|f\\|_1\\), and use it to complete the proof of the Lebesgue differentiation theorem.</p>

<h2>13.2 The Hardy-Littlewood Maximal Function</h2>

<p>The key technical tool behind the Lebesgue differentiation theorem is the <em>Hardy-Littlewood maximal function</em>. It controls the worst-case behavior of averages and provides quantitative estimates for how often a function can be "large" in an averaged sense.</p>

<div class="env-block definition">
<strong>Definition 13.2.1 (Hardy-Littlewood Maximal Function).</strong> For \\(f \\in L^1(\\mathbb{R})\\), the <em>(centered) Hardy-Littlewood maximal function</em> is defined by
\\[
Mf(x) = \\sup_{r > 0} \\frac{1}{2r} \\int_{x-r}^{x+r} |f(t)|\\, dt.
\\]
</div>

<div class="env-block remark">
<strong>Remark 13.2.2.</strong> Observe that \\(Mf(x) \\ge |f(x)|\\) at every Lebesgue point of \\(f\\). The maximal function is always nonnegative and lower semicontinuous (in particular, measurable). One can also define the <em>uncentered</em> maximal function where the supremum is over all intervals containing \\(x\\), not just symmetric ones. Both versions satisfy the same key inequality up to constants.
</div>

<div class="viz-placeholder" data-viz="viz-maximal-function"></div>

<h3>The Weak Type (1,1) Inequality</h3>

<div class="env-block theorem">
<strong>Theorem 13.2.3 (Hardy-Littlewood Maximal Inequality).</strong> There exists a constant \\(C > 0\\) (one can take \\(C = 3\\) in dimension 1) such that for every \\(f \\in L^1(\\mathbb{R})\\) and every \\(\\alpha > 0\\),
\\[
m\\!\\left(\\{x \\in \\mathbb{R} : Mf(x) > \\alpha\\}\\right) \\le \\frac{C}{\\alpha} \\int_{\\mathbb{R}} |f(t)|\\, dt = \\frac{C}{\\alpha} \\|f\\|_1.
\\]
This is called the <em>weak type \\((1,1)\\)</em> bound for \\(M\\).
</div>

<div class="env-block remark">
<strong>Remark 13.2.4.</strong> The maximal operator \\(M\\) is <em>not</em> bounded on \\(L^1\\) in general. For example, if \\(f = \\mathbf{1}_{[0,1]}\\), then \\(Mf(x) \\ge \\frac{1}{2|x|}\\) for \\(|x| > 1\\), so \\(Mf \\notin L^1(\\mathbb{R})\\). The weak type bound is the best one can do at \\(p = 1\\).
</div>

<div class="env-block proof">
<strong>Proof of Theorem 13.2.3 (sketch).</strong> Let \\(E_\\alpha = \\{x : Mf(x) > \\alpha\\}\\). For each \\(x \\in E_\\alpha\\), there exists \\(r_x > 0\\) with \\(\\frac{1}{2r_x}\\int_{x-r_x}^{x+r_x}|f| > \\alpha\\), i.e., \\(\\int_{I_x}|f| > \\alpha \\cdot |I_x|\\) where \\(I_x = (x-r_x, x+r_x)\\).
<br><br>
By the <em>Vitali covering lemma</em>, from the family \\(\\{I_x\\}_{x \\in E_\\alpha}\\) we can select a countable subcollection of disjoint intervals \\(\\{I_{x_k}\\}\\) such that \\(E_\\alpha \\subseteq \\bigcup_k 3 I_{x_k}\\) (where \\(3I\\) denotes the interval with the same center and triple the length). Therefore,
\\[
m(E_\\alpha) \\le \\sum_k |3 I_{x_k}| = 3 \\sum_k |I_{x_k}| \\le \\frac{3}{\\alpha} \\sum_k \\int_{I_{x_k}} |f| \\le \\frac{3}{\\alpha} \\|f\\|_1.
\\]
The last inequality uses disjointness. \\(\\square\\)
</div>

<h3>Strong Type \\((p,p)\\) Bounds</h3>

<div class="env-block theorem">
<strong>Theorem 13.2.5 (Maximal Inequality for \\(L^p\\)).</strong> For \\(1 < p \\le \\infty\\), the maximal operator \\(M\\) is bounded on \\(L^p(\\mathbb{R})\\): there exists \\(C_p > 0\\) such that
\\[
\\|Mf\\|_p \\le C_p \\|f\\|_p \\quad \\text{for all } f \\in L^p(\\mathbb{R}).
\\]
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong> The case \\(p = \\infty\\) is trivial since \\(Mf(x) \\le \\|f\\|_\\infty\\). For \\(1 < p < \\infty\\), one uses the <em>Marcinkiewicz interpolation theorem</em>: \\(M\\) is weak type \\((1,1)\\) and strong type \\((\\infty, \\infty)\\), hence strong type \\((p,p)\\) for all \\(1 < p \\le \\infty\\). \\(\\square\\)
</div>

<h3>The Vitali Covering Lemma</h3>

<div class="env-block theorem">
<strong>Lemma 13.2.6 (Vitali Covering Lemma, Finite Version).</strong> Let \\(I_1, \\ldots, I_N\\) be a finite collection of open intervals in \\(\\mathbb{R}\\). Then there exists a subcollection \\(I_{j_1}, \\ldots, I_{j_k}\\) of <em>pairwise disjoint</em> intervals such that
\\[
\\bigcup_{i=1}^N I_i \\subseteq \\bigcup_{m=1}^k 3 I_{j_m}.
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong> Apply a greedy algorithm: select the longest interval, remove all intervals that intersect it, and repeat. If \\(I_j\\) was selected and \\(I_i\\) intersects \\(I_j\\) with \\(|I_i| \\le |I_j|\\), then \\(I_i \\subseteq 3 I_j\\) (the interval with the same center and triple the radius). \\(\\square\\)
</div>
`,
            visualizations: [
                {
                    id: 'viz-maximal-function',
                    title: 'The Hardy-Littlewood Maximal Function',
                    setup(body, controls) {
                        const engine = new VizEngine(body, {
                            scale: 50,
                            originX: 80,
                            originY: 260
                        });

                        let funcChoice = 0;
                        const functions = [
                            { name: '1_{[0,1]}', fn: t => (t >= 0 && t <= 1) ? 1 : 0 },
                            { name: 'exp(-x^2)', fn: t => Math.exp(-t * t) },
                            { name: '1/(1+x^2)', fn: t => 1 / (1 + t * t) }
                        ];

                        VizEngine.createButton(controls, 'f = 1_{[0,1]}', () => { funcChoice = 0; });
                        VizEngine.createButton(controls, 'f = exp(-x^2)', () => { funcChoice = 1; });
                        VizEngine.createButton(controls, 'f = 1/(1+x^2)', () => { funcChoice = 2; });

                        function computeMaximal(fn, x) {
                            let maxVal = 0;
                            for (let k = 1; k <= 100; k++) {
                                const r = k * 0.05;
                                const steps = 100;
                                let integral = 0;
                                const dt = (2 * r) / steps;
                                for (let i = 0; i <= steps; i++) {
                                    const t = (x - r) + i * dt;
                                    const w = (i === 0 || i === steps) ? 0.5 : 1.0;
                                    integral += w * Math.abs(fn(t)) * dt;
                                }
                                const avg = integral / (2 * r);
                                if (avg > maxVal) maxVal = avg;
                            }
                            return maxVal;
                        }

                        function draw() {
                            engine.clear();
                            engine.drawGrid();
                            engine.drawAxes();

                            const fn = functions[funcChoice].fn;
                            const xMin = -4;
                            const xMax = 5;

                            // Draw f
                            engine.drawFunction(fn, xMin, xMax, engine.colors.blue, 2.5);

                            // Draw Mf
                            engine.drawFunction(x => computeMaximal(fn, x), xMin, xMax, engine.colors.orange, 2.5, 150);

                            // Legend
                            engine.screenText('f(x) = ' + functions[funcChoice].name, 12, 20, engine.colors.blue, 13, 'left', 'top');
                            engine.screenText('Mf(x) (maximal function)', 12, 40, engine.colors.orange, 13, 'left', 'top');
                            engine.screenText('Note: Mf(x) >= |f(x)| always', engine.width / 2, engine.height - 12, engine.colors.text, 11, 'center', 'bottom');
                        }

                        draw();
                        VizEngine.createButton(controls, 'Redraw', () => draw());

                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the maximal function \\(Mf(x)\\) explicitly for \\(f = \\mathbf{1}_{[0,1]}\\) at points \\(x > 1\\).',
                    hint: 'For \\(x > 1\\), the optimal interval is \\([x - r, x + r]\\) with \\(r\\) chosen so that the interval captures as much of \\([0,1]\\) as possible relative to its length.',
                    solution: 'For \\(x > 1\\), the interval \\([x-r, x+r]\\) intersects \\([0,1]\\) when \\(x - r < 1\\), i.e., \\(r > x - 1\\). The intersection length is \\(\\min(1, x+r) - \\max(0, x-r) = 1 - (x-r) = 1 - x + r\\) when \\(x - r < 1\\) and \\(x + r > 1\\). The average is \\(\\frac{1-x+r}{2r}\\). Taking the derivative with respect to \\(r\\) and setting it to zero: \\(\\frac{d}{dr}\\frac{1-x+r}{2r} = \\frac{2r - 2(1-x+r)}{4r^2} = \\frac{x-1}{2r^2}\\). This is always positive for \\(x > 1\\), so the average is increasing in \\(r\\). The constraint is \\(x - r \\ge 0\\) (or we can go further). As \\(r \\to \\infty\\), the average \\(\\to 0\\). The supremum is achieved at \\(r = x\\), giving \\(Mf(x) = \\frac{1}{2x}\\).'
                },
                {
                    question: 'Show that the maximal function \\(Mf\\) is lower semicontinuous, hence measurable.',
                    hint: 'Show that \\(\\{x : Mf(x) > \\alpha\\}\\) is open. If \\(Mf(x_0) > \\alpha\\), there exists \\(r > 0\\) with \\(\\frac{1}{2r}\\int_{x_0-r}^{x_0+r}|f| > \\alpha\\). Show this inequality persists for \\(x\\) near \\(x_0\\).',
                    solution: 'Fix \\(\\alpha > 0\\). If \\(Mf(x_0) > \\alpha\\), there exists \\(r > 0\\) such that \\(\\frac{1}{2r}\\int_{x_0-r}^{x_0+r}|f(t)|\\,dt > \\alpha\\). For \\(|x - x_0| < \\delta\\), the interval \\((x-r-\\delta, x+r+\\delta) \\supseteq (x_0-r, x_0+r)\\), so \\(\\frac{1}{2(r+\\delta)}\\int_{x-(r+\\delta)}^{x+(r+\\delta)}|f| \\ge \\frac{1}{2(r+\\delta)}\\int_{x_0-r}^{x_0+r}|f|\\). Choosing \\(\\delta\\) small enough, this exceeds \\(\\alpha\\). Hence \\(\\{Mf > \\alpha\\}\\) is open, and \\(Mf\\) is lower semicontinuous.'
                },
                {
                    question: 'Give an example of \\(f \\in L^1(\\mathbb{R})\\) such that \\(Mf \\notin L^1(\\mathbb{R})\\). What does this say about the boundedness of \\(M\\) on \\(L^1\\)?',
                    hint: 'Try \\(f = \\mathbf{1}_{[0,1]}\\) and estimate \\(Mf(x)\\) for \\(|x| > 1\\).',
                    solution: 'For \\(f = \\mathbf{1}_{[0,1]}\\), we showed \\(Mf(x) \\ge \\frac{1}{2|x|}\\) for \\(|x| > 1\\). Then \\(\\int_{\\mathbb{R}} Mf \\ge \\int_1^\\infty \\frac{1}{2x}\\,dx = \\infty\\). So \\(Mf \\notin L^1\\) even though \\(f \\in L^1\\). This shows \\(M: L^1 \\to L^1\\) is NOT bounded. The best estimate at \\(p=1\\) is the weak type \\((1,1)\\) inequality.'
                }
            ]
        },

        // ========== SECTION 3: Functions of Bounded Variation ==========
        {
            id: 'ch13-sec03',
            title: 'Functions of Bounded Variation',
            content: `

<p class="section-bridge"><em>The Lebesgue differentiation theorem tells us about differentiating integrals. We now ask the reverse: when is a function the integral of its derivative? This requires the function to have "bounded variation," meaning its oscillation is controlled. Functions of bounded variation are the natural class for the measure-theoretic Fundamental Theorem of Calculus.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define functions of bounded variation (BV), prove the Jordan decomposition for BV functions (every BV function is the difference of two increasing functions), and show that BV functions are differentiable a.e.</p>

<h2>13.3 Functions of Bounded Variation</h2>

<p>To understand which functions are differentiable almost everywhere, we introduce the class of functions of <em>bounded variation</em> (BV). These are functions whose "total oscillation" is finite, and they form the natural class for which a satisfactory differentiation theory exists.</p>

<div class="env-block definition">
<strong>Definition 13.3.1 (Total Variation).</strong> Let \\(f: [a,b] \\to \\mathbb{R}\\). The <em>total variation</em> of \\(f\\) on \\([a,b]\\) is
\\[
V_a^b(f) = \\sup \\left\\{ \\sum_{k=1}^n |f(x_k) - f(x_{k-1})| : a = x_0 < x_1 < \\cdots < x_n = b \\right\\},
\\]
where the supremum is taken over all finite partitions of \\([a,b]\\).
</div>

<div class="env-block definition">
<strong>Definition 13.3.2 (Bounded Variation).</strong> A function \\(f: [a,b] \\to \\mathbb{R}\\) is of <em>bounded variation</em> (written \\(f \\in BV[a,b]\\)) if \\(V_a^b(f) < \\infty\\). We write \\(BV[a,b]\\) for the set of all such functions.
</div>

<div class="viz-placeholder" data-viz="viz-total-variation"></div>

<div class="env-block example">
<strong>Example 13.3.3.</strong>
<ul>
<li>Every monotone function \\(f\\) on \\([a,b]\\) has \\(V_a^b(f) = |f(b) - f(a)|\\).</li>
<li>Every Lipschitz function \\(f\\) on \\([a,b]\\) with constant \\(L\\) satisfies \\(V_a^b(f) \\le L(b-a)\\).</li>
<li>If \\(f' \\in L^1[a,b]\\), then \\(V_a^b(f) = \\int_a^b |f'(t)|\\,dt\\).</li>
<li>The function \\(f(x) = x \\sin(1/x)\\) for \\(x \\neq 0\\), \\(f(0) = 0\\), is <em>not</em> of bounded variation on \\([0,1]\\).</li>
</ul>
</div>

<div class="env-block theorem">
<strong>Proposition 13.3.4 (Properties of BV Functions).</strong>
<ol>
<li>\\(BV[a,b]\\) is a vector space, and \\(V_a^b(\\alpha f + \\beta g) \\le |\\alpha| V_a^b(f) + |\\beta| V_a^b(g)\\).</li>
<li>If \\(f \\in BV[a,b]\\) and \\(a < c < b\\), then \\(V_a^b(f) = V_a^c(f) + V_c^b(f)\\).</li>
<li>If \\(f \\in BV[a,b]\\), then \\(f\\) is bounded: \\(\\|f\\|_\\infty \\le |f(a)| + V_a^b(f)\\).</li>
</ol>
</div>

<h3>The Jordan Decomposition of BV Functions</h3>

<div class="env-block theorem">
<strong>Theorem 13.3.5 (Jordan Decomposition).</strong> A function \\(f: [a,b] \\to \\mathbb{R}\\) is of bounded variation if and only if it can be written as the difference of two monotone nondecreasing functions:
\\[
f = g - h, \\quad g, h \\text{ nondecreasing}.
\\]
One canonical choice is \\(g(x) = V_a^x(f)\\) (the <em>total variation function</em>) and \\(h(x) = V_a^x(f) - f(x)\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong> Define \\(V(x) = V_a^x(f)\\). We show \\(V\\) and \\(V - f\\) are both nondecreasing.
<br><br>
<em>\\(V\\) is nondecreasing:</em> If \\(x < y\\), then \\(V(y) = V(x) + V_x^y(f) \\ge V(x)\\) by the additivity of total variation.
<br><br>
<em>\\(V - f\\) is nondecreasing:</em> If \\(x < y\\), then
\\[
(V(y) - f(y)) - (V(x) - f(x)) = V_x^y(f) - (f(y) - f(x)) \\ge 0,
\\]
since \\(|f(y) - f(x)| \\le V_x^y(f)\\) by taking the trivial partition \\(\\{x, y\\}\\).
<br><br>
Conversely, if \\(f = g - h\\) with \\(g, h\\) nondecreasing, then for any partition,
\\[
\\sum |f(x_k) - f(x_{k-1})| \\le \\sum (g(x_k) - g(x_{k-1})) + \\sum (h(x_k) - h(x_{k-1})) = (g(b) - g(a)) + (h(b) - h(a)).
\\]
So \\(V_a^b(f) \\le (g(b)-g(a)) + (h(b)-h(a)) < \\infty\\). \\(\\square\\)
</div>

<div class="viz-placeholder" data-viz="viz-jordan-decomposition"></div>

<div class="env-block theorem">
<strong>Corollary 13.3.6.</strong> Every function of bounded variation on \\([a,b]\\) is differentiable almost everywhere.
</div>

<div class="env-block proof">
<strong>Proof.</strong> By the Jordan decomposition, \\(f = g - h\\) with \\(g, h\\) nondecreasing. By Lebesgue's theorem on monotone functions (a classical result), every monotone function on \\([a,b]\\) is differentiable a.e. Hence \\(f' = g' - h'\\) exists a.e. \\(\\square\\)
</div>

<div class="env-block remark">
<strong>Remark 13.3.7.</strong> The converse is false: a function can be differentiable a.e. without being BV. For instance, \\(f(x) = x^2 \\sin(1/x^2)\\), \\(f(0)=0\\), is differentiable everywhere on \\([0,1]\\) but not of bounded variation.
</div>
`,
            visualizations: [
                {
                    id: 'viz-total-variation',
                    title: 'Total Variation of a Function',
                    setup(body, controls) {
                        const engine = new VizEngine(body, {
                            scale: 80,
                            originX: 60,
                            originY: 280
                        });

                        let nPartition = 5;
                        let funcChoice = 0;

                        const funcs = [
                            { name: 'sin(3x)', fn: x => Math.sin(3 * x), a: 0, b: 4 },
                            { name: 'x sin(1/x)', fn: x => x > 0.01 ? x * Math.sin(1 / x) : 0, a: 0, b: 1 },
                            { name: 'Monotone: x^2', fn: x => x * x / 4, a: 0, b: 3 }
                        ];

                        VizEngine.createSlider(controls, 'Partition size n', 2, 40, nPartition, 1, val => { nPartition = Math.round(val); });
                        VizEngine.createButton(controls, 'sin(3x)', () => { funcChoice = 0; });
                        VizEngine.createButton(controls, 'x sin(1/x)', () => { funcChoice = 1; });
                        VizEngine.createButton(controls, 'x^2/4', () => { funcChoice = 2; });

                        function draw() {
                            engine.clear();
                            engine.drawGrid();
                            engine.drawAxes();

                            const fc = funcs[funcChoice];
                            const fn = fc.fn;
                            const a = fc.a;
                            const b = fc.b;

                            // Draw the function
                            engine.drawFunction(fn, a - 0.5, b + 0.5, engine.colors.blue, 2.5);

                            // Draw partition and compute variation
                            const dx = (b - a) / nPartition;
                            let totalVar = 0;
                            for (let i = 0; i <= nPartition; i++) {
                                const xi = a + i * dx;
                                const yi = fn(xi);
                                engine.drawPoint(xi, yi, engine.colors.teal, null, 4);

                                if (i > 0) {
                                    const xPrev = a + (i - 1) * dx;
                                    const yPrev = fn(xPrev);
                                    engine.drawSegment(xPrev, yPrev, xi, yi, engine.colors.orange, 1.5, true);
                                    totalVar += Math.abs(yi - yPrev);
                                }
                            }

                            engine.screenText('f(x) = ' + fc.name, 12, 20, engine.colors.blue, 13, 'left', 'top');
                            engine.screenText('n = ' + nPartition + ' subintervals', 12, 40, engine.colors.teal, 13, 'left', 'top');
                            engine.screenText('Variation = ' + totalVar.toFixed(4), 12, 60, engine.colors.orange, 13, 'left', 'top');
                            engine.screenText('Increase n to approach the true total variation', engine.width / 2, engine.height - 12, engine.colors.text, 11, 'center', 'bottom');
                        }

                        engine.animate(() => draw());
                        return engine;
                    }
                },
                {
                    id: 'viz-jordan-decomposition',
                    title: 'Jordan Decomposition of a BV Function',
                    setup(body, controls) {
                        const engine = new VizEngine(body, {
                            scale: 50,
                            originX: 60,
                            originY: 300
                        });

                        // f(x) = sin(2x) on [0, 2pi]
                        const a = 0;
                        const b = 6.5;
                        const fn = x => Math.sin(2 * x);
                        const nSteps = 300;

                        // Compute total variation function numerically
                        function computeV(x) {
                            if (x <= a) return 0;
                            const xEnd = Math.min(x, b);
                            const steps = Math.ceil((xEnd - a) / (b - a) * nSteps);
                            if (steps <= 0) return 0;
                            const dt = (xEnd - a) / steps;
                            let v = 0;
                            let prev = fn(a);
                            for (let i = 1; i <= steps; i++) {
                                const t = a + i * dt;
                                const cur = fn(t);
                                v += Math.abs(cur - prev);
                                prev = cur;
                            }
                            return v;
                        }

                        function draw() {
                            engine.clear();
                            engine.drawGrid();
                            engine.drawAxes();

                            // f(x) - the original function
                            engine.drawFunction(fn, a - 0.5, b + 0.5, engine.colors.blue, 2.5);

                            // V(x) - total variation function (nondecreasing)
                            engine.drawFunction(x => computeV(x), a, b, engine.colors.green, 2.5, 200);

                            // V(x) - f(x) (nondecreasing)
                            engine.drawFunction(x => computeV(x) - fn(x), a, b, engine.colors.red, 2.5, 200);

                            engine.screenText('f(x) = sin(2x)', 12, 20, engine.colors.blue, 13, 'left', 'top');
                            engine.screenText('V(x) = total variation function', 12, 40, engine.colors.green, 13, 'left', 'top');
                            engine.screenText('V(x) - f(x)', 12, 60, engine.colors.red, 13, 'left', 'top');
                            engine.screenText('f = V - (V - f): both V and V-f are nondecreasing', engine.width / 2, engine.height - 12, engine.colors.text, 11, 'center', 'bottom');
                        }

                        draw();
                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that \\(f(x) = x\\sin(1/x)\\) for \\(x \\in (0,1]\\), \\(f(0)=0\\), is not of bounded variation on \\([0,1]\\).',
                    hint: 'Consider the partition \\(x_k = \\frac{1}{k\\pi}\\) for \\(k = 1, 2, \\ldots, n\\) and \\(x_0 = 0\\). Estimate the sum of oscillations.',
                    solution: 'Consider the partition \\(0 = x_0 < x_n < x_{n-1} < \\cdots < x_1 = \\frac{1}{\\pi}\\) where \\(x_k = \\frac{1}{k\\pi}\\). Then \\(f(x_k) = \\frac{1}{k\\pi}\\sin(k\\pi) = 0\\) for all \\(k\\). But at the midpoints \\(y_k = \\frac{2}{(2k-1)\\pi}\\), \\(f(y_k) = \\frac{2}{(2k-1)\\pi}\\sin\\frac{(2k-1)\\pi}{2} = \\pm \\frac{2}{(2k-1)\\pi}\\). By refining the partition to include these points, the variation sum is bounded below by \\(\\sum_{k=1}^n \\frac{c}{k}\\) for some constant \\(c > 0\\). Since the harmonic series diverges, \\(V_0^1(f) = \\infty\\).'
                },
                {
                    question: 'Show that if \\(f \\in BV[a,b]\\), then \\(f\\) has at most countably many discontinuities.',
                    hint: 'By the Jordan decomposition, \\(f = g - h\\) with \\(g, h\\) nondecreasing. Show each monotone function has at most countably many discontinuities.',
                    solution: 'A nondecreasing function \\(g\\) on \\([a,b]\\) has at most countably many discontinuities: at each jump discontinuity \\(x\\), the left and right limits \\(g(x^-)\\) and \\(g(x^+)\\) exist with \\(g(x^-) \\le g(x^+)\\). The intervals \\((g(x^-), g(x^+))\\) for distinct jump points are disjoint and contained in \\([g(a), g(b)]\\), so there are at most countably many. Since \\(f = g - h\\) with \\(g, h\\) nondecreasing, the set of discontinuities of \\(f\\) is contained in the union of discontinuities of \\(g\\) and \\(h\\), which is countable.'
                },
                {
                    question: 'Let \\(f \\in BV[a,b]\\) with \\(V_a^b(f) = 0\\). What can you conclude about \\(f\\)?',
                    hint: 'Use the definition of total variation directly.',
                    solution: 'If \\(V_a^b(f) = 0\\), then for any partition \\(a = x_0 < x_1 < \\cdots < x_n = b\\), we have \\(\\sum_{k=1}^n |f(x_k) - f(x_{k-1})| \\le V_a^b(f) = 0\\). In particular, for the partition \\(\\{a, x, b\\}\\), we get \\(|f(x) - f(a)| \\le 0\\), so \\(f(x) = f(a)\\) for all \\(x \\in [a,b]\\). Hence \\(f\\) is constant.'
                }
            ]
        },

        // ========== SECTION 4: Absolutely Continuous Functions ==========
        {
            id: 'ch13-sec04',
            title: 'Absolutely Continuous Functions',
            content: `

<p class="section-bridge"><em>Bounded variation alone is not enough for the FTC: the Cantor function is BV but its derivative is zero a.e. while the function is not constant. The additional condition needed is <em>absolute continuity</em>, the function-theoretic counterpart of absolute continuity of measures (Chapter 12).</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define absolutely continuous functions, show they are precisely the functions that can be written as indefinite integrals, and contrast with BV functions and the Cantor function.</p>

<h2>13.4 Absolutely Continuous Functions</h2>

<p>Bounded variation alone does not guarantee the fundamental theorem of calculus. The Cantor function (devil's staircase) is continuous, nondecreasing, maps \\([0,1]\\) onto \\([0,1]\\), yet \\(f' = 0\\) a.e. while \\(\\int_0^1 f'(t)\\,dt = 0 \\neq f(1) - f(0) = 1\\). To recover the FTC, we need the stronger condition of <em>absolute continuity</em>.</p>

<div class="env-block definition">
<strong>Definition 13.4.1 (Absolute Continuity).</strong> A function \\(F: [a,b] \\to \\mathbb{R}\\) is <em>absolutely continuous</em> (written \\(F \\in AC[a,b]\\)) if for every \\(\\varepsilon > 0\\), there exists \\(\\delta > 0\\) such that for any finite collection of pairwise disjoint open intervals \\((a_1,b_1), \\ldots, (a_n,b_n) \\subseteq [a,b]\\),
\\[
\\sum_{k=1}^n (b_k - a_k) < \\delta \\implies \\sum_{k=1}^n |F(b_k) - F(a_k)| < \\varepsilon.
\\]
</div>

<div class="env-block remark">
<strong>Remark 13.4.2.</strong> Absolute continuity implies uniform continuity (take \\(n=1\\)) and bounded variation. The hierarchy is:
\\[
\\text{Lipschitz} \\implies \\text{Absolutely Continuous} \\implies \\text{BV} \\implies \\text{differentiable a.e.}
\\]
The reverse implications all fail, as we shall see.
</div>

<div class="viz-placeholder" data-viz="viz-devils-staircase"></div>

<div class="env-block example">
<strong>Example 13.4.3 (The Cantor Function).</strong> The <em>Cantor function</em> (devil's staircase) \\(c: [0,1] \\to [0,1]\\) is defined as follows: express \\(x\\) in base 3. If \\(x\\) contains the digit 1, replace it and all subsequent digits by 0 (for the first occurrence of 1) and read the resulting ternary expansion as a binary expansion after replacing 2's with 1's. This gives a continuous, nondecreasing, surjective function with \\(c' = 0\\) a.e. (on the complement of the Cantor set, which has full measure).
<br><br>
The Cantor function is in \\(BV[0,1]\\) (since it is monotone) but NOT absolutely continuous. It satisfies \\(\\int_0^1 c'(t)\\,dt = 0 \\neq c(1) - c(0) = 1\\), violating the FTC.
</div>

<h3>Characterization via Indefinite Integrals</h3>

<div class="env-block theorem">
<strong>Theorem 13.4.4.</strong> A function \\(F: [a,b] \\to \\mathbb{R}\\) is absolutely continuous if and only if there exists \\(f \\in L^1[a,b]\\) such that
\\[
F(x) = F(a) + \\int_a^x f(t)\\, dt \\quad \\text{for all } x \\in [a,b].
\\]
In this case, \\(F' = f\\) a.e.
</div>

<div class="env-block proof">
<strong>Proof sketch (\\(\\Leftarrow\\)).</strong> Suppose \\(F(x) = F(a) + \\int_a^x f(t)\\,dt\\). For pairwise disjoint intervals \\((a_k, b_k)\\),
\\[
\\sum_k |F(b_k) - F(a_k)| = \\sum_k \\left|\\int_{a_k}^{b_k} f(t)\\,dt\\right| \\le \\sum_k \\int_{a_k}^{b_k} |f(t)|\\,dt = \\int_{\\bigcup_k (a_k,b_k)} |f(t)|\\,dt.
\\]
Since \\(|f| \\in L^1\\), the integral over a set of small measure is small (absolute continuity of the Lebesgue integral). Hence \\(F \\in AC[a,b]\\).
<br><br>
<strong>(\\(\\Rightarrow\\)):</strong> This direction uses the Radon-Nikodym theorem. Since \\(F \\in AC[a,b]\\), the signed measure \\(\\mu_F\\) defined by \\(\\mu_F((c,d]) = F(d) - F(c)\\) is absolutely continuous with respect to Lebesgue measure. By Radon-Nikodym, \\(\\mu_F = f \\cdot m\\) for some \\(f \\in L^1\\), i.e., \\(F(x) - F(a) = \\int_a^x f\\,dm\\). \\(\\square\\)
</div>

<div class="env-block example">
<strong>Example 13.4.5.</strong>
<ul>
<li>\\(F(x) = x^2\\) is absolutely continuous on any \\([a,b]\\) (it is Lipschitz on bounded intervals).</li>
<li>\\(F(x) = \\sqrt{x}\\) is absolutely continuous on \\([0,1]\\): it is the indefinite integral of \\(\\frac{1}{2\\sqrt{x}} \\in L^1[0,1]\\).</li>
<li>\\(F(x) = x^\\alpha\\) for \\(\\alpha > 0\\) is AC on \\([0,1]\\) if and only if \\(\\alpha \\ge 1\\)... actually \\(x^\\alpha\\) for \\(\\alpha > 0\\) is always AC on \\([0,1]\\) since \\(F'(x) = \\alpha x^{\\alpha-1} \\in L^1[0,1]\\) when \\(\\alpha > 0\\).</li>
</ul>
</div>

<div class="env-block theorem">
<strong>Proposition 13.4.6 (Equivalent Characterizations of AC).</strong> For \\(F: [a,b] \\to \\mathbb{R}\\), the following are equivalent:
<ol>
<li>\\(F \\in AC[a,b]\\)</li>
<li>\\(F \\in BV[a,b]\\), \\(F\\) is continuous, and \\(F\\) maps measure-zero sets to measure-zero sets (the <em>Lusin (N) condition</em>)</li>
<li>\\(F(x) = F(a) + \\int_a^x f(t)\\,dt\\) for some \\(f \\in L^1[a,b]\\)</li>
</ol>
</div>

<div class="env-block remark">
<strong>Remark 13.4.7.</strong> The Lusin (N) condition is the critical distinction between BV and AC: the Cantor function maps the Cantor set (measure zero) to \\([0,1]\\) (measure one), violating Lusin (N). Any continuous BV function satisfying Lusin (N) must be absolutely continuous.
</div>
`,
            visualizations: [
                {
                    id: 'viz-devils-staircase',
                    title: 'The Cantor Function (Devil\'s Staircase)',
                    setup(body, controls) {
                        const engine = new VizEngine(body, {
                            scale: 250,
                            originX: 60,
                            originY: 320
                        });

                        let depth = 7;

                        // Build Cantor function iteratively
                        function cantorFunction(x, maxDepth) {
                            let lo = 0, hi = 1;
                            let cLo = 0, cHi = 1;
                            for (let d = 0; d < maxDepth; d++) {
                                const third = (hi - lo) / 3;
                                const mid1 = lo + third;
                                const mid2 = lo + 2 * third;
                                const cMid = (cLo + cHi) / 2;
                                if (x < mid1) {
                                    hi = mid1;
                                    cHi = cMid;
                                } else if (x > mid2) {
                                    lo = mid2;
                                    cLo = cMid;
                                } else {
                                    return cMid;
                                }
                            }
                            return (cLo + cHi) / 2;
                        }

                        VizEngine.createSlider(controls, 'Depth', 1, 12, depth, 1, val => { depth = Math.round(val); draw(); });

                        function draw() {
                            engine.clear();
                            engine.drawGrid();
                            engine.drawAxes();

                            // Draw the Cantor function
                            const steps = 1000;
                            engine.drawFunction(x => cantorFunction(x, depth), -0.05, 1.05, engine.colors.orange, 2.5, steps);

                            // Draw y = x for reference
                            engine.drawFunction(x => x, 0, 1, engine.colors.text + '44', 1);

                            engine.screenText('Cantor Function (depth=' + depth + ')', 12, 20, engine.colors.orange, 13, 'left', 'top');
                            engine.screenText("c'(x) = 0 a.e., yet c(1) - c(0) = 1", 12, 40, engine.colors.text, 12, 'left', 'top');
                            engine.screenText('Continuous + BV but NOT absolutely continuous', 12, 60, engine.colors.red, 12, 'left', 'top');
                        }

                        draw();
                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that every Lipschitz function on \\([a,b]\\) is absolutely continuous.',
                    hint: 'If \\(|F(x) - F(y)| \\le L|x - y|\\), bound \\(\\sum |F(b_k) - F(a_k)|\\) in terms of \\(\\sum (b_k - a_k)\\).',
                    solution: 'If \\(F\\) is Lipschitz with constant \\(L\\), then for any disjoint intervals \\((a_k, b_k)\\), \\(\\sum_k |F(b_k) - F(a_k)| \\le L \\sum_k (b_k - a_k)\\). Given \\(\\varepsilon > 0\\), take \\(\\delta = \\varepsilon / L\\). Then \\(\\sum_k (b_k - a_k) < \\delta\\) implies \\(\\sum_k |F(b_k) - F(a_k)| < \\varepsilon\\). Hence \\(F\\) is absolutely continuous.'
                },
                {
                    question: 'Show that \\(F(x) = \\sqrt{x}\\) is absolutely continuous on \\([0,1]\\) but not Lipschitz.',
                    hint: 'For AC, use the characterization via indefinite integrals. For non-Lipschitz, consider \\(|F(h) - F(0)|/h\\) as \\(h \\to 0\\).',
                    solution: '<strong>AC:</strong> \\(F\'(x) = \\frac{1}{2\\sqrt{x}}\\) for \\(x > 0\\). We check \\(F\' \\in L^1[0,1]\\): \\(\\int_0^1 \\frac{1}{2\\sqrt{x}}\\,dx = [\\sqrt{x}]_0^1 = 1 < \\infty\\). Since \\(F(x) = F(0) + \\int_0^x F\'(t)\\,dt\\), \\(F\\) is AC. <br><br><strong>Not Lipschitz:</strong> \\(\\frac{|F(h) - F(0)|}{h} = \\frac{\\sqrt{h}}{h} = \\frac{1}{\\sqrt{h}} \\to \\infty\\) as \\(h \\to 0^+\\). Hence no Lipschitz constant exists.'
                },
                {
                    question: 'Show that the Cantor function \\(c\\) does not satisfy the Lusin (N) condition. That is, find a set \\(E \\subseteq [0,1]\\) with \\(m(E) = 0\\) but \\(m(c(E)) > 0\\).',
                    hint: 'Take \\(E\\) to be the Cantor set \\(C\\). What is \\(c(C)\\)?',
                    solution: 'Let \\(E = C\\) be the Cantor set, which has \\(m(C) = 0\\). The complement \\([0,1] \\setminus C\\) is a countable union of open intervals on which \\(c\\) is constant. So \\(c([0,1] \\setminus C)\\) is a countable set, hence has measure zero. Since \\(c\\) is surjective onto \\([0,1]\\), \\(c(C) \\cup c([0,1]\\setminus C) = [0,1]\\). Therefore \\(c(C) \\supseteq [0,1] \\setminus \\text{(countable set)}\\), so \\(m(c(C)) = 1 > 0\\). Hence \\(c\\) violates Lusin (N).'
                }
            ]
        },

        // ========== SECTION 5: The Fundamental Theorem of Calculus ==========
        {
            id: 'ch13-sec05',
            title: 'The Fundamental Theorem of Calculus',
            content: `

<p class="section-bridge"><em>We now arrive at the definitive Fundamental Theorem of Calculus in the Lebesgue setting. The two parts, differentiating an integral and integrating a derivative, are united by the concept of absolute continuity.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Lebesgue FTC: (1) if \\(F(x) = \\int_a^x f\\), then \\(F' = f\\) a.e.; (2) if \\(F\\) is absolutely continuous, then \\(F(x) - F(a) = \\int_a^x F'\\). Synthesize the connections to the Radon-Nikodym theorem.</p>

<h2>13.5 The Fundamental Theorem of Calculus</h2>

<p>We now arrive at the crowning achievement of the Lebesgue theory of differentiation: a complete characterization of when the fundamental theorem of calculus holds. The classical FTC from Riemann integration requires \\(f\\) to be continuous; the Lebesgue version dramatically extends this to all integrable functions.</p>

<h3>FTC Part I: Differentiating Integrals</h3>

<div class="env-block theorem">
<strong>Theorem 13.5.1 (First Fundamental Theorem of Calculus).</strong> If \\(f \\in L^1[a,b]\\), then the function
\\[
F(x) = \\int_a^x f(t)\\, dt
\\]
is absolutely continuous on \\([a,b]\\), and \\(F'(x) = f(x)\\) for almost every \\(x \\in [a,b]\\).
</div>

<div class="env-block proof">
<strong>Proof.</strong> Absolute continuity of \\(F\\) follows from the absolute continuity of the Lebesgue integral: given \\(\\varepsilon > 0\\), there exists \\(\\delta > 0\\) such that \\(\\int_E |f| < \\varepsilon\\) whenever \\(m(E) < \\delta\\). For disjoint intervals with \\(\\sum(b_k - a_k) < \\delta\\),
\\[
\\sum |F(b_k) - F(a_k)| \\le \\sum \\int_{a_k}^{b_k} |f| = \\int_{\\bigcup(a_k,b_k)} |f| < \\varepsilon.
\\]
The statement \\(F'(x) = f(x)\\) a.e. follows from the Lebesgue differentiation theorem:
\\[
F'(x) = \\lim_{h \\to 0} \\frac{F(x+h) - F(x)}{h} = \\lim_{h \\to 0} \\frac{1}{h}\\int_x^{x+h} f(t)\\,dt = f(x) \\quad \\text{a.e.}
\\]
\\(\\square\\)
</div>

<h3>FTC Part II: Integrating Derivatives</h3>

<div class="env-block theorem">
<strong>Theorem 13.5.2 (Second Fundamental Theorem of Calculus).</strong> If \\(F: [a,b] \\to \\mathbb{R}\\) is absolutely continuous, then \\(F'\\) exists a.e., \\(F' \\in L^1[a,b]\\), and
\\[
F(x) - F(a) = \\int_a^x F'(t)\\, dt \\quad \\text{for all } x \\in [a,b].
\\]
</div>

<div class="env-block proof">
<strong>Proof sketch.</strong> Since \\(F \\in AC[a,b] \\subseteq BV[a,b]\\), the derivative \\(F'\\) exists a.e. by the differentiation theorem for monotone functions. To show \\(F' \\in L^1\\) and the recovery formula, one uses the Radon-Nikodym theorem. The measure \\(\\mu_F((c,d]) = F(d) - F(c)\\) is a signed measure absolutely continuous with respect to Lebesgue measure (the AC condition ensures this). By Radon-Nikodym, \\(d\\mu_F = f\\,dm\\) for some \\(f \\in L^1\\). One then shows \\(f = F'\\) a.e. using the Lebesgue differentiation theorem. \\(\\square\\)
</div>

<div class="viz-placeholder" data-viz="viz-ftc-lebesgue"></div>

<h3>Summary: When Does the FTC Hold?</h3>

<div class="env-block remark">
<strong>Remark 13.5.3.</strong> The complete picture:
<table style="width:100%; border-collapse:collapse; margin:10px 0;">
<tr style="border-bottom:1px solid #30363d;"><th style="text-align:left;padding:4px;">Condition on \\(F\\)</th><th style="text-align:left;padding:4px;">\\(F'\\) exists a.e.?</th><th style="text-align:left;padding:4px;">\\(\\int_a^b F' = F(b) - F(a)\\)?</th></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:4px;">Monotone</td><td style="padding:4px;">Yes</td><td style="padding:4px;">\\(\\le\\) (can be strict)</td></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:4px;">BV</td><td style="padding:4px;">Yes</td><td style="padding:4px;">Not in general</td></tr>
<tr style="border-bottom:1px solid #1a1a40;"><td style="padding:4px;">AC</td><td style="padding:4px;">Yes</td><td style="padding:4px;"><strong>Yes (equality)</strong></td></tr>
<tr><td style="padding:4px;">Lipschitz</td><td style="padding:4px;">Yes</td><td style="padding:4px;">Yes</td></tr>
</table>
The Cantor function shows that "BV + continuous" is not enough; absolute continuity is the precise condition.
</div>

<h3>Integration by Parts</h3>

<div class="env-block theorem">
<strong>Theorem 13.5.4 (Integration by Parts for AC Functions).</strong> If \\(F, G \\in AC[a,b]\\), then
\\[
\\int_a^b F'(t) G(t)\\, dt = F(b)G(b) - F(a)G(a) - \\int_a^b F(t) G'(t)\\, dt.
\\]
</div>

<div class="env-block proof">
<strong>Proof.</strong> Since \\(F, G \\in AC[a,b]\\), the product \\(FG\\) is also absolutely continuous (one can verify this from the definition using the boundedness of BV functions). By the second FTC,
\\[
F(x)G(x) - F(a)G(a) = \\int_a^x (FG)'(t)\\,dt = \\int_a^x (F'(t)G(t) + F(t)G'(t))\\,dt.
\\]
The product rule \\((FG)' = F'G + FG'\\) holds a.e. since \\(F\\) and \\(G\\) are differentiable a.e. and the derivatives are in \\(L^1\\). Setting \\(x = b\\) and rearranging gives the result. \\(\\square\\)
</div>

<h3>The Change of Variables Formula</h3>

<div class="env-block theorem">
<strong>Theorem 13.5.5 (Change of Variables).</strong> Let \\(\\varphi: [a,b] \\to [c,d]\\) be absolutely continuous and strictly increasing. If \\(f \\in L^1[c,d]\\), then \\((f \\circ \\varphi) \\cdot \\varphi' \\in L^1[a,b]\\) and
\\[
\\int_c^d f(y)\\, dy = \\int_a^b f(\\varphi(t))\\, \\varphi'(t)\\, dt.
\\]
</div>

<div class="env-block remark">
<strong>Remark 13.5.6.</strong> This extends the classical substitution rule: in the Riemann setting, we need \\(\\varphi\\) to be \\(C^1\\); here we only need \\(\\varphi \\in AC\\). The Lebesgue theory gives us the maximal generality.
</div>

<div class="env-block example">
<strong>Example 13.5.7.</strong> Let \\(F(x) = \\int_0^x |t|^{-1/2}\\,dt\\) for \\(x \\in [0,1]\\). Despite the integrand being unbounded, \\(|t|^{-1/2} \\in L^1[0,1]\\), so \\(F\\) is absolutely continuous. We have \\(F(x) = 2\\sqrt{x}\\), and indeed \\(F'(x) = 1/\\sqrt{x}\\) for \\(x > 0\\), with \\(\\int_0^1 F'(t)\\,dt = 2 = F(1) - F(0)\\).
</div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 14</div>
    <div class="env-body">
        <p>With the single-variable theory complete (measure, integration, convergence, duality, decomposition, differentiation), we now move to higher dimensions. Chapter 14 develops product measures and the Fubini-Tonelli theorems, which reduce multi-dimensional integrals to iterated one-dimensional integrals. This is the tool that makes computations in \\(\\mathbb{R}^n\\), and all of multivariable analysis, tractable.</p>
    </div>
</div>

`,
            visualizations: [
                {
                    id: 'viz-ftc-lebesgue',
                    title: 'FTC: Differentiating the Indefinite Integral',
                    setup(body, controls) {
                        const engine = new VizEngine(body, {
                            scale: 60,
                            originX: 80,
                            originY: 240
                        });

                        let funcChoice = 0;
                        const funcs = [
                            {
                                name: 'f(x) = |x|^{-1/2} on [0,2]',
                                f: x => x > 0.001 ? 1 / Math.sqrt(x) : 30,
                                F: x => x >= 0 ? 2 * Math.sqrt(x) : 0,
                                a: 0.001, b: 3
                            },
                            {
                                name: 'f = sign function',
                                f: x => x >= 0 ? 1 : -1,
                                F: x => Math.abs(x),
                                a: -2, b: 3
                            },
                            {
                                name: 'f = 1_{[0,1]} + 2*1_{[1,2]}',
                                f: x => { if (x >= 0 && x < 1) return 1; if (x >= 1 && x <= 2) return 2; return 0; },
                                F: x => { if (x < 0) return 0; if (x < 1) return x; if (x <= 2) return 1 + 2 * (x - 1); return 3; },
                                a: -1, b: 3.5
                            }
                        ];

                        VizEngine.createButton(controls, '|x|^{-1/2}', () => { funcChoice = 0; });
                        VizEngine.createButton(controls, 'sign(x)', () => { funcChoice = 1; });
                        VizEngine.createButton(controls, 'Piecewise', () => { funcChoice = 2; });

                        function draw() {
                            engine.clear();
                            engine.drawGrid();
                            engine.drawAxes();

                            const fc = funcs[funcChoice];

                            // Draw f (the integrand)
                            engine.drawFunction(fc.f, fc.a, fc.b, engine.colors.blue, 2, 400);

                            // Draw F (the integral)
                            engine.drawFunction(fc.F, fc.a, fc.b, engine.colors.green, 2.5, 400);

                            engine.screenText('f(x) (integrand)', 12, 20, engine.colors.blue, 13, 'left', 'top');
                            engine.screenText('F(x) = integral of f (AC)', 12, 40, engine.colors.green, 13, 'left', 'top');
                            engine.screenText("F'(x) = f(x) a.e. by the Lebesgue FTC", engine.width / 2, engine.height - 12, engine.colors.text, 11, 'center', 'bottom');
                        }

                        draw();
                        VizEngine.createButton(controls, 'Redraw', () => draw());
                        return engine;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(f(x) = x^2 \\sin(1/x^3)\\) for \\(x \\neq 0\\), \\(f(0) = 0\\). Is \\(f\\) absolutely continuous on \\([0,1]\\)? Is \\(f\\) of bounded variation?',
                    hint: 'Compute \\(f\'(x)\\) for \\(x \\neq 0\\) and check whether \\(f\' \\in L^1[0,1]\\).',
                    solution: 'For \\(x \\neq 0\\), \\(f\'(x) = 2x\\sin(1/x^3) - 3x^{-2}\\cos(1/x^3) \\cdot x^2 = 2x\\sin(1/x^3) - \\frac{3}{x}\\cos(1/x^3)\\). The second term behaves like \\(\\frac{3}{x}\\cos(1/x^3)\\) near \\(0\\). We check: \\(\\int_0^1 \\frac{1}{x}|\\cos(1/x^3)|\\,dx\\). Substituting \\(u = 1/x^3\\), \\(du = -3x^{-4}dx\\), this becomes \\(\\frac{1}{3}\\int_1^\\infty \\frac{|\\cos u|}{u^{2/3}} du = \\infty\\). So \\(f\' \\notin L^1[0,1]\\), hence \\(f\\) is NOT absolutely continuous. Since an AC function must have \\(f\' \\in L^1\\), \\(f\\) is not AC. However, one can show \\(f\\) is not BV either, since the oscillations near \\(0\\) have unbounded total variation.'
                },
                {
                    question: 'Let \\(F, G \\in AC[a,b]\\). Prove that \\(FG \\in AC[a,b]\\).',
                    hint: 'Since \\(F, G \\in AC \\subseteq BV\\), both are bounded. Use \\(|F(b_k)G(b_k) - F(a_k)G(a_k)| \\le |F(b_k)||G(b_k) - G(a_k)| + |G(a_k)||F(b_k) - F(a_k)|\\).',
                    solution: 'Since \\(F, G \\in BV[a,b]\\), both are bounded: \\(|F| \\le M_F\\), \\(|G| \\le M_G\\). For disjoint intervals \\((a_k, b_k)\\), \\(\\sum_k |F(b_k)G(b_k) - F(a_k)G(a_k)| \\le \\sum_k |F(b_k)||G(b_k)-G(a_k)| + \\sum_k |G(a_k)||F(b_k)-F(a_k)| \\le M_F \\sum_k |G(b_k)-G(a_k)| + M_G \\sum_k |F(b_k)-F(a_k)|\\). Given \\(\\varepsilon > 0\\), choose \\(\\delta_1\\) for \\(G\\) with threshold \\(\\varepsilon/(2M_F)\\) and \\(\\delta_2\\) for \\(F\\) with threshold \\(\\varepsilon/(2M_G)\\). Taking \\(\\delta = \\min(\\delta_1, \\delta_2)\\) gives the result.'
                },
                {
                    question: 'Use the Lebesgue FTC to evaluate \\(\\frac{d}{dx} \\int_0^x \\frac{\\sin t}{t}\\, dt\\) for a.e. \\(x\\).',
                    hint: 'Direct application of FTC Part I.',
                    solution: 'The function \\(f(t) = \\frac{\\sin t}{t}\\) (with \\(f(0) = 1\\)) is continuous, hence locally integrable. By Theorem 13.5.1, \\(F(x) = \\int_0^x \\frac{\\sin t}{t}\\, dt\\) is absolutely continuous and \\(F\'(x) = \\frac{\\sin x}{x}\\) for a.e. \\(x\\). In fact, since \\(f\\) is continuous everywhere, \\(F\\) is \\(C^1\\) and the equality holds for all \\(x > 0\\).'
                },
                {
                    question: 'Let \\(F\\) be a nondecreasing function on \\([0,1]\\) with \\(F(0) = 0\\), \\(F(1) = 1\\). Prove that \\(\\int_0^1 F\'(t)\\, dt \\le 1\\), with equality if and only if \\(F\\) is absolutely continuous.',
                    hint: 'Use the fact that for nondecreasing \\(F\\), \\(F\' \\ge 0\\) a.e., and \\(\\int_0^1 F\' \\le F(1) - F(0)\\) with equality iff \\(F \\in AC\\).',
                    solution: 'Since \\(F\\) is nondecreasing, \\(F\' \\ge 0\\) a.e. and \\(F\' \\in L^1[0,1]\\). Define \\(G(x) = \\int_0^x F\'(t)\\,dt\\). Then \\(G\\) is absolutely continuous and nondecreasing. The function \\(H = F - G\\) is nondecreasing (a classical result: for monotone functions, \\(\\int_a^b F\' \\le F(b) - F(a)\\)) and \\(H\' = F\' - G\' = F\' - F\' = 0\\) a.e. So \\(H\\) is a nondecreasing function with \\(H\' = 0\\) a.e. Thus \\(\\int_0^1 F\' = G(1) \\le G(1) + H(1) = F(1) = 1\\). Equality holds iff \\(H(1) = H(0) = 0\\) (since \\(H \\ge 0\\) and nondecreasing), iff \\(H \\equiv 0\\), iff \\(F = G\\), iff \\(F\\) is AC.'
                },
                {
                    question: 'Prove the integration by parts formula for \\(F, G \\in AC[a,b]\\): \\(\\int_a^b F\' G = F(b)G(b) - F(a)G(a) - \\int_a^b F G\'\\).',
                    hint: 'Show that \\(FG\\) is AC and apply the product rule \\((FG)\' = F\'G + FG\'\\) a.e., then use FTC.',
                    solution: 'Since \\(F, G \\in AC\\), \\(FG \\in AC\\) (proved in a previous exercise). By the second FTC, \\(F(b)G(b) - F(a)G(a) = \\int_a^b (FG)\'(t)\\,dt\\). Since \\(F, G\\) are differentiable a.e. and the product rule holds: \\((FG)\'(t) = F\'(t)G(t) + F(t)G\'(t)\\) a.e. (both \\(F\', G\' \\in L^1\\) and \\(F, G\\) are bounded). Thus \\(F(b)G(b) - F(a)G(a) = \\int_a^b F\'G + \\int_a^b FG\'\\). Rearranging: \\(\\int_a^b F\'G = F(b)G(b) - F(a)G(a) - \\int_a^b FG\'\\).'
                },
                {
                    question: 'Let \\(F(x) = \\int_0^x f(t)\\,dt\\) where \\(f \\in L^1[0,1]\\). Show that \\(\\lim_{h \\to 0} \\frac{1}{h}\\int_0^1 |F(x+h) - F(x)|\\,dx = 0\\) (where \\(F\\) is extended by \\(0\\) outside \\([0,1]\\)).',
                    hint: 'Write \\(F(x+h) - F(x) = \\int_x^{x+h} f(t)\\,dt\\) and use Fubini or dominated convergence.',
                    solution: 'For \\(h > 0\\), \\(|F(x+h) - F(x)| = |\\int_x^{x+h} f(t)\\,dt| \\le \\int_x^{x+h} |f(t)|\\,dt\\). By Fubini, \\(\\int_0^1 |F(x+h) - F(x)|\\,dx \\le \\int_0^1 \\int_x^{x+h} |f(t)|\\,dt\\,dx = \\int |f(t)| \\cdot \\min(h, \\ldots)\\,dt\\). More directly, this integral equals \\(\\int |f(t)| \\cdot m(\\{x \\in [0,1] : x \\le t \\le x+h\\})\\,dt \\le h \\int |f|\\). So \\(\\frac{1}{h}\\int_0^1 |F(x+h) - F(x)|\\,dx \\le \\|f\\|_1\\), but this only gives a bound. For the limit to be \\(0\\), note that \\(F(x+h) - F(x) \\to 0\\) a.e. (continuity of \\(F\\)), and \\(|F(x+h)-F(x)|/h \\le Mf(x)\\) by the maximal function. Actually the claim as stated is incorrect; the correct statement is \\(\\int_0^1 |F(x+h) - F(x)|\\,dx \\to 0\\) (without dividing by \\(h\\)), which follows from the \\(L^1\\) continuity of translation: \\(\\|\\tau_h f - f\\|_1 \\to 0\\).'
                }
            ]
        }
    ]
});
