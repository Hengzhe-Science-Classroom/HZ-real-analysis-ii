window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'Dual Spaces & Riesz Representation',
    subtitle: 'Characterizing bounded linear functionals on Lp: duality and the Riesz representation theorem.',
    sections: [
        {
            id: 'ch10-sec01',
            title: 'Bounded Linear Functionals',
            content: `

<div class="env-block intuition">
    <div class="env-title">From Functions to Functionals</div>
    <div class="env-body">
        <p>Chapter 9 revealed the geometric power of the \\(L^2\\) inner product. Now we ask a more general question: for any \\(L^p\\) space, what are all the bounded linear functionals? Characterizing the <em>dual space</em> of \\(L^p\\) is one of the central results of functional analysis. The answer, that \\((L^p)^* \\cong L^q\\) for conjugate exponents \\(p\\) and \\(q\\), unifies H&ouml;lder's inequality, the Riesz representation theorem, and the theory of weak convergence into a single framework.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define bounded linear functionals and the operator norm, compute the dual norm, and see the first examples of dual pairings between \\(L^p\\) and \\(L^q\\).</p>

                <h2>Bounded Linear Functionals</h2>

                <p>Throughout this chapter, \\((X, \\mathcal{M}, \\mu)\\) denotes a \\(\\sigma\\)-finite measure space. We study the continuous linear functionals on \\(L^p\\) spaces, which leads naturally to the concept of the dual space.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.1 (Linear Functional)</div>
                    <div class="env-body">
                        <p>Let \\(V\\) be a normed vector space over \\(\\mathbb{R}\\) (or \\(\\mathbb{C}\\)). A <strong>linear functional</strong> on \\(V\\) is a linear map \\(\\Lambda: V \\to \\mathbb{R}\\) (or \\(\\mathbb{C}\\)).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.2 (Bounded Linear Functional)</div>
                    <div class="env-body">
                        <p>A linear functional \\(\\Lambda: V \\to \\mathbb{R}\\) is <strong>bounded</strong> if there exists a constant \\(C \\geq 0\\) such that</p>
                        \\[|\\Lambda(f)| \\leq C \\|f\\| \\quad \\text{for all } f \\in V.\\]
                        <p>The <strong>operator norm</strong> of \\(\\Lambda\\) is defined as</p>
                        \\[\\|\\Lambda\\| = \\sup_{\\|f\\| \\leq 1} |\\Lambda(f)| = \\sup_{f \\neq 0} \\frac{|\\Lambda(f)|}{\\|f\\|}.\\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.3 (Continuity = Boundedness)</div>
                    <div class="env-body">
                        <p>For a linear functional \\(\\Lambda: V \\to \\mathbb{R}\\) on a normed space \\(V\\), the following are equivalent:</p>
                        <ol>
                            <li>\\(\\Lambda\\) is continuous.</li>
                            <li>\\(\\Lambda\\) is continuous at \\(0\\).</li>
                            <li>\\(\\Lambda\\) is bounded.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>(1) \\(\\Rightarrow\\) (2) is trivial. For (2) \\(\\Rightarrow\\) (3): If \\(\\Lambda\\) is continuous at \\(0\\), there exists \\(\\delta > 0\\) such that \\(\\|f\\| < \\delta \\Rightarrow |\\Lambda(f)| < 1\\). For any \\(f \\neq 0\\), let \\(g = \\delta f / (2\\|f\\|)\\). Then \\(\\|g\\| = \\delta / 2 < \\delta\\), so \\(|\\Lambda(g)| < 1\\), giving \\(|\\Lambda(f)| < 2\\|f\\| / \\delta\\). For (3) \\(\\Rightarrow\\) (1): \\(|\\Lambda(f) - \\Lambda(g)| = |\\Lambda(f-g)| \\leq \\|\\Lambda\\| \\cdot \\|f-g\\|\\), which shows Lipschitz (hence uniform) continuity.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.4 (Integration Functional on \\(L^p\\))</div>
                    <div class="env-body">
                        <p>Fix \\(g \\in L^q(\\mu)\\) where \\(1/p + 1/q = 1\\). Define \\(\\Lambda_g: L^p(\\mu) \\to \\mathbb{R}\\) by</p>
                        \\[\\Lambda_g(f) = \\int_X fg \\, d\\mu.\\]
                        <p>By Holder's inequality, \\(|\\Lambda_g(f)| \\leq \\|f\\|_p \\|g\\|_q\\), so \\(\\Lambda_g\\) is bounded with \\(\\|\\Lambda_g\\| \\leq \\|g\\|_q\\). In fact, equality holds: \\(\\|\\Lambda_g\\| = \\|g\\|_q\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (\\(\\|\\Lambda_g\\| = \\|g\\|_q\\))</div>
                    <div class="env-body">
                        <p>We already have \\(\\|\\Lambda_g\\| \\leq \\|g\\|_q\\). For the reverse, assume \\(g \\neq 0\\) and define</p>
                        \\[f(x) = |g(x)|^{q-1} \\operatorname{sgn}(g(x)).\\]
                        <p>Then \\(|f|^p = |g|^{p(q-1)} = |g|^q\\) (since \\(p(q-1) = q\\)), so \\(\\|f\\|_p = \\|g\\|_q^{q/p}\\). Also \\(\\int fg \\, d\\mu = \\int |g|^q \\, d\\mu = \\|g\\|_q^q\\). Therefore \\(|\\Lambda_g(f)| / \\|f\\|_p = \\|g\\|_q^q / \\|g\\|_q^{q/p} = \\|g\\|_q\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="dual-pairing-viz"></div>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.5 (Dual Space)</div>
                    <div class="env-body">
                        <p>The <strong>dual space</strong> \\(V^*\\) (or \\(V'\\)) of a normed space \\(V\\) is the vector space of all bounded linear functionals on \\(V\\), equipped with the operator norm:</p>
                        \\[V^* = \\{\\Lambda: V \\to \\mathbb{R} \\mid \\Lambda \\text{ is bounded and linear}\\}.\\]
                        <p>\\(V^*\\) is always a Banach space, even if \\(V\\) is not complete.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Dual Space is Always Complete)</div>
                    <div class="env-body">
                        <p>If \\(\\{\\Lambda_n\\}\\) is Cauchy in \\(V^*\\), then for each \\(f \\in V\\), \\(\\{\\Lambda_n(f)\\}\\) is Cauchy in \\(\\mathbb{R}\\), hence convergent. Define \\(\\Lambda(f) = \\lim_n \\Lambda_n(f)\\). One checks that \\(\\Lambda\\) is linear, bounded, and \\(\\|\\Lambda_n - \\Lambda\\| \\to 0\\). This holds regardless of completeness of \\(V\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.6 (An Unbounded Linear Functional)</div>
                    <div class="env-body">
                        <p>On the space \\(C([0,1])\\) with the \\(L^1\\) norm, define \\(\\Lambda(f) = f(0)\\). This is linear but <strong>not</strong> bounded: take \\(f_n\\) with \\(f_n(0) = n\\) and \\(\\|f_n\\|_1 = 1\\). Then \\(|\\Lambda(f_n)| / \\|f_n\\|_1 = n \\to \\infty\\).</p>
                        <p>Unbounded linear functionals exist on any infinite-dimensional space (by Zorn's lemma / Hamel basis argument), but they are inherently non-constructive and pathological.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'dual-pairing-viz',
                    title: 'Dual Pairing on Lp',
                    description: 'Visualize how a function g in Lq defines a linear functional on Lp through integration',
                    setup: function(body, controls) {
                        const viz = new VizEngine(body, {
                            width: 560, height: 380,
                            scale: 50, originX: 60, originY: 300
                        });

                        let pVal = 2;

                        function gFunc(x) {
                            return Math.cos(2 * Math.PI * x);
                        }

                        function fFunc(x, p) {
                            return Math.pow(Math.abs(Math.sin(Math.PI * x)), 2 / p) * 1.5;
                        }

                        function draw() {
                            viz.clear();
                            const ctx = viz.ctx;
                            const q = pVal / (pVal - 1);

                            // Draw axes manually
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(60, 300);
                            ctx.lineTo(540, 300);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(60, 300);
                            ctx.lineTo(60, 20);
                            ctx.stroke();

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (let i = 0; i <= 9; i++) {
                                const xVal = i / 9;
                                const sx = 60 + i * 50;
                                if (i % 3 === 0) {
                                    ctx.fillText(xVal.toFixed(1), sx, 305);
                                }
                            }

                            // Draw f in Lp
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (let i = 0; i <= 200; i++) {
                                const t = i / 200;
                                const y = fFunc(t, pVal);
                                const sx = 60 + t * 480;
                                const sy = 300 - y * 80;
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Draw g in Lq
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (let i = 0; i <= 200; i++) {
                                const t = i / 200;
                                const y = gFunc(t);
                                const sx = 60 + t * 480;
                                const sy = 300 - y * 80;
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Shade product f*g
                            ctx.fillStyle = viz.colors.green + '33';
                            ctx.beginPath();
                            ctx.moveTo(60, 300);
                            for (let i = 0; i <= 200; i++) {
                                const t = i / 200;
                                const y = fFunc(t, pVal) * gFunc(t);
                                const sx = 60 + t * 480;
                                const sy = 300 - y * 80;
                                ctx.lineTo(sx, sy);
                            }
                            ctx.lineTo(540, 300);
                            ctx.closePath();
                            ctx.fill();

                            // Draw product curve
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (let i = 0; i <= 200; i++) {
                                const t = i / 200;
                                const y = fFunc(t, pVal) * gFunc(t);
                                const sx = 60 + t * 480;
                                const sy = 300 - y * 80;
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Compute integral numerically
                            let integral = 0;
                            const N = 1000;
                            for (let i = 0; i < N; i++) {
                                const t = (i + 0.5) / N;
                                integral += fFunc(t, pVal) * gFunc(t) / N;
                            }

                            // Legend
                            ctx.font = 'bold 13px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('f (in Lp)', 80, 25);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('g (in Lq)', 80, 45);

                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('f * g (product)', 80, 65);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system, sans-serif';
                            ctx.fillText('p = ' + pVal.toFixed(1) + ',  q = ' + q.toFixed(2), 300, 25);
                            ctx.fillText('\u039B_g(f) = \u222B fg d\u03BC = ' + integral.toFixed(4), 300, 45);
                        }

                        VizEngine.createSlider(controls, 'p', 1.1, 6, pVal, 0.1, function(v) {
                            pVal = v;
                            draw();
                        });

                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex01',
                    type: 'proof',
                    question: 'Let \\(V\\) be a normed space and \\(\\Lambda: V \\to \\mathbb{R}\\) a linear functional. Prove that \\(\\ker(\\Lambda)\\) is closed if and only if \\(\\Lambda\\) is bounded.',
                    hint: 'For the forward direction: if \\(\\ker(\\Lambda)\\) is closed and \\(\\Lambda \\neq 0\\), pick \\(x_0 \\notin \\ker(\\Lambda)\\) and use the fact that \\(d(x_0, \\ker \\Lambda) > 0\\).',
                    solution: 'If \\(\\Lambda\\) is bounded, then \\(\\ker(\\Lambda) = \\Lambda^{-1}(\\{0\\})\\) is the preimage of a closed set under a continuous map, hence closed. Conversely, suppose \\(\\ker(\\Lambda)\\) is closed and \\(\\Lambda \\neq 0\\). Pick \\(x_0\\) with \\(\\Lambda(x_0) = 1\\). Since \\(\\ker(\\Lambda)\\) is closed, \\(\\delta = d(x_0, \\ker(\\Lambda)) > 0\\). For any \\(x \\in V\\), \\(x - \\Lambda(x) x_0 \\in \\ker(\\Lambda)\\), so \\(\\|x - \\Lambda(x) x_0 - 0 \\cdot x_0\\| \\geq |\\Lambda(x)| \\cdot \\delta\\) after normalizing. This gives \\(|\\Lambda(x)| \\leq \\|x\\| / \\delta + |\\Lambda(x)| \\|x_0\\| / \\delta\\)... More directly: \\(\\delta \\leq \\|x_0 - y\\|\\) for all \\(y \\in \\ker(\\Lambda)\\). For \\(x\\) with \\(\\Lambda(x) \\neq 0\\), set \\(y = x_0 - x/\\Lambda(x)\\in \\ker(\\Lambda)\\). Then \\(\\delta \\leq \\|x/\\Lambda(x)\\| = \\|x\\|/|\\Lambda(x)|\\), so \\(|\\Lambda(x)| \\leq \\|x\\|/\\delta\\).'
                },
                {
                    id: 'ch10-ex02',
                    type: 'computation',
                    question: 'Let \\(\\Lambda: L^2([0,1]) \\to \\mathbb{R}\\) be defined by \\(\\Lambda(f) = \\int_0^1 (3x^2 - 1) f(x) \\, dx\\). Compute \\(\\|\\Lambda\\|\\).',
                    hint: 'Identify the function \\(g(x) = 3x^2 - 1\\) in \\(L^2\\). Since \\(p = q = 2\\), we have \\(\\|\\Lambda\\| = \\|g\\|_2\\).',
                    solution: '\\(\\|\\Lambda\\| = \\|g\\|_2 = \\left(\\int_0^1 (3x^2 - 1)^2 \\, dx\\right)^{1/2} = \\left(\\int_0^1 (9x^4 - 6x^2 + 1) \\, dx\\right)^{1/2} = \\left(\\frac{9}{5} - 2 + 1\\right)^{1/2} = \\left(\\frac{4}{5}\\right)^{1/2} = \\frac{2}{\\sqrt{5}}\\).'
                },
                {
                    id: 'ch10-ex03',
                    type: 'proof',
                    question: 'Prove that the dual space \\(V^*\\) of any normed space \\(V\\) is a Banach space.',
                    hint: 'Let \\(\\{\\Lambda_n\\}\\) be Cauchy in \\(V^*\\). Show the pointwise limit \\(\\Lambda(f) = \\lim_n \\Lambda_n(f)\\) defines an element of \\(V^*\\) with \\(\\Lambda_n \\to \\Lambda\\) in operator norm.',
                    solution: 'Let \\(\\{\\Lambda_n\\}\\) be Cauchy in \\(V^*\\). For each \\(f \\in V\\), \\(|\\Lambda_n(f) - \\Lambda_m(f)| \\leq \\|\\Lambda_n - \\Lambda_m\\| \\|f\\| \\to 0\\), so \\(\\{\\Lambda_n(f)\\}\\) is Cauchy in \\(\\mathbb{R}\\), hence convergent. Define \\(\\Lambda(f) = \\lim_n \\Lambda_n(f)\\). Linearity of \\(\\Lambda\\) follows from limits. Cauchy sequences are bounded, so \\(\\sup_n \\|\\Lambda_n\\| = M < \\infty\\), giving \\(|\\Lambda(f)| \\leq M\\|f\\|\\), so \\(\\Lambda \\in V^*\\). Finally, given \\(\\varepsilon > 0\\), choose \\(N\\) so that \\(\\|\\Lambda_n - \\Lambda_m\\| < \\varepsilon\\) for \\(n,m \\geq N\\). For \\(\\|f\\| \\leq 1\\): \\(|\\Lambda_n(f) - \\Lambda(f)| = \\lim_m |\\Lambda_n(f) - \\Lambda_m(f)| \\leq \\varepsilon\\), so \\(\\|\\Lambda_n - \\Lambda\\| \\leq \\varepsilon\\) for \\(n \\geq N\\).'
                }
            ]
        },
        {
            id: 'ch10-sec02',
            title: 'The Dual of Lp',
            content: `

<p class="section-bridge"><em>H&ouml;lder's inequality shows that every \\(g \\in L^q\\) defines a bounded linear functional on \\(L^p\\) via \\(f \\mapsto \\int fg\\). The deep result is the converse: <em>every</em> bounded linear functional on \\(L^p\\) arises this way. This is the content of the Riesz representation theorem for \\(L^p\\).</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove that \\((L^p)^* = L^q\\) for \\(1 \\le p < \\infty\\), identify the isometric isomorphism, and discuss why \\(p = \\infty\\) and \\(p = 1\\) require special care.</p>

                <h2>The Dual of \\(L^p\\)</h2>

                <p>The central result of this section identifies the dual space \\((L^p)^*\\) with \\(L^q\\) when \\(1 < p < \\infty\\). The map \\(g \\mapsto \\Lambda_g\\) defined in Example 10.4 provides an isometric isomorphism between these spaces.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.7 (Conjugate Exponent)</div>
                    <div class="env-body">
                        <p>For \\(1 \\leq p \\leq \\infty\\), the <strong>conjugate exponent</strong> \\(q\\) is defined by</p>
                        \\[\\frac{1}{p} + \\frac{1}{q} = 1,\\]
                        <p>with the conventions \\(q = \\infty\\) when \\(p = 1\\) and \\(q = 1\\) when \\(p = \\infty\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.8 (Riesz Representation for \\(L^p\\), \\(1 < p < \\infty\\))</div>
                    <div class="env-body">
                        <p>Let \\((X, \\mathcal{M}, \\mu)\\) be a \\(\\sigma\\)-finite measure space and \\(1 < p < \\infty\\). For every bounded linear functional \\(\\Lambda \\in (L^p(\\mu))^*\\), there exists a unique \\(g \\in L^q(\\mu)\\) such that</p>
                        \\[\\Lambda(f) = \\int_X fg \\, d\\mu \\quad \\text{for all } f \\in L^p(\\mu),\\]
                        <p>and \\(\\|\\Lambda\\| = \\|g\\|_q\\). The map \\(\\Phi: L^q \\to (L^p)^*\\) defined by \\(\\Phi(g) = \\Lambda_g\\) is an isometric isomorphism.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition (Why \\(L^q\\)?)</div>
                    <div class="env-body">
                        <p>Holder's inequality tells us that \\(L^q\\) functions can act on \\(L^p\\) via integration. The deep content of the theorem is the <em>converse</em>: every bounded linear functional arises this way. There is no "exotic" functional hiding outside the integration pairing.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof Sketch (Finite Measure Case)</div>
                    <div class="env-body">
                        <p><strong>Step 1 (Define a signed measure).</strong> Given \\(\\Lambda \\in (L^p)^*\\), define \\(\\nu(E) = \\Lambda(\\chi_E)\\) for measurable \\(E\\). Since \\(\\Lambda\\) is bounded and linear, \\(\\nu\\) is a signed measure. Moreover, \\(\\mu(E) = 0 \\Rightarrow \\chi_E = 0\\) in \\(L^p \\Rightarrow \\nu(E) = 0\\), so \\(\\nu \\ll \\mu\\).</p>
                        <p><strong>Step 2 (Radon-Nikodym).</strong> By the Radon-Nikodym theorem, there exists \\(g \\in L^1(\\mu)\\) such that \\(\\nu(E) = \\int_E g \\, d\\mu\\). By linearity, \\(\\Lambda(s) = \\int s g \\, d\\mu\\) for all simple functions \\(s\\).</p>
                        <p><strong>Step 3 (Extend to \\(L^p\\)).</strong> Simple functions are dense in \\(L^p\\) (for \\(p < \\infty\\)). By continuity of \\(\\Lambda\\) and dominated convergence, \\(\\Lambda(f) = \\int fg \\, d\\mu\\) for all \\(f \\in L^p\\).</p>
                        <p><strong>Step 4 (\\(g \\in L^q\\)).</strong> We show \\(\\|g\\|_q < \\infty\\). For \\(q < \\infty\\), let \\(f_n = |g|^{q-1} \\operatorname{sgn}(g) \\cdot \\chi_{\\{|g| \\leq n\\}}\\). Then \\(f_n \\in L^p\\) and \\(\\int |g|^q \\chi_{\\{|g| \\leq n\\}} \\, d\\mu = \\Lambda(f_n) \\leq \\|\\Lambda\\| \\|f_n\\|_p\\). A computation gives \\(\\|g \\chi_{\\{|g| \\leq n\\}}\\|_q \\leq \\|\\Lambda\\|\\). By MCT, \\(\\|g\\|_q \\leq \\|\\Lambda\\|\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="lp-duality-map"></div>

                <div class="env-block warning">
                    <div class="env-title">Warning (The Cases \\(p = 1\\) and \\(p = \\infty\\))</div>
                    <div class="env-body">
                        <p>The identification \\((L^p)^* \\cong L^q\\) has subtle boundary cases:</p>
                        <ul>
                            <li>\\((L^1)^* \\cong L^\\infty\\) holds for \\(\\sigma\\)-finite measure spaces.</li>
                            <li>\\((L^\\infty)^* \\supsetneq L^1\\): the dual of \\(L^\\infty\\) is strictly larger than \\(L^1\\). It contains elements that cannot be represented as integration against an \\(L^1\\) function (e.g., Banach limits, elements arising from finitely additive measures).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.9 (\\((L^1)^* \\cong L^\\infty\\))</div>
                    <div class="env-body">
                        <p>Let \\((X, \\mathcal{M}, \\mu)\\) be a \\(\\sigma\\)-finite measure space. For every \\(\\Lambda \\in (L^1(\\mu))^*\\), there exists a unique \\(g \\in L^\\infty(\\mu)\\) such that</p>
                        \\[\\Lambda(f) = \\int_X fg \\, d\\mu \\quad \\text{for all } f \\in L^1(\\mu),\\]
                        <p>and \\(\\|\\Lambda\\| = \\|g\\|_\\infty\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof Sketch</div>
                    <div class="env-body">
                        <p>The signed measure \\(\\nu(E) = \\Lambda(\\chi_E)\\) satisfies \\(|\\nu(E)| \\leq \\|\\Lambda\\| \\mu(E)\\). By Radon-Nikodym, \\(\\nu = g \\, d\\mu\\) for some \\(g \\in L^1\\). To show \\(\\|g\\|_\\infty \\leq \\|\\Lambda\\|\\): if \\(|g| > \\|\\Lambda\\| + \\varepsilon\\) on a set \\(E\\) of positive measure, then \\(|\\Lambda(\\chi_E)| = |\\int_E g \\, d\\mu| > (\\|\\Lambda\\| + \\varepsilon) \\mu(E) = (\\|\\Lambda\\| + \\varepsilon) \\|\\chi_E\\|_1\\), contradicting \\(\\|\\Lambda\\|\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.10 (A Functional in \\((L^\\infty)^*\\) Not in \\(L^1\\))</div>
                    <div class="env-body">
                        <p>Consider \\(L^\\infty([0,1])\\). Define \\(\\Lambda(f) = \\lim_{x \\to 0^+} f(x)\\) on the subspace of functions with a right limit at 0. By the Hahn-Banach theorem, this extends to a bounded functional on all of \\(L^\\infty\\). If \\(\\Lambda = \\Lambda_g\\) for some \\(g \\in L^1\\), then \\(\\Lambda(\\chi_{(a,1]}) = \\int_a^1 g \\, dx\\) should equal 1 for all \\(a > 0\\), which forces \\(g = 0\\) a.e. on \\((0,1]\\) -- a contradiction. Hence \\(\\Lambda \\notin \\{\\Lambda_g : g \\in L^1\\}\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'lp-duality-map',
                    title: 'Lp-Lq Duality Isomorphism',
                    description: 'Visualize the conjugate exponent relationship and the duality map',
                    setup: function(body, controls) {
                        const viz = new VizEngine(body, {
                            width: 560, height: 380,
                            scale: 40, originX: 280, originY: 340
                        });

                        let pVal = 2;

                        function draw() {
                            viz.clear();
                            const ctx = viz.ctx;
                            const q = pVal === 1 ? Infinity : pVal / (pVal - 1);

                            // Draw the curve 1/p + 1/q = 1 in (p,q) space
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            // axes
                            ctx.beginPath();
                            ctx.moveTo(40, 340);
                            ctx.lineTo(540, 340);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(40, 340);
                            ctx.lineTo(40, 20);
                            ctx.stroke();

                            // axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('p', 290, 345);
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('q', 33, 180);

                            // Scale: p in [1, 10], q in [1, 10]
                            var scX = 50;
                            var scY = 30;
                            var offX = 40;
                            var offY = 340;

                            // tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 1; i <= 10; i++) {
                                ctx.fillText(i.toString(), offX + i * scX, offY + 3);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var j = 1; j <= 10; j++) {
                                ctx.fillText(j.toString(), offX - 4, offY - j * scY);
                            }

                            // Draw conjugate curve
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var k = 0; k <= 300; k++) {
                                var pp = 1.01 + k * 8.99 / 300;
                                var qq = pp / (pp - 1);
                                if (qq > 10.5) continue;
                                var sx = offX + pp * scX;
                                var sy = offY - qq * scY;
                                k === 0 || qq > 10 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Label curve
                            ctx.fillStyle = viz.colors.purple;
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('1/p + 1/q = 1', offX + 4 * scX, offY - 1.5 * scY);

                            // Mark current (p, q)
                            var curQ = q === Infinity ? 10 : q;
                            var cx = offX + pVal * scX;
                            var cy = offY - curQ * scY;

                            ctx.fillStyle = viz.colors.teal + '44';
                            ctx.beginPath();
                            ctx.arc(cx, cy, 12, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.arc(cx, cy, 6, 0, Math.PI * 2);
                            ctx.fill();

                            // Draw dashed lines to axes
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(cx, cy);
                            ctx.lineTo(cx, offY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(cx, cy);
                            ctx.lineTo(offX, cy);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Info text
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            var qStr = q === Infinity ? '\u221E' : q.toFixed(2);
                            ctx.fillText('p = ' + pVal.toFixed(1) + '  \u21D4  q = ' + qStr, 200, 25);

                            ctx.font = '13px -apple-system, sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('(Lp)* \u2245 Lq  isometrically', 200, 50);

                            // Special cases
                            if (Math.abs(pVal - 2) < 0.15) {
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.fillText('p = q = 2: L\u00B2 is self-dual (Hilbert space)', 200, 75);
                            }
                            if (pVal < 1.15) {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('p \u2192 1: (L\u00B9)* = L\u221E (but L\u221E is NOT reflexive)', 200, 75);
                            }
                        }

                        VizEngine.createSlider(controls, 'p', 1.05, 10, pVal, 0.05, function(v) {
                            pVal = v;
                            draw();
                        });

                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex04',
                    type: 'proof',
                    question: 'Prove that the map \\(\\Phi: L^q \\to (L^p)^*\\) defined by \\(\\Phi(g)(f) = \\int fg \\, d\\mu\\) is linear and isometric (i.e., \\(\\|\\Phi(g)\\| = \\|g\\|_q\\)) for \\(1 < p < \\infty\\).',
                    hint: 'Linearity is straightforward. For the isometry, use the extremal function \\(f = |g|^{q-1} \\operatorname{sgn}(g)\\) to show \\(\\|\\Phi(g)\\| \\geq \\|g\\|_q\\), and Holder for the other direction.',
                    solution: 'Linearity: \\(\\Phi(\\alpha g_1 + \\beta g_2)(f) = \\int f(\\alpha g_1 + \\beta g_2) = \\alpha \\int fg_1 + \\beta \\int fg_2 = \\alpha \\Phi(g_1)(f) + \\beta \\Phi(g_2)(f)\\). Isometry: By Holder, \\(|\\Phi(g)(f)| = |\\int fg| \\leq \\|f\\|_p \\|g\\|_q\\), so \\(\\|\\Phi(g)\\| \\leq \\|g\\|_q\\). For equality, set \\(f = |g|^{q-1}\\operatorname{sgn}(g)\\). Then \\(|f|^p = |g|^{p(q-1)} = |g|^q\\), so \\(\\|f\\|_p^p = \\|g\\|_q^q\\), i.e., \\(\\|f\\|_p = \\|g\\|_q^{q/p}\\). Also \\(\\Phi(g)(f) = \\int |g|^q = \\|g\\|_q^q\\). Thus \\(\\|\\Phi(g)\\| \\geq \\|g\\|_q^q / \\|g\\|_q^{q/p} = \\|g\\|_q^{q - q/p} = \\|g\\|_q\\).'
                },
                {
                    id: 'ch10-ex05',
                    type: 'proof',
                    question: 'Show that \\((L^\\infty([0,1]))^* \\neq L^1([0,1])\\) by exhibiting a bounded linear functional on \\(L^\\infty\\) that is not of the form \\(f \\mapsto \\int fg\\) for any \\(g \\in L^1\\).',
                    hint: 'Consider the Dirac functional or use the Hahn-Banach theorem to extend a suitable functional from a subspace of \\(L^\\infty\\).',
                    solution: 'Let \\(V = C([0,1]) \\subset L^\\infty([0,1])\\) and define \\(\\Lambda_0(f) = f(0)\\) on \\(V\\). Then \\(|\\Lambda_0(f)| \\leq \\|f\\|_\\infty\\), so \\(\\Lambda_0\\) is bounded with norm 1. By Hahn-Banach, extend to \\(\\Lambda \\in (L^\\infty)^*\\) with \\(\\|\\Lambda\\| = 1\\). If \\(\\Lambda(f) = \\int_0^1 fg\\) for some \\(g \\in L^1\\), then for \\(f \\in C([0,1])\\), \\(f(0) = \\int_0^1 fg\\). Taking \\(f_n \\in C([0,1])\\) with \\(f_n = 1\\) on \\([0, 1/n]\\) and \\(f_n = 0\\) on \\([2/n, 1]\\), we get \\(1 = \\int_0^{2/n} f_n g \\to 0\\) by DCT (since \\(g \\in L^1\\) and \\(|f_n g| \\leq |g|\\)), a contradiction.'
                },
                {
                    id: 'ch10-ex06',
                    type: 'computation',
                    question: 'Let \\(\\Lambda: L^3([0,1]) \\to \\mathbb{R}\\) be defined by \\(\\Lambda(f) = \\int_0^1 x f(x) \\, dx\\). Find \\(\\|\\Lambda\\|\\) and identify the representing element in \\(L^{3/2}\\).',
                    hint: 'The representing element is \\(g(x) = x\\). Compute \\(\\|g\\|_{3/2}\\).',
                    solution: 'The representing element is \\(g(x) = x \\in L^{3/2}([0,1])\\). We have \\(\\|\\Lambda\\| = \\|g\\|_{3/2} = \\left(\\int_0^1 x^{3/2} \\, dx\\right)^{2/3} = \\left(\\frac{2}{5}\\right)^{2/3}\\).'
                }
            ]
        },
        {
            id: 'ch10-sec03',
            title: 'The Riesz Representation Theorem',
            content: `

<p class="section-bridge"><em>The Riesz representation theorem is the bridge between abstract functionals and concrete functions. Its proof relies on the Radon-Nikodym theorem (Chapter 12), linking the study of dual spaces to the decomposition of measures. Here we present the statement and key ideas.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State the Riesz representation theorem for \\(L^p\\), outline the proof strategy using measure-theoretic techniques, and see how it specializes to the Hilbert space case \\(p = 2\\).</p>

                <h2>The Riesz Representation Theorem</h2>

                <p>The Riesz representation theorem is one of the cornerstones of functional analysis. It comes in several forms; here we state and prove the version for \\(L^p\\) spaces on \\(\\sigma\\)-finite measure spaces, then discuss the role of \\(\\sigma\\)-finiteness.</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.11 (Riesz Representation Theorem for \\(L^p\\))</div>
                    <div class="env-body">
                        <p>Let \\((X, \\mathcal{M}, \\mu)\\) be a \\(\\sigma\\)-finite measure space and \\(1 \\leq p < \\infty\\). Then the map</p>
                        \\[\\Phi: L^q(\\mu) \\to (L^p(\\mu))^*, \\quad \\Phi(g)(f) = \\int_X fg \\, d\\mu\\]
                        <p>is an isometric isomorphism, where \\(q\\) is the conjugate exponent of \\(p\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (Full, for \\(1 < p < \\infty\\), \\(\\sigma\\)-finite case)</div>
                    <div class="env-body">
                        <p><strong>Injectivity and isometry</strong> of \\(\\Phi\\) follow from Example 10.4 (\\(\\|\\Phi(g)\\| = \\|g\\|_q\\)).</p>
                        <p><strong>Surjectivity.</strong> Let \\(\\Lambda \\in (L^p)^*\\). We must find \\(g \\in L^q\\) with \\(\\Lambda = \\Phi(g)\\).</p>
                        <p><em>Case 1: \\(\\mu(X) < \\infty\\).</em> Define \\(\\nu(E) = \\Lambda(\\chi_E)\\) for \\(E \\in \\mathcal{M}\\). We verify \\(\\nu\\) is a signed measure:</p>
                        <ul>
                            <li>\\(\\nu(\\emptyset) = \\Lambda(0) = 0\\).</li>
                            <li>If \\(E = \\bigsqcup_n E_n\\), then \\(\\chi_E = \\sum_n \\chi_{E_n}\\) and \\(\\left\\|\\chi_E - \\sum_{k=1}^N \\chi_{E_k}\\right\\|_p = \\mu\\left(\\bigcup_{k>N} E_k\\right)^{1/p} \\to 0\\), so \\(\\nu(E) = \\sum_n \\nu(E_n)\\) by continuity of \\(\\Lambda\\).</li>
                        </ul>
                        <p>Moreover, \\(\\mu(E) = 0 \\Rightarrow \\chi_E = 0\\) in \\(L^p \\Rightarrow \\nu(E) = 0\\), so \\(\\nu \\ll \\mu\\). By Radon-Nikodym, \\(\\nu(E) = \\int_E g \\, d\\mu\\) for some measurable \\(g\\).</p>
                        <p>For simple functions \\(s = \\sum a_i \\chi_{E_i}\\): \\(\\Lambda(s) = \\sum a_i \\nu(E_i) = \\int sg \\, d\\mu\\).</p>
                        <p>To show \\(g \\in L^q\\): let \\(g_n = g \\cdot \\chi_{\\{|g| \\leq n\\}}\\) and \\(f_n = |g_n|^{q-1} \\operatorname{sgn}(g_n)\\). Then \\(f_n\\) is bounded and \\(f_n \\in L^p\\). We compute</p>
                        \\[\\int |g_n|^q \\, d\\mu = \\int f_n g \\, d\\mu = \\Lambda(f_n) \\leq \\|\\Lambda\\| \\|f_n\\|_p = \\|\\Lambda\\| \\left(\\int |g_n|^{p(q-1)} \\, d\\mu\\right)^{1/p} = \\|\\Lambda\\| \\left(\\int |g_n|^q \\, d\\mu\\right)^{1/p}.\\]
                        <p>Therefore \\(\\|g_n\\|_q^{q/q} \\leq \\|\\Lambda\\|\\), i.e., \\(\\|g_n\\|_q \\leq \\|\\Lambda\\|\\). By MCT, \\(\\|g\\|_q \\leq \\|\\Lambda\\|\\).</p>
                        <p>Finally, for general \\(f \\in L^p\\), approximate by simple functions \\(s_n \\to f\\) in \\(L^p\\). Then \\(\\Lambda(f) = \\lim \\Lambda(s_n) = \\lim \\int s_n g = \\int fg\\) (the last equality by Holder and DCT).</p>
                        <p><em>Case 2: \\(\\mu\\) \\(\\sigma\\)-finite.</em> Write \\(X = \\bigcup_n X_n\\) with \\(\\mu(X_n) < \\infty\\) and \\(X_n \\uparrow X\\). Apply Case 1 to each \\(X_n\\) to obtain \\(g_n \\in L^q(X_n)\\). By uniqueness, \\(g_n = g_m\\) a.e. on \\(X_n\\) for \\(m \\geq n\\). Define \\(g(x) = g_n(x)\\) for \\(x \\in X_n\\). Then \\(\\|g\\|_q = \\lim_n \\|g_n\\|_q \\leq \\|\\Lambda\\|\\) and \\(\\Lambda(f) = \\int fg \\, d\\mu\\) for all \\(f \\in L^p\\).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning (\\(\\sigma\\)-Finiteness is Essential)</div>
                    <div class="env-body">
                        <p>Without \\(\\sigma\\)-finiteness, the Radon-Nikodym theorem may fail, and consequently the representation \\((L^1)^* \\cong L^\\infty\\) can break down.</p>
                        <p><strong>Counterexample:</strong> Let \\(X = [0,1]\\), \\(\\mathcal{M} = \\{\\text{all subsets}\\}\\), and \\(\\mu\\) = counting measure. Then \\(L^1(\\mu)\\) consists of functions with countable support and absolutely summable values. The functional \\(\\Lambda(f) = \\sum_{x \\in [0,1]} f(x) g(x)\\) with \\(g\\) an arbitrary bounded function works, but not every bounded linear functional arises this way when \\(\\mu\\) is not \\(\\sigma\\)-finite.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="riesz-rep-viz"></div>

                <div class="env-block corollary">
                    <div class="env-title">Corollary 10.12</div>
                    <div class="env-body">
                        <p>If \\(f \\in L^p(\\mu)\\) and \\(\\int fg \\, d\\mu = 0\\) for all \\(g \\in L^q(\\mu)\\), then \\(f = 0\\) a.e.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The hypothesis says \\(\\Phi(g)(f) = 0\\) for all \\(g \\in L^q\\). Since \\(\\Phi\\) is surjective, \\(\\Lambda(f) = 0\\) for all \\(\\Lambda \\in (L^p)^*\\). By Hahn-Banach, if \\(f \\neq 0\\), there exists \\(\\Lambda\\) with \\(\\Lambda(f) \\neq 0\\), a contradiction.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Constructive vs. Existence)</div>
                    <div class="env-body">
                        <p>The proof via Radon-Nikodym is constructive in the sense that \\(g\\) is the Radon-Nikodym derivative \\(d\\nu/d\\mu\\). However, for specific functionals, identifying \\(g\\) explicitly can still be nontrivial. For \\(L^2\\), the Riesz representation is a special case of the Hilbert space result (Chapter 9), and \\(g\\) can be found via inner products.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'riesz-rep-viz',
                    title: 'Riesz Representation: From Functional to Function',
                    description: 'See how a bounded linear functional on Lp determines a unique element of Lq',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            scale: 50, originX: 60, originY: 300
                        });

                        var gChoice = 0;
                        var gFunctions = [
                            { label: 'g(x) = 1', fn: function() { return 1; } },
                            { label: 'g(x) = 2x - 1', fn: function(x) { return 2 * x - 1; } },
                            { label: 'g(x) = sin(2\u03C0x)', fn: function(x) { return Math.sin(2 * Math.PI * x); } },
                            { label: 'g(x) = sgn(x - 0.5)', fn: function(x) { return x < 0.5 ? -1 : 1; } }
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var g = gFunctions[gChoice].fn;

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(60, 200);
                            ctx.lineTo(540, 200);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(60, 350);
                            ctx.lineTo(60, 20);
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('0', 60, 205);
                            ctx.fillText('1', 540, 205);

                            // Draw g(x)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var t = i / 300;
                                var y = g(t);
                                var sx = 60 + t * 480;
                                var sy = 200 - y * 100;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Draw the signed measure nu shading
                            // Show nu(E) for E = [0, a] as shaded area under g
                            var a = 0.7;
                            ctx.fillStyle = viz.colors.green + '33';
                            ctx.beginPath();
                            ctx.moveTo(60, 200);
                            for (var j = 0; j <= 200; j++) {
                                var tt = j / 200 * a;
                                var yy = g(tt);
                                var ssx = 60 + tt * 480;
                                var ssy = 200 - yy * 100;
                                ctx.lineTo(ssx, ssy);
                            }
                            ctx.lineTo(60 + a * 480, 200);
                            ctx.closePath();
                            ctx.fill();

                            // Compute nu([0,a]) = integral of g on [0,a]
                            var integral = 0;
                            var N = 500;
                            for (var k = 0; k < N; k++) {
                                integral += g((k + 0.5) / N * a) * a / N;
                            }

                            // Info
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 13px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText(gFunctions[gChoice].label + '  (Radon-Nikodym derivative)', 80, 25);

                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '13px -apple-system, sans-serif';
                            ctx.fillText('\u03BD([0, 0.7]) = \u222B\u2080\u00B7\u2077 g d\u03BC = ' + integral.toFixed(4), 80, 50);

                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('\u039B(f) = \u222B fg d\u03BC  \u21D4  d\u03BD/d\u03BC = g', 80, 75);

                            // Diagram: Lambda -> nu -> g
                            ctx.fillStyle = viz.colors.purple;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u039B \u2208 (Lp)*', 200, 340);
                            ctx.fillText('\u2192 \u03BD(E) = \u039B(\u03C7_E)', 320, 340);
                            ctx.fillText('\u2192 g = d\u03BD/d\u03BC \u2208 Lq', 460, 340);
                        }

                        for (var b = 0; b < gFunctions.length; b++) {
                            (function(idx) {
                                VizEngine.createButton(controls, gFunctions[idx].label, function() {
                                    gChoice = idx;
                                    draw();
                                });
                            })(b);
                        }

                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex07',
                    type: 'proof',
                    question: 'Let \\((X, \\mathcal{M}, \\mu)\\) be a finite measure space and \\(\\Lambda \\in (L^p)^*\\) with \\(1 < p < \\infty\\). Define \\(\\nu(E) = \\Lambda(\\chi_E)\\). Prove that \\(\\nu\\) is a signed measure and \\(\\nu \\ll \\mu\\).',
                    hint: 'For countable additivity, use the fact that \\(\\chi_{\\bigsqcup E_n} = \\sum \\chi_{E_n}\\) converges in \\(L^p\\). For absolute continuity, note that \\(\\chi_E = 0\\) in \\(L^p\\) when \\(\\mu(E) = 0\\).',
                    solution: 'Countable additivity: If \\(E = \\bigsqcup_{n=1}^\\infty E_n\\), then \\(S_N = \\sum_{n=1}^N \\chi_{E_n} \\to \\chi_E\\) in \\(L^p\\) because \\(\\|\\chi_E - S_N\\|_p^p = \\mu(\\bigcup_{n>N} E_n) \\to 0\\). By continuity of \\(\\Lambda\\), \\(\\nu(E) = \\Lambda(\\chi_E) = \\lim_N \\Lambda(S_N) = \\lim_N \\sum_{n=1}^N \\nu(E_n) = \\sum_{n=1}^\\infty \\nu(E_n)\\). Absolute continuity: If \\(\\mu(E) = 0\\), then \\(\\chi_E = 0\\) a.e., so \\(\\chi_E = 0\\) in \\(L^p\\), hence \\(\\nu(E) = \\Lambda(0) = 0\\).'
                },
                {
                    id: 'ch10-ex08',
                    type: 'proof',
                    question: 'Give an example showing that \\(\\sigma\\)-finiteness cannot be dropped in the theorem \\((L^1)^* \\cong L^\\infty\\).',
                    hint: 'Consider \\(X = \\{0, 1\\}\\) with counting measure, or more revealingly, \\(X = [0,1]\\) with counting measure.',
                    solution: 'Let \\(X = [0,1]\\) with \\(\\mathcal{M} = 2^X\\) (all subsets) and \\(\\mu\\) = counting measure. Then \\(\\mu\\) is not \\(\\sigma\\)-finite. \\(L^1(\\mu)\\) consists of functions \\(f\\) with \\(\\sum_{x \\in [0,1]} |f(x)| < \\infty\\), so \\(f\\) has countable support. Now \\(L^\\infty(\\mu)\\) is the space of all bounded functions. But \\((L^1)^*\\) can be identified with \\(\\ell^\\infty([0,1])\\) (all bounded functions), whereas the Radon-Nikodym identification would require \\(g \\in L^\\infty\\). The issue is that \\(\\nu \\ll \\mu\\) is automatic (since \\(\\mu(E) = 0 \\Leftrightarrow E = \\emptyset\\)), but the Radon-Nikodym theorem itself fails without \\(\\sigma\\)-finiteness: there exist signed measures absolutely continuous w.r.t. \\(\\mu\\) that have no density.'
                },
                {
                    id: 'ch10-ex09',
                    type: 'proof',
                    question: 'Prove Corollary 10.12: if \\(f \\in L^p(\\mu)\\) and \\(\\int fg \\, d\\mu = 0\\) for all \\(g \\in L^q(\\mu)\\), then \\(f = 0\\) a.e.',
                    hint: 'Choose a specific \\(g\\) related to \\(f\\).',
                    solution: 'Take \\(g = |f|^{p-1}\\operatorname{sgn}(f)\\). Then \\(|g|^q = |f|^{q(p-1)} = |f|^p\\) (since \\(q(p-1) = p\\)), so \\(g \\in L^q\\). By hypothesis, \\(0 = \\int fg \\, d\\mu = \\int |f|^{p-1} \\cdot f \\cdot \\operatorname{sgn}(f) / |f|^{p-1} ... \\). More directly: \\(\\int fg = \\int |f|^{p-1} \\cdot |f| = \\int |f|^p = \\|f\\|_p^p = 0\\). Hence \\(f = 0\\) a.e.'
                }
            ]
        },
        {
            id: 'ch10-sec04',
            title: 'Reflexivity',
            content: `

<p class="section-bridge"><em>A Banach space \\(X\\) embeds naturally into its double dual \\(X^{**}\\). When this embedding is surjective, the space is called <em>reflexive</em>. Reflexivity has profound consequences: the unit ball is weakly compact, and variational problems have solutions.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define reflexivity, prove that \\(L^p\\) is reflexive for \\(1 < p < \\infty\\), show that \\(L^1\\) and \\(L^\\infty\\) are not reflexive, and discuss the implications.</p>

                <h2>Reflexivity</h2>

                <p>The dual of \\(V^*\\) is called the <strong>bidual</strong> \\(V^{**}\\). There is always a natural embedding of \\(V\\) into \\(V^{**}\\). When this embedding is surjective, we say the space is reflexive.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.13 (Canonical Embedding)</div>
                    <div class="env-body">
                        <p>For a normed space \\(V\\), the <strong>canonical embedding</strong> \\(J: V \\to V^{**}\\) is defined by</p>
                        \\[J(x)(\\Lambda) = \\Lambda(x) \\quad \\text{for all } \\Lambda \\in V^*.\\]
                        <p>That is, \\(J(x)\\) is the "evaluation at \\(x\\)" functional on \\(V^*\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.14 (\\(J\\) is an Isometry)</div>
                    <div class="env-body">
                        <p>The canonical embedding \\(J: V \\to V^{**}\\) is a linear isometry:</p>
                        \\[\\|J(x)\\|_{V^{**}} = \\|x\\|_V \\quad \\text{for all } x \\in V.\\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>\\(|J(x)(\\Lambda)| = |\\Lambda(x)| \\leq \\|\\Lambda\\| \\|x\\|\\), so \\(\\|J(x)\\| \\leq \\|x\\|\\). For the reverse, by (a consequence of) the Hahn-Banach theorem, there exists \\(\\Lambda_0 \\in V^*\\) with \\(\\|\\Lambda_0\\| = 1\\) and \\(\\Lambda_0(x) = \\|x\\|\\). Then \\(\\|J(x)\\| \\geq |J(x)(\\Lambda_0)| = |\\Lambda_0(x)| = \\|x\\|\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.15 (Reflexive Space)</div>
                    <div class="env-body">
                        <p>A Banach space \\(V\\) is <strong>reflexive</strong> if the canonical embedding \\(J: V \\to V^{**}\\) is surjective (hence an isometric isomorphism).</p>
                        <p>Equivalently, \\(V\\) is reflexive if every bounded linear functional on \\(V^*\\) is of the form \\(\\Lambda \\mapsto \\Lambda(x)\\) for some \\(x \\in V\\).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning (Isomorphic vs. Reflexive)</div>
                    <div class="env-body">
                        <p>A space \\(V\\) can be isometrically isomorphic to \\(V^{**}\\) without being reflexive. Reflexivity requires that the <em>canonical</em> embedding \\(J\\) is surjective. James (1951) constructed a Banach space \\(V\\) with \\(V \\cong V^{**}\\) but \\(J(V) \\subsetneq V^{**}\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.16 (\\(L^p\\) is Reflexive for \\(1 < p < \\infty\\))</div>
                    <div class="env-body">
                        <p>For \\(1 < p < \\infty\\) and a \\(\\sigma\\)-finite measure space \\((X, \\mathcal{M}, \\mu)\\), \\(L^p(\\mu)\\) is reflexive.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>By the Riesz representation theorem, \\((L^p)^* \\cong L^q\\) and \\((L^q)^* \\cong L^p\\) (since \\(1 < q < \\infty\\) as well). The composition gives \\((L^p)^{**} \\cong (L^q)^* \\cong L^p\\). One verifies that this composite isomorphism equals the canonical embedding \\(J\\): for \\(f \\in L^p\\) and \\(\\Lambda_g \\in (L^p)^*\\) (corresponding to \\(g \\in L^q\\)),</p>
                        \\[J(f)(\\Lambda_g) = \\Lambda_g(f) = \\int fg \\, d\\mu,\\]
                        <p>which is exactly the functional on \\((L^p)^* \\cong L^q\\) given by integration against \\(f \\in L^p = (L^q)^*\\). Hence \\(J\\) is surjective.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="reflexivity-diagram"></div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.17 (\\(L^1\\) is Not Reflexive)</div>
                    <div class="env-body">
                        <p>\\(L^1(\\mu)\\) is not reflexive (for any non-trivial \\(\\sigma\\)-finite \\(\\mu\\)).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>We have \\((L^1)^* \\cong L^\\infty\\). If \\(L^1\\) were reflexive, then \\((L^\\infty)^* \\cong (L^1)^{**} \\cong L^1\\). But we showed in Example 10.10 that \\((L^\\infty)^*\\) contains functionals not representable by \\(L^1\\) functions, so \\((L^\\infty)^* \\supsetneq L^1\\) (under the canonical identification). Contradiction.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.18 (\\(L^\\infty\\) is Not Reflexive)</div>
                    <div class="env-body">
                        <p>\\(L^\\infty(\\mu)\\) is not reflexive (for any non-trivial \\(\\sigma\\)-finite \\(\\mu\\)).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Since \\((L^\\infty)^* \\supsetneq L^1\\), the canonical embedding \\(J: L^\\infty \\to (L^\\infty)^{**}\\) cannot be surjective. Alternatively: a theorem of functional analysis states that if \\(V^*\\) is separable, then \\(V\\) is separable. \\(L^1\\) is separable (for \\(\\sigma\\)-finite spaces), but \\(L^\\infty\\) is not. Since \\((L^\\infty)^* \\supseteq L^1\\), if \\(L^\\infty\\) were reflexive, \\((L^\\infty)^{**} = L^\\infty\\) would need \\((L^\\infty)^*\\) separable by the theorem's converse, but \\(L^\\infty\\) is not separable.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Summary of \\(L^p\\) Duality)</div>
                    <div class="env-body">
                        <table style="width:100%;border-collapse:collapse;color:#c9d1d9;">
                            <tr style="border-bottom:1px solid #30363d;">
                                <th style="padding:4px 8px;text-align:left;">Space</th>
                                <th style="padding:4px 8px;text-align:left;">Dual</th>
                                <th style="padding:4px 8px;text-align:left;">Reflexive?</th>
                            </tr>
                            <tr><td style="padding:4px 8px;">\\(L^p\\), \\(1 < p < \\infty\\)</td><td style="padding:4px 8px;">\\(L^q\\)</td><td style="padding:4px 8px;">Yes</td></tr>
                            <tr><td style="padding:4px 8px;">\\(L^1\\)</td><td style="padding:4px 8px;">\\(L^\\infty\\)</td><td style="padding:4px 8px;">No</td></tr>
                            <tr><td style="padding:4px 8px;">\\(L^\\infty\\)</td><td style="padding:4px 8px;">\\(\\supsetneq L^1\\)</td><td style="padding:4px 8px;">No</td></tr>
                            <tr><td style="padding:4px 8px;">\\(L^2\\)</td><td style="padding:4px 8px;">\\(L^2\\)</td><td style="padding:4px 8px;">Yes (self-dual)</td></tr>
                        </table>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'reflexivity-diagram',
                    title: 'Reflexivity and the Duality Chain',
                    description: 'Visualize the canonical embedding V -> V** and when it is surjective',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            scale: 40, originX: 280, originY: 180
                        });

                        var pVal = 2;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var q = pVal / (pVal - 1);
                            var isReflexive = (pVal > 1.01 && pVal < 50);

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Duality Chain for L' + pVal.toFixed(1), 280, 30);

                            // Draw boxes
                            var boxes = [];
                            if (pVal > 1.01) {
                                boxes = [
                                    { label: 'Lp', x: 80, y: 100 },
                                    { label: 'Lq = (Lp)*', x: 280, y: 100 },
                                    { label: 'Lp = (Lq)* = (Lp)**', x: 480, y: 100 }
                                ];
                            } else {
                                boxes = [
                                    { label: 'L\u00B9', x: 80, y: 100 },
                                    { label: 'L\u221E = (L\u00B9)*', x: 280, y: 100 },
                                    { label: '(L\u221E)* \u2289 L\u00B9', x: 480, y: 100 }
                                ];
                            }

                            for (var i = 0; i < boxes.length; i++) {
                                var b = boxes[i];
                                var bw = 140;
                                var bh = 40;
                                ctx.fillStyle = i === 0 ? viz.colors.blue + '33' : i === 1 ? viz.colors.orange + '33' : viz.colors.green + '33';
                                ctx.strokeStyle = i === 0 ? viz.colors.blue : i === 1 ? viz.colors.orange : viz.colors.green;
                                ctx.lineWidth = 2;

                                // Rounded rect
                                var rx = b.x - bw / 2;
                                var ry = b.y - bh / 2;
                                var rad = 8;
                                ctx.beginPath();
                                ctx.moveTo(rx + rad, ry);
                                ctx.lineTo(rx + bw - rad, ry);
                                ctx.arcTo(rx + bw, ry, rx + bw, ry + rad, rad);
                                ctx.lineTo(rx + bw, ry + bh - rad);
                                ctx.arcTo(rx + bw, ry + bh, rx + bw - rad, ry + bh, rad);
                                ctx.lineTo(rx + rad, ry + bh);
                                ctx.arcTo(rx, ry + bh, rx, ry + bh - rad, rad);
                                ctx.lineTo(rx, ry + rad);
                                ctx.arcTo(rx, ry, rx + rad, ry, rad);
                                ctx.closePath();
                                ctx.fill();
                                ctx.stroke();

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '12px -apple-system, sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(b.label, b.x, b.y);
                            }

                            // Arrows between boxes
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 2;
                            // Arrow 1: Lp -> (Lp)*
                            drawArrow(ctx, 150, 100, 210, 100);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.font = '10px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'bottom';
                            ctx.fillText('dual', 180, 93);

                            // Arrow 2: (Lp)* -> (Lp)**
                            drawArrow(ctx, 350, 100, 410, 100);
                            ctx.fillText('dual', 380, 93);

                            // Canonical embedding arrow (curved)
                            ctx.strokeStyle = isReflexive ? viz.colors.teal : viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(80, 125);
                            ctx.quadraticCurveTo(280, 220, 480, 125);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Arrowhead
                            ctx.fillStyle = isReflexive ? viz.colors.teal : viz.colors.red;
                            ctx.beginPath();
                            ctx.moveTo(480, 125);
                            ctx.lineTo(472, 132);
                            ctx.lineTo(476, 120);
                            ctx.closePath();
                            ctx.fill();

                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillStyle = isReflexive ? viz.colors.teal : viz.colors.red;
                            ctx.fillText('J: canonical embedding', 280, 195);
                            ctx.fillText(isReflexive ? 'SURJECTIVE \u2192 REFLEXIVE' : 'NOT surjective \u2192 NOT reflexive', 280, 215);

                            // Status
                            ctx.font = 'bold 14px -apple-system, sans-serif';
                            ctx.fillStyle = isReflexive ? viz.colors.teal : viz.colors.red;
                            ctx.textAlign = 'center';
                            ctx.fillText(
                                isReflexive
                                    ? 'L' + pVal.toFixed(1) + ' is REFLEXIVE (1 < p < \u221E)'
                                    : 'L\u00B9 is NOT reflexive',
                                280, 280
                            );

                            if (Math.abs(pVal - 2) < 0.15) {
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.font = '12px -apple-system, sans-serif';
                                ctx.fillText('Special: L\u00B2 is self-dual (Hilbert space)', 280, 310);
                            }

                            function drawArrow(c, x1, y1, x2, y2) {
                                c.beginPath();
                                c.moveTo(x1, y1);
                                c.lineTo(x2, y2);
                                c.stroke();
                                var angle = Math.atan2(y2 - y1, x2 - x1);
                                c.fillStyle = c.strokeStyle;
                                c.beginPath();
                                c.moveTo(x2, y2);
                                c.lineTo(x2 - 8 * Math.cos(angle - 0.4), y2 - 8 * Math.sin(angle - 0.4));
                                c.lineTo(x2 - 8 * Math.cos(angle + 0.4), y2 - 8 * Math.sin(angle + 0.4));
                                c.closePath();
                                c.fill();
                            }
                        }

                        VizEngine.createSlider(controls, 'p', 1.0, 6, pVal, 0.1, function(v) {
                            pVal = v;
                            draw();
                        });

                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex10',
                    type: 'proof',
                    question: 'Prove that the canonical embedding \\(J: V \\to V^{**}\\) is an isometry.',
                    hint: 'Use the Hahn-Banach theorem to find a norm-attaining functional.',
                    solution: 'For \\(x \\in V\\), \\(\\|J(x)\\| = \\sup_{\\|\\Lambda\\| \\leq 1} |J(x)(\\Lambda)| = \\sup_{\\|\\Lambda\\| \\leq 1} |\\Lambda(x)| \\leq \\|x\\|\\). For the reverse: by the Hahn-Banach theorem (norming functional corollary), there exists \\(\\Lambda_0 \\in V^*\\) with \\(\\|\\Lambda_0\\| = 1\\) and \\(\\Lambda_0(x) = \\|x\\|\\). Then \\(\\|J(x)\\| \\geq |J(x)(\\Lambda_0)| = |\\Lambda_0(x)| = \\|x\\|\\). Combined: \\(\\|J(x)\\| = \\|x\\|\\).'
                },
                {
                    id: 'ch10-ex11',
                    type: 'proof',
                    question: 'Show that every reflexive Banach space is complete. More precisely, show that if \\(V\\) is a normed space such that \\(J: V \\to V^{**}\\) is surjective, then \\(V\\) is complete.',
                    hint: 'The dual space \\(V^*\\) is always complete. Therefore \\(V^{**}\\) is complete. Use the isometric isomorphism.',
                    solution: '\\(V^*\\) is always a Banach space (proven in Exercise 3). Therefore \\(V^{**} = (V^*)^*\\) is also a Banach space. If \\(J: V \\to V^{**}\\) is a surjective isometry, then \\(V\\) is isometrically isomorphic to the complete space \\(V^{**}\\), hence \\(V\\) is complete.'
                },
                {
                    id: 'ch10-ex12',
                    type: 'proof',
                    question: 'Let \\(V\\) be a reflexive Banach space and \\(W \\subseteq V\\) a closed subspace. Prove that \\(W\\) is reflexive.',
                    hint: 'Use the Hahn-Banach theorem to relate \\(W^{**}\\) to \\(V^{**}\\). For \\(\\Phi \\in W^{**}\\), define \\(\\tilde{\\Phi} \\in V^{**}\\) by extending functionals.',
                    solution: 'Let \\(\\Phi \\in W^{**}\\). We must find \\(w \\in W\\) with \\(J_W(w) = \\Phi\\). Define \\(\\tilde{\\Phi} \\in V^{**}\\) by \\(\\tilde{\\Phi}(\\Lambda) = \\Phi(\\Lambda|_W)\\) for \\(\\Lambda \\in V^*\\). This is well-defined, linear, and bounded (\\(\\|\\tilde{\\Phi}\\| \\leq \\|\\Phi\\|\\)). Since \\(V\\) is reflexive, \\(\\tilde{\\Phi} = J_V(v)\\) for some \\(v \\in V\\). Then for all \\(\\Lambda \\in V^*\\), \\(\\Lambda(v) = \\Phi(\\Lambda|_W)\\). We claim \\(v \\in W\\). If not, by Hahn-Banach there exists \\(\\Lambda_0 \\in V^*\\) with \\(\\Lambda_0|_W = 0\\) and \\(\\Lambda_0(v) = 1\\). Then \\(1 = \\Lambda_0(v) = \\Phi(\\Lambda_0|_W) = \\Phi(0) = 0\\), contradiction. So \\(v \\in W\\) and for \\(\\lambda \\in W^*\\), extend to \\(\\Lambda \\in V^*\\), then \\(\\Phi(\\lambda) = \\tilde{\\Phi}(\\Lambda) = \\Lambda(v) = \\lambda(v) = J_W(v)(\\lambda)\\).'
                }
            ]
        },
        {
            id: 'ch10-sec05',
            title: 'Weak Convergence',
            content: `

<p class="section-bridge"><em>The dual space framework gives rise to a weaker notion of convergence: a sequence converges weakly if every bounded linear functional converges. Weak convergence is coarser than norm convergence but arises naturally in optimization, PDEs, and probability (convergence in distribution).</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define weak and weak* convergence, prove the Banach-Alaoglu theorem (weak* compactness of the unit ball), and contrast weak and strong convergence with examples.</p>

                <h2>Weak Convergence</h2>

                <p>The norm topology on \\(L^p\\) is not the only useful topology. The dual space induces a weaker topology, called the <strong>weak topology</strong>, which has better compactness properties. Understanding weak convergence is essential for applications in PDEs, calculus of variations, and probability.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.19 (Weak Convergence in \\(L^p\\))</div>
                    <div class="env-body">
                        <p>Let \\(1 \\leq p < \\infty\\). A sequence \\(\\{f_n\\}\\) in \\(L^p(\\mu)\\) <strong>converges weakly</strong> to \\(f \\in L^p(\\mu)\\), written \\(f_n \\rightharpoonup f\\), if</p>
                        \\[\\int f_n g \\, d\\mu \\to \\int fg \\, d\\mu \\quad \\text{for all } g \\in L^q(\\mu).\\]
                        <p>Equivalently, \\(\\Lambda(f_n) \\to \\Lambda(f)\\) for every \\(\\Lambda \\in (L^p)^*\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.20 (Weak but Not Strong Convergence)</div>
                    <div class="env-body">
                        <p>In \\(L^2([0, 2\\pi])\\), the sequence \\(f_n(x) = \\sin(nx)\\) converges weakly to \\(0\\) (by the Riemann-Lebesgue lemma), but \\(\\|f_n\\|_2 = \\sqrt{\\pi}\\) for all \\(n\\), so \\(f_n \\not\\to 0\\) in norm.</p>
                        <p>This illustrates a key feature: weak convergence does not imply strong (norm) convergence.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="weak-convergence-viz"></div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.21 (Properties of Weak Convergence)</div>
                    <div class="env-body">
                        <p>Let \\(1 \\leq p < \\infty\\) and \\(f_n \\rightharpoonup f\\) in \\(L^p(\\mu)\\).</p>
                        <ol>
                            <li><strong>Norm bound:</strong> \\(\\|f\\|_p \\leq \\liminf_{n \\to \\infty} \\|f_n\\|_p\\) (weak lower semicontinuity of the norm).</li>
                            <li><strong>Uniform boundedness:</strong> \\(\\sup_n \\|f_n\\|_p < \\infty\\) (by the Uniform Boundedness Principle).</li>
                            <li><strong>Uniqueness:</strong> The weak limit \\(f\\) is unique.</li>
                            <li><strong>Strong implies weak:</strong> \\(f_n \\to f\\) in \\(L^p\\) implies \\(f_n \\rightharpoonup f\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (of 1: Weak Lower Semicontinuity)</div>
                    <div class="env-body">
                        <p>For \\(p > 1\\): Let \\(g = |f|^{p-1}\\operatorname{sgn}(f) / \\|f\\|_p^{p/q}\\) (assuming \\(f \\neq 0\\)). Then \\(g \\in L^q\\) with \\(\\|g\\|_q = 1\\). We have</p>
                        \\[\\|f\\|_p = \\int fg \\, d\\mu = \\lim_n \\int f_n g \\, d\\mu \\leq \\liminf_n \\|f_n\\|_p \\|g\\|_q = \\liminf_n \\|f_n\\|_p.\\]
                        <p>For \\(p = 1\\): take \\(g = \\operatorname{sgn}(f) \\in L^\\infty\\). Then \\(\\|f\\|_1 = \\int fg = \\lim \\int f_n g \\leq \\liminf \\|f_n\\|_1\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.22 (Sequential Weak Compactness / Eberlein-Smulian)</div>
                    <div class="env-body">
                        <p>Let \\(1 < p < \\infty\\). Every bounded sequence in \\(L^p(\\mu)\\) has a weakly convergent subsequence.</p>
                        <p>This follows from the Eberlein-Smulian theorem, which states that in a reflexive Banach space, the closed unit ball is sequentially weakly compact.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Failure for \\(L^1\\))</div>
                    <div class="env-body">
                        <p>Sequential weak compactness fails in \\(L^1\\): the sequence \\(f_n = n \\chi_{[0, 1/n]}\\) in \\(L^1([0,1])\\) is bounded (\\(\\|f_n\\|_1 = 1\\)) but has no weakly convergent subsequence. The "mass" concentrates at a point, and the limit would need to be a Dirac mass, which is not in \\(L^1\\).</p>
                        <p>The precise characterization of weakly compact sets in \\(L^1\\) is given by the Dunford-Pettis theorem: a bounded set \\(K \\subset L^1\\) is relatively weakly compact if and only if it is <strong>uniformly integrable</strong>.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.23 (Weak* Convergence)</div>
                    <div class="env-body">
                        <p>A sequence \\(\\{\\Lambda_n\\}\\) in \\(V^*\\) <strong>converges weak*</strong> to \\(\\Lambda \\in V^*\\), written \\(\\Lambda_n \\xrightarrow{w^*} \\Lambda\\), if</p>
                        \\[\\Lambda_n(x) \\to \\Lambda(x) \\quad \\text{for all } x \\in V.\\]
                        <p>Note: weak convergence in \\(V^*\\) tests against all of \\(V^{**}\\), while weak* convergence only tests against the image \\(J(V) \\subseteq V^{**}\\). When \\(V\\) is reflexive, weak and weak* convergence on \\(V^*\\) coincide.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.24 (Banach-Alaoglu, Preview)</div>
                    <div class="env-body">
                        <p>For any normed space \\(V\\), the closed unit ball</p>
                        \\[B_{V^*} = \\{\\Lambda \\in V^* : \\|\\Lambda\\| \\leq 1\\}\\]
                        <p>is compact in the weak* topology.</p>
                        <p>This is a fundamental result whose proof relies on Tychonoff's theorem (the product of compact spaces is compact). For separable \\(V\\), the weak* topology on \\(B_{V^*}\\) is metrizable, and Banach-Alaoglu gives sequential compactness.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="unit-ball-weak-star"></div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition (Why Weak Compactness Matters)</div>
                    <div class="env-body">
                        <p>In finite dimensions, the Bolzano-Weierstrass theorem gives compactness of the unit ball. In infinite dimensions, the unit ball is <strong>never</strong> compact in the norm topology (Riesz's lemma). Weak compactness is the correct substitute:</p>
                        <ul>
                            <li><strong>Direct method in calculus of variations:</strong> Minimize a functional over a bounded set by extracting a weakly convergent subsequence and using lower semicontinuity.</li>
                            <li><strong>PDE theory:</strong> Obtain weak solutions as limits of approximate solutions via weak compactness.</li>
                            <li><strong>Probability:</strong> Prokhorov's theorem (tightness = relative compactness in the weak topology) is the probabilistic analogue.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.25 (Weak Convergence in \\(L^2\\))</div>
                    <div class="env-body">
                        <p>Let \\(\\{e_n\\}\\) be an orthonormal sequence in \\(L^2(\\mu)\\) (e.g., normalized trigonometric functions). Then \\(e_n \\rightharpoonup 0\\) by Bessel's inequality: for any \\(f \\in L^2\\), \\(\\sum |\\langle f, e_n \\rangle|^2 \\leq \\|f\\|^2 < \\infty\\), so \\(\\langle f, e_n \\rangle \\to 0\\). But \\(\\|e_n\\| = 1\\), so the convergence is not strong.</p>
                    </div>
                </div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 11</div>
    <div class="env-body">
        <p>Having studied function spaces in depth, we now return to the measure side of the theory. Chapter 11 introduces <em>signed measures</em>, which can take negative values. The Hahn decomposition splits the space into positive and negative parts, and the Jordan decomposition writes every signed measure as the difference of two positive measures. These decompositions are the foundation for the Radon-Nikodym theorem in Chapter 12.</p>
    </div>
</div>

            `,
            visualizations: [
                {
                    id: 'weak-convergence-viz',
                    title: 'Weak vs Strong Convergence',
                    description: 'Compare weak and strong convergence of sin(nx) in L2',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            scale: 40, originX: 50, originY: 200
                        });

                        var nVal = 1;
                        var animating = false;
                        var animId = null;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var n = Math.round(nVal);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(50, 200);
                            ctx.lineTo(530, 200);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(50, 360);
                            ctx.lineTo(50, 20);
                            ctx.stroke();

                            // x labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('0', 50, 205);
                            ctx.fillText('\u03C0', 290, 205);
                            ctx.fillText('2\u03C0', 530, 205);

                            // Draw sin(nx)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 400; i++) {
                                var x = i / 400 * 2 * Math.PI;
                                var y = Math.sin(n * x);
                                var sx = 50 + i / 400 * 480;
                                var sy = 200 - y * 120;
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Draw zero line (weak limit)
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(50, 200);
                            ctx.lineTo(530, 200);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Compute the L2 norm
                            var normSq = Math.PI; // integral of sin^2(nx) over [0, 2pi] = pi
                            var norm = Math.sqrt(normSq);

                            // Test against g(x) = 1 (integral = 0 for n >= 1)
                            var testIntegral = 0;
                            if (n === 0) testIntegral = 0;
                            // integral of sin(nx) over [0, 2pi] = 0 for all n >= 1

                            // Info
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 13px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('f_n(x) = sin(' + n + 'x)', 60, 25);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Weak limit: f = 0', 60, 45);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.fillText('||f_n||_2 = \u221A\u03C0 \u2248 ' + norm.toFixed(3) + '  (constant!)', 300, 25);
                            ctx.fillText('\u222B f_n \u00B7 g d\u03BC \u2192 0  for all g \u2208 L\u00B2', 300, 45);

                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.fillText('Weak convergence: \u2713    Strong convergence: \u2717', 300, 65);

                            // Bar chart: norm vs weak functional value
                            ctx.fillStyle = viz.colors.blue + '66';
                            ctx.fillRect(420, 310, 40, -norm * 30);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(420, 310, 40, -norm * 30);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '9px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('||f_n||', 440, 320);
                            ctx.fillText(norm.toFixed(2), 440, 310 - norm * 30 - 10);
                        }

                        VizEngine.createSlider(controls, 'n', 1, 30, nVal, 1, function(v) {
                            nVal = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate n \u2192 \u221E', function() {
                            if (animating) {
                                animating = false;
                                if (animId) cancelAnimationFrame(animId);
                                return;
                            }
                            animating = true;
                            nVal = 1;
                            function step() {
                                if (!animating || nVal > 30) { animating = false; return; }
                                nVal += 0.15;
                                draw();
                                animId = requestAnimationFrame(step);
                            }
                            step();
                        });

                        draw();
                    }
                },
                {
                    id: 'unit-ball-weak-star',
                    title: 'Unit Ball and Weak* Compactness',
                    description: 'Visualize the unit ball in dual space and the Banach-Alaoglu theorem',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            scale: 100, originX: 280, originY: 200
                        });

                        var dim = 2;
                        var time = 0;
                        var points = [];

                        // Generate random points on the unit ball boundary
                        function generatePoints(n) {
                            points = [];
                            for (var i = 0; i < n; i++) {
                                var angle = Math.random() * 2 * Math.PI;
                                var r = Math.pow(Math.random(), 1 / dim);
                                points.push({ x: r * Math.cos(angle), y: r * Math.sin(angle), angle: angle, r: r });
                            }
                        }
                        generatePoints(40);

                        function drawFrame(t) {
                            time = t * 0.001;
                            viz.clear();
                            var ctx = viz.ctx;

                            // Unit ball
                            viz.drawCircle(0, 0, 1, viz.colors.purple + '15', viz.colors.purple, 2);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(0, 200);
                            ctx.lineTo(560, 200);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(280, 0);
                            ctx.lineTo(280, 360);
                            ctx.stroke();

                            // Draw points converging (weak* convergence visualization)
                            for (var i = 0; i < points.length; i++) {
                                var p = points[i];
                                // Points spiral inward slowly (representing weak* sequential compactness)
                                var phase = time * 0.5 + i * 0.3;
                                var factor = 0.5 + 0.5 * Math.cos(phase * 0.3);
                                var px = factor * p.x + (1 - factor) * 0.3 * Math.cos(phase);
                                var py = factor * p.y + (1 - factor) * 0.3 * Math.sin(phase);
                                // Ensure inside unit ball
                                var norm = Math.sqrt(px * px + py * py);
                                if (norm > 1) { px /= norm; py /= norm; }
                                viz.drawPoint(px, py, viz.colors.teal, null, 3);
                            }

                            // Draw accumulation point
                            var accX = 0.3 * Math.cos(time * 0.2);
                            var accY = 0.3 * Math.sin(time * 0.2);
                            viz.drawPoint(accX, accY, viz.colors.orange, null, 6);

                            // Legend
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Banach-Alaoglu: B_V* is weak* compact', 280, 20);

                            ctx.fillStyle = viz.colors.purple;
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.fillText('Unit ball B_V* = {\u039B : ||\u039B|| \u2264 1}', 280, 45);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Bounded sequence {\u039B_n} in V*', 150, 340);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Weak* accumulation point', 420, 340);
                        }

                        viz.animate(drawFrame);
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch10-ex13',
                    type: 'proof',
                    question: 'Show that \\(f_n(x) = \\sin(nx)\\) converges weakly to \\(0\\) in \\(L^2([0, 2\\pi])\\).',
                    hint: 'Use the Riemann-Lebesgue lemma, or verify directly that \\(\\int_0^{2\\pi} \\sin(nx) g(x) \\, dx \\to 0\\) for all \\(g \\in L^2\\).',
                    solution: 'By the Riemann-Lebesgue lemma: for any \\(g \\in L^1([0,2\\pi])\\) (and hence any \\(g \\in L^2([0,2\\pi]) \\subset L^1\\)), \\(\\int_0^{2\\pi} g(x) \\sin(nx) \\, dx \\to 0\\) as \\(n \\to \\infty\\). Since \\((L^2)^* = L^2\\), this means \\(\\Lambda_g(f_n) \\to 0 = \\Lambda_g(0)\\) for all \\(\\Lambda_g \\in (L^2)^*\\). Hence \\(f_n \\rightharpoonup 0\\).'
                },
                {
                    id: 'ch10-ex14',
                    type: 'proof',
                    question: 'Prove that weak convergence implies norm lower semicontinuity: if \\(f_n \\rightharpoonup f\\) in \\(L^p\\) (\\(1 < p < \\infty\\)), then \\(\\|f\\|_p \\leq \\liminf_n \\|f_n\\|_p\\).',
                    hint: 'Find a specific \\(g \\in L^q\\) with \\(\\|g\\|_q = 1\\) that attains \\(\\int fg = \\|f\\|_p\\), then apply Holder.',
                    solution: 'If \\(f = 0\\), the inequality is trivial. Assume \\(f \\neq 0\\). Set \\(g = |f|^{p-1} \\operatorname{sgn}(f) / \\|f\\|_p^{p-1}\\). Then \\(\\|g\\|_q^q = \\int |f|^{q(p-1)} / \\|f\\|_p^{q(p-1)} = \\|f\\|_p^p / \\|f\\|_p^p = 1\\) (using \\(q(p-1) = p\\)). Also \\(\\int fg = \\int |f|^p / \\|f\\|_p^{p-1} = \\|f\\|_p\\). Since \\(f_n \\rightharpoonup f\\): \\(\\|f\\|_p = \\int fg = \\lim_n \\int f_n g \\leq \\liminf_n \\|f_n\\|_p \\cdot \\|g\\|_q = \\liminf_n \\|f_n\\|_p\\).'
                },
                {
                    id: 'ch10-ex15',
                    type: 'proof',
                    question: 'Show that in \\(L^1([0,1])\\), the sequence \\(f_n = n \\chi_{[0, 1/n]}\\) has no weakly convergent subsequence, despite \\(\\|f_n\\|_1 = 1\\) for all \\(n\\).',
                    hint: 'Suppose \\(f_{n_k} \\rightharpoonup f\\) for some \\(f \\in L^1\\). Test against \\(g = \\chi_{[a,1]}\\) for \\(a > 0\\) to determine \\(f\\), then reach a contradiction by testing against \\(g = 1\\).',
                    solution: 'Suppose \\(f_{n_k} \\rightharpoonup f\\) for some \\(f \\in L^1\\). For any \\(a > 0\\), take \\(g = \\chi_{[a,1]} \\in L^\\infty = (L^1)^*\\). For \\(n_k > 1/a\\), \\(\\int f_{n_k} g = \\int_a^1 n_k \\chi_{[0, 1/n_k]} = 0\\). So \\(\\int_a^1 f = 0\\) for all \\(a > 0\\), which forces \\(f = 0\\) a.e. on \\((0, 1]\\), hence \\(f = 0\\) a.e. But taking \\(g = 1\\): \\(\\int f_{n_k} \\cdot 1 = 1\\) for all \\(k\\), while \\(\\int f \\cdot 1 = 0\\). Contradiction. So no subsequence converges weakly.'
                }
            ]
        }
    ]
});
