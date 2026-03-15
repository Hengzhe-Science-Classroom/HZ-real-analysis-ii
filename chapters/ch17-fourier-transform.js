window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    title: 'The Fourier Transform',
    subtitle: 'From periodic to non-periodic: the Fourier transform on L\u00B9 and L\u00B2, Plancherel, and inversion.',
    sections: [
        // ================================================================
        // SECTION 1: The Fourier Transform on L^1
        // ================================================================
        {
            id: 'ch17-sec01',
            title: 'The Fourier Transform on L\u00B9',
            content: `
<div class="env-block intuition">
    <div class="env-title">From Sums to Integrals: The Fourier Transform</div>
    <div class="env-body">
        <p>Chapter 16 showed that every \\(L^2\\) periodic function can be expanded in a Fourier series, a sum over discrete frequencies. Now, by letting the period go to infinity, we replace sums by integrals and pass to the <em>Fourier transform</em>, defined for functions on all of \\(\\mathbb{R}\\). This is the capstone of the course: the Fourier transform draws on measure theory (Chapter 0-3), the Lebesgue integral and DCT (Chapters 5-6), \\(L^p\\) space theory (Chapter 8), Hilbert space structure (Chapter 9), and duality (Chapter 10). It is one of the most powerful and widely used tools in all of mathematics.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Define the Fourier transform on \\(L^1(\\mathbb{R})\\), compute explicit transform pairs (Gaussian, indicator functions, exponential decay), and prove basic continuity and decay properties.</p>
<h2>The Fourier Transform on \\(L^1\\)</h2>
<p>In the previous chapter we studied Fourier series, which decompose <em>periodic</em> functions into discrete frequencies. Now we make a fundamental leap: by letting the period tend to infinity, we pass from sums to integrals and from periodic to <em>non-periodic</em> functions. The result is the <strong>Fourier transform</strong>, one of the most powerful tools in all of analysis.</p>

<div class="env-block definition">
<div class="env-title">Definition 17.1 (Fourier Transform)</div>
<div class="env-body"><p>For \\(f \\in L^1(\\mathbb{R})\\), the <strong>Fourier transform</strong> of \\(f\\) is the function \\(\\hat{f} : \\mathbb{R} \\to \\mathbb{C}\\) defined by</p>
\\[\\hat{f}(\\xi) = \\int_{-\\infty}^{\\infty} f(x)\\, e^{-2\\pi i x \\xi}\\, dx.\\]
<p>This is also written \\(\\mathcal{F}f(\\xi)\\) or \\(\\mathcal{F}[f](\\xi)\\).</p></div>
</div>

<p>The integral converges absolutely for every \\(\\xi \\in \\mathbb{R}\\) since \\(|f(x)e^{-2\\pi i x\\xi}| = |f(x)|\\) and \\(f \\in L^1\\). Hence \\(\\hat{f}\\) is well-defined everywhere.</p>

<div class="env-block proposition">
<div class="env-title">Proposition 17.2 (Basic Properties)</div>
<div class="env-body"><p>For \\(f \\in L^1(\\mathbb{R})\\):</p>
<ol>
<li><strong>Boundedness:</strong> \\(\\|\\hat{f}\\|_\\infty \\le \\|f\\|_1\\).</li>
<li><strong>Continuity:</strong> \\(\\hat{f}\\) is uniformly continuous on \\(\\mathbb{R}\\).</li>
<li><strong>Linearity:</strong> \\(\\widehat{\\alpha f + \\beta g} = \\alpha\\hat{f} + \\beta\\hat{g}\\).</li>
</ol></div>
</div>

<div class="env-block proof">
<div class="env-title">Proof</div>
<div class="env-body"><p>(1) is immediate: \\(|\\hat{f}(\\xi)| \\le \\int |f(x)|\\,dx = \\|f\\|_1\\).</p>
<p>(2) We show uniform continuity. For any \\(\\xi, \\eta\\):</p>
\\[|\\hat{f}(\\xi) - \\hat{f}(\\eta)| \\le \\int |f(x)|\\,|e^{-2\\pi i x\\xi} - e^{-2\\pi i x\\eta}|\\,dx.\\]
<p>Since \\(|e^{-2\\pi i x\\xi} - e^{-2\\pi i x\\eta}| \\le 2\\) and \\(\\to 0\\) as \\(\\eta \\to \\xi\\) for each \\(x\\), the dominated convergence theorem gives \\(\\hat{f}(\\eta) \\to \\hat{f}(\\xi)\\). Since the bound is independent of \\(\\xi\\), convergence is uniform.</p>
<p>(3) is immediate from linearity of integration.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example 17.3 (Fourier Transform of a Gaussian)</div>
<div class="env-body"><p>Let \\(f(x) = e^{-\\pi x^2}\\). Then \\(\\hat{f}(\\xi) = e^{-\\pi\\xi^2}\\).</p>
<p>The Gaussian is an <em>eigenfunction</em> of the Fourier transform. This remarkable fact is proved by completing the square in the exponent and using \\(\\int e^{-\\pi x^2}dx = 1\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example 17.4 (Rectangular Pulse and Sinc)</div>
<div class="env-body"><p>Let \\(f = \\mathbf{1}_{[-1/2,\\,1/2]}\\) be the indicator of \\([-\\tfrac{1}{2}, \\tfrac{1}{2}]\\). Then</p>
\\[\\hat{f}(\\xi) = \\int_{-1/2}^{1/2} e^{-2\\pi i x\\xi}\\,dx = \\frac{\\sin(\\pi\\xi)}{\\pi\\xi} = \\operatorname{sinc}(\\xi).\\]
<p>The sinc function decays as \\(O(1/|\\xi|)\\) but is not in \\(L^1\\), so the rectangular pulse illustrates that \\(\\hat{f}\\) may fail to be integrable even when \\(f \\in L^1\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example 17.5 (Two-Sided Exponential)</div>
<div class="env-body"><p>Let \\(f(x) = e^{-2\\pi a|x|}\\) for \\(a > 0\\). Then</p>
\\[\\hat{f}(\\xi) = \\frac{2a}{(2\\pi a)^2 + (2\\pi\\xi)^2} \\cdot 2\\pi = \\frac{a}{\\pi(a^2 + \\xi^2)},\\]
<p>which is a <em>Lorentzian</em> (Cauchy distribution density up to normalization). Narrow exponentials produce wide Lorentzians and vice versa.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-fourier-transform-pairs"></div>`,
            visualizations: [
                {
                    id: 'viz-fourier-transform-pairs',
                    title: 'Fourier Transform Pairs',
                    description: 'Compare a function f(x) with its Fourier transform f-hat(xi). Select different examples.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 50, originY: 210});
                        var ctx = viz.ctx;

                        var pairs = [
                            {
                                name: 'Gaussian',
                                f: function(x) { return Math.exp(-Math.PI * x * x); },
                                fhat: function(xi) { return Math.exp(-Math.PI * xi * xi); },
                                desc: 'f(x) = exp(-pi x^2),  f-hat(xi) = exp(-pi xi^2)'
                            },
                            {
                                name: 'Rectangular',
                                f: function(x) { return Math.abs(x) <= 0.5 ? 1 : 0; },
                                fhat: function(xi) { return Math.abs(xi) < 0.001 ? 1 : Math.sin(Math.PI * xi) / (Math.PI * xi); },
                                desc: 'f = 1_{[-1/2,1/2]},  f-hat(xi) = sinc(xi)'
                            },
                            {
                                name: 'Two-Sided Exponential',
                                f: function(x) { return Math.exp(-2 * Math.PI * Math.abs(x)); },
                                fhat: function(xi) { return 1 / (Math.PI * (1 + xi * xi)); },
                                desc: 'f(x) = exp(-2pi|x|),  f-hat(xi) = 1/(pi(1+xi^2))'
                            },
                            {
                                name: 'Triangle',
                                f: function(x) { return Math.abs(x) <= 1 ? 1 - Math.abs(x) : 0; },
                                fhat: function(xi) { return Math.abs(xi) < 0.001 ? 1 : Math.pow(Math.sin(Math.PI * xi) / (Math.PI * xi), 2); },
                                desc: 'f(x) = (1-|x|)+,  f-hat(xi) = sinc^2(xi)'
                            }
                        ];

                        var current = 0;

                        for (var i = 0; i < pairs.length; i++) {
                            (function(idx) {
                                VizEngine.createButton(controls, pairs[idx].name, function() {
                                    current = idx;
                                    draw();
                                });
                            })(i);
                        }

                        function draw() {
                            var halfW = viz.width / 2;
                            var p = pairs[current];

                            viz.clear();

                            // Left panel: f(x) - time domain
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(0, 0, halfW - 10, viz.height);
                            ctx.clip();

                            var leftViz = {
                                originX: halfW / 2,
                                originY: viz.height * 0.6,
                                scale: viz.scale
                            };

                            // Grid + axes for left panel
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gx = -6; gx <= 6; gx++) {
                                var sx = leftViz.originX + gx * leftViz.scale;
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = -4; gy <= 4; gy++) {
                                var sy = leftViz.originY - gy * leftViz.scale;
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(halfW - 10, sy); ctx.stroke();
                            }
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(0, leftViz.originY); ctx.lineTo(halfW - 10, leftViz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(leftViz.originX, 0); ctx.lineTo(leftViz.originX, viz.height); ctx.stroke();

                            // Draw f(x)
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var x = -6 + 12 * i / 400;
                                var y = p.f(x);
                                if (!isFinite(y)) { started = false; continue; }
                                var px = leftViz.originX + x * leftViz.scale;
                                var py = leftViz.originY - y * leftViz.scale;
                                if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('f(x) - Time Domain', halfW / 2, 22);

                            ctx.restore();

                            // Right panel: f-hat(xi) - frequency domain
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(halfW + 10, 0, halfW - 10, viz.height);
                            ctx.clip();

                            var rightViz = {
                                originX: halfW + 10 + (halfW - 10) / 2,
                                originY: viz.height * 0.6,
                                scale: viz.scale
                            };

                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gx = -6; gx <= 6; gx++) {
                                var sx = rightViz.originX + gx * rightViz.scale;
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = -4; gy <= 4; gy++) {
                                var sy = rightViz.originY - gy * rightViz.scale;
                                ctx.beginPath(); ctx.moveTo(halfW + 10, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(halfW + 10, rightViz.originY); ctx.lineTo(viz.width, rightViz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rightViz.originX, 0); ctx.lineTo(rightViz.originX, viz.height); ctx.stroke();

                            // Draw f-hat(xi)
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 400; i++) {
                                var xi = -6 + 12 * i / 400;
                                var y = p.fhat(xi);
                                if (!isFinite(y)) { started = false; continue; }
                                var px = rightViz.originX + xi * rightViz.scale;
                                var py = rightViz.originY - y * rightViz.scale;
                                if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('f-hat(xi) - Frequency Domain', halfW + 10 + (halfW - 10) / 2, 22);

                            ctx.restore();

                            // Divider
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(halfW, 0); ctx.lineTo(halfW, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Description
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(p.desc, viz.width / 2, viz.height - 12);
                        }

                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex01',
                    question: 'Compute the Fourier transform of \\(f(x) = e^{-a|x|}\\) for \\(a > 0\\) directly from the definition.',
                    hint: 'Split the integral into \\((-\\infty, 0)\\) and \\((0, \\infty)\\) and evaluate each as a geometric integral.',
                    solution: 'We have \\(\\hat{f}(\\xi) = \\int_0^\\infty e^{-ax} e^{-2\\pi i x\\xi}\\,dx + \\int_{-\\infty}^0 e^{ax} e^{-2\\pi i x\\xi}\\,dx = \\frac{1}{a + 2\\pi i\\xi} + \\frac{1}{a - 2\\pi i\\xi} = \\frac{2a}{a^2 + 4\\pi^2\\xi^2}\\).'
                },
                {
                    id: 'ch17-ex02',
                    question: 'Show that \\(\\hat{f}\\) is uniformly continuous on \\(\\mathbb{R}\\) for any \\(f \\in L^1(\\mathbb{R})\\).',
                    hint: 'Use the dominated convergence theorem with dominating function \\(2|f(x)|\\) to show \\(|\\hat{f}(\\xi) - \\hat{f}(\\eta)| \\to 0\\) uniformly.',
                    solution: 'We have \\(|\\hat{f}(\\xi) - \\hat{f}(\\eta)| \\le \\int |f(x)||e^{-2\\pi ix\\xi} - e^{-2\\pi ix\\eta}|\\,dx\\). The integrand is bounded by \\(2|f(x)| \\in L^1\\) and converges to 0 pointwise as \\(|\\xi - \\eta| \\to 0\\). By DCT, the integral tends to 0, and the bound is independent of \\(\\xi\\), so convergence is uniform.'
                },
                {
                    id: 'ch17-ex03',
                    question: 'Verify that the Gaussian \\(f(x) = e^{-\\pi x^2}\\) satisfies \\(\\hat{f}(\\xi) = f(\\xi)\\) by completing the square.',
                    hint: 'Write \\(-\\pi x^2 - 2\\pi ix\\xi = -\\pi(x + i\\xi)^2 - \\pi\\xi^2\\) and shift the contour of integration.',
                    solution: 'We have \\(\\hat{f}(\\xi) = \\int e^{-\\pi x^2 - 2\\pi ix\\xi}dx = e^{-\\pi\\xi^2}\\int e^{-\\pi(x+i\\xi)^2}dx\\). Shifting the contour \\(x \\mapsto x - i\\xi\\) (justified by analyticity and decay), we get \\(\\int e^{-\\pi x^2}dx = 1\\). Thus \\(\\hat{f}(\\xi) = e^{-\\pi\\xi^2}\\).'
                }
            ]
        },
        // ================================================================
        // SECTION 2: Properties of the Fourier Transform
        // ================================================================
        {
            id: 'ch17-sec02',
            title: 'Properties of the Fourier Transform',
            content: `
<p class="section-bridge"><em>The Fourier transform converts operations in the time domain into simpler operations in the frequency domain. Differentiation becomes multiplication, convolution becomes pointwise multiplication, and translation becomes modulation. These algebraic properties are what make the Fourier transform so useful for solving differential equations.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Prove the fundamental operational properties of the Fourier transform: behavior under translation, modulation, scaling, differentiation, and convolution. State and prove the convolution theorem.</p>
<h2>Properties of the Fourier Transform</h2>
<p>The Fourier transform converts operations in the time domain (translation, dilation, differentiation) into algebraic operations in the frequency domain. This interplay is what makes Fourier analysis so powerful.</p>

<div class="env-block theorem">
<div class="env-title">Theorem 17.6 (Operational Properties)</div>
<div class="env-body"><p>Let \\(f, g \\in L^1(\\mathbb{R})\\) and \\(a, b \\in \\mathbb{R}\\), \\(a \\ne 0\\). Then:</p>
<table style="width:100%; border-collapse:collapse; margin:8px 0;">
<tr><td style="padding:4px 8px; border-bottom:1px solid #333;"><strong>Operation on \\(f\\)</strong></td><td style="padding:4px 8px; border-bottom:1px solid #333;"><strong>Effect on \\(\\hat{f}\\)</strong></td></tr>
<tr><td style="padding:4px 8px;">Translation: \\(f(x - b)\\)</td><td style="padding:4px 8px;">\\(e^{-2\\pi i b\\xi}\\hat{f}(\\xi)\\)</td></tr>
<tr><td style="padding:4px 8px;">Modulation: \\(e^{2\\pi i bx}f(x)\\)</td><td style="padding:4px 8px;">\\(\\hat{f}(\\xi - b)\\)</td></tr>
<tr><td style="padding:4px 8px;">Dilation: \\(f(ax)\\)</td><td style="padding:4px 8px;">\\(\\frac{1}{|a|}\\hat{f}(\\xi/a)\\)</td></tr>
<tr><td style="padding:4px 8px;">Conjugation: \\(\\overline{f(x)}\\)</td><td style="padding:4px 8px;">\\(\\overline{\\hat{f}(-\\xi)}\\)</td></tr>
<tr><td style="padding:4px 8px;">Reflection: \\(f(-x)\\)</td><td style="padding:4px 8px;">\\(\\hat{f}(-\\xi)\\)</td></tr>
</table></div>
</div>

<div class="env-block proof">
<div class="env-title">Proof (Translation)</div>
<div class="env-body"><p>Let \\(g(x) = f(x - b)\\). Then \\(\\hat{g}(\\xi) = \\int f(x-b)e^{-2\\pi ix\\xi}dx\\). Substituting \\(u = x - b\\):</p>
\\[\\hat{g}(\\xi) = \\int f(u)e^{-2\\pi i(u+b)\\xi}du = e^{-2\\pi ib\\xi}\\int f(u)e^{-2\\pi iu\\xi}du = e^{-2\\pi ib\\xi}\\hat{f}(\\xi).\\]</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 17.7 (Differentiation and Multiplication)</div>
<div class="env-body"><p>If \\(f\\) and \\(xf(x)\\) are both in \\(L^1\\), then \\(\\hat{f}\\) is differentiable and</p>
\\[\\hat{f}'(\\xi) = \\widehat{(-2\\pi ix)f(x)}(\\xi).\\]
<p>Conversely, if \\(f\\) is differentiable with \\(f, f' \\in L^1\\), then</p>
\\[\\widehat{f'}(\\xi) = 2\\pi i\\xi \\cdot \\hat{f}(\\xi).\\]
<p>More generally, if \\(f^{(k)}\\) exists and \\(f, f', \\ldots, f^{(k)} \\in L^1\\), then \\(\\widehat{f^{(k)}}(\\xi) = (2\\pi i\\xi)^k \\hat{f}(\\xi)\\).</p></div>
</div>

<p>This theorem is the key to solving differential equations via Fourier transform: differentiation becomes multiplication by \\(2\\pi i\\xi\\), turning ODEs and PDEs into algebraic equations.</p>

<div class="env-block theorem">
<div class="env-title">Theorem 17.8 (Convolution Theorem)</div>
<div class="env-body"><p>For \\(f, g \\in L^1(\\mathbb{R})\\), define the <strong>convolution</strong></p>
\\[(f * g)(x) = \\int_{-\\infty}^{\\infty} f(x - t)g(t)\\,dt.\\]
<p>Then \\(f * g \\in L^1(\\mathbb{R})\\) and</p>
\\[\\widehat{f * g}(\\xi) = \\hat{f}(\\xi)\\cdot\\hat{g}(\\xi).\\]
<p>Convolution in the time domain becomes pointwise multiplication in the frequency domain.</p></div>
</div>

<div class="env-block proof">
<div class="env-title">Proof</div>
<div class="env-body"><p>By Fubini's theorem (\\(f, g \\in L^1\\) ensures integrability of the product):</p>
\\[\\widehat{f*g}(\\xi) = \\int\\!\\int f(x-t)g(t)\\,dt\\,e^{-2\\pi ix\\xi}dx = \\int g(t)e^{-2\\pi it\\xi}\\biggl(\\int f(u)e^{-2\\pi iu\\xi}du\\biggr)dt = \\hat{f}(\\xi)\\hat{g}(\\xi),\\]
<p>where we substituted \\(u = x - t\\) in the inner integral.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-convolution-theorem"></div>`,
            visualizations: [
                {
                    id: 'viz-convolution-theorem',
                    title: 'Convolution Theorem',
                    description: 'See how convolution in time domain corresponds to multiplication in frequency domain.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 440, scale: 40, originY: 220});
                        var ctx = viz.ctx;
                        var sigma1 = 0.5;
                        var sigma2 = 0.8;

                        var s1Slider = VizEngine.createSlider(controls, 'Width f:', 0.2, 2.0, sigma1, 0.1, function(v) { sigma1 = v; draw(); });
                        var s2Slider = VizEngine.createSlider(controls, 'Width g:', 0.2, 2.0, sigma2, 0.1, function(v) { sigma2 = v; draw(); });

                        function gauss(x, sigma) {
                            return Math.exp(-x * x / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                        }

                        function gaussFT(xi, sigma) {
                            return Math.exp(-2 * Math.PI * Math.PI * sigma * sigma * xi * xi);
                        }

                        function draw() {
                            viz.clear();

                            var halfW = viz.width / 2;
                            var topH = viz.height / 2 - 10;
                            var botY = viz.height / 2 + 10;

                            // Top-left: f and g in time domain
                            ctx.save();
                            ctx.beginPath(); ctx.rect(0, 0, halfW - 5, topH); ctx.clip();
                            var ox1 = halfW / 2, oy1 = topH * 0.7, sc = 35;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, oy1); ctx.lineTo(halfW - 5, oy1); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox1, 0); ctx.lineTo(ox1, topH); ctx.stroke();

                            // f(x)
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -5 + 10 * i / 300;
                                var y = gauss(x, sigma1);
                                var px = ox1 + x * sc, py = oy1 - y * sc * 3;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // g(x)
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -5 + 10 * i / 300;
                                var y = gauss(x, sigma2);
                                var px = ox1 + x * sc, py = oy1 - y * sc * 3;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.blue; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('f(x)', 10, 18);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('g(x)', 10, 34);
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Time Domain', halfW / 2, 12);
                            ctx.restore();

                            // Top-right: f-hat and g-hat in frequency domain
                            ctx.save();
                            ctx.beginPath(); ctx.rect(halfW + 5, 0, halfW - 5, topH); ctx.clip();
                            var ox2 = halfW + 5 + (halfW - 5) / 2, oy2 = topH * 0.7;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW + 5, oy2); ctx.lineTo(viz.width, oy2); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox2, 0); ctx.lineTo(ox2, topH); ctx.stroke();

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var xi = -5 + 10 * i / 300;
                                var y = gaussFT(xi, sigma1);
                                var px = ox2 + xi * sc, py = oy2 - y * sc * 3;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var xi = -5 + 10 * i / 300;
                                var y = gaussFT(xi, sigma2);
                                var px = ox2 + xi * sc, py = oy2 - y * sc * 3;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.blue; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('f-hat', halfW + 15, 18);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('g-hat', halfW + 15, 34);
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Frequency Domain', ox2, 12);
                            ctx.restore();

                            // Bottom-left: f*g convolution
                            ctx.save();
                            ctx.beginPath(); ctx.rect(0, botY, halfW - 5, viz.height - botY); ctx.clip();
                            var ox3 = halfW / 2, oy3 = botY + (viz.height - botY) * 0.7;
                            var sigmaConv = Math.sqrt(sigma1 * sigma1 + sigma2 * sigma2);

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, oy3); ctx.lineTo(halfW - 5, oy3); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox3, botY); ctx.lineTo(ox3, viz.height); ctx.stroke();

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -5 + 10 * i / 300;
                                var y = gauss(x, sigmaConv);
                                var px = ox3 + x * sc, py = oy3 - y * sc * 3;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.orange; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('(f * g)(x)', 10, botY + 16);
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Convolution', halfW / 2, botY + 12);
                            ctx.restore();

                            // Bottom-right: f-hat * g-hat product
                            ctx.save();
                            ctx.beginPath(); ctx.rect(halfW + 5, botY, halfW - 5, viz.height - botY); ctx.clip();
                            var ox4 = halfW + 5 + (halfW - 5) / 2, oy4 = botY + (viz.height - botY) * 0.7;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW + 5, oy4); ctx.lineTo(viz.width, oy4); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox4, botY); ctx.lineTo(ox4, viz.height); ctx.stroke();

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var xi = -5 + 10 * i / 300;
                                var y = gaussFT(xi, sigma1) * gaussFT(xi, sigma2);
                                var px = ox4 + xi * sc, py = oy4 - y * sc * 3;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.orange; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('f-hat . g-hat', halfW + 15, botY + 16);
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Pointwise Product', ox4, botY + 12);
                            ctx.restore();

                            // Arrows
                            ctx.fillStyle = viz.colors.yellow; ctx.font = 'bold 24px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('\u2194', halfW, topH / 2);
                            ctx.fillText('\u2194', halfW, botY + (viz.height - botY) / 2);
                            ctx.fillText('\u2193', halfW / 2, viz.height / 2);
                            ctx.fillText('\u2193', halfW + (halfW) / 2, viz.height / 2);

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('F', halfW + 12, topH / 2 - 12);
                            ctx.fillText('F', halfW + 12, botY + (viz.height - botY) / 2 - 12);
                            ctx.fillText('*', halfW / 2 + 14, viz.height / 2 - 2);
                            ctx.fillText('\u00B7', halfW + halfW / 2 + 14, viz.height / 2 - 2);
                        }

                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex04',
                    question: 'Show that if \\(g(x) = f(x - b)\\), then \\(\\hat{g}(\\xi) = e^{-2\\pi i b\\xi}\\hat{f}(\\xi)\\).',
                    hint: 'Use the substitution \\(u = x - b\\) in the Fourier integral.',
                    solution: 'We have \\(\\hat{g}(\\xi) = \\int f(x-b)e^{-2\\pi ix\\xi}dx = \\int f(u)e^{-2\\pi i(u+b)\\xi}du = e^{-2\\pi ib\\xi}\\hat{f}(\\xi)\\).'
                },
                {
                    id: 'ch17-ex05',
                    question: 'Prove the dilation property: if \\(g(x) = f(ax)\\) for \\(a \\ne 0\\), then \\(\\hat{g}(\\xi) = \\frac{1}{|a|}\\hat{f}(\\xi/a)\\).',
                    hint: 'Substitute \\(u = ax\\) and consider the cases \\(a > 0\\) and \\(a < 0\\) separately.',
                    solution: 'For \\(a > 0\\): \\(\\hat{g}(\\xi) = \\int f(ax)e^{-2\\pi ix\\xi}dx\\). Let \\(u = ax\\), \\(dx = du/a\\). Then \\(\\hat{g}(\\xi) = \\frac{1}{a}\\int f(u)e^{-2\\pi i(u/a)\\xi}du = \\frac{1}{a}\\hat{f}(\\xi/a)\\). For \\(a < 0\\), the orientation reversal introduces an extra minus sign, giving \\(1/|a|\\).'
                },
                {
                    id: 'ch17-ex06',
                    question: 'Prove the convolution theorem: \\(\\widehat{f * g}(\\xi) = \\hat{f}(\\xi)\\hat{g}(\\xi)\\) for \\(f, g \\in L^1(\\mathbb{R})\\).',
                    hint: 'Apply Fubini to swap the order of integration, then substitute \\(u = x - t\\).',
                    solution: 'We have \\(\\widehat{f*g}(\\xi) = \\int\\left(\\int f(x-t)g(t)dt\\right)e^{-2\\pi ix\\xi}dx\\). By Fubini (justified since \\(f,g \\in L^1\\)), swap the integrals. Substitute \\(u = x - t\\): \\(= \\int g(t)e^{-2\\pi it\\xi}dt \\cdot \\int f(u)e^{-2\\pi iu\\xi}du = \\hat{g}(\\xi)\\hat{f}(\\xi)\\).'
                }
            ]
        },
        // ================================================================
        // SECTION 3: The Riemann-Lebesgue Lemma
        // ================================================================
        {
            id: 'ch17-sec03',
            title: 'The Riemann-Lebesgue Lemma',
            content: `
<p class="section-bridge"><em>The Riemann-Lebesgue lemma, a deep consequence of the Lebesgue integral, says that the Fourier transform of an \\(L^1\\) function vanishes at infinity. This "mixing" or "cancellation" phenomenon is a fundamental constraint on Fourier transforms and has implications for signal processing, number theory, and PDEs.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Riemann-Lebesgue lemma, discuss its interpretation (high-frequency oscillations average out under integration), and see applications to asymptotic analysis.</p>
<h2>The Riemann-Lebesgue Lemma</h2>
<p>One of the most fundamental results about the Fourier transform is that it maps \\(L^1\\) functions to functions that <em>vanish at infinity</em>. This is the celebrated Riemann-Lebesgue lemma.</p>

<div class="env-block definition">
<div class="env-title">Definition 17.9 (Vanishing at Infinity)</div>
<div class="env-body"><p>A continuous function \\(g: \\mathbb{R} \\to \\mathbb{C}\\) is said to <strong>vanish at infinity</strong>, written \\(g \\in C_0(\\mathbb{R})\\), if for every \\(\\varepsilon > 0\\) there exists \\(R > 0\\) such that \\(|g(x)| < \\varepsilon\\) whenever \\(|x| > R\\).</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 17.10 (Riemann-Lebesgue Lemma)</div>
<div class="env-body"><p>If \\(f \\in L^1(\\mathbb{R})\\), then \\(\\hat{f} \\in C_0(\\mathbb{R})\\). That is,</p>
\\[\\lim_{|\\xi| \\to \\infty} \\hat{f}(\\xi) = 0.\\]</div>
</div>

<div class="env-block proof">
<div class="env-title">Proof</div>
<div class="env-body"><p><strong>Step 1:</strong> Verify for indicator functions. If \\(f = \\mathbf{1}_{[a,b]}\\), then</p>
\\[\\hat{f}(\\xi) = \\int_a^b e^{-2\\pi ix\\xi}dx = \\frac{e^{-2\\pi ia\\xi} - e^{-2\\pi ib\\xi}}{2\\pi i\\xi} \\to 0 \\text{ as } |\\xi| \\to \\infty.\\]
<p><strong>Step 2:</strong> By linearity, the result holds for all step functions (finite linear combinations of indicators).</p>
<p><strong>Step 3:</strong> For general \\(f \\in L^1\\), approximate by step functions. Given \\(\\varepsilon > 0\\), choose a step function \\(\\varphi\\) with \\(\\|f - \\varphi\\|_1 < \\varepsilon/2\\). Then</p>
\\[|\\hat{f}(\\xi)| \\le |\\hat{f}(\\xi) - \\hat{\\varphi}(\\xi)| + |\\hat{\\varphi}(\\xi)| \\le \\|f - \\varphi\\|_1 + |\\hat{\\varphi}(\\xi)| < \\varepsilon/2 + |\\hat{\\varphi}(\\xi)|.\\]
<p>Since \\(\\hat{\\varphi}(\\xi) \\to 0\\), there exists \\(R\\) such that \\(|\\hat{\\varphi}(\\xi)| < \\varepsilon/2\\) for \\(|\\xi| > R\\), giving \\(|\\hat{f}(\\xi)| < \\varepsilon\\).</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Remark 17.11</div>
<div class="env-body"><p>The Riemann-Lebesgue lemma tells us that \\(\\mathcal{F}: L^1(\\mathbb{R}) \\to C_0(\\mathbb{R})\\) is a bounded linear map. However, this map is <em>not surjective</em>: not every function in \\(C_0(\\mathbb{R})\\) is the Fourier transform of an \\(L^1\\) function.</p></div>
</div>

<div class="env-block corollary">
<div class="env-title">Corollary 17.12</div>
<div class="env-body"><p>The Fourier transform \\(\\mathcal{F}: L^1(\\mathbb{R}) \\to C_0(\\mathbb{R})\\) satisfies \\(\\|\\hat{f}\\|_\\infty \\le \\|f\\|_1\\). Hence \\(\\mathcal{F}\\) is a bounded linear operator with \\(\\|\\mathcal{F}\\| \\le 1\\). In fact \\(\\|\\mathcal{F}\\| = 1\\) since \\(\\hat{f}(0) = \\int f = \\|f\\|_1\\) when \\(f \\ge 0\\).</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example 17.13 (Rate of Decay)</div>
<div class="env-body"><p>The rate at which \\(\\hat{f}(\\xi) \\to 0\\) depends on the smoothness of \\(f\\):</p>
<ul>
<li>If \\(f\\) is merely \\(L^1\\), we only know \\(\\hat{f}(\\xi) \\to 0\\) with no rate.</li>
<li>If \\(f\\) has \\(k\\) derivatives in \\(L^1\\), then \\(\\hat{f}(\\xi) = O(|\\xi|^{-k})\\) as \\(|\\xi| \\to \\infty\\).</li>
<li>If \\(f\\) is a Schwartz function, then \\(\\hat{f}(\\xi)\\) decays faster than any polynomial.</li>
</ul></div>
</div>

<div class="viz-placeholder" data-viz="viz-riemann-lebesgue"></div>`,
            visualizations: [
                {
                    id: 'viz-riemann-lebesgue',
                    title: 'Riemann-Lebesgue Lemma',
                    description: 'Watch how the Fourier transform decays at high frequencies. The smoothness of f controls the rate of decay.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 400, scale: 40});
                        var ctx = viz.ctx;

                        var examples = [
                            {
                                name: 'Rectangular (discontinuous)',
                                f: function(x) { return Math.abs(x) <= 0.5 ? 1 : 0; },
                                fhat: function(xi) { return Math.abs(xi) < 0.001 ? 1 : Math.sin(Math.PI * xi) / (Math.PI * xi); },
                                decay: 'O(1/|xi|)',
                                color: viz.colors.blue
                            },
                            {
                                name: 'Triangle (C^0)',
                                f: function(x) { return Math.abs(x) <= 1 ? 1 - Math.abs(x) : 0; },
                                fhat: function(xi) { return Math.abs(xi) < 0.001 ? 1 : Math.pow(Math.sin(Math.PI * xi) / (Math.PI * xi), 2); },
                                decay: 'O(1/|xi|^2)',
                                color: viz.colors.teal
                            },
                            {
                                name: 'Gaussian (C^inf)',
                                f: function(x) { return Math.exp(-Math.PI * x * x); },
                                fhat: function(xi) { return Math.exp(-Math.PI * xi * xi); },
                                decay: 'faster than any polynomial',
                                color: viz.colors.orange
                            }
                        ];

                        var showAll = true;
                        VizEngine.createButton(controls, 'Show All', function() { showAll = true; draw(); });
                        for (var i = 0; i < examples.length; i++) {
                            (function(idx) {
                                VizEngine.createButton(controls, examples[idx].name, function() {
                                    showAll = false;
                                    selectedIdx = idx;
                                    draw();
                                });
                            })(i);
                        }
                        var selectedIdx = 0;

                        function draw() {
                            viz.clear();

                            var oX = viz.width / 2, oY = viz.height * 0.55, sc = 30;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(0, oY); ctx.lineTo(viz.width, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(oX, 0); ctx.lineTo(oX, viz.height); ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            for (var t = -10; t <= 10; t++) {
                                if (t === 0) continue;
                                var tx = oX + t * sc;
                                if (tx > 10 && tx < viz.width - 10) {
                                    ctx.fillText(t.toString(), tx, oY + 14);
                                }
                            }

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('|f-hat(xi)| decay as |xi| -> infinity', viz.width / 2, 20);

                            var toDraw = showAll ? examples : [examples[selectedIdx]];

                            for (var e = 0; e < toDraw.length; e++) {
                                var ex = toDraw[e];
                                ctx.strokeStyle = ex.color; ctx.lineWidth = 2;
                                ctx.beginPath();
                                var started = false;
                                for (var i = 0; i <= 600; i++) {
                                    var xi = -12 + 24 * i / 600;
                                    var y = Math.abs(ex.fhat(xi));
                                    if (!isFinite(y)) { started = false; continue; }
                                    var px = oX + xi * sc;
                                    var py = oY - y * sc * 3;
                                    if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
                                }
                                ctx.stroke();
                            }

                            // Legend
                            var ly = viz.height - 20 - toDraw.length * 18;
                            for (var e = 0; e < toDraw.length; e++) {
                                ctx.fillStyle = toDraw[e].color;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText(toDraw[e].name + ': ' + toDraw[e].decay, 20, ly + e * 18);
                            }

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('xi', viz.width - 15, oY - 5);
                        }

                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex07',
                    question: 'Give a direct proof of the Riemann-Lebesgue lemma for \\(f = \\mathbf{1}_{[a,b]}\\).',
                    hint: 'Compute the Fourier transform explicitly and use the bound \\(|e^{i\\theta_1} - e^{i\\theta_2}| \\le 2\\).',
                    solution: 'We have \\(\\hat{f}(\\xi) = \\int_a^b e^{-2\\pi ix\\xi}dx = \\frac{e^{-2\\pi ia\\xi} - e^{-2\\pi ib\\xi}}{2\\pi i\\xi}\\) for \\(\\xi \\ne 0\\). Hence \\(|\\hat{f}(\\xi)| \\le \\frac{2}{2\\pi|\\xi|} = \\frac{1}{\\pi|\\xi|} \\to 0\\) as \\(|\\xi| \\to \\infty\\).'
                },
                {
                    id: 'ch17-ex08',
                    question: 'Show that if \\(f \\in L^1\\) and \\(f\' \\in L^1\\), then \\(\\hat{f}(\\xi) = O(1/|\\xi|)\\) as \\(|\\xi| \\to \\infty\\).',
                    hint: 'Use the differentiation formula \\(\\widehat{f\'}(\\xi) = 2\\pi i\\xi\\hat{f}(\\xi)\\) and the Riemann-Lebesgue lemma applied to \\(f\'\\).',
                    solution: 'Since \\(f\' \\in L^1\\), by Riemann-Lebesgue, \\(\\widehat{f\'}(\\xi) \\to 0\\). But \\(\\widehat{f\'}(\\xi) = 2\\pi i\\xi \\hat{f}(\\xi)\\), so \\(|\\hat{f}(\\xi)| = |\\widehat{f\'}(\\xi)|/(2\\pi|\\xi|) \\le \\|f\'\\|_1/(2\\pi|\\xi|) = O(1/|\\xi|)\\).'
                },
                {
                    id: 'ch17-ex09',
                    question: 'The Riemann-Lebesgue lemma says \\(\\mathcal{F}: L^1 \\to C_0\\) is bounded. Show that \\(\\mathcal{F}\\) is not surjective onto \\(C_0(\\mathbb{R})\\).',
                    hint: 'Consider the image of \\(\\mathcal{F}\\). What algebraic structure does it have (e.g., closure under multiplication)? Can every \\(C_0\\) function arise?',
                    solution: 'One approach: the image \\(\\mathcal{F}(L^1)\\) is a subalgebra of \\(C_0(\\mathbb{R})\\) (by the convolution theorem). If it were all of \\(C_0\\), then every \\(g \\in C_0\\) would be a Fourier transform, but one can construct functions in \\(C_0\\) whose formal inverse Fourier transform is not in \\(L^1\\). Alternatively, \\(\\mathcal{F}(L^1)\\) is not closed under complex conjugation with respect to the natural involution, so by the Stone-Weierstrass theorem argument, it cannot be all of \\(C_0\\).'
                }
            ]
        },
        // ================================================================
        // SECTION 4: Inversion & Plancherel
        // ================================================================
        {
            id: 'ch17-sec04',
            title: 'Inversion & Plancherel',
            content: `
<p class="section-bridge"><em>Can we recover \\(f\\) from its Fourier transform \\(\\hat{f}\\)? The Fourier inversion theorem says yes, under suitable conditions. The Plancherel theorem goes further: on \\(L^2\\), the Fourier transform is an isometry, preserving the \\(L^2\\) norm. This is the non-periodic analogue of Parseval's identity.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> State and prove the Fourier inversion theorem for \\(L^1 \\cap L^2\\) functions, prove the Plancherel theorem (the Fourier transform extends to an isometric isomorphism on \\(L^2\\)), and see the connection to Parseval's identity for Fourier series.</p>
<h2>Inversion &amp; Plancherel</h2>
<p>A central question is: can we recover \\(f\\) from \\(\\hat{f}\\)? The answer is yes, under appropriate conditions, via the <strong>Fourier inversion formula</strong>. The key setting is the Schwartz space, where the Fourier transform is a bijection.</p>

<div class="env-block definition">
<div class="env-title">Definition 17.14 (Schwartz Space)</div>
<div class="env-body"><p>The <strong>Schwartz space</strong> \\(\\mathcal{S}(\\mathbb{R})\\) consists of all \\(C^\\infty\\) functions \\(f: \\mathbb{R} \\to \\mathbb{C}\\) such that for all \\(m, n \\ge 0\\),</p>
\\[\\sup_{x \\in \\mathbb{R}} |x^m f^{(n)}(x)| < \\infty.\\]
<p>In words, \\(f\\) and all its derivatives decay faster than any polynomial. Schwartz functions are "rapidly decreasing."</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example 17.15</div>
<div class="env-body"><p>The Gaussian \\(e^{-\\pi x^2}\\) is in \\(\\mathcal{S}(\\mathbb{R})\\). Any \\(C_c^\\infty\\) function (smooth with compact support) is in \\(\\mathcal{S}\\). However, \\(\\mathcal{S}\\) is strictly larger: it includes functions like \\(e^{-x^2}p(x)\\) for any polynomial \\(p\\).</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 17.16 (Fourier Transform on Schwartz Space)</div>
<div class="env-body"><p>The Fourier transform maps \\(\\mathcal{S}(\\mathbb{R})\\) to itself: if \\(f \\in \\mathcal{S}\\), then \\(\\hat{f} \\in \\mathcal{S}\\).</p></div>
</div>

<div class="env-block proof">
<div class="env-title">Proof Sketch</div>
<div class="env-body"><p>The rapid decay of \\(f\\) ensures that \\(x^m f(x) \\in L^1\\) for all \\(m\\), so \\(\\hat{f}\\) is infinitely differentiable by differentiation under the integral sign. The smoothness of \\(f\\) ensures \\(\\hat{f}\\) decays rapidly via iterated integration by parts. Combining these two facts gives \\(\\hat{f} \\in \\mathcal{S}\\).</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 17.17 (Fourier Inversion Formula)</div>
<div class="env-body"><p>For \\(f \\in \\mathcal{S}(\\mathbb{R})\\),</p>
\\[f(x) = \\int_{-\\infty}^{\\infty} \\hat{f}(\\xi)\\, e^{2\\pi i x\\xi}\\, d\\xi.\\]
<p>That is, the inverse Fourier transform \\(\\mathcal{F}^{-1}[g](x) = \\int g(\\xi)e^{2\\pi ix\\xi}d\\xi\\) satisfies \\(\\mathcal{F}^{-1}[\\mathcal{F}[f]] = f\\) for \\(f \\in \\mathcal{S}\\).</p></div>
</div>

<div class="env-block proof">
<div class="env-title">Proof Sketch</div>
<div class="env-body"><p>Consider \\(I_\\varepsilon(x) = \\int \\hat{f}(\\xi)e^{2\\pi ix\\xi}e^{-\\varepsilon\\pi\\xi^2}d\\xi\\). Substituting the definition of \\(\\hat{f}\\) and using Fubini:</p>
\\[I_\\varepsilon(x) = \\int f(y) \\frac{1}{\\sqrt{\\varepsilon}} e^{-\\pi(x-y)^2/\\varepsilon}\\,dy.\\]
<p>As \\(\\varepsilon \\to 0^+\\), the Gaussian kernel converges to \\(\\delta(x-y)\\), so \\(I_\\varepsilon(x) \\to f(x)\\). On the other hand, DCT shows \\(I_\\varepsilon(x) \\to \\int \\hat{f}(\\xi)e^{2\\pi ix\\xi}d\\xi\\).</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 17.18 (Plancherel Theorem)</div>
<div class="env-body"><p>For \\(f \\in \\mathcal{S}(\\mathbb{R})\\),</p>
\\[\\|\\hat{f}\\|_2 = \\|f\\|_2.\\]
<p>That is, the Fourier transform is an <strong>isometry</strong> of \\(\\mathcal{S}\\) with respect to the \\(L^2\\) norm. Since \\(\\mathcal{S}\\) is dense in \\(L^2\\), the Fourier transform extends uniquely to a unitary operator on all of \\(L^2(\\mathbb{R})\\).</p></div>
</div>

<div class="env-block proof">
<div class="env-title">Proof</div>
<div class="env-body"><p>We compute \\(\\|\\hat{f}\\|_2^2 = \\int \\hat{f}(\\xi)\\overline{\\hat{f}(\\xi)}\\,d\\xi = \\int \\hat{f}(\\xi)\\widehat{\\bar{f}}(-\\xi)\\,d\\xi\\). Using the inversion formula evaluated at \\(x = 0\\) for the function \\(h = f * \\tilde{g}\\) where \\(\\tilde{g}(x) = \\overline{g(-x)}\\), one obtains</p>
\\[\\int |\\hat{f}(\\xi)|^2 d\\xi = \\int |f(x)|^2 dx.\\]</div>
</div>

<div class="env-block remark">
<div class="env-title">Remark 17.19 (Parseval's Relation)</div>
<div class="env-body"><p>More generally, for \\(f, g \\in L^2(\\mathbb{R})\\):</p>
\\[\\int_{-\\infty}^\\infty \\hat{f}(\\xi)\\overline{\\hat{g}(\\xi)}\\,d\\xi = \\int_{-\\infty}^\\infty f(x)\\overline{g(x)}\\,dx.\\]
<p>This says \\(\\langle \\hat{f}, \\hat{g}\\rangle_{L^2} = \\langle f, g\\rangle_{L^2}\\): the Fourier transform preserves the inner product.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-plancherel"></div>`,
            visualizations: [
                {
                    id: 'viz-plancherel',
                    title: 'Plancherel Theorem: Energy Conservation',
                    description: 'The L2 norm (energy) of a function equals the L2 norm of its Fourier transform. Drag the parameter to see this invariance.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 420, scale: 40});
                        var ctx = viz.ctx;
                        var sigma = 1.0;

                        VizEngine.createSlider(controls, 'Gaussian width (sigma):', 0.2, 3.0, sigma, 0.1, function(v) { sigma = v; draw(); });

                        function draw() {
                            viz.clear();
                            var halfW = viz.width / 2;
                            var oY = viz.height * 0.55;
                            var sc = 35;

                            // f(x) = Gaussian with parameter sigma
                            // f(x) = (1/(sigma*sqrt(2pi))) * exp(-x^2/(2sigma^2))
                            // f-hat(xi) = exp(-2pi^2 sigma^2 xi^2)
                            // ||f||_2^2 = 1/(2*sigma*sqrt(pi))
                            var norm2 = 1 / (2 * sigma * Math.sqrt(Math.PI));

                            // Left: f(x) with shaded area
                            ctx.save();
                            ctx.beginPath(); ctx.rect(0, 0, halfW - 5, viz.height); ctx.clip();
                            var ox1 = halfW / 2;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, oY); ctx.lineTo(halfW - 5, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox1, 0); ctx.lineTo(ox1, viz.height); ctx.stroke();

                            // Shade |f|^2
                            ctx.fillStyle = viz.colors.blue + '33';
                            ctx.beginPath();
                            ctx.moveTo(ox1 - 5 * sc, oY);
                            for (var i = 0; i <= 300; i++) {
                                var x = -5 + 10 * i / 300;
                                var fval = Math.exp(-x * x / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                                var f2 = fval * fval;
                                ctx.lineTo(ox1 + x * sc, oY - f2 * sc * 40);
                            }
                            ctx.lineTo(ox1 + 5 * sc, oY);
                            ctx.closePath(); ctx.fill();

                            // Draw f(x)
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -5 + 10 * i / 300;
                                var y = Math.exp(-x * x / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
                                var px = ox1 + x * sc, py = oY - y * sc * 5;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('f(x)', halfW / 2, 18);
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('||f||_2^2 = ' + norm2.toFixed(4), halfW / 2, viz.height - 30);
                            ctx.restore();

                            // Right: f-hat(xi) with shaded area
                            ctx.save();
                            ctx.beginPath(); ctx.rect(halfW + 5, 0, halfW - 5, viz.height); ctx.clip();
                            var ox2 = halfW + 5 + (halfW - 5) / 2;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW + 5, oY); ctx.lineTo(viz.width, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox2, 0); ctx.lineTo(ox2, viz.height); ctx.stroke();

                            // Shade |f-hat|^2
                            ctx.fillStyle = viz.colors.orange + '33';
                            ctx.beginPath();
                            ctx.moveTo(ox2 - 5 * sc, oY);
                            for (var i = 0; i <= 300; i++) {
                                var xi = -5 + 10 * i / 300;
                                var fhval = Math.exp(-2 * Math.PI * Math.PI * sigma * sigma * xi * xi);
                                var fh2 = fhval * fhval;
                                ctx.lineTo(ox2 + xi * sc, oY - fh2 * sc * 40);
                            }
                            ctx.lineTo(ox2 + 5 * sc, oY);
                            ctx.closePath(); ctx.fill();

                            // Draw f-hat
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var xi = -5 + 10 * i / 300;
                                var y = Math.exp(-2 * Math.PI * Math.PI * sigma * sigma * xi * xi);
                                var px = ox2 + xi * sc, py = oY - y * sc * 5;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.orange; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('f-hat(xi)', halfW + 5 + (halfW - 5) / 2, 18);
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('||f-hat||_2^2 = ' + norm2.toFixed(4), halfW + 5 + (halfW - 5) / 2, viz.height - 30);
                            ctx.restore();

                            // Divider
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(halfW, 0); ctx.lineTo(halfW, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Energy equality
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('||f||_2 = ||f-hat||_2  (Plancherel)', viz.width / 2, viz.height - 10);
                        }

                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex10',
                    question: 'Show that the Schwartz space \\(\\mathcal{S}(\\mathbb{R})\\) is closed under the Fourier transform.',
                    hint: 'Use the identities \\(\\widehat{f\'}(\\xi) = 2\\pi i\\xi\\hat{f}(\\xi)\\) and \\(\\widehat{(-2\\pi ix)f}(\\xi) = \\hat{f}\'(\\xi)\\) to show that multiplication by polynomials and differentiation are interchanged.',
                    solution: 'For \\(f \\in \\mathcal{S}\\), we need \\(\\sup_\\xi |\\xi^m \\hat{f}^{(n)}(\\xi)| < \\infty\\) for all \\(m,n\\). We have \\(\\xi^m\\hat{f}^{(n)}(\\xi) = \\xi^m\\widehat{(-2\\pi ix)^n f}(\\xi)\\). Since \\((-2\\pi ix)^n f \\in \\mathcal{S} \\subset L^1\\), its Fourier transform is bounded. Applying \\(\\xi^m\\) corresponds to differentiating \\((-2\\pi ix)^n f\\) m times (which stays in \\(\\mathcal{S} \\subset L^1\\)). By Riemann-Lebesgue, each such transform is bounded.'
                },
                {
                    id: 'ch17-ex11',
                    question: 'Prove the Plancherel identity \\(\\|\\hat{f}\\|_2 = \\|f\\|_2\\) for \\(f \\in \\mathcal{S}(\\mathbb{R})\\) using the inversion formula.',
                    hint: 'Compute \\(\\int |\\hat{f}|^2 d\\xi = \\int \\hat{f}(\\xi)\\overline{\\hat{f}(\\xi)}d\\xi\\) and use the inversion formula to replace one factor.',
                    solution: 'We have \\(\\int |\\hat{f}|^2 d\\xi = \\int \\hat{f}(\\xi)\\overline{\\hat{f}(\\xi)}d\\xi\\). Note \\(\\overline{\\hat{f}(\\xi)} = \\widehat{\\bar{f}}(-\\xi)\\). Let \\(g(x) = \\overline{f(-x)}\\), so \\(\\hat{g}(\\xi) = \\overline{\\hat{f}(\\xi)}\\). Then \\(\\int \\hat{f}\\hat{g}\\,d\\xi = \\widehat{f*g}\\) evaluated... More directly: \\(\\int |\\hat{f}|^2 = \\int \\hat{f}(\\xi)(\\int \\overline{f(x)}e^{2\\pi ix\\xi}dx)d\\xi = \\int \\overline{f(x)}(\\int \\hat{f}(\\xi)e^{2\\pi ix\\xi}d\\xi)dx = \\int \\overline{f(x)}f(x)dx = \\|f\\|_2^2\\) by inversion and Fubini.'
                },
                {
                    id: 'ch17-ex12',
                    question: 'If \\(f \\in L^1(\\mathbb{R})\\) and \\(\\hat{f} \\in L^1(\\mathbb{R})\\), show that \\(f\\) equals (a.e.) a continuous function given by the inversion formula \\(f(x) = \\int \\hat{f}(\\xi)e^{2\\pi ix\\xi}d\\xi\\).',
                    hint: 'Use the regularization argument from the proof of inversion: convolve with an approximate identity and take a limit.',
                    solution: 'Define \\(g(x) = \\int \\hat{f}(\\xi)e^{2\\pi ix\\xi}d\\xi\\). Since \\(\\hat{f} \\in L^1\\), \\(g\\) is continuous and bounded. For \\(\\varphi \\in \\mathcal{S}\\), compute \\(\\int g\\varphi\\,dx = \\int\\int \\hat{f}(\\xi)e^{2\\pi ix\\xi}\\varphi(x)dx\\,d\\xi = \\int \\hat{f}(\\xi)\\hat{\\varphi}(-\\xi)d\\xi\\). Similarly, \\(\\int f\\varphi\\,dx = \\int \\hat{f}(\\xi)\\hat{\\varphi}(-\\xi)d\\xi\\) (by Fubini). Since \\(\\int g\\varphi = \\int f\\varphi\\) for all \\(\\varphi \\in \\mathcal{S}\\), we conclude \\(f = g\\) a.e.'
                }
            ]
        },
        // ================================================================
        // SECTION 5: The Fourier Transform on L^2
        // ================================================================
        {
            id: 'ch17-sec05',
            title: 'The Fourier Transform on L\u00B2',
            content: `
<p class="section-bridge"><em>The Plancherel theorem tells us the Fourier transform is an isometry on \\(L^2\\), but the original definition only works for \\(L^1\\) functions (since the integral \\(\\int f(x) e^{-i\\xi x} dx\\) may diverge for \\(f \\in L^2 \\setminus L^1\\)). Extending the Fourier transform to all of \\(L^2\\) requires a density argument, using the fact that \\(L^1 \\cap L^2\\) is dense in \\(L^2\\).</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Extend the Fourier transform to \\(L^2(\\mathbb{R})\\) via density, prove the uncertainty principle, and apply the Fourier transform to solve the heat equation, bringing the course full circle from abstract measure theory to concrete analytical power.</p>
<h2>The Fourier Transform on \\(L^2\\)</h2>
<p>The definition \\(\\hat{f}(\\xi) = \\int f(x)e^{-2\\pi ix\\xi}dx\\) only makes literal sense when \\(f \\in L^1\\). But the Plancherel theorem tells us that \\(\\mathcal{F}\\) is an isometry on \\(\\mathcal{S} \\subset L^2\\), and since \\(\\mathcal{S}\\) is dense in \\(L^2\\), we can extend \\(\\mathcal{F}\\) to all of \\(L^2\\) by continuity. This extension is one of the crowning achievements of modern analysis.</p>

<div class="env-block theorem">
<div class="env-title">Theorem 17.20 (Fourier Transform on \\(L^2\\))</div>
<div class="env-body"><p>There exists a unique bounded linear operator \\(\\mathcal{F}: L^2(\\mathbb{R}) \\to L^2(\\mathbb{R})\\) that extends the Fourier transform on \\(\\mathcal{S}\\). This operator is a <strong>unitary isomorphism</strong>:</p>
<ol>
<li><strong>Isometry:</strong> \\(\\|\\mathcal{F}f\\|_2 = \\|f\\|_2\\) for all \\(f \\in L^2\\).</li>
<li><strong>Surjectivity:</strong> \\(\\mathcal{F}\\) maps \\(L^2\\) onto \\(L^2\\).</li>
<li><strong>Inverse:</strong> \\(\\mathcal{F}^{-1}[g](x) = \\mathcal{F}[g](-x)\\), i.e., the inverse is given by \\(\\int g(\\xi)e^{2\\pi ix\\xi}d\\xi\\).</li>
</ol></div>
</div>

<div class="env-block proof">
<div class="env-title">Proof Sketch</div>
<div class="env-body"><p><strong>Extension:</strong> For \\(f \\in L^2\\), choose \\(f_n \\in \\mathcal{S}\\) with \\(f_n \\to f\\) in \\(L^2\\). By Plancherel, \\(\\{\\hat{f}_n\\}\\) is Cauchy in \\(L^2\\) (since \\(\\|\\hat{f}_n - \\hat{f}_m\\|_2 = \\|f_n - f_m\\|_2\\)), so it converges to some \\(g \\in L^2\\). Define \\(\\mathcal{F}f = g\\).</p>
<p><strong>Well-definedness:</strong> If \\(f_n, g_n \\to f\\) in \\(L^2\\), then \\(\\|\\hat{f}_n - \\hat{g}_n\\|_2 = \\|f_n - g_n\\|_2 \\to 0\\), so the limit is independent of the approximating sequence.</p>
<p><strong>Unitarity:</strong> Isometry follows from \\(\\|\\mathcal{F}f\\|_2 = \\lim\\|\\hat{f}_n\\|_2 = \\lim\\|f_n\\|_2 = \\|f\\|_2\\). Surjectivity follows from \\(\\mathcal{F}^{-1}\\) being constructed analogously.</p></div>
</div>

<div class="env-block remark">
<div class="env-title">Remark 17.21 (\\(L^1 \\cap L^2\\) Functions)</div>
<div class="env-body"><p>For \\(f \\in L^1 \\cap L^2\\), the \\(L^2\\) Fourier transform agrees with the \\(L^1\\) definition. This follows because \\(L^1 \\cap L^2 \\subset L^1\\) and the pointwise definition is compatible with the \\(L^2\\) extension.</p></div>
</div>

<h3>The Uncertainty Principle</h3>

<p>The Fourier transform reveals a deep trade-off: a function cannot be simultaneously "concentrated" in both the time and frequency domains. This is the <strong>Heisenberg uncertainty principle</strong> of harmonic analysis.</p>

<div class="env-block theorem">
<div class="env-title">Theorem 17.22 (Uncertainty Principle)</div>
<div class="env-body"><p>For \\(f \\in L^2(\\mathbb{R})\\) with \\(\\|f\\|_2 = 1\\), define the <strong>position variance</strong> and <strong>frequency variance</strong>:</p>
\\[\\Delta_x^2 = \\int x^2 |f(x)|^2 dx, \\qquad \\Delta_\\xi^2 = \\int \\xi^2 |\\hat{f}(\\xi)|^2 d\\xi.\\]
<p>Then</p>
\\[\\Delta_x \\cdot \\Delta_\\xi \\ge \\frac{1}{4\\pi}.\\]
<p>Equality holds if and only if \\(f\\) is a Gaussian (up to translation, modulation, and scaling).</p></div>
</div>

<div class="env-block proof">
<div class="env-title">Proof Sketch</div>
<div class="env-body"><p>Use integration by parts. Since \\(\\widehat{f'} = 2\\pi i\\xi\\hat{f}\\) and \\(\\widehat{xf} = -\\frac{1}{2\\pi i}\\hat{f}'\\), we have by Plancherel:</p>
\\[\\Delta_\\xi^2 = \\frac{1}{4\\pi^2}\\|f'\\|_2^2, \\quad \\Delta_x^2 = \\|xf\\|_2^2.\\]
<p>By the Cauchy-Schwarz inequality:</p>
\\[\\|xf\\|_2 \\cdot \\|f'\\|_2 \\ge |\\langle xf, f'\\rangle| = \\left|\\int xf(x)\\overline{f'(x)}dx\\right|.\\]
<p>Integration by parts gives \\(\\int xf\\overline{f'} + \\int x\\bar{f}f' = -\\int |f|^2\\) (from \\(\\frac{d}{dx}(x|f|^2) = |f|^2 + xf\\bar{f}' + x\\bar{f}f'\\)), so \\(2\\operatorname{Re}\\langle xf, f'\\rangle = -1\\). Hence \\(\\Delta_x \\cdot \\|f'\\|_2 \\ge \\frac{1}{2}\\), giving \\(\\Delta_x \\cdot \\Delta_\\xi \\ge \\frac{1}{4\\pi}\\).</p></div>
</div>

<h3>Application: Solving PDEs</h3>

<p>The Fourier transform converts constant-coefficient PDEs into algebraic equations. As a prototypical example, consider the heat equation.</p>

<div class="env-block example">
<div class="env-title">Example 17.23 (Heat Equation)</div>
<div class="env-body"><p>The heat equation \\(\\partial_t u = \\partial_x^2 u\\) with initial data \\(u(x,0) = f(x)\\). Taking the Fourier transform in \\(x\\):</p>
\\[\\partial_t \\hat{u}(\\xi, t) = -4\\pi^2\\xi^2 \\hat{u}(\\xi,t).\\]
<p>This ODE has solution \\(\\hat{u}(\\xi,t) = \\hat{f}(\\xi)e^{-4\\pi^2\\xi^2 t}\\). By the convolution theorem:</p>
\\[u(x,t) = f * H_t(x) = \\frac{1}{\\sqrt{4\\pi t}}\\int f(y)e^{-(x-y)^2/(4t)}dy,\\]
<p>where \\(H_t(x) = \\frac{1}{\\sqrt{4\\pi t}}e^{-x^2/(4t)}\\) is the <strong>heat kernel</strong>.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-uncertainty-principle"></div>


<div class="env-block intuition">
    <div class="env-title">Course Retrospective</div>
    <div class="env-body">
        <p>We have traveled a long road: from set operations and \\(\\sigma\\)-algebras (Chapter 0), through the construction of measures (Chapters 1-3), the Lebesgue integral and its convergence theorems (Chapters 4-7), \\(L^p\\) spaces and Hilbert space structure (Chapters 8-10), decomposition theorems (Chapters 11-13), product measures (Chapters 14-15), to Fourier analysis (Chapters 16-17). At every stage, the measure-theoretic foundations made possible results that were inaccessible to classical (Riemann) analysis. The Fourier transform on \\(L^2\\) is a fitting capstone: it unites the inner product geometry of \\(L^2\\), the dominated convergence theorem, the density of smooth functions, and the Plancherel isometry into a single, powerful tool. The ideas developed in this course form the bedrock of modern analysis, probability, and mathematical physics.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-heat-equation"></div>`,
            visualizations: [
                {
                    id: 'viz-uncertainty-principle',
                    title: 'Uncertainty Principle',
                    description: 'A function concentrated in time must be spread out in frequency, and vice versa. Adjust the width to see the trade-off.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 380, scale: 40});
                        var ctx = viz.ctx;
                        var sigma = 1.0;

                        VizEngine.createSlider(controls, 'sigma:', 0.15, 3.0, sigma, 0.05, function(v) { sigma = v; draw(); });

                        function draw() {
                            viz.clear();
                            var halfW = viz.width / 2;
                            var oY = viz.height * 0.6;
                            var sc = 35;

                            // Gaussian: f(x) = (2/(pi*sigma^2))^{1/4} exp(-x^2/sigma^2)
                            // so that ||f||_2 = 1
                            // FT: f-hat(xi) = (2*pi*sigma^2)^{1/4} exp(-pi^2*sigma^2*xi^2)
                            // Delta_x = sigma / 2
                            // Delta_xi = 1 / (2*pi*sigma)
                            var deltaX = sigma / 2;
                            var deltaXi = 1 / (2 * Math.PI * sigma);
                            var product = deltaX * deltaXi;

                            // Normalization constant for display
                            var normConst = Math.pow(2 / (Math.PI * sigma * sigma), 0.25);
                            var normConstFT = Math.pow(2 * Math.PI * sigma * sigma, 0.25);

                            // Left: f(x)
                            ctx.save();
                            ctx.beginPath(); ctx.rect(0, 0, halfW - 5, viz.height); ctx.clip();
                            var ox1 = halfW / 2;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, oY); ctx.lineTo(halfW - 5, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox1, 0); ctx.lineTo(ox1, viz.height); ctx.stroke();

                            // Draw spread indicator
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.fillRect(ox1 - deltaX * sc, 40, 2 * deltaX * sc, oY - 40);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(ox1 - deltaX * sc, 40); ctx.lineTo(ox1 - deltaX * sc, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox1 + deltaX * sc, 40); ctx.lineTo(ox1 + deltaX * sc, oY); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -5 + 10 * i / 300;
                                var y = normConst * Math.exp(-x * x / (sigma * sigma));
                                var px = ox1 + x * sc, py = oY - y * sc * 2;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('f(x)', halfW / 2, 18);
                            ctx.fillStyle = viz.colors.white; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Delta_x = ' + deltaX.toFixed(3), halfW / 2, 32);
                            ctx.restore();

                            // Right: f-hat(xi)
                            ctx.save();
                            ctx.beginPath(); ctx.rect(halfW + 5, 0, halfW - 5, viz.height); ctx.clip();
                            var ox2 = halfW + 5 + (halfW - 5) / 2;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW + 5, oY); ctx.lineTo(viz.width, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox2, 0); ctx.lineTo(ox2, viz.height); ctx.stroke();

                            // Draw spread indicator
                            ctx.fillStyle = viz.colors.orange + '22';
                            ctx.fillRect(ox2 - deltaXi * sc, 40, 2 * deltaXi * sc, oY - 40);
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(ox2 - deltaXi * sc, 40); ctx.lineTo(ox2 - deltaXi * sc, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox2 + deltaXi * sc, 40); ctx.lineTo(ox2 + deltaXi * sc, oY); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var xi = -5 + 10 * i / 300;
                                var y = normConstFT * Math.exp(-Math.PI * Math.PI * sigma * sigma * xi * xi);
                                var px = ox2 + xi * sc, py = oY - y * sc * 2;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.orange; ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('f-hat(xi)', halfW + 5 + (halfW - 5) / 2, 18);
                            ctx.fillStyle = viz.colors.white; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Delta_xi = ' + deltaXi.toFixed(3), halfW + 5 + (halfW - 5) / 2, 32);
                            ctx.restore();

                            // Divider
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(halfW, 0); ctx.lineTo(halfW, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Product display
                            var prodColor = product < 0.081 ? viz.colors.green : viz.colors.yellow;
                            ctx.fillStyle = prodColor; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Delta_x * Delta_xi = ' + product.toFixed(4) + '  >=  1/(4pi) = ' + (1 / (4 * Math.PI)).toFixed(4), viz.width / 2, viz.height - 30);
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Gaussian achieves equality (minimum uncertainty)', viz.width / 2, viz.height - 10);
                        }

                        draw();
                    }
                },
                {
                    id: 'viz-heat-equation',
                    title: 'Solving the Heat Equation via Fourier Transform',
                    description: 'Watch the heat kernel smooth out initial data over time. The Fourier transform converts the PDE to an ODE.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {width: 700, height: 380, scale: 40});
                        var ctx = viz.ctx;
                        var time = 0.01;

                        var tSlider = VizEngine.createSlider(controls, 'Time t:', 0.001, 2.0, time, 0.01, function(v) { time = v; draw(); });

                        var initType = 0;
                        var initFns = [
                            { name: 'Step', f: function(x) { return x >= -1 && x <= 1 ? 1 : 0; } },
                            { name: 'Delta-like', f: function(x) { return Math.exp(-x * x / 0.01) / (0.1 * Math.sqrt(Math.PI)); } },
                            { name: 'Two Bumps', f: function(x) { return Math.exp(-(x - 1.5) * (x - 1.5) / 0.2) + Math.exp(-(x + 1.5) * (x + 1.5) / 0.2); } }
                        ];

                        for (var i = 0; i < initFns.length; i++) {
                            (function(idx) {
                                VizEngine.createButton(controls, initFns[idx].name, function() {
                                    initType = idx;
                                    draw();
                                });
                            })(i);
                        }

                        function heatKernel(x, t) {
                            return Math.exp(-x * x / (4 * t)) / Math.sqrt(4 * Math.PI * t);
                        }

                        function solve(x, t) {
                            // Numerical convolution with heat kernel
                            var sum = 0;
                            var dy = 0.05;
                            for (var y = -8; y <= 8; y += dy) {
                                sum += initFns[initType].f(y) * heatKernel(x - y, t) * dy;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            var oX = viz.width / 2, oY = viz.height * 0.65, sc = viz.scale;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(0, oY); ctx.lineTo(viz.width, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(oX, 30); ctx.lineTo(oX, viz.height); ctx.stroke();

                            // Tick labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            for (var t = -8; t <= 8; t++) {
                                if (t === 0) continue;
                                var tx = oX + t * sc;
                                if (tx > 5 && tx < viz.width - 5) ctx.fillText(t, tx, oY + 14);
                            }

                            // Initial condition (dashed)
                            ctx.strokeStyle = viz.colors.blue + '66'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 500; i++) {
                                var x = -8 + 16 * i / 500;
                                var y = initFns[initType].f(x);
                                if (!isFinite(y) || y > 20) { started = false; continue; }
                                var px = oX + x * sc, py = oY - y * sc * 1.2;
                                if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Solution at time t
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 500; i++) {
                                var x = -8 + 16 * i / 500;
                                var y = solve(x, time);
                                if (!isFinite(y) || y > 20) { started = false; continue; }
                                var px = oX + x * sc, py = oY - y * sc * 1.2;
                                if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
                            }
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Heat Equation: u_t = u_xx', viz.width / 2, 20);

                            ctx.fillStyle = viz.colors.blue + 'aa'; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('Initial data u(x,0) (dashed)', 15, viz.height - 30);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Solution u(x,t) at t = ' + time.toFixed(3), 15, viz.height - 12);

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'right';
                            ctx.fillText('u(x,t) = f * H_t  where H_t = (4pi t)^{-1/2} exp(-x^2/4t)', viz.width - 15, viz.height - 12);
                        }

                        draw();
                    }
                }
            ],
            exercises: [
                {
                    id: 'ch17-ex13',
                    question: 'Prove the uncertainty principle: if \\(f \\in L^2\\) with \\(\\|f\\|_2 = 1\\) and \\(xf, f\' \\in L^2\\), then \\(\\|xf\\|_2 \\cdot \\|f\'\\|_2 \\ge \\frac{1}{2}\\).',
                    hint: 'Integrate by parts: compute \\(\\int |f(x)|^2 dx = 1\\) using \\(\\frac{d}{dx}[x|f(x)|^2] = |f|^2 + 2x\\operatorname{Re}(f\\bar{f}\')\\), then apply Cauchy-Schwarz.',
                    solution: 'We have \\(1 = \\int |f|^2 dx = -\\int x \\frac{d}{dx}|f|^2 dx = -2\\operatorname{Re}\\int x f(x)\\overline{f\'(x)}dx\\) (integrating by parts, boundary terms vanish since \\(xf \\in L^2\\)). By Cauchy-Schwarz, \\(1 \\le 2\\|xf\\|_2\\|f\'\\|_2\\), giving \\(\\|xf\\|_2\\|f\'\\|_2 \\ge 1/2\\). Since \\(\\Delta_\\xi = \\|f\'\\|_2/(2\\pi)\\) and \\(\\Delta_x = \\|xf\\|_2\\), we get \\(\\Delta_x\\Delta_\\xi \\ge 1/(4\\pi)\\).'
                },
                {
                    id: 'ch17-ex14',
                    question: 'Show that the Fourier transform \\(\\mathcal{F}: L^2(\\mathbb{R}) \\to L^2(\\mathbb{R})\\) is unitary by verifying that \\(\\mathcal{F}^*\\mathcal{F} = \\mathcal{F}\\mathcal{F}^* = I\\).',
                    hint: 'Show that \\(\\mathcal{F}^* = \\mathcal{F}^{-1}\\) where \\(\\mathcal{F}^{-1}g(x) = \\int g(\\xi)e^{2\\pi ix\\xi}d\\xi\\). Use Parseval and the inversion formula.',
                    solution: 'For \\(f, g \\in \\mathcal{S}\\), \\(\\langle \\mathcal{F}f, g\\rangle = \\int \\hat{f}(\\xi)\\overline{g(\\xi)}d\\xi = \\int f(x)\\overline{\\mathcal{F}^{-1}g(x)}dx = \\langle f, \\mathcal{F}^{-1}g\\rangle\\), so \\(\\mathcal{F}^* = \\mathcal{F}^{-1}\\) on \\(\\mathcal{S}\\). By density and continuity, this extends to \\(L^2\\). Hence \\(\\mathcal{F}^*\\mathcal{F} = \\mathcal{F}^{-1}\\mathcal{F} = I\\) and similarly \\(\\mathcal{F}\\mathcal{F}^* = I\\).'
                },
                {
                    id: 'ch17-ex15',
                    question: 'Use the Fourier transform to solve the free Schrodinger equation \\(i\\partial_t \\psi = -\\partial_x^2 \\psi\\) with initial data \\(\\psi(x,0) = f(x) \\in L^2(\\mathbb{R})\\).',
                    hint: 'Take the Fourier transform in \\(x\\). The resulting ODE in \\(t\\) for \\(\\hat{\\psi}(\\xi, t)\\) is first-order linear.',
                    solution: 'Taking the Fourier transform in \\(x\\): \\(i\\partial_t \\hat{\\psi}(\\xi,t) = 4\\pi^2\\xi^2\\hat{\\psi}(\\xi,t)\\). This gives \\(\\hat{\\psi}(\\xi,t) = \\hat{f}(\\xi)e^{-4\\pi^2 i\\xi^2 t}\\). By inverse Fourier transform, \\(\\psi(x,t) = \\int \\hat{f}(\\xi)e^{-4\\pi^2 i\\xi^2 t}e^{2\\pi ix\\xi}d\\xi\\). This is well-defined in \\(L^2\\) by Plancherel since \\(|e^{-4\\pi^2 i\\xi^2 t}| = 1\\), so \\(\\|\\psi(\\cdot,t)\\|_2 = \\|f\\|_2\\) for all \\(t\\) (conservation of probability).'
                }
            ]
        }
    ]
});
