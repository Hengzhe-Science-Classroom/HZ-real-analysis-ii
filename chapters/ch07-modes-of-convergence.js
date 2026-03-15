window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: 'Modes of Convergence',
    subtitle: 'Pointwise, almost everywhere, in measure, in Lp: the many ways sequences of functions can converge.',
    sections: [
        // ===== SECTION 1 =====
        {
            id: 'ch07-sec01',
            title: 'Pointwise & Almost Everywhere Convergence',
            content: `

<div class="env-block intuition">
    <div class="env-title">Many Ways to Converge</div>
    <div class="env-body">
        <p>In Chapters 5 and 6, we used pointwise and almost-everywhere convergence to pass limits under integrals. But these are not the only useful notions of convergence for sequences of functions. In fact, the theory of \\(L^p\\) spaces and probability demands several additional modes: convergence in measure, \\(L^p\\) convergence, and more. This chapter catalogs these modes and maps out the implications and counterexamples connecting them.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define pointwise convergence and almost-everywhere convergence precisely, illustrate with the function \\(f_n(x) = x^n\\), and review the role of a.e. convergence in the convergence theorems we have already proved.</p>

<h2>7.1 Pointwise & Almost Everywhere Convergence</h2>

<p>In real analysis, one of the central themes is the study of limiting behavior of sequences of functions. Unlike sequences of numbers, sequences of functions can converge in many different senses, each capturing a different aspect of the limit. We begin with the most basic modes.</p>

<h3>Pointwise Convergence</h3>

<div class="definition">
<strong>Definition 7.1 (Pointwise Convergence).</strong>
Let \\((X, \\mathcal{A}, \\mu)\\) be a measure space and let \\(f_n, f: X \\to \\overline{\\mathbb{R}}\\) be measurable functions. We say \\(f_n \\to f\\) <em>pointwise</em> if for every \\(x \\in X\\),
\\[
\\lim_{n \\to \\infty} f_n(x) = f(x).
\\]
Equivalently, for every \\(x \\in X\\) and every \\(\\varepsilon > 0\\), there exists \\(N = N(x, \\varepsilon) \\in \\mathbb{N}\\) such that \\(|f_n(x) - f(x)| < \\varepsilon\\) for all \\(n \\ge N\\).
</div>

<p>The key feature of pointwise convergence is that the rate of convergence may vary wildly from point to point. The integer \\(N\\) depends on both \\(x\\) and \\(\\varepsilon\\) &mdash; there is no guarantee that a single \\(N\\) works for all \\(x\\) simultaneously.</p>

<h3>Example: Gradual Flattening</h3>

<p>Consider \\(f_n(x) = x^n\\) on \\([0,1]\\). For \\(x \\in [0,1)\\), \\(f_n(x) \\to 0\\), but \\(f_n(1) = 1\\) for all \\(n\\). So \\(f_n\\) converges pointwise to the function that is \\(0\\) on \\([0,1)\\) and \\(1\\) at \\(x = 1\\). Notice the limit function is discontinuous even though each \\(f_n\\) is continuous.</p>

<div class="viz-placeholder" data-viz="ch07-viz-pw-convergence"></div>

<h3>Almost Everywhere Convergence</h3>

<div class="definition">
<strong>Definition 7.2 (Almost Everywhere Convergence).</strong>
We say \\(f_n \\to f\\) <em>almost everywhere</em> (a.e.) with respect to \\(\\mu\\) if there exists a measurable set \\(E\\) with \\(\\mu(E) = 0\\) such that \\(f_n(x) \\to f(x)\\) for all \\(x \\in X \\setminus E\\). In other notation,
\\[
\\mu\\Big(\\{x \\in X : f_n(x) \\not\\to f(x)\\}\\Big) = 0.
\\]
</div>

<p>Almost everywhere convergence relaxes pointwise convergence by allowing the limit to fail on a null set. In many situations, null sets are negligible for integration, so a.e. convergence is the natural notion in measure theory.</p>

<h3>Reformulation via Limsup</h3>

<p>The set where convergence fails can be written explicitly. We have \\(f_n(x) \\not\\to f(x)\\) if and only if there exists \\(\\varepsilon > 0\\) such that \\(|f_n(x) - f(x)| \\ge \\varepsilon\\) for infinitely many \\(n\\). Therefore:</p>

\\[
\\{x : f_n(x) \\not\\to f(x)\\} = \\bigcup_{k=1}^{\\infty} \\limsup_{n \\to \\infty} \\Big\\{x : |f_n(x) - f(x)| \\ge \\tfrac{1}{k}\\Big\\}
\\]

<p>where \\(\\limsup_{n} A_n = \\bigcap_{N=1}^{\\infty} \\bigcup_{n=N}^{\\infty} A_n\\) is the set of points belonging to infinitely many \\(A_n\\). So \\(f_n \\to f\\) a.e. if and only if for every \\(k \\ge 1\\),</p>

\\[
\\mu\\bigg(\\bigcap_{N=1}^{\\infty} \\bigcup_{n=N}^{\\infty} \\Big\\{x : |f_n(x) - f(x)| \\ge \\tfrac{1}{k}\\Big\\}\\bigg) = 0.
\\]

<h3>Pointwise vs. A.E.: The Relationship</h3>

<div class="theorem">
<strong>Proposition 7.3.</strong>
<ol>
<li>If \\(f_n \\to f\\) pointwise, then \\(f_n \\to f\\) a.e. (the exceptional set is empty).</li>
<li>The converse is false: a.e. convergence does not imply pointwise convergence.</li>
<li>If \\(f_n \\to f\\) a.e., then there exists a function \\(g\\) with \\(g = f\\) a.e. and a subsequence \\(f_{n_k}\\) such that \\(f_{n_k} \\to g\\) pointwise on the complement of a null set.</li>
</ol>
</div>

<p>In practice, on \\(\\mathbb{R}^n\\) with Lebesgue measure, a.e. convergence is the workhorse notion. We rarely care about what happens on a single point.</p>
`,
            visualizations: [
                {
                    id: 'ch07-viz-pw-convergence',
                    title: 'Pointwise Convergence: \\(f_n(x) = x^n\\) on \\([0,1]\\)',
                    description: 'Drag the slider to increase \\(n\\). Observe how \\(f_n\\) converges to 0 on \\([0,1)\\) but stays 1 at \\(x = 1\\).',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 60, originY: 300, scale: 440
                        });
                        let n = 1;
                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            // axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 300); ctx.lineTo(520, 300); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 300); ctx.lineTo(60, 20); ctx.stroke();
                            // tick marks
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('0', 60, 305);
                            ctx.fillText('1', 500, 305);
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('1', 52, 300 - 440 * 1);
                            ctx.fillText('0', 52, 300);
                            // limit function
                            ctx.strokeStyle = viz.colors.red + '66'; ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(60, 300); ctx.lineTo(499, 300); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(500, 300 - 440, 5, 0, Math.PI * 2); ctx.fill();
                            // f_n
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (let i = 0; i <= 200; i++) {
                                const x = i / 200;
                                const y = Math.pow(x, n);
                                const px = 60 + x * 440;
                                const py = 300 - y * 440;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            // label
                            ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                            ctx.fillText('n = ' + n, 400, 280);
                            ctx.fillStyle = viz.colors.red; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Limit function', 100, 290);
                        };
                        draw();
                        VizEngine.createSlider(controls, 'n', 1, 50, 1, 1, v => { n = Math.round(v); draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(f_n(x) = \\frac{nx}{1 + nx}\\) for \\(x \\in [0, 2]\\). Find the pointwise limit \\(f(x) = \\lim_{n \\to \\infty} f_n(x)\\). Is the convergence pointwise on \\([0,2]\\)?',
                    hint: 'Consider the cases \\(x = 0\\) and \\(x > 0\\) separately. For \\(x > 0\\), divide numerator and denominator by \\(n\\).',
                    solution: 'For \\(x = 0\\): \\(f_n(0) = 0\\) for all \\(n\\), so \\(f(0) = 0\\). For \\(x > 0\\): \\(f_n(x) = \\frac{nx}{1+nx} = \\frac{x}{1/n + x} \\to \\frac{x}{x} = 1\\). So \\(f(x) = \\mathbf{1}_{(0,2]}(x)\\), and the convergence is pointwise on \\([0,2]\\). Note that the limit is discontinuous at 0 even though each \\(f_n\\) is continuous.'
                },
                {
                    question: 'Let \\(f_n = \\mathbf{1}_{\\{1/n\\}}\\) on \\([0,1]\\) with Lebesgue measure. Does \\(f_n \\to 0\\) a.e.? Does \\(f_n \\to 0\\) pointwise?',
                    hint: 'At \\(x = 0\\), \\(f_n(0) = 0\\) for all \\(n\\). For \\(x > 0\\), eventually \\(1/n \\ne x\\).',
                    solution: 'For every \\(x \\in [0,1]\\), eventually \\(1/n \\ne x\\) (for \\(n > 1/x\\) when \\(x > 0\\); and \\(f_n(0) = 0\\) always). So \\(f_n(x) \\to 0\\) for all \\(x\\), i.e., \\(f_n \\to 0\\) pointwise. Since pointwise convergence implies a.e. convergence, \\(f_n \\to 0\\) a.e. as well.'
                },
                {
                    question: 'Give an example of a sequence \\(f_n\\) on \\([0,1]\\) that converges to 0 almost everywhere but not pointwise everywhere.',
                    hint: 'Modify the limit at a single point.',
                    solution: 'Let \\(f_n(x) = 0\\) for \\(x \\ne 0\\) and \\(f_n(0) = 1\\) for all \\(n\\). Then \\(f_n \\to 0\\) pointwise on \\((0,1]\\), but \\(f_n(0) = 1 \\not\\to 0\\). The failure set \\(\\{0\\}\\) has Lebesgue measure zero, so \\(f_n \\to 0\\) a.e.'
                }
            ]
        },

        // ===== SECTION 2 =====
        {
            id: 'ch07-sec02',
            title: 'Convergence in Measure',
            content: `

<p class="section-bridge"><em>Pointwise convergence can be "invisible" to the integral: the typewriter sequence converges in measure but not pointwise. Convergence in measure captures a weaker but often more natural notion: the "bad set" where \\(f_n\\) and \\(f\\) differ by more than \\(\\varepsilon\\) shrinks to nothing.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define convergence in measure, present the typewriter sequence as the canonical counterexample, and prove that a.e. convergence on finite measure spaces implies convergence in measure.</p>

<h2>7.2 Convergence in Measure</h2>

<p>Almost everywhere convergence asks that the "bad" set where convergence fails is null. Convergence in measure instead asks that for each fixed tolerance \\(\\varepsilon > 0\\), the measure of the set where \\(|f_n - f|\\) exceeds \\(\\varepsilon\\) tends to zero. This is a weaker condition that turns out to be extremely useful.</p>

<h3>Definition</h3>

<div class="definition">
<strong>Definition 7.4 (Convergence in Measure).</strong>
Let \\((X, \\mathcal{A}, \\mu)\\) be a measure space, and let \\(f_n, f\\) be measurable functions that are finite a.e. We say \\(f_n \\to f\\) <em>in measure</em> if for every \\(\\varepsilon > 0\\),
\\[
\\lim_{n \\to \\infty} \\mu\\Big(\\{x \\in X : |f_n(x) - f(x)| \\ge \\varepsilon\\}\\Big) = 0.
\\]
</div>

<p>Sometimes this is called "convergence in probability" in the probability context. The key intuition: the "bad region" where \\(f_n\\) differs from \\(f\\) by more than \\(\\varepsilon\\) shrinks in measure, but individual points might misbehave infinitely often.</p>

<h3>The Typewriter Sequence</h3>

<p>The most important example showing that convergence in measure does not imply a.e. convergence is the <em>typewriter sequence</em> (also called the "sliding bumps" or "traveling wave").</p>

<p>Define \\(f_n\\) on \\([0,1]\\) as follows. Enumerate intervals \\([0, 1/2], [1/2, 1], [0, 1/3], [1/3, 2/3], [2/3, 1], [0, 1/4], \\ldots\\). The \\(n\\)-th function \\(f_n\\) is the indicator of the \\(n\\)-th interval in this list. Since the interval lengths tend to 0, for each \\(\\varepsilon > 0\\),</p>

\\[
\\mu(\\{|f_n| \\ge \\varepsilon\\}) = \\text{length of the } n\\text{-th interval} \\to 0.
\\]

<p>So \\(f_n \\to 0\\) in measure. But for every \\(x \\in [0,1]\\), \\(f_n(x) = 1\\) for infinitely many \\(n\\) (and \\(f_n(x) = 0\\) for infinitely many \\(n\\)), so \\(f_n(x) \\not\\to 0\\) for any \\(x\\). In particular, \\(f_n\\) does not converge to 0 almost everywhere.</p>

<div class="viz-placeholder" data-viz="ch07-viz-typewriter"></div>

<h3>A.E. Convergence vs. Convergence in Measure</h3>

<p>The relationship between a.e. convergence and convergence in measure is subtle:</p>

<div class="theorem">
<strong>Proposition 7.5.</strong>
<ol>
<li><strong>A.e. convergence does not imply convergence in measure in general.</strong> For example, \\(f_n = \\mathbf{1}_{[n, n+1]}\\) on \\(\\mathbb{R}\\) converges to 0 a.e. (in fact pointwise), but \\(\\mu(\\{|f_n| \\ge 1\\}) = 1\\) for all \\(n\\).</li>
<li><strong>On finite measure spaces, a.e. convergence implies convergence in measure.</strong> This follows from Egorov's theorem (see Section 5).</li>
<li><strong>Convergence in measure does not imply a.e. convergence.</strong> The typewriter sequence is the standard counterexample.</li>
</ol>
</div>

<div class="theorem">
<strong>Theorem 7.6 (A.e. implies in measure on finite measure spaces).</strong>
Let \\(\\mu(X) < \\infty\\). If \\(f_n \\to f\\) a.e., then \\(f_n \\to f\\) in measure.
</div>

<p><em>Proof sketch.</em> Let \\(E_n(\\varepsilon) = \\{x : |f_n(x) - f(x)| \\ge \\varepsilon\\}\\). Define \\(A_N = \\bigcup_{n \\ge N} E_n(\\varepsilon)\\). Since \\(f_n \\to f\\) a.e., \\(\\mu(\\bigcap_N A_N) = 0\\). Since \\(A_N \\downarrow\\) and \\(\\mu(A_1) \\le \\mu(X) < \\infty\\), continuity from above gives \\(\\mu(A_N) \\to 0\\). Since \\(E_N(\\varepsilon) \\subset A_N\\), we get \\(\\mu(E_N(\\varepsilon)) \\to 0\\). \\(\\square\\)</p>

<p>The finiteness of \\(\\mu(X)\\) is essential: on \\(\\mathbb{R}\\) with Lebesgue measure, the "escaping bump" \\(\\mathbf{1}_{[n,n+1]}\\) converges pointwise to 0 but not in measure.</p>
`,
            visualizations: [
                {
                    id: 'ch07-viz-typewriter',
                    title: 'The Typewriter Sequence',
                    description: 'Step through the typewriter sequence on \\([0,1]\\). Each \\(f_n\\) is the indicator of an interval. The intervals sweep left to right with decreasing width, so \\(f_n \\to 0\\) in measure, but every point is hit infinitely often.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 300,
                            originX: 60, originY: 240, scale: 440
                        });
                        // Build the typewriter sequence of intervals
                        const intervals = [];
                        for (let k = 2; k <= 60; k++) {
                            for (let j = 0; j < k; j++) {
                                intervals.push([j / k, (j + 1) / k]);
                            }
                        }
                        let idx = 0;
                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            // axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 240); ctx.lineTo(520, 240); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 240); ctx.lineTo(60, 40); ctx.stroke();
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('0', 60, 245);
                            ctx.fillText('1', 500, 245);
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('1', 52, 240 - 160);
                            // shaded interval
                            const [a, b] = intervals[idx];
                            const px1 = 60 + a * 440;
                            const px2 = 60 + b * 440;
                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.fillRect(px1, 240 - 160, px2 - px1, 160);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            // draw the indicator function
                            ctx.moveTo(60, 240); ctx.lineTo(px1, 240);
                            ctx.lineTo(px1, 240 - 160); ctx.lineTo(px2, 240 - 160);
                            ctx.lineTo(px2, 240); ctx.lineTo(500, 240);
                            ctx.stroke();
                            // info
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('n = ' + (idx + 1) + '    Interval: [' + a.toFixed(3) + ', ' + b.toFixed(3) + ']', 70, 50);
                            ctx.fillStyle = viz.colors.teal; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Width = ' + (b - a).toFixed(4), 70, 70);
                        };
                        draw();
                        VizEngine.createSlider(controls, 'n', 1, intervals.length, 1, 1, v => { idx = Math.round(v) - 1; draw(); });
                        VizEngine.createButton(controls, 'Animate', () => {
                            let step = 0;
                            const anim = setInterval(() => {
                                idx = step % intervals.length;
                                draw();
                                step++;
                                if (step >= Math.min(intervals.length, 200)) clearInterval(anim);
                            }, 100);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that \\(f_n \\to f\\) in measure if and only if every subsequence of \\(\\{f_n\\}\\) has a further subsequence that converges to \\(f\\) in measure.',
                    hint: 'The forward direction is trivial. For the converse, argue by contradiction: if \\(f_n \\not\\to f\\) in measure, extract a subsequence staying away from 0.',
                    solution: 'Forward: If \\(f_n \\to f\\) in measure, then every subsequence \\(f_{n_k} \\to f\\) in measure, and any further subsequence also converges. Converse: Suppose \\(f_n \\not\\to f\\) in measure. Then there exist \\(\\varepsilon_0 > 0\\), \\(\\delta_0 > 0\\), and a subsequence \\(f_{n_k}\\) such that \\(\\mu(\\{|f_{n_k} - f| \\ge \\varepsilon_0\\}) \\ge \\delta_0\\) for all \\(k\\). No further subsequence of \\(f_{n_k}\\) can converge to \\(f\\) in measure, contradicting the hypothesis.'
                },
                {
                    question: 'Let \\(f_n = n \\cdot \\mathbf{1}_{[0, 1/n]}\\) on \\([0,1]\\). Show that \\(f_n \\to 0\\) in measure but \\(\\|f_n\\|_{L^1} = 1\\) for all \\(n\\).',
                    hint: 'For convergence in measure, compute \\(\\mu(\\{|f_n| \\ge \\varepsilon\\})\\). For the norm, integrate directly.',
                    solution: 'For \\(\\varepsilon > 0\\): \\(\\{|f_n| \\ge \\varepsilon\\} = [0, 1/n]\\) when \\(n \\ge \\varepsilon\\), so \\(\\mu(\\{|f_n| \\ge \\varepsilon\\}) = 1/n \\to 0\\). Thus \\(f_n \\to 0\\) in measure. But \\(\\int_0^1 |f_n| \\, dx = n \\cdot (1/n) = 1\\) for all \\(n\\). This shows convergence in measure does not imply \\(L^1\\) convergence.'
                },
                {
                    question: 'Let \\(f_n = \\mathbf{1}_{[n, n+1]}\\) on \\((\\mathbb{R}, \\mathcal{L}, m)\\). Show \\(f_n \\to 0\\) pointwise but \\(f_n \\not\\to 0\\) in measure.',
                    hint: 'For pointwise: fix \\(x\\) and find \\(N\\). For measure: compute \\(m(\\{|f_n| \\ge 1\\})\\).',
                    solution: 'Pointwise: For any \\(x \\in \\mathbb{R}\\), \\(x \\notin [n, n+1]\\) for all \\(n > |x|\\), so \\(f_n(x) = 0\\) eventually, giving \\(f_n \\to 0\\) pointwise. In measure: \\(m(\\{|f_n| \\ge 1\\}) = m([n, n+1]) = 1\\) for all \\(n\\), so \\(m(\\{|f_n| \\ge 1\\}) \\not\\to 0\\). This shows a.e. convergence (even pointwise convergence) on an infinite measure space does not imply convergence in measure.'
                }
            ]
        },

        // ===== SECTION 3 =====
        {
            id: 'ch07-sec03',
            title: 'Lp Convergence',
            content: `

<p class="section-bridge"><em>When we equip the space of integrable functions with the \\(L^p\\) norm, a new mode of convergence appears: \\(L^p\\) convergence measures functions being close "on average" in the \\(p\\)-th power sense. This is stronger than convergence in measure but does not imply pointwise convergence.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define \\(L^p\\) convergence, show that it implies convergence in measure, and exhibit sequences that converge in measure but not in \\(L^p\\) (tall thin spikes).</p>

<h2>7.3 \\(L^p\\) Convergence</h2>

<p>While pointwise and a.e. convergence concern the behavior at individual points, \\(L^p\\) convergence measures how close functions are in an averaged, integral sense. This mode of convergence is central to functional analysis and applications.</p>

<h3>Definition</h3>

<div class="definition">
<strong>Definition 7.7 (\\(L^p\\) Convergence).</strong>
Let \\(1 \\le p < \\infty\\). We say \\(f_n \\to f\\) in \\(L^p\\) (or in \\(p\\)-th mean) if \\(f_n, f \\in L^p(\\mu)\\) and
\\[
\\|f_n - f\\|_p = \\left(\\int_X |f_n - f|^p \\, d\\mu \\right)^{1/p} \\to 0.
\\]
For \\(p = \\infty\\), \\(f_n \\to f\\) in \\(L^\\infty\\) means \\(\\|f_n - f\\|_\\infty = \\text{ess sup}_{x}|f_n(x) - f(x)| \\to 0\\).
</div>

<p>\\(L^\\infty\\) convergence is also called <em>uniform convergence almost everywhere</em> &mdash; it requires that the functions become uniformly close outside a null set.</p>

<h3>\\(L^p\\) Convergence Implies Convergence in Measure</h3>

<div class="theorem">
<strong>Theorem 7.8.</strong>
If \\(f_n \\to f\\) in \\(L^p\\) for some \\(1 \\le p \\le \\infty\\), then \\(f_n \\to f\\) in measure.
</div>

<p><em>Proof (for \\(1 \\le p < \\infty\\)).</em> By Chebyshev's (Markov's) inequality:
\\[
\\mu\\Big(\\{|f_n - f| \\ge \\varepsilon\\}\\Big) \\le \\frac{1}{\\varepsilon^p} \\int_X |f_n - f|^p \\, d\\mu = \\frac{\\|f_n - f\\|_p^p}{\\varepsilon^p} \\to 0.
\\]
\\(\\square\\)</p>

<h3>Important Counterexamples</h3>

<p>The converse fails: convergence in measure does not imply \\(L^p\\) convergence. The issue is that the \\(L^p\\) norm can remain large even as the support shrinks.</p>

<div class="example">
<strong>Example 7.9 (Tall thin spikes).</strong>
Let \\(f_n = n^{1/p} \\cdot \\mathbf{1}_{[0, 1/n]}\\) on \\([0,1]\\). Then \\(\\mu(\\{|f_n| \\ge \\varepsilon\\}) \\le 1/n \\to 0\\), so \\(f_n \\to 0\\) in measure. But \\(\\|f_n\\|_p^p = n \\cdot (1/n) = 1\\), so \\(f_n \\not\\to 0\\) in \\(L^p\\).
</div>

<div class="viz-placeholder" data-viz="ch07-viz-lp-spike"></div>

<h3>\\(L^p\\) Convergence Does Not Imply A.E. Convergence</h3>

<p>The typewriter sequence provides a counterexample. One can check that \\(\\|f_n\\|_p^p\\) equals the length of the \\(n\\)-th interval, which tends to 0. So the typewriter sequence converges in \\(L^p\\) (for all \\(p < \\infty\\)) but not a.e.</p>

<h3>A.E. Convergence Does Not Imply \\(L^p\\) Convergence</h3>

<p>Consider \\(f_n = n \\cdot \\mathbf{1}_{[0, 1/n^2]}\\) on \\([0,1]\\). Then \\(f_n \\to 0\\) a.e. (even pointwise), but \\(\\|f_n\\|_1 = n \\cdot (1/n^2) = 1/n \\to 0\\). Wait &mdash; that actually converges in \\(L^1\\)! So let us use \\(f_n = n \\cdot \\mathbf{1}_{[0, 1/n]}\\): then \\(f_n(x) \\to 0\\) for \\(x > 0\\), but \\(\\|f_n\\|_1 = 1\\). So a.e. convergence alone does not imply \\(L^1\\) convergence.</p>

<div class="theorem">
<strong>Remark 7.10.</strong>
What fails is <em>uniform integrability</em>. Recall from Chapter 6 that the Dominated Convergence Theorem provides a sufficient condition: if \\(|f_n| \\le g \\in L^p\\) and \\(f_n \\to f\\) a.e., then \\(f_n \\to f\\) in \\(L^p\\). Without such a dominating function, the \\(L^p\\) norms can behave wildly.
</div>
`,
            visualizations: [
                {
                    id: 'ch07-viz-lp-spike',
                    title: 'Tall Thin Spikes: Convergence in Measure but Not in \\(L^p\\)',
                    description: 'The functions \\(f_n = n^{1/p} \\cdot \\mathbf{1}_{[0,1/n]}\\) shrink in support but grow in height. They converge to 0 in measure, but \\(\\|f_n\\|_p = 1\\) for all \\(n\\).',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 60, originY: 320, scale: 440
                        });
                        let n = 2;
                        let p = 1;
                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            const maxH = 280;
                            const height = Math.pow(n, 1 / p);
                            const dispH = Math.min(height / 12 * maxH, maxH);
                            const width = 1 / n;
                            const dispW = width * 440;
                            // axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 320); ctx.lineTo(520, 320); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 320); ctx.lineTo(60, 20); ctx.stroke();
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('0', 60, 325);
                            ctx.fillText('1', 500, 325);
                            // spike
                            ctx.fillStyle = viz.colors.orange + '55';
                            ctx.fillRect(60, 320 - dispH, Math.max(dispW, 2), dispH);
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(60, 320);
                            ctx.lineTo(60, 320 - dispH);
                            ctx.lineTo(60 + Math.max(dispW, 2), 320 - dispH);
                            ctx.lineTo(60 + Math.max(dispW, 2), 320);
                            ctx.stroke();
                            // info
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('n = ' + n + ',  p = ' + p.toFixed(1), 300, 40);
                            ctx.fillStyle = viz.colors.orange; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Height = n^(1/p) = ' + height.toFixed(2), 300, 60);
                            ctx.fillText('Width = 1/n = ' + width.toFixed(4), 300, 78);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('||f_n||_p = 1  (always!)', 300, 100);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('mu({|f_n| >= eps}) = 1/n = ' + width.toFixed(4), 300, 120);
                        };
                        draw();
                        VizEngine.createSlider(controls, 'n', 2, 100, 2, 1, v => { n = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'p', 1, 4, 1, 0.5, v => { p = v; draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that \\(L^\\infty\\) convergence implies \\(L^p\\) convergence on a finite measure space, for every \\(1 \\le p < \\infty\\).',
                    hint: 'Use the inequality \\(\\|g\\|_p \\le \\mu(X)^{1/p} \\|g\\|_\\infty\\).',
                    solution: 'Let \\(\\mu(X) < \\infty\\). If \\(\\|f_n - f\\|_\\infty \\to 0\\), then \\(\\|f_n - f\\|_p^p = \\int |f_n - f|^p \\, d\\mu \\le \\|f_n - f\\|_\\infty^p \\cdot \\mu(X)\\). So \\(\\|f_n - f\\|_p \\le \\mu(X)^{1/p} \\|f_n - f\\|_\\infty \\to 0\\).'
                },
                {
                    question: 'Give an example on \\([0,1]\\) of a sequence \\(f_n \\to 0\\) in \\(L^1\\) but \\(f_n \\not\\to 0\\) in \\(L^2\\).',
                    hint: 'Make the height grow fast enough that the \\(L^2\\) norm does not vanish while the \\(L^1\\) norm does.',
                    solution: 'Let \\(f_n = n \\cdot \\mathbf{1}_{[0, 1/n^3]}\\). Then \\(\\|f_n\\|_1 = n \\cdot (1/n^3) = 1/n^2 \\to 0\\), so \\(f_n \\to 0\\) in \\(L^1\\). But \\(\\|f_n\\|_2^2 = n^2 \\cdot (1/n^3) = 1/n \\to 0\\) also. So try \\(f_n = n \\cdot \\mathbf{1}_{[0, 1/n^2]}\\): \\(\\|f_n\\|_1 = 1/n \\to 0\\), and \\(\\|f_n\\|_2^2 = n^2/n^2 = 1\\). So \\(f_n \\to 0\\) in \\(L^1\\) but \\(\\|f_n\\|_2 = 1\\) for all \\(n\\).'
                },
                {
                    question: 'Let \\(f_n \\to f\\) in \\(L^p\\) with \\(1 \\le p < \\infty\\). Prove that \\(\\|f_n\\|_p \\to \\|f\\|_p\\).',
                    hint: 'Use the reverse triangle inequality: \\(|\\|f_n\\|_p - \\|f\\|_p| \\le \\|f_n - f\\|_p\\).',
                    solution: 'By the (reverse) Minkowski inequality: \\(|\\|f_n\\|_p - \\|f\\|_p| \\le \\|f_n - f\\|_p \\to 0\\). Therefore \\(\\|f_n\\|_p \\to \\|f\\|_p\\).'
                }
            ]
        },

        // ===== SECTION 4 =====
        {
            id: 'ch07-sec04',
            title: 'Relationships Between Modes',
            content: `

<p class="section-bridge"><em>We now have four modes of convergence: pointwise, a.e., in measure, and in \\(L^p\\). The relationships among them form an intricate web. Understanding which implications hold (and which fail) is essential for choosing the right convergence mode in applications.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Present the complete implication diagram among the modes of convergence, with counterexamples for every arrow that is not present. Special attention to the role of finite measure and dominated convergence.</p>

<h2>7.4 Relationships Between Modes of Convergence</h2>

<p>We now present the complete picture of implications (and non-implications) among the four modes of convergence we have studied. This is one of the most important diagrams in real analysis.</p>

<h3>The Implication Diagram</h3>

<div class="viz-placeholder" data-viz="ch07-viz-implication-diagram"></div>

<p>Here is the summary (assuming \\(\\mu(X) < \\infty\\) where indicated):</p>

<div class="theorem">
<strong>Theorem 7.11 (Implications between modes of convergence).</strong>
<ol>
<li>\\(L^\\infty\\) convergence \\(\\Rightarrow\\) \\(L^p\\) convergence (for \\(p < \\infty\\), if \\(\\mu(X) < \\infty\\)).</li>
<li>\\(L^p\\) convergence \\(\\Rightarrow\\) convergence in measure (via Chebyshev).</li>
<li>A.e. convergence \\(\\Rightarrow\\) convergence in measure (if \\(\\mu(X) < \\infty\\), via Egorov).</li>
<li>Convergence in measure \\(\\Rightarrow\\) existence of an a.e.-convergent subsequence (Riesz).</li>
</ol>
</div>

<h3>What Does NOT Hold</h3>

<p>The following implications are <strong>false</strong> in general:</p>

<table class="styled-table">
<thead><tr><th>Non-implication</th><th>Counterexample</th></tr></thead>
<tbody>
<tr><td>In measure \\(\\not\\Rightarrow\\) a.e.</td><td>Typewriter sequence</td></tr>
<tr><td>In measure \\(\\not\\Rightarrow\\) \\(L^p\\)</td><td>\\(f_n = n^{1/p} \\mathbf{1}_{[0,1/n]}\\)</td></tr>
<tr><td>A.e. \\(\\not\\Rightarrow\\) \\(L^p\\)</td><td>\\(f_n = n \\cdot \\mathbf{1}_{[0,1/n]}\\)</td></tr>
<tr><td>\\(L^p\\) \\(\\not\\Rightarrow\\) a.e.</td><td>Typewriter sequence (also in \\(L^p\\))</td></tr>
<tr><td>A.e. \\(\\not\\Rightarrow\\) in measure (infinite measure)</td><td>\\(f_n = \\mathbf{1}_{[n,n+1]}\\) on \\(\\mathbb{R}\\)</td></tr>
</tbody>
</table>

<h3>The Role of Domination</h3>

<p>Many of the "missing" implications become true under additional hypotheses:</p>

<div class="theorem">
<strong>Theorem 7.12 (Dominated Convergence restores \\(L^p\\)).</strong>
If \\(f_n \\to f\\) a.e. (or in measure) and \\(|f_n| \\le g\\) a.e. for some \\(g \\in L^p\\), then \\(f_n \\to f\\) in \\(L^p\\).
</div>

<p>This is the reason the Dominated Convergence Theorem from Chapter 6 is so powerful: it bridges a.e. convergence and \\(L^p\\) convergence.</p>

<h3>Subsequence Extraction Principle</h3>

<div class="theorem">
<strong>Theorem 7.13.</strong>
If \\(f_n \\to f\\) in \\(L^p\\) (or in measure), then there exists a subsequence \\(f_{n_k} \\to f\\) a.e.
</div>

<p>This is the key compensation: while \\(L^p\\) convergence and convergence in measure are too weak to guarantee a.e. convergence of the full sequence, they always guarantee a.e. convergence along a subsequence.</p>

<div class="theorem">
<strong>Corollary 7.14.</strong>
The limit in measure (when it exists) is unique a.e. If \\(f_n \\to f\\) in measure and \\(f_n \\to g\\) in measure, then \\(f = g\\) a.e.
</div>

<p><em>Proof.</em> Extract a subsequence converging to \\(f\\) a.e. and to \\(g\\) a.e. Since pointwise limits are unique, \\(f = g\\) a.e. \\(\\square\\)</p>
`,
            visualizations: [
                {
                    id: 'ch07-viz-implication-diagram',
                    title: 'Modes of Convergence: Implication Diagram',
                    description: 'Arrows show implications. Dashed arrows require additional conditions. Red crosses mark non-implications.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });
                        const ctx = viz.ctx;
                        const draw = () => {
                            viz.clear();
                            // Box positions (screen coords)
                            const boxes = {
                                'Linfty': { x: 280, y: 40, label: 'L\u221E convergence' },
                                'Lp':     { x: 120, y: 150, label: 'Lp convergence' },
                                'ae':     { x: 440, y: 150, label: 'a.e. convergence' },
                                'meas':   { x: 280, y: 280, label: 'In measure' },
                                'subseq': { x: 280, y: 370, label: 'Subseq. a.e.' }
                            };
                            // Draw boxes
                            for (const key of Object.keys(boxes)) {
                                const b = boxes[key];
                                const w = 140, h = 36;
                                const colors = {
                                    'Linfty': viz.colors.purple,
                                    'Lp': viz.colors.blue,
                                    'ae': viz.colors.green,
                                    'meas': viz.colors.orange,
                                    'subseq': viz.colors.teal
                                };
                                const c = colors[key];
                                ctx.fillStyle = c + '33';
                                ctx.strokeStyle = c;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.roundRect(b.x - w / 2, b.y - h / 2, w, h, 8);
                                ctx.fill(); ctx.stroke();
                                ctx.fillStyle = '#f0f6fc';
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(b.label, b.x, b.y);
                            }
                            // Helper: draw arrow from (x1,y1) to (x2,y2)
                            const drawArrow = (x1, y1, x2, y2, color, dashed, label) => {
                                ctx.strokeStyle = color; ctx.lineWidth = 2;
                                if (dashed) ctx.setLineDash([6, 4]);
                                ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
                                ctx.setLineDash([]);
                                // arrowhead
                                const angle = Math.atan2(y2 - y1, x2 - x1);
                                ctx.fillStyle = color; ctx.beginPath();
                                ctx.moveTo(x2, y2);
                                ctx.lineTo(x2 - 10 * Math.cos(angle - 0.4), y2 - 10 * Math.sin(angle - 0.4));
                                ctx.lineTo(x2 - 10 * Math.cos(angle + 0.4), y2 - 10 * Math.sin(angle + 0.4));
                                ctx.closePath(); ctx.fill();
                                if (label) {
                                    ctx.fillStyle = color; ctx.font = '10px -apple-system,sans-serif';
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
                                    const nx = -(y2 - y1) / Math.sqrt((x2-x1)**2+(y2-y1)**2) * 12;
                                    const ny = (x2 - x1) / Math.sqrt((x2-x1)**2+(y2-y1)**2) * 12;
                                    ctx.fillText(label, mx + nx, my + ny);
                                }
                            };
                            // Solid arrows (true implications)
                            drawArrow(240, 58, 155, 132, viz.colors.purple, true, 'mu(X)<\u221E');
                            drawArrow(320, 58, 405, 132, viz.colors.purple, false, '');
                            drawArrow(120, 168, 240, 265, viz.colors.blue, false, 'Chebyshev');
                            drawArrow(405, 168, 320, 265, viz.colors.green, true, 'mu(X)<\u221E');
                            drawArrow(280, 298, 280, 352, viz.colors.orange, false, 'Riesz');
                            // Cross marks for non-implications
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            // meas -> ae
                            const cx1 = 345, cy1 = 220;
                            ctx.beginPath(); ctx.moveTo(cx1-6, cy1-6); ctx.lineTo(cx1+6, cy1+6); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx1-6, cy1+6); ctx.lineTo(cx1+6, cy1-6); ctx.stroke();
                            ctx.fillStyle = viz.colors.red; ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.fillText('typewriter', cx1 + 10, cy1);
                            // meas -> Lp
                            const cx2 = 210, cy2 = 220;
                            ctx.strokeStyle = viz.colors.red;
                            ctx.beginPath(); ctx.moveTo(cx2-6, cy2-6); ctx.lineTo(cx2+6, cy2+6); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx2-6, cy2+6); ctx.lineTo(cx2+6, cy2-6); ctx.stroke();
                            ctx.fillStyle = viz.colors.red; ctx.textAlign = 'right'; ctx.fillText('tall spikes', cx2 - 10, cy2);
                            // ae -> Lp direct
                            ctx.strokeStyle = viz.colors.red + '88'; ctx.lineWidth = 1.5;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(380, 158); ctx.lineTo(190, 158); ctx.stroke();
                            ctx.setLineDash([]);
                            const cx3 = 285, cy3 = 148;
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(cx3-6, cy3-6); ctx.lineTo(cx3+6, cy3+6); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx3-6, cy3+6); ctx.lineTo(cx3+6, cy3-6); ctx.stroke();
                        };
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that on a finite measure space, if \\(f_n \\to f\\) in measure and \\(|f_n| \\le M\\) a.e. for a constant \\(M\\), then \\(f_n \\to f\\) in \\(L^p\\) for every \\(1 \\le p < \\infty\\).',
                    hint: 'The uniform bound provides the dominating function. Combine convergence in measure with the Dominated Convergence Theorem (via subsequences).',
                    solution: 'Since \\(f_n \\to f\\) in measure, every subsequence has a further subsequence converging a.e. to \\(f\\) (Riesz). Along that further subsequence, \\(|f_{n_k}| \\le M\\) and \\(f_{n_k} \\to f\\) a.e., so by DCT, \\(f_{n_k} \\to f\\) in \\(L^p\\). Since every subsequence of \\(\\|f_n - f\\|_p\\) has a further subsequence converging to 0, the full sequence \\(\\|f_n - f\\|_p \\to 0\\).'
                },
                {
                    question: 'Construct a sequence on \\([0,1]\\) that converges in \\(L^1\\) but not in \\(L^2\\), and converges a.e. but not uniformly.',
                    hint: 'Use a bump of width \\(1/n^2\\) and height \\(n\\).',
                    solution: 'Let \\(f_n = n \\cdot \\mathbf{1}_{[0, 1/n^2]}\\). Then \\(f_n(x) \\to 0\\) for each \\(x > 0\\), and \\(f_n(0) = n \\to \\infty\\), so \\(f_n \\to 0\\) a.e. (failing only at \\(x=0\\)). \\(\\|f_n\\|_1 = n/n^2 = 1/n \\to 0\\), so \\(f_n \\to 0\\) in \\(L^1\\). But \\(\\|f_n\\|_2^2 = n^2/n^2 = 1\\), so \\(f_n \\not\\to 0\\) in \\(L^2\\). Also \\(\\|f_n\\|_\\infty = n \\to \\infty\\), so convergence is not uniform (not even uniform a.e.).'
                },
                {
                    question: 'True or False: If \\(f_n \\to f\\) in \\(L^p\\) and \\(f_n \\to g\\) a.e., then \\(f = g\\) a.e.',
                    hint: 'Extract an a.e. convergent subsequence from the \\(L^p\\)-convergent sequence.',
                    solution: 'True. Since \\(f_n \\to f\\) in \\(L^p\\), there exists a subsequence \\(f_{n_k} \\to f\\) a.e. But \\(f_n \\to g\\) a.e. implies \\(f_{n_k} \\to g\\) a.e. Since a.e. limits are unique, \\(f = g\\) a.e.'
                },
                {
                    question: 'Let \\(f_n \\to f\\) in measure on a \\(\\sigma\\)-finite measure space. Prove that the limit \\(f\\) is unique a.e.',
                    hint: 'If \\(f_n \\to g\\) in measure as well, consider \\(\\{|f - g| \\ge \\varepsilon\\}\\) and the triangle inequality.',
                    solution: 'Suppose \\(f_n \\to f\\) and \\(f_n \\to g\\) in measure. For any \\(\\varepsilon > 0\\), \\(\\{|f - g| \\ge \\varepsilon\\} \\subset \\{|f_n - f| \\ge \\varepsilon/2\\} \\cup \\{|f_n - g| \\ge \\varepsilon/2\\}\\). So \\(\\mu(\\{|f - g| \\ge \\varepsilon\\}) \\le \\mu(\\{|f_n - f| \\ge \\varepsilon/2\\}) + \\mu(\\{|f_n - g| \\ge \\varepsilon/2\\}) \\to 0\\). Hence \\(\\mu(\\{|f - g| \\ge \\varepsilon\\}) = 0\\) for every \\(\\varepsilon > 0\\). Taking \\(\\varepsilon = 1/k\\) and a countable union, \\(\\mu(\\{f \\ne g\\}) = 0\\), i.e., \\(f = g\\) a.e.'
                }
            ]
        },

        // ===== SECTION 5 =====
        {
            id: 'ch07-sec05',
            title: "Egorov & Riesz Subsequence Theorems",
            content: `

<p class="section-bridge"><em>Two classical results fill in the remaining connections. Egorov's theorem (from Chapter 4) bridges a.e. convergence to almost-uniform convergence on finite measure spaces. The Riesz subsequence theorem rescues pointwise information from convergence in measure: every sequence converging in measure has a subsequence converging a.e.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Review Egorov's theorem in the context of the implication diagram, prove the Riesz subsequence theorem, and synthesize the complete picture of modes of convergence.</p>

<h2>7.5 Egorov's Theorem & the Riesz Subsequence Theorem</h2>

<p>This section presents two cornerstone results that bridge different modes of convergence. Egorov's theorem shows that on finite measure spaces, a.e. convergence is "almost" uniform convergence. The Riesz subsequence theorem shows that convergence in measure always yields a.e. convergence along a subsequence.</p>

<h3>Egorov's Theorem</h3>

<div class="theorem">
<strong>Theorem 7.15 (Egorov, 1911).</strong>
Let \\((X, \\mathcal{A}, \\mu)\\) be a finite measure space (\\(\\mu(X) < \\infty\\)), and let \\(f_n, f\\) be measurable functions with \\(f_n \\to f\\) a.e. Then for every \\(\\delta > 0\\), there exists a measurable set \\(A\\) with \\(\\mu(A) < \\delta\\) such that \\(f_n \\to f\\) <em>uniformly</em> on \\(X \\setminus A\\).
</div>

<p>In other words, a.e. convergence on a finite measure space equals "nearly uniform" convergence: uniform except on a set of arbitrarily small measure.</p>

<p><em>Proof.</em> Without loss of generality, assume \\(f_n \\to f\\) everywhere (by removing a null set). For each \\(k, N \\in \\mathbb{N}\\), define
\\[
E_N^k = \\bigcup_{n=N}^{\\infty} \\Big\\{x : |f_n(x) - f(x)| \\ge \\tfrac{1}{k}\\Big\\}.
\\]
Since \\(f_n(x) \\to f(x)\\) for all \\(x\\), we have \\(\\bigcap_{N=1}^{\\infty} E_N^k = \\emptyset\\) for each \\(k\\). Since \\(E_N^k \\downarrow \\emptyset\\) and \\(\\mu(E_1^k) \\le \\mu(X) < \\infty\\), continuity from above gives \\(\\mu(E_N^k) \\to 0\\) as \\(N \\to \\infty\\).</p>

<p>Given \\(\\delta > 0\\), for each \\(k\\) choose \\(N_k\\) such that \\(\\mu(E_{N_k}^k) < \\delta / 2^k\\). Let \\(A = \\bigcup_{k=1}^{\\infty} E_{N_k}^k\\). Then
\\[
\\mu(A) \\le \\sum_{k=1}^{\\infty} \\mu(E_{N_k}^k) < \\sum_{k=1}^{\\infty} \\frac{\\delta}{2^k} = \\delta.
\\]
On \\(X \\setminus A\\): for each \\(k\\), if \\(x \\notin A\\) then \\(x \\notin E_{N_k}^k\\), which means \\(|f_n(x) - f(x)| < 1/k\\) for all \\(n \\ge N_k\\). This is exactly uniform convergence on \\(X \\setminus A\\). \\(\\square\\)</p>

<div class="viz-placeholder" data-viz="ch07-viz-egorov"></div>

<h3>Application: A.E. Implies in Measure on Finite Measure Spaces</h3>

<p>As an immediate corollary of Egorov's theorem:</p>

<div class="theorem">
<strong>Corollary 7.16.</strong>
On a finite measure space, a.e. convergence implies convergence in measure.
</div>

<p><em>Proof.</em> Given \\(\\varepsilon, \\eta > 0\\), apply Egorov with \\(\\delta = \\eta\\) to get \\(A\\) with \\(\\mu(A) < \\eta\\) and \\(f_n \\to f\\) uniformly on \\(X \\setminus A\\). Then for large enough \\(n\\), \\(|f_n(x) - f(x)| < \\varepsilon\\) for all \\(x \\in X \\setminus A\\), so \\(\\{|f_n - f| \\ge \\varepsilon\\} \\subset A\\) and \\(\\mu(\\{|f_n - f| \\ge \\varepsilon\\}) < \\eta\\). \\(\\square\\)</p>

<h3>Necessity of Finite Measure</h3>

<p>Egorov's theorem fails without the finite measure assumption. Consider \\(f_n = \\mathbf{1}_{[n, n+1]}\\) on \\(\\mathbb{R}\\): \\(f_n \\to 0\\) pointwise, but the convergence is not "nearly uniform" &mdash; for any set \\(A\\) of finite measure, there are points in \\(\\mathbb{R} \\setminus A\\) where \\(f_n\\) equals 1.</p>

<h3>The Riesz Subsequence Theorem</h3>

<div class="theorem">
<strong>Theorem 7.17 (Riesz, 1909).</strong>
If \\(f_n \\to f\\) in measure, then there exists a subsequence \\(f_{n_k}\\) such that \\(f_{n_k} \\to f\\) a.e.
</div>

<p><em>Proof.</em> For each \\(k \\ge 1\\), since \\(f_n \\to f\\) in measure, we can find \\(n_k\\) (with \\(n_1 < n_2 < \\cdots\\)) such that
\\[
\\mu\\Big(\\{|f_{n_k} - f| \\ge 2^{-k}\\}\\Big) < 2^{-k}.
\\]
Let \\(A_k = \\{|f_{n_k} - f| \\ge 2^{-k}\\}\\). Then \\(\\sum_{k=1}^{\\infty} \\mu(A_k) < \\infty\\), so by the Borel-Cantelli lemma, \\(\\mu(\\limsup_k A_k) = 0\\). For \\(x \\notin \\limsup_k A_k\\), there exists \\(K\\) such that \\(x \\notin A_k\\) for all \\(k \\ge K\\), i.e., \\(|f_{n_k}(x) - f(x)| < 2^{-k}\\) for all \\(k \\ge K\\). So \\(f_{n_k}(x) \\to f(x)\\). \\(\\square\\)</p>

<div class="viz-placeholder" data-viz="ch07-viz-riesz-subseq"></div>

<h3>Putting It All Together</h3>

<p>The combined picture for a <strong>finite measure space</strong>:</p>

<div class="theorem">
<strong>Summary.</strong>
\\[
\\text{Uniform a.e.} \\;\\Rightarrow\\; L^p \\;\\Rightarrow\\; \\text{in measure} \\;\\Rightarrow\\; \\text{a.e. along a subsequence}
\\]
\\[
\\text{A.e.} \\;\\xrightarrow{\\text{Egorov}}\\; \\text{nearly uniform} \\;\\Rightarrow\\; \\text{in measure} \\;\\xrightarrow{\\text{Riesz}}\\; \\text{a.e. along a subsequence}
\\]
Each arrow is strict: no reverse implication holds without additional hypotheses (such as domination or bounded measure).
</div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 8</div>
    <div class="env-body">
        <p>With the landscape of convergence modes clearly mapped, we are ready to study \\(L^p\\) spaces as complete normed spaces (Banach spaces). Chapter 8 introduces the \\(L^p\\) norm, proves H&ouml;lder's and Minkowski's inequalities, and establishes the Riesz-Fischer theorem: \\(L^p\\) is complete. Completeness is what makes \\(L^p\\) spaces the natural setting for analysis and PDEs.</p>
    </div>
</div>

`,
            visualizations: [
                {
                    id: 'ch07-viz-egorov',
                    title: "Egorov's Theorem Visualized",
                    description: 'On \\([0,1]\\), the sequence \\(f_n(x) = x^n\\) converges to 0 on \\([0,1)\\). Egorov says: remove \\([1-\\delta, 1]\\) and convergence is uniform on the rest. Drag \\(\\delta\\) to see.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 360,
                            originX: 60, originY: 300, scale: 440
                        });
                        let delta = 0.1;
                        let nShow = 10;
                        const draw = () => {
                            viz.clear();
                            const ctx = viz.ctx;
                            // axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 300); ctx.lineTo(520, 300); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 300); ctx.lineTo(60, 20); ctx.stroke();
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('0', 60, 305);
                            ctx.fillText('1', 500, 305);
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('1', 52, 300 - 440);
                            // shade the "removed" set [1-delta, 1]
                            const removeStart = 60 + (1 - delta) * 440;
                            ctx.fillStyle = viz.colors.red + '22';
                            ctx.fillRect(removeStart, 20, 500 - removeStart, 280);
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(removeStart, 20); ctx.lineTo(removeStart, 300); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.red; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('A (removed)', (removeStart + 500) / 2, 25);
                            ctx.fillText('mu(A) = ' + delta.toFixed(2), (removeStart + 500) / 2, 40);
                            // draw several f_n on [0, 1-delta]
                            const endpoint = 1 - delta;
                            for (let k = 1; k <= nShow; k++) {
                                const n = k * 3;
                                const alpha = Math.max(0.15, 1 - k / (nShow + 2));
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.globalAlpha = alpha;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (let i = 0; i <= 200; i++) {
                                    const x = endpoint * i / 200;
                                    const y = Math.pow(x, n);
                                    const px = 60 + x * 440;
                                    const py = 300 - y * 440;
                                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }
                            ctx.globalAlpha = 1;
                            // Sup on [0, 1-delta]
                            const supVal = Math.pow(endpoint, 3);
                            ctx.fillStyle = viz.colors.teal; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('On [0, ' + endpoint.toFixed(2) + ']: sup x^n -> 0 (uniform!)', 70, 50);
                            ctx.fillText('sup |f_3(x)| on this set = ' + supVal.toFixed(4), 70, 68);
                        };
                        draw();
                        VizEngine.createSlider(controls, 'delta', 0.01, 0.5, 0.1, 0.01, v => { delta = v; draw(); });
                        VizEngine.createSlider(controls, 'curves', 1, 20, 10, 1, v => { nShow = Math.round(v); draw(); });
                        return viz;
                    }
                },
                {
                    id: 'ch07-viz-riesz-subseq',
                    title: 'Riesz Subsequence Extraction',
                    description: 'From a sequence converging in measure, we pick \\(n_k\\) so that \\(\\mu(\\{|f_{n_k} - f| \\ge 2^{-k}\\}) < 2^{-k}\\). By Borel-Cantelli, the subsequence converges a.e.',
                    setup(container, controls) {
                        const viz = new VizEngine(container, {
                            width: 560, height: 340,
                            originX: 0, originY: 0, scale: 1
                        });
                        const ctx = viz.ctx;
                        let maxK = 8;
                        const draw = () => {
                            viz.clear();
                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Riesz Extraction: choosing n_k with mu(A_k) < 2^(-k)', 280, 15);
                            // Draw bars for each k
                            const barX = 60;
                            const barW = 440;
                            const rowH = 34;
                            const startY = 50;
                            for (let k = 1; k <= maxK; k++) {
                                const y = startY + (k - 1) * rowH;
                                const threshold = Math.pow(2, -k);
                                const badWidth = threshold * barW;
                                // background bar [0,1]
                                ctx.fillStyle = viz.colors.grid;
                                ctx.fillRect(barX, y, barW, 22);
                                // "bad set" A_k
                                ctx.fillStyle = viz.colors.red + '66';
                                ctx.fillRect(barX, y, badWidth, 22);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1;
                                ctx.strokeRect(barX, y, badWidth, 22);
                                // labels
                                ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText('k=' + k, barX - 8, y + 11);
                                ctx.textAlign = 'left';
                                ctx.fillStyle = viz.colors.orange; ctx.font = '10px -apple-system,sans-serif';
                                ctx.fillText('mu(A_k) < ' + threshold.toFixed(4), barX + barW + 8, y + 11);
                            }
                            // sum line
                            const sumY = startY + maxK * rowH + 5;
                            ctx.fillStyle = viz.colors.teal; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            const totalBound = 1 - Math.pow(2, -maxK);
                            ctx.fillText('Sum mu(A_k) < ' + totalBound.toFixed(4) + ' < infinity  =>  Borel-Cantelli: mu(lim sup A_k) = 0', 280, sumY);
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.fillText('Therefore f_{n_k} -> f  a.e.', 280, sumY + 20);
                        };
                        draw();
                        VizEngine.createSlider(controls, 'k max', 3, 8, 8, 1, v => { maxK = Math.round(v); draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "State and prove Egorov's theorem for the special case \\(f_n(x) = x^n\\) on \\([0,1]\\). Given \\(\\delta > 0\\), find an explicit set \\(A\\) with \\(\\mu(A) < \\delta\\) such that \\(f_n \\to 0\\) uniformly on \\([0,1] \\setminus A\\).",
                    hint: 'Take \\(A = [1 - \\delta, 1]\\). Compute \\(\\sup_{x \\in [0, 1-\\delta]} x^n\\).',
                    solution: "Take \\(A = [1 - \\delta, 1]\\), so \\(\\mu(A) = \\delta\\). On \\([0, 1-\\delta]\\), we have \\(\\sup_{x \\in [0,1-\\delta]} |x^n| = (1-\\delta)^n \\to 0\\) as \\(n \\to \\infty\\). So \\(f_n \\to 0\\) uniformly on \\([0, 1-\\delta] = [0,1] \\setminus A\\). This illustrates Egorov's theorem: by removing a set of measure \\(\\delta\\) (near the 'bad point' \\(x=1\\)), convergence becomes uniform."
                },
                {
                    question: 'Prove the Riesz subsequence theorem: if \\(f_n \\to f\\) in measure, then there exists a subsequence \\(f_{n_k} \\to f\\) a.e.',
                    hint: 'Choose \\(n_k\\) so that \\(\\mu(\\{|f_{n_k} - f| \\ge 2^{-k}\\}) < 2^{-k}\\), then apply Borel-Cantelli.',
                    solution: 'For each \\(k\\), since \\(\\mu(\\{|f_n - f| \\ge 2^{-k}\\}) \\to 0\\), choose \\(n_k > n_{k-1}\\) with \\(\\mu(\\{|f_{n_k} - f| \\ge 2^{-k}\\}) < 2^{-k}\\). Let \\(A_k = \\{|f_{n_k} - f| \\ge 2^{-k}\\}\\). Then \\(\\sum \\mu(A_k) < \\sum 2^{-k} = 1 < \\infty\\). By Borel-Cantelli, \\(\\mu(\\limsup A_k) = 0\\). If \\(x \\notin \\limsup A_k\\), then \\(x \\in A_k\\) for only finitely many \\(k\\), so for large \\(k\\), \\(|f_{n_k}(x) - f(x)| < 2^{-k} \\to 0\\). Thus \\(f_{n_k} \\to f\\) a.e.'
                },
                {
                    question: 'Show by example that the subsequence in the Riesz theorem cannot in general be chosen independently of \\(f\\) (i.e., you cannot find a "universal" subsequence that works for all limit functions simultaneously).',
                    hint: 'Consider two different sequences converging in measure to different limits, but sharing indices.',
                    solution: 'Consider two sequences: \\(f_n = \\mathbf{1}_{[0, 1/n]}\\) converges in measure to 0, and \\(g_n = 1 - \\mathbf{1}_{[0, 1/n]}\\) converges in measure to 1. Any fixed subsequence \\(n_k\\) extracts a.e.-convergent subsequences for each, but if we had a "universal" subsequence \\(n_k\\) that worked before knowing the limit, it would need to make \\(f_{n_k} \\to 0\\) a.e. and \\(g_{n_k} \\to 1\\) a.e. simultaneously. In the typewriter case, different subsequences converge a.e. to different functions on different null-set complements, showing the subsequence depends on the specific sequence and limit.'
                },
                {
                    question: "Give an example showing that Egorov's theorem fails if \\(\\mu(X) = \\infty\\).",
                    hint: 'Use an "escaping bump" on \\(\\mathbb{R}\\).',
                    solution: 'On \\((\\mathbb{R}, m)\\), let \\(f_n = \\mathbf{1}_{[n, n+1]}\\). Then \\(f_n \\to 0\\) pointwise. But for any \\(A\\) with \\(m(A) < 1\\), \\(\\mathbb{R} \\setminus A\\) has infinite measure and must intersect \\([n, n+1]\\) for infinitely many \\(n\\). So on \\(\\mathbb{R} \\setminus A\\), \\(\\sup_x |f_n(x)| = 1\\) for infinitely many \\(n\\), and convergence is not uniform on \\(\\mathbb{R} \\setminus A\\). No finite-measure removal suffices.'
                },
                {
                    question: 'Prove: If \\(f_n \\to f\\) in measure and \\(f_n \\to g\\) a.e., then \\(f = g\\) a.e.',
                    hint: 'Extract a subsequence from the in-measure convergence that converges a.e.',
                    solution: 'By Riesz, extract \\(f_{n_k} \\to f\\) a.e. Since \\(f_n \\to g\\) a.e., also \\(f_{n_k} \\to g\\) a.e. Since pointwise limits are unique, \\(f = g\\) a.e.'
                }
            ]
        }
    ]
});
