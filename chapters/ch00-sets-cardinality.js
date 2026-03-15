window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'Sets, Cardinality & \u03c3-Algebras',
    subtitle: 'From countability to measure-theoretic foundations: the structures that underpin modern analysis.',
    sections: [
        // ============================================================
        // SECTION 1: Review of Set Operations
        // ============================================================
        {
            id: 'ch00-sec01',
            title: 'Review of Set Operations',
            content: `

<div class="env-block intuition">
    <div class="env-title">Welcome to Measure Theory</div>
    <div class="env-body">
        <p>This opening chapter lays the algebraic and set-theoretic foundations that all of measure theory rests upon. Before we can assign "sizes" to sets, we need a precise language for manipulating collections of sets, distinguishing countable from uncountable, and identifying which collections are well-behaved enough to serve as domains of a measure. By the end of this chapter, you will have the complete toolkit of \\(\\sigma\\)-algebras, which will appear on virtually every page that follows.</p>
    </div>
</div>

<p class="section-roadmap"><strong>Section goal:</strong> Review the basic set operations (union, intersection, complement, symmetric difference) and extend them to indexed families and sequences of sets, culminating in the set-theoretic \\(\\limsup\\) and \\(\\liminf\\).</p>

                <h2>Review of Set Operations</h2>

                <div class="env-block intuition">
                    <div class="env-title">Why This Review?</div>
                    <div class="env-body">
                        <p>Measure theory operates on collections of sets: we measure <em>sets</em>, integrate over <em>sets</em>, and the convergence theorems that power the Lebesgue integral are ultimately statements about sequences of sets. Before we can define \\(\\sigma\\)-algebras and measures, we need full command of set operations &mdash; especially the limiting operations \\(\\limsup\\) and \\(\\liminf\\) of sequences of sets, which have no counterpart in a first analysis course.</p>
                    </div>
                </div>

                <h3>Basic Operations</h3>

                <p>Let \\(X\\) be a universal set. For subsets \\(A, B \\subseteq X\\) we recall:</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.1 (Set Operations)</div>
                    <div class="env-body">
                        <ul>
                            <li><strong>Union:</strong> \\(A \\cup B = \\{x \\in X : x \\in A \\text{ or } x \\in B\\}\\)</li>
                            <li><strong>Intersection:</strong> \\(A \\cap B = \\{x \\in X : x \\in A \\text{ and } x \\in B\\}\\)</li>
                            <li><strong>Complement:</strong> \\(A^c = X \\setminus A = \\{x \\in X : x \\notin A\\}\\)</li>
                            <li><strong>Set difference:</strong> \\(A \\setminus B = A \\cap B^c = \\{x \\in X : x \\in A \\text{ and } x \\notin B\\}\\)</li>
                            <li><strong>Symmetric difference:</strong> \\(A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)\\)</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.2 (De Morgan's Laws)</div>
                    <div class="env-body">
                        <p>For any subsets \\(A, B \\subseteq X\\):</p>
                        \\[(A \\cup B)^c = A^c \\cap B^c, \\qquad (A \\cap B)^c = A^c \\cup B^c.\\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>We show \\((A \\cup B)^c = A^c \\cap B^c\\). If \\(x \\in (A \\cup B)^c\\), then \\(x \\notin A \\cup B\\), so \\(x \\notin A\\) and \\(x \\notin B\\), giving \\(x \\in A^c \\cap B^c\\). Conversely, if \\(x \\in A^c \\cap B^c\\), then \\(x \\notin A\\) and \\(x \\notin B\\), so \\(x \\notin A \\cup B\\), hence \\(x \\in (A \\cup B)^c\\). The second identity follows by replacing \\(A, B\\) with \\(A^c, B^c\\) and taking complements. \\(\\square\\)</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="set-operations-venn"></div>

                <h3>Indexed Families of Sets</h3>

                <p>In measure theory we routinely work with infinitely many sets at once. Let \\(I\\) be an index set and \\(\\{A_\\alpha\\}_{\\alpha \\in I}\\) a family of subsets of \\(X\\).</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.3 (Arbitrary Unions and Intersections)</div>
                    <div class="env-body">
                        \\[\\bigcup_{\\alpha \\in I} A_\\alpha = \\{x \\in X : x \\in A_\\alpha \\text{ for some } \\alpha \\in I\\},\\]
                        \\[\\bigcap_{\\alpha \\in I} A_\\alpha = \\{x \\in X : x \\in A_\\alpha \\text{ for all } \\alpha \\in I\\}.\\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.4 (Generalized De Morgan)</div>
                    <div class="env-body">
                        <p>For any indexed family \\(\\{A_\\alpha\\}_{\\alpha \\in I}\\) of subsets of \\(X\\):</p>
                        \\[\\Bigl(\\bigcup_{\\alpha \\in I} A_\\alpha\\Bigr)^c = \\bigcap_{\\alpha \\in I} A_\\alpha^c, \\qquad \\Bigl(\\bigcap_{\\alpha \\in I} A_\\alpha\\Bigr)^c = \\bigcup_{\\alpha \\in I} A_\\alpha^c.\\]
                    </div>
                </div>

                <h3>Monotone Sequences of Sets</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.5 (Increasing and Decreasing Sequences)</div>
                    <div class="env-body">
                        <p>A sequence \\((A_n)_{n \\geq 1}\\) of subsets of \\(X\\) is:</p>
                        <ul>
                            <li><strong>Increasing</strong> (written \\(A_n \\nearrow\\)) if \\(A_1 \\subseteq A_2 \\subseteq A_3 \\subseteq \\cdots\\). We write \\(A_n \\nearrow A\\) where \\(A = \\bigcup_{n=1}^{\\infty} A_n\\).</li>
                            <li><strong>Decreasing</strong> (written \\(A_n \\searrow\\)) if \\(A_1 \\supseteq A_2 \\supseteq A_3 \\supseteq \\cdots\\). We write \\(A_n \\searrow A\\) where \\(A = \\bigcap_{n=1}^{\\infty} A_n\\).</li>
                        </ul>
                    </div>
                </div>

                <h3>Limit Superior and Limit Inferior of Sets</h3>

                <p>For a general (not necessarily monotone) sequence of sets, we define limiting operations that capture the asymptotic behavior.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.6 (\\(\\limsup\\) and \\(\\liminf\\) of Sets)</div>
                    <div class="env-body">
                        <p>Let \\((A_n)_{n \\geq 1}\\) be a sequence of subsets of \\(X\\). Define:</p>
                        \\[\\limsup_{n \\to \\infty} A_n = \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k = \\{x \\in X : x \\in A_n \\text{ for infinitely many } n\\},\\]
                        \\[\\liminf_{n \\to \\infty} A_n = \\bigcup_{n=1}^{\\infty} \\bigcap_{k=n}^{\\infty} A_k = \\{x \\in X : x \\in A_n \\text{ for all but finitely many } n\\}.\\]
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>We always have \\(\\liminf A_n \\subseteq \\limsup A_n\\). When they are equal, we say \\(\\lim_{n \\to \\infty} A_n\\) exists and equals their common value. For monotone sequences, the limit always exists: if \\(A_n \\nearrow\\), then \\(\\lim A_n = \\bigcup A_n\\); if \\(A_n \\searrow\\), then \\(\\lim A_n = \\bigcap A_n\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 0.7</div>
                    <div class="env-body">
                        <p>Let \\(A_n = [0, 1]\\) if \\(n\\) is odd and \\(A_n = [1, 2]\\) if \\(n\\) is even. Then:</p>
                        \\[\\limsup A_n = [0, 2], \\qquad \\liminf A_n = \\{1\\}.\\]
                        <p>Indeed, every \\(x \\in [0, 2]\\) belongs to infinitely many \\(A_n\\), but only \\(x = 1\\) belongs to <em>all but finitely many</em> \\(A_n\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="limsup-liminf-sets"></div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 0.8</div>
                    <div class="env-body">
                        <p>\\(\\bigl(\\limsup A_n\\bigr)^c = \\liminf A_n^c\\) and \\(\\bigl(\\liminf A_n\\bigr)^c = \\limsup A_n^c\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Apply generalized De Morgan twice:</p>
                        \\[\\Bigl(\\bigcap_{n=1}^{\\infty}\\bigcup_{k=n}^{\\infty} A_k\\Bigr)^c = \\bigcup_{n=1}^{\\infty}\\Bigl(\\bigcup_{k=n}^{\\infty} A_k\\Bigr)^c = \\bigcup_{n=1}^{\\infty}\\bigcap_{k=n}^{\\infty} A_k^c = \\liminf A_n^c. \\quad \\square\\]
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'set-operations-venn',
                    title: 'Interactive Venn Diagram',
                    description: 'Drag the two sets and toggle operations to see union, intersection, difference, and symmetric difference highlighted in real time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 380, scale: 40, originX: 280, originY: 190 });
                        var ctx = viz.ctx;
                        var operation = 'union';

                        var btnUnion = VizEngine.createButton(controls, 'A \u222a B', function() { operation = 'union'; draw(); });
                        var btnInter = VizEngine.createButton(controls, 'A \u2229 B', function() { operation = 'intersection'; draw(); });
                        var btnDiff = VizEngine.createButton(controls, 'A \u2216 B', function() { operation = 'difference'; draw(); });
                        var btnSym = VizEngine.createButton(controls, 'A \u25b3 B', function() { operation = 'symmetric'; draw(); });
                        var btnComp = VizEngine.createButton(controls, 'A\u1d9c', function() { operation = 'complement'; draw(); });

                        var rA = 3.0, rB = 3.0;
                        var cAx = -1.5, cAy = 0, cBx = 1.5, cBy = 0;

                        var dragA = viz.addDraggable('A', cAx, cAy, viz.colors.blue, 8, function(x, y) {
                            cAx = x; cAy = y; draw();
                        });
                        var dragB = viz.addDraggable('B', cBx, cBy, viz.colors.orange, 8, function(x, y) {
                            cBx = x; cBy = y; draw();
                        });

                        function inCircle(px, py, cx, cy, r) {
                            return (px - cx) * (px - cx) + (py - cy) * (py - cy) <= r * r;
                        }

                        function draw() {
                            viz.clear();
                            // Draw universal set boundary
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(10, 10, viz.width - 20, viz.height - 20);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('X', 15, 15);

                            // Pixel-level highlighting
                            var imageData = ctx.getImageData(0, 0, viz.width, viz.height);
                            var data = imageData.data;
                            for (var py = 0; py < viz.height; py++) {
                                for (var px = 0; px < viz.width; px++) {
                                    var mp = viz.toMath(px, py);
                                    var inA = inCircle(mp[0], mp[1], cAx, cAy, rA);
                                    var inB = inCircle(mp[0], mp[1], cBx, cBy, rB);
                                    var highlight = false;
                                    if (operation === 'union') highlight = inA || inB;
                                    else if (operation === 'intersection') highlight = inA && inB;
                                    else if (operation === 'difference') highlight = inA && !inB;
                                    else if (operation === 'symmetric') highlight = (inA && !inB) || (!inA && inB);
                                    else if (operation === 'complement') highlight = !inA;
                                    if (highlight) {
                                        var idx = (py * viz.width + px) * 4;
                                        data[idx] = Math.min(255, data[idx] + 40);
                                        data[idx + 1] = Math.min(255, data[idx + 1] + 100);
                                        data[idx + 2] = Math.min(255, data[idx + 2] + 60);
                                        data[idx + 3] = 255;
                                    }
                                }
                            }
                            ctx.putImageData(imageData, 0, 0);

                            // Circle outlines
                            var sA = viz.toScreen(cAx, cAy);
                            var sB = viz.toScreen(cBx, cBy);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.arc(sA[0], sA[1], rA * viz.scale, 0, Math.PI * 2); ctx.stroke();
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(sB[0], sB[1], rB * viz.scale, 0, Math.PI * 2); ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('A', sA[0] - rA * viz.scale * 0.5, sA[1] - rA * viz.scale * 0.5);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('B', sB[0] + rB * viz.scale * 0.5, sB[1] - rB * viz.scale * 0.5);

                            // Operation label
                            var labels = {
                                union: 'A \u222a B',
                                intersection: 'A \u2229 B',
                                difference: 'A \u2216 B',
                                symmetric: 'A \u25b3 B',
                                complement: 'A\u1d9c'
                            };
                            ctx.fillStyle = viz.colors.teal; ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText(labels[operation], viz.width / 2, 20);

                            viz.drawDraggables();
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'limsup-liminf-sets',
                    title: 'Limsup and Liminf of Sets',
                    description: 'Visualize how limsup captures points in infinitely many sets, while liminf captures points in all but finitely many.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 40, originX: 60, originY: 360 });
                        var ctx = viz.ctx;
                        var nSets = 12;
                        var showN = 12;

                        VizEngine.createSlider(controls, 'Show first N sets', 1, 12, 12, 1, function(v) {
                            showN = Math.round(v); draw();
                        });

                        // A_n alternates: odd = [0,3], even = [2,5]
                        function getSet(n) {
                            if (n % 2 === 1) return [0, 3];
                            return [2, 5];
                        }

                        function draw() {
                            viz.clear();
                            var rowH = 22;
                            var topY = 20;
                            var leftX = 80;
                            var scaleX = 80;

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('Alternating sets: A_n = [0,3] if n odd, [2,5] if n even', leftX, topY);

                            // Draw each set as a colored bar
                            for (var n = 1; n <= showN; n++) {
                                var y = topY + 25 + (n - 1) * rowH;
                                var s = getSet(n);
                                var x1 = leftX + s[0] * scaleX;
                                var x2 = leftX + s[1] * scaleX;
                                var color = (n % 2 === 1) ? viz.colors.blue : viz.colors.orange;

                                ctx.fillStyle = color + '66';
                                ctx.fillRect(x1, y, x2 - x1, rowH - 4);
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(x1, y, x2 - x1, rowH - 4);

                                ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText('A' + n, leftX - 8, y + (rowH - 4) / 2);
                            }

                            // x-axis labels
                            var axisY = topY + 25 + showN * rowH + 5;
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var x = 0; x <= 5; x++) {
                                ctx.fillText(x.toString(), leftX + x * scaleX, axisY);
                            }

                            // limsup bar
                            var lsY = axisY + 25;
                            ctx.fillStyle = viz.colors.teal + '44';
                            ctx.fillRect(leftX + 0 * scaleX, lsY, 5 * scaleX, rowH - 4);
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.strokeRect(leftX + 0 * scaleX, lsY, 5 * scaleX, rowH - 4);
                            ctx.fillStyle = viz.colors.teal; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('lim sup', leftX - 8, lsY + (rowH - 4) / 2);
                            ctx.textAlign = 'left';
                            ctx.fillText('= [0, 5]', leftX + 5 * scaleX + 8, lsY + (rowH - 4) / 2);

                            // liminf bar
                            var liY = lsY + rowH + 4;
                            ctx.fillStyle = viz.colors.green + '44';
                            ctx.fillRect(leftX + 2 * scaleX, liY, 1 * scaleX, rowH - 4);
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            ctx.strokeRect(leftX + 2 * scaleX, liY, 1 * scaleX, rowH - 4);
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('lim inf', leftX - 8, liY + (rowH - 4) / 2);
                            ctx.textAlign = 'left';
                            ctx.fillText('= [2, 3]', leftX + 5 * scaleX + 8, liY + (rowH - 4) / 2);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(A_n = \\bigl(-\\tfrac{1}{n},\\, 1 + \\tfrac{1}{n}\\bigr)\\) for \\(n \\geq 1\\). Show that \\(\\bigcap_{n=1}^{\\infty} A_n = [0, 1]\\).',
                    hint: 'Show that every \\(x \\in [0,1]\\) lies in every \\(A_n\\), and that any \\(x \\notin [0,1]\\) fails to lie in some \\(A_n\\).',
                    solution: 'If \\(x \\in [0,1]\\), then \\(-1/n < 0 \\leq x \\leq 1 < 1+1/n\\) for every \\(n\\), so \\(x \\in \\bigcap A_n\\). Conversely, if \\(x < 0\\), choose \\(n > -1/x\\) so that \\(x < -1/n\\), hence \\(x \\notin A_n\\). Similarly, if \\(x > 1\\), choose \\(n > 1/(x-1)\\) to get \\(x > 1+1/n\\), so \\(x \\notin A_n\\). Therefore \\(\\bigcap A_n = [0,1]\\).'
                },
                {
                    question: 'Prove that the symmetric difference is associative: \\(A \\triangle (B \\triangle C) = (A \\triangle B) \\triangle C\\).',
                    hint: 'Show that \\(A \\triangle B = (A \\cup B) \\setminus (A \\cap B)\\), or observe that \\(x \\in A \\triangle B\\) iff \\(x\\) belongs to an odd number of the sets \\(\\{A, B\\}\\). Generalize.',
                    solution: 'Note \\(x \\in A \\triangle B\\) iff \\(\\mathbf{1}_A(x) + \\mathbf{1}_B(x) \\equiv 1 \\pmod{2}\\). Hence \\(x \\in A \\triangle (B \\triangle C)\\) iff \\(\\mathbf{1}_A(x) + (\\mathbf{1}_B(x) + \\mathbf{1}_C(x)) \\equiv 1 \\pmod{2}\\), i.e., \\(\\mathbf{1}_A(x) + \\mathbf{1}_B(x) + \\mathbf{1}_C(x) \\equiv 1 \\pmod{2}\\). The same expression arises for \\((A \\triangle B) \\triangle C\\), proving associativity.'
                },
                {
                    question: 'Let \\(A_n = [0, 1]\\) for odd \\(n\\) and \\(A_n = [2, 3]\\) for even \\(n\\). Compute \\(\\limsup A_n\\) and \\(\\liminf A_n\\).',
                    hint: 'For \\(\\limsup\\), find all \\(x\\) appearing in infinitely many \\(A_n\\). For \\(\\liminf\\), find \\(x\\) appearing in all but finitely many \\(A_n\\).',
                    solution: 'Every \\(x \\in [0,1]\\) appears in all odd-indexed sets (infinitely many), and every \\(x \\in [2,3]\\) appears in all even-indexed sets (infinitely many). So \\(\\limsup A_n = [0,1] \\cup [2,3]\\). For \\(\\liminf\\): a point must be in all \\(A_n\\) for sufficiently large \\(n\\). But no matter how large \\(N\\) is, there exist both odd and even \\(n > N\\), so \\(x\\) must be in both \\([0,1]\\) and \\([2,3]\\), which is impossible. Thus \\(\\liminf A_n = \\emptyset\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Countable & Uncountable Sets
        // ============================================================
        {
            id: 'ch00-sec02',
            title: 'Countable & Uncountable Sets',
            content: `

<p class="section-bridge"><em>Having reviewed the fundamental operations on sets, we now turn to the question of "how big" a set is. The distinction between countable and uncountable sets is the first dividing line in measure theory: countable sets are negligible, while uncountable sets may carry positive measure.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define cardinality, prove that \\(\\mathbb{Q}\\) is countable and \\(\\mathbb{R}\\) is uncountable (via Cantor's diagonal argument), and establish the key properties of countable sets that will underpin \\(\\sigma\\)-additivity.</p>

                <h2>Countable &amp; Uncountable Sets</h2>

                <div class="env-block intuition">
                    <div class="env-title">Why Cardinality Matters for Measure Theory</div>
                    <div class="env-body">
                        <p>A measure is a function that assigns a "size" to sets. A key insight of Lebesgue's theory is that countable sets are negligible &mdash; they have measure zero. Understanding the distinction between countable and uncountable is thus essential: it tells us which sets are "small" and which may carry nonzero measure.</p>
                    </div>
                </div>

                <h3>Cardinality and Bijections</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.9 (Equinumerosity)</div>
                    <div class="env-body">
                        <p>Two sets \\(A\\) and \\(B\\) have the <strong>same cardinality</strong>, written \\(|A| = |B|\\), if there exists a bijection \\(f: A \\to B\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.10 (Countable Sets)</div>
                    <div class="env-body">
                        <p>A set \\(A\\) is:</p>
                        <ul>
                            <li><strong>Finite</strong> if \\(|A| = |\\{1, 2, \\ldots, n\\}|\\) for some \\(n \\in \\mathbb{N}\\) (or \\(A = \\emptyset\\)).</li>
                            <li><strong>Countably infinite</strong> if \\(|A| = |\\mathbb{N}|\\), i.e., there exists a bijection \\(f: \\mathbb{N} \\to A\\).</li>
                            <li><strong>Countable</strong> if \\(A\\) is finite or countably infinite.</li>
                            <li><strong>Uncountable</strong> if \\(A\\) is not countable.</li>
                        </ul>
                    </div>
                </div>

                <h3>Countability of the Rationals</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.11 (\\(\\mathbb{Q}\\) is Countable)</div>
                    <div class="env-body">
                        <p>The set \\(\\mathbb{Q}\\) of rational numbers is countably infinite.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>It suffices to show \\(\\mathbb{Q}^+\\) (positive rationals) is countable, since \\(\\mathbb{Q} = \\mathbb{Q}^- \\cup \\{0\\} \\cup \\mathbb{Q}^+\\) and a countable union of countable sets is countable. Arrange \\(\\mathbb{Q}^+\\) in a grid with numerator \\(p\\) on one axis and denominator \\(q\\) on the other. Traverse the grid diagonally (Cantor's zigzag), skipping fractions that are not in lowest terms. This yields a bijection with \\(\\mathbb{N}\\). \\(\\square\\)</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="cantor-zigzag"></div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.12 (Countable Union Lemma)</div>
                    <div class="env-body">
                        <p>A countable union of countable sets is countable. That is, if \\(\\{A_n\\}_{n \\in \\mathbb{N}}\\) is a sequence of countable sets, then \\(\\bigcup_{n=0}^{\\infty} A_n\\) is countable.</p>
                    </div>
                </div>

                <h3>Cantor's Diagonal Argument</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.13 (Uncountability of \\(\\mathbb{R}\\))</div>
                    <div class="env-body">
                        <p>The set \\(\\mathbb{R}\\) (equivalently, \\((0,1)\\)) is uncountable.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (Cantor's Diagonal Argument)</div>
                    <div class="env-body">
                        <p>Suppose for contradiction that \\((0,1)\\) is countable, listed as \\(x_1, x_2, x_3, \\ldots\\) Write each \\(x_n\\) in decimal: \\(x_n = 0.d_{n1}d_{n2}d_{n3}\\ldots\\) (choosing the non-terminating expansion when ambiguous). Define \\(y = 0.e_1 e_2 e_3 \\ldots\\) where</p>
                        \\[e_n = \\begin{cases} 3 & \\text{if } d_{nn} \\neq 3, \\\\ 7 & \\text{if } d_{nn} = 3. \\end{cases}\\]
                        <p>Then \\(y \\in (0,1)\\) and \\(y \\neq x_n\\) for every \\(n\\) (since \\(y\\) differs from \\(x_n\\) in the \\(n\\)-th decimal place). This contradicts the assumption that every element of \\((0,1)\\) appears in the list. \\(\\square\\)</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="cantor-diagonal"></div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.14 (Cantor's Theorem)</div>
                    <div class="env-body">
                        <p>For any set \\(A\\), there is no surjection from \\(A\\) onto its power set \\(\\mathcal{P}(A)\\). In particular, \\(|A| < |\\mathcal{P}(A)|\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Suppose \\(f: A \\to \\mathcal{P}(A)\\) is a surjection. Let \\(B = \\{a \\in A : a \\notin f(a)\\}\\). Since \\(f\\) is surjective, \\(B = f(b)\\) for some \\(b \\in A\\). If \\(b \\in B\\), then by definition of \\(B\\), \\(b \\notin f(b) = B\\), contradiction. If \\(b \\notin B\\), then \\(b \\notin f(b)\\) fails, so \\(b \\in f(b) = B\\), contradiction. \\(\\square\\)</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>By Cantor's theorem, we get an infinite hierarchy of cardinalities: \\(|\\mathbb{N}| < |\\mathcal{P}(\\mathbb{N})| < |\\mathcal{P}(\\mathcal{P}(\\mathbb{N}))| < \\cdots\\) One can show \\(|\\mathcal{P}(\\mathbb{N})| = |\\mathbb{R}| = 2^{\\aleph_0}\\). Whether there exists a cardinality strictly between \\(|\\mathbb{N}|\\) and \\(|\\mathbb{R}|\\) is the <strong>Continuum Hypothesis</strong>, which is independent of the ZFC axioms.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'cantor-zigzag',
                    title: 'Cantor Zigzag Enumeration of Q',
                    description: 'Watch the diagonal traversal that enumerates all positive rationals, demonstrating countability of Q.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var gridSize = 7;
                        var cellW = 70;
                        var cellH = 45;
                        var offsetX = 50;
                        var offsetY = 40;
                        var step = 0;
                        var maxSteps = 30;
                        var path = [];

                        // Build zigzag path
                        for (var diag = 2; diag <= 2 * gridSize; diag++) {
                            var pairs = [];
                            for (var p = 1; p < diag; p++) {
                                var q = diag - p;
                                if (p <= gridSize && q <= gridSize) {
                                    pairs.push([p, q]);
                                }
                            }
                            if (diag % 2 === 0) pairs.reverse();
                            for (var i = 0; i < pairs.length; i++) {
                                path.push(pairs[i]);
                            }
                        }

                        VizEngine.createSlider(controls, 'Steps', 0, Math.min(path.length, maxSteps), 0, 1, function(v) {
                            step = Math.round(v); draw();
                        });
                        VizEngine.createButton(controls, 'Animate', function() {
                            step = 0;
                            var interval = setInterval(function() {
                                step++;
                                if (step > Math.min(path.length, maxSteps)) { clearInterval(interval); return; }
                                draw();
                            }, 300);
                        });

                        function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

                        function draw() {
                            viz.clear();
                            // Column headers (q)
                            ctx.fillStyle = viz.colors.text; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            for (var q = 1; q <= gridSize; q++) {
                                ctx.fillText('q=' + q, offsetX + (q - 0.5) * cellW, offsetY - 15);
                            }
                            // Row headers (p)
                            for (var p = 1; p <= gridSize; p++) {
                                ctx.fillText('p=' + p, offsetX - 25, offsetY + (p - 0.5) * cellH);
                            }

                            // Grid cells with fractions
                            for (var p = 1; p <= gridSize; p++) {
                                for (var q = 1; q <= gridSize; q++) {
                                    var cx = offsetX + (q - 0.5) * cellW;
                                    var cy = offsetY + (p - 0.5) * cellH;
                                    var reduced = gcd(p, q) === 1;
                                    ctx.fillStyle = reduced ? viz.colors.white + '99' : viz.colors.text + '44';
                                    ctx.font = (reduced ? '12' : '11') + 'px -apple-system,sans-serif';
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                    ctx.fillText(p + '/' + q, cx, cy);
                                }
                            }

                            // Draw path
                            if (step > 0) {
                                ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i < step && i < path.length; i++) {
                                    var px = offsetX + (path[i][1] - 0.5) * cellW;
                                    var py = offsetY + (path[i][0] - 0.5) * cellH;
                                    if (i === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // Highlight current position
                                var curr = path[Math.min(step - 1, path.length - 1)];
                                var hx = offsetX + (curr[1] - 0.5) * cellW;
                                var hy = offsetY + (curr[0] - 0.5) * cellH;
                                ctx.fillStyle = viz.colors.teal + '44';
                                ctx.beginPath(); ctx.arc(hx, hy, 18, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath(); ctx.arc(hx, hy, 5, 0, Math.PI * 2); ctx.fill();

                                // Show enumeration count
                                var count = 0;
                                for (var i = 0; i < step && i < path.length; i++) {
                                    if (gcd(path[i][0], path[i][1]) === 1) count++;
                                }
                                ctx.fillStyle = viz.colors.green; ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                                ctx.fillText('Rationals enumerated: ' + count, 10, viz.height - 10);
                            }
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'cantor-diagonal',
                    title: 'Cantor Diagonal Argument',
                    description: 'See how the diagonal argument constructs a real number not in any proposed enumeration.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var numRows = 8;

                        // Generate pseudo-random decimal expansions
                        function seededRandom(seed) {
                            var x = Math.sin(seed * 9301 + 49297) * 49297;
                            return x - Math.floor(x);
                        }
                        var table = [];
                        for (var i = 0; i < numRows; i++) {
                            var digits = [];
                            for (var j = 0; j < numRows; j++) {
                                digits.push(Math.floor(seededRandom(i * 100 + j * 7 + 42) * 10));
                            }
                            table.push(digits);
                        }

                        var highlight = 0;
                        VizEngine.createSlider(controls, 'Diagonal step', 0, numRows, 0, 1, function(v) {
                            highlight = Math.round(v); draw();
                        });
                        VizEngine.createButton(controls, 'Animate', function() {
                            highlight = 0;
                            var interval = setInterval(function() {
                                highlight++;
                                if (highlight > numRows) { clearInterval(interval); return; }
                                draw();
                            }, 500);
                        });

                        function draw() {
                            viz.clear();
                            var cellSize = 38;
                            var startX = 110;
                            var startY = 35;

                            // Header
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('Supposed enumeration of (0,1):', 10, 10);

                            // Row labels and digits
                            for (var i = 0; i < numRows; i++) {
                                var y = startY + i * cellSize;
                                ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText('x' + (i + 1) + ' = 0.', startX - 5, y + cellSize / 2);

                                for (var j = 0; j < numRows; j++) {
                                    var x = startX + j * cellSize;
                                    var isDiag = (i === j && j < highlight);

                                    if (isDiag) {
                                        ctx.fillStyle = viz.colors.red + '44';
                                        ctx.fillRect(x, y, cellSize, cellSize);
                                        ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                        ctx.strokeRect(x, y, cellSize, cellSize);
                                    }

                                    ctx.fillStyle = isDiag ? viz.colors.red : viz.colors.white;
                                    ctx.font = (isDiag ? 'bold ' : '') + '16px monospace';
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                    ctx.fillText(table[i][j].toString(), x + cellSize / 2, y + cellSize / 2);
                                }
                            }

                            // Show constructed y
                            if (highlight > 0) {
                                var yRow = startY + numRows * cellSize + 15;
                                ctx.fillStyle = viz.colors.green; ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText('y = 0.', startX - 5, yRow);

                                for (var j = 0; j < highlight; j++) {
                                    var dnn = table[j][j];
                                    var en = (dnn !== 3) ? 3 : 7;
                                    var x = startX + j * cellSize;

                                    ctx.fillStyle = viz.colors.green + '44';
                                    ctx.fillRect(x, yRow - cellSize / 2, cellSize, cellSize);
                                    ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                                    ctx.strokeRect(x, yRow - cellSize / 2, cellSize, cellSize);
                                    ctx.fillStyle = viz.colors.green; ctx.font = 'bold 16px monospace';
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                    ctx.fillText(en.toString(), x + cellSize / 2, yRow);
                                }
                                for (var j = highlight; j < numRows; j++) {
                                    var x = startX + j * cellSize;
                                    ctx.fillStyle = viz.colors.text + '44'; ctx.font = '16px monospace';
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                    ctx.fillText('?', x + cellSize / 2, yRow);
                                }

                                var noteY = yRow + cellSize / 2 + 20;
                                ctx.fillStyle = viz.colors.green; ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                                ctx.fillText('y differs from every x_n at position n => y is not in the list!', 10, noteY);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that the set of all finite subsets of \\(\\mathbb{N}\\) is countable.',
                    hint: 'Map each finite subset \\(S = \\{n_1, \\ldots, n_k\\}\\) to the integer \\(2^{n_1} + 2^{n_2} + \\cdots + 2^{n_k}\\). Show this is an injection into \\(\\mathbb{N}\\).',
                    solution: 'Define \\(f(S) = \\sum_{n \\in S} 2^n\\) for each finite \\(S \\subseteq \\mathbb{N}\\), with \\(f(\\emptyset) = 0\\). By uniqueness of binary representation, \\(f\\) is injective. Since \\(f\\) maps into \\(\\mathbb{N}\\), and any subset of a countable set is countable, the set of all finite subsets of \\(\\mathbb{N}\\) is countable.'
                },
                {
                    question: 'Show that the set of algebraic numbers is countable.',
                    hint: 'For each polynomial of degree \\(n\\) with integer coefficients, there are at most \\(n\\) roots. How many such polynomials are there?',
                    solution: 'A polynomial of degree \\(n\\) with integer coefficients is determined by \\(n+1\\) integers. The set \\(\\mathbb{Z}^{n+1}\\) is countable (countable product of countable sets for finite product). Each such polynomial has at most \\(n\\) roots. Thus the algebraic numbers of degree at most \\(n\\) form a countable set (countable union, each element finite). The set of all algebraic numbers is \\(\\bigcup_{n=1}^{\\infty} \\{\\text{roots of degree-}n \\text{ polynomials}\\}\\), a countable union of countable sets, hence countable.'
                },
                {
                    question: `Prove directly (without using Cantor's theorem) that \\(|\\mathbb{R}| = |\\mathcal{P}(\\mathbb{N})|\\).`,
                    hint: `Every real in \\([0,1)\\) has a binary expansion. Relate binary expansions to subsets of \\(\\mathbb{N}\\).`,
                    solution: `Define \\(f: \\mathcal{P}(\\mathbb{N}) \\to [0,1]\\) by \\(f(S) = \\sum_{n \\in S} 2^{-(n+1)}\\). This is not quite a bijection (due to dyadic rationals having two representations), but one can show \\(f\\) is a surjection. By the Cantor-Bernstein theorem, since there is also an injection \\([0,1] \\to \\mathcal{P}(\\mathbb{N})\\) (map \\(x\\) to its binary digit positions), we get \\(|[0,1]| = |\\mathcal{P}(\\mathbb{N})|\\). Since \\(|\\mathbb{R}| = |[0,1]|\\) (via \\(\\tan\\) or similar), we conclude \\(|\\mathbb{R}| = |\\mathcal{P}(\\mathbb{N})|\\).`
                }
            ]
        },

        // ============================================================
        // SECTION 3: Algebras of Sets
        // ============================================================
        {
            id: 'ch00-sec03',
            title: 'Algebras of Sets',
            content: `

<p class="section-bridge"><em>We now know which sets are "small" (countable) and which might be "large" (uncountable). The next step is to organize subsets into structured collections that are well-behaved under the operations we need. An algebra of sets is the first level of this organization.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define algebras (fields) of sets, show how they arise from partitions, and explore examples. This will motivate the stronger closure property needed for a \\(\\sigma\\)-algebra.</p>

                <h2>Algebras of Sets</h2>

                <div class="env-block intuition">
                    <div class="env-title">From Set Operations to Structure</div>
                    <div class="env-body">
                        <p>We want to assign "sizes" (measures) to subsets of a space \\(X\\). But we cannot measure <em>every</em> subset (this leads to paradoxes like Vitali's construction). The solution is to specify a well-behaved <strong>collection</strong> of subsets &mdash; those we deem "measurable." This collection should be closed under the operations we use: complements, unions, intersections. An <em>algebra</em> of sets is the first step toward this idea.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.15 (Algebra of Sets)</div>
                    <div class="env-body">
                        <p>Let \\(X\\) be a nonempty set. A collection \\(\\mathcal{A} \\subseteq \\mathcal{P}(X)\\) is an <strong>algebra</strong> (or <strong>field</strong>) of sets on \\(X\\) if:</p>
                        <ol>
                            <li>\\(X \\in \\mathcal{A}\\).</li>
                            <li>If \\(A \\in \\mathcal{A}\\), then \\(A^c \\in \\mathcal{A}\\). <em>(Closed under complements.)</em></li>
                            <li>If \\(A, B \\in \\mathcal{A}\\), then \\(A \\cup B \\in \\mathcal{A}\\). <em>(Closed under finite unions.)</em></li>
                        </ol>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>By De Morgan's law and induction, an algebra is also closed under <strong>finite intersections</strong> and <strong>set differences</strong>. Note also \\(\\emptyset = X^c \\in \\mathcal{A}\\). By induction on axiom (3), an algebra is closed under any <strong>finite</strong> union \\(\\bigcup_{i=1}^{n} A_i\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 0.16</div>
                    <div class="env-body">
                        <p><strong>(a)</strong> \\(\\mathcal{A} = \\{\\emptyset, X\\}\\) is the <strong>trivial algebra</strong> on \\(X\\).</p>
                        <p><strong>(b)</strong> \\(\\mathcal{A} = \\mathcal{P}(X)\\) (all subsets) is the <strong>discrete algebra</strong> on \\(X\\).</p>
                        <p><strong>(c)</strong> Fix \\(A \\subseteq X\\). Then \\(\\mathcal{A} = \\{\\emptyset, A, A^c, X\\}\\) is an algebra. This is the algebra <strong>generated by a single set</strong>.</p>
                        <p><strong>(d)</strong> Let \\(X = \\mathbb{R}\\) and \\(\\mathcal{A}\\) = all finite unions of intervals of the form \\((a, b]\\), \\((-\\infty, b]\\), \\((a, \\infty)\\), \\(\\emptyset\\), \\(\\mathbb{R}\\). This is an algebra but <em>not</em> a \\(\\sigma\\)-algebra.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="algebra-closure"></div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.17 (Partition-Based Algebra)</div>
                    <div class="env-body">
                        <p>Given a finite partition \\(X = B_1 \\sqcup B_2 \\sqcup \\cdots \\sqcup B_n\\), the collection of all unions of sub-collections of \\(\\{B_1, \\ldots, B_n\\}\\) forms an algebra of \\(2^n\\) elements. Every finite algebra arises this way.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 0.18</div>
                    <div class="env-body">
                        <p>Every finite algebra on \\(X\\) has exactly \\(2^n\\) elements for some \\(n \\in \\mathbb{N}\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch</div>
                    <div class="env-body">
                        <p>Define the <em>atoms</em> of \\(\\mathcal{A}\\) as the minimal nonempty elements. One shows the atoms form a partition of \\(X\\), and every element of \\(\\mathcal{A}\\) is a union of atoms. If there are \\(n\\) atoms, there are \\(2^n\\) possible unions (including the empty union \\(\\emptyset\\)). \\(\\square\\)</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Algebras Are Not Enough</div>
                    <div class="env-body">
                        <p>An algebra is only closed under <strong>finite</strong> unions. For measure theory, we need closure under <strong>countable</strong> unions &mdash; this is because limits of sequences of measurable sets must remain measurable. This motivates the concept of a \\(\\sigma\\)-algebra, introduced in the next section.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'algebra-closure',
                    title: 'Exploring Algebras from Partitions',
                    description: 'See how a partition of X generates an algebra. Toggle atoms to form unions and verify closure properties.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 380, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var numAtoms = 3;
                        var atomNames = ['B1', 'B2', 'B3', 'B4'];
                        var atomColors = [viz.colors.blue, viz.colors.orange, viz.colors.green, viz.colors.purple];
                        var selected = [false, false, false, false];

                        VizEngine.createSlider(controls, 'Number of atoms', 2, 4, 3, 1, function(v) {
                            numAtoms = Math.round(v);
                            selected = [false, false, false, false];
                            draw();
                        });

                        // Toggle buttons for atoms
                        var atomBtns = [];
                        for (var i = 0; i < 4; i++) {
                            (function(idx) {
                                atomBtns.push(VizEngine.createButton(controls, 'Toggle ' + atomNames[idx], function() {
                                    if (idx < numAtoms) {
                                        selected[idx] = !selected[idx];
                                        draw();
                                    }
                                }));
                            })(i);
                        }

                        function draw() {
                            viz.clear();
                            var barY = 60;
                            var barH = 100;
                            var totalW = 460;
                            var startX = 50;
                            var atomW = totalW / numAtoms;

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('X = B1 \u2294 B2' + (numAtoms >= 3 ? ' \u2294 B3' : '') + (numAtoms >= 4 ? ' \u2294 B4' : ''), viz.width / 2, 10);
                            ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('Algebra has 2^' + numAtoms + ' = ' + Math.pow(2, numAtoms) + ' elements', viz.width / 2, 32);

                            // Draw atoms
                            for (var i = 0; i < numAtoms; i++) {
                                var x = startX + i * atomW;
                                ctx.fillStyle = selected[i] ? atomColors[i] + '66' : atomColors[i] + '22';
                                ctx.fillRect(x, barY, atomW - 2, barH);
                                ctx.strokeStyle = atomColors[i];
                                ctx.lineWidth = selected[i] ? 3 : 1;
                                ctx.strokeRect(x, barY, atomW - 2, barH);

                                ctx.fillStyle = atomColors[i]; ctx.font = 'bold 16px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(atomNames[i], x + atomW / 2 - 1, barY + barH / 2);
                            }

                            // Show current selection as algebra element
                            var selectedAtoms = [];
                            for (var i = 0; i < numAtoms; i++) {
                                if (selected[i]) selectedAtoms.push(atomNames[i]);
                            }
                            var label = selectedAtoms.length === 0 ? '\u2205' :
                                        selectedAtoms.length === numAtoms ? 'X' :
                                        selectedAtoms.join(' \u222a ');

                            ctx.fillStyle = viz.colors.teal; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Selected element: ' + label, viz.width / 2, barY + barH + 20);

                            // Compute complement
                            var compAtoms = [];
                            for (var i = 0; i < numAtoms; i++) {
                                if (!selected[i]) compAtoms.push(atomNames[i]);
                            }
                            var compLabel = compAtoms.length === 0 ? '\u2205' :
                                           compAtoms.length === numAtoms ? 'X' :
                                           compAtoms.join(' \u222a ');
                            ctx.fillStyle = viz.colors.pink; ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillText('Complement: ' + compLabel, viz.width / 2, barY + barH + 50);

                            // List all elements
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('All ' + Math.pow(2, numAtoms) + ' elements of the algebra:', 20, barY + barH + 85);
                            var row = 0;
                            var col = 0;
                            var colW = 140;
                            for (var mask = 0; mask < Math.pow(2, numAtoms); mask++) {
                                var parts = [];
                                for (var bit = 0; bit < numAtoms; bit++) {
                                    if (mask & (1 << bit)) parts.push(atomNames[bit]);
                                }
                                var txt = parts.length === 0 ? '\u2205' :
                                          parts.length === numAtoms ? 'X' : parts.join('\u222a');
                                var px = 30 + col * colW;
                                var py = barY + barH + 105 + row * 18;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(txt, px, py);
                                col++;
                                if (col >= 4) { col = 0; row++; }
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(X = \\{1, 2, 3, 4\\}\\) and \\(\\mathcal{A} = \\{\\emptyset, \\{1,2\\}, \\{3,4\\}, X\\}\\). Verify that \\(\\mathcal{A}\\) is an algebra and identify its atoms.',
                    hint: 'Check the three axioms. The atoms are the minimal nonempty elements.',
                    solution: '(1) \\(X \\in \\mathcal{A}\\). (2) Complements: \\(\\emptyset^c = X \\in \\mathcal{A}\\), \\(\\{1,2\\}^c = \\{3,4\\} \\in \\mathcal{A}\\), \\(\\{3,4\\}^c = \\{1,2\\} \\in \\mathcal{A}\\), \\(X^c = \\emptyset \\in \\mathcal{A}\\). (3) All pairwise unions: \\(\\{1,2\\} \\cup \\{3,4\\} = X \\in \\mathcal{A}\\), and others are trivially in \\(\\mathcal{A}\\). The atoms are \\(\\{1,2\\}\\) and \\(\\{3,4\\}\\) (each is minimal nonempty in \\(\\mathcal{A}\\)). The algebra has \\(2^2 = 4\\) elements, consistent with 2 atoms.'
                },
                {
                    question: 'Show that the intersection of any family of algebras on \\(X\\) is again an algebra on \\(X\\).',
                    hint: 'Check the three axioms for the intersection. Use the fact that each algebra in the family satisfies them.',
                    solution: 'Let \\(\\{\\mathcal{A}_\\alpha\\}_{\\alpha \\in I}\\) be a family of algebras on \\(X\\), and let \\(\\mathcal{A} = \\bigcap_{\\alpha} \\mathcal{A}_\\alpha\\). (1) Each \\(\\mathcal{A}_\\alpha\\) contains \\(X\\), so \\(X \\in \\mathcal{A}\\). (2) If \\(A \\in \\mathcal{A}\\), then \\(A \\in \\mathcal{A}_\\alpha\\) for all \\(\\alpha\\), so \\(A^c \\in \\mathcal{A}_\\alpha\\) for all \\(\\alpha\\), hence \\(A^c \\in \\mathcal{A}\\). (3) Similarly for unions. Thus \\(\\mathcal{A}\\) is an algebra.'
                },
                {
                    question: 'Let \\(\\mathcal{A}\\) be the algebra of finite unions of half-open intervals \\((a, b]\\) on \\(\\mathbb{R}\\) (including \\(\\emptyset\\) and \\(\\mathbb{R}\\)). Show that the set \\(\\bigcap_{n=1}^{\\infty} (0, 1/n] = \\emptyset\\) is in \\(\\mathcal{A}\\), but the open interval \\((0,1)\\) is not in \\(\\mathcal{A}\\).',
                    hint: 'For \\((0,1)\\): can you write it as a finite union of half-open intervals? Note that \\((0,1) = \\bigcup_{n=1}^{\\infty}(0, 1-1/n]\\) requires infinitely many sets.',
                    solution: 'The empty set \\(\\emptyset \\in \\mathcal{A}\\) by definition, so \\(\\bigcap_{n=1}^{\\infty}(0, 1/n] = \\emptyset \\in \\mathcal{A}\\). For \\((0,1)\\): any finite union of intervals \\((a_i, b_i]\\) is a set whose connected components have the form \\((a, b]\\), each of which contains its right endpoint but not its left. The interval \\((0,1)\\) does not contain \\(1\\) and contains points arbitrarily close to \\(1\\) from the left, so it cannot be expressed as a finite union of half-open intervals \\((a_i, b_i]\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 4: \u03c3-Algebras
        // ============================================================
        {
            id: 'ch00-sec04',
            title: '\u03c3-Algebras',
            content: `

<p class="section-bridge"><em>An algebra handles finite unions, but analysis demands countable limits. Upgrading from finite to countable closure gives us the \\(\\sigma\\)-algebra, the structure that serves as the domain of every measure.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Define \\(\\sigma\\)-algebras, prove that arbitrary intersections of \\(\\sigma\\)-algebras are again \\(\\sigma\\)-algebras, introduce the generated \\(\\sigma\\)-algebra \\(\\sigma(\\mathcal{C})\\), and construct the Borel \\(\\sigma\\)-algebra \\(\\mathcal{B}(\\mathbb{R})\\).</p>

                <h2>&sigma;-Algebras</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Key Upgrade</div>
                    <div class="env-body">
                        <p>An algebra is closed under <em>finite</em> unions. But in analysis, we constantly take limits, and limits of sets involve <em>countable</em> unions and intersections (as we saw with \\(\\limsup\\) and \\(\\liminf\\)). A \\(\\sigma\\)-algebra strengthens closure from finite to countable operations. This is exactly what we need: a \\(\\sigma\\)-algebra is the right structure for the domain of a measure.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.19 (\\(\\sigma\\)-Algebra)</div>
                    <div class="env-body">
                        <p>Let \\(X\\) be a nonempty set. A collection \\(\\mathcal{F} \\subseteq \\mathcal{P}(X)\\) is a <strong>\\(\\sigma\\)-algebra</strong> (or <strong>\\(\\sigma\\)-field</strong>) on \\(X\\) if:</p>
                        <ol>
                            <li>\\(X \\in \\mathcal{F}\\).</li>
                            <li>If \\(A \\in \\mathcal{F}\\), then \\(A^c \\in \\mathcal{F}\\). <em>(Closed under complements.)</em></li>
                            <li>If \\(A_1, A_2, A_3, \\ldots \\in \\mathcal{F}\\), then \\(\\bigcup_{n=1}^{\\infty} A_n \\in \\mathcal{F}\\). <em>(Closed under countable unions.)</em></li>
                        </ol>
                        <p>The pair \\((X, \\mathcal{F})\\) is called a <strong>measurable space</strong>.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>Every \\(\\sigma\\)-algebra is an algebra (take \\(A_3 = A_4 = \\cdots = \\emptyset\\)). By De Morgan, a \\(\\sigma\\)-algebra is also closed under <strong>countable intersections</strong>. Moreover, it is closed under \\(\\limsup\\) and \\(\\liminf\\) of sequences of sets (since these are defined via countable unions and intersections).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 0.20</div>
                    <div class="env-body">
                        <p><strong>(a)</strong> \\(\\mathcal{F} = \\{\\emptyset, X\\}\\) is the <strong>trivial \\(\\sigma\\)-algebra</strong>.</p>
                        <p><strong>(b)</strong> \\(\\mathcal{F} = \\mathcal{P}(X)\\) is the <strong>discrete \\(\\sigma\\)-algebra</strong>.</p>
                        <p><strong>(c)</strong> If \\(X\\) is uncountable, the collection \\(\\mathcal{F} = \\{A \\subseteq X : A \\text{ is countable or } A^c \\text{ is countable}\\}\\) is a \\(\\sigma\\)-algebra called the <strong>countable-cocountable \\(\\sigma\\)-algebra</strong>.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Verification of (c)</div>
                    <div class="env-body">
                        <p>(1) \\(X^c = \\emptyset\\) is countable, so \\(X \\in \\mathcal{F}\\). (2) If \\(A \\in \\mathcal{F}\\), then either \\(A\\) is countable (so \\((A^c)^c = A\\) is countable, hence \\(A^c \\in \\mathcal{F}\\)) or \\(A^c\\) is countable (hence \\(A^c \\in \\mathcal{F}\\)). (3) Let \\(A_n \\in \\mathcal{F}\\) for all \\(n\\). If every \\(A_n\\) is countable, then \\(\\bigcup A_n\\) is a countable union of countable sets, hence countable, hence in \\(\\mathcal{F}\\). If some \\(A_k\\) has countable complement, then \\((\\bigcup A_n)^c = \\bigcap A_n^c \\subseteq A_k^c\\) is countable, so \\(\\bigcup A_n \\in \\mathcal{F}\\). \\(\\square\\)</p>
                    </div>
                </div>

                <h3>Generated \\(\\sigma\\)-Algebras</h3>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 0.21</div>
                    <div class="env-body">
                        <p>The intersection of any collection of \\(\\sigma\\)-algebras on \\(X\\) is a \\(\\sigma\\)-algebra on \\(X\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.22 (Generated \\(\\sigma\\)-Algebra)</div>
                    <div class="env-body">
                        <p>Let \\(\\mathcal{E} \\subseteq \\mathcal{P}(X)\\) be any collection of subsets. The <strong>\\(\\sigma\\)-algebra generated by \\(\\mathcal{E}\\)</strong> is</p>
                        \\[\\sigma(\\mathcal{E}) = \\bigcap \\{\\mathcal{F} : \\mathcal{F} \\text{ is a } \\sigma\\text{-algebra on } X \\text{ and } \\mathcal{E} \\subseteq \\mathcal{F}\\}.\\]
                        <p>This is the <strong>smallest</strong> \\(\\sigma\\)-algebra containing \\(\\mathcal{E}\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>The intersection is over a nonempty family (since \\(\\mathcal{P}(X)\\) is always a \\(\\sigma\\)-algebra containing \\(\\mathcal{E}\\)). By Proposition 0.21, \\(\\sigma(\\mathcal{E})\\) is indeed a \\(\\sigma\\)-algebra, and it is contained in every \\(\\sigma\\)-algebra that contains \\(\\mathcal{E}\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="sigma-algebra-hierarchy"></div>

                <h3>The Borel \\(\\sigma\\)-Algebra</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.23 (Borel \\(\\sigma\\)-Algebra)</div>
                    <div class="env-body">
                        <p>The <strong>Borel \\(\\sigma\\)-algebra</strong> on \\(\\mathbb{R}\\), denoted \\(\\mathcal{B}(\\mathbb{R})\\) or \\(\\mathcal{B}_\\mathbb{R}\\), is the \\(\\sigma\\)-algebra generated by the open sets of \\(\\mathbb{R}\\):</p>
                        \\[\\mathcal{B}(\\mathbb{R}) = \\sigma(\\{U \\subseteq \\mathbb{R} : U \\text{ is open}\\}).\\]
                        <p>Elements of \\(\\mathcal{B}(\\mathbb{R})\\) are called <strong>Borel sets</strong>.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.24 (Equivalent Generators of the Borel \\(\\sigma\\)-Algebra)</div>
                    <div class="env-body">
                        <p>The following all generate the same \\(\\sigma\\)-algebra \\(\\mathcal{B}(\\mathbb{R})\\):</p>
                        <ol>
                            <li>The open sets of \\(\\mathbb{R}\\).</li>
                            <li>The closed sets of \\(\\mathbb{R}\\).</li>
                            <li>The open intervals \\(\\{(a, b) : a < b\\}\\).</li>
                            <li>The half-open intervals \\(\\{(a, b] : a < b\\}\\).</li>
                            <li>The rays \\(\\{(-\\infty, a] : a \\in \\mathbb{R}\\}\\).</li>
                            <li>The rays \\(\\{(a, \\infty) : a \\in \\mathbb{R}\\}\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch</div>
                    <div class="env-body">
                        <p>Each family can be obtained from the others using countable operations. For instance, every open set is a countable union of open intervals (since \\(\\mathbb{R}\\) is second-countable). Each open interval \\((a,b) = \\bigcup_{n=1}^{\\infty}(a, b - 1/n]\\). Each half-open interval \\((a, b] = \\bigcap_{n=1}^{\\infty}(a, b + 1/n)\\). And \\((-\\infty, a] = \\bigcap_{n=1}^{\\infty}(-n, a]\\), while \\((a, b] = (-\\infty, b] \\setminus (-\\infty, a]\\). \\(\\square\\)</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>The Borel \\(\\sigma\\)-algebra contains all open sets, all closed sets, all \\(G_\\delta\\) sets (countable intersections of open sets), all \\(F_\\sigma\\) sets (countable unions of closed sets), and so on through a transfinite hierarchy. Essentially every "constructible" subset of \\(\\mathbb{R}\\) that you encounter in analysis is a Borel set. However, assuming the axiom of choice, there exist subsets of \\(\\mathbb{R}\\) that are <em>not</em> Borel.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'sigma-algebra-hierarchy',
                    title: 'The Borel Hierarchy',
                    description: 'Explore the hierarchy of Borel sets: open, closed, G-delta, F-sigma, and beyond.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var level = 0;

                        var levels = [
                            { name: 'Open sets', symbol: 'G', desc: 'All open subsets of R', color: viz.colors.blue, example: '(a, b), open unions' },
                            { name: 'Closed sets', symbol: 'F', desc: 'Complements of open sets', color: viz.colors.orange, example: '[a, b], {x}, closed unions' },
                            { name: 'G\u03b4 sets', symbol: 'G\u03b4', desc: 'Countable intersections of open sets', color: viz.colors.teal, example: 'Irrationals = \u22c2(R \\ {q_n})' },
                            { name: 'F\u03c3 sets', symbol: 'F\u03c3', desc: 'Countable unions of closed sets', color: viz.colors.green, example: 'Rationals Q = \u22c3{q_n}' },
                            { name: 'G\u03b4\u03c3 sets', symbol: 'G\u03b4\u03c3', desc: 'Countable unions of G\u03b4 sets', color: viz.colors.purple, example: 'Further refinements...' },
                            { name: 'Borel sets', symbol: 'B(R)', desc: '\u03c3-algebra generated by open sets (transfinite closure)', color: viz.colors.pink, example: 'All "constructible" sets' }
                        ];

                        VizEngine.createSlider(controls, 'Level', 0, levels.length - 1, 0, 1, function(v) {
                            level = Math.round(v); draw();
                        });

                        function draw() {
                            viz.clear();
                            var centerX = viz.width / 2;
                            var centerY = viz.height / 2 + 20;
                            var maxRx = 250;
                            var maxRy = 160;

                            // Draw concentric ellipses from outermost
                            for (var i = levels.length - 1; i >= 0; i--) {
                                var frac = (i + 1) / levels.length;
                                var rx = maxRx * frac;
                                var ry = maxRy * frac;
                                var col = levels[i].color;
                                var active = (i <= level);

                                ctx.fillStyle = active ? col + '18' : col + '08';
                                ctx.beginPath();
                                ctx.ellipse(centerX, centerY, rx, ry, 0, 0, Math.PI * 2);
                                ctx.fill();

                                ctx.strokeStyle = active ? col + 'aa' : col + '33';
                                ctx.lineWidth = active ? 2 : 1;
                                ctx.beginPath();
                                ctx.ellipse(centerX, centerY, rx, ry, 0, 0, Math.PI * 2);
                                ctx.stroke();

                                // Label on the right edge
                                ctx.fillStyle = active ? col : col + '55';
                                ctx.font = (active ? 'bold ' : '') + '12px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                                ctx.fillText(levels[i].symbol, centerX + rx + 5, centerY - ry * 0.3 + i * 3);
                            }

                            // Info panel
                            var info = levels[level];
                            ctx.fillStyle = info.color; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText(info.name, centerX, 10);

                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText(info.desc, centerX, 32);

                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Example: ' + info.example, centerX, 52);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the countable-cocountable \\(\\sigma\\)-algebra on \\(\\mathbb{R}\\) is strictly smaller than the Borel \\(\\sigma\\)-algebra.',
                    hint: 'Find a Borel set that is neither countable nor has countable complement.',
                    solution: 'The interval \\((0,1)\\) is open, hence Borel. But \\((0,1)\\) is uncountable, and \\((0,1)^c = (-\\infty, 0] \\cup [1, \\infty)\\) is also uncountable. So \\((0,1)\\) is not in the countable-cocountable \\(\\sigma\\)-algebra. Since \\((0,1) \\in \\mathcal{B}(\\mathbb{R})\\) but \\((0,1) \\notin \\mathcal{F}_{cc}\\), we have \\(\\mathcal{F}_{cc} \\subsetneq \\mathcal{B}(\\mathbb{R})\\).'
                },
                {
                    question: 'Prove that every singleton \\(\\{x\\} \\subseteq \\mathbb{R}\\) is a Borel set. Then show that every countable subset of \\(\\mathbb{R}\\) is Borel.',
                    hint: '\\(\\{x\\} = \\bigcap_{n=1}^{\\infty}(x - 1/n, x + 1/n)\\). Countable unions of Borel sets are Borel.',
                    solution: 'For any \\(x \\in \\mathbb{R}\\), \\(\\{x\\} = \\bigcap_{n=1}^{\\infty}(x - 1/n, x + 1/n)\\). Each \\((x-1/n, x+1/n)\\) is open, hence Borel. A countable intersection of Borel sets is Borel (by closure under complements and countable unions + De Morgan). So \\(\\{x\\} \\in \\mathcal{B}(\\mathbb{R})\\). If \\(C = \\{x_1, x_2, \\ldots\\}\\) is countable, then \\(C = \\bigcup_{n} \\{x_n\\}\\) is a countable union of Borel sets, hence Borel.'
                },
                {
                    question: 'Let \\(f: \\mathbb{R} \\to \\mathbb{R}\\) be continuous. Show that \\(\\{x : f(x) > a\\}\\) is a Borel set for every \\(a \\in \\mathbb{R}\\).',
                    hint: 'For a continuous function, the preimage of an open set is open.',
                    solution: 'The set \\(\\{x : f(x) > a\\} = f^{-1}((a, \\infty))\\). Since \\(f\\) is continuous and \\((a, \\infty)\\) is open in \\(\\mathbb{R}\\), the preimage \\(f^{-1}((a, \\infty))\\) is open in \\(\\mathbb{R}\\). Every open set is a Borel set (by definition, open sets generate \\(\\mathcal{B}(\\mathbb{R})\\)). Hence \\(\\{x : f(x) > a\\} \\in \\mathcal{B}(\\mathbb{R})\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Measurability Preview
        // ============================================================
        {
            id: 'ch00-sec05',
            title: 'Measurability Preview',
            content: `

<p class="section-bridge"><em>With \\(\\sigma\\)-algebras in hand, we have the "containers" for measurable sets. This final section previews what comes next: assigning a notion of size (measure) to these sets, and why the Vitali construction shows we cannot measure everything.</em></p>

<p class="section-roadmap"><strong>Section goal:</strong> Preview the axioms of a measure, present the Vitali non-measurable set construction, and outline the roadmap for the chapters ahead.</p>

                <h2>Measurability Preview</h2>

                <div class="env-block intuition">
                    <div class="env-title">Where We Are Headed</div>
                    <div class="env-body">
                        <p>We now have the algebraic framework: \\(\\sigma\\)-algebras tell us <em>which</em> sets can be measured. The next step is to define what it means to <em>measure</em> them &mdash; to assign a notion of "size" that behaves well under countable operations. This section previews the key ideas and motivates the axioms of a measure.</p>
                    </div>
                </div>

                <h3>Why Not Measure Everything?</h3>

                <p>The naive hope is to define a "length" function \\(m: \\mathcal{P}(\\mathbb{R}) \\to [0, \\infty]\\) satisfying:</p>
                <ol>
                    <li><strong>Normalization:</strong> \\(m([a, b]) = b - a\\) for every interval.</li>
                    <li><strong>Countable additivity:</strong> if \\(\\{A_n\\}\\) are pairwise disjoint, \\(m\\bigl(\\bigsqcup_{n=1}^{\\infty} A_n\\bigr) = \\sum_{n=1}^{\\infty} m(A_n)\\).</li>
                    <li><strong>Translation invariance:</strong> \\(m(A + t) = m(A)\\) for all \\(t \\in \\mathbb{R}\\).</li>
                </ol>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.25 (Vitali, 1905)</div>
                    <div class="env-body">
                        <p>There is no function \\(m: \\mathcal{P}(\\mathbb{R}) \\to [0, \\infty]\\) satisfying properties (1)&ndash;(3) above simultaneously.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch (Vitali's Construction)</div>
                    <div class="env-body">
                        <p>Define an equivalence relation on \\([0, 1)\\): \\(x \\sim y\\) iff \\(x - y \\in \\mathbb{Q}\\). By the axiom of choice, select exactly one element from each equivalence class to form a <strong>Vitali set</strong> \\(V\\).</p>
                        <p>Let \\(\\{q_n\\}\\) enumerate \\(\\mathbb{Q} \\cap [-1, 1]\\). The translates \\(V + q_n\\) (mod 1) are pairwise disjoint and cover \\([0, 1)\\). By translation invariance, \\(m(V + q_n) = m(V)\\) for all \\(n\\). By countable additivity:</p>
                        \\[1 = m([0,1)) = \\sum_{n=1}^{\\infty} m(V + q_n) = \\sum_{n=1}^{\\infty} m(V).\\]
                        <p>If \\(m(V) = 0\\), the sum is \\(0 \\neq 1\\). If \\(m(V) > 0\\), the sum is \\(\\infty \\neq 1\\). Contradiction. \\(\\square\\)</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="vitali-construction"></div>

                <h3>The Resolution: Restrict the Domain</h3>

                <div class="env-block remark">
                    <div class="env-title">The Measure-Theoretic Solution</div>
                    <div class="env-body">
                        <p>Since we cannot measure <em>all</em> subsets of \\(\\mathbb{R}\\), we restrict attention to a \\(\\sigma\\)-algebra \\(\\mathcal{F}\\) of "well-behaved" (measurable) sets. The Borel \\(\\sigma\\)-algebra \\(\\mathcal{B}(\\mathbb{R})\\) is the most natural choice. In practice, we often enlarge it slightly to the <strong>Lebesgue \\(\\sigma\\)-algebra</strong> \\(\\mathcal{L}\\), which contains all Borel sets plus certain "negligible" sets.</p>
                    </div>
                </div>

                <h3>Preview of Measures</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.26 (Measure &mdash; Preview)</div>
                    <div class="env-body">
                        <p>A <strong>measure</strong> on a measurable space \\((X, \\mathcal{F})\\) is a function \\(\\mu: \\mathcal{F} \\to [0, \\infty]\\) satisfying:</p>
                        <ol>
                            <li>\\(\\mu(\\emptyset) = 0\\).</li>
                            <li><strong>Countable additivity (\\(\\sigma\\)-additivity):</strong> if \\(\\{A_n\\}_{n=1}^{\\infty}\\) are pairwise disjoint sets in \\(\\mathcal{F}\\), then
                            \\[\\mu\\Bigl(\\bigsqcup_{n=1}^{\\infty} A_n\\Bigr) = \\sum_{n=1}^{\\infty} \\mu(A_n).\\]</li>
                        </ol>
                        <p>The triple \\((X, \\mathcal{F}, \\mu)\\) is called a <strong>measure space</strong>.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 0.27 (Familiar Measures)</div>
                    <div class="env-body">
                        <p><strong>(a) Counting measure:</strong> \\(\\mu(A) = |A|\\) (number of elements) on \\((X, \\mathcal{P}(X))\\).</p>
                        <p><strong>(b) Dirac measure:</strong> Fix \\(x_0 \\in X\\). Define \\(\\delta_{x_0}(A) = \\mathbf{1}_A(x_0) = \\begin{cases}1 & x_0 \\in A,\\\\ 0 & x_0 \\notin A.\\end{cases}\\)</p>
                        <p><strong>(c) Lebesgue measure:</strong> On \\((\\mathbb{R}, \\mathcal{L})\\), the unique complete measure satisfying \\(\\lambda([a,b]) = b - a\\). This is the subject of Chapters 1&ndash;3.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="measure-preview"></div>

                <h3>The Road Ahead</h3>

                <div class="env-block remark">
                    <div class="env-title">Chapter Dependencies</div>
                    <div class="env-body">
                        <p>Here is a roadmap for the next several chapters:</p>
                        <ul>
                            <li><strong>Chapter 1</strong> defines measures axiomatically and proves basic properties (monotonicity, continuity from below/above).</li>
                            <li><strong>Chapter 2</strong> constructs measures via outer measures and Carath&eacute;odory's criterion.</li>
                            <li><strong>Chapter 3</strong> applies this machinery to construct Lebesgue measure on \\(\\mathbb{R}\\).</li>
                            <li><strong>Chapters 4&ndash;6</strong> define measurable functions and the Lebesgue integral, culminating in the powerful Dominated Convergence Theorem.</li>
                        </ul>
                        <p>The \\(\\sigma\\)-algebra concept from this chapter will appear on virtually every page that follows.</p>
                    </div>
                </div>


<div class="env-block intuition">
    <div class="env-title">Looking Ahead to Chapter 1</div>
    <div class="env-body">
        <p>We have built the stage: \\(\\sigma\\)-algebras tell us <em>which</em> subsets we are allowed to measure. In Chapter 1, we will define what it means to <em>measure</em> them, formalizing the notion of a measure as a countably additive set function on a \\(\\sigma\\)-algebra, and proving the basic properties (monotonicity, subadditivity, continuity) that flow from this definition.</p>
    </div>
</div>

            `,
            visualizations: [
                {
                    id: 'vitali-construction',
                    title: 'Vitali Set Intuition',
                    description: 'Visualize the idea behind the Vitali construction: rational equivalence classes on [0,1) and the impossibility of assigning measure.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var numClasses = 6;
                        var showTranslates = 0;

                        VizEngine.createSlider(controls, 'Translates shown', 0, 8, 0, 1, function(v) {
                            showTranslates = Math.round(v); draw();
                        });

                        // Some representative class elements (illustrative, not mathematically exact)
                        var classReps = [0.13, 0.37, 0.52, 0.71, 0.85, 0.04];
                        var classColors = [viz.colors.blue, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.pink, viz.colors.teal];
                        var translates = [-0.5, -0.3, -0.1, 0, 0.1, 0.2, 0.4, 0.6, 0.8];

                        function draw() {
                            viz.clear();
                            var barY = 50;
                            var barH = 30;
                            var barLeft = 40;
                            var barW = 480;

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Vitali Set Construction on [0, 1)', viz.width / 2, 10);

                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Equivalence classes: x ~ y iff x - y is rational', viz.width / 2, 30);

                            // Draw [0,1) bar with class representatives
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(barLeft, barY, barW, barH);
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('0', barLeft, barY + barH + 4);
                            ctx.fillText('1', barLeft + barW, barY + barH + 4);

                            // Plot class representatives as dots
                            for (var i = 0; i < numClasses; i++) {
                                var x = barLeft + classReps[i] * barW;
                                ctx.fillStyle = classColors[i];
                                ctx.beginPath(); ctx.arc(x, barY + barH / 2, 5, 0, Math.PI * 2); ctx.fill();
                            }

                            // V label
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillText('V = one element per class (Axiom of Choice)', barLeft, barY + barH + 25);

                            // Show translates V + q_k
                            if (showTranslates > 0) {
                                ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                                ctx.fillText('Translates V + q_k cover [0,1) exactly once:', barLeft, barY + barH + 48);

                                for (var t = 0; t < showTranslates && t < translates.length; t++) {
                                    var rowY = barY + barH + 70 + t * 28;
                                    var q = translates[t];

                                    ctx.strokeStyle = viz.colors.axis + '44'; ctx.lineWidth = 1;
                                    ctx.strokeRect(barLeft, rowY, barW, 20);

                                    ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                    ctx.fillText('q=' + (q >= 0 ? '+' : '') + q.toFixed(1), barLeft - 5, rowY + 10);

                                    for (var i = 0; i < numClasses; i++) {
                                        var shifted = ((classReps[i] + q) % 1 + 1) % 1;
                                        var x = barLeft + shifted * barW;
                                        ctx.fillStyle = classColors[i] + '99';
                                        ctx.beginPath(); ctx.arc(x, rowY + 10, 4, 0, Math.PI * 2); ctx.fill();
                                    }
                                }
                            }

                            // Conclusion
                            if (showTranslates >= 3) {
                                var concY = barY + barH + 78 + showTranslates * 28;
                                ctx.fillStyle = viz.colors.red; ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText('Contradiction: sum of equal terms cannot equal 1', viz.width / 2, concY);
                                ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText('m(V)=0 => sum=0, m(V)>0 => sum=infinity', viz.width / 2, concY + 18);
                            }
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'measure-preview',
                    title: 'Measures on Simple Sets',
                    description: 'Compare counting measure, Dirac measure, and Lebesgue measure on intervals.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 380, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var a = 1, b = 4;
                        var diracPt = 2;

                        VizEngine.createSlider(controls, 'Left endpoint a', 0, 5, 1, 0.5, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'Right endpoint b', 0, 8, 4, 0.5, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'Dirac point x0', 0, 8, 2, 0.5, function(v) { diracPt = v; draw(); });

                        function draw() {
                            viz.clear();
                            if (b <= a) b = a + 0.5;
                            var barLeft = 60;
                            var barW = 440;
                            var maxVal = 8;
                            var scaleX = barW / maxVal;

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Comparing measures on [a, b] = [' + a.toFixed(1) + ', ' + b.toFixed(1) + ']', viz.width / 2, 10);

                            // Number line
                            var lineY = 55;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(barLeft, lineY); ctx.lineTo(barLeft + barW, lineY); ctx.stroke();
                            for (var x = 0; x <= maxVal; x++) {
                                var px = barLeft + x * scaleX;
                                ctx.beginPath(); ctx.moveTo(px, lineY - 4); ctx.lineTo(px, lineY + 4); ctx.stroke();
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(x.toString(), px, lineY + 6);
                            }

                            // Highlight [a,b]
                            var x1 = barLeft + a * scaleX;
                            var x2 = barLeft + b * scaleX;
                            ctx.fillStyle = viz.colors.blue + '33';
                            ctx.fillRect(x1, lineY - 12, x2 - x1, 24);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.strokeRect(x1, lineY - 12, x2 - x1, 24);

                            // Dirac point
                            var dpx = barLeft + diracPt * scaleX;
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(dpx, lineY, 5, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.red; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('x0=' + diracPt.toFixed(1), dpx, lineY - 14);

                            // Results
                            var measures = [
                                { name: 'Lebesgue measure', symbol: '\u03bb', value: (b - a).toFixed(2), color: viz.colors.blue, desc: '\u03bb([a,b]) = b - a = ' + (b - a).toFixed(2) },
                                { name: 'Counting measure', symbol: '#', value: '\u221e', color: viz.colors.green, desc: '#([a,b]) = \u221e (uncountably many points)' },
                                { name: 'Dirac measure at x0', symbol: '\u03b4', value: (diracPt >= a && diracPt <= b) ? '1' : '0', color: viz.colors.red, desc: '\u03b4_{x0}([a,b]) = ' + ((diracPt >= a && diracPt <= b) ? '1 (x0 \u2208 [a,b])' : '0 (x0 \u2209 [a,b])') }
                            ];

                            for (var i = 0; i < measures.length; i++) {
                                var m = measures[i];
                                var rowY = 110 + i * 80;
                                ctx.fillStyle = m.color; ctx.font = 'bold 16px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                                ctx.fillText(m.name, 30, rowY);

                                ctx.fillStyle = viz.colors.white; ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText(m.desc, 30, rowY + 22);

                                // Value box
                                ctx.fillStyle = m.color + '33';
                                ctx.fillRect(440, rowY, 90, 40);
                                ctx.strokeStyle = m.color; ctx.lineWidth = 1;
                                ctx.strokeRect(440, rowY, 90, 40);
                                ctx.fillStyle = m.color; ctx.font = 'bold 20px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(m.value, 485, rowY + 20);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Explain precisely where the axiom of choice is used in the Vitali construction, and why the construction fails without it.',
                    hint: 'The equivalence relation on \\([0,1)\\) produces uncountably many classes. We need to choose one representative from each.',
                    solution: 'The equivalence relation \\(x \\sim y \\iff x - y \\in \\mathbb{Q}\\) partitions \\([0,1)\\) into uncountably many equivalence classes (each class is countable, and \\([0,1)\\) is uncountable). The axiom of choice is invoked to simultaneously select one representative from each equivalence class to form \\(V\\). Without AC, there is no guarantee that such a selection can be made. In fact, it is consistent with ZF (without choice) that all subsets of \\(\\mathbb{R}\\) are Lebesgue measurable (Solovay model, 1970), so the Vitali construction genuinely requires AC.'
                },
                {
                    question: 'Let \\((X, \\mathcal{F}, \\mu)\\) be a measure space. Prove that if \\(A \\subseteq B\\) and \\(A, B \\in \\mathcal{F}\\), then \\(\\mu(A) \\leq \\mu(B)\\) (monotonicity of measure). You may assume \\(\\mu\\) satisfies \\(\\mu(\\emptyset) = 0\\) and countable additivity.',
                    hint: 'Write \\(B = A \\sqcup (B \\setminus A)\\) and use additivity.',
                    solution: 'Since \\(A, B \\in \\mathcal{F}\\) and \\(\\mathcal{F}\\) is a \\(\\sigma\\)-algebra, \\(B \\setminus A = B \\cap A^c \\in \\mathcal{F}\\). We have \\(B = A \\sqcup (B \\setminus A)\\) (disjoint union). By (finite) additivity (a consequence of countable additivity with remaining sets \\(= \\emptyset\\)): \\(\\mu(B) = \\mu(A) + \\mu(B \\setminus A) \\geq \\mu(A)\\), since \\(\\mu(B \\setminus A) \\geq 0\\).'
                },
                {
                    question: 'Show that the Dirac measure \\(\\delta_{x_0}\\) is indeed a measure: verify \\(\\delta_{x_0}(\\emptyset) = 0\\) and countable additivity.',
                    hint: 'For countable additivity: if the sets are disjoint, then \\(x_0\\) is in at most one of them.',
                    solution: '\\(\\delta_{x_0}(\\emptyset) = \\mathbf{1}_{\\emptyset}(x_0) = 0\\) since \\(x_0 \\notin \\emptyset\\). For countable additivity: let \\(\\{A_n\\}\\) be pairwise disjoint. If \\(x_0 \\in \\bigsqcup A_n\\), then \\(x_0 \\in A_k\\) for exactly one \\(k\\) (by disjointness). So \\(\\delta_{x_0}(\\bigsqcup A_n) = 1 = \\delta_{x_0}(A_k) = \\sum_n \\delta_{x_0}(A_n)\\) (all other terms are 0). If \\(x_0 \\notin \\bigsqcup A_n\\), then \\(x_0 \\notin A_n\\) for all \\(n\\), so \\(\\delta_{x_0}(\\bigsqcup A_n) = 0 = \\sum_n 0 = \\sum_n \\delta_{x_0}(A_n)\\).'
                }
            ]
        }
    ]
});
