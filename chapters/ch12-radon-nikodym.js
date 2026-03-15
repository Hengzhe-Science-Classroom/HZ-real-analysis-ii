window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: 'The Radon-Nikodym Theorem',
    subtitle: 'Absolute continuity, the Radon-Nikodym derivative, and the Lebesgue decomposition.',
    sections: [
        // ============================================================
        // SECTION 1: Absolute Continuity
        // ============================================================
        {
            id: 'ch12-sec01',
            title: 'Absolute Continuity',
            content: `
<div class="env-block intuition">
    <div class="env-title">Densities Between Measures</div>
    <div class="env-body">
        <p>Chapter 11 introduced signed measures and the structural decompositions (Hahn, Jordan). Now we ask a fundamental question: when can one measure be expressed as an integral against another? The answer, the Radon-Nikodym theorem, is one of the deepest and most widely applied results in measure theory. It tells us that absolute continuity (\\(\\mu(A) = 0 \\Rightarrow \\nu(A) = 0\\)) is precisely the condition for \\(\\nu\\) to have a "density" \\(d\\nu/d\\mu\\) with respect to \\(\\mu\\). This density function connects measure theory to probability (likelihood ratios), statistics (sufficient statistics), and functional analysis (dual spaces of \\(L^p\\)).</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define absolute continuity of measures (\\(\\nu \\ll \\mu\\)), prove the epsilon-delta characterization for finite measures, and distinguish absolute continuity from mutual singularity with examples.</p>
<h2>Absolute Continuity</h2>
<p>Given two measures on the same measurable space, we often want to know when one measure is "controlled" by another. The notion of <strong>absolute continuity</strong> captures this: \\(\\nu\\) is absolutely continuous with respect to \\(\\mu\\) when every \\(\\mu\\)-null set is also a \\(\\nu\\)-null set.</p>

<h3>Definition and Basic Properties</h3>
<div class="env-block definition">
    <div class="env-title">Definition 12.1 (Absolute Continuity)</div>
    <div class="env-body"><p>Let \\(\\mu\\) and \\(\\nu\\) be measures on a measurable space \\((X, \\mathcal{M})\\). We say \\(\\nu\\) is <strong>absolutely continuous</strong> with respect to \\(\\mu\\), written \\(\\nu \\ll \\mu\\), if
    \\[ \\mu(E) = 0 \\implies \\nu(E) = 0 \\]
    for all \\(E \\in \\mathcal{M}\\).</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body"><p>The definition extends to signed measures: if \\(\\nu\\) is a signed measure, then \\(\\nu \\ll \\mu\\) means \\(|\\nu|(E) = 0\\) whenever \\(\\mu(E) = 0\\), where \\(|\\nu|\\) is the total variation of \\(\\nu\\).</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.2</div>
    <div class="env-body"><p>(a) Let \\(\\mu\\) be Lebesgue measure on \\(\\mathbb{R}\\) and define \\(\\nu(E) = \\int_E f \\, d\\mu\\) for a non-negative measurable function \\(f\\). Then \\(\\nu \\ll \\mu\\): if \\(\\mu(E) = 0\\), then \\(\\int_E f \\, d\\mu = 0\\), so \\(\\nu(E) = 0\\).</p>
    <p>(b) Let \\(\\mu\\) be Lebesgue measure and \\(\\nu = \\delta_0\\) (the Dirac measure at 0). Then \\(\\nu \\not\\ll \\mu\\) since \\(\\mu(\\{0\\}) = 0\\) but \\(\\nu(\\{0\\}) = 1\\). Conversely, \\(\\mu \\not\\ll \\nu\\) since \\(\\nu((0,1)) = 0\\) but \\(\\mu((0,1)) = 1\\).</p>
    <p>(c) The counting measure \\(\\mu\\) on \\(\\mathbb{N}\\) has the property that \\(\\nu \\ll \\mu\\) for every measure \\(\\nu\\) on \\(\\mathbb{N}\\), since \\(\\mu(E) = 0\\) only when \\(E = \\emptyset\\).</p></div>
</div>

<h3>The Epsilon-Delta Characterization</h3>
<div class="env-block theorem">
    <div class="env-title">Theorem 12.3 (Equivalent Characterization for Finite Measures)</div>
    <div class="env-body"><p>Let \\(\\mu\\) be a measure and \\(\\nu\\) a <em>finite</em> measure on \\((X, \\mathcal{M})\\). Then \\(\\nu \\ll \\mu\\) if and only if for every \\(\\varepsilon > 0\\) there exists \\(\\delta > 0\\) such that
    \\[ \\mu(E) < \\delta \\implies \\nu(E) < \\varepsilon \\]
    for all \\(E \\in \\mathcal{M}\\).</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p><em>(\\(\\Leftarrow\\))</em> This direction is straightforward. If \\(\\mu(E) = 0\\), then \\(\\mu(E) < \\delta\\) for every \\(\\delta > 0\\), hence \\(\\nu(E) < \\varepsilon\\) for every \\(\\varepsilon > 0\\), giving \\(\\nu(E) = 0\\).</p>
    <p><em>(\\(\\Rightarrow\\))</em> We prove the contrapositive. Suppose the \\(\\varepsilon\\text{-}\\delta\\) condition fails. Then there exists \\(\\varepsilon_0 > 0\\) and sets \\(E_n \\in \\mathcal{M}\\) with \\(\\mu(E_n) < 2^{-n}\\) but \\(\\nu(E_n) \\ge \\varepsilon_0\\). Define \\(F_k = \\bigcup_{n=k}^\\infty E_n\\). Then
    \\[ \\mu(F_k) \\le \\sum_{n=k}^\\infty \\mu(E_n) < \\sum_{n=k}^\\infty 2^{-n} = 2^{1-k}. \\]
    Let \\(F = \\bigcap_{k=1}^\\infty F_k = \\limsup_n E_n\\). Then \\(\\mu(F) \\le \\mu(F_k) < 2^{1-k}\\) for all \\(k\\), so \\(\\mu(F) = 0\\). But since \\(\\nu\\) is finite, by continuity from above,
    \\[ \\nu(F) = \\lim_{k \\to \\infty} \\nu(F_k) \\ge \\limsup_n \\nu(E_n) \\ge \\varepsilon_0 > 0. \\]
    Therefore \\(\\nu \\not\\ll \\mu\\). \\(\\square\\)</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body"><p>The \\(\\varepsilon\\text{-}\\delta\\) characterization can fail when \\(\\nu\\) is not finite. Consider Lebesgue measure \\(\\mu\\) on \\([0,1]\\) and define \\(\\nu(E) = \\int_E x^{-1/2} \\, d\\mu(x)\\). Then \\(\\nu \\ll \\mu\\), but for any \\(\\delta > 0\\) we can find \\(E = (0, \\delta/2)\\) with \\(\\mu(E) < \\delta\\) but \\(\\nu(E) = \\int_0^{\\delta/2} x^{-1/2} \\, dx = \\sqrt{2\\delta}\\), which does not go to zero as \\(\\delta \\to 0\\) fast enough to satisfy the condition for all \\(\\varepsilon\\). The theorem requires \\(\\nu\\) to be finite (or at least \\(\\sigma\\)-finite with appropriate modifications).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-absolute-continuity"></div>

<h3>Mutual Singularity</h3>
<div class="env-block definition">
    <div class="env-title">Definition 12.4 (Mutually Singular Measures)</div>
    <div class="env-body"><p>Two measures \\(\\mu\\) and \\(\\nu\\) on \\((X, \\mathcal{M})\\) are <strong>mutually singular</strong>, written \\(\\mu \\perp \\nu\\), if there exist disjoint sets \\(A, B \\in \\mathcal{M}\\) with \\(A \\cup B = X\\) such that \\(\\mu(B) = 0\\) and \\(\\nu(A) = 0\\).</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.5</div>
    <div class="env-body"><p>(a) Lebesgue measure \\(m\\) and the Dirac measure \\(\\delta_0\\) are mutually singular: take \\(A = \\mathbb{R} \\setminus \\{0\\}\\) and \\(B = \\{0\\}\\).</p>
    <p>(b) The Cantor measure (supported on the Cantor set \\(C\\)) and Lebesgue measure are mutually singular: take \\(A = \\mathbb{R} \\setminus C\\), \\(B = C\\). Then \\(m(C) = 0\\) and the Cantor measure assigns zero to \\(\\mathbb{R} \\setminus C\\).</p></div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 12.6</div>
    <div class="env-body"><p>If \\(\\nu \\ll \\mu\\) and \\(\\nu \\perp \\mu\\), then \\(\\nu = 0\\).</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>Since \\(\\nu \\perp \\mu\\), there exist disjoint \\(A, B\\) with \\(X = A \\cup B\\), \\(\\mu(B) = 0\\), and \\(\\nu(A) = 0\\). Since \\(\\nu \\ll \\mu\\) and \\(\\mu(B) = 0\\), we have \\(\\nu(B) = 0\\). For any \\(E \\in \\mathcal{M}\\),
    \\[ \\nu(E) = \\nu(E \\cap A) + \\nu(E \\cap B) \\le \\nu(A) + \\nu(B) = 0. \\]
    Hence \\(\\nu = 0\\). \\(\\square\\)</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-singular-measures"></div>`,
            visualizations: [
                {
                    id: 'viz-absolute-continuity',
                    title: 'Absolute Continuity: Epsilon-Delta Characterization',
                    description: 'Explore how absolute continuity works for measures defined by densities. Adjust the density function and the threshold delta to see that small mu-measure implies small nu-measure.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 50, originX: 80, originY: 320});
                        var ctx = viz.ctx;
                        var delta = 0.5;
                        var densityChoice = 0;

                        var densities = [
                            {name: 'f(x) = 2x', fn: function(x) { return 2 * x; }},
                            {name: 'f(x) = 3x^2', fn: function(x) { return 3 * x * x; }},
                            {name: 'f(x) = 1', fn: function(x) { return 1; }}
                        ];

                        function draw() {
                            viz.clear();
                            var f = densities[densityChoice].fn;

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(80, 320);
                            ctx.lineTo(680, 320);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(80, 320);
                            ctx.lineTo(80, 20);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 10; i++) {
                                var xVal = i / 10;
                                var sx = 80 + xVal * 600;
                                if (i % 2 === 0) {
                                    ctx.fillText(xVal.toFixed(1), sx, 325);
                                }
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(sx, 20);
                                ctx.lineTo(sx, 320);
                                ctx.stroke();
                            }

                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var j = 0; j <= 3; j++) {
                                var sy = 320 - j * 100;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(j.toString(), 72, sy);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(80, sy);
                                ctx.lineTo(680, sy);
                                ctx.stroke();
                            }

                            // Highlight delta-region: E = [0.3, 0.3+delta]
                            var a = 0.3;
                            var b = Math.min(a + delta, 1.0);
                            var sx1 = 80 + a * 600;
                            var sx2 = 80 + b * 600;

                            // Shade area under curve in the delta region (nu(E))
                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.beginPath();
                            ctx.moveTo(sx1, 320);
                            for (var k = 0; k <= 100; k++) {
                                var xk = a + (b - a) * k / 100;
                                var yk = f(xk);
                                ctx.lineTo(80 + xk * 600, 320 - yk * 100);
                            }
                            ctx.lineTo(sx2, 320);
                            ctx.closePath();
                            ctx.fill();

                            // Shade mu(E) bar at bottom
                            ctx.fillStyle = viz.colors.teal + '33';
                            ctx.fillRect(sx1, 310, sx2 - sx1, 10);

                            // Draw delta bracket
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(sx1, 335);
                            ctx.lineTo(sx2, 335);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(sx1, 330);
                            ctx.lineTo(sx1, 340);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(sx2, 330);
                            ctx.lineTo(sx2, 340);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.teal;
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            var muVal = b - a;
                            ctx.fillText('mu(E) = ' + muVal.toFixed(3), (sx1 + sx2) / 2, 343);

                            // Draw density curve
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var m = 0; m <= 200; m++) {
                                var xm = m / 200;
                                var ym = f(xm);
                                var sxm = 80 + xm * 600;
                                var sym = 320 - ym * 100;
                                if (m === 0) ctx.moveTo(sxm, sym);
                                else ctx.lineTo(sxm, sym);
                            }
                            ctx.stroke();

                            // Compute nu(E) by numerical integration
                            var nuVal = 0;
                            var steps = 1000;
                            var dx = (b - a) / steps;
                            for (var n = 0; n < steps; n++) {
                                var xn = a + (n + 0.5) * dx;
                                nuVal += f(xn) * dx;
                            }

                            // Display nu(E)
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('nu(E) = ' + nuVal.toFixed(4), 500, 30);

                            // Title and density label
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Density: ' + densities[densityChoice].name, 100, 30);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('d\\u03BD/d\\u03BC = f(x)', 100, 50);

                            // Legend
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('E = [0.3, ' + b.toFixed(2) + '], mu(E) = delta', 300, 50);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'delta', 0.01, 0.7, delta, 0.01, function(v) {
                            delta = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'f(x) = 2x', function() { densityChoice = 0; draw(); });
                        VizEngine.createButton(controls, 'f(x) = 3x^2', function() { densityChoice = 1; draw(); });
                        VizEngine.createButton(controls, 'f(x) = 1', function() { densityChoice = 2; draw(); });
                    }
                },
                {
                    id: 'viz-singular-measures',
                    title: 'Singular vs. Absolutely Continuous Measures',
                    description: 'Compare measures that are absolutely continuous with Lebesgue measure (have a density) against singular measures (concentrated on a set of Lebesgue measure zero).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 50, originX: 80, originY: 320});
                        var ctx = viz.ctx;
                        var showAC = true;
                        var showSingular = true;

                        function draw() {
                            viz.clear();

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(80, 320);
                            ctx.lineTo(680, 320);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(80, 320);
                            ctx.lineTo(80, 20);
                            ctx.stroke();

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = -2; i <= 5; i++) {
                                var sx = 80 + (i + 2) * 600 / 7;
                                ctx.fillText(i.toString(), sx, 325);
                            }

                            function toSx(x) { return 80 + (x + 2) * 600 / 7; }
                            function toSy(y) { return 320 - y * 250; }

                            if (showAC) {
                                // Absolutely continuous: Gaussian density
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                for (var j = 0; j <= 300; j++) {
                                    var x = -2 + 7 * j / 300;
                                    var y = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
                                    var px = toSx(x);
                                    var py = toSy(y);
                                    if (j === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // Shade
                                ctx.fillStyle = viz.colors.blue + '22';
                                ctx.beginPath();
                                ctx.moveTo(toSx(-2), 320);
                                for (var k = 0; k <= 300; k++) {
                                    var xk = -2 + 7 * k / 300;
                                    var yk = Math.exp(-xk * xk / 2) / Math.sqrt(2 * Math.PI);
                                    ctx.lineTo(toSx(xk), toSy(yk));
                                }
                                ctx.lineTo(toSx(5), 320);
                                ctx.closePath();
                                ctx.fill();

                                ctx.fillStyle = viz.colors.blue;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('Gaussian: nu << m (abs. continuous)', 100, 30);
                            }

                            if (showSingular) {
                                // Singular: sum of Diracs at integer points
                                var points = [-1, 0, 1, 2, 3];
                                var heights = [0.1, 0.4, 0.3, 0.15, 0.05];
                                for (var m = 0; m < points.length; m++) {
                                    var px2 = toSx(points[m]);
                                    var h = heights[m];
                                    // Draw vertical spike
                                    ctx.strokeStyle = viz.colors.red;
                                    ctx.lineWidth = 3;
                                    ctx.beginPath();
                                    ctx.moveTo(px2, 320);
                                    ctx.lineTo(px2, toSy(h));
                                    ctx.stroke();
                                    // Arrow head
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.beginPath();
                                    ctx.moveTo(px2, toSy(h) - 4);
                                    ctx.lineTo(px2 - 5, toSy(h) + 6);
                                    ctx.lineTo(px2 + 5, toSy(h) + 6);
                                    ctx.closePath();
                                    ctx.fill();
                                    // Label mass
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.font = '10px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.textBaseline = 'bottom';
                                    ctx.fillText(h.toFixed(2), px2, toSy(h) - 8);
                                }

                                ctx.fillStyle = viz.colors.red;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'top';
                                ctx.fillText('Discrete: mu _|_ m (singular)', 100, 50);
                            }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Comparing Absolutely Continuous and Singular Measures', 380, 8);
                        }

                        draw();

                        VizEngine.createButton(controls, 'Toggle Abs. Continuous', function() { showAC = !showAC; draw(); });
                        VizEngine.createButton(controls, 'Toggle Singular', function() { showSingular = !showSingular; draw(); });
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\mu\\) be Lebesgue measure on \\([0,1]\\) and \\(\\nu(E) = \\int_E x^2 \\, d\\mu(x)\\). Show that \\(\\nu \\ll \\mu\\).',
                    hint: 'If \\(\\mu(E) = 0\\), what can you say about \\(\\int_E f \\, d\\mu\\) for any measurable \\(f\\)?',
                    solution: 'If \\(\\mu(E) = 0\\), then for any measurable \\(f \\ge 0\\), \\(\\int_E f \\, d\\mu = 0\\) (since the integral over a null set is zero). Taking \\(f(x) = x^2\\), we get \\(\\nu(E) = \\int_E x^2 \\, d\\mu = 0\\). Hence \\(\\nu \\ll \\mu\\).'
                },
                {
                    question: 'Give an example of measures \\(\\mu\\) and \\(\\nu\\) on \\(\\mathbb{R}\\) such that \\(\\mu \\perp \\nu\\) and neither \\(\\mu\\) nor \\(\\nu\\) is a point mass.',
                    hint: 'Consider Lebesgue measure restricted to disjoint sets.',
                    solution: 'Let \\(\\mu = m|_{[0,1]}\\) (Lebesgue measure restricted to \\([0,1]\\)) and \\(\\nu = m|_{[2,3]}\\). Then with \\(A = [0,1]\\), \\(B = \\mathbb{R} \\setminus [0,1]\\), we have \\(\\mu(B) = 0\\) and \\(\\nu(A) = \\nu([0,1]) = 0\\). Thus \\(\\mu \\perp \\nu\\).'
                },
                {
                    question: 'Show that if \\(\\nu \\ll \\mu\\) and \\(\\mu \\ll \\lambda\\), then \\(\\nu \\ll \\lambda\\).',
                    hint: 'This is a transitivity argument. Trace through the definitions.',
                    solution: 'Suppose \\(\\lambda(E) = 0\\). Since \\(\\mu \\ll \\lambda\\), we have \\(\\mu(E) = 0\\). Since \\(\\nu \\ll \\mu\\), we have \\(\\nu(E) = 0\\). Therefore \\(\\nu \\ll \\lambda\\). Absolute continuity is transitive.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: The Radon-Nikodym Theorem
        // ============================================================
        {
            id: 'ch12-sec02',
            title: 'The Radon-Nikodym Theorem',
            content: `
<p class="section-bridge"><em>We now state and prove the central result: if \\(\\nu \\ll \\mu\\) and both are \\(\\sigma\\)-finite, there exists a measurable function \\(f\\) such that \\(\\nu(A) = \\int_A f \\, d\\mu\\) for all measurable \\(A\\). This function \\(f = d\\nu/d\\mu\\) is the Radon-Nikodym derivative.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Radon-Nikodym theorem, establishing existence and a.e. uniqueness of the density. The proof uses a clever application of the Hilbert space projection theorem (or, alternatively, a direct measure-theoretic argument).</p>
<h2>The Radon-Nikodym Theorem</h2>
<p>The Radon-Nikodym theorem is one of the central results of measure theory. It tells us that absolute continuity is precisely the condition needed for one measure to have a <em>density</em> with respect to another.</p>

<h3>Statement of the Theorem</h3>
<div class="env-block theorem">
    <div class="env-title">Theorem 12.7 (Radon-Nikodym Theorem)</div>
    <div class="env-body"><p>Let \\((X, \\mathcal{M}, \\mu)\\) be a \\(\\sigma\\)-finite measure space, and let \\(\\nu\\) be a \\(\\sigma\\)-finite measure on \\((X, \\mathcal{M})\\) with \\(\\nu \\ll \\mu\\). Then there exists a measurable function \\(f: X \\to [0, \\infty)\\) such that
    \\[ \\nu(E) = \\int_E f \\, d\\mu \\]
    for all \\(E \\in \\mathcal{M}\\). Moreover, \\(f\\) is unique \\(\\mu\\)-a.e.: if \\(g\\) also satisfies the above, then \\(f = g\\) \\(\\mu\\)-a.e.</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body"><p>The theorem also holds for signed measures \\(\\nu\\) that are \\(\\sigma\\)-finite (via the Jordan decomposition): the density \\(f\\) will then be a real-valued (possibly negative) function in \\(L^1(\\mu)\\). The \\(\\sigma\\)-finiteness assumption is essential&mdash;the theorem can fail for non-\\(\\sigma\\)-finite measures.</p></div>
</div>

<h3>Proof Sketch (Von Neumann's Hilbert Space Proof)</h3>
<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
    <p>We outline Von Neumann's elegant proof using Hilbert space theory. First assume \\(\\mu\\) and \\(\\nu\\) are both finite.</p>
    <p><strong>Step 1.</strong> Define \\(\\lambda = \\mu + \\nu\\). Then \\(\\lambda\\) is a finite measure and \\(\\mu \\ll \\lambda\\), \\(\\nu \\ll \\lambda\\). Consider the Hilbert space \\(H = L^2(X, \\lambda)\\).</p>
    <p><strong>Step 2.</strong> The map \\(\\varphi: H \\to \\mathbb{R}\\) defined by
    \\[ \\varphi(g) = \\int_X g \\, d\\nu \\]
    is a bounded linear functional on \\(H\\) (boundedness follows since \\(\\nu \\le \\lambda\\), giving \\(|\\varphi(g)| \\le \\|g\\|_{L^2(\\lambda)} \\cdot \\sqrt{\\nu(X)}\\) by Cauchy&ndash;Schwarz).</p>
    <p><strong>Step 3.</strong> By the Riesz representation theorem for Hilbert spaces, there exists \\(h \\in L^2(\\lambda)\\) such that
    \\[ \\int_X g \\, d\\nu = \\int_X gh \\, d\\lambda \\quad \\text{for all } g \\in L^2(\\lambda). \\]</p>
    <p><strong>Step 4.</strong> Taking \\(g = \\chi_E\\) gives \\(\\nu(E) = \\int_E h \\, d\\lambda = \\int_E h \\, d\\mu + \\int_E h \\, d\\nu\\), so
    \\[ \\int_E (1 - h) \\, d\\nu = \\int_E h \\, d\\mu. \\]
    One shows \\(0 \\le h < 1\\) \\(\\lambda\\)-a.e. (using \\(\\nu \\ll \\mu\\) and appropriate test sets). Then \\(f = h/(1-h)\\) is well-defined and non-negative, and
    \\[ \\nu(E) = \\int_E f \\, d\\mu. \\]</p>
    <p><strong>Step 5.</strong> The \\(\\sigma\\)-finite case follows by decomposing \\(X = \\bigcup_n X_n\\) with \\(\\mu(X_n), \\nu(X_n) < \\infty\\) and applying the finite case on each \\(X_n\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-radon-nikodym-proof"></div>

<h3>Counterexample: Failure Without Sigma-Finiteness</h3>
<div class="env-block example">
    <div class="env-title">Example 12.8</div>
    <div class="env-body"><p>Let \\(X = [0,1]\\), let \\(\\mu\\) be the counting measure, and let \\(\\nu\\) be Lebesgue measure. Then \\(\\nu \\ll \\mu\\) (since \\(\\mu(E) = 0\\) implies \\(E = \\emptyset\\), so \\(\\nu(E) = 0\\)). However, there is no function \\(f\\) with \\(\\nu(E) = \\int_E f \\, d\\mu\\). Indeed, \\(\\int_E f \\, d\\mu = \\sum_{x \\in E} f(x)\\). For this to give \\(\\nu(\\{x\\}) = 0\\) for each singleton, we need \\(f(x) = 0\\) for all \\(x\\). But then \\(\\int_{[0,1]} f \\, d\\mu = 0 \\ne 1 = \\nu([0,1])\\). The counting measure on \\([0,1]\\) is not \\(\\sigma\\)-finite.</p></div>
</div>

<h3>Uniqueness</h3>
<div class="env-block proposition">
    <div class="env-title">Proposition 12.9 (Uniqueness of the Radon-Nikodym Derivative)</div>
    <div class="env-body"><p>If \\(f\\) and \\(g\\) both satisfy \\(\\nu(E) = \\int_E f \\, d\\mu = \\int_E g \\, d\\mu\\) for all \\(E \\in \\mathcal{M}\\), then \\(f = g\\) \\(\\mu\\)-a.e.</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>We have \\(\\int_E (f - g) \\, d\\mu = 0\\) for all \\(E \\in \\mathcal{M}\\). Let \\(E_n = \\{x : f(x) - g(x) > 1/n\\}\\). Then \\(0 = \\int_{E_n} (f - g) \\, d\\mu \\ge \\frac{1}{n} \\mu(E_n)\\), so \\(\\mu(E_n) = 0\\) for each \\(n\\). Thus \\(\\mu(\\{f > g\\}) = \\mu\\big(\\bigcup_n E_n\\big) = 0\\). Similarly \\(\\mu(\\{g > f\\}) = 0\\), so \\(f = g\\) \\(\\mu\\)-a.e. \\(\\square\\)</p></div>
</div>`,
            visualizations: [
                {
                    id: 'viz-radon-nikodym-proof',
                    title: 'The Radon-Nikodym Density',
                    description: 'Visualize how a measure nu defined by a density f with respect to mu recovers the original measure. Adjust the density to see how the area under the curve gives nu(E).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 80, originY: 340});
                        var ctx = viz.ctx;
                        var a = 0.2;
                        var b = 0.7;
                        var densityType = 0;

                        var densityFns = [
                            {name: 'f(x) = 2x', fn: function(x) { return 2 * x; }},
                            {name: 'f(x) = 6x(1-x)', fn: function(x) { return 6 * x * (1 - x); }},
                            {name: 'f(x) = 1 (uniform)', fn: function(x) { return 1; }},
                            {name: 'f(x) = e^(-x)/(1-e^(-1))', fn: function(x) { return Math.exp(-x) / (1 - Math.exp(-1)); }}
                        ];

                        function draw() {
                            viz.clear();
                            var f = densityFns[densityType].fn;

                            // Find max for scaling
                            var maxY = 0;
                            for (var i = 0; i <= 200; i++) {
                                var xv = i / 200;
                                var yv = f(xv);
                                if (yv > maxY) maxY = yv;
                            }
                            var scaleY = 280 / (maxY * 1.15);

                            function toSx(x) { return 80 + x * 580; }
                            function toSy(y) { return 340 - y * scaleY; }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var g = 0; g <= 10; g++) {
                                var gx = toSx(g / 10);
                                ctx.beginPath(); ctx.moveTo(gx, 40); ctx.lineTo(gx, 340); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(80, 340); ctx.lineTo(680, 340); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 340); ctx.lineTo(80, 40); ctx.stroke();

                            // x labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var j = 0; j <= 10; j += 2) {
                                ctx.fillText((j / 10).toFixed(1), toSx(j / 10), 345);
                            }

                            // Shade nu(E)
                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.beginPath();
                            ctx.moveTo(toSx(a), 340);
                            for (var k = 0; k <= 200; k++) {
                                var xk = a + (b - a) * k / 200;
                                ctx.lineTo(toSx(xk), toSy(f(xk)));
                            }
                            ctx.lineTo(toSx(b), 340);
                            ctx.closePath();
                            ctx.fill();

                            // Boundary lines for E
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(toSx(a), 340); ctx.lineTo(toSx(a), toSy(f(a))); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(toSx(b), 340); ctx.lineTo(toSx(b), toSy(f(b))); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw density curve
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var m = 0; m <= 300; m++) {
                                var xm = m / 300;
                                var ym = f(xm);
                                if (m === 0) ctx.moveTo(toSx(xm), toSy(ym));
                                else ctx.lineTo(toSx(xm), toSy(ym));
                            }
                            ctx.stroke();

                            // Compute nu(E)
                            var nuE = 0;
                            var steps = 2000;
                            var dx = (b - a) / steps;
                            for (var n = 0; n < steps; n++) {
                                nuE += f(a + (n + 0.5) * dx) * dx;
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Density ' + densityFns[densityType].name, 100, 10);

                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillText('nu(E) = integral_E f dmu = ' + nuE.toFixed(4), 100, 32);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('E = [' + a.toFixed(2) + ', ' + b.toFixed(2) + '], mu(E) = ' + (b - a).toFixed(2), 100, 52);

                            // E bracket
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('E', (toSx(a) + toSx(b)) / 2, 355);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'a', 0.0, 0.9, a, 0.01, function(v) { a = v; if (b <= a) b = a + 0.05; draw(); });
                        VizEngine.createSlider(controls, 'b', 0.1, 1.0, b, 0.01, function(v) { b = v; if (a >= b) a = b - 0.05; draw(); });

                        VizEngine.createButton(controls, 'f(x)=2x', function() { densityType = 0; draw(); });
                        VizEngine.createButton(controls, 'f(x)=6x(1-x)', function() { densityType = 1; draw(); });
                        VizEngine.createButton(controls, 'Uniform', function() { densityType = 2; draw(); });
                        VizEngine.createButton(controls, 'Exponential', function() { densityType = 3; draw(); });
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\mu\\) be Lebesgue measure on \\([0,1]\\) and \\(\\nu(E) = \\int_E 3x^2 \\, d\\mu(x)\\). Find \\(\\nu([0, 1/2])\\) and \\(\\nu([1/4, 3/4])\\).',
                    hint: 'Compute \\(\\int_0^{1/2} 3x^2 \\, dx\\) and \\(\\int_{1/4}^{3/4} 3x^2 \\, dx\\).',
                    solution: '\\(\\nu([0, 1/2]) = \\int_0^{1/2} 3x^2 \\, dx = [x^3]_0^{1/2} = 1/8\\). For the second: \\(\\nu([1/4, 3/4]) = \\int_{1/4}^{3/4} 3x^2 \\, dx = [x^3]_{1/4}^{3/4} = 27/64 - 1/64 = 26/64 = 13/32\\).'
                },
                {
                    question: 'Explain why the Radon-Nikodym theorem fails when \\(\\mu\\) is the counting measure on \\([0,1]\\) and \\(\\nu\\) is Lebesgue measure, even though \\(\\nu \\ll \\mu\\).',
                    hint: 'Check whether the counting measure on \\([0,1]\\) is sigma-finite.',
                    solution: 'The counting measure \\(\\mu\\) on \\([0,1]\\) assigns \\(\\mu(E) = |E|\\) (cardinality). It is not sigma-finite: \\([0,1]\\) cannot be written as a countable union of sets with finite counting measure (finite sets), since \\([0,1]\\) is uncountable. Without sigma-finiteness, the Radon-Nikodym theorem does not apply. Indeed, any density \\(f\\) must satisfy \\(f(x) = 0\\) for all \\(x\\) (from \\(\\nu(\\{x\\}) = 0\\)), but then \\(\\int f \\, d\\mu = 0 \\ne \\nu([0,1])\\).'
                },
                {
                    question: 'Let \\(\\mu\\) and \\(\\nu\\) be sigma-finite measures with \\(\\nu \\ll \\mu\\), and let \\(f\\) be the Radon-Nikodym derivative. Show that \\(\\nu(X) = \\int_X f \\, d\\mu\\).',
                    hint: 'Take \\(E = X\\) in the Radon-Nikodym theorem.',
                    solution: 'By the Radon-Nikodym theorem, \\(\\nu(E) = \\int_E f \\, d\\mu\\) for all \\(E \\in \\mathcal{M}\\). Setting \\(E = X\\) gives \\(\\nu(X) = \\int_X f \\, d\\mu\\). In particular, if \\(\\nu\\) is a probability measure, then \\(\\int_X f \\, d\\mu = 1\\), so \\(f\\) is a probability density function with respect to \\(\\mu\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: The Radon-Nikodym Derivative
        // ============================================================
        {
            id: 'ch12-sec03',
            title: 'The Radon-Nikodym Derivative',
            content: `
<p class="section-bridge"><em>The Radon-Nikodym derivative \\(d\\nu/d\\mu\\) behaves much like a classical derivative: it satisfies a chain rule, transforms under changes of measure, and recovers the familiar notion of density in probability theory. Understanding these properties is essential for applications.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Develop the calculus of Radon-Nikodym derivatives: the chain rule, the product rule, behavior under restrictions, and the connection to likelihood ratios in statistics.</p>
<h2>The Radon-Nikodym Derivative</h2>
<p>The function \\(f\\) guaranteed by the Radon-Nikodym theorem is called the <strong>Radon-Nikodym derivative</strong> of \\(\\nu\\) with respect to \\(\\mu\\), denoted \\(\\frac{d\\nu}{d\\mu}\\). This notation is justified by the chain-rule-like properties that this "derivative" satisfies.</p>

<h3>Notation and Basic Properties</h3>
<div class="env-block definition">
    <div class="env-title">Definition 12.10 (Radon-Nikodym Derivative)</div>
    <div class="env-body"><p>If \\(\\nu \\ll \\mu\\) with \\(\\mu, \\nu\\) \\(\\sigma\\)-finite, the <strong>Radon-Nikodym derivative</strong> is the (\\(\\mu\\)-a.e. unique) measurable function \\(\\frac{d\\nu}{d\\mu}: X \\to [0,\\infty)\\) satisfying
    \\[ \\nu(E) = \\int_E \\frac{d\\nu}{d\\mu} \\, d\\mu \\quad \\text{for all } E \\in \\mathcal{M}. \\]</p></div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.11 (Integration with the Radon-Nikodym Derivative)</div>
    <div class="env-body"><p>If \\(\\nu \\ll \\mu\\) and \\(g\\) is a non-negative measurable function (or \\(g \\in L^1(\\nu)\\)), then
    \\[ \\int_X g \\, d\\nu = \\int_X g \\cdot \\frac{d\\nu}{d\\mu} \\, d\\mu. \\]</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>For simple functions \\(g = \\sum a_i \\chi_{E_i}\\):
    \\[ \\int g \\, d\\nu = \\sum a_i \\nu(E_i) = \\sum a_i \\int_{E_i} \\frac{d\\nu}{d\\mu} \\, d\\mu = \\int g \\cdot \\frac{d\\nu}{d\\mu} \\, d\\mu. \\]
    For non-negative measurable \\(g\\), approximate by an increasing sequence of simple functions and apply the monotone convergence theorem on both sides. The \\(L^1\\) case follows by writing \\(g = g^+ - g^-\\). \\(\\square\\)</p></div>
</div>

<h3>Algebraic Properties</h3>
<div class="env-block theorem">
    <div class="env-title">Theorem 12.12 (Properties of Radon-Nikodym Derivatives)</div>
    <div class="env-body"><p>Let \\(\\mu, \\nu, \\lambda\\) be \\(\\sigma\\)-finite measures on \\((X, \\mathcal{M})\\).</p>
    <ol>
        <li><strong>Linearity:</strong> If \\(\\nu_1, \\nu_2 \\ll \\mu\\) and \\(a, b \\ge 0\\), then
        \\[ \\frac{d(a\\nu_1 + b\\nu_2)}{d\\mu} = a\\frac{d\\nu_1}{d\\mu} + b\\frac{d\\nu_2}{d\\mu} \\quad \\mu\\text{-a.e.} \\]</li>
        <li><strong>Chain rule:</strong> If \\(\\nu \\ll \\mu\\) and \\(\\mu \\ll \\lambda\\), then \\(\\nu \\ll \\lambda\\) and
        \\[ \\frac{d\\nu}{d\\lambda} = \\frac{d\\nu}{d\\mu} \\cdot \\frac{d\\mu}{d\\lambda} \\quad \\lambda\\text{-a.e.} \\]</li>
        <li><strong>Reciprocal:</strong> If \\(\\nu \\ll \\mu\\) and \\(\\mu \\ll \\nu\\), then
        \\[ \\frac{d\\mu}{d\\nu} = \\left(\\frac{d\\nu}{d\\mu}\\right)^{-1} \\quad \\mu\\text{-a.e.} \\]</li>
    </ol></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of the chain rule</div>
    <div class="env-body"><p>Let \\(f = \\frac{d\\nu}{d\\mu}\\) and \\(g = \\frac{d\\mu}{d\\lambda}\\). For any \\(E \\in \\mathcal{M}\\):
    \\[ \\nu(E) = \\int_E f \\, d\\mu = \\int_E f \\cdot g \\, d\\lambda \\]
    where the second equality uses Theorem 12.11 applied to \\(\\mu \\ll \\lambda\\). By uniqueness of the Radon-Nikodym derivative, \\(\\frac{d\\nu}{d\\lambda} = fg\\) \\(\\lambda\\)-a.e. \\(\\square\\)</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-chain-rule"></div>

<h3>Examples of Radon-Nikodym Derivatives</h3>
<div class="env-block example">
    <div class="env-title">Example 12.13</div>
    <div class="env-body"><p>(a) If \\(\\nu(E) = \\int_E f \\, dm\\) for Lebesgue measure \\(m\\), then \\(\\frac{d\\nu}{dm} = f\\). The density of an absolutely continuous measure is its Radon-Nikodym derivative.</p>
    <p>(b) If \\(P\\) and \\(Q\\) are probability measures on \\((\\Omega, \\mathcal{F})\\) with \\(Q \\ll P\\), then \\(\\frac{dQ}{dP}\\) is the <strong>likelihood ratio</strong>. For each \\(\\omega\\), it measures how much more likely \\(\\omega\\) is under \\(Q\\) than under \\(P\\).</p>
    <p>(c) On \\(\\mathbb{R}\\), if \\(P = N(0,1)\\) (standard normal) and \\(Q = N(\\mu_0, 1)\\) (shifted normal), then
    \\[ \\frac{dQ}{dP}(x) = \\exp\\left(\\mu_0 x - \\frac{\\mu_0^2}{2}\\right). \\]</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-likelihood-ratio"></div>`,
            visualizations: [
                {
                    id: 'viz-chain-rule',
                    title: 'Chain Rule for Radon-Nikodym Derivatives',
                    description: 'Visualize the chain rule: dnu/dlambda = (dnu/dmu)(dmu/dlambda). Adjust the component densities and see that their product gives the composite density.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 80, originY: 350});
                        var ctx = viz.ctx;
                        var param = 1.5;

                        function fNuMu(x) { return 2 * x; }
                        function fMuLam(x, p) { return p; }

                        function draw() {
                            viz.clear();

                            function toSx(x) { return 80 + x * 580; }
                            function toSy(y) { return 350 - y * 90; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(80, 350); ctx.lineTo(680, 350); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 350); ctx.lineTo(80, 30); ctx.stroke();

                            // x labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 10; i += 2) {
                                ctx.fillText((i / 10).toFixed(1), toSx(i / 10), 355);
                            }

                            // Draw dnu/dmu = 2x (blue)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j <= 200; j++) {
                                var x = j / 200;
                                var y = fNuMu(x);
                                if (j === 0) ctx.moveTo(toSx(x), toSy(y));
                                else ctx.lineTo(toSx(x), toSy(y));
                            }
                            ctx.stroke();

                            // Draw dmu/dlambda = p (teal, constant)
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(toSx(0), toSy(param));
                            ctx.lineTo(toSx(1), toSy(param));
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw product = dnu/dlambda = 2x * p (orange)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var k = 0; k <= 200; k++) {
                                var xk = k / 200;
                                var yk = fNuMu(xk) * param;
                                if (k === 0) ctx.moveTo(toSx(xk), toSy(yk));
                                else ctx.lineTo(toSx(xk), toSy(yk));
                            }
                            ctx.stroke();

                            // Legend
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('dnu/dmu = 2x', 420, 30);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('dmu/dlambda = ' + param.toFixed(1), 420, 52);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('dnu/dlambda = ' + (2 * param).toFixed(1) + 'x  (product)', 420, 74);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('Chain Rule: dnu/dlambda = (dnu/dmu)(dmu/dlambda)', 100, 10);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'dmu/dlambda', 0.3, 3.0, param, 0.1, function(v) {
                            param = v;
                            draw();
                        });
                    }
                },
                {
                    id: 'viz-likelihood-ratio',
                    title: 'Likelihood Ratio of Gaussian Measures',
                    description: 'Visualize the Radon-Nikodym derivative dQ/dP when P = N(0,1) and Q = N(mu,1). The likelihood ratio shows which regions are more likely under Q than under P.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 350, originY: 340});
                        var ctx = viz.ctx;
                        var mu0 = 1.0;

                        function gaussian(x, m) {
                            return Math.exp(-0.5 * (x - m) * (x - m)) / Math.sqrt(2 * Math.PI);
                        }

                        function draw() {
                            viz.clear();

                            function toSx(x) { return 350 + x * 80; }
                            function toSyDensity(y) { return 200 - y * 400; }
                            function toSyRatio(y) { return 400 - y * 50; }

                            // Top panel: densities
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Densities p(x) and q(x)', 350, 5);

                            // Axes for top panel
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(30, 200); ctx.lineTo(670, 200); ctx.stroke();

                            // P density (blue)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -4 + 8 * i / 300;
                                var y = gaussian(x, 0);
                                var sx = toSx(x);
                                var sy = toSyDensity(y);
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Q density (orange)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j <= 300; j++) {
                                var xj = -4 + 8 * j / 300;
                                var yj = gaussian(xj, mu0);
                                var sxj = toSx(xj);
                                var syj = toSyDensity(yj);
                                if (j === 0) ctx.moveTo(sxj, syj);
                                else ctx.lineTo(sxj, syj);
                            }
                            ctx.stroke();

                            // Legend for densities
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('P = N(0,1)', 30, 20);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Q = N(' + mu0.toFixed(1) + ',1)', 30, 38);

                            // Bottom panel: likelihood ratio
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Likelihood Ratio dQ/dP(x) = exp(mu*x - mu^2/2)', 350, 215);

                            // Axis for bottom panel
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(30, 390); ctx.lineTo(670, 390); ctx.stroke();

                            // Horizontal line at ratio = 1
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 0.8;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(30, toSyRatio(1));
                            ctx.lineTo(670, toSyRatio(1));
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('1', 28, toSyRatio(1));

                            // Draw likelihood ratio
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var k = 0; k <= 300; k++) {
                                var xk = -4 + 8 * k / 300;
                                var ratio = Math.exp(mu0 * xk - mu0 * mu0 / 2);
                                if (ratio > 8) { started = false; continue; }
                                var sxk = toSx(xk);
                                var syk = toSyRatio(ratio);
                                if (!started) { ctx.moveTo(sxk, syk); started = true; }
                                else ctx.lineTo(sxk, syk);
                            }
                            ctx.stroke();

                            // Shade region where ratio > 1 (Q more likely)
                            ctx.fillStyle = viz.colors.green + '22';
                            ctx.beginPath();
                            ctx.moveTo(toSx(-4), toSyRatio(1));
                            for (var m = 0; m <= 300; m++) {
                                var xm = -4 + 8 * m / 300;
                                var rm = Math.exp(mu0 * xm - mu0 * mu0 / 2);
                                if (rm > 1 && rm < 8) {
                                    ctx.lineTo(toSx(xm), toSyRatio(rm));
                                }
                            }
                            ctx.lineTo(toSx(4), toSyRatio(1));
                            ctx.closePath();
                            ctx.fill();

                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('dQ/dP  (green = Q more likely than P)', 30, 232);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'mu', -2.0, 2.0, mu0, 0.1, function(v) {
                            mu0 = v;
                            draw();
                        });
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(P = N(0,1)\\) and \\(Q = N(2,1)\\) on \\(\\mathbb{R}\\). Compute \\(\\frac{dQ}{dP}(x)\\) and verify that \\(\\int_{\\mathbb{R}} \\frac{dQ}{dP}(x) \\, dP(x) = 1\\).',
                    hint: 'Compute \\(q(x)/p(x)\\) where \\(p, q\\) are the respective densities with respect to Lebesgue measure.',
                    solution: 'The Lebesgue densities are \\(p(x) = \\frac{1}{\\sqrt{2\\pi}} e^{-x^2/2}\\) and \\(q(x) = \\frac{1}{\\sqrt{2\\pi}} e^{-(x-2)^2/2}\\). So \\(\\frac{dQ}{dP}(x) = \\frac{q(x)}{p(x)} = e^{2x - 2}\\). To verify: \\(\\int \\frac{dQ}{dP} \\, dP = \\int e^{2x-2} \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-x^2/2} \\, dx = \\int \\frac{1}{\\sqrt{2\\pi}} e^{-(x-2)^2/2} \\, dx = 1\\), since the integrand is the density of \\(N(2,1)\\).'
                },
                {
                    question: 'Prove the chain rule: if \\(\\nu \\ll \\mu \\ll \\lambda\\), then \\(\\frac{d\\nu}{d\\lambda} = \\frac{d\\nu}{d\\mu} \\cdot \\frac{d\\mu}{d\\lambda}\\) \\(\\lambda\\)-a.e.',
                    hint: 'Use the integration formula \\(\\int g \\, d\\mu = \\int g \\frac{d\\mu}{d\\lambda} \\, d\\lambda\\) with \\(g = \\frac{d\\nu}{d\\mu} \\chi_E\\).',
                    solution: 'Let \\(f = \\frac{d\\nu}{d\\mu}\\), \\(g = \\frac{d\\mu}{d\\lambda}\\). For any \\(E \\in \\mathcal{M}\\): \\(\\nu(E) = \\int_E f \\, d\\mu\\). By Theorem 12.11 applied to \\(\\mu \\ll \\lambda\\), \\(\\int_E f \\, d\\mu = \\int_E f \\cdot g \\, d\\lambda\\). So \\(\\nu(E) = \\int_E fg \\, d\\lambda\\) for all \\(E\\). By uniqueness of the Radon-Nikodym derivative, \\(\\frac{d\\nu}{d\\lambda} = fg = \\frac{d\\nu}{d\\mu} \\cdot \\frac{d\\mu}{d\\lambda}\\) \\(\\lambda\\)-a.e.'
                },
                {
                    question: 'If \\(\\nu \\ll \\mu\\) and \\(\\mu \\ll \\nu\\), show that \\(\\frac{d\\nu}{d\\mu} > 0\\) \\(\\mu\\)-a.e.',
                    hint: 'Consider the set \\(E = \\{\\frac{d\\nu}{d\\mu} = 0\\}\\). What does \\(\\mu \\ll \\nu\\) tell you about it?',
                    solution: 'Let \\(f = \\frac{d\\nu}{d\\mu}\\) and \\(E = \\{f = 0\\}\\). Then \\(\\nu(E) = \\int_E f \\, d\\mu = 0\\). Since \\(\\mu \\ll \\nu\\), we get \\(\\mu(E) = 0\\). Therefore \\(f > 0\\) \\(\\mu\\)-a.e. (since the set where \\(f = 0\\) has \\(\\mu\\)-measure zero). This justifies the reciprocal formula \\(\\frac{d\\mu}{d\\nu} = 1/f\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Lebesgue Decomposition
        // ============================================================
        {
            id: 'ch12-sec04',
            title: 'Lebesgue Decomposition',
            content: `
<p class="section-bridge"><em>What if \\(\\nu\\) is not absolutely continuous with respect to \\(\\mu\\)? The Lebesgue decomposition theorem splits any \\(\\sigma\\)-finite \\(\\nu\\) into an absolutely continuous part and a singular part: \\(\\nu = \\nu_{ac} + \\nu_s\\). This is the measure-theoretic analogue of separating a function into its "smooth" and "rough" components.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Lebesgue decomposition theorem, show uniqueness of the decomposition, and relate it to the Hahn decomposition of Chapter 11.</p>
<h2>Lebesgue Decomposition</h2>
<p>Every \\(\\sigma\\)-finite measure can be uniquely decomposed into an absolutely continuous part and a singular part with respect to another measure. This is the <strong>Lebesgue decomposition theorem</strong>, which generalizes and complements the Radon-Nikodym theorem.</p>

<h3>Statement</h3>
<div class="env-block theorem">
    <div class="env-title">Theorem 12.14 (Lebesgue Decomposition Theorem)</div>
    <div class="env-body"><p>Let \\(\\mu\\) and \\(\\nu\\) be \\(\\sigma\\)-finite measures on \\((X, \\mathcal{M})\\). Then there exist unique measures \\(\\nu_{ac}\\) and \\(\\nu_s\\) on \\((X, \\mathcal{M})\\) such that
    \\[ \\nu = \\nu_{ac} + \\nu_s, \\]
    where \\(\\nu_{ac} \\ll \\mu\\) and \\(\\nu_s \\perp \\mu\\).</p></div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body"><p>By the Radon-Nikodym theorem, since \\(\\nu_{ac} \\ll \\mu\\), there exists \\(f \\ge 0\\) with \\(\\nu_{ac}(E) = \\int_E f \\, d\\mu\\). Thus we can write
    \\[ \\nu(E) = \\int_E f \\, d\\mu + \\nu_s(E) \\]
    where \\(\\nu_s \\perp \\mu\\). This gives a complete picture of the relationship between \\(\\nu\\) and \\(\\mu\\).</p></div>
</div>

<h3>Proof via Radon-Nikodym</h3>
<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
    <p><strong>Existence.</strong> Define \\(\\lambda = \\mu + \\nu\\). Then \\(\\mu \\ll \\lambda\\) and \\(\\nu \\ll \\lambda\\). By the Radon-Nikodym theorem, there exist measurable \\(g, h \\ge 0\\) with
    \\[ \\mu(E) = \\int_E g \\, d\\lambda, \\quad \\nu(E) = \\int_E h \\, d\\lambda. \\]
    Note \\(g + h = 1\\) \\(\\lambda\\)-a.e. (since \\(\\lambda(E) = \\mu(E) + \\nu(E) = \\int_E (g + h) \\, d\\lambda\\) for all \\(E\\)).</p>
    <p>Define \\(A = \\{g > 0\\}\\) and \\(B = \\{g = 0\\}\\). Then \\(X = A \\cup B\\) (disjoint), and:
    <ul>
        <li>\\(\\mu(B) = \\int_B g \\, d\\lambda = 0\\) (since \\(g = 0\\) on \\(B\\)).</li>
        <li>On \\(A\\), \\(g > 0\\), so \\(h/g\\) is well-defined.</li>
    </ul></p>
    <p>Set \\(f = (h/g) \\chi_A\\) and define
    \\[ \\nu_{ac}(E) = \\int_E f \\, d\\mu, \\quad \\nu_s(E) = \\nu(E \\cap B). \\]
    To verify \\(\\nu_{ac}(E) + \\nu_s(E) = \\nu(E)\\):
    \\[ \\nu_{ac}(E) = \\int_E \\frac{h}{g} \\chi_A \\, d\\mu = \\int_{E \\cap A} \\frac{h}{g} \\cdot g \\, d\\lambda = \\int_{E \\cap A} h \\, d\\lambda = \\nu(E \\cap A). \\]
    So \\(\\nu_{ac}(E) + \\nu_s(E) = \\nu(E \\cap A) + \\nu(E \\cap B) = \\nu(E)\\). Clearly \\(\\nu_{ac} \\ll \\mu\\) and \\(\\nu_s\\) is concentrated on \\(B\\) where \\(\\mu(B) = 0\\), so \\(\\nu_s \\perp \\mu\\).</p>
    <p><strong>Uniqueness.</strong> Suppose \\(\\nu = \\nu_{ac}' + \\nu_s'\\) is another decomposition. Then \\(\\nu_{ac} - \\nu_{ac}' = \\nu_s' - \\nu_s\\). The left side is \\(\\ll \\mu\\) and the right side is \\(\\perp \\mu\\). A measure that is both absolutely continuous and singular must be zero (Proposition 12.6). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lebesgue-decomposition"></div>

<h3>Examples</h3>
<div class="env-block example">
    <div class="env-title">Example 12.15</div>
    <div class="env-body"><p>(a) Let \\(\\mu = m\\) (Lebesgue measure on \\(\\mathbb{R}\\)) and \\(\\nu = \\frac{1}{2} m + \\delta_0\\). Then
    \\[ \\nu_{ac} = \\frac{1}{2} m \\quad (\\text{with density } f = 1/2), \\qquad \\nu_s = \\delta_0. \\]</p>
    <p>(b) Let \\(\\mu = m\\) and \\(\\nu\\) be the Cantor measure (the distribution function is the Cantor function, also called the Devil's staircase). Then \\(\\nu_{ac} = 0\\) and \\(\\nu_s = \\nu\\), since the Cantor measure is supported on the Cantor set (a set of Lebesgue measure zero), so \\(\\nu \\perp m\\).</p>
    <p>(c) More generally, any probability measure \\(\\nu\\) on \\(\\mathbb{R}\\) decomposes as \\(\\nu = \\nu_{ac} + \\nu_{sc} + \\nu_d\\), where \\(\\nu_{ac}\\) is absolutely continuous, \\(\\nu_{sc}\\) is singular continuous (like the Cantor measure), and \\(\\nu_d\\) is discrete (a sum of point masses). Here \\(\\nu_s = \\nu_{sc} + \\nu_d\\).</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.16 (CDF Decomposition)</div>
    <div class="env-body"><p>If \\(F\\) is a distribution function on \\(\\mathbb{R}\\) with associated measure \\(\\nu_F\\), the Lebesgue decomposition gives
    \\[ F(x) = \\int_{-\\infty}^x f(t) \\, dt + F_s(x), \\]
    where \\(f = \\frac{d\\nu_{ac}}{dm}\\) and \\(F_s\\) is the distribution function of \\(\\nu_s\\). The first term corresponds to the "density" part and the second to the singular part (jumps and singular-continuous pieces).</p></div>
</div>`,
            visualizations: [
                {
                    id: 'viz-lebesgue-decomposition',
                    title: 'Lebesgue Decomposition of a Measure',
                    description: 'Visualize a measure decomposed into its absolutely continuous part (density) and singular part (point masses). Adjust the weights to see how the decomposition changes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 80, originY: 350});
                        var ctx = viz.ctx;
                        var wAC = 0.6;
                        var wSing = 0.4;

                        function draw() {
                            viz.clear();

                            function toSx(x) { return 80 + (x + 3) * 100; }
                            function toSy(y) { return 350 - y * 600; }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('nu = nu_ac + nu_s', 380, 12);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(80, 350); ctx.lineTo(680, 350); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 350); ctx.lineTo(80, 30); ctx.stroke();

                            // x labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = -3; i <= 3; i++) {
                                ctx.fillText(i.toString(), toSx(i), 355);
                            }

                            // AC part: Gaussian density, scaled by wAC
                            ctx.fillStyle = viz.colors.blue + '33';
                            ctx.beginPath();
                            ctx.moveTo(toSx(-3), 350);
                            for (var j = 0; j <= 300; j++) {
                                var x = -3 + 6 * j / 300;
                                var y = wAC * Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
                                ctx.lineTo(toSx(x), toSy(y));
                            }
                            ctx.lineTo(toSx(3), 350);
                            ctx.closePath();
                            ctx.fill();

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var k = 0; k <= 300; k++) {
                                var xk = -3 + 6 * k / 300;
                                var yk = wAC * Math.exp(-xk * xk / 2) / Math.sqrt(2 * Math.PI);
                                if (k === 0) ctx.moveTo(toSx(xk), toSy(yk));
                                else ctx.lineTo(toSx(xk), toSy(yk));
                            }
                            ctx.stroke();

                            // Singular part: point masses at -1, 0, 1.5
                            var singPoints = [
                                {x: -1, w: 0.15 * wSing / 0.4},
                                {x: 0, w: 0.55 * wSing / 0.4},
                                {x: 1.5, w: 0.30 * wSing / 0.4}
                            ];

                            // Normalize so singular weights sum to wSing
                            var total = singPoints.reduce(function(s, p) { return s + p.w; }, 0);
                            for (var m = 0; m < singPoints.length; m++) {
                                singPoints[m].w = singPoints[m].w * wSing / total;
                            }

                            for (var n = 0; n < singPoints.length; n++) {
                                var sp = singPoints[n];
                                var sx = toSx(sp.x);
                                var sy = toSy(sp.w);

                                // Vertical line
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(sx, 350);
                                ctx.lineTo(sx, sy);
                                ctx.stroke();

                                // Arrow
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.moveTo(sx, sy - 4);
                                ctx.lineTo(sx - 6, sy + 8);
                                ctx.lineTo(sx + 6, sy + 8);
                                ctx.closePath();
                                ctx.fill();

                                // Mass label
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'bottom';
                                ctx.fillText(sp.w.toFixed(2), sx, sy - 10);
                            }

                            // Legend
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('nu_ac: density (weight ' + wAC.toFixed(2) + ')', 420, 35);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('nu_s: point masses (weight ' + wSing.toFixed(2) + ')', 420, 55);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Total: nu(R) = ' + (wAC + wSing).toFixed(2), 420, 75);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'AC weight', 0.0, 1.0, wAC, 0.05, function(v) {
                            wAC = v;
                            wSing = 1.0 - v;
                            draw();
                        });
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the Lebesgue decomposition of \\(\\nu = 2m + 3\\delta_1 + \\delta_{-1}\\) with respect to Lebesgue measure \\(m\\) on \\(\\mathbb{R}\\).',
                    hint: 'Separate the continuous part from the point masses.',
                    solution: 'The absolutely continuous part is \\(\\nu_{ac} = 2m\\) (with density \\(f = 2\\)). The singular part is \\(\\nu_s = 3\\delta_1 + \\delta_{-1}\\), which is concentrated on \\(\\{-1, 1\\}\\), a set of Lebesgue measure zero. Thus \\(\\nu_s \\perp m\\).'
                },
                {
                    question: 'Prove that the Lebesgue decomposition is unique.',
                    hint: 'Suppose there are two decompositions and use Proposition 12.6.',
                    solution: 'Suppose \\(\\nu = \\nu_{ac} + \\nu_s = \\nu_{ac}\' + \\nu_s\'\\) are two decompositions. Then \\(\\nu_{ac} - \\nu_{ac}\' = \\nu_s\' - \\nu_s\\). The left side is absolutely continuous with respect to \\(\\mu\\) (as a difference of two a.c. measures). The right side is singular to \\(\\mu\\) (as a difference of two singular measures: if \\(\\nu_s\\) lives on \\(B\\) with \\(\\mu(B)=0\\) and \\(\\nu_s\'\\) on \\(B\'\\) with \\(\\mu(B\')=0\\), then \\(\\nu_s\' - \\nu_s\\) is supported on \\(B \\cup B\'\\) with \\(\\mu(B \\cup B\') = 0\\)). By Proposition 12.6, a signed measure that is both absolutely continuous and singular must be zero. Hence \\(\\nu_{ac} = \\nu_{ac}\'\\) and \\(\\nu_s = \\nu_s\'\\).'
                },
                {
                    question: 'Let \\(F(x) = \\frac{1}{2}(1 - e^{-x})\\) for \\(x \\ge 0\\) and \\(F(x) = 0\\) for \\(x < 0\\), and let \\(G(x) = F(x) + \\frac{1}{2}\\mathbf{1}_{[0,\\infty)}(x)\\). Find the Lebesgue decomposition of the measure \\(\\nu_G\\) with respect to Lebesgue measure.',
                    hint: 'Identify the jump of \\(G\\) at 0 and the continuous density part.',
                    solution: '\\(G\\) has a jump of size \\(1/2\\) at \\(x = 0\\) (from \\(G(0^-) = 0\\) to \\(G(0) = 1/2\\)), contributing a point mass \\(\\frac{1}{2}\\delta_0\\). The continuous part has density \\(g(x) = G\'(x) = \\frac{1}{2}e^{-x}\\) for \\(x > 0\\). Therefore \\(\\nu_{ac}(E) = \\int_E \\frac{1}{2} e^{-x} \\mathbf{1}_{(0,\\infty)} \\, dx\\) and \\(\\nu_s = \\frac{1}{2}\\delta_0\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Applications
        // ============================================================
        {
            id: 'ch12-sec05',
            title: 'Applications',
            content: `
<p class="section-bridge"><em>The Radon-Nikodym theorem is not just a theoretical milestone; it is a practical tool with far-reaching applications. From change-of-measure formulas in probability to the proof that \\((L^p)^* = L^q\\), and from importance sampling in Monte Carlo methods to the Kullback-Leibler divergence in information theory, the Radon-Nikodym derivative appears everywhere.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Apply the Radon-Nikodym theorem to change of measure in probability, importance sampling, conditional expectation, and the KL divergence. These applications illustrate the power and versatility of the density concept.</p>
<h2>Applications</h2>
<p>The Radon-Nikodym theorem is a foundational tool with far-reaching consequences in probability, statistics, and analysis. We survey several key applications.</p>

<h3>Conditional Expectation</h3>
<div class="env-block definition">
    <div class="env-title">Definition 12.17 (Conditional Expectation &mdash; Preview)</div>
    <div class="env-body"><p>Let \\((\\Omega, \\mathcal{F}, P)\\) be a probability space, \\(X \\in L^1(P)\\), and \\(\\mathcal{G} \\subseteq \\mathcal{F}\\) a sub-\\(\\sigma\\)-algebra. The <strong>conditional expectation</strong> \\(E[X | \\mathcal{G}]\\) is the (a.s. unique) \\(\\mathcal{G}\\)-measurable function satisfying
    \\[ \\int_G E[X|\\mathcal{G}] \\, dP = \\int_G X \\, dP \\quad \\text{for all } G \\in \\mathcal{G}. \\]</p></div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 12.18</div>
    <div class="env-body"><p>The conditional expectation exists by the Radon-Nikodym theorem. Specifically, define \\(\\nu(G) = \\int_G X \\, dP\\) for \\(G \\in \\mathcal{G}\\). Then \\(\\nu\\) is a signed measure on \\((\\Omega, \\mathcal{G})\\) with \\(\\nu \\ll P|_{\\mathcal{G}}\\), and
    \\[ E[X|\\mathcal{G}] = \\frac{d\\nu}{dP|_{\\mathcal{G}}}. \\]</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body"><p>We need to verify that \\(\\nu \\ll P|_{\\mathcal{G}}\\). If \\(P(G) = 0\\) for \\(G \\in \\mathcal{G}\\), then \\(|\\nu(G)| = |\\int_G X \\, dP| \\le \\int_G |X| \\, dP = 0\\) (integral over a null set). So \\(\\nu \\ll P|_{\\mathcal{G}}\\), and the Radon-Nikodym theorem provides a \\(\\mathcal{G}\\)-measurable density, which is precisely \\(E[X|\\mathcal{G}]\\). \\(\\square\\)</p></div>
</div>

<h3>Change of Measure (Girsanov-Type Ideas)</h3>
<div class="env-block theorem">
    <div class="env-title">Theorem 12.19 (Change of Measure Formula)</div>
    <div class="env-body"><p>Let \\(P\\) and \\(Q\\) be probability measures with \\(Q \\ll P\\). Then for any \\(Q\\)-integrable random variable \\(X\\):
    \\[ E_Q[X] = E_P\\left[X \\cdot \\frac{dQ}{dP}\\right]. \\]
    This allows us to compute expectations under \\(Q\\) by reweighting under \\(P\\).</p></div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.20 (Importance Sampling)</div>
    <div class="env-body"><p>In Monte Carlo simulation, suppose we want to estimate \\(E_Q[g(X)]\\) but sampling from \\(Q\\) is difficult, while sampling from \\(P\\) is easy. Then
    \\[ E_Q[g(X)] = E_P\\left[g(X) \\cdot \\frac{dQ}{dP}(X)\\right] \\approx \\frac{1}{n} \\sum_{i=1}^n g(X_i) \\cdot \\frac{dQ}{dP}(X_i) \\]
    where \\(X_1, \\ldots, X_n \\sim P\\). The ratio \\(\\frac{dQ}{dP}\\) acts as an importance weight, correcting for the mismatch between sampling distribution \\(P\\) and target \\(Q\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-importance-sampling"></div>

<h3>Information Theory Connections</h3>
<div class="env-block definition">
    <div class="env-title">Definition 12.21 (Kullback-Leibler Divergence)</div>
    <div class="env-body"><p>For probability measures \\(Q \\ll P\\) on \\((X, \\mathcal{M})\\), the <strong>Kullback-Leibler divergence</strong> (or <strong>relative entropy</strong>) of \\(Q\\) from \\(P\\) is
    \\[ D_{KL}(Q \\| P) = \\int_X \\log\\frac{dQ}{dP} \\, dQ = \\int_X \\frac{dQ}{dP} \\log\\frac{dQ}{dP} \\, dP. \\]</p></div>
</div>

<div class="env-block proposition">
    <div class="env-title">Proposition 12.22 (Gibbs' Inequality)</div>
    <div class="env-body"><p>\\(D_{KL}(Q \\| P) \\ge 0\\) with equality if and only if \\(Q = P\\).</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body"><p>Let \\(f = \\frac{dQ}{dP}\\). By Jensen's inequality applied to the convex function \\(\\varphi(t) = -\\log t\\):
    \\[ D_{KL}(Q \\| P) = \\int (-\\log(1/f)) \\, dQ = -\\int \\log(1/f) \\, dQ \\ge -\\log\\left(\\int \\frac{1}{f} \\, dQ\\right) = -\\log\\left(\\int \\frac{1}{f} \\cdot f \\, dP\\right) = -\\log(1) = 0. \\]
    Equality holds iff \\(1/f\\) is constant \\(Q\\)-a.e., i.e., \\(f = 1\\) \\(P\\)-a.e., i.e., \\(Q = P\\). \\(\\square\\)</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-kl-divergence"></div>

<h3>Dual Space of \\(L^1\\)</h3>
<div class="env-block theorem">
    <div class="env-title">Theorem 12.23 (Dual of \\(L^1\\))</div>
    <div class="env-body"><p>For a \\(\\sigma\\)-finite measure space \\((X, \\mathcal{M}, \\mu)\\), the dual space \\((L^1(\\mu))^*\\) is isometrically isomorphic to \\(L^\\infty(\\mu)\\). That is, every bounded linear functional \\(\\varphi\\) on \\(L^1(\\mu)\\) has the form
    \\[ \\varphi(f) = \\int_X fg \\, d\\mu \\]
    for a unique \\(g \\in L^\\infty(\\mu)\\), with \\(\\|\\varphi\\| = \\|g\\|_{L^\\infty}\\).</p></div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body"><p>Given \\(\\varphi \\in (L^1)^*\\), define \\(\\nu(E) = \\varphi(\\chi_E)\\). One checks that \\(\\nu\\) is a signed measure with \\(\\nu \\ll \\mu\\). By the Radon-Nikodym theorem, \\(\\nu(E) = \\int_E g \\, d\\mu\\) for some \\(g\\). Extending from indicators to simple functions and then to all of \\(L^1\\) gives \\(\\varphi(f) = \\int fg \\, d\\mu\\). The bound \\(|\\nu(E)| \\le \\|\\varphi\\| \\cdot \\mu(E)\\) implies \\(\\|g\\|_{L^\\infty} \\le \\|\\varphi\\|\\), and the reverse inequality is H&ouml;lder. \\(\\square\\)</p></div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 13</div>
    <div class="env-body">
        <p>The Radon-Nikodym derivative \\(d\\nu/d\\mu\\) is an "abstract" derivative relating two measures. Chapter 13 connects this to classical differentiation: the Lebesgue differentiation theorem shows that averaging a function over shrinking intervals recovers the function a.e. We will also study functions of bounded variation and absolutely continuous functions, arriving at a definitive version of the Fundamental Theorem of Calculus.</p>
    </div>
</div>

</div>`,
            visualizations: [
                {
                    id: 'viz-importance-sampling',
                    title: 'Importance Sampling via Change of Measure',
                    description: 'See how the Radon-Nikodym derivative serves as importance weights. Samples from P (blue) are reweighted by dQ/dP to estimate expectations under Q (orange).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 350, originY: 340});
                        var ctx = viz.ctx;
                        var muQ = 2.0;
                        var nSamples = 50;
                        var samples = [];
                        var seed = 42;

                        function pseudoRandom(s) {
                            s = Math.sin(s * 12.9898 + 78.233) * 43758.5453;
                            return s - Math.floor(s);
                        }

                        function boxMuller(s1, s2) {
                            var u1 = pseudoRandom(s1);
                            var u2 = pseudoRandom(s2);
                            if (u1 < 0.001) u1 = 0.001;
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        function generateSamples() {
                            samples = [];
                            for (var i = 0; i < nSamples; i++) {
                                var z = boxMuller(seed + i * 1.1, seed + i * 2.3 + 0.7);
                                samples.push(z);
                            }
                        }

                        function gaussian(x, m) {
                            return Math.exp(-0.5 * (x - m) * (x - m)) / Math.sqrt(2 * Math.PI);
                        }

                        generateSamples();

                        function draw() {
                            viz.clear();

                            function toSx(x) { return 350 + x * 70; }
                            function toSy(y) { return 180 - y * 350; }

                            // Top: densities
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Importance Sampling: Estimate E_Q[g(X)] using samples from P', 350, 8);

                            // Axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(30, 180); ctx.lineTo(670, 180); ctx.stroke();

                            // P density
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -4 + 8 * i / 300;
                                var y = gaussian(x, 0);
                                if (i === 0) ctx.moveTo(toSx(x), toSy(y));
                                else ctx.lineTo(toSx(x), toSy(y));
                            }
                            ctx.stroke();

                            // Q density
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j <= 300; j++) {
                                var xj = -4 + 8 * j / 300;
                                var yj = gaussian(xj, muQ);
                                if (j === 0) ctx.moveTo(toSx(xj), toSy(yj));
                                else ctx.lineTo(toSx(xj), toSy(yj));
                            }
                            ctx.stroke();

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('P = N(0,1) [proposal]', 30, 25);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Q = N(' + muQ.toFixed(1) + ',1) [target]', 30, 43);

                            // Bottom: samples with weights
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Samples from P with importance weights w = dQ/dP', 350, 210);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(30, 390); ctx.lineTo(670, 390); ctx.stroke();

                            // Draw samples as weighted points
                            var sumWeighted = 0;
                            var sumWeights = 0;
                            for (var k = 0; k < samples.length; k++) {
                                var xk = samples[k];
                                var w = gaussian(xk, muQ) / gaussian(xk, 0);
                                var sx = toSx(xk);

                                // Weight bar
                                var barH = Math.min(w * 30, 150);
                                ctx.fillStyle = viz.colors.green + '66';
                                ctx.fillRect(sx - 2, 390 - barH, 4, barH);

                                // Point
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath();
                                ctx.arc(sx, 390, 3, 0, Math.PI * 2);
                                ctx.fill();

                                sumWeighted += xk * w;
                                sumWeights += w;
                            }

                            // Estimate E_Q[X] = E_P[X * dQ/dP] / E_P[dQ/dP]
                            var estimate = sumWeighted / sumWeights;
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Estimate of E_Q[X]: ' + estimate.toFixed(3) + '  (true = ' + muQ.toFixed(1) + ')', 30, 400);

                            // Mark estimate
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            var estSx = toSx(estimate);
                            ctx.beginPath();
                            ctx.moveTo(estSx, 380);
                            ctx.lineTo(estSx, 395);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(estSx - 5, 380);
                            ctx.lineTo(estSx, 374);
                            ctx.lineTo(estSx + 5, 380);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.green;
                            ctx.fill();
                        }

                        draw();

                        VizEngine.createSlider(controls, 'mu_Q', -2.0, 3.0, muQ, 0.1, function(v) { muQ = v; draw(); });
                        VizEngine.createSlider(controls, 'n samples', 10, 200, nSamples, 1, function(v) { nSamples = Math.round(v); generateSamples(); draw(); });
                        VizEngine.createButton(controls, 'Resample', function() { seed = Math.random() * 10000; generateSamples(); draw(); });
                    }
                },
                {
                    id: 'viz-kl-divergence',
                    title: 'Kullback-Leibler Divergence Between Gaussians',
                    description: 'Visualize the KL divergence D_KL(Q || P) as a function of the mean shift between two Gaussians. The divergence measures how different Q is from P.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originX: 80, originY: 350});
                        var ctx = viz.ctx;
                        var muQ = 1.0;
                        var sigmaQ = 1.0;

                        function draw() {
                            viz.clear();

                            function toSx(x) { return 350 + x * 70; }
                            function toSyTop(y) { return 160 - y * 300; }

                            // Top panel: densities
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('KL Divergence: D_KL(Q || P)', 350, 8);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(30, 160); ctx.lineTo(670, 160); ctx.stroke();

                            // P = N(0,1) density
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -4 + 8 * i / 300;
                                var y = Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
                                if (i === 0) ctx.moveTo(toSx(x), toSyTop(y));
                                else ctx.lineTo(toSx(x), toSyTop(y));
                            }
                            ctx.stroke();

                            // Q = N(muQ, sigmaQ^2) density
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j <= 300; j++) {
                                var xj = -4 + 8 * j / 300;
                                var yj = Math.exp(-0.5 * ((xj - muQ) / sigmaQ) * ((xj - muQ) / sigmaQ)) / (sigmaQ * Math.sqrt(2 * Math.PI));
                                if (j === 0) ctx.moveTo(toSx(xj), toSyTop(yj));
                                else ctx.lineTo(toSx(xj), toSyTop(yj));
                            }
                            ctx.stroke();

                            // Shade KL integrand (where Q log(Q/P) is large)
                            ctx.fillStyle = viz.colors.purple + '33';
                            ctx.beginPath();
                            ctx.moveTo(toSx(-4), 160);
                            for (var k = 0; k <= 300; k++) {
                                var xk = -4 + 8 * k / 300;
                                var qx = Math.exp(-0.5 * ((xk - muQ) / sigmaQ) * ((xk - muQ) / sigmaQ)) / (sigmaQ * Math.sqrt(2 * Math.PI));
                                var px = Math.exp(-0.5 * xk * xk) / Math.sqrt(2 * Math.PI);
                                var integrand = 0;
                                if (qx > 1e-10 && px > 1e-10) {
                                    integrand = qx * Math.log(qx / px);
                                }
                                if (integrand < 0) integrand = 0;
                                ctx.lineTo(toSx(xk), toSyTop(integrand * 0.5));
                            }
                            ctx.lineTo(toSx(4), 160);
                            ctx.closePath();
                            ctx.fill();

                            // Labels
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('P = N(0, 1)', 30, 25);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Q = N(' + muQ.toFixed(1) + ', ' + (sigmaQ * sigmaQ).toFixed(1) + ')', 30, 43);

                            // Compute KL divergence analytically
                            // D_KL(Q || P) for Q = N(muQ, sigmaQ^2), P = N(0,1)
                            // = log(1/sigmaQ) + (sigmaQ^2 + muQ^2)/(2) - 1/2
                            var kl = Math.log(1 / sigmaQ) + (sigmaQ * sigmaQ + muQ * muQ) / 2 - 0.5;

                            // Bottom panel: KL value display
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('D_KL(Q || P) = ' + kl.toFixed(4), 350, 195);

                            // Bar visualization of KL
                            var barWidth = Math.min(kl * 80, 500);
                            ctx.fillStyle = viz.colors.purple + '55';
                            ctx.fillRect(100, 230, barWidth, 30);
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(100, 230, barWidth, 30);

                            // Decomposition
                            var klMean = muQ * muQ / 2;
                            var klVar = Math.log(1 / sigmaQ) + sigmaQ * sigmaQ / 2 - 0.5;

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Mean contribution: mu^2/2 = ' + klMean.toFixed(4), 100, 280);
                            ctx.fillStyle = viz.colors.pink;
                            ctx.fillText('Variance contribution: ln(1/sigma) + (sigma^2-1)/2 = ' + klVar.toFixed(4), 100, 300);

                            // Mean bar
                            var meanBar = Math.min(klMean * 80, 500);
                            ctx.fillStyle = viz.colors.teal + '55';
                            ctx.fillRect(100, 320, meanBar, 15);
                            // Var bar
                            var varBar = Math.min(klVar * 80, 500);
                            ctx.fillStyle = viz.colors.pink + '55';
                            ctx.fillRect(100 + meanBar, 320, varBar, 15);

                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('KL divergence >= 0 (Gibbs\' inequality)', 100, 355);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'mu_Q', -3.0, 3.0, muQ, 0.1, function(v) { muQ = v; draw(); });
                        VizEngine.createSlider(controls, 'sigma_Q', 0.3, 3.0, sigmaQ, 0.1, function(v) { sigmaQ = v; draw(); });
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(P = N(0,1)\\) and \\(Q = N(\\mu, \\sigma^2)\\). Compute \\(D_{KL}(Q \\| P)\\) in closed form.',
                    hint: 'Use \\(D_{KL}(Q \\| P) = E_Q[\\log(dQ/dP)] = E_Q[\\log q(X) - \\log p(X)]\\) and expand.',
                    solution: 'We have \\(\\log \\frac{q(x)}{p(x)} = \\log \\frac{1/\\sigma}{1} + \\frac{x^2}{2} - \\frac{(x-\\mu)^2}{2\\sigma^2}\\). Taking expectations under \\(Q\\) (so \\(E_Q[X] = \\mu\\), \\(E_Q[X^2] = \\sigma^2 + \\mu^2\\)): \\(D_{KL}(Q \\| P) = -\\log\\sigma + \\frac{\\sigma^2 + \\mu^2}{2} - \\frac{1}{2} = \\log(1/\\sigma) + \\frac{\\sigma^2 + \\mu^2 - 1}{2}\\).'
                },
                {
                    question: 'Show that conditional expectation \\(E[X|\\mathcal{G}]\\) is a contraction on \\(L^2\\): \\(\\|E[X|\\mathcal{G}]\\|_2 \\le \\|X\\|_2\\).',
                    hint: 'Use the tower property and Cauchy-Schwarz, or note that conditional expectation is an orthogonal projection.',
                    solution: 'Conditional expectation is the orthogonal projection from \\(L^2(\\mathcal{F})\\) onto the closed subspace \\(L^2(\\mathcal{G})\\). Therefore \\(\\|E[X|\\mathcal{G}]\\|_2 \\le \\|X\\|_2\\) (projections are contractions). Alternatively: \\(\\|E[X|\\mathcal{G}]\\|_2^2 = E[(E[X|\\mathcal{G}])^2] \\le E[E[X^2|\\mathcal{G}]] = E[X^2] = \\|X\\|_2^2\\), where the inequality uses Jensen\'s inequality for conditional expectation (since \\(t \\mapsto t^2\\) is convex).'
                },
                {
                    question: 'Using the Radon-Nikodym theorem, prove that \\((L^1(\\mu))^* \\cong L^\\infty(\\mu)\\) for a finite measure \\(\\mu\\). Specifically, show how to construct the representing function \\(g \\in L^\\infty\\) from a bounded linear functional \\(\\varphi\\) on \\(L^1\\).',
                    hint: 'Define \\(\\nu(E) = \\varphi(\\chi_E)\\) and show it is a signed measure absolutely continuous with respect to \\(\\mu\\).',
                    solution: 'Given \\(\\varphi \\in (L^1)^*\\), define \\(\\nu(E) = \\varphi(\\chi_E)\\). Then \\(\\nu\\) is finitely additive on \\(\\mathcal{M}\\). Countable additivity: if \\(E = \\bigsqcup E_n\\), then \\(\\chi_E = \\sum \\chi_{E_n}\\) in \\(L^1\\) (by dominated convergence), so \\(\\nu(E) = \\sum \\varphi(\\chi_{E_n}) = \\sum \\nu(E_n)\\). Absolute continuity: \\(|\\nu(E)| = |\\varphi(\\chi_E)| \\le \\|\\varphi\\| \\cdot \\|\\chi_E\\|_1 = \\|\\varphi\\| \\cdot \\mu(E)\\), so \\(\\mu(E) = 0 \\Rightarrow \\nu(E) = 0\\). By Radon-Nikodym, \\(\\nu(E) = \\int_E g \\, d\\mu\\) for some \\(g\\). The bound \\(|\\int_E g \\, d\\mu| \\le \\|\\varphi\\| \\cdot \\mu(E)\\) implies \\(|g| \\le \\|\\varphi\\|\\) a.e., so \\(g \\in L^\\infty\\). Extending from indicators to simple functions to all of \\(L^1\\) gives \\(\\varphi(f) = \\int fg \\, d\\mu\\).'
                }
            ]
        }
    ]
});
